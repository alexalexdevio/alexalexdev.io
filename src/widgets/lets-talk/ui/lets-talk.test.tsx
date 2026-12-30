import { render, screen } from '@testing-library/react';
import { siteConfig } from '@/shared/config';
import { LetsTalk } from '.';

describe('LetsTalk', () => {
  it('is one labelled link to Telegram with decorative text', () => {
    render(<LetsTalk />);
    const link = screen.getByRole('link', { name: "Let's talk on Telegram" });
    expect(link).toHaveAttribute('href', siteConfig.links.telegram);
    expect(link.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });
});
