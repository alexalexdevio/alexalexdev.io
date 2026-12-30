import { allSettled, fork } from 'effector';
import { $isMenuOpen, menuClosed, menuOpened, menuToggled } from '.';

describe('toggle-menu model', () => {
  afterEach(() => {
    document.documentElement.style.overflow = '';
  });

  it('is closed by default', () => {
    expect(fork().getState($isMenuOpen)).toBe(false);
  });

  it('toggles open and closed', async () => {
    const scope = fork();
    await allSettled(menuToggled, { scope });
    expect(scope.getState($isMenuOpen)).toBe(true);
    await allSettled(menuToggled, { scope });
    expect(scope.getState($isMenuOpen)).toBe(false);
  });

  it('opens and closes by explicit events', async () => {
    const scope = fork();
    await allSettled(menuOpened, { scope });
    expect(scope.getState($isMenuOpen)).toBe(true);
    await allSettled(menuClosed, { scope });
    expect(scope.getState($isMenuOpen)).toBe(false);
  });

  it('locks page scroll while open', async () => {
    const scope = fork();
    await allSettled(menuOpened, { scope });
    expect(document.documentElement.style.overflow).toBe('hidden');
    await allSettled(menuClosed, { scope });
    expect(document.documentElement.style.overflow).toBe('');
  });
});
