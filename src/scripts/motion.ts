import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Content is visible by default; animation state is applied by JS only, so no-JS and
// reduced-motion visitors always see everything. Every effect plays once, slowly.
export function initMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);

  // Hero text: eyebrow, headline, intro and buttons settle in one after another on load.
  const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero-item]');
  if (heroItems.length) {
    gsap.from(heroItems, { y: 18, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.1 });
  }

  // Hero photo: the arch reveals upward while the photo settles from a slight zoom.
  const photo = document.querySelector<HTMLElement>('[data-hero-photo]');
  if (photo) {
    const img = photo.querySelector('img, svg');
    gsap.fromTo(photo, { clipPath: 'inset(100% 0% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut', delay: 0.15,
      clearProps: 'clipPath',
    });
    // Relative, so it settles back to the crop's own scale (set in Portrait.astro).
    if (img) gsap.from(img, { scale: '+=0.08', duration: 1.8, ease: 'power2.out', delay: 0.15 });
  }

  // Hero outline: drifts a few pixels against the photo as the page scrolls, for depth.
  const outline = document.querySelector<HTMLElement>('[data-hero-outline]');
  if (outline) {
    gsap.from(outline, { opacity: 0, duration: 1, delay: 0.9 });
    gsap.to(outline, {
      y: -14, x: 6, ease: 'none',
      scrollTrigger: { trigger: outline, start: 'top top+=80', end: 'bottom top', scrub: 0.6 },
    });
  }

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 28, opacity: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Thesis sentence: words start pale and fill in one by one as the reader scrolls past.
  gsap.utils.toArray<HTMLElement>('[data-fill]').forEach((el) => {
    gsap.fromTo(el.children, { opacity: 0.18 }, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 40%', scrub: 0.5 },
    });
  });

  // Groups of cards or steps: children fade up in a short sequence.
  gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
    gsap.from(group.children, {
      y: 24, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12,
      scrollTrigger: { trigger: group, start: 'top 85%', once: true },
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
