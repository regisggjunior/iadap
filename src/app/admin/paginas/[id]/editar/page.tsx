import { checkAdminRole } from '../../../actions'
import { redirect } from 'next/navigation'
import PageForm from '@/components/admin/PageForm'
import { ArrowLeft, Eye } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'

async function getPage(id: string) {
  try {
    const page = await prisma.page.findUnique({
      where: { id }
    })

    if (!page) return null

    return {
      ...page,
      isPublished: page.isActive // Map isActive to isPublished for compatibility
    }
  } catch (error) {
    console.error('Error fetching page:', error)
    return null
  }
}

interface EditarPaginaPageProps {
  params: {
    id: string
  }
}

export default async function EditarPaginaPage({ params }: EditarPaginaPageProps) {
  const roleCheck = await checkAdminRole()
  
  if (!roleCheck.isAdmin) {
    redirect('/admin/unauthorized')
  }

  const page = await getPage(params.id)
  
  if (!page) {
    notFound()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/paginas">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Editar Página</h1>
            <p className="text-gray-600">
              {page.title}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {page.isPublished && (
            <Link href={`/${page.slug}`} target="_blank">
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                Visualizar
              </Button>
            </Link>
          )}
          <div className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
            {page.isPublished ? 'Publicada' : 'Rascunho'}
          </div>
        </div>
      </div>

      {/* Page Info */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-600">Slug:</span>
            <span className="ml-2 text-gray-900">/{page.slug}</span>
          </div>
          <div>
            <span className="font-medium text-gray-600">Criada em:</span>
            <span className="ml-2 text-gray-900">
              {new Date(page.createdAt).toLocaleDateString('pt-BR')}
            </span>
          </div>
          <div>
            <span className="font-medium text-gray-600">Última atualização:</span>
            <span className="ml-2 text-gray-900">
              {new Date(page.updatedAt).toLocaleDateString('pt-BR')}
            </span>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Informações da Página</h2>
        </div>
        <div className="p-6">
          <PageForm mode="edit" initialData={page} />
        </div>
      </div>
    </div>
  )
}