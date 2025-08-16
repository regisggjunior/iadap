import { Suspense } from 'react'
import HeroSection from '@/components/public/HeroSection'
import CourseGrid from '@/components/public/CourseGrid'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'

async function getCourses(): Promise<CourseData[]> {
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

    return courses.map(course => ({
      ...course,
      features: Array.isArray(course.features) ? course.features : []
    }))
  } catch (error) {
    console.error('Erro ao buscar cursos:', error)
    return []
  }
}

type CourseData = {
  id: string
  slug: string
  title: string
  courseType: string
  workloadHours: number
  bannerCard: string | null
  priceInfo: unknown
  features: unknown[]
}

function CoursesByCategorySection({ courses }: { courses: CourseData[] }) {
  const coursesByType = courses.reduce((acc, course) => {
    if (!acc[course.courseType]) {
      acc[course.courseType] = []
    }
    acc[course.courseType].push(course)
    return acc
  }, {} as Record<string, CourseData[]>)

  const categoryTitles = {
    online: 'Cursos Online',
    presencial: 'Cursos Presenciais', 
    hibrido: 'Cursos Híbridos'
  }

  const categoryDescriptions = {
    online: 'Estude no seu ritmo, de qualquer lugar',
    presencial: 'Experiência completa em nossa sede',
    hibrido: 'Combine o melhor dos dois mundos'
  }

  return (
    <section id="cursos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossos Cursos
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Escolha entre nossa variedade de modalidades e encontre o formato ideal para seu aprendizado
          </p>
        </div>

        {Object.entries(coursesByType).map(([type, typeCourses]) => (
          <div key={type} className="mb-16 last:mb-0">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {categoryTitles[type as keyof typeof categoryTitles]}
              </h3>
              <p className="text-gray-600">
                {categoryDescriptions[type as keyof typeof categoryDescriptions]}
              </p>
            </div>
            
            <CourseGrid courses={typeCourses} />
            
            {typeCourses.length > 6 && (
              <div className="text-center mt-8">
                <Button variant="outline">
                  Ver Todos os Cursos {categoryTitles[type as keyof typeof categoryTitles]}
                </Button>
              </div>
            )}
          </div>
        ))}

        {courses.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">
              Em breve teremos cursos disponíveis. Cadastre-se para ser notificado!
            </p>
            <Button className="mt-4">
              Quero ser Notificado
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Pronto para Começar sua Transformação?
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Não perca mais tempo. Invista no seu futuro profissional e dê o próximo passo na sua carreira hoje mesmo.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="xl" variant="secondary" className="text-lg px-8 py-4">
            Falar com Consultor
          </Button>
          <Button size="xl" variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-blue-600">
            Ver Todos os Cursos
          </Button>
        </div>
      </div>
    </section>
  )
}

export default async function HomePage() {
  const courses = await getCourses()

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      <Suspense fallback={
        <div className="py-20 text-center">
          <p className="text-gray-500">Carregando cursos...</p>
        </div>
      }>
        <CoursesByCategorySection courses={courses} />
      </Suspense>
      
      <CTASection />
    </div>
  )
}

// Enable ISR (Incremental Static Regeneration)
export const revalidate = 3600 // Revalidate every hour
