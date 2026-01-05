'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Check, Clock, Download, Users } from 'lucide-react'

const benefits = [
  {
    icon: Clock,
    title: 'Acesso 24/7 de qualquer dispositivo',
    description: 'Estude quando e onde quiser, no seu ritmo'
  },
  {
    icon: Download,
    title: 'Materiais complementares para download',
    description: 'Apostilas, casos práticos e recursos extras'
  },
  {
    icon: Users,
    title: 'Suporte pedagógico e comunidade de alunos',
    description: 'Tire dúvidas e networking com outros profissionais'
  }
]

export default function Platform() {
  return (
    <section className="py-20 bg-beige-light">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Conteúdo - Coluna Esquerda */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-wine-dark mb-6">
                Conheça Nossa Plataforma
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Nossa plataforma EAD foi desenvolvida especialmente para profissionais 
                do direito, oferecendo uma experiência de aprendizado completa, 
                intuitiva e focada nos resultados.
              </p>
            </div>
            
            {/* Lista de benefícios */}
            <div className="space-y-6">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon
                
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-wine-dark rounded-full flex items-center justify-center">
                        <Check className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-wine-dark mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
            
            {/* CTA */}
            <div className="pt-4">
              <a href="https://ead.iadap.com.br" target="_blank" rel="noopener noreferrer">
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-gold text-gold font-semibold transition-all duration-300 hover:bg-gold hover:border-gold"
                  style={{
                    color: '#D4A574'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#D4A574'
                    e.currentTarget.style.color = '#FFFFFF'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent'
                    e.currentTarget.style.color = '#D4A574'
                  }}
                >
                  Acessar plataforma
                </Button>
              </a>
            </div>
          </div>
          
          {/* Imagem - Coluna Direita */}
          <div className="relative">
            <div className="relative">
              <Image
                src="/images/computador-plataforma.png"
                alt="Interface da plataforma IADAP em um MacBook"
                width={600}
                height={400}
                className="w-full h-auto"
                priority
              />
              
              {/* Elementos decorativos flutuantes */}
              <div className="absolute -top-6 -right-6 w-12 h-12 bg-gold/20 rounded-full animate-bounce"></div>
              <div className="absolute top-1/2 -left-8 w-8 h-8 bg-wine-dark/20 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 right-1/3 w-6 h-6 bg-gold rounded-full opacity-60"></div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  )
}