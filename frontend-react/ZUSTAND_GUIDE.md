# Zustand State Manager - Руководство

## 🎯 Что такое Zustand?

Zustand - минималистичный state manager для React.

**Аналог в Vue:** Pinia (не Vuex!)

**Почему Zustand, а не Redux?**
- Меньше boilerplate (нет actions, reducers, types)
- Не нужен Provider
- Проще для новичков
- Hooks-based API

---

## 📦 Структура Store

### Создание store

```js
import { create } from 'zustand';

const useStore = create((set, get) => ({
  // STATE
  count: 0,
  user: null,
  
  // ACTIONS
  increment: () => set(state => ({ count: state.count + 1 })),
  setUser: (user) => set({ user }),
  
  // ASYNC ACTIONS
  fetchUser: async (id) => {
    const user = await api.getUser(id);
    set({ user });
  }
}));
```

### Параметры create

- `set(partial)` - обновить state (shallow merge)
- `get()` - прочитать текущий state

---

## 🔧 Использование в компонентах

### Способ 1: Получить всё

```js
function Component() {
  const store = useStore();
  
  return (
    <div>
      {store.count}
      <button onClick={store.increment}>+</button>
    </div>
  );
}
```

**Минус:** компонент обновится при изменении ЛЮБОГО поля в store

---

### Способ 2: Селекторы (рекомендуется)

```js
function Component() {
  // Подписка только на count
  const count = useStore(state => state.count);
  const increment = useStore(state => state.increment);
  
  return (
    <div>
      {count}
      <button onClick={increment}>+</button>
    </div>
  );
}
```

**Плюс:** компонент обновится ТОЛЬКО при изменении count

---

### Способ 3: Множественный селектор

```js
function Component() {
  const { count, user, increment } = useStore(
    state => ({ 
      count: state.count, 
      user: state.user, 
      increment: state.increment 
    })
  );
  
  // Обновится при изменении count ИЛИ user
}
```

---

## 🔄 Обновление State

### Простое обновление (merge)

```js
const useStore = create(set => ({
  name: 'Вася',
  age: 25,
  
  setName: (name) => set({ name }),
  // Эквивалентно: set(state => ({ ...state, name }))
}));
```

`set({ name })` делает **shallow merge**:
- Старый state: `{ name: 'Вася', age: 25 }`
- Новый state: `{ name: 'Петя', age: 25 }` (age остался)

---

### Обновление через функцию

```js
increment: () => set(state => ({ count: state.count + 1 }))
```

Функция получает текущий state и возвращает изменения.

---

### Обновление вложенных объектов

```js
const useStore = create(set => ({
  user: { name: 'Вася', settings: { theme: 'dark' } },
  
  // НЕПРАВИЛЬНО (потеряем settings):
  setName: (name) => set({ user: { name } }), // ❌
  
  // ПРАВИЛЬНО (копируем вложенные объекты):
  setName: (name) => set(state => ({ 
    user: { ...state.user, name } // ✅
  })),
  
  setTheme: (theme) => set(state => ({
    user: {
      ...state.user,
      settings: { ...state.user.settings, theme }
    }
  }))
}));
```

---

### Работа с массивами

```js
const useStore = create(set => ({
  items: [],
  
  // Добавить
  addItem: (item) => set(state => ({ 
    items: [...state.items, item] 
  })),
  
  // Удалить
  removeItem: (id) => set(state => ({ 
    items: state.items.filter(item => item.id !== id) 
  })),
  
  // Обновить
  updateItem: (id, data) => set(state => ({
    items: state.items.map(item => 
      item.id === id ? { ...item, ...data } : item
    )
  }))
}));
```

---

## 🎨 Паттерны использования

### 1. Разделение по доменам

```js
// stores/useAuthStore.js
const useAuthStore = create(set => ({
  user: null,
  login: async (creds) => { ... },
  logout: () => set({ user: null })
}));

// stores/useTrainingStore.js
const useTrainingStore = create(set => ({
  trainings: [],
  fetchTrainings: async () => { ... }
}));
```

**Как в Vue:**
- Каждый store = отдельный файл (defineStore)
- Импортируем нужный: `import useAuthStore from '@/stores/auth'`

---

### 2. Множественные stores в одном компоненте

