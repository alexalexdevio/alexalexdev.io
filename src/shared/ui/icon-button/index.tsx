import { cn } from "@/shared/lib";
import { ComponentPropsWithRef } from "react";

export function IconButton({ className, type = "button", ...props }: ComponentPropsWithRef<"button">) {
  return (
    <button
      type={type}
      className={
        cn('inline-flex size-11 cursor-pointer items-center justify-center rounded-full border',
          'border-ghost border-solid bg-transparent text-inherit',
          className)
      }
      {...props}
    />
  )
}
