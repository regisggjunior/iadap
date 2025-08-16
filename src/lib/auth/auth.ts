import { NextAuthOptions, getServerSession } from 'next-auth'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcryptjs from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          const user = await prisma.user.findUnique({
            where: {
              email: credentials.email
            }
          })

          if (!user) {
            return null
          }

          // Verificar senha hasheada ou senha padrão para compatibilidade
          if (user.password) {
            // Senha hasheada
            const passwordMatch = await bcryptjs.compare(credentials.password, user.password)
            if (passwordMatch) {
              return {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
              }
            }
          } else if (credentials.password === 'admin123' && user.role === 'admin') {
            // Fallback para senha padrão (admin inicial)
            return {
              id: user.id,
              email: user.email,
              name: user.name,
              role: user.role,
            }
          }

          return null
        } catch (error) {
          console.error('Auth error:', error)
          return null
        }
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!
        session.user.role = token.role as string
      }
      return session
    }
  },
  pages: {
    signIn: '/admin/login',
  }
}

export async function getServerSessionData() {
  return await getServerSession(authOptions)
}

export async function checkAdminRole() {
  try {
    const session = await getServerSessionData()
    
    if (!session?.user?.id) {
      return { isAdmin: false, user: null, profile: null }
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id }
    })

    if (!user) {
      return { isAdmin: false, user: null, profile: null }
    }

    return {
      isAdmin: user.role === 'admin',
      user: session.user,
      profile: user
    }
  } catch (error) {
    console.error('Erro ao verificar role admin:', error)
    return { isAdmin: false, user: null, profile: null }
  }
}