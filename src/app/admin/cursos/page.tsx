import { Suspense } from 'react'
import Link from 'next/link'
import { checkAdminRole } from '../actions'
import { redirect } from 'next/navigation'
import CoursesTable from '@/components/admin/CoursesTable'
import { Button } from '@/components/ui/Button'
import { 
  Plus, 
  Eye, 
  BookOpen,
  Clock
} from 'lucide-react'
import { prisma } from '@/lib/prisma'

async function getCourses() {
  try {
    const courses = await prisma.course.findMany({
      select: {
        id: true,
        title: true,
        slug: true,
        courseType: true,
        workloadHours: true,
        isActive: true,
        createdAt: true,
        priceInfo: true,
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return courses
  } catch (error) {
    console.error('Erro ao buscar cursos:', error)
    return []
  }
}

async function getCourseStats() {
  try {
    const totalCourses = await prisma.course.count()
    const activeCourses = await prisma.course.count({
      where: { isActive: true }
    })
    const inactiveCourses = await prisma.course.count({
      where: { isActive: false }
    })

    return {
      total: totalCourses,
      active: activeCourses,
      inactive: inactiveCourses
    }
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error)
    return {
      total: 0,
      active: 0,
      inactive: 0
    }
  }
}

export default async function AdminCoursesPage() {
  const roleCheck = await checkAdminRole()
  
  if (!roleCheck.isAdmin) {
    redirect('/admin/unauthorized')
  }

  const [courses, stats] = await Promise.all([
    getCourses(),
    getCourseStats()
  ])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gerenciar Cursos</h1>
          <p className="text-gray-600">
            Crie, edite e gerencie todos os cursos da plataforma
          </p>
        </div>
        <Link href="/admin/cursos/criar">
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Novo Curso
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <div>
              <div className="text-2xl font-bold text-blue-900">{stats.total}</div>
              <div className="text-sm text-blue-700">Total de Cursos</div>
            </div>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Eye className="w-8 h-8 text-green-600" />
            <div>
              <div className="text-2xl font-bold text-green-900">{stats.active}</div>
              <div className="text-sm text-green-700">Cursos Ativos</div>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-gray-600" />
            <div>
              <div className="text-2xl font-bold text-gray-900">{stats.inactive}</div>
              <div className="text-sm text-gray-700">Cursos Inativos</div>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Lista de Cursos</h2>
        </div>
        <CoursesTable courses={courses} />
      </div>
    </div>
  )
}