// Импортируем необходимые модули
const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Загружаем переменные окружения из .env файла

// Импортируем функцию подключения к БД
const connectDB = require('./config/database');

// Импортируем модель Training
const Training = require('./models/Training');

// Создаем экземпляр приложения Express
const app = express();

// Получаем порт из переменных окружения или используем 3000 по умолчанию
const PORT = process.env.PORT || 3000;

// Middleware для парсинга JSON в теле запроса
app.use(express.json());

/**
 * НАСТРОЙКИ CORS ДЛЯ ПУБЛИЧНОГО ДОСТУПА
 * 
 * ВАРИАНТ 1: Разрешить все домены (для публичного API)
 * CORS - это механизм безопасности браузера
 * Разрешает ли frontend делать запросы к backend с другого домена
 * 
 * ВАРИАНТ 2: Разрешить только конкретные домены (рекомендуется для продакшена)
 * Укажи FRONTEND_URL в переменных окружения
 */
const corsOptions = {
  origin: function (origin, callback) {
    // Разрешаем запросы без origin (Postman, curl, мобильные приложения)
    if (!origin) return callback(null, true);
    
    // Для разработки разрешаем все localhost порты
    if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
      return callback(null, true);
    }
    
    // В продакшене: разрешаем конкретный домен из переменных окружения
    const allowedOrigins = process.env.FRONTEND_URL 
      ? process.env.FRONTEND_URL.split(',').map(url => url.trim())
      : [];
    
    if (allowedOrigins.length > 0) {
      // Проверяем, есть ли origin в списке разрешённых
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      // Если указан FRONTEND_URL, но origin не совпадает - блокируем
      callback(new Error('Not allowed by CORS'));
    } else {
      // Если FRONTEND_URL не указан - разрешаем все (для публичного API)
      // ВНИМАНИЕ: Это менее безопасно, но удобно для начала
      callback(null, true);
    }
  },
  credentials: true, // Разрешаем отправку cookies/credentials
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));

// Подключаемся к базе данных при запуске сервера
connectDB();

// === МАРШРУТЫ (ROUTES) ===

/**
 * HEALTH CHECK ENDPOINT
 * 
 * Используется для проверки работоспособности сервера
 * Полезно для мониторинга и деплоя
 */
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// GET /api/trainings - получить все тренировки
// Сортируем по дате (новые сначала)
app.get('/api/trainings', async (req, res) => {
  try {
    console.log('Получен запрос на получение всех тренировок');
    const trainings = await Training.find({}).sort({ date: -1 });
    res.json(trainings);
  } catch (error) {
    console.error('Ошибка при получении тренировок:', error);
    res.status(500).json({ error: 'Ошибка сервера при получении тренировок' });
  }
});

// GET /api/trainings/:id - получить одну тренировку по ID
app.get('/api/trainings/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const training = await Training.findById(id);
    
    if (!training) {
      return res.status(404).json({ error: 'Тренировка не найдена' });
    }
    
    res.json(training);
  } catch (error) {
    console.error('Ошибка при получении тренировки:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Неверный формат ID' });
    }
    
    res.status(500).json({ error: 'Ошибка сервера при получении тренировки' });
  }
});

// POST /api/trainings - создать новую тренировку
app.post('/api/trainings', async (req, res) => {
  try {
    console.log('Получен запрос на создание новой тренировки:', req.body);
    
    // Валидация: должен быть хотя бы один тип тренировки
    const trainingTypes = req.body.trainingTypes || {};
    // if (!trainingTypes.abs && !trainingTypes.cardio && !trainingTypes.stretching) {
    //   return res.status(400).json({ error: 'Выберите хотя бы один тип тренировки' });
    // }
    
    const newTraining = await Training.create({
      date: req.body.date || new Date(),
      exercises: req.body.exercises || [],
      trainingTypes: trainingTypes
    });
    
    console.log('Тренировка создана:', newTraining);
    res.status(201).json(newTraining);
  } catch (error) {
    console.error('Ошибка при создании тренировки:', error);
    res.status(500).json({ error: 'Ошибка сервера при создании тренировки' });
  }
});

// PUT /api/trainings/:id - обновить тренировку
app.put('/api/trainings/:id', async (req, res) => {
  try {
    const id = req.params.id;
    console.log(`Получен запрос на обновление тренировки с ID: ${id}`, req.body);
    
    const updatedTraining = await Training.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!updatedTraining) {
      return res.status(404).json({ error: 'Тренировка не найдена' });
    }
    
    res.json(updatedTraining);
  } catch (error) {
    console.error('Ошибка при обновлении тренировки:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Неверный формат ID' });
    }
    
    res.status(500).json({ error: 'Ошибка сервера при обновлении тренировки' });
  }
});

// DELETE /api/trainings/:id - удалить тренировку
app.delete('/api/trainings/:id', async (req, res) => {
  try {
    const id = req.params.id;
    console.log(`Получен запрос на удаление тренировки с ID: ${id}`);
    
    const training = await Training.findByIdAndDelete(id);
    
    if (!training) {
      return res.status(404).json({ error: 'Тренировка не найдена' });
    }
    
    res.status(204).send();
  } catch (error) {
    console.error('Ошибка при удалении тренировки:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Неверный формат ID' });
    }
    
    res.status(500).json({ error: 'Ошибка сервера при удалении тренировки' });
  }
});

/**
 * ОБРАБОТКА НЕИЗВЕСТНЫХ МАРШРУТОВ (404)
 * 
 * Должен быть последним, после всех маршрутов
 */
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Маршрут не найден',
    path: req.path,
    method: req.method
  });
});

/**
 * ГЛОБАЛЬНАЯ ОБРАБОТКА ОШИБОК
 * 
 * Перехватывает все необработанные ошибки
 * Важно для продакшена - не показываем stack trace пользователям
 */
app.use((err, req, res, next) => {
  console.error('❌ Необработанная ошибка:', err);
  
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production' 
      ? 'Внутренняя ошибка сервера' 
      : err.message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
});

/**
 * ЗАПУСК СЕРВЕРА
 * 
 * PORT берётся из переменных окружения
 * На платформах деплоя (Render, Railway) PORT устанавливается автоматически
 */
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
╔═══════════════════════════════════════╗
║  Сервер запущен!                      ║
║  Адрес: http://0.0.0.0:${PORT}         ║
║  API доступен по: /api/trainings      ║
║  Health check: /health               ║
║  Режим: ${process.env.NODE_ENV || 'development'}              ║
╚═══════════════════════════════════════╝
  `);
});
