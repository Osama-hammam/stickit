import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Stickit — Premium Stickers for Every Vibe',
    template: '%s | Stickit',
  },
  description:
    'Shop 10,000+ premium stickers for laptops, gaming setups, phones, anime fans, and creators. Bold designs, fast shipping.',
  keywords: [
    'stickers',
    'laptop stickers',
    'anime stickers',
    'gaming stickers',
    'custom stickers',
    'premium stickers',
    'vinyl stickers',
    'Stickit',
  ],
  authors: [{ name: 'Stickit' }],
  creator: 'Stickit',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    title: 'Stickit — Premium Stickers for Every Vibe',
    description:
      'Shop 10,000+ premium stickers for laptops, gaming setups, phones, anime fans, and creators.',
    siteName: 'Stickit',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stickit — Premium Stickers for Every Vibe',
    description:
      'Shop 10,000+ premium stickers for laptops, gaming setups, phones, anime fans, and creators.',
  },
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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased bg-brand-black text-white">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1A1A1A',
              color: '#FFFFFF',
              border: '1px solid rgba(255,45,45,0.3)',
              borderRadius: '12px',
            },
          }}
        />
      </body>
    </html>
  )
}
