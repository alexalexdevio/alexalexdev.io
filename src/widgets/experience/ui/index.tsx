'use client';

import { useRef, useState, type PointerEvent } from 'react';
import { cn } from '@/shared/lib';
import { gsap, MOTION_OK, useGSAP, useScrollReveal } from '@/shared/lib/gsap';
import { Container, SectionTitle } from '@/shared/ui';
import { jobs, waves } from '../config';

const wavePath = (y: number, amp: number) => `M0 ${y} q50 -${amp} 100 0` + ' t100 0'.repeat(7);

/**
 * Сім хвиль = сім місць роботи (план «вау»-ефектів, ідея 4).
 * Наведення на рядок підсвічує його хвилю, наведення на хвилю — його рядок;
 * на телефоні те саме робить тап по рядку. Хвилі декоративні, уся інформація в списку.
 */
export function Experience() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  useScrollReveal(root);

  const hover = (index: number | null) => (e: PointerEvent) => {
    if (e.pointerType === 'mouse') setActive(index);
  };

  // Хвилі «прокреслюються» зліва направо, коли секція з'являється.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-wave]', {
          drawSVG: 0,
          opacity: 0,
          duration: 1.6,
          ease: 'ol-out',
          stagger: 0.09,
          scrollTrigger: { trigger: '[data-waves]', start: 'top 85%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="experience" className="pt-[clamp(64px,11vw,160px)]">
      <Container className="flex flex-wrap gap-x-16 gap-y-10">
        <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-[clamp(28px,4vw,48px)]">
          <SectionTitle>Experience</SectionTitle>
          <svg
            data-waves
            aria-hidden="true"
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
            className="block aspect-[16/10] h-auto w-full max-w-[420px] overflow-hidden"
          >
            <g fill="none" strokeLinecap="round">
              {waves.map((wave, index) => {
                const isActive = active === index;
                const d = wavePath(wave.y, wave.amp);
                return (
                  <g
                    key={wave.y}
                    className="wave"
                    style={{
                      animationDuration: `${wave.duration}s`,
                      animationDelay: `${wave.delay}s`,
                      animationDirection: wave.reverse ? 'reverse' : undefined,
                    }}
                  >
                    <path
                      d={d}
                      data-wave
                      data-active={isActive || undefined}
                      className="transition-[stroke,stroke-width,opacity] duration-250"
                      style={{
                        stroke: isActive ? 'var(--color-accent)' : wave.accent ? 'var(--accent-line)' : 'var(--wave)',
                        strokeWidth: isActive || wave.accent ? 2.5 : 1.5,
                        opacity: active === null || isActive ? 1 : 0.4,
                      }}
                    />
                    {/* Широка невидима лінія поверх тонкої, щоб у хвилю було легко влучити мишею. */}
                    <path
                      d={d}
                      stroke="transparent"
                      strokeWidth={18}
                      pointerEvents="stroke"
                      onPointerEnter={hover(index)}
                      onPointerLeave={hover(null)}
                    />
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        <ol className="m-0 flex min-w-0 flex-[2_1_520px] list-none flex-col border-b border-line p-0">
          {jobs.map((job, index) => (
            <li
              key={job.title}
              data-fade
              data-active={active === index || undefined}
              onPointerEnter={hover(index)}
              onPointerLeave={hover(null)}
              onPointerUp={(e) => {
                // Тап на тачі вмикає/вимикає підсвічування; миша працює через наведення.
                if (e.pointerType !== 'mouse') setActive((current) => (current === index ? null : index));
              }}
              className={cn(
                'flex flex-wrap gap-x-8 gap-y-1.5 border-t border-line py-[clamp(16px,2vw,24px)]',
                // Приглушуємо вміст, а не сам рядок: opacity рядка вже керує поява на скролі (data-fade).
                '[&>*]:transition-opacity [&>*]:duration-250',
                active !== null && active !== index && '[&>*]:opacity-45',
              )}
            >
              <span className="flex-[0_0_140px] text-[17px] text-muted">{job.years}</span>
              <span className="flex flex-[1_1_300px] flex-col gap-1.5">
                <span className="text-[clamp(20px,1.8vw,24px)] font-medium tracking-[-0.02em]">{job.title}</span>
                <span className="text-[17px] leading-normal text-body">{job.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
