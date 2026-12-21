import type { Metadata } from 'next'
import { Suspense } from 'react'
import {
  ArrowDown, ArrowRight, BookOpen, CalendarDays, Check, Clock3, CreditCard, Gift, Link2, LockKeyhole,
  MessageCircle, NotebookPen, PackageCheck, Pencil, PencilLine, Search, ShieldCheck, Smile, Sparkles, Truck, ZoomIn,
} from 'lucide-react'
import { Announcement, Carousel, LandingDialogs, Policies, StickyBuy, Walkthrough, ZoomImage } from '@/components/landing-controls'
import { LandingBehavior } from '@/components/landing-behavior'
import { BuyButton } from '@/components/purchase-button'
import { ResponsiveImage } from '@/components/responsive-image'
import { WorkbookGallery } from '@/components/workbook-gallery'
import { careNumber, copyrightCertificate, copyrightRegistration, cover, currency, email, price, proof, questions, reviews, workbookIsbn } from '@/lib/content'
import { workbookPages } from '@/lib/workbook-pages'
import { settings } from '@/lib/config'
import { checkoutConfiguration } from '@/lib/payments'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const trust = [
  [BookOpen, 'Class 2 to 8'], [CalendarDays, '30-day plan'], [NotebookPen, '100 practice pages'],
  [Truck, 'Shipping included across India'], [ShieldCheck, 'Secure payment (Razorpay)'], [PackageCheck, 'Speed Post + tracking'],
] as const

const concerns = [
  [NotebookPen, "The teacher writes ‘improve handwriting’ in the diary."],
  [MessageCircle, "You say ‘beta, neat likho’ every day. It lasts one page."],
  [Search, 'Your child knows the answer, but the writing is hard to read.'],
] as const

const benefits = [
  [PencilLine, 'Neater letters', 'Guided practice for letter shape, size and spacing.'],
  [Link2, 'Smooth joins', 'Practise connecting letters so words flow.'],
  [Sparkles, 'More fluent writing', 'Structured exercises help words flow more smoothly.'],
  [CalendarDays, 'A daily habit', 'A short, regular routine instead of a one-time rush.'],
  [Smile, 'More confidence', 'Children feel more comfortable writing in cursive.'],
  [Clock3, 'Own pace', "Practise at home, at your child’s own speed."],
] as const

function Logo({ hero = false }: { hero?: boolean }) {
  const sizes = hero
    ? '(max-width: 380px) 79.2px, (max-width: 767px) 88.8px, 112.8px'
    : '105px'
  return <span className={hero ? 'brand-logo hero-logo' : 'brand-logo'}><ResponsiveImage src="/images/logo.webp" width={105} height={86} sizes={sizes} alt="WritEasy, Make Writing Easy" /></span>
}

function Book({ hero = false }: { hero?: boolean }) {
  return <div className={`book${hero ? ' hero-book' : ''}`}>
    <ResponsiveImage src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} loading={hero ? 'eager' : undefined} fetchPriority={hero ? 'high' : undefined} sizes={hero ? '(min-width: 1280px) 320px, (min-width: 812px) 25vw, (min-width: 768px) 202px, (max-width: 380px) 132px, (min-width: 466px) 205px, 44vw' : '(min-width: 768px) 235px, 42vw'} />
  </div>
}

const practiceNote = `Just ₹${Math.round(price / 30)} a day for 30 days`

function Flourish() {
  return <svg className="flourish" viewBox="0 0 172 109" fill="none" aria-hidden="true"><path d="M4 47c37-34 114-55 139-23 14 18-5 46-36 44-21-1-29-17-16-27 16-12 45 9 61 49m-22-9 23 13 10-22" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/></svg>
}

function Reveal({ id, className, children }: { id: string; className: string; children: React.ReactNode }) {
  return <Suspense fallback={null}><section id={id} className={className} data-reveal>{children}</section></Suspense>
}

