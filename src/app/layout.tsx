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
    default: "IADAP - Academia de Ciências Jurídicas",
    template: "%s | IADAP"
  },
  description: "Cursos de extensão universitária, pós-graduação e livres para seu crescimento profissional. Certificação reconhecida e qualidade garantida.",
  keywords: ["cursos", "extensão universitária", "pós-graduação", "IADAP", "certificação", "educação", "desenvolvimento profissional"],
  authors: [{ name: "IADAP", url: "https://site.iadap.com.br" }],
  creator: "IADAP",
  publisher: "IADAP",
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
    title: "IADAP - Academia de Ciências Jurídicas",
    description: "Transforme sua carreira com nossos cursos de qualidade reconhecida",
    siteName: "IADAP",
    images: [
      {
        url: "https://site.iadap.com.br/og-image.png",
        width: 1200,
        height: 630,
        alt: "IADAP - Academia de Ciências Jurídicas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IADAP - Academia de Ciências Jurídicas",
    description: "Transforme sua carreira com nossos cursos de qualidade reconhecida",
    images: ["https://site.iadap.com.br/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
