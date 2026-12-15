// Импортировать gsap и ScrollTrigger из точки входа
import { gsap, ScrollTrigger } from './index';

/**
 * Настроить scroll-triggered анимации в границах переданного scope.
 */
export const initScrollAnimations = (scope: HTMLElement): (() => void) => {
  // Создать контекст GSAP с привязкой к контейнеру страницы
  const ctx = gsap.context(() => {
    // Появление секций при скролле (fromTo — конечное состояние гарантировано)
    gsap.utils.toArray<HTMLElement>('.advantages, .reviews').forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    // Stagger-появление элементов списка преимуществ
    const advantageItems = gsap.utils.toArray<HTMLElement>('.card__list-item');
    if (advantageItems.length > 0) {
      gsap.fromTo(
        advantageItems,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.advantages',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }

    // Stagger-появление отзывов (grid-колонки, каскад слева направо)
    const reviews = gsap.utils.toArray<HTMLElement>('.review');
    if (reviews.length > 0) {
      gsap.fromTo(
        reviews,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: { each: 0.15, from: 'start' },
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.reviews',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }
  }, scope); // Scope: селекторы ищутся только внутри контейнера

  // Вернуть функцию очистки
  return () => ctx.revert();
};