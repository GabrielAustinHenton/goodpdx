import type { Metadata } from 'next'
import { EMAIL } from './content'
import { SERVICES } from './services'

export const SITE = 'https://www.goodpdx.com'
const BUSINESS_ID = `${SITE}/claude#business`

export const AREAS = ['Portland', 'Vancouver', 'Beaverton', 'Hillsboro', 'Tigard', 'Lake Oswego', 'West Linn', 'Oregon City', 'Milwaukie', 'Gresham']

// Every area is in Oregon except these.
const AREA_STATE: Record<string, string> = { Vancouver: 'Washington' }

// In-person meetings are in Oregon only. Everywhere else, including Vancouver, WA, is online.
// Oregon areas after Portland, as shown in page text, e.g. "Beaverton, Hillsboro ... and Gresham".
const others = AREAS.slice(1).filter((name) => !AREA_STATE[name])
export const IN_PERSON_TEXT = `${others.slice(0, -1).join(', ')} and ${others.at(-1)}`

// Title, description, canonical link and share card for one page. Next.js replaces
// openGraph whole instead of merging it, so every page needs the full set.
// Facebook keeps its copy of a share picture by file name, so give a changed picture a new name.
// Leave old pictures (share.png) in public/claude, or posts that already use them can lose their preview.
const SHARE_IMAGE = `${SITE}/claude/shop-closed.png`

export function pageMeta({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  const url = `${SITE}${path}`
  const fullTitle = `${title} | Good PDX`
  const image = {
    url: SHARE_IMAGE,
    width: 1200,
    height: 630,
    alt: 'The shop closed at 6. The paperwork didn’t. Good PDX sets up invoices, reminders and reports to run on their own.',
  }
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: 'Good PDX', locale: 'en_US', url, title: fullTitle, description, images: [image] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
  }
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }}
    />
  )
}

// No street address: meetings are online or, in Oregon, at the client's business. Do not add ratings or
// reviews here unless they are real and shown on the page.
export const businessData = {
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: 'Good PDX',
  description: 'AI help and business automation for Portland-area businesses with 1 to 300 employees, using Claude, Microsoft 365, Power Automate and Azure.',
  url: `${SITE}/claude`,
  image: SHARE_IMAGE,
  telephone: '+1-541-914-0639',
  email: EMAIL,
  priceRange: 'Setup from $750, monthly from $150',
  address: { '@type': 'PostalAddress', addressLocality: 'Portland', addressRegion: 'OR', addressCountry: 'US' },
  areaServed: AREAS.map((name) => ({ '@type': 'City', name: `${name}, ${AREA_STATE[name] ?? 'Oregon'}` })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, url: `${SITE}/claude/${s.slug}` },
    })),
  },
}

export function serviceData(service: { slug: string; name: string; description: string }) {
  const url = `${SITE}/claude/${service.slug}`
  return {
    '@graph': [
      {
        '@type': 'Service',
        name: service.name,
        description: service.description,
        url,
        provider: { '@type': 'ProfessionalService', '@id': BUSINESS_ID, name: 'Good PDX', url: `${SITE}/claude` },
        areaServed: businessData.areaServed,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Automation for local businesses', item: `${SITE}/claude` },
          { '@type': 'ListItem', position: 2, name: service.name, item: url },
        ],
      },
    ],
  }
}

// Structured data for an answer page under /claude/questions.
export function questionData(q: { slug: string; question: string; description: string; checked: string }) {
  const url = `${SITE}/claude/questions/${q.slug}`
  const org = { '@type': 'ProfessionalService', '@id': BUSINESS_ID, name: 'Good PDX', url: `${SITE}/claude` }
  return {
    '@graph': [
      {
        '@type': 'Article',
        headline: q.question,
        description: q.description,
        mainEntityOfPage: url,
        image: SHARE_IMAGE,
        dateModified: q.checked,
        author: org,
        publisher: org,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Automation for local businesses', item: `${SITE}/claude` },
          { '@type': 'ListItem', position: 2, name: 'Questions', item: `${SITE}/claude/questions` },
          { '@type': 'ListItem', position: 3, name: q.question, item: url },
        ],
      },
    ],
  }
}
