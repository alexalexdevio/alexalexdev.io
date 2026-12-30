'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useUnit } from 'effector-react';
import { $platform, PlatformSwitch } from '@/features/switch-platform';
import { cn } from '@/shared/lib';
import { gsap, MOTION_OK, SplitText, useGSAP } from '@/shared/lib/gsap';
import { buttonStyles, Container, StatusBadge } from '@/shared/ui';
import { heroPhones } from '../config';

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const platform = useUnit($platform);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const title = root.current?.querySelector<HTMLElement>('h1');
        if (!title) return;

        // Поява: заголовок рядками з-під маски, далі текст, кнопки й сцена з телефонами.
        // Рядки анімує окремий твін: коли шрифт довантажиться, SplitText переріже рядки
        // і перезапустить саме його (з того ж прогресу), не чіпаючи решту таймлайна.
        gsap.set(title, { opacity: 1 });
        SplitText.create(title, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: 'ol-out', delay: 0.25 }),
        });

        const intro = gsap.timeline({ defaults: { ease: 'ol-out' }, delay: 0.25 });
        intro
          .fromTo('[data-hero="text"]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1 }, 0.45)
          .fromTo('[data-hero="actions"]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1 }, 0.55)
          .fromTo(
            '[data-hero="stage"]',
            { opacity: 0, clipPath: 'inset(18% 4% 0% 4% round 28px)' },
            { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.4, clearProps: 'clipPath' },
            0.6,
          )
          .from('[data-phone]', { yPercent: 35, opacity: 0, duration: 1.3, stagger: { each: 0.12, from: 'center' } }, 0.75)
          .fromTo('[data-hero="caption"]', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.2);

        // Паралакс: бічні телефони підіймаються швидше за центральний.
        gsap.to('[data-phone="side"]', {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero="stage"]', start: 'top 60%', end: 'bottom top', scrub: true },
        });
        gsap.to('[data-phone="center"]', {
          yPercent: -4,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero="stage"]', start: 'top 60%', end: 'bottom top', scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="pt-[clamp(24px,7vw,96px)]">
      <Container>
        <h1
          id="hero-title"
          data-reveal
          className="m-0 max-w-[13ch] text-[clamp(46px,7.4vw,148px)] leading-[0.98] font-medium tracking-[-0.045em]"
        >
          Mobile and web apps, built end to end.
        </h1>

        <div className="mt-[clamp(32px,4vw,56px)] flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
          <p data-reveal data-hero="text" className="m-0 max-w-[46ch] text-[clamp(18px,1.6vw,22px)] leading-normal text-body">
            I’m Oleksandr, a React Native and React developer from Ukraine. Six years of turning Figma files into apps on the
            App Store, Google Play and the web.
          </p>
          <div data-reveal data-hero="actions" className="flex flex-wrap gap-2.5">
            <a href="#work" className={buttonStyles({ size: 'lg' })}>
              See projects
            </a>
            <StatusBadge>Open to remote roles</StatusBadge>
          </div>
        </div>

        <div
          data-reveal
          data-hero="stage"
          className="hero-stage mt-[clamp(40px,5vw,72px)] rounded-[clamp(16px,2vw,28px)] bg-stage transition-colors duration-300"
        >
          {heroPhones.map((phone) => (
            <div
              key={phone.position}
              className={cn(
                'hero-phone',
                phone.position === 'center' ? 'hero-phone--center' : ['hero-phone--side', `hero-phone--${phone.position}`],
              )}
            >
              <div data-phone={phone.position === 'center' ? 'center' : 'side'}>
                <div className="device" data-platform={platform}>
                  <div className="device__screen">
                    <span aria-hidden="true" className="device__cutout" />
                    <div className="h-full bg-[#F5F6F8] pt-[46px]">
                      <Image
                        src={phone.image}
                        alt={phone.alt}
                        sizes="284px"
                        loading="eager"
                        className="block h-auto w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div data-reveal data-hero="caption" className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="m-0 text-[15px] text-muted">
            Vinblick for iOS and Android: check a VIN, keep your reports, manage the account. Awaiting App Store and Google
            Play approval.
          </p>
          <PlatformSwitch />
        </div>
      </Container>
    </section>
  );
}
