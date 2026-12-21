'use client'

import { useEffect, useRef } from 'react'
import { track } from '@/lib/analytics'
import { currency, price } from '@/lib/content'
import { connectWorkbookPreview } from './workbook-preview'

const orderValue = { value: price, currency }

function connectCarousel(carousel: HTMLElement, reducedMotion: MediaQueryList, signal: AbortSignal) {
  const track = carousel.querySelector<HTMLElement>('.carousel-track')!
  const slides = Array.from(track.children) as HTMLElement[]
  const previous = carousel.querySelector<HTMLButtonElement>('[data-slide="previous"]')!
  const next = carousel.querySelector<HTMLButtonElement>('[data-slide="next"]')!
  const dots = Array.from(carousel.querySelectorAll('.dot-button'))
  const autoplay = carousel.querySelector<HTMLButtonElement>('[data-carousel-autoplay]')!
  const preview = document.getElementById('review-preview') as HTMLDialogElement
  let position = 0
  let frame = 0
  let timer = 0
  let direction = 1
  let visible = false
  let hovered = false
  let touching = false
  let paused = false

  function move(index: number) {
    const slide = slides[index]
    if (slide) track.scrollTo({ left: slide.offsetLeft - slides[0].offsetLeft, behavior: reducedMotion.matches ? 'instant' : 'smooth' })
    schedule()
  }

  function canAutoplay() {
    return slides.length > 1 && visible && !hovered && !touching && !paused &&
      !reducedMotion.matches && !document.hidden && !preview.open &&
      !carousel.querySelector(':focus-visible')
  }

  function schedule() {
    window.clearTimeout(timer)
    if (!canAutoplay()) return
    // Give each review a full reading interval after scrolling or interacting.
    timer = window.setTimeout(() => {
      if (!canAutoplay()) return
      if (position === 0) direction = 1
      if (position === slides.length - 1) direction = -1
      move(position + direction)
    }, 8000)
  }

  track.addEventListener('scroll', () => {
    schedule()
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      const scrollPosition = slides[0].offsetLeft + track.scrollLeft
      const nearest = slides.reduce((best, slide, index) =>
        Math.abs(slide.offsetLeft - scrollPosition) < Math.abs(slides[best].offsetLeft - scrollPosition) ? index : best, 0)
      if (nearest === position) return
      dots[position].removeAttribute('aria-current')
      dots[nearest].setAttribute('aria-current', 'true')
      position = nearest
      previous.disabled = position === 0
      next.disabled = position === slides.length - 1
    })
  }, { passive: true, signal })

  carousel.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') {
      hovered = true
      schedule()
    }
  }, { signal })
  carousel.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'touch') {
      hovered = false
      schedule()
    }
  }, { signal })
  carousel.addEventListener('touchstart', () => {
    touching = true
    schedule()
  }, { passive: true, signal })
  function finishTouch(event: TouchEvent) {
    if (!touching || event.touches.length > 0) return
    touching = false
    schedule()
  }
  document.addEventListener('touchend', finishTouch, { passive: true, signal })
  document.addEventListener('touchcancel', finishTouch, { passive: true, signal })
  carousel.addEventListener('focusin', schedule, { signal })
  carousel.addEventListener('focusout', schedule, { signal })
  document.addEventListener('visibilitychange', schedule, { signal })

  autoplay.addEventListener('click', () => {
    paused = !paused
    autoplay.textContent = paused ? 'Resume autoplay' : 'Pause autoplay'
    schedule()
  }, { signal })
  function updateMotion() {
    autoplay.hidden = reducedMotion.matches || slides.length < 2
    schedule()
  }
  reducedMotion.addEventListener('change', updateMotion, { signal })
  updateMotion()

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  }, { threshold: 0.35 })
  visibilityObserver.observe(track)
  const previewObserver = new MutationObserver(schedule)
  previewObserver.observe(preview, { attributes: true, attributeFilter: ['open'] })
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame)
    window.clearTimeout(timer)
    visibilityObserver.disconnect()
    previewObserver.disconnect()
  }, { once: true })

  track.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    move(position + (event.key === 'ArrowRight' ? 1 : -1))
  }, { signal })

  carousel.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-slide]')
    if (!button) return
    const target = button.dataset.slide
    move(target === 'next' ? position + 1 : target === 'previous' ? position - 1 : Number(target))
  }, { signal })
}

