import type { StaticImageData } from 'next/image';
import account from '@/shared/assets/work/vinblick-app-account.jpg';
import check from '@/shared/assets/work/vinblick-app-check.jpg';
import reports from '@/shared/assets/work/vinblick-app-reports.jpg';

export interface HeroPhone {
  position: 'left' | 'center' | 'right';
  image: StaticImageData;
  alt: string;
}

export const heroPhones: HeroPhone[] = [
  { position: 'left', image: reports, alt: 'Vinblick app, Meine Berichte screen with an empty report list' },
  { position: 'center', image: check, alt: 'Vinblick app, Prüfen screen with the FIN / VIN search' },
  { position: 'right', image: account, alt: 'Vinblick app, Konto screen with sign-in and language settings' },
];
