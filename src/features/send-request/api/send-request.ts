import type { RequestForm } from '../lib/request';

export class SendRequestError extends Error {
  constructor(public readonly reason: 'invalid' | 'rate_limited' | 'unavailable') {
    super(reason);
  }
}

/** Надсилає заявку на /api/contact; той пересилає її в Telegram. Токен бота браузер не бачить. */
export async function sendRequest(form: RequestForm): Promise<void> {
  let response: Response;
  try {
    response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
  } catch {
    throw new SendRequestError('unavailable');
  }

  if (response.ok) return;
  if (response.status === 400) throw new SendRequestError('invalid');
  if (response.status === 429) throw new SendRequestError('rate_limited');
  throw new SendRequestError('unavailable');
}
