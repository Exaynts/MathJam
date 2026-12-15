import { useEffect } from 'react';
import { initPinSection } from '../animations/pinSection';
import { ScrollTrigger } from '../animations/index';

/**
 * Использовать pin-эффект для секций страницы.
 */
export const usePinSection = (): void => {
  useEffect(() => {
    // Инициализировать pin-секции и получить функцию очистки
    const cleanup = initPinSection();

    // Обновить триггеры после полной отрисовки
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 100);

    // Очистить таймер и триггеры при размонтировании
    return () => {
      clearTimeout(refreshTimer);
      cleanup();
    };
  }, []);
};