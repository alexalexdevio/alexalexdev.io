'use client';

import { useUnit } from 'effector-react';
import { cn } from '@/shared/lib';
import { $platform, platformChanged, type Platform } from '../model';

const options: { value: Platform; label: string }[] = [
  { value: 'ios', label: 'iOS' },
  { value: 'android', label: 'Android' },
];

export function PlatformSwitch() {
  const [platform, change] = useUnit([$platform, platformChanged]);

  return (
    <div role="group" aria-label="Preview platform" className="flex gap-1 rounded-full border border-solid border-line p-1">
      {options.map((option) => {
        const active = option.value === platform;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => change(option.value)}
            className={cn(
              'min-h-11 cursor-pointer rounded-full px-5 text-[15px] font-medium transition-colors duration-200',
              active ? 'bg-pill text-pill-foreground' : 'bg-transparent text-foreground',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
