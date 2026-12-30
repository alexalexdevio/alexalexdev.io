'use client';

import { useEffect, useRef } from 'react';
import { useUnit } from 'effector-react';
import { $isMenuOpen, menuClosed, MENU_ID, MENU_TOGGLE_ID } from '@/features/toggle-menu';
import { siteConfig } from '@/shared/config';
import { gsap, MOTION_OK, REDUCED_MOTION, useGSAP } from '@/shared/lib/gsap';
import { CloseIcon, Container, IconButton, Logo } from '@/shared/ui';
import { menuLinks } from '../config';

const FOCUSABLE = 'a[href], button:not([disabled])';

export function SiteMenu() {
  const [isOpen, close] = useUnit([$isMenuOpen, menuClosed]);
  const root = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  // Один таймлайн на життя компонента: play() відкриває, reverse() закриває.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, reduce: REDUCED_MOTION }, (ctx) => {
        // Після повного закриття ховаємо оверлей (visibility), щоб він не ловив кліки й фокус.
        const tl = gsap.timeline({
          paused: true,
          onReverseComplete: () => gsap.set(root.current, { visibility: 'hidden' }),
        });

        if (ctx.conditions?.motion) {
          tl.fromTo(root.current, { '--menu-r': 0 }, { '--menu-r': 150, duration: 0.7, ease: 'ol-in-out' }, 0)
            .from('[data-menu-item]', { y: 36, opacity: 0, duration: 0.6, ease: 'ol-out', stagger: 0.06 }, 0.18)
            .from('[data-menu-fade]', { y: 12, opacity: 0, duration: 0.5, ease: 'ol-out', stagger: 0.08 }, 0.3);
        } else {
          tl.set(root.current, { '--menu-r': 150 })
            .fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.2 });
        }

        if ($isMenuOpen.getState()) {
          gsap.set(root.current, { visibility: 'visible' });
          tl.progress(1);
        }
        timeline.current = tl;
        return () => {
          timeline.current = null;
        };
      });
    },
    { scope: root },
  );

  useEffect(() => {
    const tl = timeline.current;
    const el = root.current;
    if (!el) return;

    if (isOpen) {
      // Коло "виростає" з кнопки меню, де б вона не стояла.
      const toggle = document.getElementById(MENU_TOGGLE_ID)?.getBoundingClientRect();
      if (toggle) {
        el.style.setProperty('--menu-x', `${toggle.left + toggle.width / 2}px`);
        el.style.setProperty('--menu-y', `${toggle.top + toggle.height / 2}px`);
      }
      // visible одразу, а не на першому тіку GSAP: інакше focus() нижче не спрацює.
      gsap.set(el, { visibility: 'visible' });
      tl?.timeScale(1).play();
      closeButton.current?.focus({ preventScroll: true });
      return;
    }

    tl?.timeScale(1.6).reverse();
    if (el.contains(document.activeElement)) {
      document.getElementById(MENU_TOGGLE_ID)?.focus({ preventScroll: true });
    }
  }, [isOpen]);

  // Escape закриває, Tab не виходить за межі відкритого меню.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key !== 'Tab' || !root.current) return;
      const items = [...root.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, close]);

  return (
    <div
      ref={root}
      id={MENU_ID}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!isOpen}
      className="site-menu invisible fixed inset-0 z-40 overflow-y-auto bg-menu text-foreground"
    >
      <Container className="flex min-h-full flex-col gap-[clamp(32px,5vh,56px)] pt-5 pb-[clamp(20px,3vw,32px)]">
        <div className="flex items-center justify-between">
          <a
            href="#top"
            onClick={() => close()}
            aria-label="Oleksandr Lobanov, back to top"
            className="inline-flex min-h-11 items-center rounded-lg no-underline"
          >
            <Logo />
          </a>
          <IconButton ref={closeButton} aria-label="Close menu" onClick={() => close()}>
            <CloseIcon />
          </IconButton>
        </div>

        <nav aria-label="Sections" className="flex flex-1 flex-col justify-center border-b border-line">
          {menuLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-menu-item
              onClick={() => close()}
              className="menu-item border-t border-line"
            >
              <span className="menu-item__label">{link.label}</span>
              <span className="menu-item__meta">{link.meta}</span>
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3.5 text-base">
          <span data-menu-fade className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent animate-blink" />
            Open to remote roles
          </span>
          <span data-menu-fade className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={siteConfig.links.telegram}>Telegram</a>
            <a href={siteConfig.links.github}>GitHub</a>
            <a href={siteConfig.links.instagram}>Instagram</a>
          </span>
        </div>
      </Container>
    </div>
  );
}
