import { render, screen } from '@testing-library/react';
import { StatusBadge } from '.';

describe('StatusBadge', () => {
  it('renders the label with a decorative blinking dot', () => {
    render(<StatusBadge>Open to remote roles</StatusBadge>);
    const badge = screen.getByText('Open to remote roles');
    const dot = badge.firstElementChild;
    expect(dot).toHaveAttribute('aria-hidden', 'true');
    expect(dot).toHaveClass('animate-blink');
  });

  it('uses the small size on request', () => {
    render(<StatusBadge size="sm">Awaiting</StatusBadge>);
    expect(screen.getByText('Awaiting')).toHaveClass('min-h-8', 'text-sm');
  });
});
