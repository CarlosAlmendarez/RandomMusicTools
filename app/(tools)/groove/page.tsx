import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { GrooveClient } from './GrooveClient'
import type { DrumConfigData } from '@/types'

export default async function GroovePage() {
  const session = await getServerSession(authOptions)

  let savedConfig: DrumConfigData | null = null
  if (session?.user?.id) {
    const row = await prisma.drumConfig.findUnique({ where: { userId: session.user.id } })
    if (row) {
      savedConfig = {
        bpm:     row.bpm,
        kit:     row.kit as DrumConfigData['kit'],
        pattern: row.pattern as DrumConfigData['pattern'],
      }
    }
  }

  return <GrooveClient initialConfig={savedConfig} isAuthenticated={!!session} />
}
