import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'STICKIT — Premium Stickers for Every Vibe',
    template: '%s | STICKIT',
  },
  description: 'Shop 10,000+ premium stickers for laptops, gaming setups, phones, anime fans, and creators. Bold. Waterproof. Fast shipping.',
  keywords: ['stickers', 'laptop stickers', 'anime stickers', 'gaming stickers', 'custom stickers', 'premium stickers', 'vinyl stickers'],
  authors: [{ name: 'Stickit' }],
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={spaceGrotesk.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased bg-bg text-black">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#FFFFFF',
              color: '#000000',
              border: '4px solid #000000',
              borderRadius: '0px',
              boxShadow: '6px 6px 0px #000000',
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 'bold',
            },
          }}
        />
      </body>
    </html>
  )
}
