import TrainingItem from './TrainingItem';
import './TrainingList.css';

/**
 * КОМПОНЕНТ СПИСКА ТРЕНИРОВОК (СО STATE MANAGER)
 * 
 * ОТЛИЧИЯ ОТ ВЕРСИИ БЕЗ STORE:
 * 
 * БЫЛО:
 * ```js
 * function TrainingList({ trainings, onTrainingUpdated, onTrainingDeleted }) {
 *   return (
 *     <TrainingItem 
 *       training={t} 
 *       onUpdate={onTrainingUpdated}   // пробрасываем дальше
 *       onDelete={onTrainingDeleted}   // пробрасываем дальше
 *     />
 *   );
 * }
 * ```
 * 
 * СТАЛО:
 * ```js
 * function TrainingList({ trainings }) {
 *   return (
 *     <TrainingItem training={t} />  // callbacks не нужны!
 *   );
 * }
 * ```
 * 
 * TrainingItem сам получит actions из store
 * Не нужно пробрасывать onUpdate/onDelete
 * 
 * 
 * ЭТО РЕШАЕТ ПРОБЛЕМУ "PROP DRILLING"
 * 
 * Без store:
 * App (создаёт handleUpdate) 
 *   → TrainingList (prop onUpdate={handleUpdate})
 *     → TrainingItem (prop onUpdate, вызывает onUpdate())
 * 
 * Со store:
 * App (ничего не передаёт)
 *   → TrainingList (только trainings)
 *     → TrainingItem (берёт updateTraining из store напрямую)
 * 
 * 
 * Vue (Pinia) решает эту проблему аналогично!
 */
function TrainingList({ trainings }) {
  /**
   * УСЛОВНЫЙ РЕНДЕР ЧЕРЕЗ EARLY RETURN
   * 
   * Vue:
   *   <template>
   *     <div v-if="trainings.length === 0" class="empty-state">...</div>
   *     <div v-else class="trainings">...</div>
   *   </template>
   * 
   * React (вариант 1):
   *   if (trainings.length === 0) return <div>...</div>;
   *   return <div>...</div>;
   * 
   * React (вариант 2 - как в Vue):
   *   return trainings.length === 0 ? <div>...</div> : <div>...</div>;
   * 
   * Early return удобнее для сложных условий
   */
  if (trainings.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 Тренировок пока нет. Добавьте первую тренировку!</p>
      </div>
    );
  }

  /**
   * ОСНОВНОЙ РЕНДЕР
   * 
   * ОТЛИЧИЯ:
   * 
   * 1. ЦИКЛЫ:
   *    Vue: <TrainingItem v-for="training in trainings" :key="training._id" />
   *    React: {trainings.map(training => <TrainingItem key={training._id} />)}
   * 
   * 2. PROPS:
   *    Vue: :training="training" - сокращение для v-bind:training
   *    React: training={training} - всегда с фигурными скобками
   * 
   * 3. EVENTS:
   *    Vue: @update="handleUpdate" @delete="handleDelete"
   *    React: onUpdate={handleUpdate} onDelete={handleDelete}
   * 
   * 4. KEY:
   *    Vue: :key="training._id"
   *    React: key={training._id}
   *    
   *    В обоих случаях key обязателен для оптимизации
   *    key не передаётся в props дочернего компонента!
   */
  return (
    <div className="training-list-wrapper">
      <div className="trainings">
        {/* 
          MAP ДЛЯ РЕНДЕРА СПИСКОВ
          
          Vue: 
            <TrainingItem
              v-for="training in trainings"
              :key="training._id"
              :training="training"
              @training-updated="onTrainingUpdated"
              @training-deleted="onTrainingDeleted"
            />
          
          React:
            {trainings.map(training => (
              <TrainingItem
                key={training._id}
                training={training}
                onUpdate={onTrainingUpdated}
                onDelete={onTrainingDeleted}
              />
            ))}
          
          ВАЖНО:
          - map возвращает массив JSX элементов
          - key всегда должен быть уникальным
          - не используй index как key, если порядок может меняться
          - key не доступен внутри компонента (не в props)
        */}
        {/* 
          СО STORE НЕ НУЖНЫ CALLBACKS
          
          БЫЛО:
          <TrainingItem
            training={training}
            onUpdate={onTrainingUpdated}    // проброс callback
            onDelete={onTrainingDeleted}    // проброс callback
          />
          
          СТАЛО:
          <TrainingItem training={training} />
          
          TrainingItem сам вызовет:
          - useTrainingStore(s => s.updateTraining)
          - useTrainingStore(s => s.deleteTraining)
        */}
        {trainings.map((training) => (
          <TrainingItem
            key={training._id}
            training={training}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * SUMMARY: ПРЕЗЕНТАЦИОННЫЙ КОМПОНЕНТ
 * 
 * Этот компонент - хороший пример "презентационного" (dumb) компонента:
 * - Не имеет своего состояния (useState)
 * - Не делает side effects (useEffect, API calls)
 * - Только получает props и рендерит UI
 * - Прокидывает callbacks дальше
 * 
 * В обоих фреймворках такие компоненты проще тестировать и переиспользовать.
 * 
 * ОТЛИЧИЯ REACT vs VUE для этого типа компонентов:
 * 
 * 1. ПРОСТОТА:
 *    React: function Component({ props }) { return <JSX />; }
 *    Vue: требует больше boilerplate (props definition, template, export)
 * 
 * 2. ПРОИЗВОДИТЕЛЬНОСТЬ:
 *    React: можно обернуть в React.memo для мемоизации
 *    Vue: реактивность работает автоматически
 * 
 * 3. TYPESCRIPT:
 *    React: type Props = { trainings: Training[] }
 *    Vue: defineProps<{ trainings: Training[] }>() (Composition API)
 */
export default TrainingList;
