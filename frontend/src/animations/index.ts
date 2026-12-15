// Импортировать GSAP и плагины
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Зарегистрировать плагин ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Настроить параметры по умолчанию для всех анимаций
gsap.defaults({
  duration: 0.8,
  ease: 'power3.out',
});

// Экспортировать gsap и ScrollTrigger для использования в других модулях
export { gsap, ScrollTrigger };