import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MenuToggle } from '.';
import { $isMenuOpen, menuClosed } from '../model';
import { MENU_ID } from '../config';

describe('MenuToggle', () => {
  afterEach(() => act(() => menuClosed()));

  it('controls the site menu and starts collapsed', () => {
    render(<MenuToggle />);
    const button = screen.getByRole('button', { name: 'Open Menu' });
    expect(button).toHaveAttribute('aria-controls', MENU_ID);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens the menu on click and reflects it in aria-expanded', async () => {
    render(<MenuToggle />);
    const button = screen.getByRole('button', { name: 'Open Menu' });
    await userEvent.click(button);
    expect($isMenuOpen.getState()).toBe(true);
    expect(button).toHaveAttribute('aria-expanded', 'true');
  });
});
