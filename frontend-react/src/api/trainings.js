/**
 * API КЛИЕНТ ДЛЯ РАБОТЫ С ТРЕНИРОВКАМИ
 * 
 * КОНФИГУРАЦИЯ ДЛЯ ПРОДАКШЕНА:
 * 
 * В .env файле (или переменных окружения на платформе деплоя):
 * VITE_API_URL=https://your-backend-url.com/api/trainings
 * 
 * Или для разработки:
 * VITE_API_URL=http://localhost:3000/api/trainings
 * 
 * Vite автоматически подставляет переменные с префиксом VITE_ в код
 */

// Базовый URL API сервера
// В продакшене: VITE_API_URL=https://your-backend.onrender.com/api/trainings
// В разработке: VITE_API_URL=http://localhost:3000/api/trainings
// По умолчанию: localhost для локальной разработки
const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/trainings';

// Если в URL есть /tasks, заменяем на /trainings (для совместимости)
const API_URL = baseUrl.includes('/tasks') 
  ? baseUrl.replace('/tasks', '/trainings')
  : baseUrl;

console.log('🔗 API URL:', API_URL);

// Вспомогательная функция для обработки HTTP ответов
async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Ошибка запроса');
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// Получить все тренировки
export async function getTrainings() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}

// Получить одну тренировку по ID
export async function getTraining(id) {
  const response = await fetch(`${API_URL}/${id}`);
  return handleResponse(response);
}

// Создать новую тренировку
export async function createTraining(trainingData) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(trainingData)
  });
  
  return handleResponse(response);
}

// Обновить тренировку
export async function updateTraining(id, trainingData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(trainingData)
  });
  
  return handleResponse(response);
}

// Удалить тренировку
export async function deleteTraining(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
  
  return handleResponse(response);
}
