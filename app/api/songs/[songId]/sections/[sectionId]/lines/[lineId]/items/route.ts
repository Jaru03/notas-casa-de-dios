import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/src/lib/prisma'

// GET /api/songs/[songId]/sections/[sectionId]/lines/[lineId]/items - Obtener items de una línea
export async function GET(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string; lineId: string } }
) {
  try {
    const items = await prisma.lineItem.findMany({
      where: { lineId: params.lineId },
      orderBy: {
        createdAt: 'asc'
      }
    })

    return NextResponse.json(items)
  } catch (error) {
    console.error('Error obteniendo items de línea:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// POST /api/songs/[songId]/sections/[sectionId]/lines/[lineId]/items - Crear un nuevo item
export async function POST(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string; lineId: string } }
) {
  try {
    const { chord, text } = await request.json()

    // Verificar que la línea existe y pertenece a la sección y canción correctas
    const line = await prisma.line.findFirst({
      where: {
        id: params.lineId,
        section: {
          id: params.sectionId,
          songId: params.songId
        }
      }
    })

    if (!line) {
      return NextResponse.json(
        { error: 'Línea no encontrada o no pertenece a la sección/canción especificada' },
        { status: 404 }
      )
    }

    // Crear el item
    const newItem = await prisma.lineItem.create({
      data: {
        lineId: params.lineId,
        chord: chord || null,
        text: text || null,
      }
    })

    return NextResponse.json(newItem, { status: 201 })
  } catch (error) {
    console.error('Error creando item de línea:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}