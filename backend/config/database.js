// Конфигурация подключения к MongoDB
// Этот файл устанавливает соединение с базой данных

const mongoose = require('mongoose');

// Получаем строку подключения из переменных окружения
// process.env - объект с переменными окружения
// MONGODB_URI - адрес базы данных (можно задать в .env файле или на сервере)
console.log('MONGODB_URI', process.env.MONGODB_URI);
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/node-study';

// Функция для подключения к базе данных
async function connectDB() {
  try {
    // mongoose.connect() устанавливает соединение с MongoDB
    // В новых версиях Mongoose (4+) опции useNewUrlParser и useUnifiedTopology не нужны
    // Они используются по умолчанию
    await mongoose.connect(MONGODB_URI);

    console.log('✅ MongoDB подключена успешно');
    // Выводим только имя базы данных, скрывая пароль
    const dbName = MONGODB_URI.split('/').pop()?.split('?')[0] || 'unknown';
    console.log(`📍 База данных: ${dbName}`);
  } catch (error) {
    // Если подключение не удалось, выводим ошибку и завершаем процесс
    console.error('❌ Ошибка подключения к MongoDB:', error.message);
    process.exit(1); // Завершаем процесс с кодом ошибки
  }
}

// Слушаем события подключения
mongoose.connection.on('connected', () => {
  console.log('🔌 Mongoose подключен к MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ Ошибка Mongoose:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️  Mongoose отключен от MongoDB');
});

// Экспортируем функцию подключения
module.exports = connectDB;

