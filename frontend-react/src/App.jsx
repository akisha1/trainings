import { useEffect } from 'react';
import TrainingForm from './components/TrainingForm';
import TrainingList from './components/TrainingList';
import useTrainingStore from './store/useTrainingStore';
import './App.css';

/**
 * ГЛАВНЫЙ КОМПОНЕНТ С ZUSTAND STATE MANAGER
 * 
 * БЫЛО (локальный state с useState):
 * ```js
 * const [trainings, setTrainings] = useState([]);
 * const [loading, setLoading] = useState(true);
 * 
 * const fetchTrainings = async () => {
 *   setLoading(true);
 *   const data = await api.getTrainings();
 *   setTrainings(data);
 * };
 * ```
 * 
 * СТАЛО (глобальный state с Zustand):
 * ```js
 * const trainings = useTrainingStore(state => state.trainings);
 * const loading = useTrainingStore(state => state.loading);
 * const fetchTrainings = useTrainingStore(state => state.fetchTrainings);
 * ```
 * 
 * ПРЕИМУЩЕСТВА:
 * 1. Не нужно пробрасывать props через все уровни (prop drilling)
 * 2. Любой компонент может получить доступ к state
 * 3. Логика работы с API вынесена из компонента в store
 * 4. Переиспользование: если добавим другой компонент, он использует тот же store
 */
function App() {
  /**
   * ДОСТУП К STORE
   * 
   * useTrainingStore - это хук, созданный Zustand
   * 
   * СПОСОБ 1: Получить всё состояние сразу
   * const store = useTrainingStore();
   * // store.trainings, store.loading, store.fetchTrainings
   * 
   * СПОСОБ 2: Селективная подписка (РЕКОМЕНДУЕТСЯ)
   * const trainings = useTrainingStore(state => state.trainings);
   * 
   * Почему способ 2 лучше?
   * - Компонент обновится ТОЛЬКО при изменении trainings
   * - Если изменится loading, компонент не перерисуется
   * - Оптимизация производительности
   * 
   * 
   * СРАВНЕНИЕ С VUE (Pinia):
   * 
   * Vue:
   * ```js
   * import { useTrainingStore } from '@/stores/training';
   * 
   * setup() {
   *   const store = useTrainingStore();
   *   
   *   // Можно использовать storeToRefs для реактивности
   *   const { trainings, loading } = storeToRefs(store);
   *   
   *   return { trainings, loading, ...store };
   * }
   * ```
   * 
   * React:
   * ```js
   * const trainings = useTrainingStore(state => state.trainings);
   * const loading = useTrainingStore(state => state.loading);
   * const fetchTrainings = useTrainingStore(state => state.fetchTrainings);
   * ```
   * 
   * Отличия:
   * - В Pinia один вызов хука, потом деструктуризация
   * - В Zustand отдельный вызов для каждого поля (селекторы)
   * - Zustand селекторы = автоматическая оптимизация
   */
  
  // Подписываемся на нужные части state
  const trainings = useTrainingStore(state => state.trainings);
  const loading = useTrainingStore(state => state.loading);
  const error = useTrainingStore(state => state.error);
  
  // Получаем actions (функции не вызывают ре-рендер при изменении)
  const fetchTrainings = useTrainingStore(state => state.fetchTrainings);

  /**
   * ЖИЗНЕННЫЙ ЦИКЛ
   * 
   * Аналогично версии без store manager
   * useEffect с пустым массивом зависимостей = mounted
   */
  useEffect(() => {
    console.log('🎯 Компонент App смонтирован, загружаем данные из store');
    fetchTrainings(); // теперь вызываем action из store, а не локальную функцию
  }, [fetchTrainings]); // fetchTrainings в зависимостях (хотя функция стабильна в Zustand)

  /**
   * ОБРАБОТЧИКИ БОЛЬШЕ НЕ НУЖНЫ!
   * 
   * БЫЛО (без store):
   * ```js
   * const handleTrainingAdded = (newTraining) => {
   *   setTrainings([newTraining, ...trainings]);
   * };
   * ```
   * 
   * СТАЛО (со store):
   * Дочерние компоненты напрямую вызывают actions из store:
   * ```js
   * const addTraining = useTrainingStore(state => state.addTraining);
   * addTraining(data); // обновит store, App автоматически перерисуется
   * ```
   * 
   * Не нужно:
   * - Прокидывать callbacks через props
   * - Писать обработчики в родительском компоненте
   * - Поднимать state вверх (lifting state up)
   * 
   * 
   * СРАВНЕНИЕ С VUE:
   * 
   * Vue (Pinia):
   * Компоненты напрямую вызывают store.addTraining() - аналогично Zustand
   * 
   * React (без store):
   * Нужно пробрасывать callbacks: App → Form → Input (prop drilling)
   * 
   * React (со Zustand):
   * Любой компонент вызывает useTrainingStore().addTraining() - как в Pinia
   */

  /**
   * РЕНДЕР
   * 
   * Обрати внимание:
   * 1. Не передаём обработчики в props (onTrainingAdded, onUpdated, onDeleted)
   * 2. Дочерние компоненты сами получат доступ к store
   * 3. Меньше props = проще код
   * 
   * TrainingForm и TrainingList теперь работают напрямую со store
   */
  return (
    <div className="app">
      <h1>💪 Мой тренировочный план</h1>

      {/* 
        TrainingForm больше не принимает onTrainingAdded
        Внутри компонента будет:
        const addTraining = useTrainingStore(state => state.addTraining);
      */}
      <TrainingForm />

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="loading">Загрузка тренировок...</div>
      ) : (
        /* 
          TrainingList больше не принимает trainings в props
          Внутри получит: const trainings = useTrainingStore(state => state.trainings);
          
          НО: передадим trainings для демонстрации разных подходов
          В production можно убрать prop и читать напрямую в TrainingList
        */
        <TrainingList trainings={trainings} />
      )}
    </div>
  );
}

