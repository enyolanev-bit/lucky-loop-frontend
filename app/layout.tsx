import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Cinzel } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const cinzel = Cinzel({
  variable: '--font-cinzel',
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
})

export const metadata: Metadata = {
  title: 'Lucky Loop — Predict before compute. Verify before claim.',
  description:
    'An autonomous research agent that forecasts an experiment\'s outcome with a language world model, runs the real code, and only claims what the evidence supports.',
  generator: 'v0.app',
  metadataBase: new URL('https://enyolanev-bit.github.io/lucky-loop-frontend/'),
  openGraph: {
    type: 'website',
    title: 'Does a language world model help autonomous research?',
    description:
      'A controlled negative result on tabular ML — the world model is beaten by a one-line "cheapest-first" baseline on 5 of 6 datasets. Predict before compute, verify before claim.',
    images: [
      {
        url: 'og-card.png',
        width: 1200,
        height: 630,
        alt: 'World model vs a one-line cheapest-first baseline — beaten on 5 of 6 datasets',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Does a language world model help autonomous research?',
    description:
      'A controlled negative result on tabular ML — beaten by a one-line baseline on 5 of 6 datasets.',
    images: ['og-card.png'],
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
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-background ${geistSans.variable} ${geistMono.variable} ${cinzel.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
