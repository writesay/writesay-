import 'server-only'
import { policyNames, type PolicyName } from './content'

function webUrl(value?: string) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url : undefined
  } catch { return undefined }
}

export function settings() {
  const phone = process.env.WHATSAPP_NUMBER?.replace(/\D/g, '')
  const whatsapp = phone && /^91\d{10}$/.test(phone) ? `https://wa.me/${phone}` : undefined
  const youtube = webUrl(process.env.YOUTUBE_URL)
  const videoId = youtube?.hostname === 'youtu.be' ? youtube.pathname.slice(1)
    : youtube && ['www.youtube.com', 'youtube.com'].includes(youtube.hostname) ? youtube.searchParams.get('v') : undefined
  const date = process.env.OFFER_END_DATE
  const dateValid = date && /^\d{4}-\d{2}-\d{2}$/.test(date) && Date.parse(`${date}T23:59:59+05:30`) > Date.now()
  let policies: Partial<Record<PolicyName, string[]>> = {}
  try {
    const copy: unknown = JSON.parse(process.env.APPROVED_POLICIES_JSON || 'null')
    if (copy && typeof copy === 'object') {
      const entries = copy as Record<string, unknown>
      policies = Object.fromEntries(policyNames.flatMap((name) => {
        const paragraphs = entries[name]
        return Array.isArray(paragraphs) && paragraphs.length && paragraphs.every((item) => typeof item === 'string' && item.trim()) ? [[name, paragraphs]] : []
      }))
    }
  } catch { /* Incomplete policy configuration stays unpublished. */ }
  return {
    whatsapp,
    videoId: videoId && /^[\w-]{11}$/.test(videoId) ? videoId : undefined,
    videoThumbnail: webUrl(process.env.YOUTUBE_THUMBNAIL_URL)?.href,
    offerEndDate: dateValid ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeZone: 'Asia/Kolkata' }).format(new Date(`${date}T12:00:00+05:30`)) : undefined,
    dailyPractice: process.env.DAILY_PRACTICE_TEXT || '',
    contents: process.env.WORKBOOK_CONTENTS || '',
    sellerName: process.env.SELLER_NAME,
    businessAddress: process.env.BUSINESS_ADDRESS,
    googleReviews: webUrl(process.env.GOOGLE_REVIEWS_URL)?.href,
    googleRating: process.env.GOOGLE_REVIEW_RATING,
    googleReviewCount: process.env.GOOGLE_REVIEW_COUNT,
    policies,
  }
}
