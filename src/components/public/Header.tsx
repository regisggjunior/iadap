'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/Button'

export default function Header() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  return (
    <header className="fixed top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200/20 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            {/* Logo da IADAP */}
            <Image
              src="/images/VINHO ESCURO_IADAP.png"
              alt="IADAP - Instituto de Análise e Desenvolvimento de Aplicações e Projetos"
              width={120}
              height={40}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link 
            href="/" 
            className="text-wine-dark/90 hover:text-wine-dark transition-colors"
          >
            Início
          </Link>
          <Link 
            href="#cursos" 
            className="text-wine-dark/90 hover:text-wine-dark transition-colors"
          >
            Cursos
          </Link>
          <Link 
            href="/sobre" 
            className="text-wine-dark/90 hover:text-wine-dark transition-colors"
          >
            Sobre
          </Link>
          <Link 
            href="/contato" 
            className="text-wine-dark/90 hover:text-wine-dark transition-colors"
          >
            Contato
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <Link href="/admin/login">
            <Button variant="ghost" size="sm" className="hidden md:inline-flex text-wine-dark/90 hover:text-wine-dark">
              Admin
            </Button>
          </Link>
          <Button size="sm" className="text-white transition-all duration-300 hover:opacity-90" style={{ backgroundColor: '#320f1b' }}>
            Fale Conosco
          </Button>
        </div>
      </div>
    </header>
  )
}