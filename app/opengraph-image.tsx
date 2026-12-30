import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

/** Картка для посилань у Telegram, LinkedIn, X: лого «ol.», ім'я, слоган і @alexalexdev. */
export const alt = 'Oleksandr Lobanov — React Native and React developer. Mobile and web apps, built end to end.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const geist = await readFile(join(process.cwd(), 'src/shared/assets/fonts/Geist-Medium.ttf'));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#000',
          color: '#fff',
          fontFamily: 'Geist',
        }}
      >
        <svg width="132" height="96" viewBox="0 0 44 32" fill="none">
          <circle cx="11" cy="19" r="8.5" stroke="#fff" strokeWidth="4.5" />
          <rect x="24" y="2" width="4.5" height="26" rx="2.25" fill="#fff" />
          <circle cx="37.5" cy="25" r="3.6" fill="#FFD84D" />
        </svg>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: '-0.045em', maxWidth: 900 }}>
            Mobile and web apps, built end to end.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 34, color: '#8F8F8F' }}>Oleksandr Lobanov · React Native & React</div>
            <div
              style={{
                display: 'flex',
                padding: '14px 30px',
                borderRadius: 999,
                background: '#FFD84D',
                color: '#000',
                fontSize: 32,
              }}
            >
              @alexalexdev
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Geist', data: geist, style: 'normal', weight: 500 }] },
  );
}
