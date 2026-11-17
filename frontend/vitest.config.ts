/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

/**
 * Настроить сборщик Vite и среду тестирования Vitest.
 */
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    server: {
        open: true,
    },
    test: {
        // Указать среду браузера для тестов
        environment: 'jsdom',
        // Включить глобальные функции (describe, test, expect) без импорта
        globals: true,
        // Подключить файл настройки jest-dom (добавляет матчеры вроде toBeInTheDocument)
        setupFiles: './src/tests/setup.ts',
        // Указать, где искать тесты
        include: ['src/**/*.{test,spec}.{js,ts,jsx,tsx}'],
    },
});