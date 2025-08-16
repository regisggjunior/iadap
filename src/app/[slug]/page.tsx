import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { prisma } from '@/lib/prisma'

interface PageProps {
  params: Promise<{ slug: string }>
}

// Generate static params for pages
export async function generateStaticParams() {
  try {
    const pages = await prisma.page.findMany({
      where: { 
        isActive: true,
        pageType: { in: ['institucional', 'promocional', 'informativa'] }
      },
      select: { slug: true }
    })

    return pages.map((page) => ({
      slug: page.slug,
    }))
  } catch (error) {
    console.error('Error generating static params for pages:', error)
    return []
  }
}

// Generate metadata for pages
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  const { slug } = resolvedParams
  
  try {
    const page = await prisma.page.findFirst({
      where: { 
        slug,
        isActive: true 
      }
    })

    if (!page) {
      return {
        title: 'Página Não Encontrada | IADAP',
        description: 'A página solicitada não foi encontrada.'
      }
    }

    return {
      title: `${page.title} | IADAP`,
      description: page.content ? page.content.substring(0, 160) : `${page.title} - IADAP`,
      openGraph: {
        title: `${page.title} | IADAP`,
        description: page.content ? page.content.substring(0, 160) : `${page.title} - IADAP`,
        url: `https://site.iadap.com.br/${slug}`,
        siteName: 'IADAP',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: `${page.title} | IADAP`,
        description: page.content ? page.content.substring(0, 160) : `${page.title} - IADAP`,
      },
    }
  } catch (error) {
    console.error('Error generating metadata for page:', error)
    return {
      title: 'IADAP - Academia de Ciências Jurídicas',
      description: 'Página do IADAP'
    }
  }
}

export default async function DynamicPage({ params }: PageProps) {
  const resolvedParams = await params
  const { slug } = resolvedParams

  try {
    const page = await prisma.page.findFirst({
      where: { 
        slug,
        isActive: true 
      }
    })

    if (!page) {
      notFound()
    }

    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {page.title}
              </h1>
              {page.pageType && (
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {page.pageType === 'institucional' && 'Institucional'}
                    {page.pageType === 'promocional' && 'Promocional'}
                    {page.pageType === 'informativa' && 'Informativa'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm border p-8">
              {page.content ? (
                <div 
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: page.content }}
                />
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <svg
                      className="mx-auto h-16 w-16"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Conteúdo em Desenvolvimento
                  </h3>
                  <p className="text-gray-500">
                    Esta página ainda não possui conteúdo. Entre em contato conosco para mais informações.
                  </p>
                </div>
              )}
            </div>

            {/* Back to home link */}
            <div className="mt-8 text-center">
              <a
                href="/"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors"
              >
                <svg
                  className="mr-2 h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Voltar ao Início
              </a>
            </div>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    console.error('Error loading page:', error)
    notFound()
  }
}

// Enable ISR with revalidation every hour
export const revalidate = 3600