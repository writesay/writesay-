import { cover, proof, type SiteImage } from './content'

export const workbookPages = [
  cover,
  proof[0],
  { src: '/images/workbook-page-004.webp', width: 954, height: 1434, alt: 'Page 4: Trace dotted handwriting patterns from left to right' },
  { src: '/images/workbook-page-085.webp', width: 1080, height: 1504, alt: 'Page 85: All About Me fill-in-the-blanks exercise' },
  { src: '/images/workbook-page-087.webp', width: 1080, height: 1586, alt: 'Page 87: Friends Circle handwriting activity' },
  { src: '/images/workbook-page-089.webp', width: 1080, height: 1555, alt: 'Page 89: Things I Can Do illustrated writing exercise' },
  { src: '/images/workbook-page-092.webp', width: 1028, height: 1511, alt: 'Page 92: My Toy Box writing prompt' },
  proof[1],
] satisfies SiteImage[]
