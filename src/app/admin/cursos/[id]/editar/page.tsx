import { checkAdminRole } from '../../../actions'
import { redirect } from 'next/navigation'
import CourseForm from '@/components/admin/CourseForm'
import { ArrowLeft, Eye } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'

async function getCourse(id: string) {
  try {
    const course = await prisma.course.findUnique({
      where: { id },
      include: {
        coupons: true
      }
    })

    if (!course) return null

    // Parse JSON fields for form compatibility
    const sections = typeof course.sections === 'string' ? JSON.parse(course.sections) : course.sections || []
    const features = typeof course.features === 'string' ? JSON.parse(course.features) : course.features || []
    const priceInfo = typeof course.priceInfo === 'string' ? JSON.parse(course.priceInfo) : course.priceInfo || {}
    
    // Extract description from first section or use empty string
    let description = ''
    if (sections.length > 0) {
      const firstSection = sections[0]
      if (firstSection.content) {
        description = firstSection.content
      } else if (firstSection.description) {
        description = firstSection.description
      }
    }
    
    const parsedCourse = {
      ...course,
      sections,
      features,
      priceInfo,
      description
    }

    return parsedCourse
  } catch (error) {
    console.error('Error fetching course:', error)
    return null
  }
}

interface EditarCursoPageProps {
  params: {
    id: string
  }
}

export default async function EditarCursoPage({ params }: EditarCursoPageProps) {
  const roleCheck = await checkAdminRole()
  
  if (!roleCheck.isAdmin) {
    redirect('/admin/unauthorized')
  }

  const course = await getCourse(params.id)
  
  if (!course) {
    notFound()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/cursos">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Editar Curso</h1>
            <p className="text-gray-600">
              {course.title}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/cursos/${course.slug}`} target="_blank">
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-2" />
              Visualizar
            </Button>
          </Link>
          <Link href={`/admin/cursos/${course.id}/cupons`}>
            <Button variant="outline" size="sm">
              Gerenciar Cupons
            </Button>
          </Link>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Informações do Curso</h2>
        </div>
        <div className="p-6">
          <CourseForm mode="edit" initialData={course} />
        </div>
      </div>
    </div>
  )
}