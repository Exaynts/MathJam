import { useEffect, useRef } from 'react';
import { gsap } from '../animations/index';

/**
 * Анимировать Hero-секцию с использованием refs для точного выбора элементов.
 */
export const useHeroAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const promoRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // Проверить, что все элементы существуют
    if (!containerRef.current) return;

    // Создать контекст GSAP для автоматической очистки
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // Анимировать заголовок
      if (titleRef.current) {
        tl.from(titleRef.current, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        });
      }

      // Анимировать подзаголовок
      if (subtitleRef.current) {
        tl.from(
          subtitleRef.current,
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.3'
        );
      }

      // Анимировать кнопку
      if (buttonRef.current) {
        tl.from(
          buttonRef.current,
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
          },
          '-=0.3'
        );
      }

      // Анимировать карусель
      if (carouselRef.current) {
        tl.from(
          carouselRef.current,
          {
            x: 80,
            opacity: 0,
            duration: 1,
          },
          '<-0.6'
        );
      }

      // Анимировать промо-фразу
      if (promoRef.current) {
        tl.from(
          promoRef.current,
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
          },
          '-=0.2'
        );
      }
    }, containerRef); // Scope: только внутри containerRef

    return () => ctx.revert();
  }, []);

  return {
    containerRef,
    titleRef,
    subtitleRef,
    buttonRef,
    carouselRef,
    promoRef,
  };
};