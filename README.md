# 📚 Учебный проект: Node.js + Vue.js

Полноценное приложение "Список задач" для изучения основ Node.js и Vue.js.

## 🎯 Что вы изучите

### Backend (Node.js + MongoDB):
- Создание REST API с помощью Express
- Работа с MongoDB через Mongoose
- Модели данных и схемы
- Обработка HTTP запросов (GET, POST, PUT, DELETE)
- Работа с JSON
- Middleware (CORS, body parsing)
- Роутинг
- Переменные окружения (.env)

### Frontend (Vue.js 3 + Vite):
- Компонентная архитектура (`.vue` файлы)
- Реактивность данных
- Props и Events (связь компонентов)
- Двустороннее связывание (v-model)
- Условный рендеринг (v-if, v-else)
- Циклы (v-for)
- Обработка событий (@click, @submit)
- Асинхронные запросы (fetch API)
- Хуки жизненного цикла (mounted)
- Модульность (отдельный API слой)
- Vite - современный сборщик
- Hot Module Replacement (HMR)

## 📁 Структура проекта

```
node-study/
├── backend/
│   ├── config/
│   │   └── database.js # Подключение к MongoDB
│   ├── models/
│   │   └── Task.js     # Модель задачи (Mongoose)
│   ├── server.js       # Сервер Node.js с REST API
│   ├── .env            # Переменные окружения (создать вручную)
│   └── package.json    # Зависимости backend
├── frontend/
│   ├── src/
│   │   ├── components/       # Vue компоненты
│   │   │   ├── TaskForm.vue  # Форма добавления задачи
│   │   │   ├── TaskList.vue  # Список задач
│   │   │   └── TaskItem.vue  # Отдельная задача
│   │   ├── api/
│   │   │   └── tasks.js      # API функции
│   │   ├── App.vue           # Корневой компонент
│   │   ├── main.js           # Точка входа
│   │   └── style.css         # Глобальные стили
│   ├── index.html            # HTML шаблон
│   ├── vite.config.js        # Конфигурация Vite
│   └── package.json          # Зависимости frontend
└── README.md                 # Этот файл
```

## 🚀 Как запустить

> 💡 **Быстрая настройка**: См. [SETUP.md](./SETUP.md) для пошаговой инструкции

### 1. Установка MongoDB

