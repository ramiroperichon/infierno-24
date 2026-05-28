import type { Metadata } from 'next'
import { Barlow, Oswald } from 'next/font/google'
import './globals.css'

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
})

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
})

export const metadata: Metadata = {
  title: 'Infierno 24 – Kiosco Abierto las 24 Horas',
  description:
    'Kiosco Infierno 24 – Todo lo que necesitás, a cualquier hora. Bebidas, snacks, cigarrillos, recargas y más. Abierto las 24 horas, los 365 días del año.',
 openGraph: {
    title: 'Infierno 24 – Kiosco Abierto las 24 Horas',
    description: 'Todo lo que necesitás, a cualquier hora.',
    url: 'https://v0-infierno-24.vercel.app',
    siteName: 'Infierno 24',
    images: [
      {
        url: 'https://v0-infierno-24.vercel.app/infierno24-logo.png',
        width: 1200,
        height: 630,
        alt: 'Infiermo 24 – Kiosco 24 horas',
      },
    ],
    type: 'website',
  },
keywords: ['kiosco', 'abierto 24 horas', 'infierno 24', 'bebidas', 'snacks', 'recargas'],

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${barlow.variable} ${oswald.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}

