// API модуль для работы с задачами
// Этот модуль содержит все функции для взаимодействия с backend API

// Базовый URL API сервера
// import.meta.env - это объект с переменными окружения в Vite
// VITE_API_URL - переменная окружения (префикс VITE_ обязателен для Vite)
// Если переменная не задана, используем localhost для разработки
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/tasks';

// Вспомогательная функция для обработки HTTP ответов
async function handleResponse(response) {
  // Если статус ответа не успешный (не 2xx), выбрасываем ошибку
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Ошибка запроса');
  }

  // Для статуса 204 (No Content) не пытаемся парсить JSON
  if (response.status === 204) {
    return null;
  }

  // Преобразуем ответ из JSON в JavaScript объект
  return response.json();
}

// Получить все задачи
// GET /api/tasks
export async function getTasks() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}

// Получить одну задачу по ID
// GET /api/tasks/:id
export async function getTask(id) {
  const response = await fetch(`${API_URL}/${id}`);
  return handleResponse(response);
}

// Создать новую задачу
// POST /api/tasks
// taskData = { title: string }
export async function createTask(taskData) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json' // Указываем, что отправляем JSON
    },
    body: JSON.stringify(taskData) // Преобразуем объект в JSON строку
  });
  
  return handleResponse(response);
}

// Обновить задачу
// PUT /api/tasks/:id
// taskData = { title?: string, completed?: boolean }
export async function updateTask(id, taskData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(taskData)
  });
  
  return handleResponse(response);
}

// Удалить задачу
// DELETE /api/tasks/:id
export async function deleteTask(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
  
  return handleResponse(response);
}

// Экспортируем все функции как именованные экспорты
// Теперь можно импортировать так: import { getTasks, createTask } from './api/tasks.js'