**Вариант 1: MongoDB Atlas (Облачная база, бесплатно)**
1. Зарегистрируйтесь на [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Создайте бесплатный кластер
3. Получите Connection String
4. Используйте его в `.env` файле

**Вариант 2: Локальная MongoDB**
```bash
# macOS
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### 2. Настройка переменных окружения

**Backend:**
Создайте файл `backend/.env`:
```bash
PORT=3000
MONGODB_URI=mongodb://localhost:27017/node-study
# Или для Atlas:
# MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/node-study
FRONTEND_URL=http://localhost:5173
```

**Frontend:**
Создайте файл `frontend/.env`:
```bash
VITE_API_URL=http://localhost:3000/api/tasks
```

### 3. Установка зависимостей

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 4. Запуск приложения

**Backend (в одном терминале):**
```bash
cd backend
npm start
```
Сервер запустится на `http://localhost:3000` и подключится к MongoDB

**Frontend (в другом терминале):**
```bash
cd frontend
npm run dev
```
Dev-сервер запустится на `http://localhost:5173` (браузер откроется автоматически)

### 5. Готово! 🎉

Откройте `http://localhost:5173` в браузере. Данные теперь сохраняются в MongoDB!

## 🔍 Как это работает

### Backend (API):

1. **GET /api/tasks** - получить все задачи
2. **GET /api/tasks/:id** - получить задачу по ID
3. **POST /api/tasks** - создать новую задачу
4. **PUT /api/tasks/:id** - обновить задачу
5. **DELETE /api/tasks/:id** - удалить задачу

### Frontend:

1. При загрузке страницы Vue делает запрос к API и получает список задач
2. При добавлении задачи отправляется POST запрос
3. При клике на чекбокс отправляется PUT запрос для обновления статуса
4. При клике на "Удалить" отправляется DELETE запрос

## 📝 Примеры использования API

### С помощью curl:

```bash
# Получить все задачи
curl http://localhost:3000/api/tasks

# Создать задачу
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Новая задача"}'

# Обновить задачу
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Удалить задачу
curl -X DELETE http://localhost:3000/api/tasks/1
```

## 🏗️ Архитектура приложения

### Поток данных:

1. **Загрузка задач**:
   - `App.vue` → `api/tasks.js` → Backend → возврат данных → обновление state
   
2. **Добавление задачи**:
   - `TaskForm.vue` → `api/tasks.js` → Backend → emit события → `App.vue` обновляет список

3. **Переключение/Удаление**:
   - `TaskItem.vue` → `api/tasks.js` → Backend → emit события → `TaskList.vue` → `App.vue`

### Компоненты:

- **App.vue** - корневой компонент, управляет общим состоянием
- **TaskForm.vue** - форма добавления, отправляет событие `task-added`
- **TaskList.vue** - список, передает props и пробрасывает события
- **TaskItem.vue** - отдельная задача, управляет своим состоянием

## 🎓 Задания для практики

1. **Легкий уровень**:
   - Добавьте счетчик выполненных задач в App.vue
   - Создайте компонент TaskStats.vue для статистики
   - Измените цветовую схему в style.css

2. **Средний уровень**:
   - Добавьте возможность редактировать текст задачи (новый компонент)
   - Добавьте фильтры (все/активные/выполненные)
   - Добавьте приоритеты задач и сортировку

3. **Продвинутый уровень**:
   - Подключите базу данных (MongoDB или PostgreSQL)
   - Добавьте Vuex/Pinia для управления состоянием
   - Добавьте Vue Router для нескольких страниц
   - Создайте систему аутентификации

## 🛠 Технологии

- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: Vue 3, Vite, Fetch API
- **База данных**: MongoDB (локально или Atlas)
- **Dev Tools**: Vite Dev Server, Hot Module Replacement
- **Стиль кода**: ES6+, async/await, модули

## 🌐 Деплой на внешний сервер

Хотите задеплоить приложение в интернет? См. [DEPLOY.md](./DEPLOY.md) для подробных инструкций:
- Настройка MongoDB Atlas
- Деплой на Railway/Render
- Деплой фронтенда на Vercel/Netlify

## 📖 Полезные ссылки

- [Node.js документация](https://nodejs.org/docs)
- [Express.js документация](https://expressjs.com/)
- [Vue 3 документация](https://vuejs.org/)
- [MDN Web Docs - Fetch API](https://developer.mozilla.org/ru/docs/Web/API/Fetch_API)

## 💡 Советы по изучению

1. **Читайте комментарии** - каждая строка кода объяснена
2. **Изучайте структуру**:
   - Начните с `backend/server.js` - поймите API
   - Затем `frontend/src/main.js` - точка входа Vue
   - Изучите `App.vue` - корневой компонент
   - Посмотрите компоненты в `components/` - архитектура
   - Изучите `api/tasks.js` - слой работы с API

3. **Экспериментируйте**:
   - Измените стили компонентов
   - Добавьте новые поля в задачи
   - Создайте свои компоненты

4. **Используйте инструменты разработчика**:
   - Консоль браузера (F12) - для отладки
   - Vue DevTools - расширение для отладки Vue
   - Network в DevTools - смотрите HTTP запросы
   - Sources - ставьте breakpoints

5. **Понимайте поток данных**:
   - Props передают данные вниз (родитель → ребенок)
   - Events передают данные вверх (ребенок → родитель)
   - State хранится в App.vue

## 🔧 Полезные команды

```bash
# Backend
npm start      # Запуск сервера
npm run dev    # Запуск с nodemon (автоперезагрузка)

# Frontend
npm run dev    # Запуск dev-сервера
npm run build  # Сборка для продакшена
npm run preview # Просмотр production сборки
```

## 🐛 Отладка

Если что-то не работает:

1. **Frontend не подключается к Backend**:
   - Проверьте, запущен ли backend на порту 3000
   - Проверьте API_URL в `frontend/src/api/tasks.js`

2. **Изменения не отображаются**:
   - Vite автоматически перезагружает (HMR)
   - Попробуйте перезапустить `npm run dev`

3. **Ошибки в консоли**:
   - Откройте DevTools (F12) и читайте сообщения
   - Все ошибки имеют понятное описание

Удачи в изучении! 🚀

