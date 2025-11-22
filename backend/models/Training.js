// Модель Training для MongoDB
// Хранит информацию о тренировочном дне: дата, упражнения и типы тренировок

const mongoose = require('mongoose');

// Определяем схему тренировочного дня
const trainingSchema = new mongoose.Schema({
  // date - дата тренировки
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  // exercises - массив упражнений
  exercises: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    setGroups: [{
      weight: {
        type: Number,
        default: null
      },
      sets: {
        type: Number,
        default: null
      },
      reps: {
        type: Number,
        default: null
      }
    }]
  }],
  // trainingTypes - типы тренировок (чекбоксы)
  trainingTypes: {
    abs: {           // Пресс
      type: Boolean,
      default: false
    },
    cardio: {        // Кардио
      type: Boolean,
      default: false
    },
    stretching: {    // Растяжка
      type: Boolean,
      default: false
    }
  }
}, {
  timestamps: true  // Автоматически добавляет createdAt и updatedAt
});

// Создаем модель
const Training = mongoose.model('Training', trainingSchema);

module.exports = Training;



