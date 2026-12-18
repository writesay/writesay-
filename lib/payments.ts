import 'server-only'
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { currency, policyNames, price } from './content'
import { settings } from './config'

export const amount = price * 100
export const receiptCookie = 'writeasy_receipt'
const sku = 'writeasy-cursive-workbook'
type Order = { id: string; receipt: string; amount: number; currency: string; notes?: { sku?: string } }
type Payment = { id: string; order_id: string; amount: number; currency: string; status: string; amount_refunded: number }

export function checkoutConfiguration() {
  const keyId = process.env.RAZORPAY_KEY_ID
  const keySecret = process.env.RAZORPAY_KEY_SECRET
  const sessionSecret = process.env.CHECKOUT_SESSION_SECRET
  const site = settings()
  if (process.env.CHECKOUT_ENABLED !== 'true' || !keyId || !keySecret || !sessionSecret || sessionSecret.length < 32) return undefined
  if (!site.sellerName || !site.businessAddress || !site.whatsapp || !policyNames.every((name) => site.policies[name]?.length)) return undefined
  try {
    const origin = new URL(process.env.CHECKOUT_SITE_URL || '')
    if (origin.protocol !== 'https:') return undefined
    return { keyId, keySecret, sessionSecret, origin: origin.origin }
  } catch { return undefined }
}

type Checkout = NonNullable<ReturnType<typeof checkoutConfiguration>>

async function razorpay<T>(config: Checkout, path: string, body?: object): Promise<T> {
  const authorization = Buffer.from(`${config.keyId}:${config.keySecret}`).toString('base64')
  const response = await fetch(`https://api.razorpay.com/v1/${path}`, {
    method: body ? 'POST' : 'GET',
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
    headers: { Authorization: `Basic ${authorization}`, 'Content-Type': 'application/json' },
  })
  if (!response.ok) throw new Error('Razorpay request failed')
  return response.json() as Promise<T>
}

export function signature(secret: string, value: string) {
  return createHmac('sha256', secret).update(value).digest('hex')
}

function matches(expected: string, actual: string) {
  return /^[a-f0-9]{64}$/.test(actual) && timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(actual, 'hex'))
}

export function createOrder(config: Checkout, shipping: Record<string, string>) {
  const receipt = `we_${randomBytes(14).toString('hex')}`
  return razorpay<Order>(config, 'orders', { amount, currency, receipt, partial_payment: false, notes: { sku, ...shipping } })
}

export async function verifyPayment(config: Checkout, form: FormData, token: string, signatureToken: string) {
  const orderId = form.get('razorpay_order_id')
  const paymentId = form.get('razorpay_payment_id')
  const paymentSignature = form.get('razorpay_signature')
  if (typeof orderId !== 'string' || typeof paymentId !== 'string' || typeof paymentSignature !== 'string') return undefined
  if (!/^order_[a-z0-9]+$/i.test(orderId) || !/^pay_[a-z0-9]+$/i.test(paymentId)) return undefined
  if (!matches(signature(config.sessionSecret, `checkout:${orderId}:${token}`), signatureToken) || Number(token) < Date.now() || !/^\d{13}$/.test(token)) return undefined
  if (!matches(signature(config.keySecret, `${orderId}|${paymentId}`), paymentSignature)) return undefined

  const [order, payment] = await Promise.all([
    razorpay<Order>(config, `orders/${orderId}`), razorpay<Payment>(config, `payments/${paymentId}`),
  ])
  if (order.id !== orderId || order.notes?.sku !== sku || !order.receipt.startsWith('we_') || order.amount !== amount || order.currency !== currency) return undefined
  if (payment.id !== paymentId || payment.order_id !== orderId || payment.amount !== amount || payment.currency !== currency || payment.status !== 'captured' || payment.amount_refunded !== 0) return undefined

  const eventId = signature(config.sessionSecret, `purchase:${orderId}`)
  const receipt = `${eventId}.${Date.now() + 30 * 60 * 1000}`
  return `${receipt}.${signature(config.sessionSecret, `receipt:${receipt}`)}`
}

export function verifiedEvent(receipt?: string) {
  const secret = process.env.CHECKOUT_SESSION_SECRET
  if (!secret || !receipt) return undefined
  const [id, expires, sig, extra] = receipt.split('.')
  if (extra || !id || !expires || !sig || !/^[a-f0-9]{64}$/.test(id) || !/^\d{13}$/.test(expires) || Number(expires) < Date.now()) return undefined
  return matches(signature(secret, `receipt:${id}.${expires}`), sig) ? id : undefined
}
