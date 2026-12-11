import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button, buttonStyles } from '.';

describe('buttonStyles', () => {
  it('defaults to primary + md', () => {
    const cls = buttonStyles();
    expect(cls).toContain('bg-pill');
    expect(cls).toContain('text-pill-foreground');
    expect(cls).toContain('min-h-11');
  });

  it('outline variant has a solid ghost border and no pill bg', () => {
    const cls = buttonStyles({ variant: 'outline' });
    expect(cls).toContain('border-solid');
    expect(cls).toContain('border-ghost');
    expect(cls).not.toContain('bg-pill');
  });

  it('lg size', () => {
    const cls = buttonStyles({ size: 'lg' });
    expect(cls).toContain('min-h-[54px]');
    expect(cls).toContain('text-[17px]');
    expect(cls).not.toContain('min-h-11');
  });

  it('custom className overrides conflicting classes', () => {
    const cls = buttonStyles({ className: 'px-10' });
    expect(cls).toContain('px-10');
    expect(cls).not.toContain('px-5');
  });

  it('base classes are valid tailwind utilites', () => {
    expect(buttonStyles().split(' ')).toEqual(
      expect.arrayContaining([
        'cursor-pointer',
        'gap-2.5',
        'font-medium',
        'no-underline',
        'disabled:pointer-events-none',
        'disabled:opacity-50',
      ]),);
  });
});

describe('Button', () => {
  it('render with type="button" by default', () => {
    render(<Button>Send </Button>);
    expect(screen.getByRole('button', { name: 'Send' })).toHaveAttribute('type', 'button');
  });

  it('allows override types', () => {
    render(<Button type="submit">Send</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('calls onClick', async () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Send</Button>)
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', async () => {
    const onClick = jest.fn();
    render(<Button disabled onClick={onClick}>Send</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('applies variant classes', () => {
    render(<Button variant='outline'>Send</Button>);
    expect(screen.getByRole('button')).toHaveClass('border-solid', 'border-ghost');
  });
});
