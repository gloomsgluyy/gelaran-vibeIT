import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

export interface QueueMotionOptions {
  first?: boolean;
  near?: Element;
  id?: string;
}

declare global {
  interface Window {
    lenis: Lenis | null;
    refreshScroll: () => void;
    motionReady: Promise<unknown>;
    queueMotion: (setup: () => void, options?: QueueMotionOptions) => void;
  }
}

export function refreshScroll(): void {
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}

if (typeof window !== 'undefined') {
  window.refreshScroll = refreshScroll;
  window.lenis = null;
}

const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';

const fonts: Promise<unknown> =
  isBrowser && document.fonts ? document.fonts.ready : Promise.resolve();
const parsed =
  isBrowser && document.readyState === 'loading'
    ? new Promise<void>((resolve) =>
        document.addEventListener('DOMContentLoaded', () => resolve(), { once: true })
      )
    : Promise.resolve();

const ready = () => Promise.all([fonts, parsed]).then(() => firsts);
const nextTask = () =>
  (window as unknown as { scheduler?: { yield?: () => Promise<void> } }).scheduler?.yield?.() ??
  new Promise<void>((resolve) => setTimeout(resolve));

const run = (setup: () => void, name: string): boolean => {
  for (const trigger of ScrollTrigger.getAll()) {
    if (!trigger.end && ScrollTrigger.getAll().includes(trigger)) {
      (trigger as unknown as { refresh: (safe?: number, force?: number) => void }).refresh(0, 1);
    }
  }
  const context = gsap.context(() => {});
  const log = new MutationObserver(() => {});
  log.observe(document.documentElement, {
    attributes: true,
    attributeOldValue: true,
    subtree: true,
  });

  let failure: unknown = null;
  let records: MutationRecord[];
  try {
    context.add(() => {
      try {
        setup();
      } catch (error) {
        failure = error;
      }
    });
  } finally {
    records = log.takeRecords();
    log.disconnect();
  }

  if (!failure) return true;

  try {
    context.revert();
  } catch (error) {
    console.error(name, 'revert failed', error);
  }
  for (const { target, attributeName, oldValue } of records.reverse()) {
    if (!(target instanceof Element) || !attributeName) continue;
    const now = target.getAttribute(attributeName);
    if (oldValue == null) {
      if (now != null) target.removeAttribute(attributeName);
    } else if (now !== oldValue) {
      target.setAttribute(attributeName, oldValue);
    }
  }
  console.error(name, failure);
  return false;
};

let firsts: Promise<unknown> = Promise.resolve();
let tail: Promise<unknown> | null = null;
let pending = 0;
let lazy: Promise<unknown> | null = null;
let building = 0;
let firstCount = 0;

if (isBrowser) {
  window.motionReady = ready();
  parsed.then(() => {
    if (firstCount && !tail) firsts.then(refreshScroll);
  });
}

export function queueMotion(setup: () => void, { first = false, near, id }: QueueMotionOptions = {}): void {
  if (typeof setup !== 'function') return;
  const name = id || 'motion';

  if (near instanceof Element && 'IntersectionObserver' in window) {
    const watch = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        watch.disconnect();
        building++;
        lazy = (lazy || ready())
          .then(nextTask)
          .then(() => run(setup, name))
          .finally(() => {
            if (!--building) refreshScroll();
          });
      },
      { rootMargin: '100% 0px' }
    );
    watch.observe(near);
    return;
  }

  if (first) {
    firstCount++;
    firsts = firsts
      .then(() => fonts)
      .then(() => {
        if (!run(setup, name)) refreshScroll();
      });
  } else {
    pending++;
    tail = (tail || ready())
      .then(nextTask)
      .then(() => run(setup, name))
      .finally(() => {
        if (!--pending) refreshScroll();
      });
  }
  window.motionReady = Promise.all([firsts, tail]);
}

if (isBrowser) {
  window.queueMotion = queueMotion;
}

export function initPageMotion(): void {
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = (window.lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      anchors: { offset: 0 },
    }));
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      window.lenis = null;
    };
  });

  let resizeTimer: ReturnType<typeof setTimeout> | undefined;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(refreshScroll, 250);
  });

  const effects = {
    rise(element: Element, vars: gsap.TimelineVars = {}) {
      const split = SplitText.create(element, { type: 'lines', mask: 'lines' });
      return gsap
        .timeline({
          ...vars,
          onComplete() {
            split.revert();
          },
        })
        .from(split.lines, { yPercent: 108, duration: 0.95, ease: 'power3.out', stagger: 0.09 });
    },
    fill(element: Element, vars: gsap.TimelineVars = {}) {
      const from = getComputedStyle(document.documentElement).getPropertyValue('--color-6').trim();
      const to = getComputedStyle(element).color;
      const split = SplitText.create(element, { type: 'words' });
      return gsap
        .timeline(vars)
        .fromTo(
          split.words,
          { color: from },
          { color: to, duration: 0.3, ease: 'none', stagger: 0.7 / Math.max(1, split.words.length) }
        );
    },
    window(element: Element, vars: gsap.TimelineVars = {}) {
      return gsap
        .timeline({
          ...vars,
          onComplete() {
            gsap.set(element, { clearProps: 'clipPath' });
          },
        })
        .fromTo(
          element,
          { clipPath: 'inset(44% 10% 44% 10% round 999px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.15, ease: 'power3.inOut' }
        );
    },
  };

  document.querySelectorAll<HTMLElement>('[data-8b-section]').forEach((section) => {
    (['rise', 'window', 'fill'] as const).forEach((name) => {
      const elements = [...section.querySelectorAll(`[data-8b-motion~="${name}"]`)];
      if (!elements.length) return;
      const id = `effect:${name}:${section.id}`;
      queueMotion(
        () =>
          gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
            elements.forEach((element, index) => {
              if (name === 'fill') {
                ScrollTrigger.create({
                  id: `${id}:${index}`,
                  trigger: element,
                  start: 'top 88%',
                  end: 'bottom 52%',
                  scrub: 0.6,
                  animation: effects.fill(element),
                });
              } else {
                ScrollTrigger.create({
                  id: `${id}:${index}`,
                  trigger: element,
                  start: 'top 96%',
                  once: true,
                  onEnter: () => effects[name](element),
                });
              }
            });
          }),
        { first: section.getBoundingClientRect().top < innerHeight, id }
      );
    });
  });
}
