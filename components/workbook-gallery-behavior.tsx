'use client'

import { useEffect } from 'react'
import { connectWorkbookPreview } from './workbook-preview'

export function WorkbookGalleryBehavior() {
  useEffect(() => {
    const gallery = document.getElementById('workbook-gallery')!
    const viewport = gallery.querySelector<HTMLElement>('[data-workbook-viewport]')!
    const track = gallery.querySelector<HTMLElement>('[data-workbook-track]')!
    const originals = gallery.querySelector<HTMLElement>('[data-workbook-originals]')!
    const motionControl = gallery.querySelector<HTMLButtonElement>('[data-workbook-motion]')!
    const dialog = gallery.querySelector<HTMLDialogElement>('[data-workbook-preview]')!
    const pages = Array.from(originals.querySelectorAll<HTMLAnchorElement>('[data-workbook-index]'))
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const controller = new AbortController()
    const { signal } = controller

    gallery.toggleAttribute('data-workbook-paused', true)
    gallery.toggleAttribute('data-workbook-enhanced', true)
    const animation = track.getAnimations()[0]
    const duration = Number(animation?.effect?.getTiming().duration)
    if (!animation || !duration) {
      gallery.removeAttribute('data-workbook-enhanced')
      return
    }

    const step = duration / pages.length
    let inView = false
    let hovered = false
    let keyboardFocus = false
    let stopped = false
    let previewOpen = false
    let seekFrame = 0
    let suppressClick = false
    let gesture: { id: number; x: number; y: number; time: number; dragging: boolean } | undefined

    function updatePause() {
      gallery.toggleAttribute('data-workbook-paused', !inView || hovered || keyboardFocus || stopped || previewOpen || Boolean(gesture || seekFrame) || reducedMotion.matches)
    }

    // Keep manual seeks on the same repeating timeline as the CSS motion.
    const phase = (time: number) => ((time % duration) + duration) % duration
    const time = () => phase(Number(animation.currentTime ?? 0))
    const seek = (target: number) => { animation.currentTime = phase(target) }

    function cancelSeek() {
      cancelAnimationFrame(seekFrame)
      seekFrame = 0
    }

    function move(direction: number) {
      cancelSeek()
      const start = time()
      const page = start / step
      const target = (direction > 0 ? Math.floor(page + .001) + 1 : Math.ceil(page - .001) - 1) * step
      if (reducedMotion.matches) {
        seek(target)
        updatePause()
        return
      }
      const started = performance.now()
      function slide(now: number) {
        const progress = Math.min((now - started) / 260, 1)
        const eased = progress * progress * (3 - 2 * progress)
        seek(start + (target - start) * eased)
        seekFrame = progress < 1 ? requestAnimationFrame(slide) : 0
        if (!seekFrame) updatePause()
      }
      seekFrame = requestAnimationFrame(slide)
      updatePause()
    }

    const preview = connectWorkbookPreview(dialog, pages, reducedMotion, signal, (open) => {
      previewOpen = open
      updatePause()
    })

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      updatePause()
    })
    observer.observe(viewport)
    reducedMotion.addEventListener('change', () => {
      cancelSeek()
      updatePause()
    }, { signal })

    viewport.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return
      hovered = true
      updatePause()
    }, { signal })
    viewport.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return
      hovered = false
      updatePause()
    }, { signal })

    gallery.addEventListener('focusin', (event) => {
      const element = event.target
      keyboardFocus = element instanceof HTMLElement && element.matches(':focus-visible')
      updatePause()
      if (!keyboardFocus || !(element instanceof HTMLAnchorElement) || element.dataset.workbookIndex === undefined) return
      const item = element.getBoundingClientRect()
      const frame = viewport.getBoundingClientRect()
      if (item.left < frame.left - 1 || item.right > frame.right + 1) {
        cancelSeek()
        seek(Number(element.dataset.workbookIndex) * step)
        updatePause()
      }
    }, { signal })
    gallery.addEventListener('focusout', () => {
      queueMicrotask(() => {
        if (signal.aborted) return
        keyboardFocus = gallery.contains(document.activeElement) && Boolean(document.activeElement?.matches(':focus-visible'))
        updatePause()
      })
    }, { signal })

    viewport.addEventListener('pointerdown', (event) => {
      if (!event.isPrimary || event.button !== 0) return
      cancelSeek()
      suppressClick = false
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, time: time(), dragging: false }
      if (event.pointerType === 'touch') gallery.toggleAttribute('data-workbook-options', true)
      updatePause()
    }, { signal })
    viewport.addEventListener('pointermove', (event) => {
      if (gesture?.id !== event.pointerId) return
      const dx = event.clientX - gesture.x
      const dy = event.clientY - gesture.y
      if (!gesture.dragging) {
        if (Math.abs(dx) < 7 || Math.abs(dx) <= Math.abs(dy)) return
        gesture.dragging = true
        viewport.setPointerCapture(event.pointerId)
        gallery.toggleAttribute('data-workbook-dragging', true)
      }
      seek(gesture.time - dx / originals.getBoundingClientRect().width * duration)
    }, { signal })

    function endGesture(event: PointerEvent) {
      if (gesture?.id !== event.pointerId) return
      suppressClick = gesture.dragging
      gesture = undefined
      gallery.removeAttribute('data-workbook-dragging')
      updatePause()
    }

    document.addEventListener('pointerup', endGesture, { signal })
    document.addEventListener('pointercancel', endGesture, { signal })

    viewport.addEventListener('click', (event) => {
      if (suppressClick && event.detail !== 0) {
        suppressClick = false
        event.preventDefault()
        return
      }
      if (!(event.target instanceof Element) || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const tile = event.target.closest<HTMLElement>('[data-workbook-index]')
      if (!tile) return
      event.preventDefault()
      cancelSeek()
      preview.open(Number(tile.dataset.workbookIndex))
    }, { signal })

    viewport.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const direction = event.key === 'ArrowRight' ? 1 : -1
      const active = event.target instanceof HTMLElement ? event.target.dataset.workbookIndex : undefined
      if (active !== undefined) {
        const index = (Number(active) + direction + pages.length) % pages.length
        pages[index].focus({ preventScroll: true })
        return
      }
      move(direction)
    }, { signal })

    gallery.querySelectorAll<HTMLButtonElement>('[data-workbook-step]').forEach((button) => {
      button.addEventListener('click', () => move(Number(button.dataset.workbookStep)), { signal })
    })
    motionControl.addEventListener('click', () => {
      stopped = !stopped
      motionControl.setAttribute('aria-pressed', String(stopped))
      gallery.toggleAttribute('data-workbook-stopped', stopped)
      updatePause()
    }, { signal })

    return () => {
      cancelSeek()
      observer.disconnect()
      controller.abort()
      gallery.removeAttribute('data-workbook-enhanced')
    }
  }, [])

  return null
}
