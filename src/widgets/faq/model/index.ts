import { createEvent, createStore } from 'effector';

/** Номер питання, на яке клікнули: відкриває його або закриває, якщо воно вже відкрите. */
export const questionToggled = createEvent<number>();

/** Відкрите питання (-1 — усі закриті). Як у макеті, перше відкрите одразу. */
export const $openQuestion = createStore(0).on(questionToggled, (open, index) => (open === index ? -1 : index));
