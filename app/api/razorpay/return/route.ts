import { NextResponse } from 'next/server'
import { checkoutConfiguration, receiptCookie, verifyPayment } from '@/lib/payments'

export async function POST(request: Request) {
  const config = checkoutConfiguration()
  const url = new URL(request.url)
  const destination = new URL('/thank-you?status=unverified', config?.origin || url.origin)
  if (!config) return NextResponse.redirect(destination, 303)
  try {
    const receipt = await verifyPayment(config, await request.formData(), url.searchParams.get('expires') || '', url.searchParams.get('signature') || '')
    if (!receipt) return NextResponse.redirect(destination, 303)
    const response = NextResponse.redirect(new URL('/thank-you', config.origin), 303)
    response.cookies.set(receiptCookie, receipt, { httpOnly: true, secure: true, path: '/thank-you', sameSite: 'lax', maxAge: 1800 })
    return response
  } catch {
    return NextResponse.redirect(destination, 303)
  }
}
