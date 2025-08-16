import Link from 'next/link'
import { ShieldX, Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100 px-4">
      <div className="w-full max-w-lg text-center">
        {/* Icon */}
        <div className="mb-8">
          <ShieldX className="w-24 h-24 text-red-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Acesso Negado
          </h1>
          <p className="text-lg text-gray-600 mb-4">
            Você não tem permissão para acessar esta área administrativa.
          </p>
        </div>

        {/* Message */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Por que estou vendo esta página?
          </h2>
          <div className="space-y-3 text-sm text-gray-600 text-left">
            <p>• Você não possui privilégios de administrador</p>
            <p>• Sua conta não foi configurada para acesso admin</p>
            <p>• Você pode ter se logado com uma conta regular</p>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Precisa de acesso admin?</strong><br />
              Entre em contato com o administrador do sistema para solicitar permissões especiais.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="outline" className="w-full sm:w-auto">
              <Home className="w-4 h-4 mr-2" />
              Ir para o Site
            </Button>
          </Link>
          <Link href="/admin/login">
            <Button className="w-full sm:w-auto">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Login
            </Button>
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-8 text-sm text-gray-500">
          <p>Se você acredita que isto é um erro, entre em contato conosco.</p>
        </div>
      </div>
    </div>
  )
}