import { lockScroll, unlockScroll } from '.';

describe('scroll lock', () => {
  it('locks while at least one overlay is open', () => {
    lockScroll();
    lockScroll();
    expect(document.documentElement.style.overflow).toBe('hidden');
    unlockScroll();
    expect(document.documentElement.style.overflow).toBe('hidden');
    unlockScroll();
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('ignores extra unlocks', () => {
    unlockScroll();
    lockScroll();
    expect(document.documentElement.style.overflow).toBe('hidden');
    unlockScroll();
    expect(document.documentElement.style.overflow).toBe('');
  });
});
