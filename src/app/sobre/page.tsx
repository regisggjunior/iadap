export default function SobrePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Sobre o IADAP
          </h1>
          <p className="text-xl text-gray-600">
            Instituto de Aperfeiçoamento e Desenvolvimento em Administração Pública
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Nossa Missão</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            O IADAP tem como missão promover o desenvolvimento e aperfeiçoamento de profissionais 
            da administração pública, oferecendo cursos especializados e de alta qualidade que 
            contribuem para a modernização e eficiência do serviço público.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Nossos Valores</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Excelência</h3>
              <p className="text-blue-800 text-sm">
                Comprometimento com a qualidade em todos os nossos cursos
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">Inovação</h3>
              <p className="text-green-800 text-sm">
                Metodologias modernas e atualizadas para o ensino
              </p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">Impacto</h3>
              <p className="text-purple-800 text-sm">
                Transformação real na gestão pública
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <a 
            href="/" 
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            ← Voltar ao Início
          </a>
        </div>
      </div>
    </div>
  )
}