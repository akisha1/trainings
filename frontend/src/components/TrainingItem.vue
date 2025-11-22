<template>
  <div class="training-item">
    <div class="training-header">
      <div class="training-date">
        <span class="date-day">{{ formatDate(training.date) }}</span>
        <span class="date-weekday">{{ formatWeekday(training.date) }}</span>
      </div>
      <button
        @click="deleteTraining"
        class="btn btn-danger"
        :disabled="isDeleting"
      >
        {{ isDeleting ? '...' : 'Удалить' }}
      </button>
    </div>

    <div class="training-body">
      <div class="exercises-section">
        <h3>Упражнения:</h3>
        <div class="exercises">
          <div v-for="(exercise, index) in training.exercises" :key="index" class="exercise-block">
            <div class="exercise-name">{{ exercise.name }}</div>
            <div v-if="exercise.setGroups && exercise.setGroups.length > 0" class="set-groups-list">
              <div 
                v-for="(setGroup, sgIndex) in exercise.setGroups" 
                :key="sgIndex"
                class="set-group-badge"
              >
                <span v-if="setGroup.weight" class="badge-weight">{{ setGroup.weight }} кг</span>
                <span v-if="setGroup.weight && (setGroup.sets || setGroup.reps)" class="separator">×</span>
                <span v-if="setGroup.sets" class="badge-sets">{{ setGroup.sets }} подх.</span>
                <span v-if="setGroup.sets && setGroup.reps" class="separator">×</span>
                <span v-if="setGroup.reps" class="badge-reps">{{ setGroup.reps }} повт.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="type-checkboxes">
        <label class="type-checkbox">
          <input
            type="checkbox"
            :checked="training.trainingTypes.abs"
            @change="toggleType('abs')"
            :disabled="isUpdating"
          >
          <span>💪 Пресс</span>
        </label>
        <label class="type-checkbox">
          <input
            type="checkbox"
            :checked="training.trainingTypes.cardio"
            @change="toggleType('cardio')"
            :disabled="isUpdating"
          >
          <span>🏃 Кардио</span>
        </label>
        <label class="type-checkbox">
          <input
            type="checkbox"
            :checked="training.trainingTypes.stretching"
            @change="toggleType('stretching')"
            :disabled="isUpdating"
          >
          <span>🧘 Растяжка</span>
        </label>
      </div>
    </div>
  </div>
</template>

<script>
import * as api from '../api/trainings.js';

export default {
  name: 'TrainingItem',

  props: {
    training: {
      type: Object,
      required: true
    }
  },

  emits: ['update', 'delete'],

  data() {
    return {
      isUpdating: false,
      isDeleting: false
    };
  },

  methods: {
    formatDate(dateString) {
      const date = new Date(dateString);
      const day = date.getDate();
      const month = date.toLocaleString('ru', { month: 'short' });
      return `${day} ${month}`;
    },

    formatWeekday(dateString) {
      const date = new Date(dateString);
      return date.toLocaleString('ru', { weekday: 'long' });
    },

    async toggleType(type) {
      try {
        this.isUpdating = true;

        const updatedTraining = await api.updateTraining(this.training._id, {
          ...this.training,
          trainingTypes: {
            ...this.training.trainingTypes,
            [type]: !this.training.trainingTypes[type]
          }
        });

        this.$emit('update', updatedTraining);
        console.log('✅ Тип тренировки обновлен:', updatedTraining);
      } catch (err) {
        alert('Не удалось обновить тип тренировки');
        console.error('❌ Ошибка обновления типа:', err);
      } finally {
        this.isUpdating = false;
      }
    },

    async deleteTraining() {
      if (!confirm('Вы уверены, что хотите удалить эту тренировку?')) {
        return;
      }

      try {
        this.isDeleting = true;

        await api.deleteTraining(this.training._id);
        this.$emit('delete', this.training._id);

        console.log('✅ Тренировка удалена, ID:', this.training._id);
      } catch (err) {
        alert('Не удалось удалить тренировку');
        console.error('❌ Ошибка удаления тренировки:', err);
      } finally {
        this.isDeleting = false;
      }
    }
  }
};
</script>

<style scoped>
.training-item {
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  padding: 20px;
  transition: all 0.3s;
}

.training-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.training-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid #f3f4f6;
}

.training-date {
  display: flex;
  flex-direction: column;
}

.date-day {
  font-size: 24px;
  font-weight: 700;
  color: #667eea;
}

.date-weekday {
  font-size: 14px;
  color: #6b7280;
  text-transform: capitalize;
}

.training-body {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.exercises-section h3 {
  font-size: 16px;
  margin-bottom: 10px;
  color: #374151;
}

.exercises {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.exercise-block {
  padding: 12px;
  background: #f9fafb;
  border-left: 3px solid #667eea;
  border-radius: 5px;
}

.exercise-name {
  font-weight: 600;
  font-size: 15px;
  color: #374151;
  margin-bottom: 8px;
}

.set-groups-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-left: 12px;
}

.set-group-badge {
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 13px;
  font-weight: 600;
}

.badge-weight {
  background: #dbeafe;
  color: #1e40af;
  padding: 3px 10px;
  border-radius: 4px;
}

.badge-sets {
  background: #fef3c7;
  color: #92400e;
  padding: 3px 10px;
  border-radius: 4px;
}

.badge-reps {
  background: #e9d5ff;
  color: #6b21a8;
  padding: 3px 10px;
  border-radius: 4px;
}

.separator {
  color: #9ca3af;
  font-weight: 400;
}

.type-checkboxes {
  display: flex;
  gap: 15px;
  padding-top: 15px;
  border-top: 1px solid #f3f4f6;
}

.type-checkbox {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  padding: 8px 12px;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 5px;
  transition: all 0.3s;
}

.type-checkbox:hover {
  border-color: #667eea;
}

.type-checkbox input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.type-checkbox:has(input:checked) {
  background: #eef2ff;
  border-color: #667eea;
}

.type-checkbox input[type="checkbox"]:disabled {
  cursor: not-allowed;
}
</style>



