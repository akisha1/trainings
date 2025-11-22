import { useState } from 'react';
import useTrainingStore from '../store/useTrainingStore';
import './TrainingForm.css';

/**
 * КОМПОНЕНТ ФОРМЫ СОЗДАНИЯ ТРЕНИРОВКИ (СО STATE MANAGER)
 * 
 * ОТЛИЧИЯ ОТ ВЕРСИИ БЕЗ STORE:
 * 
 * БЫЛО (без Zustand):
 * ```js
 * function TrainingForm({ onTrainingAdded }) {
 *   const handleSubmit = async () => {
 *     const newTraining = await api.createTraining(data);
 *     onTrainingAdded(newTraining); // передаём родителю через callback
 *   };
 * }
 * ```
 * 
 * СТАЛО (с Zustand):
 * ```js
 * function TrainingForm() {
 *   const addTraining = useTrainingStore(state => state.addTraining);
 *   
 *   const handleSubmit = async () => {
 *     await addTraining(data); // вызываем action из store напрямую
 *     // store автоматически обновится, все подписанные компоненты перерисуются
 *   };
 * }
 * ```
 * 
 * Не нужен prop onTrainingAdded!
 * 
 * 
 * СРАВНЕНИЕ С VUE (Pinia):
 * 
 * Vue:
 * ```vue
 * <script>
 * import { useTrainingStore } from '@/stores/training';
 * 
 * export default {
 *   setup() {
 *     const store = useTrainingStore();
 *     
 *     const handleSubmit = async () => {
 *       await store.addTraining(data);
 *     };
 *     
 *     return { handleSubmit };
 *   }
 * }
 * </script>
 * ```
 * 
 * React (Zustand):
 * Практически идентично! Оба используют композицию через хуки.
 */
