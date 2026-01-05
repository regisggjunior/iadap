import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { GraduationCap } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative bg-wine-gradient py-12 lg:py-16 overflow-hidden">
      {/* Forma geométrica decorativa */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-beige-light/20 rounded-full -translate-y-32 translate-x-32"></div>
      
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Conteúdo - Coluna Esquerda (60%) */}
          <div className="lg:col-span-1 text-white space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-slide-left">
              Educação Jurídica de{' '}
              <span className="text-gold bg-gradient-to-r from-gold to-accent-light bg-clip-text text-transparent animate-pulse">Excelência</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed animate-slide-left" style={{ animationDelay: '0.3s' }}>
              Capacitamos estudantes e profissionais do Direito com conteúdos atualizados e práticos, transformando conhecimento em expertise jurídica.
            </p>
            
            
            {/* CTA Principal */}
            <div className="pt-4">
              <Button 
                size="xl" 
                className="modern-btn bg-gold hover:bg-gold/90 text-white font-semibold text-lg px-8 py-4 rounded-2xl shadow-xl group animate-slide-up"
                style={{ animationDelay: '1s' }}
              >
                <GraduationCap className="w-5 h-5 mr-2" />
                Conheça nossos cursos
              </Button>
            </div>
          </div>
          
          {/* Imagem - Coluna Direita (40%) */}
          <div className="lg:col-span-1 relative animate-slide-right" style={{ animationDelay: '0.5s' }}>
            <div className="relative image-hover">
              <Image
                src="/images/idealizadoras-compressed.webp"
                alt="Idealizadoras IADAP - Duas profissionais especialistas em direito"
                width={700}
                height={700}
                className="w-full h-auto rounded-2xl shadow-2xl"
                priority
                loading="eager"
              />
              
              {/* Overlay com gradiente sutil */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-gold/10 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Elementos decorativos adicionais */}
      <div className="absolute bottom-10 left-10 w-20 h-20 bg-gold/20 rounded-full animate-pulse"></div>
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-white/10 rounded-full animate-pulse delay-1000"></div>
    </section>
  )
}