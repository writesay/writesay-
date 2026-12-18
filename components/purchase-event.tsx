'use client'

import { useEffect, useRef } from 'react'
import { track } from '@/lib/analytics'
import { currency, price } from '@/lib/content'

export function PurchaseEvent({ eventId }: { eventId: string }) {
  const sent = useRef(false)
  useEffect(() => {
    const key = `writeasy:purchase:${eventId}`
    const emit = () => {
      if (sent.current) return
      sent.current = true
      try {
        if (localStorage.getItem(key)) return
        localStorage.setItem(key, '1')
      } catch { /* Storage may be disabled. The event ID remains stable for deduplication. */ }
      track('Purchase', { eventId, value: price, currency })
    }
    if (navigator.locks) void navigator.locks.request(key, emit)
    else emit()
  }, [eventId])
  return null
}
