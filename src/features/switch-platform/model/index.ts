import { createEvent, createStore } from 'effector';

export type Platform = 'ios' | 'android';

export const platformChanged = createEvent<Platform>();

/** Яку платформу показують телефони в Hero: форма корпусу, кути екрана, вирізи камери. */
export const $platform = createStore<Platform>('ios').on(platformChanged, (_, platform) => platform);
