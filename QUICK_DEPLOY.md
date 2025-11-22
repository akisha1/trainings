# ⚡ Быстрый деплой за 5 минут

## 🎯 Что изменилось в коде

### Backend (server.js)
✅ CORS настроен для публичного доступа
✅ Health check endpoint: `/health`
✅ Обработка ошибок для продакшена
✅ Слушает на `0.0.0.0` (доступен извне)

### Frontend
✅ API клиент использует переменную окружения `VITE_API_URL`
✅ Работает с любым backend URL

---

## 🚀 Вариант 1: Render (Backend) + Vercel (Frontend)

### Backend на Render:

1. **GitHub репозиторий:**
   ```bash
   git init
   git add .
   git commit -m "Ready for deploy"
   git remote add origin https://github.com/твой-username/node-study.git
   git push
   ```

2. **На Render.com:**
   - New → Web Service
   - Connect GitHub → выбери репозиторий
   - **Settings:**
     - Name: `node-study-backend`
     - Root Directory: `backend`
     - Build Command: `npm install`
     - Start Command: `npm start`
   - **Environment Variables:**
     ```
     MONGODB_URI=твой_mongodb_atlas_uri
     NODE_ENV=production
     FRONTEND_URL=будет_обновлено_после_деплоя_фронта
     ```
   - Create Web Service
   - Получишь URL: `https://node-study-backend.onrender.com`

### Frontend на Vercel:

1. **На Vercel.com:**
   - Import Project → GitHub
   - **Settings:**
     - Root Directory: `frontend-react`
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - **Environment Variables:**
     ```
     VITE_API_URL=https://node-study-backend.onrender.com/api/trainings
     ```
   - Deploy
   - Получишь URL: `https://твой-проект.vercel.app`

2. **Обнови Backend:**
   - В Render → Environment Variables
   - Добавь/обнови:
     ```
     FRONTEND_URL=https://твой-проект.vercel.app
     ```
   - Backend перезапустится автоматически

---

## 🚀 Вариант 2: Railway (Backend) + Netlify (Frontend)

### Backend на Railway:

1. **На Railway.app:**
   - New Project → Deploy from GitHub
   - Выбери репозиторий
   - **Settings:**
     - Root Directory: `backend`
   - **Variables:**
     ```
     MONGODB_URI=твой_mongodb_atlas_uri
     NODE_ENV=production
     ```
   - Получишь URL: `https://твой-проект.railway.app`

### Frontend на Netlify:

1. **На Netlify.com:**
   - Add new site → Import from Git
   - **Build settings:**
     - Base directory: `frontend-react`
     - Build command: `npm run build`
     - Publish directory: `dist`
   - **Environment variables:**
     ```
     VITE_API_URL=https://твой-проект.railway.app/api/trainings
     ```
   - Deploy site

---

## ✅ Проверка

1. Открой frontend URL
2. Открой консоль браузера (F12)
3. Должен быть лог: `🔗 API URL: https://...`
4. Попробуй создать тренировку
5. Проверь MongoDB Atlas - данные должны появиться

---

## 🔧 Локальная проверка перед деплоем

### Backend:

```bash
cd backend
# Создай .env файл:
# MONGODB_URI=твой_uri
# NODE_ENV=production
# FRONTEND_URL=http://localhost:5175

npm start
# Проверь: http://localhost:3000/health
```

### Frontend:

```bash
cd frontend-react
# Создай .env файл:
# VITE_API_URL=http://localhost:3000/api/trainings

npm run build
npm run preview
# Проверь: http://localhost:4173
```

---

## 📝 Важные моменты

1. **MongoDB Atlas:**
   - Network Access → Add IP Address → `0.0.0.0/0` (все IP)
   - Или добавь IP платформы деплоя

2. **CORS:**
   - Если `FRONTEND_URL` не указан - разрешены все домены
   - Для безопасности укажи конкретный URL

3. **Переменные окружения:**
   - Backend: `.env` файл (локально) или в панели платформы (продакшен)
   - Frontend: `.env` файл (локально) или в панели платформы (продакшен)
   - Vite требует префикс `VITE_` для переменных

4. **Порты:**
   - Backend: `PORT` устанавливается платформой автоматически
   - Frontend: статический хостинг, порт не нужен

---

## 🐛 Частые проблемы

**CORS ошибка:**
- Проверь `FRONTEND_URL` в backend
- URL должен быть точным (с https://)

**Backend не отвечает:**
- Проверь `/health` endpoint
- На Render бесплатный план - первый запрос медленный

**Frontend не видит API:**
- Проверь `VITE_API_URL` в переменных окружения
- Пересобери проект после изменения переменных

---

**Готово!** Твоё приложение теперь доступно всем! 🌐

