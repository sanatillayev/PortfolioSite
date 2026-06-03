import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import JsonLd from '@/components/JsonLd'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://sanatillayev.com'),
  title: {
    default:
      'Bilol Sanatillaev — iOS Engineer | Swift & SwiftUI Developer, Tashkent',
    template: '%s | Bilol Sanatillaev — iOS Engineer',
  },
  description:
    'Freelance iOS engineer in Tashkent, Uzbekistan, available for remote work worldwide. 20+ shipped apps (15 on the App Store) in fintech, healthtech, crypto, and logistics, built with Swift, SwiftUI, UIKit, and Clean Architecture. Hire a senior iOS developer.',
  applicationName: 'Bilol Sanatillaev — iOS Engineer Portfolio',
  category: 'technology',
  keywords: [
    'Bilol Sanatillaev',
    'iOS Engineer',
    'iOS Developer',
    'Swift Developer',
    'SwiftUI Developer',
    'UIKit',
    'Clean Architecture',
    'Mobile App Developer',
    'iOS Developer Tashkent',
    'iOS Developer Uzbekistan',
    'Freelance iOS Developer',
    'Remote iOS Engineer',
    'Hire iOS Developer',
    'Hire SwiftUI Developer',
    'Fintech iOS Developer',
    'HealthTech iOS Developer',
    'Core Bluetooth',
  ],
  authors: [{ name: 'Bilol Sanatillaev', url: 'https://sanatillayev.com' }],
  creator: 'Bilol Sanatillaev',
  publisher: 'Bilol Sanatillaev',
  openGraph: {
    title: 'Bilol Sanatillaev — iOS Engineer | Swift & SwiftUI Developer',
    description:
      'Freelance iOS engineer in Tashkent, open to remote work worldwide. 20+ shipped apps across fintech, healthtech, crypto, and logistics. Swift, SwiftUI, UIKit, Clean Architecture.',
    url: 'https://sanatillayev.com',
    siteName: 'Bilol Sanatillaev — iOS Engineer',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bilol Sanatillaev — iOS Engineer | Swift & SwiftUI Developer',
    description:
      'Freelance iOS engineer in Tashkent, open to remote work worldwide. 20+ shipped apps. Swift, SwiftUI, UIKit, Clean Architecture.',
  },
  // Fill VERIFICATION_TOKEN with the value from Google Search Console
  // (Settings → Ownership verification → HTML tag) when you set it up.
  // verification: { google: 'VERIFICATION_TOKEN' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://sanatillayev.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="font-sans bg-black text-apple-light antialiased">
        <JsonLd />
        {children}
      </body>
    </html>
  )
}
