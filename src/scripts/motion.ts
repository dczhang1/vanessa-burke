import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Content is visible by default; animation state is applied by JS only, so no-JS and
// reduced-motion visitors always see everything.
export function initMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 28, opacity: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Conversation lines: draw each path in, then settle the meeting point.
  gsap.utils.toArray<SVGSVGElement>('[data-draw]').forEach((svg) => {
    const paths = Array.from(svg.querySelectorAll('path'));
    const dot = svg.querySelector('[data-draw-dot]');
    paths.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    if (dot) gsap.set(dot, { scale: 0, transformOrigin: '50% 50%' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 95%', once: true } });
    tl.to(paths, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut' });
    if (dot) tl.to(dot, { scale: 1, duration: 0.6, ease: 'back.out(2)' }, '-=0.3');
  });

  gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el, i) => {
    gsap.to(el, { y: i % 2 ? 14 : -14, duration: 4 + i, ease: 'sine.inOut', repeat: -1, yoyo: true });
  });
}
