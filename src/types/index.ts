export interface User {
  id: string
  email: string
  name?: string
  role: 'admin' | 'user'
  createdAt: Date
  updatedAt: Date
}

export interface Course {
  id: string
  title: string
  description: string
  price: number
  duration: string
  level: 'iniciante' | 'intermediario' | 'avancado'
  category: string
  image?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Page {
  id: string
  title: string
  slug: string
  content: string
  isPublished: boolean
  metaTitle?: string
  metaDescription?: string
  createdAt: Date
  updatedAt: Date
}

export interface AuthState {
  user: User | null
  loading: boolean
}

export interface DatabaseTables {
  users: User
  courses: Course
  pages: Page
}