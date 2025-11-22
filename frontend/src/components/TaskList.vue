<!--
  TaskList.vue - Компонент списка задач
  
  Этот компонент:
  - Получает массив задач через props
  - Отображает список задач или пустое состояние
  - Использует компонент TaskItem для каждой задачи
-->

<template>
  <div class="task-list-wrapper">
    <!-- Проверяем, есть ли задачи -->
    <ul v-if="tasks.length > 0" class="task-list">
      <!-- 
        v-for - цикл для рендеринга списка
        :key - уникальный ключ для каждого элемента (оптимизация Vue)
        Для каждой задачи создаем компонент TaskItem
      -->
      <TaskItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @toggle="handleToggle"
        @delete="handleDelete"
      />
    </ul>

    <!-- Пустое состояние - показывается когда нет задач -->
    <div v-else class="empty-state">
      <p>📭 Задач пока нет. Добавьте первую задачу!</p>
    </div>
  </div>
</template>

<script>
// Импортируем компонент отдельной задачи
import TaskItem from './TaskItem.vue';

export default {
  name: 'TaskList',

  components: {
    TaskItem
  },

  // props - данные, которые компонент получает от родителя
  props: {
    // tasks - массив задач
    tasks: {
      type: Array,      // Тип данных
      required: true,   // Обязательный параметр
      default: () => [] // Значение по умолчанию (пустой массив)
    }
  },

  // emits - события, которые компонент отправляет родителю
  emits: ['task-toggled', 'task-deleted'],

  methods: {
    // Обработчик переключения статуса задачи
    // Получаем обновленную задачу от TaskItem и пробрасываем событие выше
    handleToggle(updatedTask) {
      this.$emit('task-toggled', updatedTask);
    },

    // Обработчик удаления задачи
    // Получаем ID удаленной задачи и пробрасываем событие выше
    handleDelete(taskId) {
      this.$emit('task-deleted', taskId);
    }
  }
};
</script>

<style scoped>
.task-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
</style>


