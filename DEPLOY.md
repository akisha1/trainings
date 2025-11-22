# 🚀 Инструкция по деплою приложения

## 📋 Что нужно сделать

1. **Backend** → задеплоить на Render/Railway/Fly.io
2. **Frontend** → задеплоить на Vercel/Netlify
3. **MongoDB** → уже в облаке (Atlas)

---

## 🔧 Шаг 1: Подготовка Backend

### 1.1 Создай репозиторий на GitHub

```bash
cd /Users/akimrastopsha/Desktop/node-study
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/твой-username/node-study.git
git push -u origin main
```

### 1.2 Деплой на Render (бесплатно)

1. Зайди на https://render.com
2. Sign Up → New → Web Service
3. Подключи GitHub репозиторий
4. Настройки:
   - **Name:** `node-study-backend`
   - **Root Directory:** `backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

5. **Environment Variables:**
   ```
   MONGODB_URI=твой_mongodb_atlas_uri
   NODE_ENV=production
   FRONTEND_URL=https://твой-фронтенд.vercel.app
   ```

6. Нажми **Create Web Service**

7. Получишь URL вида: `https://node-study-backend.onrender.com`

**Важно:** На бесплатном плане сервер "засыпает" после 15 минут бездействия. Первый запрос может быть медленным.

---

### 1.3 Альтернатива: Railway

1. Зайди на https://railway.app
2. New Project → Deploy from GitHub
3. Выбери репозиторий
4. Настройки:
   - **Root Directory:** `backend`
   - **Start Command:** `npm start`

5. **Variables:**
   ```
   MONGODB_URI=твой_mongodb_atlas_uri
   NODE_ENV=production
   FRONTEND_URL=https://твой-фронтенд.vercel.app
   ```

6. Получишь URL: `https://твой-проект.railway.app`

---

## 🎨 Шаг 2: Подготовка Frontend

### 2.1 Vue Frontend (опционально)

Если хочешь задеплоить Vue версию:

1. Создай `.env` в папке `frontend/`:
   ```
   VITE_API_URL=https://твой-backend-url.onrender.com/api/trainings
   ```

2. Собери проект:
   ```bash
   cd frontend
   npm run build
   ```

3. Деплой на Vercel:
   - Зайди на https://vercel.com
   - Import Project → выбери репозиторий
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables:**
     ```
     VITE_API_URL=https://твой-backend-url.onrender.com/api/trainings
     ```

---

### 2.2 React Frontend (рекомендуется)

1. Создай `.env` в папке `frontend-react/`:
   ```
   VITE_API_URL=https://твой-backend-url.onrender.com/api/trainings
   ```

2. Деплой на Vercel:
   - Зайди на https://vercel.com
   - Import Project → выбери репозиторий
   - **Root Directory:** `frontend-react`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables:**
     ```
     VITE_API_URL=https://твой-backend-url.onrender.com/api/trainings
     ```

3. После деплоя получишь URL: `https://твой-проект.vercel.app`

4. **ВАЖНО:** Обнови `FRONTEND_URL` в backend:
   ```
   FRONTEND_URL=https://твой-проект.vercel.app
   ```

---

## 🔗 Шаг 3: Связывание Frontend и Backend

### 3.1 Обнови CORS в Backend

После деплоя frontend, обнови переменную окружения в backend:

```
FRONTEND_URL=https://твой-фронтенд.vercel.app
```

Backend перезапустится автоматически.

---

## ✅ Шаг 4: Проверка

1. Открой frontend URL: `https://твой-проект.vercel.app`
2. Проверь консоль браузера (F12) - должен быть лог: `🔗 API URL: https://...`
3. Попробуй создать тренировку
4. Проверь, что данные сохраняются в MongoDB Atlas

---

## 🛠️ Альтернативные платформы

### Backend

| Платформа | Бесплатно | Особенности |
|-----------|-----------|-------------|
| **Render** | ✅ Да | Засыпает после 15 мин, медленный старт |
| **Railway** | ✅ Да (кредиты) | Быстрый, удобный |
| **Fly.io** | ✅ Да | Глобальная сеть |
| **Heroku** | ❌ Нет | Платный, но стабильный |

### Frontend

| Платформа | Бесплатно | Особенности |
|-----------|-----------|-------------|
| **Vercel** | ✅ Да | Отлично для React/Vue, быстрый |
| **Netlify** | ✅ Да | Простой, хороший для статики |
| **Cloudflare Pages** | ✅ Да | Очень быстрый CDN |

---

## 📝 Чеклист деплоя

- [ ] Backend задеплоен (Render/Railway)
- [ ] Backend URL получен
- [ ] MongoDB Atlas подключён к backend
- [ ] Frontend задеплоен (Vercel/Netlify)
- [ ] `VITE_API_URL` указан в frontend
- [ ] `FRONTEND_URL` указан в backend
- [ ] CORS работает (нет ошибок в консоли)
- [ ] Приложение работает (можно создать тренировку)

---

## 🐛 Решение проблем

### Ошибка CORS

**Симптом:** `Access to fetch at '...' has been blocked by CORS policy`

**Решение:**
1. Проверь `FRONTEND_URL` в backend
2. Убедись, что URL точный (с https://, без слеша в конце)
3. Перезапусти backend после изменения переменных

---

### Backend не отвечает

**Симптом:** `Failed to fetch` или таймаут

**Решение:**
1. Проверь health endpoint: `https://твой-backend.onrender.com/health`
2. На Render бесплатный план - первый запрос может быть медленным
3. Проверь логи в панели Render

---

### Frontend не видит переменные окружения

**Симптом:** API запросы идут на localhost

**Решение:**
1. Убедись, что переменная начинается с `VITE_`
2. Пересобери проект: `npm run build`
3. В Vercel/Netlify добавь переменную в настройках проекта

---

## 🎯 Быстрый старт (Render + Vercel)

### Backend на Render:

```bash
# 1. Создай репозиторий
git init
git add .
git commit -m "Deploy ready"
git remote add origin https://github.com/username/node-study.git
git push

# 2. На Render:
# - New Web Service
# - Подключи GitHub
# - Root: backend
# - Start: npm start
# - Variables:
#   MONGODB_URI=твой_uri
#   FRONTEND_URL=https://твой-фронт.vercel.app
```

### Frontend на Vercel:

```bash
# 1. На Vercel:
# - Import Project
# - Root: frontend-react
# - Build: npm run build
# - Variables:
#   VITE_API_URL=https://твой-backend.onrender.com/api/trainings
```

---

## 📚 Полезные ссылки

- [Render Docs](https://render.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [MongoDB Atlas Network Access](https://www.mongodb.com/docs/atlas/security/ip-access-list/)

---

## 💡 Советы

1. **Начни с Render + Vercel** - самые простые для новичков
2. **Используй один репозиторий** - можно деплоить оба из одного репо
3. **Проверяй логи** - в панелях платформ есть логи ошибок
4. **Health check** - добавлен endpoint `/health` для мониторинга
5. **MongoDB Atlas** - убедись, что IP whitelist разрешает все (0.0.0.0/0) или IP платформы

---

**Готово!** После деплоя твоё приложение будет доступно всем пользователям интернета! 🌐
