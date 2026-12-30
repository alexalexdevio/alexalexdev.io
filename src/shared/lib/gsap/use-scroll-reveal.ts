'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type { RefObject } from 'react';

const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/**
 * Поява секції під час скролу. Розмітка керує анімацією через атрибути:
 * - `data-split` — текст виїжджає рядками з-під маски (заголовки);
 * - `data-fade`  — елемент підіймається і проявляється; сусідні йдуть по черзі.
 * При reduced motion нічого не ховається і не рухається.
 */
export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.1,
                ease: 'ol-out',
                stagger: 0.08,
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              }),
          });
        });

        const items = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-fade]'));
        if (!items.length) return;
        gsap.set(items, { opacity: 0, y: 40 });
        ScrollTrigger.batch(items, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: 'ol-out', stagger: 0.08, overwrite: true }),
        });
      });
    },
    { scope },
  );
}
