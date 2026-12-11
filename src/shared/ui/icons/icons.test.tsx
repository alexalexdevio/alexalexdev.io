import { render } from "@testing-library/react";
import { MenuIcon, MoonIcon, SunIcon } from ".";

describe.each([
  ['MoonIcon', MoonIcon],
  ['SunIcon', SunIcon],
  ['MenuIcon', MenuIcon]
])('%s', (_, Icon) => {
  it('is decorative and uses current color', () => {
    const { container } = render(<Icon />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('stroke', 'currentColor');
    expect(svg).toHaveAttribute('width', '18');
  });

  it('forward props', () => {
    const { container } = render(<Icon className="x" width={24} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('x');
    expect(svg).toHaveAttribute('width', '24');
  });
});
