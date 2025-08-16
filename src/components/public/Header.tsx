import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">I</span>
            </div>
            <span className="font-bold text-xl text-gray-900">IADAP</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link 
            href="/" 
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Início
          </Link>
          <Link 
            href="#cursos" 
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Cursos
          </Link>
          <Link 
            href="/sobre" 
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Sobre
          </Link>
          <Link 
            href="/contato" 
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Contato
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <Link href="/admin/login">
            <Button variant="ghost" size="sm" className="hidden md:inline-flex">
              Admin
            </Button>
          </Link>
          <Button size="sm">
            Fale Conosco
          </Button>
        </div>
      </div>
    </header>
  )
}