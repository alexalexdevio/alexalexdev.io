'use client';

import type { ComponentPropsWithRef } from 'react';
import { useUnit } from 'effector-react';
import { requestOpened } from '../model';
import { REQUEST_TRIGGER_ID } from './request-dialog';

/**
 * Посилання на Telegram, яке з JS відкриває модалку заявки.
 * Без JS (або з Ctrl/Cmd-кліком) лишається звичайним посиланням.
 */
export function RequestLink({ onClick, ...props }: ComponentPropsWithRef<'a'>) {
  const open = useUnit(requestOpened);
  return (
    <a
      id={REQUEST_TRIGGER_ID}
      aria-haspopup="dialog"
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        open();
      }}
      {...props}
    />
  );
}
