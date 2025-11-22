# ⚙️ Быстрая настройка

## 1. Создайте файлы .env

### Backend: `backend/.env`
Создайте файл `backend/.env` и добавьте:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/node-study
FRONTEND_URL=http://localhost:5173
```

**Для MongoDB Atlas:**
```env
PORT=3000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/node-study?retryWrites=true&w=majority
FRONTEND_URL=http://localhost:5173
```

### Frontend: `frontend/.env`
Создайте файл `frontend/.env` и добавьте:

```env
VITE_API_URL=http://localhost:3000/api/tasks
```

## 2. Установите зависимости

```bash
# Backend
cd backend
npm install

# Frontend  
cd frontend
npm install
```

## 3. Запустите MongoDB

**Локально:**
```bash
# macOS
brew services start mongodb-community

# Или вручную
mongod
```

**Или используйте MongoDB Atlas** - создайте бесплатный кластер на https://www.mongodb.com/cloud/atlas

## 4. Запустите приложение

```bash
# Терминал 1 - Backend
cd backend
npm start

# Терминал 2 - Frontend
cd frontend
npm run dev
```

Готово! 🎉



