import { Suspense } from 'react'
import Link from 'next/link'
import { checkAdminRole } from '../actions'
import { redirect } from 'next/navigation'
import DataTable from '@/components/admin/DataTable'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  Plus, 
  Edit, 
  Eye, 
  Trash2, 
  FileText,
  Calendar,
  Globe
} from 'lucide-react'
import { prisma } from '@/lib/prisma'

async function getPages() {
  try {
    const pages = await prisma.page.findMany({
      select: {
        id: true,
        title: true,
        slug: true,
        isActive: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: { updatedAt: 'desc' }
    })

    return pages.map(page => ({
      ...page,
      isPublished: page.isActive // Map isActive to isPublished for compatibility
    }))
  } catch (error) {
    console.error('Error fetching pages:', error)
    return []
  }
}

async function getPagesStats() {
  try {
    const totalPages = await prisma.page.count()
    const publishedPages = await prisma.page.count({
      where: { isActive: true }
    })

    return {
      total: totalPages,
      published: publishedPages,
      draft: totalPages - publishedPages
    }
  } catch (error) {
    console.error('Error fetching page stats:', error)
    return {
      total: 0,
      published: 0,
      draft: 0
    }
  }
}

export default async function PaginasPage() {
  const roleCheck = await checkAdminRole()
  
  if (!roleCheck.isAdmin) {
    redirect('/admin/unauthorized')
  }

  const [pages, stats] = await Promise.all([
    getPages(),
    getPagesStats()
  ])


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gerenciar Páginas</h1>
          <p className="text-gray-600">
            Crie e gerencie páginas customizadas do seu site
          </p>
        </div>
        <Link href="/admin/paginas/criar">
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nova Página
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-blue-600" />
            <div>
              <div className="text-2xl font-bold text-blue-900">{stats.total}</div>
              <div className="text-sm text-blue-700">Total de Páginas</div>
            </div>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Globe className="w-8 h-8 text-green-600" />
            <div>
              <div className="text-2xl font-bold text-green-900">{stats.published}</div>
              <div className="text-sm text-green-700">Páginas Publicadas</div>
            </div>
          </div>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Edit className="w-8 h-8 text-yellow-600" />
            <div>
              <div className="text-2xl font-bold text-yellow-900">{stats.draft}</div>
              <div className="text-sm text-yellow-700">Rascunhos</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/admin/paginas/criar">
            <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer">
              <FileText className="w-6 h-6 text-blue-600 mb-2" />
              <div className="font-medium text-gray-900">Página Simples</div>
              <div className="text-sm text-gray-600">Criar página com editor HTML</div>
            </div>
          </Link>
          <Link href="/admin/paginas/criar?template=landing">
            <div className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors cursor-pointer">
              <Globe className="w-6 h-6 text-green-600 mb-2" />
              <div className="font-medium text-gray-900">Landing Page</div>
              <div className="text-sm text-gray-600">Template para conversão</div>
            </div>
          </Link>
          <Link href="/admin/paginas/criar?template=blog">
            <div className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors cursor-pointer">
              <Edit className="w-6 h-6 text-purple-600 mb-2" />
              <div className="font-medium text-gray-900">Post de Blog</div>
              <div className="text-sm text-gray-600">Artigo ou notícia</div>
            </div>
          </Link>
          <Link href="/admin/paginas/criar?template=custom">
            <div className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors cursor-pointer">
              <Plus className="w-6 h-6 text-orange-600 mb-2" />
              <div className="font-medium text-gray-900">Personalizada</div>
              <div className="text-sm text-gray-600">Página totalmente customizada</div>
            </div>
          </Link>
        </div>
      </div>

      {/* Pages Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Lista de Páginas</h2>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {/* Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400">
                <path d="m21 21-4.34-4.34"></path>
                <circle cx="11" cy="11" r="8"></circle>
              </svg>
              <input
                type="text"
                placeholder="Pesquisar páginas..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Página</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Última Atualização</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {pages.map((page) => (
                  <tr key={page.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-blue-600" />
                        <div>
                          <div className="font-medium text-gray-900">{page.title}</div>
                          <div className="text-sm text-gray-500">/{page.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={page.isActive ? 'success' : 'secondary'}>
                        {page.isActive ? 'Publicada' : 'Rascunho'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Calendar className="w-3 h-3" />
                        {new Date(page.updatedAt).toLocaleDateString('pt-BR')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {page.isActive && (
                          <Link href={`/${page.slug}`} target="_blank">
                            <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                              <Eye className="w-3 h-3" />
                            </Button>
                          </Link>
                        )}
                        <Link href={`/admin/paginas/${page.id}/editar`}>
                          <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                            <Edit className="w-3 h-3" />
                          </Button>
                        </Link>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}