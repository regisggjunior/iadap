import { Loader2 } from 'lucide-react'

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      {/* Logo/Brand */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-blue-600 mb-2">IADAP</h1>
        <p className="text-gray-600">Academia de Ciências Jurídicas</p>
      </div>

      {/* Spinner */}
      <div className="flex items-center justify-center mb-4">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>

      {/* Loading Text */}
      <div className="text-center">
        <p className="text-gray-700 font-medium">Carregando...</p>
        <p className="text-sm text-gray-500 mt-1">Aguarde um momento</p>
      </div>

      {/* Progress Bar */}
      <div className="w-64 bg-gray-200 rounded-full h-1 mt-6 overflow-hidden">
        <div className="h-full bg-blue-600 rounded-full animate-pulse"></div>
      </div>
    </div>
  )
}