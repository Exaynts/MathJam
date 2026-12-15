import { gsap } from './index';

export const animateHero = (): (() => void) => {
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.from('.hero__title', {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    })
    .from('.hero__subtitle', {
      y: 30,
      opacity: 0,
      duration: 0.7,
    }, '-=0.3')
    .from('.get-started-btn', {
      y: 20,
      opacity: 0,
      duration: 0.5,
    }, '-=0.3')
    .from('.carousel', {
      x: 80,
      opacity: 0,
      duration: 1,
    }, '<-0.6')
    .from('.hero__promo-phrase', {
      y: 20,
      opacity: 0,
      duration: 0.5,
    }, '-=0.2');
  });

  return () => ctx.revert();
};