export function LandingBehavior() {
  const measured = useRef(false)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const certificate = document.querySelector<HTMLAnchorElement>('[data-author-certificate]')!
    const certificateDialog = document.querySelector<HTMLDialogElement>('#author-certificate-lightbox')!
    const certificatePreview = connectWorkbookPreview(certificateDialog, [certificate], reducedMotion, signal, () => {})
    certificate.addEventListener('click', (event) => {
      event.preventDefault()
      certificatePreview.open(0)
    }, { signal })

    if (!measured.current) {
      measured.current = true
      track('PageView')
      track('ViewContent', orderValue)
    }

    document.addEventListener('click', (event) => {
      const target = event.target as Element
      const backdrop = target instanceof HTMLDialogElement && target.open ? target : null
      if (backdrop) {
        backdrop.close()
        return
      }
      const control = target.closest<HTMLElement>('[data-buy], [data-dialog], [data-video], .announcement-toggle')
      if (!control) return
      const { buy, dialog: dialogId, video, zoom } = control.dataset

      if (buy) track(dialogId ? 'CheckoutInterest' : 'InitiateCheckout', { ...orderValue, placement: buy })
      if (dialogId) {
        const dialog = document.getElementById(dialogId) as HTMLDialogElement
        if (zoom) {
          const thumbnail = control.querySelector('img')!
          const preview = dialog.querySelector('[data-full-image]')!
          const link = document.createElement('a')
          const image = new Image(thumbnail.width, thumbnail.height)
          image.alt = thumbnail.alt
          image.src = zoom
          dialog.setAttribute('aria-label', image.alt)
          link.href = zoom
          link.target = '_blank'
          link.rel = 'noreferrer'
          link.setAttribute('aria-label', `Open full-size image: ${image.alt}`)
          link.append(image)
          preview.replaceChildren(link)
        }
        if (!dialog.open) dialog.showModal()
        if (!reducedMotion.matches) dialog.animate({ opacity: [0.8, 1], scale: [0.985, 1] }, { duration: 180, easing: 'ease-out' })
      }

      if (video) {
        track('VideoPlay')
        const player = document.createElement('iframe')
        player.title = 'WritEasy workbook walkthrough'
        player.src = `https://www.youtube-nocookie.com/embed/${video}`
        player.allow = 'encrypted-media; picture-in-picture; fullscreen'
        player.referrerPolicy = 'strict-origin-when-cross-origin'
        player.allowFullscreen = true
        control.replaceWith(player)
      }

      if (control.matches('.announcement-toggle')) {
        const paused = control.getAttribute('aria-pressed') !== 'true'
        control.setAttribute('aria-pressed', String(paused))
        control.parentElement?.querySelector('.announcement-track')?.classList.toggle('is-paused', paused)
      }
    }, { signal })

    document.querySelectorAll<HTMLElement>('.review-carousel').forEach((carousel) => connectCarousel(carousel, reducedMotion, signal))

    const hero = document.getElementById('hero-buy')!
    const sticky = document.getElementById('mobile-purchase')!
    const buyObserver = new IntersectionObserver(([entry]) => {
      const visible = !entry.isIntersecting && entry.boundingClientRect.bottom < 40
      sticky.dataset.visible = String(visible)
      sticky.inert = !visible
    }, { rootMargin: '-36px 0px 0px 0px' })
    buyObserver.observe(hero)

    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target.hasAttribute('data-author-art')) {
          entry.target.classList.toggle('is-moving', entry.isIntersecting)
          continue
        }
        if (!entry.isIntersecting) continue
        entry.target.classList.add('has-revealed')
        revealObserver.unobserve(entry.target)
      }
    }, { threshold: 0.12 })
    if (!reducedMotion.matches) document.querySelectorAll('[data-reveal], [data-author-art], [data-stagger-art]').forEach((target) => revealObserver.observe(target))

    const imageObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const image = entry.target as HTMLImageElement
        const { imageSource, imageSrcset, imageSizes } = image.dataset
        if (imageSizes) image.sizes = imageSizes
        image.fetchPriority = 'auto'
        if (imageSrcset) image.srcset = imageSrcset
        if (imageSource) image.src = imageSource
        delete image.dataset.imageSource
        imageObserver.unobserve(image)
      }
    }, { rootMargin: '350px 0px' })
    document.querySelectorAll('[data-image-source]').forEach((image) => imageObserver.observe(image))

    return () => {
      controller.abort()
      buyObserver.disconnect()
      revealObserver.disconnect()
      imageObserver.disconnect()
    }
  }, [])

  return null
}
