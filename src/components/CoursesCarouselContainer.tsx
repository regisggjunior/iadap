'use client'

import { useState, useEffect } from 'react'
import CoursesCarousel from '@/components/CoursesCarousel'
import { CourseSkeleton } from '@/components/ui/Skeleton'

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

export default function CoursesCarouselContainer() {
  const [courses, setCourses] = useState<CourseData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCourses() {
      try {
        const response = await fetch('/api/courses')
        const data = await response.json()
        setCourses(data)
      } catch (error) {
        console.error('Erro ao carregar cursos:', error)
        setCourses([])
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  if (loading) {
    return (
      <section className="py-8 bg-beige-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-wine-dark mb-4">Nossos Cursos</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Cursos desenvolvidos para capacitação especializada dos profissionais 
              da área jurídica, com metodologia prática e conteúdo atualizado
            </p>
          </div>
          
          {/* Loading skeletons */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <CourseSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return <CoursesCarousel courses={courses} />
}