import { useEffect } from 'react';
import { initScrollAnimations } from '../animations/scroll';

/**
 * Использовать scroll-triggered анимации при монтировании компонента.
 */
export const useScrollAnimations = (): void => {
  useEffect(() => {
    // Инициализировать анимации и получить функцию очистки
    const cleanup = initScrollAnimations();

    // Очистить триггеры при размонтировании
    return cleanup;
  }, []);
};