import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'A1 Smoke Kings | Houston Smoke Shop',
    template: '%s | A1 Smoke Kings',
  },
  applicationName: 'A1 Smoke Kings',
  description:
    'Visit A1 Smoke Kings on Harwin Drive in Houston, Texas. Explore our in-store selection of tobacco products, cigars, hookah, glass and smoking accessories.',
  keywords: [
    'A1 Smoke Kings',
    'Houston smoke shop',
    'Harwin Drive smoke shop',
    'hookah accessories',
    'glass accessories',
    'tobacco products',
    'cigars',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'A1 Smoke Kings',
    title: 'A1 Smoke Kings | Houston Smoke Shop',
    description:
      'Visit A1 Smoke Kings on Harwin Drive in Houston, Texas. Browse our in-store selection and plan your visit.',
  },
  twitter: {
    card: 'summary',
    title: 'A1 Smoke Kings | Houston Smoke Shop',
    description:
      'Visit A1 Smoke Kings on Harwin Drive in Houston, Texas. Explore our in-store selection.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
