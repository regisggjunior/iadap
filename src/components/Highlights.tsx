import { GraduationCap, Hammer, Lightbulb } from 'lucide-react'

const highlights = [
  {
    id: 1,
    icon: GraduationCap,
    title: 'Corpo Docente Especializado',
    description: 'Professores com vasta experiência prática e acadêmica, incluindo juízes, promotores e advogados renomados.'
  },
  {
    id: 2,
    icon: Hammer,
    title: 'Metodologia Prática',
    description: 'Ensino baseado em casos reais e situações práticas do dia a dia jurídico, preparando para desafios reais.'
  },
  {
    id: 3,
    icon: Lightbulb,
    title: 'Visão Contemporânea',
    description: 'Abordagem moderna e atualizada das ciências jurídicas, sempre alinhada com as tendências e inovações do Direito.'
  }
]

export default function Highlights() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-wine-dark mb-4">
            Nossos Diferenciais
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            O que nos torna referência em educação jurídica de excelência
          </p>
        </div>
        
        {/* Grid 3 colunas simples */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {highlights.map((highlight, index) => {
            const IconComponent = highlight.icon
            
            return (
              <div key={highlight.id} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                {/* Ícone dourado */}
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <IconComponent className="w-8 h-8 text-gold" />
                </div>
                
                {/* Conteúdo */}
                <h3 className="text-xl font-bold text-wine-dark mb-4">
                  {highlight.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            )
          })}
        </div>
        
      </div>
    </section>
  )
}