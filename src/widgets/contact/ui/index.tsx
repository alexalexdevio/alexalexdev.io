'use client';

import { useRef, type ReactNode } from 'react';
import { siteConfig } from '@/shared/config';
import { useMagnetic, useScrollReveal } from '@/shared/lib/gsap';
import { buttonStyles, GithubIcon, InstagramIcon, TelegramIcon } from '@/shared/ui';

export function Contact() {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root);

  return (
    <section ref={root} id="contact" className="px-[clamp(12px,2vw,24px)] pt-[clamp(24px,3vw,48px)] pb-[clamp(12px,2vw,24px)]">
      <div className="flex flex-col gap-[clamp(28px,4vw,44px)] rounded-[clamp(20px,2.4vw,32px)] bg-stage px-[clamp(20px,5vw,72px)] pt-[clamp(28px,6vw,88px)] pb-[clamp(20px,3vw,40px)] transition-colors duration-300">
        <p data-fade className="m-0 text-[clamp(20px,2vw,26px)] text-body">
          Have an app in mind, or a team that needs one more developer?
        </p>
        <a
          href={siteConfig.links.telegram}
          data-split
          className="text-[clamp(40px,9vw,190px)] leading-[0.95] font-medium tracking-[-0.055em] [overflow-wrap:anywhere] no-underline"
        >
          @alexalexdev
        </a>
        <div data-fade className="flex flex-wrap gap-2.5">
          <ContactLink href={siteConfig.links.telegram} primary icon={<TelegramIcon />}>Write on Telegram</ContactLink>
          <ContactLink href={siteConfig.links.github} icon={<GithubIcon />}>GitHub</ContactLink>
          <ContactLink href={siteConfig.links.instagram} icon={<InstagramIcon />}>Instagram</ContactLink>
        </div>
        <footer className="mt-[clamp(24px,5vw,72px)] flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-[15px] text-muted">
          <span>© 2026 Oleksandr Lobanov</span>
          <a href="#top" className="no-underline">Back to top</a>
        </footer>
      </div>
    </section>
  );
}

function ContactLink({ href, icon, primary, children }: { href: string; icon: ReactNode; primary?: boolean; children: ReactNode }) {
  const ref = useMagnetic<HTMLAnchorElement>(0.2);
  return (
    <a
      ref={ref}
      href={href}
      className={buttonStyles({ variant: primary ? 'primary' : 'outline', size: 'lg', className: 'pr-[26px] pl-5' })}
    >
      {icon}
      {children}
    </a>
  );
}
