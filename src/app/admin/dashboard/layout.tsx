import { checkAdminRole } from '../actions'
import { redirect } from 'next/navigation'
import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminHeader from '@/components/admin/AdminHeader'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Verificar se o usuário está logado e é admin
  const roleCheck = await checkAdminRole()
  
  if (!roleCheck.user) {
    redirect('/admin/login')
  }
  
  if (!roleCheck.isAdmin) {
    redirect('/admin/unauthorized')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      
      {/* Main Content */}
      <div className="lg:pl-64">
        <AdminHeader 
          user={{
            email: roleCheck.user.email,
            name: roleCheck.profile?.name
          }} 
        />
        
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}