import { create } from 'zustand';
import * as api from '../api/trainings.js';

/**
 * ZUSTAND STORE - ГЛОБАЛЬНОЕ ХРАНИЛИЩЕ СОСТОЯНИЯ
 * 
 * ЗАЧЕМ НУЖЕН STATE MANAGER?
 * 
 * БЕЗ state manager (prop drilling):
 * App → TrainingList → TrainingItem (пробрасываем props через все уровни)
 * 
 * СО state manager:
 * Store ← App, Store ← TrainingItem (прямой доступ из любого компонента)
 * 
 * 
 * СРАВНЕНИЕ С VUE:
 * 
 * Vue (Pinia):
 * ```js
 * export const useTrainingStore = defineStore('trainings', {
 *   state: () => ({ trainings: [], loading: false }),
 *   actions: { async fetchTrainings() {...} },
 *   getters: { sortedTrainings: (state) => ... }
 * })
 * ```
 * 
 * React (Zustand):
 * ```js
 * const useTrainingStore = create((set, get) => ({
 *   trainings: [],
 *   loading: false,
 *   fetchTrainings: async () => {...}
 * }))
 * ```
 * 
 * ОТЛИЧИЯ:
 * 1. Zustand проще - меньше boilerplate
 * 2. Pinia разделяет state/actions/getters, Zustand - всё в одном объекте
 * 3. Zustand не требует Provider обёртки (в отличие от Redux)
 * 4. Оба используют hooks для доступа в компонентах
 */

/**
 * create() - создаёт хранилище
 * 
 * Принимает функцию, которая получает:
 * - set: функция для обновления состояния
 * - get: функция для чтения текущего состояния
 * 
 * Возвращает: хук useTrainingStore, который можно использовать в компонентах
 */
const useTrainingStore = create((set, get) => ({
  /**
   * STATE (СОСТОЯНИЕ)
   * 
   * Vue (Pinia):
   *   state: () => ({
   *     trainings: [],
   *     loading: true,
   *     error: null
   *   })
   * 
   * React (Zustand):
   *   Просто свойства объекта
   */
  trainings: [],
  loading: true,
  error: null,

  /**
   * ACTIONS (ДЕЙСТВИЯ)
   * 
   * Vue (Pinia):
   *   actions: {
   *     async fetchTrainings() {
   *       this.loading = true;
   *       this.trainings = await api.getTrainings();
   *     }
   *   }
   * 
   * React (Zustand):
   *   Методы в том же объекте, используем set() для обновления
   * 
   * set() принимает:
   * - Объект: set({ trainings: [...] }) - мердж с текущим state
   * - Функцию: set(state => ({ ...state, trainings: [...] }))
   * 
   * set() автоматически делает shallow merge (как setState в классах React)
   */
  fetchTrainings: async () => {
    try {
      // set({ loading: true, error: null })
      // Эквивалентно Vue: this.loading = true; this.error = null;
      set({ loading: true, error: null });
      
      const data = await api.getTrainings();
      
      // set({ trainings: data, loading: false })
      // Эквивалентно Vue: this.trainings = data; this.loading = false;
      set({ trainings: data, loading: false });
      
      console.log('✅ Тренировки загружены из store:', data);
    } catch (err) {
      // set({ error: '...', loading: false })
      set({ 
        error: 'Не удалось загрузить тренировки. Проверьте, запущен ли сервер на порту 3000.',
        loading: false 
      });
      console.error('❌ Ошибка загрузки из store:', err);
    }
  },

  /**
   * ДОБАВЛЕНИЕ ТРЕНИРОВКИ
   * 
   * Vue (Pinia):
   *   addTraining(training) {
   *     this.trainings.unshift(training); // мутация OK
   *   }
   * 
   * React (Zustand):
   *   Используем get() для чтения текущего state
   *   Создаём новый массив (immutable)
   */
  addTraining: async (trainingData) => {
    try {
      const newTraining = await api.createTraining(trainingData);
      
      // get() - читаем текущее состояние
      // Vue: const current = this.trainings;
      const currentTrainings = get().trainings;
      
      // Создаём новый массив (immutable update)
      // Vue: this.trainings.unshift(newTraining);
      // React: set({ trainings: [newTraining, ...currentTrainings] })
      set({ trainings: [newTraining, ...currentTrainings] });
      
      console.log('✅ Тренировка добавлена в store:', newTraining);
      return newTraining;
    } catch (err) {
      console.error('❌ Ошибка добавления в store:', err);
      throw err;
    }
  },

  /**
   * ОБНОВЛЕНИЕ ТРЕНИРОВКИ
   * 
   * Vue (Pinia):
   *   updateTraining(id, data) {
   *     const index = this.trainings.findIndex(t => t._id === id);
   *     this.trainings[index] = updatedTraining; // или this.trainings.splice(...)
   *   }
   * 
   * React (Zustand):
   *   map создаёт новый массив с обновлённым элементом
   */
  updateTraining: async (id, trainingData) => {
    try {
      const updatedTraining = await api.updateTraining(id, trainingData);
      
      const currentTrainings = get().trainings;
      
      // Создаём новый массив, заменяя один элемент
      // Vue: const index = ...; this.trainings.splice(index, 1, updatedTraining);
      // React: map с условием
      set({
        trainings: currentTrainings.map(t => 
          t._id === updatedTraining._id ? updatedTraining : t
        )
      });
      
      console.log('✅ Тренировка обновлена в store:', updatedTraining);
      return updatedTraining;
    } catch (err) {
      console.error('❌ Ошибка обновления в store:', err);
      throw err;
    }
  },

  /**
   * УДАЛЕНИЕ ТРЕНИРОВКИ
   * 
   * Vue (Pinia):
   *   deleteTraining(id) {
   *     this.trainings = this.trainings.filter(t => t._id !== id);
   *   }
   * 
   * React (Zustand):
   *   filter создаёт новый массив без элемента
   */
  deleteTraining: async (id) => {
    try {
      await api.deleteTraining(id);
      
      const currentTrainings = get().trainings;
      
      // Создаём новый массив без удалённого элемента
      // Vue: this.trainings = this.trainings.filter(t => t._id !== id);
      // React: аналогично, но через set()
      set({
        trainings: currentTrainings.filter(t => t._id !== id)
      });
      
      console.log('✅ Тренировка удалена из store, ID:', id);
    } catch (err) {
      console.error('❌ Ошибка удаления из store:', err);
      throw err;
    }
  },

  /**
   * GETTERS (ВЫЧИСЛЯЕМЫЕ СВОЙСТВА) - опционально
   * 
   * В Zustand нет встроенных getters, но можно:
   * 
   * Вариант 1: Вычислять в компонентах
   * const trainings = useTrainingStore(state => state.trainings);
   * const sorted = useMemo(() => trainings.sort(...), [trainings]);
   * 
   * Вариант 2: Функции в store
   * getSortedTrainings: () => {
   *   return get().trainings.slice().sort((a, b) => 
   *     new Date(b.date) - new Date(a.date)
   *   );
   * }
   * 
   * Вариант 3: Библиотека zustand/middleware для computed values
   */
}));

