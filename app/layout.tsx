import type { Metadata } from 'next';
import './globals.css';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Ken Fani & Firdaus Wedding',
  description:
    'Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri pernikahan Ken Zahidah Fani\'Immahiya & Firdaus Cahyatun Nufus pada 21 Desember 2026 di Purbalingga.',
  openGraph: {
    title: 'The Wedding of Ken Fani & Firdaus',
    description:
      'Senin, 21 Desember 2026 · Purbalingga, Indonesia.',
    type: 'website',
    locale: 'id_ID',
    images: [
      {
        url: '/images/wangsaf.png',
        width: 1200,
        height: 630,
        alt: 'Ken Fani & Firdaus Wedding Invitation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Wedding of Ken Fani & Firdaus',
    description:
      'Senin, 21 Desember 2026 · Purbalingga, Indonesia. Buka undangan digital kami.',
    images: ['/images/pic-1.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts — loaded via <link> so the browser fetches them at runtime,
            avoiding next/font/google network calls at build time */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Montserrat:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#CCDECB]">{children}</body>
    </html>
  );
}
