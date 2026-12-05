import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import localFont from 'next/font/local';
import './globals.css';
import { ProgressProvider } from '@/context/ProgressContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import { EntitlementsProvider } from '@/context/EntitlementsContext';
import { MotionProvider } from '@/components/MotionProvider';
import { Nav } from '@/components/Nav';
import { HeaderNav } from '@/components/HeaderNav';
import { ThemeToggle } from '@/components/ThemeToggle';
import { AccountButton } from '@/components/AccountButton';
import { ServiceWorkerRegistration } from '@/components/ServiceWorkerRegistration';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';
import { WebVitals } from '@/components/WebVitals';
import { ErrorTracker } from '@/components/ErrorTracker';
import { JsonLd } from '@/components/json-ld';
import { orgNodes } from '@/lib/seo/organization';
import { SITE, SOCIAL_IMAGE } from '@/lib/seo/site';
import { OfflineBanner } from '@/components/OfflineBanner';
import { UpdateToast } from '@/components/UpdateToast';
import { HeaderLogo } from '@/components/HeaderLogo';
import { DevEnvironmentIndicator } from '@/components/DevEnvironmentIndicator';
import { ContactButton } from '@/components/ContactButton';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://octavlearning.com'),
  title: {
    default: 'Octav Learning',
    template: '%s · Octav Learning',
  },
  description: SITE.description,
  openGraph: {
    title: 'Octav Learning',
    description: SITE.description,
    url: 'https://octavlearning.com',
    siteName: 'Octav Learning',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    // large image = the 1200x630 card in public/og/ (SOCIAL_IMAGE in lib/seo/site.ts),
    // else X renders the 1:1 thumbnail crop.
    card: 'summary_large_image',
    title: 'Octav Learning',
    description: SITE.description,
    images: [{ url: SOCIAL_IMAGE.url, alt: SOCIAL_IMAGE.alt }],
  },
  appleWebApp: {
    capable: true,
    title: 'Octav Learning',
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      { url: '/icons/icon-favicon-app-icon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9fafb' },
    { media: '(prefers-color-scheme: dark)', color: '#030712' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className={`${geistSans.className} min-h-screen flex flex-col`}>
        {/* Stripe.js is deliberately NOT loaded here any more. It used to be, on
            every page, and that made Stripe set its fraud cookies
            (`__stripe_mid` / `__stripe_sid` — a 12-month device identifier) on
            our origin for visitors who never went near a payment form: measured
            2026-09-15, see docs/privacy-notice-draft.md §12. BillingPanel owns
            the dependency, so the script lives there and loads on /pricing and
            /account only. PCI still requires Stripe's own domain — never bundle
            or self-host it. */}
        <ThemeProvider>
          <MotionProvider>
          <AuthProvider>
          <EntitlementsProvider>
          <ProgressProvider>
            <header className="hidden md:flex items-center justify-between px-6 py-3 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950">
              <HeaderLogo />
              <div className="flex items-center gap-2">
                <HeaderNav />
                <AccountButton variant="desktop" />
                <ThemeToggle />
              </div>
            </header>
            <div className="flex-1 flex flex-col">
              {/* Mobile floating account + theme cluster — desktop has both in the
                  header. 44px targets (AccountButton mobile + ThemeToggle size=lg),
                  solid bg + rounded-xl to match the button/chip radius token and
                  stay legible over scrolling content. */}
              <div className="md:hidden fixed top-4 right-4 z-40">
                <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex items-center">
                  <AccountButton variant="mobile" />
                  <ThemeToggle size="lg" />
                </div>
              </div>
              <main className="flex-1 pb-24 md:pb-0">{children}</main>
              <footer className="px-6 pt-4 pb-36 md:pb-4 text-center text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800 space-y-1">
                <p>
                  &copy; {new Date().getFullYear()} Octav Learning. All rights reserved.{' '}
                  <Link href="/terms" className="underline hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                    Terms of Use
                  </Link>{' '}
                  <Link href="/privacy" className="underline hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                    Privacy Notice
                  </Link>
                </p>
                <p>
                  Octav Learning is an independent study resource and is not endorsed by or affiliated with the International Baccalaureate Organization (IBO) or Cambridge Assessment International Education (CAIE).
                </p>
              </footer>
              <Nav />
            </div>
            <ServiceWorkerRegistration />
            <JsonLd nodes={orgNodes()} />
            <ErrorTracker />
            <AnalyticsTracker />
            <WebVitals />
            <OfflineBanner />
            <UpdateToast />
            <DevEnvironmentIndicator />
            <ContactButton />
          </ProgressProvider>
          </EntitlementsProvider>
          </AuthProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
