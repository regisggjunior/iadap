import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/api/',
          '/_next/',
          '/dashboard',
        ],
      },
    ],
    sitemap: 'https://site.iadap.com.br/sitemap.xml',
  }
}