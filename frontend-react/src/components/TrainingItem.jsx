import { useState } from 'react';
import useTrainingStore from '../store/useTrainingStore';
import './TrainingItem.css';

/**
 * КОМПОНЕНТ ЭЛЕМЕНТА ТРЕНИРОВКИ (СО STATE MANAGER)
 * 
 * ОТЛИЧИЯ ОТ ВЕРСИИ БЕЗ STORE:
 * 
 * БЫЛО:
 * ```js
 * function TrainingItem({ training, onUpdate, onDelete }) {
 *   const handleUpdate = async () => {
 *     const updated = await api.updateTraining(id, data);
 *     onUpdate(updated); // передаём родителю через callback
 *   };
 * }
 * ```
 * 
 * СТАЛО:
 * ```js
 * function TrainingItem({ training }) {
 *   const updateTraining = useTrainingStore(state => state.updateTraining);
 *   
 *   const handleUpdate = async () => {
 *     await updateTraining(id, data); // вызываем action напрямую
 *     // store сам обновится, не нужно передавать результат родителю
 *   };
 * }
 * ```
 * 
 * Props onUpdate и onDelete больше НЕ НУЖНЫ!
 * 
 * 
 * СРАВНЕНИЕ С VUE:
 * 
 * Без store manager:
 * - Vue: $emit('update'), родитель обрабатывает
 * - React: onUpdate(data), родитель обрабатывает
 * 
 * Со store manager (Pinia/Zustand):
 * - Vue: store.updateTraining(), store автоматически обновится
 * - React: updateTraining(), store автоматически обновится
 * 
 * Идентично!
 */