```js
function Dashboard() {
  const user = useAuthStore(s => s.user);
  const trainings = useTrainingStore(s => s.trainings);
  const todos = useTodoStore(s => s.todos);
  
  // Используем данные из разных stores
}
```

---

### 3. Devtools (отладка)

```js
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

const useStore = create(
  devtools((set, get) => ({
    count: 0,
    increment: () => set(state => ({ count: state.count + 1 }))
  }), { name: 'CounterStore' })
);
```

Откроет Redux DevTools для отслеживания изменений.

---

### 4. Persist (сохранение в localStorage)

```js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      setTheme: (theme) => set({ theme })
    }),
    { name: 'app-settings' } // ключ в localStorage
  )
);
```

**Как в Vue:** аналог `pinia-plugin-persistedstate`

---

## 🆚 Zustand vs другие решения

### Zustand vs Redux

| Zustand | Redux |
|---------|-------|
| `create((set) => ({ ... }))` | `createStore(reducer, initialState)` |
| Actions в store | Action creators отдельно |
| `set({ count: 1 })` | `dispatch({ type: 'SET_COUNT', payload: 1 })` |
| Нет Provider | Нужен `<Provider store={store}>` |
| ~1kb | ~7kb |

**Zustand проще и легче!**

---

### Zustand vs Context API

**Context API (встроенный в React):**

```js
const TrainingContext = createContext();

function App() {
  const [trainings, setTrainings] = useState([]);
  
  return (
    <TrainingContext.Provider value={{ trainings, setTrainings }}>
      <ChildComponents />
    </TrainingContext.Provider>
  );
}

function ChildComponent() {
  const { trainings } = useContext(TrainingContext);
}
```

**Минусы Context:**
- Нужна Provider обёртка
- Все потребители перерисовываются при любом изменении
- Нет встроенных devtools

**Zustand:**
- Не нужен Provider
- Селективные обновления
- Devtools из коробки

---

### Zustand vs Pinia (Vue)

**Pinia:**
```js
export const useTrainingStore = defineStore('trainings', {
  state: () => ({ trainings: [] }),
  actions: {
    async fetchTrainings() {
      this.trainings = await api.getTrainings();
    }
  },
  getters: {
    count: (state) => state.trainings.length
  }
});
```

**Zustand:**
```js
export const useTrainingStore = create((set, get) => ({
  trainings: [],
  fetchTrainings: async () => {
    const data = await api.getTrainings();
    set({ trainings: data });
  },
  // Getter как функция
  getCount: () => get().trainings.length
}));
```

**Сходства:**
- Оба используют хуки (useStore)
- Похожий API для actions
- Разделение по доменам

**Различия:**
- Pinia: разделение state/actions/getters
- Zustand: всё в одном объекте
- Pinia: мутации через `this.` (реактивность)
- Zustand: иммутабельные обновления через `set()`

---

## 💡 Когда использовать что?

### Локальный state (useState)
✅ Используй для:
- Состояние формы (ввод текста)
- UI состояние (открыт dropdown, модалка)
- Состояние используется только в 1 компоненте

```js
const [isOpen, setIsOpen] = useState(false);
const [inputValue, setInputValue] = useState('');
```

---

### Глобальный state (Zustand)
✅ Используй для:
- Данные нужны во многих компонентах
- Авторизация (user)
- Списки сущностей (trainings, todos)
- Настройки приложения (theme, language)

```js
const user = useAuthStore(s => s.user);
const trainings = useTrainingStore(s => s.trainings);
```

---

## 🎓 Обучающий пример

### Шаг 1: Создай store

```js
// store/useCounterStore.js
import { create } from 'zustand';

const useCounterStore = create((set, get) => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 })),
  decrement: () => set(state => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
  
  // Async action
  incrementAsync: async () => {
    await new Promise(r => setTimeout(r, 1000));
    get().increment();
  }
}));

export default useCounterStore;
```

---

### Шаг 2: Используй в компонентах

```js
// components/Counter.jsx
import useCounterStore from '../store/useCounterStore';

function Counter() {
  const count = useCounterStore(s => s.count);
  const increment = useCounterStore(s => s.increment);
  const decrement = useCounterStore(s => s.decrement);
  const reset = useCounterStore(s => s.reset);
  
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

---

### Шаг 3: Используй в другом компоненте

```js
// components/CountDisplay.jsx
import useCounterStore from '../store/useCounterStore';

