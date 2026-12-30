'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/shared/lib';
import { FINE_POINTER, gsap, prefersReducedMotion, useGSAP } from '@/shared/lib/gsap';

export type CursorState = 'default' | 'link' | 'view' | 'open' | 'write' | 'hidden';

const LABELS: Partial<Record<CursorState, string>> = { view: 'View', open: 'Open', write: 'Write' };

/** Який вигляд точки потрібен над цим елементом. Розмітка керує ним через `data-cursor`. */
export function resolveCursorState(target: Element | null): CursorState {
  if (!target) return 'default';
  if (target.closest('input, textarea, select, [contenteditable="true"]')) return 'hidden';
  const marked = target.closest('[data-cursor]')?.getAttribute('data-cursor');
  if (marked === 'view' || marked === 'open' || marked === 'write') return marked;
  if (target.closest('a[href], button, label, [role="button"]')) return 'link';
  return 'default';
}

/**
 * Жовта точка з лого замість системного курсора (план «вау»-ефектів, ідея 1).
 * Тільки для миші: на тачі компонент нічого не рендерить. Системний курсор
 * ховається лише після монтування, тож без JS усе як звичайно.
 */
export function DotCursor() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia?.(FINE_POINTER);
    if (!query) return;
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return enabled ? <Dot /> : null;
}

function Dot() {
  const dot = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>('default');

  useGSAP(() => {
    const el = dot.current;
    if (!el) return;
    const html = document.documentElement;
    const smooth = prefersReducedMotion() ? 0 : 0.35;
    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
    const xTo = gsap.quickTo(el, 'x', { duration: smooth, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: smooth, ease: 'power3.out' });
    let visible = false;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!visible) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { opacity: 1, duration: 0.2 });
        visible = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e: PointerEvent) => setState(resolveCursorState(e.target as Element));
    const leave = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      gsap.to(el, { opacity: 0, duration: 0.2 });
      visible = false;
    };

    html.classList.add('has-dot-cursor');
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerout', leave);
    return () => {
      html.classList.remove('has-dot-cursor');
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerout', leave);
    };
  });

  const label = LABELS[state];

  return (
    <div
      ref={dot}
      aria-hidden="true"
      data-state={state}
      className={cn(
        'dot-cursor pointer-events-none fixed top-0 left-0 z-[100] flex items-center justify-center rounded-full',
        'text-sm font-medium whitespace-nowrap',
      )}
    >
      {label && <span className="dot-cursor__label">{label}</span>}
    </div>
  );
}
