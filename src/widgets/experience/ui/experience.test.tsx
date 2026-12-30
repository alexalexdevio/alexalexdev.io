import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Experience } from '.';
import { jobs, waves } from '../config';

const waveAt = (container: HTMLElement, index: number) => container.querySelectorAll('[data-wave]')[index];

describe('Experience', () => {
  it('lists every job in order', () => {
    render(<Experience />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(jobs.length);
    items.forEach((item, i) => expect(item).toHaveTextContent(jobs[i].title));
  });

  it('draws one decorative wave per job', () => {
    const { container } = render(<Experience />);
    expect(waves).toHaveLength(jobs.length);
    expect(container.querySelectorAll('[data-wave]')).toHaveLength(jobs.length);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('hovering a row highlights its wave and dims the other rows', async () => {
    const user = userEvent.setup();
    const { container } = render(<Experience />);
    const rows = screen.getAllByRole('listitem');
    await user.hover(rows[2]);
    expect(waveAt(container, 2)).toHaveAttribute('data-active', 'true');
    expect(waveAt(container, 0)).not.toHaveAttribute('data-active');
    expect(rows[0].className).toContain('opacity-45');
    expect(rows[2].className).not.toContain('opacity-45');
    await user.unhover(rows[2]);
    expect(waveAt(container, 2)).not.toHaveAttribute('data-active');
  });

  it('hovering a wave highlights its row', async () => {
    const user = userEvent.setup();
    const { container } = render(<Experience />);
    await user.hover(waveAt(container, 4).nextElementSibling!);
    expect(screen.getAllByRole('listitem')[4]).toHaveAttribute('data-active', 'true');
  });

  it('a tap toggles the highlight on touch screens', async () => {
    const user = userEvent.setup();
    const { container } = render(<Experience />);
    const row = screen.getAllByRole('listitem')[1];
    await user.pointer({ keys: '[TouchA]', target: row });
    expect(waveAt(container, 1)).toHaveAttribute('data-active', 'true');
    await user.pointer({ keys: '[TouchA]', target: row });
    expect(waveAt(container, 1)).not.toHaveAttribute('data-active');
  });
});
