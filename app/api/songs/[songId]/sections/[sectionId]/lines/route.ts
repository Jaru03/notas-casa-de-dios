import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/src/lib/prisma'

// GET /api/songs/[songId]/sections/[sectionId]/lines - Obtener líneas de una sección
export async function GET(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string } }
) {
  try {
    const lines = await prisma.line.findMany({
      where: { sectionId: params.sectionId },
      include: {
        items: true
      },
      orderBy: {
        createdAt: 'asc'
      }
    })

    return NextResponse.json(lines)
  } catch (error) {
    console.error('Error obteniendo líneas:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// POST /api/songs/[songId]/sections/[sectionId]/lines - Crear una nueva línea
export async function POST(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string } }
) {
  try {
    // Verificar que la sección existe y pertenece a la canción correcta
    const section = await prisma.section.findFirst({
      where: {
        id: params.sectionId,
        songId: params.songId
      }
    })

    if (!section) {
      return NextResponse.json(
        { error: 'Sección no encontrada o no pertenece a la canción especificada' },
        { status: 404 }
      )
    }

    // Crear la línea
    const newLine = await prisma.line.create({
      data: {
        sectionId: params.sectionId,
      },
      include: {
        items: true
      }
    })

    return NextResponse.json(newLine, { status: 201 })
  } catch (error) {
    console.error('Error creando línea:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}