export const price = 299
export const paymentUrl = 'https://rzp.io/rzp/4IDsUns'
export const originalPrice = 485
export const savings = originalPrice - price
export const discount = Math.round((savings / originalPrice) * 100)
export const currency = 'INR'
export const copyrightRegistration = 'LD-20260186464'
export const workbookIsbn = '978-81-999237-5-1'
export const email = 'writeasybook@gmail.com'
export const careNumber = '7517590555'

export type SiteImage = {
  src: string
  width: number
  height: number
  alt: string
  zoom?: string
  thumbnail?: string
}

export const copyrightCertificate = {
  src: '/images/copyright-certificate-redacted.webp',
  width: 850,
  height: 1390,
  alt: 'Copyright Office of India certificate for WritEasy Cursive Handwriting Workbook, with private fields redacted',
} satisfies SiteImage

export const cover = {
  src: '/images/cover.webp', thumbnail: '/images/cover-small.webp', width: 750, height: 1020,
  alt: 'WritEasy Cursive Handwriting Workbook front cover',
} satisfies SiteImage

export const proof = [
  { src: '/images/page-1.webp', zoom: '/images/page-1-zoom.webp', width: 700, height: 923, alt: 'Page 1, Day 1 handwriting sample' },
  { src: '/images/page-99.webp', zoom: '/images/page-99-zoom.webp', width: 700, height: 928, alt: 'Page 99, Day 30 cursive handwriting sample' },
] satisfies SiteImage[]

export const reviews = [
  {
    src: '/images/parent-review-3-redacted.webp', width: 574, height: 476,
    alt: "Hi! Yes, honestly, I have noticed a really good improvement in my child's handwriting. Earlier, the letters were not properly formed, but now the writing looks much neater and cleaner. My child also enjoys practicing with the workbook. 😊 Really happy with the progress. Thank you! 🙏 ❤️",
  },
  {
    src: '/images/parent-review-4-redacted.webp', width: 575, height: 627,
    alt: 'The best thing I noticed is the confidence in my child. Earlier, handwriting practice felt like a difficult task, but now my child enjoys it. The handwriting has improved significantly, and there is more consistency in writing. Very happy with this workbook! 😊 👍 ❤️',
  },
  {
    src: '/images/parent-review-5-redacted.webp', width: 915, height: 558,
    alt: "A wonderful learning resource for kids. I have seen a positive change in my child's handwriting, letter formation, and writing habits. What I appreciate most is that children can practice at their own pace. Thank you for making handwriting improvement so simple and interesting.",
  },
  {
    src: '/images/parent-review-6-redacted.webp', width: 915, height: 540,
    alt: "I am genuinely satisfied with this workbook. My child's handwriting has become much neater, and the difference between the earlier and current writing is amazing. The step-by-step practice makes learning easier and enjoyable. It's a great initiative for children. 👌🏻",
  },
  {
    src: '/images/parent-review-7-redacted.webp', width: 900, height: 533,
    alt: 'I really liked the way this workbook is designed. The exercises are simple and easy for children to follow. My child can now write more confidently and neatly. The improvement is clearly visible, and I would definitely recommend this workbook to other parents. Great work 👏🏼👏🏼👏🏼',
  },
  {
    src: '/images/parent-review-1-redacted.webp', width: 512, height: 220,
    alt: 'Yes book is absolutely fantastic. Kids just love it. They are practicing it also. And yes there is significant improvement in their Handwriting skills. Thank you very much.',
  },
  {
    src: '/images/parent-review-2-redacted.webp', width: 512, height: 220,
    alt: "it's good experience mam.due to this book every student will become prompt theirs good handwriting.",
  },
] satisfies SiteImage[]

export const policyNames = ['Shipping Policy', 'Refund & Replacement', 'Privacy Policy', 'Terms of Use'] as const
export type PolicyName = (typeof policyNames)[number]

export function questions(dailyPractice: string, contents: string, hasVideo: boolean) {
  return [
    ['Cursive handwriting is not compulsory in school, so why should my child learn it?', 'Cursive handwriting is more than just a school requirement. It is a beautiful, flowing style of writing in which letters are connected naturally. Learning this style gives children an opportunity to develop neat, consistent and graceful handwriting while practising better letter formation and writing fluency.', 'Because good handwriting is not just about what your child writes, but also how beautifully they present it!'],
    ['Who is WritEasy for?', 'WritEasy is made for school students from Class 2 to Class 8, and works best from Class 2 to Class 5. Anyone who feels their handwriting needs improving can also practise with it. There is no age bar.'],
    ['How long does it take?', 'WritEasy is designed as a 30-day course. Your child can go faster or slower depending on their level and practice routine. There is no need to rush.'],
    ['How much daily practice is needed?', ['Short, regular sessions work best.', dailyPractice, 'Consistency matters more than speed.'].filter(Boolean).join(' ')],
    ['What is Page 1 vs Page 99?', 'Before starting, your child writes a paragraph on Page 1 in their own handwriting. After 30 days, they write the same paragraph in cursive on Page 99. Put the two pages side by side and see the difference yourself.'],
    ['What is inside, and can I see sample pages?', ['A step by step journey from basic to advanced cursive, 100 practice pages (106 with covers), A4 paperback, in English.', hasVideo ? 'See the sample pages and the full walkthrough video above.' : 'See the sample pages above.', contents].filter(Boolean).join(' ')],
    ['What is the price?', `Printed MRP is ₹${originalPrice}. The offer price is ₹${price}, including shipping across India and a free mechanical pencil. Save ₹${savings} (${discount}% off).`],
    ['How do I order and pay?', 'Tap Buy Now, enter your name, mobile number and delivery address, and pay securely on Razorpay by UPI, card or net banking. We process your order after payment is confirmed.'],
    ['Is Cash on Delivery available?', 'No. We accept prepaid orders only, to keep delivery fast and the price low. Payment is secure on Razorpay.'],
    ['How is it delivered, and will I get tracking?', 'We ship across India by India Post Speed Post. Estimated delivery is 5 to 7 working days, depending on your location. We send tracking details to your WhatsApp number once your order is dispatched.'],
    ['What if the book arrives damaged or wrong?', `Contact us within 48 hours of delivery at ${email} with your order details and photos. We will help you as per our Refund & Replacement Policy.`],
    ['Can schools order in bulk?', `Yes. Schools, teachers and bulk buyers can write to ${email} or call customer care on ${careNumber} for special pricing.`],
    ['Is WritEasy copyright protected?', `Yes. It is registered under the Copyright Act, 1957. Author and owner: Fatima Shaikh. Certificate No. ${copyrightRegistration}. ISBN ${workbookIsbn}.`],
  ] as const
}
