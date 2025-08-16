import { checkAdminRole } from '../../actions'
import { redirect } from 'next/navigation'
import CourseForm from '@/components/admin/CourseForm'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default async function CriarCursoPage() {
  const roleCheck = await checkAdminRole()
  
  if (!roleCheck.isAdmin) {
    redirect('/admin/unauthorized')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/admin/cursos">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Criar Novo Curso</h1>
          <p className="text-gray-600">
            Preencha as informações para criar um novo curso
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Informações do Curso</h2>
        </div>
        <div className="p-6">
          <CourseForm mode="create" />
        </div>
      </div>
    </div>
  )
}