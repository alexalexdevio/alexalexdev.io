import { cn } from '@/shared/lib';

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="50"
      height="36"
      viewBox="0 0 44 32"
      fill="none"
      className={cn('block', className)}
    >
      <circle cx="11" cy="19" r="8.5" stroke="currentColor" strokeWidth="4.5" />
      <rect x="24" y="2" width="4.5" height="26" rx="2.25" fill="currentColor" />
      <circle cx="37.5" cy="25" r="3.6" className="animate-twinkle fill-accent" />
    </svg>
  );
}
