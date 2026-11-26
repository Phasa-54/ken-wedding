import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kenneth & Larissa — Wedding Invitation',
  description:
    'You are warmly invited to celebrate the marriage of Kenneth and Larissa at Lake Como, Italy on 09 · 07 · 28.',
  openGraph: {
    title: 'Kenneth & Larissa — Wedding Invitation',
    description: 'Lake Como, Italy · 09 · 07 · 28',
    type: 'website',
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
      <body className="antialiased bg-[#E8E0D0]">{children}</body>
    </html>
  );
}
