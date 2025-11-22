<template>
  <form @submit.prevent="addTraining" class="training-form">
    <div class="form-group">
      <label>Дата тренировки:</label>
      <input
        v-model="trainingDate"
        type="date"
        class="form-input"
        required
      >
    </div>

    <div class="form-group">
      <label>Упражнения:</label>
      <div class="exercises-list">
        <div
          v-for="(exercise, exerciseIndex) in exercises"
          :key="exerciseIndex"
          class="exercise-block"
        >
          <div class="exercise-header">
            <input
              v-model="exercises[exerciseIndex].name"
              type="text"
              class="exercise-input exercise-name-main"
              :placeholder="`Упражнение ${exerciseIndex + 1}`"
              required
            >
            <button
              type="button"
              @click="removeExercise(exerciseIndex)"
              class="btn-remove"
              v-if="exercises.length > 1"
            >
              ×
            </button>
          </div>
          
          <div class="set-groups">
            <div
              v-for="(setGroup, setIndex) in exercise.setGroups"
              :key="setIndex"
              class="set-group-item"
            >
              <input
                v-model.number="exercises[exerciseIndex].setGroups[setIndex].weight"
                type="number"
                class="exercise-input exercise-weight"
                placeholder="Вес, кг"
                step="0.5"
                min="0"
              >
              <input
                v-model.number="exercises[exerciseIndex].setGroups[setIndex].sets"
                type="number"
                class="exercise-input exercise-sets"
                placeholder="Подходы"
                min="1"
              >
              <input
                v-model.number="exercises[exerciseIndex].setGroups[setIndex].reps"
                type="number"
                class="exercise-input exercise-reps"
                placeholder="Повторения"
                min="1"
              >
              <button
                type="button"
                @click="removeSetGroup(exerciseIndex, setIndex)"
                class="btn-remove-small"
                v-if="exercise.setGroups.length > 1"
              >
                ×
              </button>
            </div>
            <button
              type="button"
              @click="addSetGroup(exerciseIndex)"
              class="btn-add-set-group"
            >
              + Добавить вес
            </button>
          </div>
        </div>
      </div>
      <button
        type="button"
        @click="addExercise"
        class="btn-add-exercise"
      >
        + Добавить упражнение
      </button>
    </div>

    <div class="form-group">
      <div class="training-types">
        <label class="type-checkbox">
          <input
            v-model="trainingTypes.abs"
            type="checkbox"
          >
          <span>💪 Пресс</span>
        </label>
        <label class="type-checkbox">
          <input
            v-model="trainingTypes.cardio"
            type="checkbox"
          >
          <span>🏃 Кардио</span>
        </label>
        <label class="type-checkbox">
          <input
            v-model="trainingTypes.stretching"
            type="checkbox"
          >
          <span>🧘 Растяжка</span>
        </label>
      </div>
    </div>

    <button
      type="submit"
      class="btn btn-primary"
      :disabled="isSubmitting"
    >
      {{ isSubmitting ? 'Сохранение...' : 'Сохранить тренировку' }}
    </button>
  </form>
</template>

<script>
import * as api from '../api/trainings.js';

export default {
  name: 'TrainingForm',

  emits: ['training-added'],

  data() {
    const today = new Date();
    const dateString = today.toISOString().split('T')[0];

    return {
      trainingDate: dateString,
      exercises: [{ 
        name: '', 
        setGroups: [{ weight: null, sets: null, reps: null }] 
      }],
      trainingTypes: {
        abs: false,
        cardio: false,
        stretching: false
      },
      isSubmitting: false
    };
  },


  methods: {
    addExercise() {
      this.exercises.push({ 
        name: '', 
        setGroups: [{ weight: null, sets: null, reps: null }] 
      });
    },

    removeExercise(index) {
      this.exercises.splice(index, 1);
    },

    addSetGroup(exerciseIndex) {
      this.exercises[exerciseIndex].setGroups.push({ 
        weight: null, 
        sets: null, 
        reps: null 
      });
    },

    removeSetGroup(exerciseIndex, setIndex) {
      this.exercises[exerciseIndex].setGroups.splice(setIndex, 1);
    },

    async addTraining() {
      const filteredExercises = this.exercises
        .filter(ex => ex.name && ex.name.trim().length > 0)
        .map(ex => ({
          name: ex.name.trim(),
          setGroups: ex.setGroups
            .filter(sg => sg.weight || sg.sets || sg.reps)
            .map(sg => ({
              weight: sg.weight || null,
              sets: sg.sets || null,
              reps: sg.reps || null
            }))
        }))
        .filter(ex => ex.setGroups.length > 0);

      if (filteredExercises.length === 0) {
        alert('Добавьте хотя бы одно упражнение с параметрами');
        return;
      }

      try {
        this.isSubmitting = true;

        const newTraining = await api.createTraining({
          date: this.trainingDate,
          exercises: filteredExercises,
          trainingTypes: this.trainingTypes
        });

        this.$emit('training-added', newTraining);

        const today = new Date();
        this.trainingDate = today.toISOString().split('T')[0];
        this.exercises = [{ 
          name: '', 
          setGroups: [{ weight: null, sets: null, reps: null }] 
        }];
        this.trainingTypes = {
          abs: false,
          cardio: false,
          stretching: false
        };

        console.log('✅ Форма: тренировка создана', newTraining);
      } catch (err) {
        alert('Не удалось сохранить тренировку. Проверьте подключение к серверу.');
        console.error('❌ Форма: ошибка создания тренировки', err);
      } finally {
        this.isSubmitting = false;
      }
    }
  }
};
</script>

<style scoped>
.training-form {
  background: #f9fafb;
  padding: 25px;
  border-radius: 10px;
  margin-bottom: 30px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #333;
}

.form-input {
  width: 100%;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
}

.exercises-list {
  margin-bottom: 10px;
}

.exercise-block {
  background: white;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 15px;
  border: 2px solid #e5e7eb;
}

.exercise-header {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
  align-items: center;
}

.exercise-input {
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
}

.exercise-name-main {
  flex: 1;
  font-weight: 600;
  font-size: 15px;
}

.set-groups {
  padding-left: 10px;
  border-left: 3px solid #667eea;
}

.set-group-item {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
  align-items: center;
}

.exercise-weight,
.exercise-sets,
.exercise-reps {
  width: 90px;
}

.btn-remove {
  width: 35px;
  height: 35px;
  border: none;
  background: #ef4444;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.btn-remove:hover {
  background: #dc2626;
}

.btn-remove-small {
  width: 28px;
  height: 28px;
  border: none;
  background: #f87171;
  color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.btn-remove-small:hover {
  background: #ef4444;
}

.btn-add-set-group {
  padding: 6px 12px;
  border: 2px dashed #9ca3af;
  background: #f9fafb;
  color: #6b7280;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s;
  margin-top: 5px;
}

.btn-add-set-group:hover {
  background: #e5e7eb;
  border-color: #667eea;
  color: #667eea;
}

.btn-add-exercise {
  padding: 8px 16px;
  border: 2px dashed #667eea;
  background: white;
  color: #667eea;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.btn-add-exercise:hover {
  background: #667eea;
  color: white;
}

.training-types {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.type-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 10px 15px;
  background: white;
  border: 2px solid #ddd;
  border-radius: 5px;
  transition: all 0.3s;
}

.type-checkbox:hover {
  border-color: #667eea;
  background: #f3f4f6;
}

.type-checkbox input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.type-checkbox input[type="checkbox"]:checked + span {
  font-weight: 600;
  color: #667eea;
}

.type-checkbox:has(input:checked) {
  border-color: #667eea;
  background: #eef2ff;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>



