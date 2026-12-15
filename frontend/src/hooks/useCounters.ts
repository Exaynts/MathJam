import { useEffect } from 'react';
import { initCounters } from '../animations/counters';

/**
 * Использовать анимацию счётчиков при монтировании компонента.
 */
export const useCounters = (): void => {
  useEffect(() => {
    // Инициализировать счётчики и получить функцию очистки
    const cleanup = initCounters();

    // Очистить только свои триггеры контекста
    return cleanup;
  }, []);
};