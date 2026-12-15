// Импортировать gsap и ScrollTrigger из точки входа
import { gsap, ScrollTrigger } from './index';

/**
 * Настроить вертикальный параллакс фонового слоя через transform.
 */
export const initParallax = (): (() => void) => {
  // Создать контекст GSAP для корректной очистки в React
  const ctx = gsap.context(() => {
    const bg = document.querySelector<HTMLElement>('.bg-pattern');
    if (!bg) return;

    // Сдвигать фон медленнее контента при прокрутке
    gsap.to(bg, {
      yPercent: -30, // Согласовать смещение с .bg-pattern {bottom: -30%;}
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