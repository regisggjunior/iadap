import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { BookOpen, ArrowLeft, Search } from 'lucide-react'

export default function CourseNotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Icon */}
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-8">
          <BookOpen className="w-12 h-12 text-blue-600" />
        </div>

        {/* Error Message */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Curso não encontrado
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          O curso que você está procurando não existe ou foi removido do nosso catálogo.
        </p>

        {/* Suggestions */}
        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            O que você pode fazer:
          </h2>
          <div className="space-y-3 text-left">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              <span className="text-gray-700">Verificar se o link foi digitado corretamente</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              <span className="text-gray-700">Explorar nossos cursos disponíveis</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              <span className="text-gray-700">Entrar em contato conosco para mais informações</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/cursos">
            <Button size="lg" className="w-full sm:w-auto">
              <Search className="w-4 h-4 mr-2" />
              Ver Todos os Cursos
            </Button>
          </Link>
          
          <Link href="/">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Início
            </Button>
          </Link>
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-gray-600 mb-4">
            Precisa de ajuda para encontrar o curso ideal?
          </p>
          <Button variant="outline">
            Falar com Consultor
          </Button>
        </div>
      </div>
    </div>
  )
}