function TrainingItem({ training }) {
  /**
   * ПОДКЛЮЧЕНИЕ ACTIONS ИЗ STORE
   * 
   * Получаем только actions (функции), не state
   * Компонент не перерисуется при изменении trainings
   * Перерисовка произойдёт только когда изменится training из props
   */
  const updateTraining = useTrainingStore(state => state.updateTraining);
  const deleteTraining = useTrainingStore(state => state.deleteTraining);
  /**
   * ЛОКАЛЬНОЕ СОСТОЯНИЕ КОМПОНЕНТА
   * 
   * Vue: data() { return { isUpdating: false, isDeleting: false } }
   * React: useState для каждого флага
   */
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  /**
   * ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
   * 
   * Vue: methods: { formatDate(dateString) { ... } }
   * React: const formatDate = (dateString) => { ... }
   * 
   * Обе просто функции, без доступа к this
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('ru', { month: 'short' });
    return `${day} ${month}`;
  };

  const formatWeekday = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('ru', { weekday: 'long' });
  };

  /**
   * ASYNC МЕТОДЫ С ОБНОВЛЕНИЕМ STATE
   * 
   * Vue: 
   *   async toggleType(type) {
   *     this.isUpdating = true;
   *     ...
   *     this.$emit('update', updatedTraining);
   *   }
   * 
   * React:
   *   const toggleType = async (type) => {
   *     setIsUpdating(true);
   *     ...
   *     onUpdate(updatedTraining); // вызов функции из props
   *   }
   */
  /**
   * ОБНОВЛЕНИЕ ЧЕРЕЗ STORE
   * 
   * БЫЛО (без store):
   * ```js
   * const updated = await api.updateTraining(id, data);
   * onUpdate(updated); // передаём родителю
   * ```
   * 
   * СТАЛО (со store):
   * ```js
   * await updateTraining(id, data); // вызываем action
   * // store сам обновился, родительский компонент получил новые данные автоматически
   * ```
   * 
   * Больше не нужны:
   * - prop onUpdate
   * - вызов onUpdate(result)
   * - обработчик в родителе handleTrainingUpdated
   * 
   * Store делает всё сам!
   */
  const toggleType = async (type) => {
    try {
      setIsUpdating(true);

      /**
       * ВЫЗОВ STORE ACTION
       * 
       * Vue (Pinia):
       * ```js
       * const store = useTrainingStore();
       * await store.updateTraining(this.training._id, {
       *   ...this.training,
       *   trainingTypes: { ...this.training.trainingTypes, [type]: !this.training.trainingTypes[type] }
       * });
       * ```
       * 
       * React (Zustand):
       * Идентично! updateTraining из store делает то же самое
       */
      await updateTraining(training._id, {
        ...training,
        trainingTypes: {
          ...training.trainingTypes,
          [type]: !training.trainingTypes[type]
        }
      });

      console.log('✅ Тип тренировки обновлен через store');
    } catch (err) {
      alert('Не удалось обновить тип тренировки');
      console.error('❌ Ошибка обновления типа:', err);
    } finally {
      setIsUpdating(false);
    }
  };

  /**
   * УДАЛЕНИЕ ЧЕРЕЗ STORE
   * 
   * БЫЛО (без store):
   * ```js
   * await api.deleteTraining(training._id);
   * onDelete(training._id); // уведомляем родителя
   * ```
   * 
   * СТАЛО (со store):
   * ```js
   * await deleteTraining(training._id); // store action
   * // store обновится сам, компонент исчезнет из списка автоматически
   * ```
   * 
   * 
   * МАГИЯ РЕАКТИВНОСТИ:
   * 
   * Что происходит после deleteTraining(id):
   * 1. Store удаляет элемент: set({ trainings: trainings.filter(...) })
   * 2. App.jsx подписан на trainings: useTrainingStore(s => s.trainings)
   * 3. App получает новый массив без удалённой тренировки
   * 4. App перерисовывается
   * 5. TrainingList получает новый массив через props
   * 6. TrainingList рендерит меньше TrainingItem компонентов
   * 7. Этот TrainingItem больше не рендерится (его нет в массиве)
   * 
   * Vue делает то же самое, но через Proxy реактивность
   */
  const handleDelete = async () => {
    if (!window.confirm('Вы уверены, что хотите удалить эту тренировку?')) {
      return;
    }

    try {
      setIsDeleting(true);
      
      /**
       * ВЫЗОВ DELETE ACTION
       * 
       * Vue (Pinia):
       * ```js
       * const store = useTrainingStore();
       * await store.deleteTraining(this.training._id);
       * ```
       * 
       * React (Zustand):
       * ```js
       * const deleteTraining = useTrainingStore(s => s.deleteTraining);
       * await deleteTraining(training._id);
       * ```
       * 
       * После вызова:
       * - API запрос отправлен
       * - Store обновлён (элемент удалён из массива)
       * - Все компоненты с trainings обновились
       * - Не нужно onDelete callback!
       */
      await deleteTraining(training._id);
      
      console.log('✅ Тренировка удалена через store, ID:', training._id);
    } catch (err) {
      alert('Не удалось удалить тренировку');
      console.error('❌ Ошибка удаления тренировки:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  /**
   * JSX РЕНДЕР
   * 
   * ОСНОВНЫЕ ОТЛИЧИЯ:
   * 
   * 1. ИНТЕРПОЛЯЦИЯ:
   *    Vue: {{ formatDate(training.date) }}
   *    React: {formatDate(training.date)}
   * 
   * 2. ЦИКЛЫ:
   *    Vue: v-for="(exercise, index) in training.exercises"
   *    React: {training.exercises.map((exercise, index) => ...)}
   * 
   * 3. УСЛОВНЫЙ РЕНДЕРИНГ:
   *    Vue: v-if="exercise.setGroups && exercise.setGroups.length > 0"
   *    React: {exercise.setGroups && exercise.setGroups.length > 0 && <div>...</div>}
   * 
   * 4. ОБРАБОТЧИКИ:
   *    Vue: @click="deleteTraining" @change="toggleType('abs')"
   *    React: onClick={handleDelete} onChange={() => toggleType('abs')}
   */
  return (
    <div className="training-item">
      <div className="training-header">
        <div className="training-date">
          {/* 
            ИНТЕРПОЛЯЦИЯ
            
            Vue: <span>{{ formatDate(training.date) }}</span>
            React: <span>{formatDate(training.date)}</span>
            
            Одинарные {} вместо двойных {{}}
          */}
          <span className="date-day">{formatDate(training.date)}</span>
          <span className="date-weekday">{formatWeekday(training.date)}</span>
        </div>
        <button
          onClick={handleDelete}
          className="btn btn-danger"
          disabled={isDeleting}
        >
          {/* Тернарный оператор работает одинаково */}
          {isDeleting ? '...' : 'Удалить'}
        </button>
      </div>

      <div className="training-body">
        <div className="exercises-section">
          <h3>Упражнения:</h3>
          <div className="exercises">
            {/* 
              ЦИКЛЫ
              
              Vue: <div v-for="(exercise, index) in training.exercises" :key="index">
              React: {training.exercises.map((exercise, index) => <div key={index}>)}
              
              map возвращает массив JSX элементов
            */}
            {training.exercises.map((exercise, index) => (
              <div key={index} className="exercise-block">
                <div className="exercise-name">{exercise.name}</div>
                {/* 
                  ВЛОЖЕННЫЕ УСЛОВИЯ И ЦИКЛЫ
                  
                  Vue: 
                    <div v-if="exercise.setGroups && exercise.setGroups.length > 0">
                      <div v-for="(setGroup, sgIndex) in exercise.setGroups" :key="sgIndex">
                  
                  React: 
                    {exercise.setGroups && exercise.setGroups.length > 0 && (
                      {exercise.setGroups.map((setGroup, sgIndex) => (
                */}
                {exercise.setGroups && exercise.setGroups.length > 0 && (
                  <div className="set-groups-list">
                    {exercise.setGroups.map((setGroup, sgIndex) => (
                      <div key={sgIndex} className="set-group-badge">
                        {/* Множественные условия с && */}
                        {setGroup.weight && (
                          <span className="badge-weight">{setGroup.weight} кг</span>
                        )}
                        {setGroup.weight && (setGroup.sets || setGroup.reps) && (
                          <span className="separator">×</span>
                        )}
                        {setGroup.sets && (
                          <span className="badge-sets">{setGroup.sets} подх.</span>
                        )}
                        {setGroup.sets && setGroup.reps && (
                          <span className="separator">×</span>
                        )}
                        {setGroup.reps && (
                          <span className="badge-reps">{setGroup.reps} повт.</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="type-checkboxes">
          {/* 
            CHECKBOX С ДИНАМИЧЕСКИМИ ОБРАБОТЧИКАМИ
            
            Vue: 
              <input 
                type="checkbox" 
                :checked="training.trainingTypes.abs"
                @change="toggleType('abs')"
                :disabled="isUpdating"
              >
            
            React:
              <input
                type="checkbox"
                checked={training.trainingTypes.abs}
                onChange={() => toggleType('abs')}
                disabled={isUpdating}
              />
            
            Отличия:
            - @ → on (camelCase)
            - : → {}
            - нужно явно передать параметр в arrow function
          */}
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={training.trainingTypes.abs}
              onChange={() => toggleType('abs')}
              disabled={isUpdating}
            />
            <span>💪 Пресс</span>
          </label>
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={training.trainingTypes.cardio}
              onChange={() => toggleType('cardio')}
              disabled={isUpdating}
            />
            <span>🏃 Кардио</span>
          </label>
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={training.trainingTypes.stretching}
              onChange={() => toggleType('stretching')}
              disabled={isUpdating}
            />
            <span>🧘 Растяжка</span>
          </label>
        </div>
      </div>
    </div>
  );
}

/**
 * ОБЩИЙ ВЫВОД ПО ОТЛИЧИЯМ:
 * 
 * 1. СТРУКТУРА:
 *    - Vue: объект с секциями (props, data, methods, template)
 *    - React: функция с хуками и JSX
 * 
 * 2. STATE:
 *    - Vue: this.property, мутации допустимы
 *    - React: useState, только через setter, immutable
 * 
 * 3. СОБЫТИЯ:
 *    - Vue: $emit система событий
 *    - React: callbacks через props
 * 
 * 4. TEMPLATE:
 *    - Vue: v-if, v-for, v-model, {{ }}, @, :
 *    - React: {}, &&, ? :, map, value+onChange, on*
 * 
 * 5. ПРОИЗВОДИТЕЛЬНОСТЬ:
 *    - Vue: реактивность через Proxy, отслеживает изменения
 *    - React: virtual DOM, сравнение по ссылкам
 */
export default TrainingItem;
