import { Check } from 'lucide-react'
import Image from 'next/image'

const guarantees = [
  'Sem burocracia',
  'Sem questionamentos', 
  'Reembolso total'
]

export default function Guarantee() {
  return (
    <section className="py-20 bg-wine-dark">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Selo de garantia */}
          <div className="relative mb-8">
            <div className="w-40 h-40 mx-auto">
              <Image
                src="/images/sela7dias.png"
                alt="Selo de Garantia 7 Dias"
                width={160}
                height={160}
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
          
          {/* Conteúdo principal */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Garantia de Satisfação
          </h2>
          
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
            Não ficou satisfeito? Devolvemos{' '}
            <span className="text-gold font-bold">100% do seu dinheiro</span>{' '}
            em até 7 dias
          </p>
          
          {/* Lista de garantias */}
          <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto mb-12">
            {guarantees.map((guarantee, index) => (
              <div key={index} className="flex items-center justify-center space-x-2">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-gold rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
                <span className="text-white font-medium">
                  {guarantee}
                </span>
              </div>
            ))}
          </div>
          
          {/* Texto adicional */}
          <p className="text-white/70 text-sm max-w-2xl mx-auto">
            Nossa garantia demonstra nossa confiança na qualidade dos nossos cursos. 
            Se por qualquer motivo você não ficar completamente satisfeito, 
            devolvemos seu investimento sem complicações.
          </p>
          
          {/* Elementos decorativos */}
          <div className="absolute left-10 top-1/2 transform -translate-y-1/2">
            <div className="w-24 h-24 border-2 border-gold/20 rounded-full"></div>
          </div>
          <div className="absolute right-10 top-1/4">
            <div className="w-16 h-16 border-2 border-white/10 rounded-full"></div>
          </div>
        </div>
      </div>
      
      {/* Padrão de fundo sutil */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-1/4 w-2 h-2 bg-gold rounded-full"></div>
        <div className="absolute top-40 right-1/3 w-1 h-1 bg-white rounded-full"></div>
        <div className="absolute bottom-32 left-1/3 w-3 h-3 bg-gold rounded-full"></div>
        <div className="absolute bottom-20 right-1/4 w-1 h-1 bg-white rounded-full"></div>
      </div>
    </section>
  )
}