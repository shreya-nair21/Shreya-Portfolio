import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function useAnimations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { opacity: 0, duration: 0.8, ease: 'power3.out' } })
        .from('header', { y: -30 })
        .from('.hero .tag', { x: -30 }, '-=.4')
        .from('.row > *', { y: 30, stagger: 0.15 }, '-=.5');

      const reveal = (items, trigger) => gsap.from(items, {
        y: 50, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger, start: 'top 85%', once: true } });
      gsap.utils.toArray('section h2, section .tag, footer h2').forEach((el) => reveal(el, el));
      gsap.utils.toArray('.skills').forEach((g) => reveal(g.children, g));
      gsap.utils.toArray('.carousel, .card, #wins li, footer .btn').forEach((el) => reveal(el, el));

      gsap.utils.toArray('.marquee > div').forEach((d) =>
        gsap.to(d, { xPercent: -100, duration: 40, ease: 'none', repeat: -1 }));
    });

    mm.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const cleanups = [];
      const follow = (el, to, reset) => {
        const move = (e) => {
          const r = el.getBoundingClientRect();
          const a = (e.clientX - r.left) / r.width - 0.5, b = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(el, { ...to(a, b), duration: 0.4, overwrite: 'auto' });
        };
        const leave = () => gsap.to(el, { ...reset, duration: 0.6, overwrite: 'auto' });
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
      };
      gsap.utils.toArray('.card, .skills > div').forEach((el) =>
        follow(el, (a, b) => ({ rotationY: a * 10, rotationX: -b * 10, transformPerspective: 800 }), { rotationX: 0, rotationY: 0 }));
      gsap.utils.toArray('.btn').forEach((el) =>
        follow(el, (a, b) => ({ x: a * 16, y: b * 12 }), { x: 0, y: 0 }));
      return () => cleanups.forEach((fn) => fn());
    });
  });
}
