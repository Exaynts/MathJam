// Импортировать gsap и ScrollTrigger из точки входа
import { gsap, ScrollTrigger } from './index';

// Определить долю сдвига фона относительно его высоты
const SHIFT = 0.3; // Согласовать смещение с .bg-pattern {bottom: -30%;}

/**
 * Настроить вертикальный параллакс фонового слоя через transform.
 */
export const initParallax = (): (() => void) => {
  // Создать контекст GSAP для корректной очистки в React
  const ctx = gsap.context(() => {
    const bg = document.querySelector<HTMLElement>('.bg-pattern');
    if (!bg) return;

    // Рассчитать запас снизу так, чтобы фон накрывал контейнер после максимального сдвига
    gsap.set(bg, { bottom: `${-(SHIFT / (1 - SHIFT)) * 100}%` });

    // Сдвигать фон медленнее контента при прокрутке
    gsap.to(bg, {
      yPercent: -SHIFT * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: '.main',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });

  // Вернуть функцию очистки
  return () => ctx.revert();
};