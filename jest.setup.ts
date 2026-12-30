import '@testing-library/jest-dom';

// jsdom не має matchMedia, а gsap.matchMedia() і наші хуки на нього спираються.
// За замовчуванням емулюємо reduced motion: анімації в тестах не запускаються.
if (typeof window !== 'undefined' && !window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches: query.includes('prefers-reduced-motion: reduce'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}
