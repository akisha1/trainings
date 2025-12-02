import TrainingItem from './TrainingItem';
import './TrainingList.css';
function TrainingList({ trainings }) {
  if (trainings.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 Тренировок пока нет. Добавьте первую тренировку!</p>
      </div>
    );
  }
  return (
    <div className="training-list-wrapper">
      <div className="trainings">
        {}
        {}
        {trainings.map((training) => (
          <TrainingItem
            key={training._id}
            training={training}
          />
        ))}
      </div>
    </div>
  );
}
export default TrainingList;