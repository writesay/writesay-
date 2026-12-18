import { NextResponse } from 'next/server'
import { currency } from '@/lib/content'
import { amount, checkoutConfiguration, createOrder, signature } from '@/lib/payments'

const fields = { name: 100, mobile: 20, address: 200, city: 100, state: 100, pincode: 6 } as const

export async function POST(request: Request) {
  const config = checkoutConfiguration()
  if (!config || request.headers.get('origin') !== config.origin) return NextResponse.json({ error: 'Checkout is unavailable.' }, { status: 403 })
  if (!request.headers.get('content-type')?.startsWith('application/json')) return NextResponse.json({ error: 'Invalid request.' }, { status: 415 })
  try {
    const body: unknown = await request.json()
    if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Check your delivery details.' }, { status: 400 })
    const entries = body as Record<string, unknown>
    const shipping: Record<string, string> = {}
    for (const [key, limit] of Object.entries(fields)) {
      const value = entries[key]
      if (typeof value !== 'string' || !value.trim() || value.length > limit) return NextResponse.json({ error: 'Check your delivery details.' }, { status: 400 })
      shipping[key] = value.trim()
    }
    const mobile = shipping.mobile.replace(/[ +()-]/g, '').replace(/^91(?=\d{10}$)/, '')
    if (!/^[6-9]\d{9}$/.test(mobile) || !/^[1-9]\d{5}$/.test(shipping.pincode)) return NextResponse.json({ error: 'Enter a valid Indian mobile number and six-digit PIN code.' }, { status: 400 })
    shipping.mobile = `+91${mobile}`
    const order = await createOrder(config, shipping)
    const token = String(Date.now() + 60 * 60 * 1000)
    const callback = new URL('/api/razorpay/return', config.origin)
    callback.searchParams.set('expires', token)
    callback.searchParams.set('signature', signature(config.sessionSecret, `checkout:${order.id}:${token}`))
    return NextResponse.json({
      key_id: config.keyId, order_id: order.id, amount: String(amount), currency, name: 'WritEasy',
      description: 'WritEasy Cursive Handwriting Workbook', 'prefill[name]': shipping.name, 'prefill[contact]': shipping.mobile,
      callback_url: callback.toString(), cancel_url: new URL('/checkout?cancelled=1', config.origin).toString(),
    }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return NextResponse.json({ error: 'Checkout could not start. Please try again.' }, { status: 502 })
  }
}
