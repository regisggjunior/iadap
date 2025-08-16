import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://site.iadap.com.br'

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ]

  try {
    // Dynamic course pages
    const courses = await prisma.course.findMany({
      where: { isActive: true },
      select: { slug: true, updatedAt: true }
    })

    const coursePages: MetadataRoute.Sitemap = courses.map((course) => ({
      url: `${baseUrl}/cursos/${course.slug}`,
      lastModified: new Date(course.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

    // Dynamic custom pages
    const pages = await prisma.page.findMany({
      where: { isActive: true },
      select: { slug: true, updatedAt: true }
    })

    const customPages: MetadataRoute.Sitemap = pages.map((page) => ({
      url: `${baseUrl}/${page.slug}`,
      lastModified: new Date(page.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))

    return [...staticPages, ...coursePages, ...customPages]
  } catch (error) {
    console.error('Error generating sitemap:', error)
    return staticPages
  }
}