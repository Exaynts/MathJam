import { useEffect } from 'react';
import { initParallax } from '../animations/parallax';

/**
 * Использовать параллакс-эффект для фонового паттерна.
 */
export const useParallax = (): void => {
  useEffect(() => {
    // Инициализировать параллакс и получить функцию очистки
    const cleanup = initParallax();

    // Очистить триггеры при размонтировании
    return cleanup;
  }, []);
};