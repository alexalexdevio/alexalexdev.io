'use client';

import { useRef } from 'react';
import { siteConfig } from '@/shared/config';
import { cn } from '@/shared/lib';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/shared/lib/gsap';

const ITEMS = 8;

/**
 * Бігучий рядок «Let's talk». Їде безкінечно, від швидкого скролу розганяється,
 * при наведенні плавно зупиняється. При reduced motion стоїть на місці.
 */
export function LetsTalk() {
  const root = useRef<HTMLAnchorElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const link = root.current;
        if (!link || !track.current) return;

        const loop = gsap.to(track.current, { xPercent: -50, ease: 'none', duration: 32, repeat: -1 });
        let hovered = false;
        const settle = () =>
          gsap.to(loop, { timeScale: hovered ? 0 : 1, duration: hovered ? 0.6 : 1.2, ease: 'power2.out', overwrite: true });

        const trigger = ScrollTrigger.create({
          trigger: link,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            if (hovered) return;
            const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 250);
            gsap.to(loop, { timeScale: boost, duration: 0.2, overwrite: true, onComplete: settle });
          },
        });

        const enter = () => {
          hovered = true;
          settle();
        };
        const leave = () => {
          hovered = false;
          settle();
        };
        link.addEventListener('pointerenter', enter);
        link.addEventListener('pointerleave', leave);
        link.addEventListener('focus', enter);
        link.addEventListener('blur', leave);

        return () => {
          trigger.kill();
          link.removeEventListener('pointerenter', enter);
          link.removeEventListener('pointerleave', leave);
          link.removeEventListener('focus', enter);
          link.removeEventListener('blur', leave);
        };
      });
    },
    { scope: root },
  );

  return (
    <a
      ref={root}
      href={siteConfig.links.telegram}
      aria-label="Let's talk on Telegram"
      data-cursor="write"
      className="mt-[clamp(64px,11vw,160px)] block overflow-hidden text-foreground no-underline"
    >
      <div
        ref={track}
        aria-hidden="true"
        className="flex w-max text-[clamp(64px,11vw,220px)] leading-[1.15] font-medium tracking-[-0.05em] whitespace-nowrap"
      >
        {Array.from({ length: ITEMS }, (_, i) => (
          <span key={i} className="inline-flex items-center gap-[0.28em] pr-[0.42em]">
            <span className="relative inline-flex size-[0.6em]">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={i % 2 ? 1.4 : 2.2}
                strokeLinecap="square"
              >
                <path d="M5 19 18 6M8 6h10v10" />
              </svg>
              <span className="absolute -top-[0.16em] -right-[0.24em] size-[0.13em] rounded-full bg-accent shadow-[0_0_0_0.07em_rgb(255_216_77/0.22)] animate-twinkle" />
            </span>
            <span className={cn(i % 2 ? 'text-transparent [-webkit-text-stroke:2px_var(--foreground)]' : 'text-foreground')}>
              Let’s talk
            </span>
          </span>
        ))}
      </div>
    </a>
  );
}
