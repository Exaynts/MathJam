// Импортировать gsap и ScrollTrigger из точки входа
import { gsap, ScrollTrigger } from './index';

/**
 * Настроить pin-эффект с горизонтальным скроллом для секций.
 */
export const initPinSection = (): (() => void) => {
  // Создать контекст GSAP для корректной очистки в React
  const ctx = gsap.context(() => {
    // Найти все pin-секции на странице
    const sections = gsap.utils.toArray<HTMLElement>('.pin-section');

    sections.forEach((section) => {
      // Найти внутренний контейнер со слайдами
      const inner = section.querySelector<HTMLElement>('.pin-section__inner');
      if (!inner) return;

      // Рассчитать количество слайдов
      const slides = inner.querySelectorAll('.pin-section__slide');
      const slideCount = slides.length;

      // Рассчитать процент сдвига
      const xPercent = -((slideCount - 1) / slideCount) * 100;

      // Закрепить секцию и сдвигать контент по мере прокрутки
      gsap.to(inner, {
          xPercent: xPercent,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => '+=' + (section.offsetWidth * (slideCount - 1)),
            pin: true,
            pinSpacing: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
      });
    });
  });

  // Вернуть функцию очистки
  return () => ctx.revert();
};