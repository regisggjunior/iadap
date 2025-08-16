'use client'

import { useEffect } from 'react'
import { AlertCircle, Home, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application error:', error)
  }, [error])

  const isServerError = error.digest
  const isDevelopment = process.env.NODE_ENV === 'development'

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <div className="w-full max-w-lg text-center">
        {/* Error Icon */}
        <div className="mb-8">
          <AlertCircle className="w-24 h-24 text-red-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Oops! Algo deu errado
          </h1>
          <p className="text-lg text-gray-600">
            Encontramos um erro inesperado no sistema.
          </p>
        </div>

        {/* Error Details */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Detalhes do Erro
          </h2>
          
          {isServerError ? (
            <div className="space-y-3 text-sm text-gray-600">
              <p>• Erro interno do servidor</p>
              <p>• ID do erro: {error.digest}</p>
              <p>• Nossa equipe foi notificada automaticamente</p>
            </div>
          ) : (
            <div className="space-y-3 text-sm text-gray-600">
              <p>• Erro no cliente/navegador</p>
              <p>• Tente atualizar a página</p>
              {isDevelopment && (
                <p>• {error.message}</p>
              )}
            </div>
          )}
          
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>O que você pode fazer:</strong><br />
              • Atualize a página usando o botão abaixo<br />
              • Volte para a página inicial<br />
              • Entre em contato conosco se o problema persistir
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={reset}
            className="flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Tentar Novamente
          </Button>
          <Link href="/">
            <Button variant="outline" className="w-full sm:w-auto">
              <Home className="w-4 h-4 mr-2" />
              Voltar ao Início
            </Button>
          </Link>
        </div>

        {/* Support Info */}
        <div className="mt-8 text-sm text-gray-500">
          <p>Ainda com problemas? Entre em contato conosco</p>
          <p className="mt-1">
            <a 
              href="mailto:contato@iadap.com.br" 
              className="text-blue-600 hover:underline"
            >
              contato@iadap.com.br
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}