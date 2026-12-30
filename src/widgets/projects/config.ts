import misterAm from '@/shared/assets/work/mister-am.jpg';
import sportNews from '@/shared/assets/work/sport-news.jpg';
import vinblickAdmin from '@/shared/assets/work/vinblick-admin.jpg';
import vinblickAccount from '@/shared/assets/work/vinblick-app-account.jpg';
import vinblickCheck from '@/shared/assets/work/vinblick-app-check.jpg';
import vinblickWeb from '@/shared/assets/work/vinblick-web.jpg';

export const vinblick = {
  meta: 'Freelance, 2026. Live in Germany',
  title: 'Vinblick',
  text: 'A vehicle history service for the German market. Enter a VIN and get damage records, mileage, service history and an AI summary in one report. I built the whole product: the React Native app, the Next.js website, the admin panel and the REST API.',
  site: 'https://vinblick.de/',
  api: 'https://api.vinblick.de/v1',
  app: {
    title: 'Mobile app for iOS and Android',
    text: 'Submitted to the App Store and Google Play. Store links appear here after approval.',
    status: 'Awaiting store approval',
    shots: [
      { image: vinblickCheck, alt: 'Vinblick app, Prüfen screen' },
      { image: vinblickAccount, alt: 'Vinblick app, Konto screen' },
    ],
  },
  web: { image: vinblickWeb, alt: 'Vinblick website home page with the VIN search', title: 'Website', text: 'Next.js. VIN search, report packages, checkout and the customer account.' },
  admin: { image: vinblickAdmin, alt: 'Vinblick admin dashboard with revenue, orders and refunds', title: 'Admin panel', text: 'Orders, payments, promo codes, data providers, API costs and AI analysis settings.' },
  rest: { title: 'REST API', text: 'One versioned API behind the app, the website and the admin panel.' },
};

export const otherProjects = [
  {
    title: 'Mister.Am',
    meta: 'Built at DOTS Platform, 2021–2022',
    text: 'Food ordering and delivery from local restaurants, running in 21 Ukrainian cities. As frontend developer and tech lead at DOTS Platform, I worked on the customer web app in React and Next.js. The product belongs to DOTS and is shown here as my work there.',
    href: 'https://misteram.com.ua',
    image: misterAm,
    alt: 'Mister.Am home page for ordering food in Chernihiv',
    links: [
      { label: 'Open site', href: 'https://misteram.com.ua', primary: true },
      { label: 'DOTS Platform', href: 'https://dotsplatform.com', primary: false },
    ],
  },
  {
    title: 'Sport News',
    meta: 'Freelance, layout for a client',
    text: 'A sports news template for a freelance client. They chose the design, I turned it into a responsive, pixel-perfect layout: category navigation, trending and recent news, a news slider, a club ranking table and a newsletter form.',
    href: 'https://sport-web.alexalexdev.io/',
    image: sportNews,
    alt: 'Sport News home page with a basketball player in the hero',
    links: [{ label: 'Open site', href: 'https://sport-web.alexalexdev.io/', primary: true }],
  },
];

export const services = [
  { title: 'Mobile apps', text: 'React Native and Expo apps for iOS and Android, from the first screen to store submission.' },
  { title: 'Websites and web apps', text: 'Next.js and React: fast pages, search, checkout and customer accounts.' },
  { title: 'Admin panels', text: 'Dashboards for orders, payments, customers and settings, built for the people who run the product.' },
  { title: 'API integration', text: 'REST APIs, payment providers and external data sources wired into one product.' },
];
