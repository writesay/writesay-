import { cover, proof, type SiteImage } from './content'

export const workbookPages = [
  cover,
  { src: '/images/workbook-index.webp', width: 941, height: 1672, alt: 'Workbook index showing the complete handwriting practice journey' },
  proof[0],
  { src: '/images/workbook-page-004.webp', width: 954, height: 1434, alt: 'Page 4: Trace dotted handwriting patterns from left to right' },
  { src: '/images/workbook-page-005.webp', width: 941, height: 1672, alt: 'Page 5: Trace varied dotted lines from left to right' },
  { src: '/images/workbook-writing-positions.webp', width: 941, height: 1672, alt: 'Cursive writing positions and pencil grip for right-handed writers' },
  { src: '/images/workbook-page-029.webp', width: 941, height: 1672, alt: 'Page 29: Keys to legibility, practising consistent cursive slant' },
  { src: '/images/workbook-page-045.webp', width: 941, height: 1671, alt: 'Page 45: Practise the letter a, joinings and words' },
  { src: '/images/workbook-page-085.webp', width: 941, height: 1672, alt: 'Page 85: All About Me fill-in-the-blanks exercise' },
  { src: '/images/workbook-page-087.webp', width: 1080, height: 1586, alt: 'Page 87: Friends Circle handwriting activity' },
  { src: '/images/workbook-page-089.webp', width: 1080, height: 1555, alt: 'Page 89: Things I Can Do illustrated writing exercise' },
  { src: '/images/workbook-page-092.webp', width: 1028, height: 1511, alt: 'Page 92: My Toy Box writing prompt' },
  { src: '/images/workbook-page-097.webp', width: 941, height: 1671, alt: 'Page 97: Picture Sentence Builder writing practice' },
  proof[1],
  { src: '/images/workbook-completion-certificate.webp', width: 541, height: 405, alt: 'Workbook Certificate of Completion' },
] satisfies SiteImage[]
