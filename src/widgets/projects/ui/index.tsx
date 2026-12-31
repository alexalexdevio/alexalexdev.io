'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useScrollReveal } from '@/shared/lib/gsap';
import { buttonStyles, Container, SectionTitle, Shot, StatusBadge } from '@/shared/ui';
import { otherProjects, services, vinblick } from '../config';

const outlineLg = buttonStyles({ variant: 'outline', size: 'lg', className: 'px-[26px]' });
const primaryLg = buttonStyles({ size: 'lg' });

export function Projects() {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root);

  return (
    <section ref={root} id="work" className="pt-[clamp(64px,11vw,160px)]">
      <Container>
        <SectionTitle className="mb-[clamp(32px,4vw,56px)]">Selected work</SectionTitle>

        <article className="flex flex-col gap-[clamp(24px,3vw,40px)] border-t border-line pt-8 pb-[clamp(40px,5vw,64px)]">
          <div className="flex flex-wrap items-stretch gap-x-12 gap-y-8">
            <div className="flex min-w-0 flex-[1_1_340px] flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <span data-fade className="text-[15px] text-muted">{vinblick.meta}</span>
                <h3 data-split className="m-0 text-[clamp(44px,6vw,120px)] leading-[0.95] font-medium tracking-[-0.05em]">
                  {vinblick.title}
                </h3>
                <p data-fade className="m-0 max-w-[44ch] text-[clamp(18px,1.6vw,22px)] leading-normal text-body">
                  {vinblick.text}
                </p>
              </div>
              <div data-fade className="flex flex-wrap gap-2.5">
                <a href={vinblick.site} className={primaryLg}>Visit vinblick.de</a>
                <a href={vinblick.api} className={outlineLg}>API status</a>
              </div>
            </div>

            <div
              data-fade
              className="flex min-w-0 flex-[1.3_1_440px] flex-col gap-6 rounded-[10px] bg-stage p-[clamp(20px,2.5vw,32px)] transition-colors duration-300"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <span className="flex flex-col gap-1">
                  <span className="text-[17px] font-medium">{vinblick.app.title}</span>
                  <span className="text-sm leading-[1.45] text-muted">{vinblick.app.text}</span>
                </span>
                <StatusBadge size="sm" className="[&>span]:[animation-delay:-0.7s]">{vinblick.app.status}</StatusBadge>
              </div>
              <div className="flex justify-center gap-[clamp(12px,2vw,20px)]">
                {vinblick.app.shots.map((shot, index) => (
                  // Перший екран: сюди сідає телефон з Hero (widgets/phone-flight)
                  <div key={shot.alt} data-flight={index === 0 ? 'to' : undefined} className="w-[180px] min-w-0 flex-[0_1_180px]">
                    <Shot className="rounded-3xl border border-line">
                      <Image src={shot.image} alt={shot.alt} sizes="180px" className="block h-auto w-full" />
                    </Shot>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
            <figure data-fade className="m-0 flex flex-col gap-3.5">
              <Shot href={vinblick.site} className="rounded-lg border border-line">
                <Image
                  src={vinblick.web.image}
                  alt={vinblick.web.alt}
                  sizes="(min-width: 1200px) 520px, 100vw"
                  className="block aspect-[16/10] w-full object-cover object-left-top"
                />
              </Shot>
              <Caption title={vinblick.web.title} text={vinblick.web.text} />
            </figure>
            <figure data-fade className="m-0 flex flex-col gap-3.5">
              <Shot className="rounded-lg border border-line">
                <Image
                  src={vinblick.admin.image}
                  alt={vinblick.admin.alt}
                  sizes="(min-width: 1200px) 520px, 100vw"
                  className="block aspect-[16/10] w-full object-cover object-left-top"
                />
              </Shot>
              <Caption title={vinblick.admin.title} text={vinblick.admin.text} />
            </figure>
            <figure data-fade className="m-0 flex flex-col gap-3.5">
              <a
                href={vinblick.api}
                className="flex aspect-[16/10] flex-col justify-center gap-3.5 overflow-hidden rounded-lg border border-line bg-code p-[clamp(20px,2vw,28px)] font-mono text-[clamp(13px,1vw,15px)] leading-[1.7] text-code-foreground no-underline"
              >
                <span className="text-muted">GET api.vinblick.de/v1</span>
                <span className="whitespace-pre">{`{\n  "message": "API is alive",\n  "status": "ok",\n  "version": "1.1.0"\n}`}</span>
              </a>
              <Caption title={vinblick.rest.title} text={vinblick.rest.text} />
            </figure>
          </div>
        </article>

        {otherProjects.map((project) => (
          <article key={project.title} className="flex flex-wrap gap-x-10 gap-y-6 border-t border-line py-8">
            <div className="flex min-w-0 flex-[1_1_280px] flex-col justify-between gap-6">
              <div className="flex flex-col gap-2.5">
                <h3 data-split className="m-0 text-[clamp(36px,4.4vw,80px)] leading-none font-medium tracking-[-0.04em]">
                  {project.title}
                </h3>
                <span data-fade className="text-[15px] text-muted">{project.meta}</span>
              </div>
              <div data-fade className="flex flex-wrap gap-2.5">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} className={link.primary ? primaryLg : outlineLg}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <p
              data-fade
              className="m-0 max-h-[7.75em] min-w-0 flex-[1.2_1_320px] overflow-hidden text-[clamp(18px,1.7vw,24px)] leading-[1.55] [mask-image:linear-gradient(to_bottom,#000_40%,transparent_100%)]"
            >
              {project.text}
            </p>
            <div data-fade className="min-w-0 flex-[1.5_1_360px]">
              <Shot href={project.href} className="rounded-lg">
                <Image
                  src={project.image}
                  alt={project.alt}
                  sizes="(min-width: 1200px) 600px, 100vw"
                  className="block h-[260px] w-full rounded-lg object-cover object-top"
                />
              </Shot>
            </div>
          </article>
        ))}

        <div className="flex flex-wrap gap-x-10 gap-y-6 border-y border-line py-8">
          <h3 data-split className="m-0 flex-[1_1_280px] text-[clamp(24px,2.4vw,32px)] leading-[1.1] font-medium tracking-[-0.03em]">
            What I build
          </h3>
          <div className="grid min-w-0 flex-[2.7_1_520px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-10 gap-y-7">
            {services.map((service) => (
              <div key={service.title} data-fade className="flex flex-col gap-2">
                <span className="text-[22px] font-medium tracking-[-0.02em]">{service.title}</span>
                <span className="text-[17px] leading-normal text-body">{service.text}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Caption({ title, text }: { title: string; text: string }) {
  return (
    <figcaption className="flex flex-col gap-1">
      <span className="text-lg font-medium">{title}</span>
      <span className="text-base leading-normal text-muted">{text}</span>
    </figcaption>
  );
}
