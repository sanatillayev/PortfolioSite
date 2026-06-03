import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://sanatillayev.com/sitemap.xml',
    host: 'https://sanatillayev.com',
  }
}
