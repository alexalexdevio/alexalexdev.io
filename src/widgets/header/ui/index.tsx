'use client';

import { useRef } from "react";
import { RequestDialog, RequestLink } from "@/features/send-request";
import { MenuToggle } from "@/features/toggle-menu";
import { ToggleTheme } from "@/features/toggle-theme/ui";
import { siteConfig } from "@/shared/config";
import { gsap, MOTION_OK, useGSAP, useMagnetic } from "@/shared/lib/gsap";
import { buttonStyles, Container, Logo } from "@/shared/ui";
import { SiteMenu } from "./site-menu";

export function Header() {
  const root = useRef<HTMLElement>(null);
  const message = useMagnetic<HTMLAnchorElement>(0.3);

  // Поява хедера: елементи по черзі опускаються на місце.
  // До старту GSAP вони сховані через CSS ([data-reveal] у globals.css),
  // тож після гідрації нічого не блимає.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-reveal]',
          { opacity: 0, y: -16 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'ol-out', stagger: 0.08, delay: 0.1, clearProps: 'transform' },
        );
      });
    },
    { scope: root },
  );

  return (
    <>
    <header ref={root} id="top" className="relative z-30">
      <Container className="flex items-center justify-between gap-x-3 gap-y-4 py-5 min-[360px]:gap-x-4 sm:gap-x-8">
        <a
          href="#top"
          aria-label="Oleksandr Lobanov, back to top"
          data-reveal
          className="inline-flex min-h-11 items-center rounded-lg no-underline"
        >
          <Logo />
        </a>

        <div className="header-actions flex items-center gap-2.5">
          <span data-reveal className="inline-flex">
            <ToggleTheme />
          </span>

          <span data-reveal className="inline-flex">
            <RequestLink ref={message} href={siteConfig.links.telegram} className={buttonStyles({ className: 'whitespace-nowrap' })}>
              Message me
            </RequestLink>
          </span>

          <span data-reveal className="inline-flex">
            <MenuToggle />
          </span>
        </div>
      </Container>
    </header>

    <SiteMenu />
    <RequestDialog />
    </>
  )
}
