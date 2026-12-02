/**
 * Scroll motion, loaded after first paint and only when the visitor has not
 * asked for reduced motion. Everything runs once; nothing is scroll-jacked.
 *
 *   [data-reveal]  fades and rises 16px on entry
 *   .card          hairline border draws in on entry
 *   [data-count]   counts up to its final value on entry
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const START = 'top 88%';

/** Elements already on screen at load are left alone to avoid a flash. */
const belowFold = (el: Element) => el.getBoundingClientRect().top > window.innerHeight;

function format(value: number, decimals: number): string {
  return value.toFixed(decimals);
}

export function initMotion(): () => void {
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-reveal]').filter(belowFold).forEach((el) => {
      gsap.from(el, {
        y: 16,
        autoAlpha: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: START, once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>('.card').filter(belowFold).forEach((el) => {
      gsap.fromTo(
        el,
        { '--draw': 0 },
        {
          '--draw': 1,
          duration: 0.9,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: el, start: START, once: true },
        },
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
      const to = Number(el.dataset.count);
      const decimals = Number(el.dataset.decimals ?? 0);
      if (!Number.isFinite(to)) return;
      const state = { v: 0 };
      el.textContent = format(0, decimals);
      gsap.to(state, {
        v: to,
        duration: 1.4,
        ease: 'power3.out',
        onUpdate: () => {
          el.textContent = format(state.v, decimals);
        },
        scrollTrigger: { trigger: el, start: 'top 95%', once: true },
      });
    });
  });

  return () => ctx.revert();
}
