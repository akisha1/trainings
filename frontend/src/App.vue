<template>
  <div class="app">
    <h1>💪 Мой тренировочный план</h1>

    <TrainingForm @training-added="handleTrainingAdded" />

    <div v-if="error" class="error">
      {{ error }}
    </div>

    <div v-if="loading" class="loading">
      Загрузка тренировок...
    </div>

    <TrainingList
      v-else
      :trainings="trainings"
      @training-updated="handleTrainingUpdated"
      @training-deleted="handleTrainingDeleted"
    />
  </div>
</template>

<script>
import TrainingForm from './components/TrainingForm.vue';
import TrainingList from './components/TrainingList.vue';
import * as api from './api/trainings.js';

export default {
  name: 'App',

  components: {
    TrainingForm,
    TrainingList
  },

  data() {
    return {
      trainings: [],
      loading: true,
      error: null
    };
  },

  methods: {
    async fetchTrainings() {
      try {
        this.loading = true;
        this.error = null;
        this.trainings = await api.getTrainings();
        console.log('✅ Тренировки загружены:', this.trainings);
      } catch (err) {
        this.error = 'Не удалось загрузить тренировки. Проверьте, запущен ли сервер на порту 3000.';
        console.error('❌ Ошибка загрузки:', err);
      } finally {
        this.loading = false;
      }
    },

    handleTrainingAdded(newTraining) {
      this.trainings.unshift(newTraining);
      console.log('✅ Тренировка добавлена:', newTraining);
    },

    handleTrainingUpdated(updatedTraining) {
      const index = this.trainings.findIndex(t => t._id === updatedTraining._id);
      if (index !== -1) {
        this.trainings.splice(index, 1, updatedTraining);
        console.log('✅ Тренировка обновлена:', updatedTraining);
      }
    },

    handleTrainingDeleted(trainingId) {
      this.trainings = this.trainings.filter(t => t._id !== trainingId);
      console.log('✅ Тренировка удалена, ID:', trainingId);
    }
  },

  mounted() {
    console.log('🎯 Компонент App смонтирован');
    this.fetchTrainings();
  }
};
</script>

<style scoped>
/* Стили компонента App */
</style>
