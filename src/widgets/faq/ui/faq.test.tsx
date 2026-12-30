import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Faq } from '.';
import { questions } from '../config';
import { $openQuestion, questionToggled } from '../model';

const reset = () => {
  const open = $openQuestion.getState();
  if (open !== 0) act(() => questionToggled(0));
};

describe('Faq', () => {
  afterEach(reset);

  it('renders every question with the first one expanded', () => {
    render(<Faq />);
    const buttons = questions.map((item) => screen.getByRole('button', { name: item.q }));
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'true');
    buttons.slice(1).forEach((button) => expect(button).toHaveAttribute('aria-expanded', 'false'));
  });

  it('links each question to its answer panel', () => {
    render(<Faq />);
    const button = screen.getByRole('button', { name: questions[0].q });
    const panel = document.getElementById(button.getAttribute('aria-controls')!);
    expect(panel).toHaveTextContent(questions[0].a);
    expect(panel).not.toHaveAttribute('inert');
  });

  it('opens another question and closes the previous one', async () => {
    render(<Faq />);
    await userEvent.click(screen.getByRole('button', { name: questions[2].q }));
    expect(screen.getByRole('button', { name: questions[2].q })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: questions[0].q })).toHaveAttribute('aria-expanded', 'false');
  });

  it('collapses the open question on a second click', async () => {
    render(<Faq />);
    await userEvent.click(screen.getByRole('button', { name: questions[0].q }));
    expect(screen.getByRole('button', { name: questions[0].q })).toHaveAttribute('aria-expanded', 'false');
  });
});
