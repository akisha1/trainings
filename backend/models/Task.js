// Модель Task для MongoDB
// Mongoose - это библиотека для работы с MongoDB в Node.js
// Модель определяет структуру документа (записи) в базе данных

const mongoose = require('mongoose');

// Определяем схему (структуру) задачи
// schema - это описание того, какие поля будет иметь документ в БД
const taskSchema = new mongoose.Schema({
  // title - заголовок задачи
  title: {
    type: String,        // Тип данных - строка
    required: true,     // Обязательное поле
    trim: true          // Удаляет пробелы в начале и конце
  },
  // completed - статус выполнения задачи
  completed: {
    type: Boolean,      // Тип данных - булево значение
    default: false     // Значение по умолчанию
  },
  // createdAt - время создания (автоматически добавляется)
  createdAt: {
    type: Date,
    default: Date.now   // Текущая дата/время по умолчанию
  }
}, {
  // timestamps автоматически добавляет createdAt и updatedAt
  timestamps: true
});

// Создаем модель из схемы
// 'Task' - название коллекции в MongoDB (будет 'tasks' во множественном числе)
// mongoose.model('Task', taskSchema) создаст коллекцию 'tasks' в БД
const Task = mongoose.model('Task', taskSchema);

// Экспортируем модель для использования в других файлах
module.exports = Task;


