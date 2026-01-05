'use client'

// Nova estrutura de componentes IADAP
import Hero from '@/components/Hero'
import AboutVideo from '@/components/AboutVideo'
import Highlights from '@/components/Highlights'
import Audiences from '@/components/Audiences'
import Platform from '@/components/Platform'
import StudySchemes from '@/components/StudySchemes'
import Guarantee from '@/components/Guarantee'
import CoursesCarouselContainer from '@/components/CoursesCarouselContainer'
import Contact from '@/components/Contact'
import WhatsAppFloat from '@/components/WhatsAppFloat'

export default function HomePage() {

  return (
    <div className="min-h-screen">
      {/* Seção 1 - Hero Principal */}
      <Hero />

      {/* Seção 2 - Conheça a IADAP */}
      <AboutVideo />

      {/* Seção 3 - Nossos Diferenciais */}
      <Highlights />

      {/* Seção 4 - Para Quem São Nossos Cursos */}
      <Audiences />

      {/* Seção 5 - Conheça Nossa Plataforma */}
      <Platform />

      {/* Seção - Esquemas de Estudo (Novo) */}
      <StudySchemes />

      {/* Seção 6 - Garantia de Satisfação */}
      <Guarantee />

      {/* Seção 7 - Nossos Cursos */}
      <CoursesCarouselContainer />

      {/* Seção 8 - Tire Suas Dúvidas */}
      <Contact />

      {/* WhatsApp Flutuante */}
      <WhatsAppFloat />
    </div>
  )
}

