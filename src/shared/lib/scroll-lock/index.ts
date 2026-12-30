/**
 * Блокування скролу сторінки під оверлеями (меню, модалка).
 * Працює як лічильник: скрол повертається, коли закрився останній оверлей.
 * Ширину зниклого скролбару компенсуємо відступом, щоб контент не «стрибав».
 */
let locks = 0;

function apply() {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  if (locks > 0) {
    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.overflow = 'hidden';
    if (scrollbar > 0) html.style.paddingRight = `${scrollbar}px`;
  } else {
    html.style.overflow = '';
    html.style.paddingRight = '';
  }
}

export function lockScroll() {
  locks += 1;
  if (locks === 1) apply();
}

export function unlockScroll() {
  if (locks === 0) return;
  locks -= 1;
  if (locks === 0) apply();
}
