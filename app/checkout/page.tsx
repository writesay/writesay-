import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckoutForm } from './checkout-form'
import { checkoutConfiguration } from '@/lib/payments'
import { settings } from '@/lib/config'

export const metadata: Metadata = { title: 'Checkout | WritEasy', robots: { index: false, follow: false } }

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ cancelled?: string }> }) {
  const { cancelled } = await searchParams
  const config = settings()
  return <main className="standalone paper"><div className="shell standalone-card">
    <Link className="text-link" href="/">Return to the workbook</Link>
    {checkoutConfiguration() ? <>
      <h1>Delivery details</h1><p>WritEasy Cursive Handwriting Workbook</p>
      {cancelled && <p role="status">Checkout was cancelled. You can try again.</p>}
      <CheckoutForm />
    </> : <><h1>Orders open shortly.</h1>{config.whatsapp && <a className="text-link" href={config.whatsapp}>Message us on WhatsApp.</a>}</>}
  </div></main>
}
