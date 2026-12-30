import { allSettled, fork } from 'effector';
import { $openQuestion, questionToggled } from '.';

describe('faq model', () => {
  it('opens the first question by default', () => {
    expect(fork().getState($openQuestion)).toBe(0);
  });

  it('opens another question and closes the current one', async () => {
    const scope = fork();
    await allSettled(questionToggled, { scope, params: 2 });
    expect(scope.getState($openQuestion)).toBe(2);
  });

  it('closes an open question when it is toggled again', async () => {
    const scope = fork({ values: [[$openQuestion, 1]] });
    await allSettled(questionToggled, { scope, params: 1 });
    expect(scope.getState($openQuestion)).toBe(-1);
  });
});
