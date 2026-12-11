import { render } from "@testing-library/react";
import { Logo } from ".";

describe('Logo', () => {
  it('render a svg', () => {
    const { container } = render(<Logo />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveClass('block');
  });

  it('twinkling accent dot', () => {
    const { container } = render(<Logo />);
    const twinkle = container.querySelector('.animate-twinkle');
    expect(twinkle).toHaveClass('fill-accent');
  });

  it('merge clasess', () => {
    const { container } = render(<Logo className="h-8" />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('block', 'h-8');
  });
});
