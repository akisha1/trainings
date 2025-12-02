# 🚀 Быстрый деплой приложения

## 📋 Что нужно сделать:

### 1. Backend на Render.com

1. Зайди на https://render.com
2. **New +** → **Web Service**
3. Подключи GitHub репозиторий: `akisha1/trainings`
4. Настройки:
   - **Name:** `trainings-backend`
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** `Free`

5. **Environment Variables:**
   ```
   MONGODB_URI=твой_mongodb_atlas_uri
   NODE_ENV=production
   FRONTEND_URL=https://твой-frontend.vercel.app
   ```

6. Нажми **Create Web Service**
7. Дождись деплоя (2-3 минуты)
8. Скопируй URL (например: `https://trainings-backend.onrender.com`)

---

### 2. Frontend на Vercel.com

1. Зайди на https://vercel.com
2. **Add New** → **Project**
3. Импортируй GitHub репозиторий: `akisha1/trainings`
4. Настройки:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend-react`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

5. **Environment Variables:**
   ```
   VITE_API_URL=https://твой-backend.onrender.com/api/trainings
   ```
   (Замени на URL твоего backend с Render)

6. Нажми **Deploy**
7. Дождись деплоя (1-2 минуты)
8. Скопируй URL (например: `https://trainings.vercel.app`)

---

### 3. Обнови Backend CORS

1. Вернись на Render.com
2. Открой свой Web Service
3. **Environment** → **Edit**
4. Обнови `FRONTEND_URL`:
   ```
   FRONTEND_URL=https://твой-frontend.vercel.app
   ```
5. Сохрани и подожди перезапуска

---

## ✅ Готово!

Твоё приложение доступно по адресу frontend URL!
