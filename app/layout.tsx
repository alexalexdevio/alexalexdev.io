import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/application/providers";
import { DotCursor } from "@/widgets/dot-cursor";
import "@/application/styles/globals.css";


const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

const title = 'Oleksandr Lobanov — React Native and React developer';
const description = 'Mobile and web apps, built end to end. React Native, React and Next.js developer from Ukraine, open to remote roles.';

export const metadata: Metadata = {
  metadataBase: new URL('https://alexalexdev.io'),
  title,
  description,
  openGraph: { type: 'website', url: '/', siteName: 'alexalexdev.io', title, description },
  twitter: { card: 'summary_large_image', title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;animation:none!important}'}</style>
        </noscript>
        <ThemeProvider>
          {children}
          <DotCursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
