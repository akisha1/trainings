# 🚀 Пошаговая инструкция по деплою

## Шаг 1: Создай GitHub репозиторий

1. Зайди на https://github.com
2. Нажми **New repository**
3. Название: `node-study` (или любое другое)
4. **НЕ** добавляй README, .gitignore, license (уже есть)
5. Нажми **Create repository**

6. **Скопируй команды**, которые GitHub покажет, или выполни:

```bash
cd /Users/akimrastopsha/Desktop/node-study
git remote add origin https://github.com/ТВОЙ-USERNAME/node-study.git
git branch -M main
git push -u origin main
```

**Замени `ТВОЙ-USERNAME` на свой GitHub username!**

---

## Шаг 2: Деплой Backend на Render

### 2.1 Создай аккаунт на Render

1. Зайди на https://render.com
2. Sign Up (можно через GitHub)
3. Подтверди email

### 2.2 Создай Web Service

1. В Dashboard нажми **New +** → **Web Service**
2. **Connect GitHub** → выбери репозиторий `node-study`
3. Настройки:
   - **Name:** `node-study-backend`
   - **Region:** `Frankfurt` (или ближайший)
   - **Branch:** `main`
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** `Free` (или выбери платный)

4. Нажми **Advanced** → **Add Environment Variable**:
   ```
   Key: MONGODB_URI
   Value: твой_mongodb_atlas_uri
   ```
   
   ```
   Key: NODE_ENV
   Value: production
   ```
   
   ```
   Key: FRONTEND_URL
   Value: (пока оставь пустым, обновим после деплоя фронта)
   ```

5. Нажми **Create Web Service**

6. **Дождись деплоя** (2-3 минуты)

7. **Скопируй URL** - будет что-то вроде:
   ```
   https://node-study-backend.onrender.com
   ```

8. **Проверь health check:**
   Открой в браузере: `https://node-study-backend.onrender.com/health`
   Должен вернуться: `{"status":"ok",...}`

---

## Шаг 3: Деплой Frontend на Vercel

### 3.1 Создай аккаунт на Vercel

1. Зайди на https://vercel.com
2. Sign Up (можно через GitHub)
3. Подтверди email

### 3.2 Импортируй проект

1. В Dashboard нажми **Add New...** → **Project**
2. **Import Git Repository** → выбери `node-study`
3. Настройки:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend-react`
   - **Build Command:** `npm run build` (должен быть автоматически)
   - **Output Directory:** `dist` (должен быть автоматически)
   - **Install Command:** `npm install`

4. **Environment Variables** → Add:
   ```
   Name: VITE_API_URL
   Value: https://node-study-backend.onrender.com/api/trainings
   ```
   (Замени на свой backend URL из шага 2!)

5. Нажми **Deploy**

6. **Дождись деплоя** (1-2 минуты)

7. **Скопируй URL** - будет что-то вроде:
   ```
   https://node-study-xxx.vercel.app
   ```

---

## Шаг 4: Обнови CORS в Backend

1. Вернись на **Render.com** → твой Web Service
2. **Environment** → Edit
3. Обнови переменную:
   ```
   Key: FRONTEND_URL
   Value: https://node-study-xxx.vercel.app
   ```
   (Вставь свой Vercel URL!)

4. **Save Changes** → Render автоматически перезапустит сервер

5. Подожди 1-2 минуты пока перезапустится

---

## Шаг 5: Проверка

1. Открой frontend URL: `https://node-study-xxx.vercel.app`
2. Открой консоль браузера (F12 → Console)
3. Должен быть лог: `🔗 API URL: https://node-study-backend.onrender.com/api/trainings`
4. Попробуй создать тренировку
5. Проверь MongoDB Atlas - данные должны появиться

---

## 🎉 Готово!

Твоё приложение теперь доступно всем пользователям интернета!

**Frontend:** https://твой-vercel-url.vercel.app
**Backend:** https://твой-render-url.onrender.com

---

## 🔧 Если что-то не работает

### CORS ошибка:
- Проверь, что `FRONTEND_URL` в Render точно совпадает с Vercel URL
- Убедись, что нет лишних слешей в конце
- Перезапусти backend после изменения переменных

### Backend не отвечает:
- Проверь `/health` endpoint
- На Render бесплатный план первый запрос может быть медленным (15-30 сек)
- Проверь логи в Render Dashboard → Logs

### Frontend не видит API:
- Проверь `VITE_API_URL` в Vercel → Settings → Environment Variables
- Убедись, что пересобрался после добавления переменной
- Проверь консоль браузера на ошибки

### MongoDB не подключается:
- Проверь MongoDB Atlas → Network Access
- Добавь IP: `0.0.0.0/0` (все IP) или IP Render платформы
- Проверь строку подключения в Render Environment Variables

---

## 📝 Полезные ссылки

- Render Dashboard: https://dashboard.render.com
- Vercel Dashboard: https://vercel.com/dashboard
- MongoDB Atlas: https://cloud.mongodb.com

---

**Удачи с деплоем!** 🚀

