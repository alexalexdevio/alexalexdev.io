import { allSettled, fork } from 'effector';
import { $platform, platformChanged } from '.';

describe('switch-platform model', () => {
  it('shows iOS by default', () => {
    expect(fork().getState($platform)).toBe('ios');
  });

  it('switches to the chosen platform', async () => {
    const scope = fork();
    await allSettled(platformChanged, { scope, params: 'android' });
    expect(scope.getState($platform)).toBe('android');
    await allSettled(platformChanged, { scope, params: 'ios' });
    expect(scope.getState($platform)).toBe('ios');
  });
});
