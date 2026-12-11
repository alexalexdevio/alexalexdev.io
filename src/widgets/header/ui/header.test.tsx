import { render, screen } from "@testing-library/react";
import { Header } from ".";
import { siteConfig } from "@/shared/config";

jest.mock('next-themes', () => ({
  useTheme: () => ({ resolvedTheme: 'dark', setTheme: jest.fn() })
}));

describe('Header', () => {
  beforeEach(() => render(<Header />));

  it('banner with id #top', () => {
    expect(screen.getByRole('banner')).toHaveAttribute('id', 'top');
  });

  it('logo links back to top', () => {
    expect(screen.getByRole('link', { name: "Oleksandr Lobanov, back to top" })).toHaveAttribute('href', '#top');
  });

  it('message me links to telegram', () => {
    expect(screen.getByRole('link', { name: "Message me" })).toHaveAttribute('href', siteConfig.links.telegram);
  });

  it('theme toggle', () => {
    expect(screen.getByRole('button', { name: 'Switch theme' })).toBeInTheDocument();
  });

  it('has a closed menu button', () => {
    const menu = screen.getByRole('button', { name: 'Open Menu' });
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    expect(menu).toHaveAttribute('aria-controls', 'site-menu');
  });
});
