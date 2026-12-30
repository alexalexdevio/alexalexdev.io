import { cn } from "@/shared/lib";
import type { ComponentProps } from "react";

/** Великий заголовок секції (Selected work, Experience, Stack, Questions). Рядки виїжджають при скролі. */
export function SectionTitle({ className, ...props }: ComponentProps<'h2'>) {
  return (
    <h2
      data-split
      className={cn('m-0 text-[clamp(40px,5vw,88px)] leading-none font-medium tracking-[-0.04em]', className)}
      {...props}
    />
  );
}
