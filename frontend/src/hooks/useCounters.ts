import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../animations/index';

/**
 * Анимировать счётчики с использованием refs.
 */
export const useCounters = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const countersRef = useRef<NodeList | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const counters = containerRef.current?.querySelectorAll('.achievement__counter');
      if (!counters) return;

      counters.forEach((counter) => {
        const el = counter as HTMLElement;
        const target = parseFloat(el.dataset.target || '0');
        const isDecimal = el.dataset.decimal === 'true';

        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: target,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: isDecimal ? 0.1 : 1 },
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
            onUpdate() {
              const value = parseFloat(el.textContent || '0');
              el.textContent = isDecimal
                ? value.toFixed(1)
                : Math.ceil(value).toLocaleString('ru-RU');
            },
          }
        );
      });
    }, containerRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return {
    containerRef,
  };
};