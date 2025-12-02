import { useState } from 'react';
import useTrainingStore from '../store/useTrainingStore';
import './TrainingForm.css';
function TrainingForm() {
  const addTraining = useTrainingStore(state => state.addTraining);
  const today = new Date().toISOString().split('T')[0];
  const [trainingDate, setTrainingDate] = useState(today);
  const [exercises, setExercises] = useState([
    { name: '', setGroups: [{ weight: null, sets: null, reps: null }] }
  ]);
  const [trainingTypes, setTrainingTypes] = useState({
    abs: false,
    cardio: false,
    stretching: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const addExercise = () => {
    setExercises([
      ...exercises, 
      { name: '', setGroups: [{ weight: null, sets: null, reps: null }] }
    ]);
  };
  const removeExercise = (index) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };
  const updateExerciseName = (exerciseIndex, name) => {
    const newExercises = [...exercises]; 
    newExercises[exerciseIndex].name = name; 
    setExercises(newExercises); 
  };
  const addSetGroup = (exerciseIndex) => {
    const newExercises = [...exercises];
    newExercises[exerciseIndex].setGroups.push({ weight: null, sets: null, reps: null });
    setExercises(newExercises);
  };
  const removeSetGroup = (exerciseIndex, setIndex) => {
    const newExercises = [...exercises];
    newExercises[exerciseIndex].setGroups = newExercises[exerciseIndex].setGroups.filter((_, i) => i !== setIndex);
    setExercises(newExercises);
  };
  const updateSetGroup = (exerciseIndex, setIndex, field, value) => {
    const newExercises = [...exercises];
    newExercises[exerciseIndex].setGroups[setIndex][field] = value === '' ? null : Number(value);
    setExercises(newExercises);
  };
  const handleTrainingTypeChange = (type) => {
    setTrainingTypes({ 
      ...trainingTypes, 
      [type]: !trainingTypes[type] 
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const filteredExercises = exercises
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
      setIsSubmitting(true);
      await addTraining({
        date: trainingDate,
        exercises: filteredExercises,
        trainingTypes: trainingTypes
      });
      const today = new Date().toISOString().split('T')[0];
      setTrainingDate(today);
      setExercises([{ name: '', setGroups: [{ weight: null, sets: null, reps: null }] }]);
      setTrainingTypes({ abs: false, cardio: false, stretching: false });
      console.log('✅ Форма: тренировка создана через store');
    } catch (err) {
      alert('Не удалось сохранить тренировку. Проверьте подключение к серверу.');
      console.error('❌ Форма: ошибка создания тренировки', err);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="training-form">
      <div className="form-group">
        <label>Дата тренировки:</label>
        {}
        <input
          type="date"
          className="form-input"
          value={trainingDate}
          onChange={(e) => setTrainingDate(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label>Упражнения:</label>
        <div className="exercises-list">
          {}
          {exercises.map((exercise, exerciseIndex) => (
            <div key={exerciseIndex} className="exercise-block">
              <div className="exercise-header">
                {}
                <input
                  type="text"
                  className="exercise-input exercise-name-main"
                  placeholder={`Упражнение ${exerciseIndex + 1}`}
                  value={exercise.name}
                  onChange={(e) => updateExerciseName(exerciseIndex, e.target.value)}
                  required
                />
                {}
                {exercises.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExercise(exerciseIndex)}
                    className="btn-remove"
                  >
                    ×
                  </button>
                )}
              </div>
              <div className="set-groups">
                {}
                {exercise.setGroups.map((setGroup, setIndex) => (
                  <div key={setIndex} className="set-group-item">
                    {}
                    <input
                      type="number"
                      className="exercise-input exercise-weight"
                      placeholder="Вес, кг"
                      step="0.5"
                      min="0"
                      value={setGroup.weight || ''}
                      onChange={(e) => updateSetGroup(exerciseIndex, setIndex, 'weight', e.target.value)}
                    />
                    <input
                      type="number"
                      className="exercise-input exercise-sets"
                      placeholder="Подходы"
                      min="1"
                      value={setGroup.sets || ''}
                      onChange={(e) => updateSetGroup(exerciseIndex, setIndex, 'sets', e.target.value)}
                    />
                    <input
                      type="number"
                      className="exercise-input exercise-reps"
                      placeholder="Повторения"
                      min="1"
                      value={setGroup.reps || ''}
                      onChange={(e) => updateSetGroup(exerciseIndex, setIndex, 'reps', e.target.value)}
                    />
                    {exercise.setGroups.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeSetGroup(exerciseIndex, setIndex)}
                        className="btn-remove-small"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addSetGroup(exerciseIndex)}
                  className="btn-add-set-group"
                >
                  + Добавить вес
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addExercise}
          className="btn-add-exercise"
        >
          + Добавить упражнение
        </button>
      </div>
      <div className="form-group">
        <div className="training-types">
          {}
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={trainingTypes.abs}
              onChange={() => handleTrainingTypeChange('abs')}
            />
            <span>💪 Пресс</span>
          </label>
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={trainingTypes.cardio}
              onChange={() => handleTrainingTypeChange('cardio')}
            />
            <span>🏃 Кардио</span>
          </label>
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={trainingTypes.stretching}
              onChange={() => handleTrainingTypeChange('stretching')}
            />
            <span>🧘 Растяжка</span>
          </label>
        </div>
      </div>
      {}
      <button
        type="submit"
        className="btn btn-primary"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Сохранение...' : 'Сохранить тренировку'}
      </button>
    </form>
  );
}
export default TrainingForm;