function TrainingForm() {
  /**
   * ДОСТУП К STORE ACTIONS
   * 
   * useTrainingStore(state => state.addTraining) - селектор
   * 
   * Возвращает только функцию addTraining из store
   * Компонент НЕ перерисуется при изменении trainings/loading
   * Только если изменится сама функция (чего не происходит)
   * 
   * 
   * Vue (Pinia) эквивалент:
   * const store = useTrainingStore();
   * const addTraining = store.addTraining;
   * 
   * Оба подхода дают прямой доступ к action
   */
  const addTraining = useTrainingStore(state => state.addTraining);
  const today = new Date().toISOString().split('T')[0];
  
  /**
   * УПРАВЛЕНИЕ СЛОЖНЫМ СОСТОЯНИЕМ
   * 
   * Vue: 
   *   data() {
   *     return {
   *       trainingDate: dateString,
   *       exercises: [{ name: '', setGroups: [...] }],
   *       ...
   *     }
   *   }
   * 
   * React: отдельный useState для каждого поля
   * Можно использовать один useState с объектом, но обычно делят
   */
  const [trainingDate, setTrainingDate] = useState(today);
  const [exercises, setExercises] = useState([
    { name: '', setGroups: [{ weight: null, sets: null, reps: null }] }
  ]);
  const [trainingTypes, setTrainingTypes] = useState({
    abs: false,
    cardio: false,
    stretching: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * МЕТОДЫ РАБОТЫ С МАССИВАМИ
   * 
   * КРИТИЧЕСКОЕ ОТЛИЧИЕ:
   * Vue: можно мутировать напрямую - this.exercises.push(...), this.exercises[i].name = value
   * React: ВСЕГДА создаём новый массив/объект
   * 
   * Почему? React сравнивает ссылки для оптимизации рендера.
   * Если мутируем напрямую, React не заметит изменений.
   */
  
  const addExercise = () => {
    // Vue: this.exercises.push({ name: '', setGroups: [...] });
    // React: создаём новый массив через spread
    setExercises([
      ...exercises, // копируем все существующие
      { name: '', setGroups: [{ weight: null, sets: null, reps: null }] }
    ]);
  };

  const removeExercise = (index) => {
    // Vue: this.exercises.splice(index, 1);
    // React: filter создаёт новый массив без элемента
    setExercises(exercises.filter((_, i) => i !== index));
  };

  /**
   * ОБНОВЛЕНИЕ ВЛОЖЕННЫХ ОБЪЕКТОВ
   * 
   * Vue: this.exercises[exerciseIndex].name = name;
   * React: нужно создать новый массив с новым объектом
   */
  const updateExerciseName = (exerciseIndex, name) => {
    const newExercises = [...exercises]; // копируем массив
    newExercises[exerciseIndex].name = name; // изменяем копию
    setExercises(newExercises); // устанавливаем новый массив
  };

  const addSetGroup = (exerciseIndex) => {
    // Создаём полную копию массива с вложенными объектами
    const newExercises = [...exercises];
    newExercises[exerciseIndex].setGroups.push({ weight: null, sets: null, reps: null });
    setExercises(newExercises);
  };

  const removeSetGroup = (exerciseIndex, setIndex) => {
    const newExercises = [...exercises];
    newExercises[exerciseIndex].setGroups = newExercises[exerciseIndex].setGroups.filter((_, i) => i !== setIndex);
    setExercises(newExercises);
  };

  const updateSetGroup = (exerciseIndex, setIndex, field, value) => {
    const newExercises = [...exercises];
    newExercises[exerciseIndex].setGroups[setIndex][field] = value === '' ? null : Number(value);
    setExercises(newExercises);
  };

  /**
   * ОБНОВЛЕНИЕ ОБЪЕКТА STATE
   * 
   * Vue: this.trainingTypes.abs = !this.trainingTypes.abs;
   * React: создаём новый объект с spread оператором
   */
  const handleTrainingTypeChange = (type) => {
    setTrainingTypes({ 
      ...trainingTypes, // копируем все поля
      [type]: !trainingTypes[type] // перезаписываем одно
    });
  };

  /**
   * ОБРАБОТКА SUBMIT
   * 
   * Vue: @submit.prevent="addTraining" - prevent модификатор
   * React: onSubmit={handleSubmit} + e.preventDefault() внутри функции
   */
  /**
   * ОБРАБОТКА SUBMIT СО STORE
   * 
   * БЫЛО (без store):
   * ```js
   * const newTraining = await api.createTraining(data);
   * onTrainingAdded(newTraining); // передаём родителю
   * ```
   * 
   * СТАЛО (со store):
   * ```js
   * await addTraining(data); // вызываем action, он сам обновит store
   * ```
   * 
   * Преимущества:
   * - Не нужен prop onTrainingAdded
   * - Логика API в store, а не в компоненте
   * - Store обновится автоматически
   * - Все компоненты, подписанные на store.trainings, перерисуются
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const filteredExercises = exercises
      .filter(ex => ex.name && ex.name.trim().length > 0)
      .map(ex => ({
        name: ex.name.trim(),
        setGroups: ex.setGroups
          .filter(sg => sg.weight || sg.sets || sg.reps)
          .map(sg => ({
            weight: sg.weight || null,
            sets: sg.sets || null,
            reps: sg.reps || null
          }))
      }))
      .filter(ex => ex.setGroups.length > 0);

    if (filteredExercises.length === 0) {
      alert('Добавьте хотя бы одно упражнение с параметрами');
      return;
    }

    try {
      setIsSubmitting(true);

      /**
       * ВЫЗОВ ACTION ИЗ STORE
       * 
       * Vue (Pinia):
       * ```js
       * const store = useTrainingStore();
       * await store.addTraining({ date, exercises, trainingTypes });
       * ```
       * 
       * React (Zustand):
       * ```js
       * const addTraining = useTrainingStore(state => state.addTraining);
       * await addTraining({ date, exercises, trainingTypes });
       * ```
       * 
       * Оба вызова идентичны по логике!
       * 
       * Что происходит:
       * 1. addTraining вызывает api.createTraining()
       * 2. Получает newTraining от API
       * 3. Обновляет store: set({ trainings: [newTraining, ...old] })
       * 4. Все компоненты, использующие useTrainingStore(s => s.trainings), обновляются
       * 5. App.jsx видит новый массив trainings и перерисовывается
       */
      await addTraining({
        date: trainingDate,
        exercises: filteredExercises,
        trainingTypes: trainingTypes
      });

      // Сброс формы (локальный state остаётся в компоненте - это правильно!)
      const today = new Date().toISOString().split('T')[0];
      setTrainingDate(today);
      setExercises([{ name: '', setGroups: [{ weight: null, sets: null, reps: null }] }]);
      setTrainingTypes({ abs: false, cardio: false, stretching: false });

      console.log('✅ Форма: тренировка создана через store');
    } catch (err) {
      alert('Не удалось сохранить тренировку. Проверьте подключение к серверу.');
      console.error('❌ Форма: ошибка создания тренировки', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * JSX РЕНДЕР
   * 
   * КЛЮЧЕВЫЕ ОТЛИЧИЯ:
   * 
   * 1. ДВУСТОРОННЕЕ СВЯЗЫВАНИЕ:
   *    Vue: v-model="trainingDate" - автоматическая синхронизация
   *    React: value={trainingDate} + onChange={(e) => setTrainingDate(e.target.value)}
   * 
   * 2. ЦИКЛЫ:
   *    Vue: v-for="(exercise, index) in exercises" :key="index"
   *    React: {exercises.map((exercise, index) => <div key={index}>...)}
   * 
   * 3. УСЛОВИЯ:
   *    Vue: v-if="exercises.length > 1"
   *    React: {exercises.length > 1 && <button>...</button>}
   * 
   * 4. ОБРАБОТЧИКИ:
   *    Vue: @click="removeExercise(index)" @submit.prevent="addTraining"
   *    React: onClick={() => removeExercise(index)} onSubmit={handleSubmit}
   * 
   * 5. ДИНАМИЧЕСКИЕ АТРИБУТЫ:
   *    Vue: :disabled="isSubmitting" :value="exercise.name"
   *    React: disabled={isSubmitting} value={exercise.name}
   */
  return (
    <form onSubmit={handleSubmit} className="training-form">
      <div className="form-group">
        <label>Дата тренировки:</label>
        {/* 
          CONTROLLED INPUT (управляемый input)
          
          Vue: v-model="trainingDate" - синтаксический сахар для:
               :value="trainingDate" @input="trainingDate = $event.target.value"
          
          React: всегда пишем явно value + onChange
        */}
        <input
          type="date"
          className="form-input"
          value={trainingDate}
          onChange={(e) => setTrainingDate(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Упражнения:</label>
        <div className="exercises-list">
          {/* 
            ЦИКЛЫ И KEY
            
            Vue: v-for="(exercise, exerciseIndex) in exercises" :key="exerciseIndex"
            React: {exercises.map((exercise, exerciseIndex) => ...)}
            
            key нужен в обоих случаях для оптимизации
          */}
          {exercises.map((exercise, exerciseIndex) => (
            <div key={exerciseIndex} className="exercise-block">
              <div className="exercise-header">
                {/* 
                  v-model для сложных структур
                  
                  Vue: v-model="exercises[exerciseIndex].name"
                  React: value + onChange с явным обновлением
                */}
                <input
                  type="text"
                  className="exercise-input exercise-name-main"
                  placeholder={`Упражнение ${exerciseIndex + 1}`}
                  value={exercise.name}
                  onChange={(e) => updateExerciseName(exerciseIndex, e.target.value)}
                  required
                />
                {/* 
                  УСЛОВНЫЙ РЕНДЕРИНГ
                  
                  Vue: v-if="exercises.length > 1"
                  React: {exercises.length > 1 && <button>...</button>}
                */}
                {exercises.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExercise(exerciseIndex)}
                    className="btn-remove"
                  >
                    ×
                  </button>
                )}
              </div>

              <div className="set-groups">
                {/* Вложенный цикл - аналогично Vue */}
                {exercise.setGroups.map((setGroup, setIndex) => (
                  <div key={setIndex} className="set-group-item">
                    {/* 
                      v-model.number модификатор
                      
                      Vue: v-model.number="exercises[i].setGroups[j].weight"
                      React: onChange с явным преобразованием Number(value)
                    */}
                    <input
                      type="number"
                      className="exercise-input exercise-weight"
                      placeholder="Вес, кг"
                      step="0.5"
                      min="0"
                      value={setGroup.weight || ''}
                      onChange={(e) => updateSetGroup(exerciseIndex, setIndex, 'weight', e.target.value)}
                    />
                    <input
                      type="number"
                      className="exercise-input exercise-sets"
                      placeholder="Подходы"
                      min="1"
                      value={setGroup.sets || ''}
                      onChange={(e) => updateSetGroup(exerciseIndex, setIndex, 'sets', e.target.value)}
                    />
                    <input
                      type="number"
                      className="exercise-input exercise-reps"
                      placeholder="Повторения"
                      min="1"
                      value={setGroup.reps || ''}
                      onChange={(e) => updateSetGroup(exerciseIndex, setIndex, 'reps', e.target.value)}
                    />
                    {exercise.setGroups.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeSetGroup(exerciseIndex, setIndex)}
                        className="btn-remove-small"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addSetGroup(exerciseIndex)}
                  className="btn-add-set-group"
                >
                  + Добавить вес
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addExercise}
          className="btn-add-exercise"
        >
          + Добавить упражнение
        </button>
      </div>

      <div className="form-group">
        <div className="training-types">
          {/* 
            CHECKBOX В REACT
            
            Vue: v-model="trainingTypes.abs" - автосинхронизация
            React: checked={value} + onChange
          */}
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={trainingTypes.abs}
              onChange={() => handleTrainingTypeChange('abs')}
            />
            <span>💪 Пресс</span>
          </label>
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={trainingTypes.cardio}
              onChange={() => handleTrainingTypeChange('cardio')}
            />
            <span>🏃 Кардио</span>
          </label>
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={trainingTypes.stretching}
              onChange={() => handleTrainingTypeChange('stretching')}
            />
            <span>🧘 Растяжка</span>
          </label>
        </div>
      </div>

      {/* 
        ДИНАМИЧЕСКИЙ ТЕКСТ И DISABLED
        
        Vue: :disabled="isSubmitting" {{ isSubmitting ? 'Сохранение...' : 'Сохранить' }}
        React: disabled={isSubmitting} {isSubmitting ? '...' : '...'}
      */}
      <button
        type="submit"
        className="btn btn-primary"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Сохранение...' : 'Сохранить тренировку'}
      </button>
    </form>
  );
}

export default TrainingForm;
