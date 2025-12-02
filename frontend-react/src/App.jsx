import { useState, useEffect } from 'react';
import TrainingForm from './components/TrainingForm';
import TrainingList from './components/TrainingList';
import * as api from './api/trainings';
import './App.css';
function App() {
  const [trainings, setTrainings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    console.log('🎯 Компонент App смонтирован, загружаем данные');
    fetchTrainings();
  }, []);
  const fetchTrainings = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getTrainings();
      setTrainings(data);
      console.log('✅ Тренировки загружены:', data);
    } catch (err) {
      setError('Не удалось загрузить тренировки. Проверьте, запущен ли сервер.');
      console.error('❌ Ошибка загрузки тренировок:', err);
    } finally {
      setLoading(false);
    }
  };
  const handleTrainingAdded = (newTraining) => {
    setTrainings([newTraining, ...trainings]);
    console.log('✅ Тренировка добавлена:', newTraining);
  };
  const handleTrainingUpdated = (updatedTraining) => {
    setTrainings(trainings.map(t => 
      t._id === updatedTraining._id ? updatedTraining : t
    ));
    console.log('✅ Тренировка обновлена:', updatedTraining);
  };
  const handleTrainingDeleted = (trainingId) => {
    setTrainings(trainings.filter(t => t._id !== trainingId));
    console.log('✅ Тренировка удалена, ID:', trainingId);
  };
  return (
    <div className="app">
      <h1>💪 Мой тренировочный план</h1>
      <TrainingForm onTrainingAdded={handleTrainingAdded} />
      {error && <div className="error">{error}</div>}
      {loading ? (
        <div className="loading">Загрузка тренировок...</div>
      ) : (
        <TrainingList 
          trainings={trainings}
          onTrainingUpdated={handleTrainingUpdated}
          onTrainingDeleted={handleTrainingDeleted}
        />
      )}
    </div>
  );
}
export default App;