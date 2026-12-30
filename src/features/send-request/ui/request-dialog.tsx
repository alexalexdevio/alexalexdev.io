'use client';

import { useEffect, useRef } from 'react';
import { useUnit } from 'effector-react';
import { siteConfig } from '@/shared/config';
import { cn } from '@/shared/lib';
import { gsap, MOTION_OK, REDUCED_MOTION, useGSAP } from '@/shared/lib/gsap';
import { buttonStyles, IconButton, TelegramIcon } from '@/shared/ui';
import { REQUEST_TYPES, type RequestField } from '../lib/request';
import {
  $errors,
  $failReason,
  $form,
  $isRequestOpen,
  $sentTo,
  $status,
  fieldChanged,
  requestClosed,
  submitted,
  typeChanged,
} from '../model';

export const REQUEST_TRIGGER_ID = 'request-trigger';
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([tabindex="-1"]), textarea';

const FAIL_TEXT = {
  rate_limited: 'Too many requests from this network. Try again in a few minutes, or',
  invalid: 'Some fields look wrong. Check them and try again, or',
  unavailable: 'Couldn’t send the request right now. Try again later, or',
} as const;

/** Модалка «Let's work together»: заявка йде в Telegram через /api/contact. */
export function RequestDialog() {
  const [isOpen, close] = useUnit([$isRequestOpen, requestClosed]);
  const [form, errors, status, failReason, sentTo] = useUnit([$form, $errors, $status, $failReason, $sentTo]);
  const [changeType, changeField, submit] = useUnit([typeChanged, fieldChanged, submitted]);

  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const firstField = useRef<HTMLInputElement>(null);
  const doneButton = useRef<HTMLButtonElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, reduce: REDUCED_MOTION }, (ctx) => {
        const tl = gsap.timeline({
          paused: true,
          onReverseComplete: () => gsap.set(root.current, { visibility: 'hidden' }),
        });
        tl.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: ctx.conditions?.motion ? 0.3 : 0.15 });
        if (ctx.conditions?.motion) {
          tl.fromTo(
            '[data-dialog]',
            { y: 24, scale: 0.98 },
            { y: 0, scale: 1, duration: 0.45, ease: 'ol-out' },
            0,
          );
        }
        if ($isRequestOpen.getState()) {
          gsap.set(root.current, { visibility: 'visible' });
          tl.progress(1);
        }
        timeline.current = tl;
        return () => {
          timeline.current = null;
        };
      });
    },
    { scope: root },
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (isOpen) {
      gsap.set(el, { visibility: 'visible' });
      timeline.current?.timeScale(1).play();
      firstField.current?.focus({ preventScroll: true });
      return;
    }
    timeline.current?.timeScale(1.5).reverse();
    if (el.contains(document.activeElement)) {
      document.getElementById(REQUEST_TRIGGER_ID)?.focus({ preventScroll: true });
    }
  }, [isOpen]);

  useEffect(() => {
    if (status === 'sent') doneButton.current?.focus({ preventScroll: true });
  }, [status]);

  // Escape закриває, Tab не виходить за межі модалки.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key !== 'Tab' || !root.current) return;
      const items = [...root.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, close]);

  const current = REQUEST_TYPES.find((type) => type.id === form.type) ?? REQUEST_TYPES[0];
  const sending = status === 'sending';
  const onField = (field: RequestField) => (e: { target: { value: string } }) =>
    changeField({ field, value: e.target.value });

  return (
    <div
      ref={root}
      inert={!isOpen}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="invisible fixed inset-0 z-50 flex items-end justify-center bg-black/66 backdrop-blur-[6px] sm:items-center sm:p-6"
    >
      <div
        data-dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-title"
        className="relative max-h-[92%] w-full max-w-[600px] overflow-y-auto rounded-t-3xl border border-line bg-stage p-[clamp(24px,4vw,40px)] text-foreground sm:max-h-full sm:rounded-[28px]"
      >
        <IconButton aria-label="Close" onClick={() => close()} className="absolute top-4 right-4">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M3 3l10 10M13 3 3 13" />
          </svg>
        </IconButton>

        {status === 'sent' && sentTo ? (
          <div className="flex flex-col items-start gap-5 pt-6 pr-12 pb-2">
            <span aria-hidden="true" className="inline-flex size-16 items-center justify-center rounded-full bg-accent text-black">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5 10 17 19 7" />
              </svg>
            </span>
            <h2 id="request-title" className="m-0 text-[clamp(28px,3vw,36px)] leading-[1.05] font-medium tracking-[-0.04em]">
              Request sent
            </h2>
            <p className="m-0 text-[17px] leading-[1.55] text-body">
              Thanks, {sentTo.name}. I’ll reply to {sentTo.email}.
            </p>
            <button
              ref={doneButton}
              type="button"
              onClick={() => close()}
              className={buttonStyles({ variant: 'outline', className: 'min-h-[52px] px-[26px] text-base' })}
            >
              Close
            </button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2.5 pr-12">
              <h2 id="request-title" className="m-0 text-[clamp(28px,3vw,36px)] leading-[1.05] font-medium tracking-[-0.04em]">
                Let’s work together
              </h2>
              <p className="m-0 text-base leading-normal text-body">
                Tell me about the role or the project. I’ll reply to the email you leave here.
              </p>
            </div>

            <fieldset className="m-0 flex flex-wrap gap-2 border-0 p-0">
              <legend className="sr-only">Request type</legend>
              {REQUEST_TYPES.map((type) => (
                <label
                  key={type.id}
                  className={cn(
                    'inline-flex min-h-11 cursor-pointer items-center rounded-full border border-solid px-[18px] text-[15px] font-medium transition-colors',
                    'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-current',
                    form.type === type.id ? 'border-pill bg-pill text-pill-foreground' : 'border-ghost bg-transparent',
                  )}
                >
                  <input
                    type="radio"
                    name="request-type"
                    value={type.id}
                    checked={form.type === type.id}
                    onChange={() => changeType(type.id)}
                    className="sr-only"
                  />
                  {type.label}
                </label>
              ))}
            </fieldset>

            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
              <Field label="Name" error={errors.name} id="request-name">
                <input
                  ref={firstField}
                  id="request-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={onField('name')}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'request-name-error' : undefined}
                  className="request-field"
                />
              </Field>
              <Field label="Email" error={errors.email} id="request-email">
                <input
                  id="request-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={onField('email')}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'request-email-error' : undefined}
                  className="request-field"
                />
              </Field>
              <Field label="Phone" optional id="request-phone">
                <input id="request-phone" type="tel" autoComplete="tel" value={form.phone} onChange={onField('phone')} className="request-field" />
              </Field>
              <Field label="Company" optional id="request-company">
                <input
                  id="request-company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={onField('company')}
                  className="request-field"
                />
              </Field>
            </div>

            <Field label={current.messageLabel} error={errors.message} id="request-message">
              <textarea
                id="request-message"
                rows={4}
                value={form.message}
                onChange={onField('message')}
                placeholder={current.hint}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'request-message-error' : undefined}
                className="request-field"
              />
            </Field>

            {/* Пастка для ботів: людині поле не видно і до нього не дійти табом. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={onField('website')}
              className="absolute -left-[9999px] size-px opacity-0"
            />

            {status === 'error' && failReason && (
              <p role="alert" className="m-0 text-[15px] leading-normal text-danger">
                {FAIL_TEXT[failReason]}{' '}
                <a href={siteConfig.links.telegram} className="text-foreground">
                  write on Telegram
                </a>
                .
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <button type="submit" disabled={sending} className={buttonStyles({ size: 'lg' })}>
                {sending ? 'Sending…' : 'Send request'}
                <TelegramIcon width={18} height={18} />
              </button>
              <span className="text-[15px] text-muted">
                or write on{' '}
                <a href={siteConfig.links.telegram} className="text-foreground">
                  Telegram
                </a>
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface FieldProps {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}

function Field({ id, label, optional, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2 text-sm text-body">
      <label htmlFor={id} className="flex justify-between gap-2">
        {label}
        {optional && <span className="text-[13px] text-muted">optional</span>}
      </label>
      {children}
      {error && (
        <span id={`${id}-error`} className="text-[13px] text-danger">
          {error}
        </span>
      )}
    </div>
  );
}
