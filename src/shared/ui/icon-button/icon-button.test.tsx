import { render, screen } from "@testing-library/react";
import { IconButton } from ".";
import userEvent from "@testing-library/user-event";

describe('IconButton', () => {
  it('the accessible by aria-label and type="button" by default', () => {
    render(<IconButton aria-label="Open menu" />);
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('type', 'button')
  });

  it('has a round 44px solid-border style', () => {
    render(<IconButton aria-label="x" />);
    expect(screen.getByRole('button')).toHaveClass('size-11', 'rounded-full', 'border', 'border-solid', 'border-ghost');
  });

  it('merges classes', () => {
    render(<IconButton aria-label="x" className="text-accent" />);
    expect(screen.getByRole('button')).toHaveClass('text-accent', 'size-11');
  });

  it('forward aria and click properties', async () => {
    const onClick = jest.fn();
    render(<IconButton aria-label="x" aria-expanded={false} onClick={onClick} />);
    const btn = screen.getByRole('button');
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
