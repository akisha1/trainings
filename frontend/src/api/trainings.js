// API модуль для работы с тренировками

// Базовый URL API сервера
// Если VITE_API_URL содержит /tasks, заменяем на /trainings
const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/tasks';
const API_URL = baseUrl.replace('/tasks', '/trainings');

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

