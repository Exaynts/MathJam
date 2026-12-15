import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../animations/index';
import '../../styles/components/common/ScrollProgress.scss';

/**
 * Отрисовать индикатор прогресса прокрутки всей страницы.
 */
const ScrollProgress = (): React.JSX.Element => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!barRef.current) return;

    // Создать контекст GSAP для анимации полосы
    const ctx = gsap.context(() => {
      gsap.to(barRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          start: 0,
          end: 'max',
          scrub: 0.3,
        },
      });
    });

    // Очистить триггеры при размонтировании
    return () => ctx.revert();
  }, []);

  return <div className="scroll-progress" ref={barRef} />;
};

export default ScrollProgress;