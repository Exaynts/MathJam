import { useEffect, useRef } from 'react';
import { initScrollAnimations } from '../animations/scroll';

/**
 * Использовать scroll-triggered анимации для секций внутри контейнера.
 */
export const useScrollAnimations = () => {
  // Создать ref на корневой контейнер страницы
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Инициализировать анимации в границах контейнера
    const cleanup = initScrollAnimations(containerRef.current);

    // Очистить только свои триггеры при размонтировании
    return cleanup;
  }, []);

  return containerRef;
};