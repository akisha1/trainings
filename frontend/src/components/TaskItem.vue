<!--
  TaskItem.vue - Компонент отдельной задачи
  
  Этот компонент:
  - Отображает одну задачу
  - Позволяет отметить задачу как выполненную
  - Позволяет удалить задачу
  - Отправляет события родительскому компоненту
-->

<template>
  <!-- 
    :class - динамические CSS классы
    Если task.completed = true, добавляется класс 'completed'
  -->
  <li :class="['task-item', { completed: task.completed }]">
    <!-- Чекбокс для отметки задачи -->
    <input
      type="checkbox"
      :checked="task.completed"
      @change="toggleTask"
      class="task-checkbox"
      :disabled="isUpdating"
    >

    <!-- Заголовок задачи -->
    <span class="task-title">{{ task.title }}</span>

    <!-- Кнопка удаления -->
    <button
      @click="deleteTask"
      class="btn btn-danger"
      :disabled="isDeleting"
    >
      {{ isDeleting ? 'Удаление...' : 'Удалить' }}
    </button>
  </li>
</template>

<script>
// Импортируем API функции
import * as api from '../api/tasks.js';

export default {
  name: 'TaskItem',

  // props - получаем данные задачи от родительского компонента
  props: {
    task: {
      type: Object,    // Тип: объект
      required: true   // Обязательный параметр
    }
  },

  // События, которые компонент может отправлять
  emits: ['toggle', 'delete'],

  data() {
    return {
      isUpdating: false,  // Флаг процесса обновления
      isDeleting: false   // Флаг процесса удаления
    };
  },

  methods: {
    // Метод переключения статуса задачи
    async toggleTask() {
      try {
        this.isUpdating = true;

        // Отправляем запрос на сервер для обновления задачи
        const updatedTask = await api.updateTask(this.task.id, {
          ...this.task,
          completed: !this.task.completed // Инвертируем статус
        });

        // Отправляем событие родителю с обновленной задачей
        this.$emit('toggle', updatedTask);

        console.log('✅ Задача обновлена:', updatedTask);
      } catch (err) {
        alert('Не удалось обновить задачу');
        console.error('❌ Ошибка обновления задачи:', err);
      } finally {
        this.isUpdating = false;
      }
    },

    // Метод удаления задачи
    async deleteTask() {
      // Запрашиваем подтверждение у пользователя
      if (!confirm('Вы уверены, что хотите удалить эту задачу?')) {
        return;
      }

      try {
        this.isDeleting = true;

        // Отправляем запрос на сервер для удаления задачи
        await api.deleteTask(this.task.id);

        // Отправляем событие родителю с ID удаленной задачи
        this.$emit('delete', this.task.id);

        console.log('✅ Задача удалена, ID:', this.task.id);
      } catch (err) {
        alert('Не удалось удалить задачу');
        console.error('❌ Ошибка удаления задачи:', err);
      } finally {
        this.isDeleting = false;
      }
    }
  }
};
</script>

<style scoped>
.task-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  margin-bottom: 10px;
  background: #f9fafb;
  border-radius: 5px;
  transition: all 0.3s;
}

.task-item:hover {
  background: #f3f4f6;
  transform: translateX(5px);
}

/* Стили для выполненной задачи */
.task-item.completed {
  opacity: 0.6;
}

.task-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.task-title {
  flex: 1;
  font-size: 16px;
  transition: all 0.3s;
}

/* Зачеркиваем текст выполненной задачи */
.task-item.completed .task-title {
  text-decoration: line-through;
  color: #9ca3af;
}

/* Отключенные элементы */
.task-checkbox:disabled {
  cursor: not-allowed;
}
</style>


