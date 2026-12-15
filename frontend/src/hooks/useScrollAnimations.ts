import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../animations/index';

/**
 * Настроить scroll-triggered анимации с использованием refs.
 */
export const useScrollAnimations = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const advantagesRef = useRef<HTMLElement>(null);
  const reviewsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Анимация секции преимуществ
      if (advantagesRef.current) {
        gsap.from(advantagesRef.current, {
          opacity: 0,
          y: 60,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: advantagesRef.current,
            start: 'top 50%',
            toggleActions: 'play none none none',
          },
        });
      }

      // Анимация секции отзывов
      if (reviewsRef.current) {
        gsap.from(reviewsRef.current, {
          opacity: 0,
          y: 60,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: reviewsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, containerRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return {
    containerRef,
    advantagesRef,
    reviewsRef,
  };
};