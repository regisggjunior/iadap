import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from '@/components/public/Header'
import Footer from '@/components/public/Footer'

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "IADAP - Educação Jurídica de Excelência | Academia de Ciências Jurídicas",
    template: "%s | IADAP"
  },
  description: "Transforme sua carreira jurídica com a IADAP. Cursos de pós-graduação, extensão e especialização com metodologia prática, corpo docente especializado e certificação reconhecida. Capacitação jurídica de excelência.",
  keywords: [
    "cursos direito",
    "pós-graduação jurídica", 
    "especialização direito",
    "educação jurídica",
    "IADAP",
    "academia de ciências jurídicas",
    "capacitação jurídica",
    "cursos para advogados",
    "formação jurídica",
    "certificação jurídica",
    "desenvolvimento profissional direito",
    "metodologia prática direito"
  ],
  authors: [{ name: "IADAP", url: "https://site.iadap.com.br" }],
  creator: "IADAP - Academia de Ciências Jurídicas",
  publisher: "IADAP",
  category: "Education",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://site.iadap.com.br",
    title: "IADAP - Educação Jurídica de Excelência",
    description: "Capacitação atualizada e prática do conceito às competências jurídicas necessárias à atuação qualificada e especializada. Metodologia prática, corpo docente especializado.",
    siteName: "IADAP - Academia de Ciências Jurídicas",
    images: [
      {
        url: "https://site.iadap.com.br/images/idealizadoras.png",
        width: 1200,
        height: 630,
        alt: "IADAP - Educação Jurídica de Excelência com metodologia prática",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IADAP - Educação Jurídica de Excelência",
    description: "Capacitação jurídica prática com corpo docente especializado e certificação reconhecida",
    images: ["https://site.iadap.com.br/images/idealizadoras.png"],
  },
  alternates: {
    canonical: "https://site.iadap.com.br",
  },
  other: {
    'theme-color': '#6C0F1A',
    'msapplication-TileColor': '#6C0F1A',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preload" as="image" href="/images/idealizadoras-compressed.webp" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1 pt-16">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
