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
    default: 'Venkateshwara Health & Fitness Club | Ichalkaranji',
    template: '%s | Venkateshwara Fitness Club',
  },
  description: 'Build strength, confidence and a healthier you at Venkateshwara Health & Fitness Club in Ichalkaranji, Maharashtra. Explore personal training, group workouts, coaches and membership options.',
  applicationName: 'Venkateshwara Health & Fitness Club',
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
    siteName: 'Venkateshwara Health & Fitness Club',
    title: 'Venkateshwara Health & Fitness Club | Ichalkaranji',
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
    title: 'Venkateshwara Health & Fitness Club | Ichalkaranji',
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
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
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
    '@type': 'HealthClub',
    name: 'Venkateshwara Health & Fitness Club',
    url: 'https://gym-website-build-psi.vercel.app/',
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
