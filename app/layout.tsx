import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import '@/styles/globals.css'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { AuthProvider } from '@/components/providers/AuthProvider'
import { ThemeProvider } from '@/components/ui/ThemeProvider'
import { Shell } from '@/components/layout/Shell'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Random Music Tools',
    template: '%s | Random Music Tools',
  },
  description: 'Herramientas musicales interactivas: afinador, metrónomo, acordes y más',
  keywords: ['música', 'acordes', 'metrónomo', 'afinador', 'escalas', 'guitarra'],
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)

  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <AuthProvider session={session}>
          <ThemeProvider>
            <Shell>{children}</Shell>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
