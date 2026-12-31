import { Analytics } from '@vercel/analytics/next'
import { MotionEffects } from '@/components/motion-effects'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://gym-website-build-psi.vercel.app'),
  title: {
    default: 'Venkateshwara Health & Fitness Club · Ichalkaranji',
    template: '%s | Venkateshwara Health & Fitness Club · Ichalkaranji',
  },
  description: 'Build strength, confidence and a healthier you at Venkateshwara Health & Fitness Club in Ichalkaranji, Maharashtra. Explore personal training, group workouts, coaches and membership options.',
  applicationName: 'Venkateshwara Health & Fitness Club · Ichalkaranji',
  keywords: [
    'gym in Ichalkaranji',
    'fitness club Ichalkaranji',
    'personal training Ichalkaranji',
    'strength training',
    'group workouts',
    'Venkateshwara Health and Fitness Club',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Venkateshwara Health & Fitness Club · Ichalkaranji',
    title: 'Venkateshwara Health & Fitness Club · Ichalkaranji',
    description: 'Build strength, confidence and a healthier you with expert coaching, group workouts and a welcoming fitness community in Ichalkaranji.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=630&q=85',
        width: 1200,
        height: 630,
        alt: 'Training floor at Venkateshwara Health & Fitness Club',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Venkateshwara Health & Fitness Club · Ichalkaranji',
    description: 'Build strength, confidence and a healthier you with expert coaching and a welcoming fitness community in Ichalkaranji.',
    images: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=630&q=85'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/icon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-48x48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/icon-192x192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512x512.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
  },
  manifest: '/manifest.webmanifest',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#101110',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'Venkateshwara Health & Fitness Club · Ichalkaranji',
        alternateName: 'Venkateshwara Health & Fitness Club',
        url: 'https://gym-website-build-psi.vercel.app/',
      },
      {
        '@type': 'HealthClub',
        name: 'Venkateshwara Health & Fitness Club',
        url: 'https://gym-website-build-psi.vercel.app/',
        logo: 'https://gym-website-build-psi.vercel.app/icon-512x512.png',
        image: 'https://gym-website-build-psi.vercel.app/icon-512x512.png',
        description: 'A health and fitness club in Ichalkaranji, Maharashtra, offering personal training, strength and conditioning, group workouts and fitness programs.',
        telephone: '+91-84211-09812',
        email: 'shivprasadsatpute8888@gmail.com',
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '05:00',
            closes: '12:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '17:00',
            closes: '22:30',
          },
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ichalkaranji',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
      },
    ],
  }
  const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c')

  return (
    <html lang="en" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson }} />
        {children}
        <MotionEffects />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
