import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { platformChanged } from '@/features/switch-platform';
import { Hero } from '.';
import { heroPhones } from '../config';

describe('Hero', () => {
  afterEach(() => act(() => platformChanged('ios')));

  it('has the main heading and a link to the projects', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1, name: 'Mobile and web apps, built end to end.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See projects' })).toHaveAttribute('href', '#work');
    expect(screen.getByText('Open to remote roles')).toBeInTheDocument();
  });

  it('shows three Vinblick screens with alt text', () => {
    render(<Hero />);
    heroPhones.forEach((phone) => expect(screen.getByAltText(phone.alt)).toBeInTheDocument());
  });

  it('reshapes the phones when Android is chosen', async () => {
    const { container } = render(<Hero />);
    const devices = () => [...container.querySelectorAll('.device')];
    devices().forEach((device) => expect(device).toHaveAttribute('data-platform', 'ios'));
    await userEvent.click(screen.getByRole('button', { name: 'Android' }));
    devices().forEach((device) => expect(device).toHaveAttribute('data-platform', 'android'));
  });
});