/**
 * ИТОГО: ПРЕИМУЩЕСТВА STORE MANAGER
 * 
 * 1. ЦЕНТРАЛИЗАЦИЯ:
 *    - Вся логика работы с API в одном месте (store)
 *    - Легче тестировать
 *    - Переиспользование в разных компонентах
 * 
 * 2. НЕТ PROP DRILLING:
 *    - Не нужно пробрасывать props через все уровни
 *    - App → List → Item: Item может напрямую вызвать store.updateTraining()
 * 
 * 3. ТИПИЗАЦИЯ:
 *    - TypeScript легко типизировать store
 *    - Автокомплит для всех свойств и методов
 * 
 * 4. DEVTOOLS:
 *    - Redux DevTools работает с Zustand
 *    - Можно отслеживать изменения state
 * 
 * 5. ПРОИЗВОДИТЕЛЬНОСТЬ:
 *    - Селективные подписки (state => state.trainings)
 *    - Компонент обновляется только при изменении нужного поля
 * 
 * 
 * КОГДА ИСПОЛЬЗОВАТЬ STATE MANAGER?
 * 
 * ✅ Используй:
 * - State нужен в многих компонентах
 * - Глубокое вложение компонентов (prop drilling)
 * - Сложная логика обновления state
 * - Нужен доступ к state из несвязанных компонентов
 * 
 * ❌ НЕ нужен:
 * - Локальное состояние (открыт ли dropdown)
 * - Простые приложения
 * - State используется только в 1-2 компонентах
 * 
 * 
 * VUE vs REACT STATE MANAGERS:
 * 
 * Vue (Pinia):
 * - Встроенная интеграция с Vue DevTools
 * - Автоматическая реактивность
 * - defineStore с чёткой структурой
 * 
 * React (Zustand):
 * - Меньше boilerplate чем Redux
 * - Не требует Provider обёртки
 * - Проще для новичков
 * - Hooks-based API
 */
export default App;
