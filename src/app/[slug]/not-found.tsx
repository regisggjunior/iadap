export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-lg text-center">
        <div className="mb-8">
          <div className="text-8xl font-bold text-blue-600 mb-4">404</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Página Não Encontrada</h1>
          <p className="text-lg text-gray-600">
            A página que você está procurando não existe ou foi removida.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">O que você pode fazer?</h2>
          <div className="space-y-3 text-sm text-gray-600 text-left">
            <p>• Verificar se a URL está correta</p>
            <p>• Voltar para a página inicial</p>
            <p>• Procurar pelo conteúdo desejado</p>
            <p>• Explorar nossos cursos disponíveis</p>
          </div>
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Sugestão:</strong> Que tal conhecer nossos cursos de qualidade? 
              Temos diversas opções para o seu crescimento profissional.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Links Rápidos</h3>
          <div className="grid grid-cols-1 gap-3">
            <a 
              className="p-3 text-left border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
              href="/"
            >
              <div className="font-medium text-gray-900">Página Inicial</div>
              <div className="text-sm text-gray-600">Voltar ao início do site</div>
            </a>
            <a 
              className="p-3 text-left border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
              href="/#cursos"
            >
              <div className="font-medium text-gray-900">Nossos Cursos</div>
              <div className="text-sm text-gray-600">Explore todos os cursos disponíveis</div>
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/">
            <button className="justify-center rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 px-4 py-2 text-sm w-full sm:w-auto flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-house w-4 h-4"
                aria-hidden="true"
              >
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              </svg>
              Página Inicial
            </button>
          </a>
          <a 
            href="/#cursos" 
            className="inline-flex items-center justify-center rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-blue-500 px-4 py-2 text-sm w-full sm:w-auto"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-left w-4 h-4 mr-2"
              aria-hidden="true"
            >
              <path d="m12 19-7-7 7-7"></path>
              <path d="M19 12H5"></path>
            </svg>
            Ver Cursos
          </a>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          <p>Não encontrou o que procurava?</p>
          <p className="mt-1">
            <a 
              href="mailto:contato@iadap.com.br?subject=Página não encontrada" 
              className="text-blue-600 hover:underline"
            >
              Entre em contato conosco
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}