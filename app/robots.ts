import type { MetadataRoute } from 'next'

const PRIVATE = ['/api/', '/account', '/messages']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: ['OAI-AdsBot', 'OAI-SearchBot'], allow: '/', disallow: PRIVATE },
      { userAgent: '*', allow: '/', disallow: PRIVATE },
    ],
    sitemap: 'https://www.goodpdx.com/sitemap.xml',
  }
}
