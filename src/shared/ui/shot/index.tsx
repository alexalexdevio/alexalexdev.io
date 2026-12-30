import { cn } from "@/shared/lib";
import type { ReactNode } from "react";
import { ArrowUpRightIcon, EyeIcon } from "../icons";

interface ShotProps {
  children: ReactNode;
  /** Є посилання → стрілка, і весь скриншот клікабельний; немає → «око», просто перегляд. */
  href?: string;
  label?: string;
  className?: string;
}

/**
 * Скриншот проєкту з темною вуаллю й іконкою по центру.
 * При наведенні вуаль зникає, а картинка трохи наближається (стилі `.shot` у globals.css).
 */
export function Shot({ children, href, label, className }: ShotProps) {
  const veil = (
    <span aria-hidden="true" className="shot__veil absolute inset-0 flex items-center justify-center bg-shade">
      <span className="inline-flex size-14 items-center justify-center rounded-full border border-solid border-white/50 bg-white/14 text-white backdrop-blur-md">
        {href ? <ArrowUpRightIcon /> : <EyeIcon />}
      </span>
    </span>
  );

  const classes = cn('shot relative block overflow-hidden', className);

  if (href) {
    return (
      <a href={href} aria-label={label} data-cursor="open" className={classes}>
        {children}
        {veil}
      </a>
    );
  }

  return (
    <span data-cursor="view" className={classes}>
      {children}
      {veil}
    </span>
  );
}
