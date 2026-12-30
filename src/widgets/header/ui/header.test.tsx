import { render, screen, within } from "@testing-library/react";
import { Header } from ".";
import { siteConfig } from "@/shared/config";

jest.mock('next-themes', () => ({
  useTheme: () => ({ resolvedTheme: 'dark', setTheme: jest.fn() })
}));

describe('Header', () => {
  beforeEach(() => render(<Header />));

  const banner = () => within(screen.getByRole('banner'));

  it('banner with id #top', () => {
    expect(screen.getByRole('banner')).toHaveAttribute('id', 'top');
  });

  it('logo links back to top', () => {
    expect(banner().getByRole('link', { name: "Oleksandr Lobanov, back to top" })).toHaveAttribute('href', '#top');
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

describe('Header menu', () => {
  it('renders the site menu and the request dialog next to the banner', () => {
    render(<Header />);
    const dialogs = screen.getAllByRole('dialog', { hidden: true });
    expect(dialogs.map((dialog) => dialog.id || dialog.getAttribute('aria-labelledby'))).toEqual(['site-menu', 'request-title']);
  });

  it('message me opens the request form but still points to Telegram', () => {
    render(<Header />);
    const link = within(screen.getByRole('banner')).getByRole('link', { name: 'Message me' });
    expect(link).toHaveAttribute('aria-haspopup', 'dialog');
    expect(link).toHaveAttribute('href', siteConfig.links.telegram);
  });
});
