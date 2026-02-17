import type { Metadata, Viewport } from 'next';
import { Bebas_Neue, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import WhatsAppButton from '@/components/WhatsAppButton';
import StructuredData from '@/components/StructuredData';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Ally's Gym – Best Gym in DHA Phase 1 Lahore",
  description:
    "Ally's Gym in DHA Phase 1 Lahore – Premium fitness center. Well-maintained, professional, 5-star rated. Strength training, cardio, weight loss, muscle building. Join now.",
  keywords: [
    'gym DHA Phase 1 Lahore',
    'fitness center Lahore',
    "Ally's Gym",
    'best gym Lahore',
    'gym near me DHA',
  ],
  openGraph: {
    title: "Ally's Gym – Best Gym in DHA Phase 1 Lahore",
    description: 'Premium fitness center. Train Strong. Live Strong.',
    type: 'website',
  },
  robots: 'index, follow',
  alternates: { canonical: 'https://allysgym.com' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable}`}>
      <head>
        <StructuredData />
      </head>
      <body className="font-body antialiased bg-gym-black text-white">
        <Navbar />
        <main>{children}</main>
        <WhatsAppButton />
      </body>
    </html>
  );
}
