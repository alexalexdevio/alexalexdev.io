'use client';

import { IconButton, MoonIcon, SunIcon } from "@/shared/ui";
import { useTheme } from "next-themes";

export function ToggleTheme() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <IconButton
      aria-label="Switch theme"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <SunIcon className="hidden dark:block" />
      <MoonIcon className="dark:hidden" />
    </IconButton>
  )
}
