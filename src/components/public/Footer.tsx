import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Linkedin, Facebook, Mail, Phone, MapPin, Settings } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-wine-dark text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6">
              <Link href="/">
                <Image
                  src="/images/BRANCO _IADAP.png"
                  alt="IADAP - Instituto de Análise e Desenvolvimento de Aplicações e Projetos"
                  width={160}
                  height={60}
                  className="h-12 w-auto object-contain"
                />
              </Link>
            </div>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              Academia dedicada à educação jurídica de excelência, formando profissionais éticos e comprometidos com a justiça.
            </p>
            <div className="flex space-x-4">
              <Link 
                href="#" 
                className="w-10 h-10 bg-gray-800 hover:bg-gold rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link 
                href="#" 
                className="w-10 h-10 bg-gray-800 hover:bg-gold rounded-lg flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link 
                href="#" 
                className="w-10 h-10 bg-gray-800 hover:bg-gold rounded-lg flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Links Úteis */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-gold">Links Úteis</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-gold transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="#cursos" className="text-gray-300 hover:text-gold transition-colors">
                  Nossos Cursos
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-gray-300 hover:text-gold transition-colors">
                  Sobre a IADAP
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-gray-300 hover:text-gold transition-colors">
                  Contato
                </Link>
              </li>
              <li>
                <Link href="/politica-privacidade" className="text-gray-300 hover:text-gold transition-colors">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="/termos" className="text-gray-300 hover:text-gold transition-colors">
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-gold">Contato</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <span>contato@iadap.com.br</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span>(11) 9999-9999</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  São Paulo, SP<br />
                  Brasil
                </span>
              </li>
            </ul>
            
            {/* Horário */}
            <div className="mt-6">
              <h4 className="font-semibold text-gold mb-2">Atendimento</h4>
              <p className="text-sm text-gray-300">
                Segunda à sexta-feira<br />
                9h às 18h
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Copyright à esquerda */}
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} IADAP - Academia de Ciências Jurídicas. 
              Todos os direitos reservados.
            </p>
            
            {/* Área administrativa à direita */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
              <Link 
                href="/admin/login"
                className="text-gray-400 hover:text-gold transition-colors text-xs flex items-center gap-2 group"
              >
                <Settings className="w-3 h-3 group-hover:rotate-45 transition-transform" />
                Área Administrativa
              </Link>
              <span className="text-gray-400 text-xs">
                CNPJ: 00.000.000/0001-00
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}