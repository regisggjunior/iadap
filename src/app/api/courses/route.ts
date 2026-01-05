import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const revalidate = 3600 // Cache por 1 hora

export async function GET() {
  try {
    const courses = await prisma.course.findMany({
      where: {
        isActive: true,
      },
      orderBy: [
        { courseType: 'asc' },
        { createdAt: 'desc' }
      ],
      select: {
        id: true,
        slug: true,
        title: true,
        courseType: true,
        workloadHours: true,
        bannerCard: true,
        priceInfo: true,
        features: true,
      },
    })

    const coursesData = courses.map((course: typeof courses[0]) => ({
      id: course.id,
      slug: course.slug,
      title: course.title,
      courseType: course.courseType,
      workloadHours: course.workloadHours,
      bannerCard: course.bannerCard,
      priceInfo: course.priceInfo,
      features: course.features || {}
    }))

    return NextResponse.json(coursesData, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
      }
    })
  } catch (error) {
    console.error('Erro ao buscar cursos:', error)
    return NextResponse.json([], { status: 500 })
  }
}