export default function Home() {
  const config = settings()
  const ready = Boolean(checkoutConfiguration())
  const thumbnail = config.videoThumbnail || (config.videoId ? `https://i.ytimg.com/vi/${config.videoId}/hqdefault.jpg` : undefined)
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'WritEasy Cursive Handwriting Workbook',
    image: `https://writeasybook.com${cover.src}`,
    brand: { '@type': 'Brand', name: 'WritEasy' },
    offers: {
      '@type': 'Offer',
      url: 'https://writeasybook.com/',
      price,
      priceCurrency: currency,
      availability: ready ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' },
        shippingRate: { '@type': 'MonetaryAmount', value: 0, currency },
      },
    },
  }

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product).replace(/</g, '\\u003c') }} />
    <header>
      <Announcement />
    </header>
    <main id="main-content">
      <section id="hero" className="hero paper">
        <div className="shell hero-grid">
          <Logo hero />
          <div className="hero-copy">
            <h1>Don’t let messy handwriting hide <em>what your child knows.</em></h1>
            <p className="hero-description">A 30-day cursive workbook for school kids. Write the same paragraph on Day 1 and Day 30, then compare the two pages yourself.</p>
          </div>
          <div className="hero-visual">
            <p className="class-chip">Cursive Handwriting Workbook <span /> Class 2 to 8</p>
            <div className="hero-art">
              <div className="notebook-paper" aria-hidden="true" />
              <div className="book-display">
                <div className="book-motion">
                  <Book hero />
                  <div className="pencil-stamp-anchor">
                    <div className="pencil-stamp"><Gift size={19} strokeWidth={1.6} aria-hidden /><span>FREE<br />MECHANICAL<br />PENCIL</span></div>
                  </div>
                </div>
                <div className="hero-pencil">
                  <ResponsiveImage src="/images/flair-mark-pencil.webp" width={148} height={562} sizes="(min-width: 768px) 90px, 55px" alt="Flair MARK 0.7 mm mechanical pencil included with the workbook" loading="eager" />
                </div>
              </div>
              <Flourish />
              <svg className="hero-sparkles" viewBox="0 0 62 66" fill="none" aria-hidden="true"><path d="M24 4v23M12 15h24M47 33v25M35 46h24M7 45v14m-6-7h13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </div>
          </div>
          <div className="hero-purchase">
            <BuyButton placement="hero" ready={ready} pulse />
            <p className="per-day">{practiceNote}</p>
            <p className="payment-note"><LockKeyhole size={16} aria-hidden /> <span>Free mechanical pencil. Pay securely by UPI, card or net banking.</span></p>
          </div>
        </div>
      </section>

      <section id="trust" className="trust" aria-label="Workbook and shipping information">
        <ul className="shell trust-list">{trust.map(([Icon, text]) => <li key={text}><Icon size={23} strokeWidth={1.6} aria-hidden /><span>{text}</span></li>)}</ul>
      </section>

      <Reveal id="problem" className="section paper">
        <div className="shell split problem-grid">
          <h2>Sound familiar?</h2>
          <ul className="concerns">{concerns.map(([Icon, text]) => <li key={text}><Icon size={21} strokeWidth={1.6} aria-hidden />{text}</li>)}</ul>
          <div className="problem-copy">
            <p>Does your child’s school diary come home with the remark <em>“Improve Handwriting”</em>? Or are you already worried about your child’s handwriting? You want to help, but don’t know where to start or which workbook to trust. Ordinary practice books offer no clear learning journey.</p>
            <p><strong className="problem-brand">WritEasy changes that!</strong> A guided handwriting improvement course where you can see the progress yourself, from <strong>Page 1 to Page 99</strong>.</p>
            <p>No guesswork, no e-book, just a complete physical workbook delivered to your doorstep!</p>
            <p><strong>Stop worrying and start improving! Give your child the gift of better handwriting with WritEasy, a valuable learning investment that gives your child a skill to carry for a lifetime, all at an affordable price!</strong></p>
          </div>
          <div className="problem-bridge"><strong>Here is a simple way to check if practice is working: Page 1 and Page 99.</strong><ArrowDown size={21} aria-hidden /></div>
        </div>
      </Reveal>

      <Reveal id="proof" className="section proof-section">
        <div className="shell">
          <div className="section-intro centered"><h2>Page 1 vs Page 99: <em>see the difference yourself.</em></h2><p>Before you start, your child writes a paragraph on Page 1. After 30 days, the same paragraph on Page 99. Put them side by side.</p></div>
          <div className="proof-pair">
            <figure><figcaption>DAY 1 <span>|</span> Page 1</figcaption><ZoomImage image={proof[0]} fit="contain" preview /></figure>
            <span className="proof-arrow"><ArrowRight size={28} aria-hidden /><span>30 days<br className="desktop-break" /> of practice</span></span>
            <figure><figcaption>DAY 30 <span>|</span> Page 99</figcaption><ZoomImage image={proof[1]} fit="contain" preview /></figure>
          </div>
          <div className="section-action centered"><p>Same paragraph. Day 1 and Day 30. Real pages from the workbook. Results vary with regular practice.</p><BuyButton placement="proof" ready={ready} /></div>
        </div>
      </Reveal>

      <Reveal id="journey" className="section paper">
        <div className="shell"><div className="section-intro centered"><h2>Your 30 days, in 3 simple steps</h2></div>
          <ol className="journey-list">
            <li><span>1</span><h3>Day 1: Write Page 1</h3><p>Before any practice, your child writes the paragraph in their own handwriting.</p></li>
            <li><span>2</span><h3>Days 1 to 30: Practise step by step</h3><p>Follow the pages from basic to advanced cursive. {config.dailyPractice}</p></li>
            <li><span>3</span><h3>Day 30: Write Page 99</h3><p>Write the same paragraph again. Put both pages side by side.</p></li>
          </ol>
          <p className="journey-note">Designed as a 30-day course. Your child can go faster or slower.</p>
        </div>
      </Reveal>

      <Reveal id="inside" className="section inside-section">
        <div className="shell split inside-grid">
          <div className="section-intro"><h2>A look inside the workbook</h2><p>Colourful pages. Clear steps. Basic to advanced.</p></div>
          <WorkbookGallery images={workbookPages} />
          <div className="inside-details"><ul>{['A4 paperback', '100 practice pages (106 with covers)', 'English', 'Basic to advanced cursive'].map((fact) => <li key={fact}><Check size={16} aria-hidden />{fact}</li>)}</ul>{config.contents && <p>{config.contents}</p>}<BuyButton placement="inside" ready={ready} /></div>
        </div>
      </Reveal>

      {config.videoId && thumbnail && <Reveal id="video" className="section paper"><div className="shell split">
        <div className="section-intro"><h2>Flip through the whole book</h2><p>Watch a full walkthrough before you decide.</p><BuyButton placement="video" ready={ready} /></div>
        <Walkthrough id={config.videoId} thumbnail={thumbnail} />
      </div></Reveal>}

      <Reveal id="benefits" className="section paper">
        <div className="shell"><div className="section-intro centered"><h2>What your child can gain</h2></div>
          <ul className="benefit-list">{benefits.map(([Icon, title, copy]) => <li key={title}><Icon size={25} strokeWidth={1.6} aria-hidden /><h3>{title}</h3><p>{copy}</p></li>)}</ul>
        </div>
      </Reveal>

      <Reveal id="reviews" className="section reviews-section">
        <div className="shell split review-grid"><div className="section-intro"><h2>What parents say</h2>
          {config.googleReviews && config.googleRating && config.googleReviewCount && <p>{config.googleRating} on Google ({config.googleReviewCount} reviews)</p>}
        </div>
          <Carousel label="Parent reviews" className="review-carousel">{reviews.map((review, index) =>
            <figure key={review.src} className="review-note">
              <ZoomImage image={review} fit="contain" dialog="review-preview" label={`Enlarge WhatsApp review ${index + 1}`} sizes="(min-width: 1024px) 512px, (min-width: 768px) 52vw, 82vw" />
              <figcaption>Parent, via WhatsApp</figcaption>
            </figure>
          )}</Carousel>
          <div className="review-action">{config.googleReviews && <p><a className="text-link" href={config.googleReviews}>See all reviews on Google</a></p>}<BuyButton placement="reviews" ready={ready} /></div>
        </div>
      </Reveal>

      <Reveal id="offer" className="section paper">
        <div className="shell offer-panel">
          <h2>Start your child’s 30 days today</h2>
          <div className="offer-art"><Book /></div>
          <div className="offer-details">
            <ul>{['Workbook (100 practice pages)', 'FREE mechanical pencil', 'Shipping included across India', 'Tracking details on WhatsApp'].map((item) => <li key={item}><Check size={19} aria-hidden />{item}</li>)}</ul>
            {config.offerEndDate && <p className="offer-date">Launch offer ends {config.offerEndDate}</p>}
            <BuyButton placement="offer" ready={ready} pulse />
            <p className="per-day">{practiceNote}</p>
            <div className="payment-methods"><CreditCard size={17} aria-hidden /><span>UPI</span><span>Cards</span><span>Net banking</span></div>
            <p className="payment-note">Secure payment by Razorpay. Prepaid orders only.</p>
          </div>
        </div>
      </Reveal>

      <Reveal id="author" className="section author-section">
        <div className="shell split author-grid">
          <h2>Created by a Young Author &amp; Student Entrepreneur</h2>
          <div className="author-visual">
            <div className="author-certificate" data-stagger-art>
              <a href={copyrightCertificate.src} className="author-certificate-preview" data-author-certificate aria-controls="author-certificate-lightbox" aria-haspopup="dialog" aria-label="Enlarge founder’s copyright certificate">
                <ResponsiveImage {...copyrightCertificate} sizes="(min-width: 1100px) 245px, (min-width: 768px) 24vw, 210px" />
                <span className="author-certificate-zoom" aria-hidden><ZoomIn size={17} strokeWidth={1.8} /></span>
              </a>
            </div>
            <div className="author-art" data-author-art aria-hidden>
              <BookOpen className="author-book" size={112} strokeWidth={1.2} />
              <div className="author-writing">
                <Pencil className="author-pencil" size={65} strokeWidth={1.25} />
                <svg className="author-stroke" width={65} height={65} viewBox="0 0 65 65" fill="none">
                  <path d="M6.5 59Q9 56 11.5 57.5T16 56T20.5 53.5" pathLength={1} stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
          <div className="author-copy">
            <p>In Class 10, Fatima noticed something in her classroom. Many students knew their answers, but messy handwriting kept them from being understood.</p>
            <p>She asked: <em>why should a child&apos;s knowledge go unnoticed because of poor handwriting?</em> Clear writing helps children shine in school and in their careers ahead.</p>
            <p>She could not find a step by step workbook she liked, so she made one. That is how WritEasy began, with a <strong>Page 1 vs Page 99</strong> check so parents can see the progress themselves.</p>
            <ul>{['Copyright registered under the Copyright Act, 1957', `Certificate No. ${copyrightRegistration}`, `ISBN ${workbookIsbn}`].map((item) => <li key={item}><Check size={15} aria-hidden />{item}</li>)}</ul>
          </div>
        </div>
      </Reveal>

      <Reveal id="faq" className="section paper">
        <div className="shell faq-shell"><div className="section-intro centered"><h2>Questions parents ask</h2></div>
          {questions(config.dailyPractice, config.contents, Boolean(config.videoId)).map(([question, answer, emphasis], index) => <details key={question} name="workbook-faq" open={index === 0}><summary>{question}<span aria-hidden /></summary><div className="answer"><p>{answer}</p>{emphasis && <p><strong>{emphasis}</strong></p>}</div></details>)}
        </div>
      </Reveal>

      <section id="final-buy" className="section final-section"><div className="shell final-grid">
        <div className="final-copy"><h2>30 days from now, Page 99 could tell a different story.</h2><p>Start your child’s cursive practice today. ₹{price}, including shipping and a free mechanical pencil.</p></div>
        <div className="final-action"><BuyButton placement="final" ready={ready} /><p className="payment-note"><LockKeyhole size={14} aria-hidden /> Secure payment by Razorpay.</p></div>
        <div className="final-art" data-stagger-art>
          <div className="final-book"><Book /></div>
          <div className="final-certificate">
            <button type="button" className="final-certificate-preview" data-dialog="copyright-certificate" aria-controls="copyright-certificate" aria-haspopup="dialog" aria-label="Enlarge copyright certificate">
              <ResponsiveImage {...copyrightCertificate} sizes="(min-width: 1054px) 110px, (min-width: 768px) 11vw, 83px" />
              <span className="final-certificate-zoom" aria-hidden><ZoomIn size={14} strokeWidth={1.8} /></span>
            </button>
          </div>
        </div>
      </div></section>
    </main>

    <footer id="footer" className="site-footer"><div className="shell">
      <div className="footer-main">
        <div>
          <Logo />
          <p className="footer-tagline">Make Writing Easy</p>
        </div>
        <address><span>Customer care: <a href={`tel:+91${careNumber}`}>{careNumber}</a></span><a href={`mailto:${email}`}>{email}</a><span>writeasybook.com</span>{config.sellerName && config.businessAddress && <span>Seller: {config.sellerName}, {config.businessAddress}</span>}</address>
        <Policies copy={config.policies} />
      </div>
      <div className="footer-bottom">
        <p className="copyright">© 2026 WritEasy. All rights reserved.</p>
        <p className="footer-credit">Designed by <a href="https://www.linkedin.com/in/siri-sandela" target="_blank" rel="noopener noreferrer">Siri Sandela</a>{' & '}<a href="https://www.outliersynapse.com/" target="_blank" rel="noopener noreferrer">Outlier Synapse</a></p>
      </div>
    </div></footer>
    <StickyBuy ready={ready} />
    <LandingDialogs whatsapp={config.whatsapp} />
    <LandingBehavior />
  </>
}
