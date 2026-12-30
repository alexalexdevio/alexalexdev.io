import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { $isMenuOpen, menuClosed, menuOpened, MENU_ID } from '@/features/toggle-menu';
import { siteConfig } from '@/shared/config';
import { menuLinks } from '../config';
import { SiteMenu } from './site-menu';

// Поки GSAP не відіграв появу, меню visibility:hidden: доступних імен у нього ще немає,
// тому шукаємо з hidden: true, а вміст — за текстом і aria-label.
const getDialog = () => screen.getByRole('dialog', { hidden: true });

describe('SiteMenu', () => {
  afterEach(() => act(() => menuClosed()));

  it('is an inert modal dialog while closed', () => {
    render(<SiteMenu />);
    const dialog = getDialog();
    expect(dialog).toHaveAttribute('id', MENU_ID);
    expect(dialog).toHaveAttribute('aria-label', 'Menu');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('inert');
  });

  it('lists every section link and the socials', () => {
    render(<SiteMenu />);
    for (const link of menuLinks) {
      expect(screen.getByText(link.label).closest('a')).toHaveAttribute('href', link.href);
    }
    expect(screen.getByText('Telegram')).toHaveAttribute('href', siteConfig.links.telegram);
  });

  it('focuses the close button when opened and closes on click', async () => {
    render(<SiteMenu />);
    act(() => menuOpened());
    const close = screen.getByLabelText('Close menu');
    expect(getDialog()).not.toHaveAttribute('inert');
    expect(close).toHaveFocus();
    await userEvent.click(close);
    expect($isMenuOpen.getState()).toBe(false);
  });

  it('closes on Escape', async () => {
    render(<SiteMenu />);
    act(() => menuOpened());
    await userEvent.keyboard('{Escape}');
    expect($isMenuOpen.getState()).toBe(false);
  });

  it('closes when a section link is chosen', async () => {
    render(<SiteMenu />);
    act(() => menuOpened());
    await userEvent.click(screen.getByText('Work'));
    expect($isMenuOpen.getState()).toBe(false);
  });
});
