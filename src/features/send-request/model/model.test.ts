import { allSettled, fork } from 'effector';
import { SendRequestError } from '../api/send-request';
import {
  $errors,
  $failReason,
  $form,
  $isRequestOpen,
  $sentTo,
  $status,
  fieldChanged,
  requestClosed,
  requestOpened,
  sendRequestFx,
  submitted,
  typeChanged,
} from '.';

async function fill(scope: ReturnType<typeof fork>) {
  await allSettled(fieldChanged, { scope, params: { field: 'name', value: 'Anna Schmidt' } });
  await allSettled(fieldChanged, { scope, params: { field: 'email', value: 'anna@company.com' } });
  await allSettled(fieldChanged, { scope, params: { field: 'message', value: 'We are hiring' } });
}

describe('send-request model', () => {
  afterEach(() => {
    document.documentElement.style.overflow = '';
  });

  it('opens and closes the dialog, locking page scroll while open', async () => {
    const scope = fork();
    await allSettled(requestOpened, { scope });
    expect(scope.getState($isRequestOpen)).toBe(true);
    expect(document.documentElement.style.overflow).toBe('hidden');
    await allSettled(requestClosed, { scope });
    expect(scope.getState($isRequestOpen)).toBe(false);
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('shows no errors until the first submit, then does not send an invalid form', async () => {
    const handler = jest.fn();
    const scope = fork({ handlers: [[sendRequestFx, handler]] });
    expect(scope.getState($errors)).toEqual({});
    await allSettled(submitted, { scope });
    expect(Object.keys(scope.getState($errors))).toEqual(['name', 'email', 'message']);
    expect(handler).not.toHaveBeenCalled();
  });

  it('sends a valid form and thanks the sender by first name', async () => {
    const handler = jest.fn().mockResolvedValue(undefined);
    const scope = fork({ handlers: [[sendRequestFx, handler]] });
    await allSettled(typeChanged, { scope, params: 'freelance' });
    await fill(scope);
    await allSettled(submitted, { scope });
    expect(handler).toHaveBeenCalledWith(expect.objectContaining({ type: 'freelance', name: 'Anna Schmidt' }));
    expect(scope.getState($status)).toBe('sent');
    expect(scope.getState($sentTo)).toEqual({ name: 'Anna', email: 'anna@company.com' });
  });

  it('keeps the form and remembers why sending failed', async () => {
    const handler = jest.fn().mockRejectedValue(new SendRequestError('rate_limited'));
    const scope = fork({ handlers: [[sendRequestFx, handler]] });
    await fill(scope);
    await allSettled(submitted, { scope });
    expect(scope.getState($status)).toBe('error');
    expect(scope.getState($failReason)).toBe('rate_limited');
    expect(scope.getState($form).name).toBe('Anna Schmidt');
  });

  it('clears the form when the dialog closes after a successful send', async () => {
    const scope = fork({ handlers: [[sendRequestFx, () => undefined]] });
    await fill(scope);
    await allSettled(submitted, { scope });
    await allSettled(requestClosed, { scope });
    expect(scope.getState($form).name).toBe('');
    expect(scope.getState($status)).toBe('idle');
  });
});
