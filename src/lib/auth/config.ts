import { NextAuthOptions } from 'next-auth'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcryptjs from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'Email e Senha',
      credentials: {
        email: { 
          label: 'Email', 
          type: 'email',
          placeholder: 'seu@email.com'
        },
        password: { 
          label: 'Senha', 
          type: 'password',
          placeholder: 'Sua senha'
        }
      },
      
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email }
          })

          if (!user) {
            return null
          }

          // Verificar senha hasheada ou senha padrão para compatibilidade
          if (user.password) {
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
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 horas
    updateAge: 60 * 60, // Atualizar a cada hora
  },

  jwt: {
    secret: process.env.NEXTAUTH_SECRET || 'iadap-jwt-secret-key',
    maxAge: 24 * 60 * 60, // 24 horas
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.id = user.id
      }
      return token
    },
    
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },

    async redirect({ url, baseUrl }) {
      // Redirecionar para dashboard após login
      if (url.startsWith('/admin/login')) {
        return `${baseUrl}/admin/dashboard`
      }
      return url.startsWith(baseUrl) ? url : baseUrl
    }
  },

  pages: {
    signIn: '/admin/login',
    signOut: '/admin/login',
    error: '/admin/login',
  },

  events: {
    async signIn({ user }) {
      console.log(`✅ Login bem-sucedido: ${user.email}`)
    },
    async signOut({ token }) {
      console.log(`✅ Logout: ${token?.email}`)
    }
  },

  debug: process.env.NODE_ENV === 'development',
}