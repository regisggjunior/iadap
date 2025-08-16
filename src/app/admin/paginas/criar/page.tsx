import { checkAdminRole } from '../../actions'
import { redirect } from 'next/navigation'
import PageForm from '@/components/admin/PageForm'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

interface CriarPaginaPageProps {
  searchParams: {
    template?: string
  }
}

export default async function CriarPaginaPage({ searchParams }: CriarPaginaPageProps) {
  const roleCheck = await checkAdminRole()
  
  if (!roleCheck.isAdmin) {
    redirect('/admin/unauthorized')
  }

  const template = searchParams.template || 'default'

  const templateTitles: Record<string, string> = {
    default: 'Página Simples',
    landing: 'Landing Page', 
    blog: 'Post de Blog',
    custom: 'Página Personalizada'
  }

  const templateDescriptions: Record<string, string> = {
    default: 'Crie uma página simples com editor HTML',
    landing: 'Template otimizado para conversão e vendas',
    blog: 'Estrutura para artigos e posts de blog',
    custom: 'Página totalmente personalizada com blocos'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/admin/paginas">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Criar {templateTitles[template]}
          </h1>
          <p className="text-gray-600">
            {templateDescriptions[template]}
          </p>
        </div>
      </div>

      {/* Template Selection */}
      {template === 'default' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-sm font-bold">?</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-medium text-blue-900">Escolha um template</h3>
              <p className="text-sm text-blue-800 mt-1">
                Você pode usar templates pré-configurados para diferentes tipos de página.
              </p>
              <div className="flex gap-2 mt-3">
                <Link href="/admin/paginas/criar?template=landing">
                  <Button size="sm" variant="outline">Landing Page</Button>
                </Link>
                <Link href="/admin/paginas/criar?template=blog">
                  <Button size="sm" variant="outline">Blog Post</Button>
                </Link>
                <Link href="/admin/paginas/criar?template=custom">
                  <Button size="sm" variant="outline">Personalizada</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Form */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Informações da Página</h2>
        </div>
        <div className="p-6">
          <PageForm mode="create" template={template} />
        </div>
      </div>
    </div>
  )
}