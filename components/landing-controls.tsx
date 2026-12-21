import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, FileBadge, LockKeyhole, Play, X, ZoomIn } from 'lucide-react'
import { copyrightCertificate, copyrightRegistration, cover, discount, email, originalPrice, policyNames, price, workbookIsbn, type PolicyName, type SiteImage } from '@/lib/content'
import { BuyButton } from './purchase-button'
import { ResponsiveImage } from './responsive-image'
import previewStyles from './workbook-gallery.module.css'

function Dialog({ id, name, children, className = '' }: { id: string; name: string; children?: ReactNode; className?: string }) {
  return <dialog id={id} className={`modal ${className}`} aria-label={name}>
    <div className="modal-inner">
      <form method="dialog" className="dialog-close">
        <button type="submit" className="icon-button" aria-label="Close dialog"><X size={23} /></button>
      </form>
      {children}
    </div>
  </dialog>
}

export function LandingDialogs({ whatsapp }: { whatsapp?: string }) {
  return <>
    <Dialog id="order-availability" name="Order availability">
      <LockKeyhole className="mb-4" size={29} aria-hidden />
      <h2>Orders open shortly.</h2>
      {whatsapp ? <a className="text-link" href={whatsapp}>Message us on WhatsApp.</a> : <p>Questions? <a className="text-link" href={`mailto:${email}`}>{email}</a></p>}
    </Dialog>
    <Dialog id="workbook-preview" name="Workbook preview" className="lightbox">
      <div data-full-image />
    </Dialog>
    <Dialog id="review-preview" name="WhatsApp review preview" className="lightbox review-lightbox">
      <div data-full-image />
    </Dialog>
    <dialog id="author-certificate-lightbox" className={previewStyles.preview} aria-labelledby="author-certificate-title">
      <div className={previewStyles.previewHeader}>
        <h2 id="author-certificate-title" data-workbook-title>Copyright Certificate</h2>
        <button type="button" className="icon-button" data-workbook-close aria-label="Close certificate preview"><X size={22} aria-hidden /></button>
      </div>
      <div className={previewStyles.previewStage} data-workbook-stage>
        {/* The permanently redacted full-size image loads when the preview opens. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={previewStyles.previewImage} data-workbook-large alt="" draggable={false} />
      </div>
      <span data-workbook-count hidden />
    </dialog>
    <Dialog id="copyright-certificate" name="Copyright Certificate">
      <FileBadge className="mb-3 text-[var(--green)]" size={30} strokeWidth={1.55} aria-hidden />
      <h2>Copyright Certificate</h2>
      <p>The WritEasy Cursive Handwriting Workbook is registered under the Copyright Act, 1957.</p>
      <dl className="certificate-details">
        <dt>Certificate No.</dt><dd>{copyrightRegistration}</dd>
        <dt>ISBN</dt><dd>{workbookIsbn}</dd>
      </dl>
      <a className="certificate-scan" href={copyrightCertificate.src} target="_blank" rel="noopener noreferrer" aria-label="View the full-size redacted certificate in a new tab">
        <span className="text-link">View full-size certificate</span>
        <ResponsiveImage {...copyrightCertificate} sizes="(min-width: 636px) 560px, calc(100vw - 76px)" />
      </a>
    </Dialog>
  </>
}

export function StickyBuy({ ready }: { ready: boolean }) {
  return <aside id="mobile-purchase" aria-label="Quick purchase" className="sticky-buy" data-visible="false" inert>
    <ResponsiveImage src={cover.thumbnail} width={31} height={43} sizes="31px" fetchPriority="low" alt="" />
    <BuyButton placement="sticky" ready={ready} />
  </aside>
}

export function Announcement() {
  const message = `LAUNCH OFFER ₹${price} (MRP ₹${originalPrice}) • SAVE ${discount}% • FREE MECHANICAL PENCIL • SHIPPING INCLUDED`
  return <div className="announcement">
    <span className="sr-only">{message}</span>
    <span className="announcement-track" aria-hidden="true">
      {Array.from({ length: 4 }, (_, index) => <span key={index}>{message}<b> • </b></span>)}
    </span>
    <span className="announcement-static" aria-hidden="true">{message}</span>
    <button className="announcement-toggle" type="button" aria-pressed="false" aria-label="Pause offer scrolling" />
  </div>
}

export function ZoomImage({ image, preview = false, fit = 'cover', sizes = '(min-width: 1024px) 405px, (min-width: 768px) 40vw, calc(90vw - 24px)', dialog = 'workbook-preview', label }: { image: SiteImage; preview?: boolean; fit?: 'cover' | 'contain'; sizes?: string; dialog?: 'workbook-preview' | 'review-preview'; label?: string }) {
  return <button type="button" className={`zoom-tile zoom-${fit}`} aria-label={label ?? `Zoom ${image.alt}`} data-zoom={image.zoom || image.src} data-dialog={dialog} aria-haspopup="dialog">
    <ResponsiveImage src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} preview={preview} />
    <span className="zoom-icon" aria-hidden><ZoomIn size={19} /></span>
  </button>
}

export function Carousel({ label, children, className = '' }: { label: string; children: ReactNode[]; className?: string }) {
  return <div className={`carousel ${className}`} aria-label={label} aria-roledescription="carousel" role="region">
    <div className="carousel-track" tabIndex={0}>
      {children.map((child, index) => <div className="carousel-slide" key={index}>{child}</div>)}
    </div>
    <div className="carousel-controls">
      <button className="icon-button" type="button" aria-label={`Previous ${label.toLowerCase()}`} data-slide="previous" disabled><ArrowLeft size={18} /></button>
      <div className="carousel-dots">{children.map((_, index) => <button type="button" key={index} className="dot-button" aria-label={`Show item ${index + 1} of ${children.length}`} aria-current={index === 0 ? 'true' : undefined} data-slide={index}><span /></button>)}</div>
      <button className="icon-button" type="button" aria-label={`Next ${label.toLowerCase()}`} data-slide="next" disabled={children.length < 2}><ArrowRight size={18} /></button>
    </div>
    <button type="button" className="carousel-autoplay text-link" data-carousel-autoplay hidden>Pause autoplay</button>
  </div>
}

export function Walkthrough({ id, thumbnail }: { id: string; thumbnail: string }) {
  return <div className="video-frame">
    <button type="button" aria-label="Load the workbook walkthrough" data-video={id}>
      <ResponsiveImage src={thumbnail} alt="" fill unoptimized />
      <span className="play-icon"><Play size={25} fill="currentColor" /></span>
    </button>
  </div>
}

export function Policies({ copy }: { copy: Partial<Record<PolicyName, string[]>> }) {
  return <>
    <div className="policy-links">{policyNames.map((name, index) => <button type="button" key={name} data-dialog={`policy-${index}`} aria-haspopup="dialog">{name}</button>)}</div>
    {policyNames.map((name, index) => <Dialog id={`policy-${index}`} name={name} key={name}>
      <h2>{name}</h2>
      {copy[name]?.map((paragraph) => <p key={paragraph}>{paragraph}</p>) || <p>Final policy details will be available before orders open. For questions, email <a className="text-link" href={`mailto:${email}`}>{email}</a>.</p>}
    </Dialog>)}
  </>
}
