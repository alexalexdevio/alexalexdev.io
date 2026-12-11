import { cn } from "@/shared/lib";
import { HTMLAttributes } from "react";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mx-auto w-full max-w-page px-page', className)} {...props} />
  )
}