/**
 * ИСПОЛЬЗОВАНИЕ В КОМПОНЕНТАХ
 * 
 * Vue (Pinia):
 * ```js
 * import { useTrainingStore } from '@/stores/training';
 * 
 * export default {
 *   setup() {
 *     const store = useTrainingStore();
 *     
 *     onMounted(() => {
 *       store.fetchTrainings();
 *     });
 *     
 *     return {
 *       trainings: computed(() => store.trainings),
 *       addTraining: store.addTraining
 *     };
 *   }
 * }
 * ```
 * 
 * React (Zustand):
 * ```js
 * import useTrainingStore from './store/useTrainingStore';
 * 
 * function App() {
 *   // Подписка на всё состояние (компонент обновится при любом изменении)
 *   const store = useTrainingStore();
 *   
 *   // Подписка на конкретное поле (оптимизация, обновится только при изменении trainings)
 *   const trainings = useTrainingStore(state => state.trainings);
 *   const fetchTrainings = useTrainingStore(state => state.fetchTrainings);
 *   
 *   useEffect(() => {
 *     fetchTrainings();
 *   }, []);
 *   
 *   return <div>{trainings.map(...)}</div>;
 * }
 * ```
 */

/**
 * СРАВНЕНИЕ STATE MANAGERS
 * 
 * Vue:
 * - Vuex (старый): mutations, actions, modules - сложный
 * - Pinia (новый): проще, composition API style, TypeScript friendly
 * 
 * React:
 * - Redux (старый): много boilerplate, actions, reducers, middleware
 * - Zustand (новый): минимальный API, hooks-based, просто
 * - Jotai/Recoil: атомарный подход
 * 
 * Zustand ≈ Pinia по философии (простота и удобство)
 */

export default useTrainingStore;

