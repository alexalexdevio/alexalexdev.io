import { createEffect, createEvent, createStore, sample } from 'effector';
import { lockScroll, unlockScroll } from '@/shared/lib/scroll-lock';

export const menuToggled = createEvent();
export const menuOpened = createEvent();
export const menuClosed = createEvent();

export const $isMenuOpen = createStore(false)
  .on(menuOpened, () => true)
  .on(menuClosed, () => false)
  .on(menuToggled, (isOpen) => !isOpen);

/** Поки меню відкрите, сторінка під ним не скролиться. */
export const lockScrollFx = createEffect((locked: boolean) => (locked ? lockScroll() : unlockScroll()));

sample({ clock: $isMenuOpen.updates, target: lockScrollFx });
