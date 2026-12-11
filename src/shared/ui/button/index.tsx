import { cn } from "@/shared/lib";
import { ButtonProps, Size, StyleOptions, Variant } from "./types";

const baseStyles =
  "inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-medium" + " " +
  "no-underline disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: 'bg-pill text-pill-foreground',
  outline: 'border border-solid border-ghost'
}

const sizes: Record<Size, string> = {
  md: 'min-h-11 px-5 text-[15px]',
  lg: 'min-h-[54px] px-7 text-[17px]'
}

export function buttonStyles({ variant = 'primary', size = 'md', className }: StyleOptions = {}) {
  return cn(baseStyles, variants[variant], sizes[size], className);
}

export function Button({ variant, size, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />
}
