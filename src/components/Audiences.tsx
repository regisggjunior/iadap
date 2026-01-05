import Image from 'next/image'

const audiences = [
  {
    id: 1,
    title: 'Estudantes',
    description: 'Estudantes de direito em busca de conhecimento prático e diferencial competitivo no mercado',
    imageSrc: '/images/estudantes.jpg',
    imageAlt: 'Jovem estudante de direito estudando'
  },
  {
    id: 2,
    title: 'Recém-formados',
    description: 'Recém-formados querendo consolidar a prática e se preparar para os desafios profissionais',
    imageSrc: '/images/recemaprovados.jpg',
    imageAlt: 'Profissional jovem recém-formado'
  },
  {
    id: 3,
    title: 'Profissionais',
    description: 'Profissionais experientes buscando especialização e atualização constante',
    imageSrc: '/images/profissionais.jpg',
    imageAlt: 'Advogado experiente em ambiente profissional'
  }
]

export default function Audiences() {
  return (
    <section className="py-20 bg-wine-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gold mb-4">
            Para Quem São Nossos Cursos
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Oferecemos formação especializada para diferentes perfis profissionais
          </p>
        </div>
        
        {/* Grid 3 colunas */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {audiences.map((audience) => (
            <div 
              key={audience.id}
              className="text-center group cursor-pointer"
            >
              {/* Imagem circular */}
              <div className="relative w-52 h-52 mx-auto mb-6 overflow-hidden rounded-full shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Image
                  src={audience.imageSrc}
                  alt={audience.imageAlt}
                  width={208}
                  height={208}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Overlay sutil */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
              </div>
              
              {/* Conteúdo */}
              <h3 className="text-2xl font-bold text-gold mb-4 group-hover:text-white transition-colors">
                {audience.title}
              </h3>
              
              <p className="text-white/80 leading-relaxed max-w-sm mx-auto">
                {audience.description}
              </p>
              
              {/* Indicador visual */}
              <div className="w-12 h-1 bg-gold mx-auto mt-6 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}