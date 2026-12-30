import { combine, createEffect, createEvent, createStore, sample } from 'effector';
import { lockScroll, unlockScroll } from '@/shared/lib/scroll-lock';
import { sendRequest, SendRequestError } from '../api/send-request';
import {
  emptyRequest,
  validateRequest,
  type RequestErrors,
  type RequestField,
  type RequestForm,
  type RequestType,
} from '../lib/request';

export type RequestStatus = 'idle' | 'sending' | 'sent' | 'error';

export const requestOpened = createEvent();
export const requestClosed = createEvent();
export const typeChanged = createEvent<RequestType>();
export const fieldChanged = createEvent<{ field: RequestField; value: string }>();
export const submitted = createEvent();
const formReset = createEvent();

export const sendRequestFx = createEffect<RequestForm, void, SendRequestError>(sendRequest);

export const $isRequestOpen = createStore(false)
  .on(requestOpened, () => true)
  .on(requestClosed, () => false);

export const $form = createStore<RequestForm>(emptyRequest)
  .on(typeChanged, (form, type) => ({ ...form, type }))
  .on(fieldChanged, (form, { field, value }) => ({ ...form, [field]: value }))
  .reset(formReset);

/** Помилки показуємо лише після першої спроби надіслати, як у макеті. */
const $tried = createStore(false)
  .on(submitted, () => true)
  .reset(formReset, sendRequestFx.done);

export const $errors = combine($form, $tried, (form, tried): RequestErrors => (tried ? validateRequest(form) : {}));

export const $status = createStore<RequestStatus>('idle')
  .on(sendRequestFx, () => 'sending')
  .on(sendRequestFx.done, () => 'sent')
  .on(sendRequestFx.fail, () => 'error')
  .reset(formReset);

export const $failReason = createStore<SendRequestError['reason'] | null>(null)
  .on(sendRequestFx.failData, (_, error) => error.reason)
  .reset(sendRequestFx, formReset);

/** Кому дякуємо на екрані «Request sent». */
export const $sentTo = createStore<{ name: string; email: string } | null>(null)
  .on(sendRequestFx.done, (_, { params }) => ({ name: params.name.trim().split(/\s+/)[0], email: params.email.trim() }))
  .reset(formReset);

sample({
  clock: submitted,
  source: { form: $form, status: $status },
  filter: ({ form, status }) => status !== 'sending' && Object.keys(validateRequest(form)).length === 0,
  fn: ({ form }) => form,
  target: sendRequestFx,
});

// Після успішної відправки закриття модалки очищає форму для наступної заявки.
sample({ clock: requestClosed, source: $status, filter: (status) => status === 'sent', target: formReset });

const lockScrollFx = createEffect((locked: boolean) => (locked ? lockScroll() : unlockScroll()));
sample({ clock: $isRequestOpen.updates, target: lockScrollFx });
