'use client';

import { useUnit } from 'effector-react';
import { IconButton, MenuIcon } from '@/shared/ui';
import { MENU_ID, MENU_TOGGLE_ID } from '../config';
import { $isMenuOpen, menuToggled } from '../model';

export function MenuToggle() {
  const [isOpen, toggle] = useUnit([$isMenuOpen, menuToggled]);

  return (
    <IconButton
      id={MENU_TOGGLE_ID}
      aria-label="Open Menu"
      aria-expanded={isOpen}
      aria-controls={MENU_ID}
      onClick={() => toggle()}
    >
      <MenuIcon />
    </IconButton>
  );
}
