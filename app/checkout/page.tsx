import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { paymentUrl } from '@/lib/content'

export const metadata: Metadata = { title: 'Checkout | WritEasy', robots: { index: false, follow: false } }

export default function CheckoutPage() {
  redirect(paymentUrl)
}
