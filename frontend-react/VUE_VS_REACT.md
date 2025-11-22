# Vue vs React: Шпаргалка по миграции

## 📋 Структура компонента

### Vue (Options API)
```vue
<template>
  <!-- HTML разметка -->
</template>

<script>
export default {
  name: 'MyComponent',
  components: { ChildComponent },
  props: { ... },
  data() { return { ... } },
  computed: { ... },
  methods: { ... },
  mounted() { ... }
}
</script>

<style scoped>
/* CSS */
</style>
```

### React (Functional Components)
```jsx
import { useState, useEffect } from 'react';
import ChildComponent from './ChildComponent';
import './MyComponent.css';

function MyComponent({ props }) {
  const [state, setState] = useState(...);
  
  useEffect(() => { ... }, []);
  
  const method = () => { ... };
  
  return (
    {/* JSX разметка */}
  );
}

export default MyComponent;
```

---

## 🎯 Управление состоянием

### Vue
```js
data() {
  return {
    count: 0,
    user: { name: 'Вася' }
  }
}

// Изменение
this.count = 1;
this.user.name = 'Петя'; // мутация OK
```

### React
```js
const [count, setCount] = useState(0);
const [user, setUser] = useState({ name: 'Вася' });

// Изменение
setCount(1);
setUser({ name: 'Петя' }); // нужен новый объект!
```

**Ключевое отличие:** React требует immutable обновления!

---

## 🔄 Жизненный цикл

| Vue | React | Когда |
|-----|-------|-------|
| `mounted()` | `useEffect(() => {}, [])` | После монтирования |
| `updated()` | `useEffect(() => {})` | После каждого рендера |
| `watch: { prop() {} }` | `useEffect(() => {}, [prop])` | При изменении prop |
| `beforeUnmount()` | `useEffect(() => () => {}, [])` | Перед размонтированием |

### Примеры

**Vue:**
```js
mounted() {
  this.fetchData();
},
watch: {
  userId(newVal) {
    this.fetchUser(newVal);
  }
}
```

**React:**
```js
useEffect(() => {
  fetchData();
}, []); // только при монтировании

useEffect(() => {
  fetchUser(userId);
}, [userId]); // при изменении userId
```

---

## 📝 Формы и v-model

### Vue (двустороннее связывание)
```vue
<input v-model="name" />
<input v-model.number="age" />
<checkbox v-model="checked" />
```

### React (управляемые компоненты)
```jsx
<input 
  value={name} 
  onChange={(e) => setName(e.target.value)} 
/>
<input 
  value={age} 
  onChange={(e) => setAge(Number(e.target.value))} 
/>
<input 
  type="checkbox" 
  checked={checked} 
  onChange={(e) => setChecked(e.target.checked)} 
/>
```

---

## 🔁 Циклы (списки)

### Vue
```vue
<div v-for="(item, index) in items" :key="item.id">
  {{ item.name }}
</div>
```

### React
```jsx
{items.map((item, index) => (
  <div key={item.id}>
    {item.name}
  </div>
))}
```

---

## ❓ Условный рендеринг

### Vue
```vue
<div v-if="isLoggedIn">Привет, пользователь!</div>
<div v-else-if="isGuest">Привет, гость!</div>
<div v-else>Войдите в систему</div>

<div v-show="isVisible">Показать/скрыть (CSS)</div>
```

### React
```jsx
{isLoggedIn && <div>Привет, пользователь!</div>}

{isLoggedIn ? (
  <div>Привет, пользователь!</div>
) : isGuest ? (
  <div>Привет, гость!</div>
) : (
  <div>Войдите в систему</div>
)}

{/* v-show аналога нет, используй style или className */}
<div style={{ display: isVisible ? 'block' : 'none' }}>...</div>
```

---

## 🎭 События

### Vue
```vue
<button @click="handleClick">Click</button>
<button @click="increment(5)">+5</button>
<form @submit.prevent="onSubmit">...</form>
<input @input="onInput" @keyup.enter="onEnter" />
```

### React
```jsx
<button onClick={handleClick}>Click</button>
<button onClick={() => increment(5)}>+5</button>
<form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>...</form>
<input onChange={onInput} onKeyUp={(e) => e.key === 'Enter' && onEnter()} />
```

**Модификаторы Vue (.prevent, .stop, .enter) в React делаются вручную**

---

## 📦 Props и Events

### Vue (родитель → дочерний)
```vue
<!-- Родитель -->
<ChildComponent 
  :name="userName" 
  :age="userAge"
  @update="handleUpdate"
  @delete="handleDelete"
/>

<!-- Дочерний -->
<script>
export default {
  props: {
    name: { type: String, required: true },
    age: Number
  },
  emits: ['update', 'delete'],
  methods: {
    doUpdate() {
      this.$emit('update', data);
    }
  }
}
</script>
```

