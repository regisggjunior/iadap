import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin - IADAP',
  description: 'Sistema de administração do IADAP',
  robots: 'noindex, nofollow', // Não indexar páginas admin
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {children}
    </div>
  )
}