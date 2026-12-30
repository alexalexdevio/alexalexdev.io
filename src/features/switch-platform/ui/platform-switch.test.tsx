import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PlatformSwitch } from '.';
import { $platform, platformChanged } from '../model';

describe('PlatformSwitch', () => {
  afterEach(() => act(() => platformChanged('ios')));

  it('is a labelled group with iOS pressed by default', () => {
    render(<PlatformSwitch />);
    expect(screen.getByRole('group', { name: 'Preview platform' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'iOS' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Android' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('switches platform on click', async () => {
    render(<PlatformSwitch />);
    await userEvent.click(screen.getByRole('button', { name: 'Android' }));
    expect($platform.getState()).toBe('android');
    expect(screen.getByRole('button', { name: 'Android' })).toHaveAttribute('aria-pressed', 'true');
  });
});
