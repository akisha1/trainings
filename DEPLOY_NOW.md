# ⚡ ДЕПЛОЙ СЕЙЧАС - Шпаргалка

## ✅ Что уже готово:
- ✅ Git репозиторий инициализирован
- ✅ Все файлы закоммичены
- ✅ Backend адаптирован для продакшена
- ✅ Frontend настроен на переменные окружения

---

## 🚀 ШАГ 1: GitHub (2 минуты)

### 1.1 Создай репозиторий
1. Открой https://github.com/new
2. Repository name: `node-study`
3. **НЕ** ставь галочки (README, .gitignore уже есть)
4. Нажми **Create repository**

### 1.2 Запушь код
```bash
cd /Users/akimrastopsha/Desktop/node-study

# Замени ТВОЙ-USERNAME на свой GitHub username!
git remote add origin https://github.com/ТВОЙ-USERNAME/node-study.git
git branch -M main
git push -u origin main
```

---

## 🚀 ШАГ 2: Backend на Render (5 минут)

### 2.1 Создай Web Service
1. Открой https://render.com → Sign Up (через GitHub)
2. **New +** → **Web Service**
3. **Connect GitHub** → выбери `node-study`
4. Заполни:
   - **Name:** `node-study-backend`
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** `Free`

### 2.2 Environment Variables
Добавь 3 переменные:
```
MONGODB_URI = твой_mongodb_atlas_uri
NODE_ENV = production
FRONTEND_URL = (пока пусто, обновим после фронта)
```

### 2.3 Деплой
- Нажми **Create Web Service**
- Подожди 2-3 минуты
- **Скопируй URL:** `https://node-study-backend.onrender.com`

### 2.4 Проверка
Открой: `https://твой-backend.onrender.com/health`
Должно быть: `{"status":"ok",...}`

---

## 🚀 ШАГ 3: Frontend на Vercel (3 минуты)

### 3.1 Импортируй проект
1. Открой https://vercel.com → Sign Up (через GitHub)
2. **Add New...** → **Project**
3. **Import** → выбери `node-study`

### 3.2 Настройки
- **Root Directory:** `frontend-react`
- **Build Command:** `npm run build` (автоматически)
- **Output Directory:** `dist` (автоматически)

### 3.3 Environment Variable
```
VITE_API_URL = https://твой-backend.onrender.com/api/trainings
```
(Вставь свой backend URL из шага 2!)

### 3.4 Деплой
- Нажми **Deploy**
- Подожди 1-2 минуты
- **Скопируй URL:** `https://твой-проект.vercel.app`

---

## 🚀 ШАГ 4: Обнови CORS (1 минута)

1. Вернись на **Render.com** → твой Web Service
2. **Environment** → Edit
3. Обнови:
   ```
   FRONTEND_URL = https://твой-vercel-url.vercel.app
   ```
4. **Save** → подожди перезапуск (1-2 минуты)

---

## ✅ ШАГ 5: Проверка

1. Открой frontend: `https://твой-vercel-url.vercel.app`
2. F12 → Console → должен быть: `🔗 API URL: https://...`
3. Создай тренировку
4. Проверь MongoDB Atlas - данные должны появиться

---

## 🎉 ГОТОВО!

**Твоё приложение доступно всем:**
- Frontend: `https://твой-vercel-url.vercel.app`
- Backend: `https://твой-render-url.onrender.com`

---

## 🔧 Быстрая проверка

```bash
# Health check backend
curl https://твой-backend.onrender.com/health

# Должно вернуть: {"status":"ok",...}
```

---

## 📝 Важные URL для сохранения

Запиши куда-нибудь:
- **Backend URL:** `https://...`
- **Frontend URL:** `https://...`
- **MongoDB URI:** `mongodb+srv://...`

---

**Время деплоя: ~10-15 минут** ⏱️

