import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Jul&Szczepański Hair Concept | Salon fryzjerski Warszawa Bemowo',
  description: 'Premium salon fryzjerski na Bemowie. Koloryzacje, blond, metamorfozy i strzyżenia. Ocena 5.0 na podstawie 1198 opinii.',
  generator: 'v0.app',
  openGraph: {
    title: 'Jul&Szczepański Hair Concept',
    description: 'Twoje najlepsze włosy zaczynają się tutaj. Warszawa, Bemowo.',
    locale: 'pl_PL',
    type: 'website',
  },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f2eee7',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" className="bg-background">
      <head>
        <link rel="preconnect" href="https://d375139ucebi94.cloudfront.net" crossOrigin="anonymous" />
      </head>
      <body className={`${cormorant.variable} ${manrope.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
