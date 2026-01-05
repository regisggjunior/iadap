'use client'

import { motion } from 'framer-motion'
import { LayoutDashboard, Library, FileText, Zap, Sparkles, ChevronRight } from 'lucide-react'

const features = [
  {
    icon: LayoutDashboard,
    title: 'Dashboard do Aluno',
    description: 'Ao entrar no portal, você encontra uma seção dedicada exclusivamente aos seus materiais de revisão.',
    color: 'bg-wine-dark/10',
    iconColor: 'text-wine-dark'
  },
  {
    icon: Library,
    title: 'Biblioteca por Matéria',
    description: 'Os esquemas são organizados por curso e disciplina, facilitando encontrar o conteúdo exato que você precisa estudar.',
    color: 'bg-gold/10',
    iconColor: 'text-gold'
  },
  {
    icon: FileText,
    title: 'Esquemas Prontos',
    description: 'Não perca tempo criando resumos. Acesse mapas mentais e flashcards profissionais ja prontos para o consumo.',
    color: 'bg-wine-dark/10',
    iconColor: 'text-wine-dark'
  }
]

export default function StudySchemes() {
  return (
    <section className="py-20 bg-beige-light/30 relative overflow-hidden">
      {/* Elementos Decorativos de Fundo */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-gold/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-wine-dark/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#C6A15B 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">

        {/* Cabeçalho da Sessão */}
        <div className="max-w-3xl mx-auto text-center mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <a
              href="https://esquematizo.iadap.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-gold/20 text-gold text-xs font-bold uppercase tracking-[0.2em] hover:bg-wine-dark hover:text-white hover:border-wine-dark transition-colors duration-300"
            >
              <Sparkles className="w-4 h-4" />
              Parceria Exclusiva
            </a>
          </motion.div>

          <h2 className="text-3xl md:text-4xl font-bold text-wine-dark leading-tight">
            Seus Estudos <span className="text-gold">Esquematizados</span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
            Aceleramos sua aprendizagem com um banco de esquemas mentais e flashcards<br className="hidden md:block" />
            cuidadosamente preparados utilizando a tecnologia de ponta do <a href="https://esquematizo.com.br" target="_blank" rel="noopener noreferrer" className="font-bold text-wine-dark hover:text-gold transition-colors">Esquematizo</a>.
          </p>
        </div>

        {/* Grade de Cards Explicativos */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
              className="group h-full"
            >
              <a
                href="https://esquematizo.iadap.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full bg-white/80 backdrop-blur-sm p-10 rounded-[2.5rem] shadow-xl shadow-gray-200/40 border border-white group-hover:border-gold/20 transition-all duration-500 hover:shadow-2xl hover:shadow-gold/10 hover:-translate-y-3"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-all duration-500`}>
                  <feature.icon className={`w-9 h-9 ${feature.iconColor}`} />
                </div>

                <h3 className="text-2xl font-bold text-wine-dark mb-4 group-hover:text-gold transition-colors duration-300">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed font-light">
                  {feature.description}
                </p>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Footer da Sessão / Info Extra */}
        {/* Footer Minimalista */}
        <div className="mt-12 flex flex-col items-center space-y-6">
          <a
            href="https://esquematizo.iadap.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-wine-dark text-white font-bold rounded-full shadow-lg hover:bg-wine-light hover:shadow-wine-dark/20 hover:-translate-y-0.5 transition-all duration-300"
          >
            ENTRAR NO PORTAL DO ALUNO
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  )
}
