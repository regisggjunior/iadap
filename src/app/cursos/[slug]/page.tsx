import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import CourseBanner from '@/components/public/CourseBanner'
import CourseInfo from '@/components/public/CourseInfo'
import CourseSections from '@/components/public/CourseSections'
import CourseFeatures from '@/components/public/CourseFeatures'
import PaymentButtons from '@/components/public/PaymentButtons'

interface CoursePageProps {
  params: Promise<{ slug: string }>
}

async function getCourseBySlug(slug: string) {
  try {
    const course = await prisma.course.findFirst({
      where: {
        slug,
        isActive: true,
      },
      include: {
        coupons: {
          where: {
            isActive: true,
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    })

    if (!course) {
      return null
    }

    return {
      ...course,
      sections: Array.isArray(course.sections) ? course.sections : [],
      features: Array.isArray(course.features) ? course.features : [],
    }
  } catch (error) {
    console.error('Error fetching course:', error)
    return null
  }
}

export async function generateStaticParams() {
  try {
    const courses = await prisma.course.findMany({
      where: {
        isActive: true,
      },
      select: {
        slug: true,
      },
    })

    return courses.map((course) => ({
      slug: course.slug,
    }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params
  const course = await getCourseBySlug(slug)

  if (!course) {
    return {
      title: 'Curso não encontrado - IADAP',
      description: 'O curso que você procura não foi encontrado.',
    }
  }

  // Tentar extrair descrição da seção "sobre"
  const aboutSection = course.sections.find(
    (section: any) => section.type === 'sobre' || section.title?.toLowerCase().includes('sobre')
  )
  
  const description = aboutSection?.content 
    ? aboutSection.content.replace(/<[^>]*>/g, '').substring(0, 160) + '...'
    : `${course.title} - Curso completo de ${course.workloadHours} horas. Certificação reconhecida e conteúdo atualizado.`

  return {
    title: `${course.title} - IADAP`,
    description,
    keywords: [
      course.title,
      'curso',
      course.courseType,
      'IADAP',
      'certificação',
      'educação',
      'capacitação profissional'
    ],
    openGraph: {
      title: course.title,
      description,
      images: course.bannerCard ? [course.bannerCard] : undefined,
      type: 'article',
      url: `https://site.iadap.com.br/cursos/${course.slug}`,
      siteName: 'IADAP',
    },
    twitter: {
      card: 'summary_large_image',
      title: course.title,
      description,
      images: course.bannerCard ? [course.bannerCard] : undefined,
    },
    alternates: {
      canonical: `https://site.iadap.com.br/cursos/${course.slug}`,
    },
  }
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params
  const course = await getCourseBySlug(slug)

  if (!course) {
    notFound()
  }

  // Structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.sections.find((s: any) => s.type === 'sobre')?.content?.replace(/<[^>]*>/g, '') || course.title,
    provider: {
      '@type': 'Organization',
      name: 'IADAP',
      url: 'https://site.iadap.com.br',
    },
    courseMode: course.courseType === 'online' ? 'online' : course.courseType === 'presencial' ? 'onsite' : 'blended',
    timeRequired: `PT${course.workloadHours}H`,
    offers: {
      '@type': 'Offer',
      price: course.priceInfo?.currentPrice || 0,
      priceCurrency: course.priceInfo?.currency || 'BRL',
      availability: 'https://schema.org/InStock',
      url: `https://site.iadap.com.br/cursos/${course.slug}`,
    },
  }

  return (
    <div className="min-h-screen">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Course Banner */}
      <CourseBanner
        title={course.title}
        courseType={course.courseType}
        workloadHours={course.workloadHours}
        bannerHeader={course.bannerCard}
      />

      {/* Course Info */}
      <CourseInfo
        courseType={course.courseType}
        workloadHours={course.workloadHours}
        createdAt={course.createdAt}
        updatedAt={course.updatedAt}
      />

      {/* Course Sections */}
      <CourseSections sections={course.sections} />

      {/* Course Features */}
      <CourseFeatures features={course.features} />

      {/* Payment Buttons */}
      <PaymentButtons
        priceInfo={course.priceInfo || {
          originalPrice: 0,
          currentPrice: 0,
          currency: 'BRL'
        }}
        defaultPaymentLink={course.defaultPaymentLink}
        coupons={course.coupons}
        courseTitle={course.title}
      />
    </div>
  )
}

// ISR: Revalidate every hour
export const revalidate = 3600