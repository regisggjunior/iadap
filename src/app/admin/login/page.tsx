import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { checkAdminRole } from '../actions'
import LoginForm from '@/components/admin/LoginForm'

export default async function LoginPage() {
  // Se o usuário já está logado e é admin, redirecionar para dashboard
  const roleCheck = await checkAdminRole()
  if (roleCheck.isAdmin) {
    redirect('/admin/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            IADAP Admin
          </h1>
          <p className="text-gray-600">
            Faça login para acessar o painel administrativo
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <Suspense fallback={
            <div className="space-y-4">
              <div className="h-10 bg-gray-200 rounded animate-pulse" />
              <div className="h-10 bg-gray-200 rounded animate-pulse" />
              <div className="h-10 bg-gray-200 rounded animate-pulse" />
            </div>
          }>
            <LoginForm />
          </Suspense>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>© 2025 IADAP. Sistema de administração seguro.</p>
        </div>
      </div>
    </div>
  )
}