### React (родитель → дочерний)
```jsx
// Родитель
<ChildComponent 
  name={userName}
  age={userAge}
  onUpdate={handleUpdate}
  onDelete={handleDelete}
/>

// Дочерний
function ChildComponent({ name, age, onUpdate, onDelete }) {
  const doUpdate = () => {
    onUpdate(data); // просто вызов функции
  };
  
  return ...;
}
```

**В React нет системы событий - всё через callbacks**

---

## 🎨 Стили и классы

### Vue
```vue
<div class="static" :class="{ active: isActive, 'text-bold': isBold }">
<div :class="[baseClass, isActive ? 'active' : '']">
<div :style="{ color: textColor, fontSize: size + 'px' }">
```

### React
```jsx
<div className={`static ${isActive ? 'active' : ''} ${isBold ? 'text-bold' : ''}`}>
<div className={`${baseClass} ${isActive ? 'active' : ''}`}>
<div style={{ color: textColor, fontSize: `${size}px` }}>
```

**class → className, style принимает объект с camelCase свойствами**

---

## 📚 Вычисляемые свойства

### Vue
```js
computed: {
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  },
  sortedItems() {
    return [...this.items].sort();
  }
}
```

### React
```js
// Вариант 1: обычная переменная (пересчитывается каждый рендер)
const fullName = `${firstName} ${lastName}`;

// Вариант 2: useMemo (кэширование)
import { useMemo } from 'react';

const sortedItems = useMemo(() => {
  return [...items].sort();
}, [items]); // пересчитать только при изменении items
```

---

## 🔧 Работа с массивами

### Vue (мутации допустимы)
```js
this.items.push(newItem);
this.items.splice(index, 1);
this.items[0] = updatedItem;
```

### React (immutable)
```js
setItems([...items, newItem]);
setItems(items.filter((_, i) => i !== index));
setItems(items.map((item, i) => i === 0 ? updatedItem : item));
```

---

## 🎯 Refs (доступ к DOM)

### Vue
```vue
<input ref="inputRef" />

<script>
export default {
  mounted() {
    this.$refs.inputRef.focus();
  }
}
</script>
```

### React
```jsx
import { useRef, useEffect } from 'react';

const inputRef = useRef(null);

useEffect(() => {
  inputRef.current.focus();
}, []);

return <input ref={inputRef} />;
```

---

## ⚡ Оптимизация производительности

### Vue
- Реактивность из коробки (Proxy API)
- `v-once` для статического контента
- `v-memo` для мемоизации (Vue 3)
- `computed` автоматически кэширует

### React
- `React.memo()` для мемоизации компонентов
- `useMemo()` для вычислений
- `useCallback()` для функций
- `key` для оптимизации списков

```jsx
// Мемоизация компонента
export default React.memo(ExpensiveComponent);

// Мемоизация вычислений
const expensiveValue = useMemo(() => computeExpensive(data), [data]);

// Мемоизация функций
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
```

---

## 📦 Общие библиотеки

| Задача | Vue | React |
|--------|-----|-------|
| Роутинг | Vue Router | React Router |
| State Management | Vuex, Pinia | Redux, Zustand, Jotai |
| Формы | VeeValidate | React Hook Form, Formik |
| UI библиотеки | Vuetify, Element Plus | Material-UI, Ant Design, Chakra UI |
| Анимации | Vue Transition | Framer Motion, React Spring |

---

## 🎓 Ключевые философские различия

### Vue
- ✅ Проще для начинающих
- ✅ Меньше boilerplate
- ✅ Двустороннее связывание из коробки
- ✅ Директивы (v-if, v-for) упрощают template
- ❌ Магия под капотом (реактивность)
- ❌ this может запутать

### React
- ✅ "Просто JavaScript" - меньше специфичного API
- ✅ Явный control flow
- ✅ Мощная экосистема
- ✅ Гибкость в подходах
- ❌ Больше кода для базовых вещей
- ❌ Immutability требует привыкания
- ❌ useEffect может быть сложным

---

## 🚀 Миграционная стратегия

1. **Компоненты без состояния** → Проще всего, почти 1:1
2. **Формы** → Самая большая разница (v-model → controlled)
3. **Списки** → v-for → map, не забывай key
4. **События** → @event → onEvent, $emit → callback
5. **Состояние** → data() → useState, мутации → immutable
6. **Жизненный цикл** → mounted → useEffect

---

## 📖 Полезные ресурсы

- [React Docs](https://react.dev/)
- [Vue to React Cheatsheet](https://vuejs-to-react.netlify.app/)
- [Thinking in React](https://react.dev/learn/thinking-in-react)

---

**Совет:** Не пытайся писать на React как на Vue! Примени React-way мышление:
- Думай в терминах immutability
- Используй композицию функций
- Не бойся создавать много мелких компонентов
- Полагайся на замыкания, а не на this

