'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useUnit } from 'effector-react';
import { $platform } from '@/features/switch-platform';
import check from '@/shared/assets/work/vinblick-app-check.jpg';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/shared/lib/gsap';
import { Device } from '@/shared/ui';
import { type Box, endClip, endPose, fullClip, startClip, startPose } from '../lib';

/**
 * Під час скролу центральний телефон з Hero летить у блок Vinblick і стає там першим скриншотом.
 * Летить копія поверх сторінки, бо сцена Hero обрізає все, що виходить за її край.
 * Звідки й куди: `data-flight="from"` у Hero, `data-flight="to"` у Projects.
 * При reduced motion копія лишається схованою, а обидва телефони стоять на своїх місцях.
 */
export function PhoneFlight() {
  const layer = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const platform = useUnit($platform);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, narrow: '(max-width: 900px)' }, (context) => {
        const { motion, narrow } = context.conditions as { motion: boolean; narrow: boolean };
        if (!motion) return;

        const from = document.querySelector<HTMLElement>('[data-flight="from"]');
        const to = document.querySelector<HTMLElement>('[data-flight="to"]');
        const stage = from?.parentElement;
        const shot = to?.firstElementChild;
        const flyer = phone.current;
        if (!from || !to || !stage || !shot || !flyer) return;

        // Координати відносно шару, тож вони не залежать від поточного скролу.
        const boxOf = (el: Element): Box => {
          const origin = layer.current!.getBoundingClientRect();
          const rect = el.getBoundingClientRect();
          return { left: rect.left - origin.left, top: rect.top - origin.top, width: rect.width, height: rect.height };
        };
        const fromBox = () => boxOf(from);
        // Без рамки скриншота (1px) і без зсуву, з якого з'являється панель (data-fade).
        const toBox = () => {
          const box = boxOf(shot);
          const panel = to.closest('[data-fade]');
          const shift = panel ? Number(gsap.getProperty(panel, 'y')) : 0;
          return { left: box.left + 1, top: box.top + 1 - shift, width: box.width - 2, height: box.height - 2 };
        };
        const deviceRadius = () => parseFloat(getComputedStyle(flyer.firstElementChild!).borderTopLeftRadius) || 0;

        // На вузькому екрані телефон летить трохи попереду скролу, біля низу екрана, щоб не закривати текст.
        const lead = narrow ? 0.08 : 0;
        const ahead = (t: number) => t + lead * Math.sin(Math.PI * t);

        const flight = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: from,
            start: 'clamp(top 45%)',
            endTrigger: to,
            end: narrow ? 'center 75%' : 'center 62%',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        flight
          .set(from, { visibility: 'hidden' }, 0.001)
          .set(flyer, { visibility: 'visible' }, 0.001)
          .fromTo(
            flyer,
            { x: () => startPose(fromBox()).x },
            { x: () => endPose(toBox()).x, duration: 1, ease: 'power1.inOut' },
            0,
          )
          .fromTo(
            flyer,
            { scale: () => startPose(fromBox()).scale },
            { scale: () => endPose(toBox()).scale, duration: 1, ease: narrow ? 'power2.out' : 'power1.inOut' },
            0,
          )
          .fromTo(flyer, { y: () => startPose(fromBox()).y }, { y: () => endPose(toBox()).y, duration: 1, ease: ahead }, 0)
          // Нахил у польоті: відривається, лягає на крило і вирівнюється перед посадкою.
          .fromTo(flyer, { rotation: 0, rotationY: 0, transformPerspective: 1400 }, { rotation: 9, rotationY: -24, duration: 0.45, ease: 'sine.inOut' }, 0)
          .to(flyer, { rotation: 0, rotationY: 0, duration: 0.45, ease: 'sine.inOut' }, 0.45)
          .fromTo(
            flyer,
            { clipPath: () => startClip(fromBox(), boxOf(stage).top + boxOf(stage).height, deviceRadius()) },
            { clipPath: () => fullClip(deviceRadius()), duration: 0.12 },
            0,
          )
          // fromTo, а не to: браузер скорочує inset(), і GSAP неправильно зіставив би числа.
          .fromTo(
            flyer,
            { clipPath: () => fullClip(deviceRadius()) },
            { clipPath: () => endClip(toBox(), 23), duration: 0.2, ease: 'power1.inOut', immediateRender: false },
            0.74,
          )
          .fromTo(to, { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.94)
          .set(flyer, { visibility: 'hidden' }, 1);

        // Після завантаження шрифту висота тексту може змінитися, тож перераховуємо маршрут.
        let active = true;
        document.fonts?.ready.then(() => active && ScrollTrigger.refresh());
        return () => {
          active = false;
        };
      });
    },
    { scope: layer },
  );

  return (
    <div ref={layer} aria-hidden="true" data-phone-flight className="pointer-events-none absolute inset-x-0 top-0 z-20 h-0">
      <div ref={phone} className="invisible absolute top-0 left-0 [will-change:transform]">
        <Device platform={platform}>
          <Image src={check} alt="" sizes="284px" loading="eager" className="block h-auto w-full" />
        </Device>
      </div>
    </div>
  );
}
