import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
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
const metaPixelId = '1743668214047832'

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
  return <html lang="en-IN" className={`${fraunces.variable} ${nunito.variable}`}>
    <head>
      <Script id="meta-pixel" strategy="beforeInteractive">{`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window,document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${metaPixelId}');
        fbq('track', 'PageView');
      `}</Script>
    </head>
    <body>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`} />
      </noscript>
      {children}
    </body>
  </html>
}
