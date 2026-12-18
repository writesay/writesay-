import type { CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, X, ZoomIn } from 'lucide-react'
import type { SiteImage } from '@/lib/content'
import { ResponsiveImage } from './responsive-image'
import { WorkbookGalleryBehavior } from './workbook-gallery-behavior'
import styles from './workbook-gallery.module.css'

const imageSizes = '(min-width: 1200px) 335px, (min-width: 768px) 30vw, 90vw'

function WorkbookSheet({ image, index, copy = false }: { image: SiteImage; index: number; copy?: boolean }) {
  const sheet = <>
    <ResponsiveImage src={image.src} width={image.width} height={image.height} sizes={imageSizes} alt={copy ? '' : image.alt} draggable={false} />
    <span className={styles.magnifier} aria-hidden><ZoomIn size={19} /></span>
  </>
  return copy
    ? <div className={styles.sheet} data-workbook-index={index}>{sheet}</div>
    : <a className={styles.sheet} href={image.zoom || image.src} data-workbook-index={index} aria-label={`Open ${image.alt}`} aria-haspopup="dialog" draggable={false}>{sheet}</a>
}

export function WorkbookGallery({ images }: { images: readonly SiteImage[] }) {
  return <div id="workbook-gallery" className={styles.gallery} data-workbook-gallery role="region" aria-label="Workbook sample pages" aria-roledescription="carousel">
    <div className={styles.viewport} data-workbook-viewport tabIndex={0} aria-label="Browse workbook sample pages">
      <div className={styles.track} data-workbook-track style={{ '--workbook-pages': images.length } as CSSProperties}>
        <div className={styles.strip} data-workbook-originals>
          {images.map((image, index) => <WorkbookSheet key={image.src} image={image} index={index} />)}
        </div>
        <div className={`${styles.strip} ${styles.copy}`} aria-hidden="true">
          {images.map((image, index) => <WorkbookSheet key={image.src} image={image} index={index} copy />)}
        </div>
      </div>
    </div>
    <div className={styles.controls}>
      <button type="button" className={`${styles.motionControl} text-link`} data-workbook-motion aria-pressed="false">Pause automatic scrolling</button>
      <button type="button" className="icon-button" aria-label="Previous workbook page" data-workbook-step="-1"><ArrowLeft size={18} aria-hidden /></button>
      <button type="button" className="icon-button" aria-label="Next workbook page" data-workbook-step="1"><ArrowRight size={18} aria-hidden /></button>
    </div>

    <dialog className={styles.preview} data-workbook-preview aria-labelledby="workbook-preview-title">
      <div className={styles.previewHeader}>
        <h2 id="workbook-preview-title" data-workbook-title>Workbook page preview</h2>
        <button type="button" className="icon-button" data-workbook-close aria-label="Close workbook preview"><X size={22} aria-hidden /></button>
      </div>
      <div className={styles.previewStage} data-workbook-stage>
        {/* The original-resolution image loads when its preview opens. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.previewImage} data-workbook-large alt="" draggable={false} />
      </div>
      <div className={styles.previewControls}>
        <button type="button" className="icon-button" aria-label="Previous preview page" data-preview-step="-1"><ArrowLeft size={18} aria-hidden /></button>
        <span data-workbook-count aria-live="polite" aria-atomic="true" />
        <button type="button" className="icon-button" aria-label="Next preview page" data-preview-step="1"><ArrowRight size={18} aria-hidden /></button>
      </div>
    </dialog>
    <WorkbookGalleryBehavior />
  </div>
}
