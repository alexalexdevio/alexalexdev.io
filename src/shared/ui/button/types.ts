import { ButtonHTMLAttributes } from "react";

export type Variant = 'primary' | 'outline'
export type Size = 'md' | 'lg'

export interface StyleOptions {
  variant?: Variant;
  size?: Size;
  className?: string;
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & StyleOptions;