function CountDisplay() {
  // Тот же store! count синхронизирован
  const count = useCounterStore(s => s.count);
  
  return <div>Счётчик: {count}</div>;
}
```

Оба компонента видят одно значение count!

---

## 📚 Полезные ресурсы

- [Zustand GitHub](https://github.com/pmndrs/zustand)
- [Zustand Docs](https://zustand-demo.pmnd.rs/)
- [React State Management Comparison](https://dev.to/g_abud/advanced-react-state-management-in-2024-5e0l)

---

## 🎯 Итоговое сравнение React + Zustand vs Vue + Pinia

| Aspect | Vue + Pinia | React + Zustand |
|--------|-------------|-----------------|
| Создание store | `defineStore('name', {...})` | `create((set, get) => ({...}))` |
| State | `state: () => ({...})` | Свойства объекта |
| Actions | `actions: { method() {} }` | Методы в объекте |
| Getters | `getters: { computed() {} }` | Функции или useMemo |
| Использование | `const store = useStore()` | `const value = useStore(s => s.value)` |
| Реактивность | Proxy (автоматически) | Подписки (селекторы) |
| Devtools | Vue DevTools | Redux DevTools |
| Типизация | TypeScript friendly | TypeScript friendly |

**Вывод:** Очень похожи! Переход с Pinia на Zustand простой.

---

## 💪 Твой проект: До и После

### ДО (prop drilling)

```
App.jsx
├─ trainings: useState([])
├─ handleTrainingAdded(t) { setTrainings([t, ...trainings]) }
├─ handleTrainingUpdated(t) { setTrainings(trainings.map(...)) }
└─ handleTrainingDeleted(id) { setTrainings(trainings.filter(...)) }
    │
    ├─→ <TrainingForm onTrainingAdded={handleTrainingAdded} />
    │
    └─→ <TrainingList 
          trainings={trainings}
          onTrainingUpdated={handleTrainingUpdated}
          onTrainingDeleted={handleTrainingDeleted}
        />
        │
        └─→ <TrainingItem 
              training={t}
              onUpdate={onTrainingUpdated}  ← проброс
              onDelete={onTrainingDeleted}  ← проброс
            />
```

**Проблемы:**
- 3 уровня вложенности
- TrainingList просто пробрасывает callbacks
- Много props
- При добавлении уровней станет хуже

---

### ПОСЛЕ (Zustand)

```
useTrainingStore (глобальный)
├─ trainings: []
├─ addTraining()
├─ updateTraining()
└─ deleteTraining()
    ↑ прямой доступ из любого компонента
    │
App.jsx
├─ trainings = useStore(s => s.trainings)
├─ fetchTrainings = useStore(s => s.fetchTrainings)
│
├─→ <TrainingForm />
│   └─ addTraining = useStore(s => s.addTraining) ← прямой доступ
│
└─→ <TrainingList trainings={trainings} />
    │
    └─→ <TrainingItem training={t} />
        ├─ updateTraining = useStore(s => s.updateTraining) ← прямой доступ
        └─ deleteTraining = useStore(s => s.deleteTraining) ← прямой доступ
```

**Преимущества:**
- Нет prop drilling
- Меньше props
- Логика в одном месте (store)
- Легче добавлять новые компоненты

---

## 🚀 Следующие шаги

1. **Изучи код в:**
   - `src/store/useTrainingStore.js` - определение store
   - `src/App.jsx` - использование state из store
   - `src/components/TrainingForm.jsx` - вызов actions
   - `src/components/TrainingItem.jsx` - обновление/удаление

2. **Попробуй добавить:**
   - Фильтрацию (getters)
   - Сортировку
   - Локальное хранение (persist middleware)

3. **Сравни с Vue:**
   - Запусти оба приложения параллельно
   - Vue: http://localhost:5173
   - React: http://localhost:5174
   - Посмотри, как работают одинаково!

4. **Эксперименты:**
   - Создай второй компонент, который использует trainings
   - Попробуй оптимизацию с селекторами
   - Добавь middleware (devtools, persist)

