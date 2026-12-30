'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, CustomEase, DrawSVGPlugin, ScrollTrigger, SplitText);

/** Криві з макета: м'який виїзд і різкий "занавіс" для меню. */
CustomEase.create('ol-out', '0.2,0.8,0.2,1');
CustomEase.create('ol-in-out', '0.7,0,0.2,1');

/** Медіа-запити для gsap.matchMedia(): анімації тільки там, де користувач їх не вимкнув. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia?.(REDUCED_MOTION).matches;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
export { useMagnetic } from './use-magnetic';
export { useScrollReveal } from './use-scroll-reveal';
