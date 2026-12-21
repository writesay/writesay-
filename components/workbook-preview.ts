type Point = { x: number; y: number }

export function connectWorkbookPreview(
  dialog: HTMLDialogElement,
  pages: HTMLAnchorElement[],
  reducedMotion: MediaQueryList,
  signal: AbortSignal,
  onVisibility: (open: boolean) => void,
) {
  const stage = dialog.querySelector<HTMLElement>('[data-workbook-stage]')!
  const image = dialog.querySelector<HTMLImageElement>('[data-workbook-large]')!
  const title = dialog.querySelector<HTMLElement>('[data-workbook-title]')!
  const count = dialog.querySelector<HTMLElement>('[data-workbook-count]')!
  const fingers = new Map<number, Point>()
  let page = 0
  let scale = 1
  let offset: Point = { x: 0, y: 0 }
  let closeTimer = 0

  const clamp = (value: number, limit: number) => Math.min(limit, Math.max(-limit, value))
  function draw() {
    offset.x = clamp(offset.x, Math.max(0, (image.offsetWidth * scale - stage.clientWidth) / 2))
    offset.y = clamp(offset.y, Math.max(0, (image.offsetHeight * scale - stage.clientHeight) / 2))
    image.style.transform = `translate3d(${offset.x}px,${offset.y}px,0) scale(${scale})`
  }

  function reset() {
    fingers.clear()
    scale = 1
    offset = { x: 0, y: 0 }
    image.style.removeProperty('transform')
  }

  function show(index: number) {
    page = (index + pages.length) % pages.length
    const source = pages[page]
    reset()
    image.alt = source.querySelector('img')!.alt
    image.src = source.href
    title.textContent = image.alt
    count.textContent = `${page + 1} of ${pages.length}`
  }

  function open(index: number) {
    if (dialog.open) return
    show(index)
    dialog.showModal()
    onVisibility(true)
  }

  function close() {
    if (!dialog.open || closeTimer) return
    if (reducedMotion.matches) {
      dialog.close()
      return
    }
    dialog.toggleAttribute('data-workbook-closing', true)
    closeTimer = window.setTimeout(() => dialog.close(), 200)
  }

  function center(): Point {
    const bounds = stage.getBoundingClientRect()
    return { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 }
  }

  function zoom(factor: number, before: Point, after: Point) {
    const midpoint = center()
    const next = Math.max(1, Math.min(4, scale * factor))
    const ratio = next / scale
    offset.x = after.x - midpoint.x - (before.x - midpoint.x - offset.x) * ratio
    offset.y = after.y - midpoint.y - (before.y - midpoint.y - offset.y) * ratio
    scale = next
    draw()
  }

  function pinch() {
    const [first, second] = fingers.values()
    return {
      midpoint: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
      distance: Math.hypot(first.x - second.x, first.y - second.y),
    }
  }

  dialog.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return
    if (event.target === dialog || event.target.closest('[data-workbook-close]')) {
      event.stopPropagation()
      close()
      return
    }
    const arrow = event.target.closest<HTMLElement>('[data-preview-step]')
    if (arrow && !closeTimer) show(page + Number(arrow.dataset.previewStep))
  }, { signal })

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault()
    close()
  }, { signal })
  dialog.addEventListener('close', () => {
    clearTimeout(closeTimer)
    closeTimer = 0
    dialog.removeAttribute('data-workbook-closing')
    reset()
    onVisibility(false)
  }, { signal })

  dialog.addEventListener('keydown', (event) => {
    if (closeTimer) return
    if (pages.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault()
      show(page + (event.key === 'ArrowRight' ? 1 : -1))
    } else if (['+', '=', '-'].includes(event.key)) {
      event.preventDefault()
      const midpoint = center()
      zoom(event.key === '-' ? 1 / 1.3 : 1.3, midpoint, midpoint)
    }
  }, { signal })

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || (event.pointerType === 'mouse' && scale === 1) || fingers.size === 2) return
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    stage.setPointerCapture(event.pointerId)
  }, { signal })
  stage.addEventListener('pointermove', (event) => {
    const previous = fingers.get(event.pointerId)
    if (!previous) return
    const before = fingers.size === 2 ? pinch() : undefined
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (before && before.distance > 0) {
      const after = pinch()
      zoom(after.distance / before.distance, before.midpoint, after.midpoint)
    } else if (scale > 1) {
      offset.x += event.clientX - previous.x
      offset.y += event.clientY - previous.y
      draw()
    }
  }, { signal })
  for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    stage.addEventListener(eventName, (event) => fingers.delete((event as PointerEvent).pointerId), { signal })
  }

  const resize = new ResizeObserver(() => { if (scale > 1) draw() })
  resize.observe(stage)
  resize.observe(image)
  signal.addEventListener('abort', () => {
    clearTimeout(closeTimer)
    resize.disconnect()
    if (dialog.open) dialog.close()
  }, { once: true })

  return { open }
}
