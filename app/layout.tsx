import type { Metadata } from 'next'
import localFont from 'next/font/local'
import '@fontsource-variable/nunito-sans'
import { price } from '@/lib/content'
import './globals.css'

const fraunces = localFont({
  src: [
    { path: '../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2', weight: '100 900', style: 'normal' },
    { path: '../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2', weight: '100 900', style: 'italic' },
  ],
  variable: '--fraunces', display: 'swap', adjustFontFallback: false,
})

const nunito = localFont({
  src: '../node_modules/@fontsource-variable/nunito-sans/files/nunito-sans-latin-wght-normal.woff2',
  weight: '200 1000', variable: '--nunito', display: 'swap', adjustFontFallback: false,
})

const title = 'WritEasy Cursive Handwriting Workbook | 30-Day Practice for Class 2 to 8'
const description = `A 30-day cursive handwriting workbook for school kids. Compare Page 1 and Page 99 and see the difference. ₹${price}, including shipping and a free mechanical pencil.`

export const metadata: Metadata = {
  metadataBase: new URL('https://writeasybook.com'),
  title,
  description,
  openGraph: {
    type: 'website', locale: 'en_IN', url: '/', siteName: 'WritEasy', title, description,
    images: [{ url: '/images/share.jpg', width: 1200, height: 630, alt: 'WritEasy workbook cover. Neater cursive in 30 days.' }],
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN" className={`${fraunces.variable} ${nunito.variable}`}><body>{children}</body></html>
}
