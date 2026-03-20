import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AnalyticsProvider from '@/components/AnalyticsProvider';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  title: 'GrowthPulse AI — Your marketing stack, diagnosed in minutes.',
  description:
    'GrowthPulse AI connects to your CRM, email platform, ad accounts, and analytics to generate an automated diagnostic report scoring performance across 7 growth dimensions. Get your free diagnostic today.',
  keywords: [
    'marketing diagnostic',
    'growth analytics',
    'marketing ROI',
    'SaaS marketing',
    'marketing audit',
    'growth score',
    'marketing stack',
  ],
  authors: [{ name: 'GrowthPulse AI' }],
  openGraph: {
    type: 'website',
    title: 'GrowthPulse AI — Your marketing stack, diagnosed in minutes.',
    description:
      'Stop guessing. Connect your marketing tools and get a 7-dimension diagnostic report with a prioritized 90-day action plan.',
    siteName: 'GrowthPulse AI',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'GrowthPulse AI — Marketing Diagnostics Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GrowthPulse AI — Your marketing stack, diagnosed in minutes.',
    description:
      'Stop guessing. Get a 7-dimension marketing diagnostic with a prioritized 90-day action plan.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: 'https://growthpulse.ai',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <head>
        {/* GA4 — only injected when measurement ID is configured */}
        {GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}', {
                    page_path: window.location.pathname,
                    anonymize_ip: true
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <AnalyticsProvider>{children}</AnalyticsProvider>
      </body>
    </html>
  );
}
