<!--
  TaskForm.vue - Компонент формы для добавления новой задачи
  
  Этот компонент:
  - Содержит поле ввода для новой задачи
  - Валидирует введенные данные
  - Отправляет запрос на сервер
  - Сообщает родительскому компоненту о добавлении задачи через событие
-->

<template>
  <form @submit.prevent="addTask" class="task-form">
    <!-- 
      @submit.prevent - слушаем событие submit и предотвращаем перезагрузку страницы
      v-model - двусторонняя привязка данных (input <-> newTaskTitle)
    -->
    <input
      v-model="newTaskTitle"
      type="text"
      class="task-input"
      placeholder="Введите новую задачу..."
      required
      :disabled="isSubmitting"
    >
    
    <!-- 
      :disabled - динамически отключаем кнопку во время отправки
      Это предотвращает множественные отправки одной задачи
    -->
    <button 
      type="submit" 
      class="btn btn-primary"
      :disabled="isSubmitting"
    >
      {{ isSubmitting ? 'Добавление...' : 'Добавить' }}
    </button>
  </form>
</template>

<script>
// Импортируем API функции
import * as api from '../api/tasks.js';

export default {
  name: 'TaskForm',

  // emits - объявляем события, которые компонент может отправлять
  // Это улучшает читаемость кода и помогает при отладке
  emits: ['task-added'],

  data() {
    return {
      newTaskTitle: '',    // Текст новой задачи
      isSubmitting: false  // Флаг процесса отправки
    };
  },

  methods: {
    // Метод добавления задачи
    async addTask() {
      // Проверяем, что поле не пустое (дополнительная валидация)
      if (!this.newTaskTitle.trim()) {
        return;
      }

      try {
        // Устанавливаем флаг отправки (отключит кнопку и input)
        this.isSubmitting = true;

        // Отправляем запрос на сервер для создания задачи
        const newTask = await api.createTask({
          title: this.newTaskTitle
        });

        // Отправляем событие родительскому компоненту
        // $emit отправляет событие вверх по иерархии компонентов
        // Первый параметр - имя события, второй - данные
        this.$emit('task-added', newTask);

        // Очищаем поле ввода после успешного добавления
        this.newTaskTitle = '';

        console.log('✅ Форма: задача создана', newTask);
      } catch (err) {
        // Обработка ошибок
        alert('Не удалось добавить задачу. Проверьте подключение к серверу.');
        console.error('❌ Форма: ошибка создания задачи', err);
      } finally {
        // finally выполняется всегда, независимо от успеха или ошибки
        this.isSubmitting = false;
      }
    }
  }
};
</script>

<style scoped>
.task-form {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
}

.task-input {
  flex: 1;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.task-input:focus {
  outline: none;
  border-color: #667eea;
}

/* Стили для отключенных элементов */
.task-input:disabled,
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>


