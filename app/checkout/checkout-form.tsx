'use client'

import { useState, type FormEvent } from 'react'
import { BuyButton } from '@/components/purchase-button'

export function CheckoutForm() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    const shipping = Object.fromEntries(new FormData(event.currentTarget))
    try {
      const response = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(shipping) })
      const data = await response.json()
      if (!response.ok) { setError(data.error); setBusy(false); return }

      const form = document.createElement('form')
      form.action = 'https://api.razorpay.com/v1/checkout/embedded'
      form.method = 'POST'
      for (const [name, value] of Object.entries(data)) {
        const input = document.createElement('input')
        input.type = 'hidden'
        input.name = name
        input.value = String(value)
        form.append(input)
      }
      document.body.append(form)
      form.submit()
    } catch { setError('Checkout could not start. Please try again.'); setBusy(false) }
  }
  return <form className="checkout-form" onSubmit={submit}>
    <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
    <label>Mobile number<input name="mobile" autoComplete="tel" type="tel" maxLength={20} required /></label>
    <label>Delivery address<input name="address" autoComplete="street-address" maxLength={200} required /></label>
    <label>City<input name="city" autoComplete="address-level2" maxLength={100} required /></label>
    <label>State<input name="state" autoComplete="address-level1" maxLength={100} required /></label>
    <label>PIN code<input name="pincode" autoComplete="postal-code" inputMode="numeric" pattern="[1-9][0-9]{5}" maxLength={6} required /></label>
    {error && <p role="alert">{error}</p>}
    <BuyButton busy={busy} />
  </form>
}
