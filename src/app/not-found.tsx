'use client'

import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-lg text-center">
        {/* 404 Icon */}
        <div className="mb-8">
          <div className="text-8xl font-bold text-blue-600 mb-4">404</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Página Não Encontrada
          </h1>
          <p className="text-lg text-gray-600">
            A página que você está procurando não existe ou foi removida.
          </p>
        </div>

        {/* Suggestions */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            O que você pode fazer?
          </h2>
          <div className="space-y-3 text-sm text-gray-600 text-left">
            <p>• Verificar se a URL está correta</p>
            <p>• Voltar para a página inicial</p>
            <p>• Procurar pelo conteúdo desejado</p>
            <p>• Explorar nossos cursos disponíveis</p>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Sugestão:</strong> Que tal conhecer nossos cursos de qualidade? 
              Temos diversas opções para o seu crescimento profissional.
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Links Rápidos</h3>
          <div className="grid grid-cols-1 gap-3">
            <Link 
              href="/" 
              className="p-3 text-left border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
            >
              <div className="font-medium text-gray-900">Página Inicial</div>
              <div className="text-sm text-gray-600">Voltar ao início do site</div>
            </Link>
            <Link 
              href="/#cursos" 
              className="p-3 text-left border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
            >
              <div className="font-medium text-gray-900">Nossos Cursos</div>
              <div className="text-sm text-gray-600">Explore todos os cursos disponíveis</div>
            </Link>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button className="w-full sm:w-auto flex items-center gap-2">
              <Home className="w-4 h-4" />
              Página Inicial
            </Button>
          </Link>
          <button 
            onClick={() => window.history.back()}
            className="w-full sm:w-auto"
          >
            <Button variant="outline" className="w-full">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </button>
        </div>

        {/* Search Suggestion */}
        <div className="mt-8 text-sm text-gray-500">
          <p>Não encontrou o que procurava?</p>
          <p className="mt-1">
            <a 
              href="mailto:contato@iadap.com.br?subject=Página não encontrada" 
              className="text-blue-600 hover:underline"
            >
              Entre em contato conosco
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}