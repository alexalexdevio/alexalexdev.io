import { cn } from "@/shared/lib";
import type { ComponentProps } from "react";

type Size = 'sm' | 'lg';

const sizes: Record<Size, { badge: string; dot: string }> = {
  lg: { badge: 'min-h-[54px] gap-2.5 px-[22px] text-base', dot: 'size-2' },
  sm: { badge: 'min-h-8 gap-2 px-3.5 text-sm', dot: 'size-[7px]' },
};

/** Пігулка з жовтою крапкою, що пульсує: «Open to remote roles», «Awaiting store approval». */
export function StatusBadge({ size = 'lg', className, children, ...props }: ComponentProps<'span'> & { size?: Size }) {
  return (
    <span
      className={cn('inline-flex items-center rounded-full border border-solid border-ghost', sizes[size].badge, className)}
      {...props}
    >
      <span aria-hidden="true" className={cn('shrink-0 rounded-full bg-accent animate-blink', sizes[size].dot)} />
      {children}
    </span>
  );
}
