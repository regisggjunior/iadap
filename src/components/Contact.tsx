import { Button } from '@/components/ui/Button'
import { MessageCircle, Phone, Mail } from 'lucide-react'

export default function Contact() {
  const whatsappNumber = '5511999999999' // Substituir pelo número real
  const whatsappMessage = encodeURIComponent(
    'Olá! Gostaria de saber mais informações sobre os cursos da IADAP.'
  )
  
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Conteúdo principal */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-wine-dark mb-6">
            Tire Suas Dúvidas
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Nossa equipe está pronta para esclarecer suas dúvidas sobre cursos, matrículas e metodologia. Fale conosco agora!
          </p>
          
          
          {/* Informações de contato */}
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-wine-dark/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Phone className="w-6 h-6 text-wine-dark" />
              </div>
              <h3 className="font-semibold mb-1 text-wine-dark">Telefone</h3>
              <p className="text-gray-600 text-sm">(11) 9999-9999</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-wine-dark/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Mail className="w-6 h-6 text-wine-dark" />
              </div>
              <h3 className="font-semibold mb-1 text-wine-dark">Email</h3>
              <p className="text-gray-600 text-sm">contato@iadap.com.br</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-whatsapp/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <MessageCircle className="w-6 h-6 text-whatsapp" />
              </div>
              <h3 className="font-semibold mb-1 text-whatsapp">WhatsApp</h3>
              <p className="text-gray-600 text-sm">Atendimento rápido</p>
            </div>
          </div>
          
        </div>
        
        {/* Elementos decorativos */}
        <div className="absolute left-10 top-1/3 opacity-10">
          <div className="w-32 h-32 border-2 border-wine-dark rounded-full"></div>
        </div>
        <div className="absolute right-10 bottom-1/3 opacity-10">
          <div className="w-24 h-24 border-2 border-gold rounded-full"></div>
        </div>
        
        {/* Bolhas flutuantes */}
        <div className="absolute top-20 left-1/4 w-4 h-4 bg-wine-dark/10 rounded-full animate-bounce"></div>
        <div className="absolute bottom-32 right-1/3 w-6 h-6 bg-gold/20 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-whatsapp/20 rounded-full animate-bounce delay-500"></div>
      </div>
    </section>
  )
}