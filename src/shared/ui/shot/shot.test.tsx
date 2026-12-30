import { render, screen } from '@testing-library/react';
import { Shot } from '.';

describe('Shot', () => {
  it('is a link when it has an href', () => {
    render(<Shot href="https://example.com"><span role="img" aria-label="Site" /></Shot>);
    expect(screen.getByRole('link', { name: 'Site' })).toHaveAttribute('href', 'https://example.com');
  });

  it('is a plain preview without href', () => {
    render(<Shot><span role="img" aria-label="Admin" /></Shot>);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Admin" })).toBeInTheDocument();
  });
});
