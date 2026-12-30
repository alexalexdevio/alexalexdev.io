import { render, screen } from '@testing-library/react';
import { siteConfig } from '@/shared/config';
import { Contact } from '.';

describe('Contact', () => {
  beforeEach(() => render(<Contact />));

  it('links the handle and the socials', () => {
    expect(screen.getByRole('link', { name: '@alexalexdev' })).toHaveAttribute('href', siteConfig.links.telegram);
    expect(screen.getByRole('link', { name: 'Write on Telegram' })).toHaveAttribute('href', siteConfig.links.telegram);
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', siteConfig.links.github);
    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', siteConfig.links.instagram);
  });

  it('has a footer with a link back to top', () => {
    expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2026 Oleksandr Lobanov');
    expect(screen.getByRole('link', { name: 'Back to top' })).toHaveAttribute('href', '#top');
  });
});
