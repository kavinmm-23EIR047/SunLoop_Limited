import { IMAGES } from '@/data/images';
import type { Metadata } from 'next';
import { Hanken_Grotesk } from 'next/font/google';
import './globals.css';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { MotionProvider } from '../components/UI';
import { RobotAssistant } from '../components/RobotAssistant';

const sans = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Sunloop Energy | Solar, Battery Storage & EV Charging',
    template: '%s · Sunloop Energy',
  },
  description:
    'Sunloop Energy works on solar power, battery storage and EV charging projects for homes, businesses and larger sites. Based in Coimbatore, Tamil Nadu.',
  keywords: [
    'solar power',
    'energy storage',
    'EV charging',
    'AI energy management',
    'clean energy',
    'Sunloop Energy',
  ],
  icons: {
    icon: '/favicon-orange.png',
    shortcut: '/favicon-orange.png',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Sunloop Energy | Solar, Battery Storage & EV Charging',
    description:
      'Solar power, battery storage and EV charging projects for homes, businesses and larger sites.',
    url: 'https://www.sunloopenergy.com',
    siteName: 'Sunloop Energy',
    images: [
      {
        url: IMAGES.productsHero,
        width: 1200,
        height: 630,
        alt: 'Sunloop Energy — Solar, Storage and EV Charging Infrastructure',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  metadataBase: new URL('https://www.sunloopenergy.com'),
  alternates: {
    canonical: '/',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="font-sans antialiased text-brand-ink bg-white">
        <MotionProvider>
          <Navbar />
          {children}
          <RobotAssistant />
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
