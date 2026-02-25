import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'The HyperFlux Arena - Futuristic Stadium Experience',
  description: 'Experience the future of sports entertainment at The HyperFlux Arena. Featuring anti-gravity seating pods, morphing smart fields, holographic displays, and quantum teleportation technology.',
  keywords: ['futuristic stadium', 'sports arena', 'holographic display', 'anti-gravity seating', 'smart field', 'quantum teleportation'],
  authors: [{ name: 'Futuristic Stadium Team' }],
  creator: 'Futuristic Stadium Team',
  publisher: 'Futuristic Stadium',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'The HyperFlux Arena - Futuristic Stadium Experience',
    description: 'Experience the future of sports entertainment at The HyperFlux Arena. Featuring anti-gravity seating pods, morphing smart fields, holographic displays, and quantum teleportation technology.',
    siteName: 'The HyperFlux Arena',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'The HyperFlux Arena - Futuristic Stadium',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The HyperFlux Arena - Futuristic Stadium Experience',
    description: 'Experience the future of sports entertainment at The HyperFlux Arena.',
    images: ['/og-image.svg'],
    creator: '@hyperfluxarena',
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}