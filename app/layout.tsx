import type { Metadata, Viewport } from 'next';
import { Vazirmatn } from 'next/font/google';
import { THEME_KEY } from '@/lib/theme';
import { keywords } from '@/lib/content';
import { absoluteUrl, asset, site } from '@/lib/site';
import './globals.css';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

const title = `طلاکوب ${site.name} | چاپ طلاکوب روی کارتن، جعبه و کارت ویزیت`;
const description = `${site.name}، تخصص طلاکوبی روی کارتن، جعبه و کارت ویزیت با فویل طلایی، نقره‌ای، رزگلد و هولوگرام. ساخت کلیشه طلاکوب، طلاکوب برجسته و بج طلایی برند در ${site.city} و ارسال به سراسر ایران.`;

export const metadata: Metadata = {
  metadataBase: new URL(`${site.url}/`),
  title: { default: title, template: `%s | طلاکوب ${site.name}` },
  description,
  keywords: [...keywords],
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: 'printing',
  alternates: { canonical: absoluteUrl('/') },
  openGraph: {
    type: 'website',
    locale: site.locale,
    url: absoluteUrl('/'),
    siteName: `طلاکوب ${site.name}`,
    title,
    description,
    images: [{ url: absoluteUrl('/og.png'), width: 1200, height: 630, alt: `طلاکوب ${site.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [absoluteUrl('/og.png')],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: [{ url: asset('/icon.svg'), type: 'image/svg+xml' }, { url: asset('/icon-192.png'), sizes: '192x192' }],
    apple: asset('/apple-touch-icon.png'),
  },
  formatDetection: { telephone: true },
  ...(site.googleSiteVerification ? { verification: { google: site.googleSiteVerification } } : {}),
};

// Runs before first paint so the saved (or system) theme never flashes the wrong colors,
// and handles the header toggle (the site ships no other JavaScript).
const themeScript = `(function(){var k='${THEME_KEY}',d=document.documentElement;try{var t=localStorage.getItem(k);if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';d.dataset.theme=t}catch(e){d.dataset.theme='dark'}document.addEventListener('click',function(e){if(!e.target.closest||!e.target.closest('[data-theme-toggle]'))return;var n=d.dataset.theme==='light'?'dark':'light';d.dataset.theme=n;try{localStorage.setItem(k,n)}catch(e){}})})()`;

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf6ee' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0906' },
  ],
  colorScheme: 'dark light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa-IR" dir="rtl" className={vazirmatn.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
