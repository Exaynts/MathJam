// Импортировать gsap и ScrollTrigger из точки входа
import { gsap, ScrollTrigger } from './index';

/**
 * Анимировать счётчики достижений при появлении в viewport.
 * Использовать gsap.context() для корректной очистки.
 */
export const initCounters = (): (() => void) => {
  // Создать контекст GSAP
  const ctx = gsap.context(() => {
    // Анимировать каждый счётчик
    const counters = gsap.utils.toArray<HTMLElement>('.achievement__counter');
    counters.forEach((counter) => {
      const target = parseFloat(counter.dataset.target || '0');
      const isDecimal = counter.dataset.decimal === 'true';

      gsap.fromTo(
        counter,
        { textContent: 0 },
        {
          textContent: target,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: isDecimal ? 0.1 : 1 },
          scrollTrigger: {
            trigger: counter,
            start: 'top 85%',
            once: true,
          },
          onUpdate() {
            const value = parseFloat(counter.textContent || '0');
            counter.textContent = isDecimal
              ? value.toFixed(1)
              : Math.ceil(value).toLocaleString('ru-RU');
          },
        }
      );
    });
  });

  // Вернуть функцию очистки
  return () => ctx.revert();
};