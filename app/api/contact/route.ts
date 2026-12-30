import { isRequestType, LIMITS, REQUEST_TYPES, validateRequest } from '@/features/send-request/lib/request';

/**
 * POST /api/contact — заявка з модалки «Let's work together» → повідомлення в Telegram.
 * Потрібні змінні середовища TELEGRAM_BOT_TOKEN і TELEGRAM_CHAT_ID (див. .env.example).
 * Токен живе лише на сервері. Від спаму: поле-пастка і 5 заявок за 10 хвилин з однієї IP.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const field = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

const TYPE_ICON: Record<string, string> = { job: '💼', freelance: '🛠', other: '💬' };

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return Response.json({ error: 'not_configured' }, { status: 503 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) {
    return Response.json({ error: 'rate_limited' }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }

  // Бот заповнив приховане поле: відповідаємо «ок», але нічого не надсилаємо.
  if (typeof body.website === 'string' && body.website.trim()) {
    return Response.json({ ok: true });
  }

  const form = {
    type: isRequestType(body.type) ? body.type : 'other',
    name: field(body.name, LIMITS.name),
    email: field(body.email, LIMITS.email),
    phone: field(body.phone, LIMITS.phone),
    company: field(body.company, LIMITS.company),
    message: field(body.message, LIMITS.message),
  };

  const errors = validateRequest(form);
  if (Object.keys(errors).length) {
    return Response.json({ error: 'invalid', fields: Object.keys(errors) }, { status: 400 });
  }

  const label = REQUEST_TYPES.find((type) => type.id === form.type)?.label ?? 'Request';
  const lines = [
    `${TYPE_ICON[form.type]} <b>${escapeHtml(label)}</b> — alexalexdev.io`,
    '',
    `<b>Name:</b> ${escapeHtml(form.name)}`,
    `<b>Email:</b> ${escapeHtml(form.email)}`,
    form.phone ? `<b>Phone:</b> ${escapeHtml(form.phone)}` : null,
    form.company ? `<b>Company:</b> ${escapeHtml(form.company)}` : null,
    '',
    escapeHtml(form.message),
  ].filter((line) => line !== null);

  try {
    const telegram = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        parse_mode: 'HTML',
        link_preview_options: { is_disabled: true },
      }),
    });
    if (!telegram.ok) {
      return Response.json({ error: 'unavailable' }, { status: 502 });
    }
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }

  return Response.json({ ok: true });
}
