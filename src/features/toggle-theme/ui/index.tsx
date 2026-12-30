'use client';

import { useRef } from "react";
import { useTheme } from "next-themes";
import { gsap, prefersReducedMotion, useGSAP } from "@/shared/lib/gsap";
import { IconButton, MoonIcon, SunIcon } from "@/shared/ui";

export function ToggleTheme() {
  const { resolvedTheme, setTheme } = useTheme();
  const ref = useRef<HTMLButtonElement>(null);
  const { contextSafe } = useGSAP({ scope: ref });

  const handleClick = contextSafe(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
    if (prefersReducedMotion()) return;

    // Іконка, що з'являється, "провертається" на місце.
    gsap.fromTo(
      'svg',
      { rotate: -90, scale: 0.4 },
      { rotate: 0, scale: 1, duration: 0.7, ease: 'back.out(2.2)', overwrite: true },
    );
  });

  return (
    <IconButton ref={ref} aria-label="Switch theme" onClick={handleClick}>
      <SunIcon className="hidden dark:block" />
      <MoonIcon className="dark:hidden" />
    </IconButton>
  )
}
