import { useId } from 'react'
import { discount, originalPrice, price, savings } from '@/lib/content'

type BuyButtonProps =
  | { placement: string; ready: boolean; pulse?: boolean }
  | { busy: boolean }

export function BuyButton(props: BuyButtonProps) {
  const savingsId = useId()
  const shippingId = `${savingsId}-shipping`
  const description = `${savingsId} ${shippingId}`
  const contents = <span className="purchase-main">
    <span>Buy Now</span>{' '}
    <del className="purchase-original"><span className="sr-only">Original price </span>₹{originalPrice}</del>{' '}
    <strong className="purchase-price"><span className="sr-only">Offer price </span>₹{price}</strong>
  </span>

  const baseClass = 'buy-button purchase-button'
  let action
  if ('busy' in props) {
    action = <button type="submit" className={baseClass} disabled={props.busy} aria-busy={props.busy} aria-describedby={description}>{contents}</button>
  } else {
    const { placement, ready, pulse } = props
    const className = pulse ? `${baseClass} buy-pulse` : baseClass
    const id = placement === 'hero' ? 'hero-buy' : undefined
    action = ready
      ? <a id={id} className={className} href="/checkout" data-buy={placement} aria-describedby={description}>{contents}</a>
      : <button id={id} className={className} type="button" data-buy={placement} data-dialog="order-availability" aria-haspopup="dialog" aria-describedby={description}>{contents}</button>
  }

  return <div className="purchase-offer">
    {action}
    <span id={savingsId} className="purchase-saving">Save ₹{savings} ({discount}% off)</span>
    <span id={shippingId} className="purchase-shipping">Including shipping</span>
  </div>
}
