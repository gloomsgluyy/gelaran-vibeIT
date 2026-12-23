import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { queueMotion } from './motion-queue';

export function initScenes(): void {
  // scene:kit-index
  queueMotion(() => {
    gsap.matchMedia().add(
      {
        wide: '(min-width: 761px) and (prefers-reduced-motion: no-preference)',
        narrow: '(max-width: 760px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const section = document.getElementById('kit');
        const grid = section?.querySelector('.kit-grid');
        if (!section || !grid) return;

        const cards = [...section.querySelectorAll<HTMLLIElement>('.kit-cards > li')];
        const wide = Boolean(context.conditions?.wide);
        const nav = document.createElement('nav');
        nav.className = 'kit-index';
        nav.setAttribute('aria-label', section.dataset.indexLabel || '');

        const list = document.createElement('ol');
        list.className = 'kit-index__list';

        const marker = document.createElement('span');
        marker.className = 'kit-index__marker';
        marker.setAttribute('aria-hidden', 'true');

        const links = cards.map((card) => {
          const item = document.createElement('li');
          const link = document.createElement('a');
          link.className = 'kit-index__link';
          link.href = `#${card.id}`;
          link.textContent = card.querySelector('.kit-card__title')?.textContent ?? '';
          item.append(link);
          list.append(item);
          return link;
        });

        list.prepend(marker);
        nav.append(list);
        grid.append(nav);
        section.classList.add('is-indexed');

        interface Box {
          x: number;
          y: number;
          width: number;
          height: number;
        }

        let stops: number[] = [];
        let boxes: Box[] = [];
        const grow = links.map((link) => /\s/.test(link.textContent?.trim() ?? ''));
        const padW = wide ? 12 : 8;
        const padH = wide ? 16 : 8;

        const measure = () => {
          stops = links.map((link) =>
            wide ? link.parentElement!.offsetTop : link.parentElement!.offsetLeft
          );
          boxes = links.map((link, i) => {
            const w = link.parentElement!.offsetWidth;
            const h = link.parentElement!.offsetHeight;
            const ew = grow[i] ? padW : 0;
            const eh = grow[i] ? padH : 0;
            return wide
              ? { y: stops[i] - eh / 2, x: -ew / 2, width: w + ew, height: h + eh }
              : { x: stops[i] - ew / 2, y: -eh / 2, width: w + ew, height: h + eh };
          });
        };

        const prop = wide ? 'y' : 'x';
        const cross = wide ? 'x' : 'y';
        const stretch = wide ? 'scaleY' : 'scaleX';
        let active = -1;
        let snapping = false;

        const setActive = (near: number) => {
          links.forEach((link, i) => link.classList.toggle('is-active', i === near));
          active = near;
        };

        const place = (progress: number, instant = false) => {
          const at = gsap.utils.clamp(0, stops.length - 1, progress * (stops.length - 1));
          const near = Math.round(at);
          const frac = at - near;
          const gap =
            near < stops.length - 1 ? stops[near + 1] - stops[near] : stops[near] - stops[near - 1];
          const box = boxes[near];
          const target = box[prop] + frac * gap * 0.25;

          if (instant) {
            gsap.killTweensOf(marker);
            gsap.set(marker, { ...box, [prop]: target, [stretch]: 1 });
            snapping = false;
            setActive(near);
          } else if (near !== active) {
            setActive(near);
            snapping = true;
            gsap.killTweensOf(marker);
            gsap
              .timeline({
                onComplete: () => {
                  snapping = false;
                },
              })
              .to(marker, { [prop]: box[prop], duration: 0.9, ease: 'elastic.out(1, 0.55)' }, 0)
              .to(
                marker,
                { [cross]: box[cross], width: box.width, height: box.height, duration: 0.55, ease: 'back.out(1.8)' },
                0
              )
              .fromTo(marker, { [stretch]: 1.2 }, { [stretch]: 1, duration: 0.8, ease: 'elastic.out(1, 0.45)' }, 0);
          } else if (!snapping) {
            gsap.to(marker, { [prop]: target, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
          }
        };

        ScrollTrigger.create({
          id: 'kit-index',
          trigger: cards[0],
          start: 'center center',
          endTrigger: cards[cards.length - 1],
          end: 'center center',
          onRefresh: (self) => {
            measure();
            place(self.progress, true);
          },
          onUpdate: (self) => place(self.progress),
        });

        cards.forEach((card, i) => {
          const tilt = i % 2 ? 2.5 : -2.5;
          gsap
            .timeline({
              scrollTrigger: {
                id: `kit-index:card-${i + 1}`,
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.4,
              },
            })
            .fromTo(
              card,
              { scale: 0.84, rotation: tilt, opacity: 0.5 },
              { scale: 1, rotation: 0, opacity: 1, duration: 0.36, ease: 'power2.out' },
              0
            )
            .to(card, { scale: 0.84, rotation: -tilt, opacity: 0.5, duration: 0.36, ease: 'power2.in' }, 0.64);
        });

        return () => {
          nav.remove();
          section.classList.remove('is-indexed');
        };
      }
    );
  }, { id: 'scene:kit-index' });

  // scene:packs-deal
  queueMotion(() => {
    gsap.matchMedia().add(
      {
        wide: '(min-width: 761px) and (prefers-reduced-motion: no-preference)',
        narrow: '(max-width: 760px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const section = document.getElementById('packs');
        const gridEl = section?.querySelector<HTMLElement>('.packs-grid');
        if (!section || !gridEl) return;

        const cards = [...gridEl.querySelectorAll<HTMLElement>(':scope > .pack')];
        section.classList.add('is-dealing');
        const tilts = [-9, 6, -4, 10, -7, 5];

        if (context.conditions?.wide) {
          const offset = (card: HTMLElement, axis: 'x' | 'y') => {
            const centre = axis === 'x' ? gridEl.offsetWidth / 2 : gridEl.offsetHeight / 2;
            return axis === 'x'
              ? centre - (card.offsetLeft + card.offsetWidth / 2)
              : centre - (card.offsetTop + card.offsetHeight / 2);
          };
          const timeline = gsap.timeline({
            scrollTrigger: {
              id: 'packs-deal',
              trigger: gridEl,
              start: 'top 82%',
              end: 'center 56%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
          cards.forEach((card, i) => {
            timeline.fromTo(
              card,
              {
                x: () => offset(card, 'x'),
                y: () => offset(card, 'y'),
                rotation: tilts[i % tilts.length],
                scale: 0.9,
              },
              { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.55, ease: 'power2.inOut' },
              i * 0.15
            );
          });
        } else {
          cards.forEach((card, i) => {
            const side = i % 2 ? 1 : -1;
            gsap.fromTo(
              card,
              { xPercent: side * 70, rotation: side * 9 },
              {
                xPercent: 0,
                rotation: 0,
                ease: 'power2.out',
                scrollTrigger: {
                  id: `packs-deal:card-${i + 1}`,
                  trigger: card,
                  start: 'top 96%',
                  end: 'top 58%',
                  scrub: 0.5,
                },
              }
            );
          });
        }

        return () => section.classList.remove('is-dealing');
      }
    );
  }, { id: 'scene:packs-deal' });

  // scene:fitting-swap
  queueMotion(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const section = document.getElementById('fitting');
      if (!section) return;

      const photos = [...section.querySelectorAll<HTMLElement>('.fit-photo')];
      const stories = [...section.querySelectorAll<HTMLElement>('.fit-story')];
      section.classList.add('is-swapping');

      photos.forEach((photo, i) => {
        if (i === 0 || !stories[i]) return;
        const img = photo.querySelector('img');
        gsap
          .timeline({
            scrollTrigger: {
              id: `fitting-swap:photo-${i + 1}`,
              trigger: stories[i],
              start: 'top 85%',
              end: 'top 45%',
              scrub: 0.5,
              onLeave: () => {
                gsap.set(photo, { clearProps: 'clipPath' });
              },
            },
          })
          .fromTo(photo, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut' }, 0)
          .fromTo(img, { scale: 1.16 }, { scale: 1, ease: 'power2.out' }, 0)
          .fromTo(photos[i - 1], { scale: 1 }, { scale: 1.08, ease: 'power1.in' }, 0);
      });

      return () => section.classList.remove('is-swapping');
    });
  }, { id: 'scene:fitting-swap' });

  // scene:care-track
  queueMotion(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const section = document.getElementById('care');
      const pin = section?.querySelector<HTMLElement>('.care-pin');
      const track = section?.querySelector<HTMLElement>('.care-track');
      if (!section || !pin || !track) return;

      const panels = [...track.querySelectorAll<HTMLElement>('.care-panel')];
      section.classList.add('is-tracking');
      const root = getComputedStyle(document.documentElement);
      const pale = root.getPropertyValue('--color-8').trim();
      const solid = root.getPropertyValue('--color-3').trim();

      const distance = () => {
        const style = getComputedStyle(pin);
        const room = pin.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        return Math.max(0, track.scrollWidth - room);
      };

      const run = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          id: 'care-track',
          trigger: pin,
          start: 'top top',
          end: () => `+=${distance() * 1.1}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      panels.forEach((panel, i) => {
        const tick = panel.querySelector('.care-tick');
        if (!tick) return;
        gsap.fromTo(
          tick,
          { scale: 0.42, backgroundColor: pale },
          {
            scale: 1,
            backgroundColor: solid,
            ease: 'power2.out',
            scrollTrigger: {
              id: `care-track:tick-${i + 1}`,
              trigger: panel,
              containerAnimation: run,
              start: 'left 96%',
              end: 'left 70%',
              scrub: true,
            },
          }
        );
      });

      return () => section.classList.remove('is-tracking');
    });
  }, { id: 'scene:care-track' });

  // scene:trips-zoom
  queueMotion(() => {
    gsap.matchMedia().add(
      {
        wide: '(min-width: 761px) and (prefers-reduced-motion: no-preference)',
        narrow: '(max-width: 760px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const section = document.getElementById('trips');
        const stage = section?.querySelector<HTMLElement>('.trips-stage');
        const grid = section?.querySelector<HTMLElement>('.trips-grid');
        const centre = grid?.querySelector<HTMLElement>('.trips-cell--centre');
        if (!section || !stage || !grid || !centre) return;

        if (context.conditions?.wide) {
          section.classList.add('is-zooming');
          const origin = () =>
            `${centre.offsetLeft + centre.offsetWidth / 2}px ${centre.offsetTop + centre.offsetHeight / 2}px`;
          const start = () =>
            Math.max(stage.clientWidth / centre.offsetWidth, stage.clientHeight / centre.offsetHeight) * 1.04;

          gsap
            .timeline({
              scrollTrigger: {
                id: 'trips-zoom',
                trigger: stage,
                start: 'top top',
                end: () => `+=${innerHeight * 1.1}`,
                pin: true,
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            })
            .fromTo(
              grid,
              { scale: start, transformOrigin: origin },
              { scale: 1, transformOrigin: origin, duration: 0.85, ease: 'power2.inOut' },
              0
            )
            .to({}, { duration: 0.15 });

          return () => section.classList.remove('is-zooming');
        }

        gsap.fromTo(
          grid,
          { scale: 1.4, transformOrigin: '50% 0%' },
          {
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              id: 'trips-zoom',
              trigger: grid,
              start: 'top 92%',
              end: 'top 20%',
              scrub: 0.5,
            },
          }
        );
      }
    );
  }, { id: 'scene:trips-zoom' });

  // scene:visit-open
  queueMotion(() => {
    gsap.matchMedia().add(
      {
        wide: '(min-width: 761px) and (prefers-reduced-motion: no-preference)',
        narrow: '(max-width: 760px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const section = document.getElementById('visit');
        const frame = section?.querySelector<HTMLElement>('.visit-frame');
        const zoom = section?.querySelector<HTMLElement>('.visit-zoom');
        if (!section || !frame || !zoom) return;

        const from = context.conditions?.wide
          ? 'inset(18% 46% 18% 5% round 28px)'
          : 'inset(9% 16% 64% 16% round 999px)';

        gsap
          .timeline({
            scrollTrigger: {
              id: 'visit-open',
              trigger: section,
              start: 'top 85%',
              end: 'top top',
              scrub: 0.5,
              onLeave: () => {
                gsap.set(frame, { clearProps: 'clipPath' });
              },
            },
          })
          .fromTo(frame, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut' }, 0)
          .fromTo(zoom, { scale: 1.25 }, { scale: 1, ease: 'power1.out' }, 0);
      }
    );
  }, { id: 'scene:visit-open' });
}
