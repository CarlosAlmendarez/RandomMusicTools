import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import type { DrumConfigData } from '@/types'

// GET /api/drum-config — devuelve la configuración guardada del usuario autenticado
export async function GET() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  const config = await prisma.drumConfig.findUnique({
    where: { userId: session.user.id },
  })

  // Si no tiene config guardada, devolvemos los defaults
  return NextResponse.json(
    config ?? { bpm: 120, kit: 'rock', pattern: null }
  )
}

// POST /api/drum-config — guarda / actualiza la configuración del usuario
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  let body: Partial<DrumConfigData>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Body inválido' }, { status: 400 })
  }

  const { bpm, kit, pattern } = body

  // Validación básica
  if (bpm !== undefined && (bpm < 20 || bpm > 300)) {
    return NextResponse.json({ error: 'BPM fuera de rango (20–300)' }, { status: 422 })
  }

  const config = await prisma.drumConfig.upsert({
    where:  { userId: session.user.id },
    create: { userId: session.user.id, bpm: bpm ?? 120, kit: kit ?? 'rock', pattern: pattern ?? null },
    update: {
      ...(bpm    !== undefined && { bpm }),
      ...(kit    !== undefined && { kit }),
      ...(pattern !== undefined && { pattern }),
    },
  })

  return NextResponse.json(config)
}
