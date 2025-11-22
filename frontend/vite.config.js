// Конфигурация Vite - современного сборщика для Vue
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// https://vitejs.dev/config/
export default defineConfig({
  // Подключаем плагин Vue для работы с .vue файлами
  plugins: [vue()],
  
  // Настройки dev-сервера
  server: {
    port: 5173, // Порт для frontend
    open: true  // Автоматически открывать браузер при запуске
  }
});


