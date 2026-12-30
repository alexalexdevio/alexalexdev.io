/**
 * @jest-environment node
 */
import { POST } from './route';

const post = (body: unknown, ip = '1.1.1.1') =>
  POST(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );

const valid = { type: 'job', name: 'Anna <b>', email: 'anna@company.com', message: 'Hi & hello', phone: '', company: 'ACME' };

describe('POST /api/contact', () => {
  const telegram = jest.fn();
  const realFetch = global.fetch;

  beforeEach(() => {
    process.env.TELEGRAM_BOT_TOKEN = 'token';
    process.env.TELEGRAM_CHAT_ID = '42';
    telegram.mockReset().mockResolvedValue(new Response('{}', { status: 200 }));
    global.fetch = telegram as unknown as typeof fetch;
  });
  afterAll(() => {
    global.fetch = realFetch;
  });

  it('answers 503 when the bot is not configured', async () => {
    delete process.env.TELEGRAM_BOT_TOKEN;
    expect((await post(valid, '2.0.0.1')).status).toBe(503);
  });

  it('rejects invalid JSON and missing fields', async () => {
    expect((await post('not json', '2.0.0.2')).status).toBe(400);
    const res = await post({ name: '', email: 'x', message: '' }, '2.0.0.3');
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'invalid', fields: ['name', 'email', 'message'] });
    expect(telegram).not.toHaveBeenCalled();
  });

  it('pretends success for bots that fill the honeypot', async () => {
    const res = await post({ ...valid, website: 'spam.com' }, '2.0.0.4');
    expect(res.status).toBe(200);
    expect(telegram).not.toHaveBeenCalled();
  });

  it('sends an escaped HTML message to the chat', async () => {
    const res = await post(valid, '2.0.0.5');
    expect(res.status).toBe(200);
    const [url, init] = telegram.mock.calls[0];
    expect(url).toBe('https://api.telegram.org/bottoken/sendMessage');
    const payload = JSON.parse(init.body);
    expect(payload.chat_id).toBe('42');
    expect(payload.parse_mode).toBe('HTML');
    expect(payload.text).toContain('Anna &lt;b&gt;');
    expect(payload.text).toContain('Hi &amp; hello');
    expect(payload.text).toContain('<b>Company:</b> ACME');
    expect(payload.text).not.toContain('Phone');
  });

  it('answers 502 when Telegram fails', async () => {
    telegram.mockResolvedValue(new Response('{}', { status: 500 }));
    expect((await post(valid, '2.0.0.6')).status).toBe(502);
  });

  it('limits one IP to five requests per ten minutes', async () => {
    for (let i = 0; i < 5; i++) expect((await post(valid, '3.3.3.3')).status).toBe(200);
    expect((await post(valid, '3.3.3.3')).status).toBe(429);
  });
});
