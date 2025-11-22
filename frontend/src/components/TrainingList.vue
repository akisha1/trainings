<template>
  <div class="training-list-wrapper">
    <div v-if="trainings.length > 0" class="trainings">
      <TrainingItem
        v-for="training in trainings"
        :key="training._id"
        :training="training"
        @update="handleUpdate"
        @delete="handleDelete"
      />
    </div>

    <div v-else class="empty-state">
      <p>📭 Тренировок пока нет. Добавьте первую тренировку!</p>
    </div>
  </div>
</template>

<script>
import TrainingItem from './TrainingItem.vue';

export default {
  name: 'TrainingList',

  components: {
    TrainingItem
  },

  props: {
    trainings: {
      type: Array,
      required: true,
      default: () => []
    }
  },

  emits: ['training-updated', 'training-deleted'],

  methods: {
    handleUpdate(updatedTraining) {
      this.$emit('training-updated', updatedTraining);
    },

    handleDelete(trainingId) {
      this.$emit('training-deleted', trainingId);
    }
  }
};
</script>

<style scoped>
.trainings {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>



