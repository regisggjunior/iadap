export default function AboutVideo() {
  return (
    <section className="py-20 bg-beige-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-wine-dark mb-4">
            Conheça o IADAP
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Somos uma instituição de ensino dedicada à formação jurídica de excelência, 
            com metodologia inovadora e corpo docente altamente qualificado para 
            preparar os profissionais do futuro.
          </p>
        </div>
        
        {/* Container do Vídeo */}
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/0Ly5lMxuaVY?rel=0&modestbranding=1&showinfo=0"
              title="IADAP - Conheça Nossa História e Metodologia"
              className="w-full h-full"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}