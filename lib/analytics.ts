type EventName = 'PageView' | 'ViewContent' | 'VideoPlay' | 'CheckoutInterest' | 'InitiateCheckout' | 'Purchase'

export function track(event: EventName, data: Record<string, string | number> = {}) {
  window.dispatchEvent(new CustomEvent('writeasy:analytics', { detail: { event, ...data } }))
}
