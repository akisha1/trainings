import { useState } from 'react';
import useTrainingStore from '../store/useTrainingStore';
import './TrainingItem.css';
function TrainingItem({ training }) {
  const updateTraining = useTrainingStore(state => state.updateTraining);
  const deleteTraining = useTrainingStore(state => state.deleteTraining);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('ru', { month: 'short' });
    return `${day} ${month}`;
  };
  const formatWeekday = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('ru', { weekday: 'long' });
  };
  const toggleType = async (type) => {
    try {
      setIsUpdating(true);
      await updateTraining(training._id, {
        ...training,
        trainingTypes: {
          ...training.trainingTypes,
          [type]: !training.trainingTypes[type]
        }
      });
      console.log('✅ Тип тренировки обновлен через store');
    } catch (err) {
      alert('Не удалось обновить тип тренировки');
      console.error('❌ Ошибка обновления типа:', err);
    } finally {
      setIsUpdating(false);
    }
  };
  const handleDelete = async () => {
    if (!window.confirm('Вы уверены, что хотите удалить эту тренировку?')) {
      return;
    }
    try {
      setIsDeleting(true);
      await deleteTraining(training._id);
      console.log('✅ Тренировка удалена через store, ID:', training._id);
    } catch (err) {
      alert('Не удалось удалить тренировку');
      console.error('❌ Ошибка удаления тренировки:', err);
    } finally {
      setIsDeleting(false);
    }
  };
  return (
    <div className="training-item">
      <div className="training-header">
        <div className="training-date">
          {}
          <span className="date-day">{formatDate(training.date)}</span>
          <span className="date-weekday">{formatWeekday(training.date)}</span>
        </div>
        <button
          onClick={handleDelete}
          className="btn btn-danger"
          disabled={isDeleting}
        >
          {}
          {isDeleting ? '...' : 'Удалить'}
        </button>
      </div>
      <div className="training-body">
        <div className="exercises-section">
          <h3>Упражнения:</h3>
          <div className="exercises">
            {}
            {training.exercises.map((exercise, index) => (
              <div key={index} className="exercise-block">
                <div className="exercise-name">{exercise.name}</div>
                {}
                {exercise.setGroups && exercise.setGroups.length > 0 && (
                  <div className="set-groups-list">
                    {exercise.setGroups.map((setGroup, sgIndex) => (
                      <div key={sgIndex} className="set-group-badge">
                        {}
                        {setGroup.weight && (
                          <span className="badge-weight">{setGroup.weight} кг</span>
                        )}
                        {setGroup.weight && (setGroup.sets || setGroup.reps) && (
                          <span className="separator">×</span>
                        )}
                        {setGroup.sets && (
                          <span className="badge-sets">{setGroup.sets} подх.</span>
                        )}
                        {setGroup.sets && setGroup.reps && (
                          <span className="separator">×</span>
                        )}
                        {setGroup.reps && (
                          <span className="badge-reps">{setGroup.reps} повт.</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="type-checkboxes">
          {}
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={training.trainingTypes.abs}
              onChange={() => toggleType('abs')}
              disabled={isUpdating}
            />
            <span>💪 Пресс</span>
          </label>
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={training.trainingTypes.cardio}
              onChange={() => toggleType('cardio')}
              disabled={isUpdating}
            />
            <span>🏃 Кардио</span>
          </label>
          <label className="type-checkbox">
            <input
              type="checkbox"
              checked={training.trainingTypes.stretching}
              onChange={() => toggleType('stretching')}
              disabled={isUpdating}
            />
            <span>🧘 Растяжка</span>
          </label>
        </div>
      </div>
    </div>
  );
}
export default TrainingItem;