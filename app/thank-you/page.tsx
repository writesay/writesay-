import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import Image from 'next/image'
import Link from 'next/link'
import { CircleCheck } from 'lucide-react'
import { PurchaseEvent } from '@/components/purchase-event'
import { careNumber, email } from '@/lib/content'
import { settings } from '@/lib/config'
import { receiptCookie, verifiedEvent } from '@/lib/payments'

export const metadata: Metadata = { title: 'Order status | WritEasy', robots: { index: false, follow: false } }

export default async function ThankYou({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams
  const eventId = status ? undefined : verifiedEvent((await cookies()).get(receiptCookie)?.value)
  const { whatsapp } = settings()
  return <main className="standalone paper"><div className="shell standalone-card">
    <Image src="/images/logo.webp" width={86} height={70} alt="WritEasy" />
    {eventId ? <>
      <CircleCheck className="mt-5 text-[var(--green)]" size={46} aria-hidden />
      <h1>Thank you! Your order is confirmed.</h1>
      <p>We have received your payment. We will dispatch your WritEasy workbook soon and send tracking details to your WhatsApp number.</p>
      <ol><li>We pack your workbook and free mechanical pencil.</li><li>Tracking details reach you on WhatsApp.</li><li>Estimated delivery: 5 to 7 working days.</li></ol>
      <p><strong>Tip:</strong> When the book arrives, write Page 1 first, before any practice. That is your Day 1.</p>
      {whatsapp && <a className="buy-button" href={`${whatsapp}?text=${encodeURIComponent('Hi, I placed an order for the WritEasy workbook')}`}>Message us on WhatsApp</a>}
      <PurchaseEvent eventId={eventId} />
    </> : <><h1>Order status</h1><p>We couldn’t verify a payment for this visit. If you were charged, contact customer care before trying again.</p><p><Link href="/" className="text-link">Return to the workbook</Link></p></>}
    <p className="mt-4">Questions? <a className="text-link" href={`mailto:${email}`}>{email}</a> or <a className="text-link" href={`tel:+91${careNumber}`}>{careNumber}</a></p>
  </div></main>
}
