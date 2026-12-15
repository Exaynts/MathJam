import { gsap, ScrollTrigger } from './index';

export const initScrollAnimations = (): (() => void) => {
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('.advantages, .reviews').forEach((section) => {
      gsap.from(section, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });
  });

  return () => ctx.revert();
};