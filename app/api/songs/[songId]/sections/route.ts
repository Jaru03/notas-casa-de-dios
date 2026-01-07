import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/src/lib/prisma'

// GET /api/songs/[songId]/sections - Obtener secciones de una canción
export async function GET(
  request: NextRequest,
  { params }: { params: { songId: string } }
) {
  try {
    const sections = await prisma.section.findMany({
      where: { songId: params.songId },
      include: {
        lines: {
          include: {
            items: true
          },
          orderBy: {
            createdAt: 'asc'
          }
        }
      },
      orderBy: {
        createdAt: 'asc'
      }
    })

    return NextResponse.json(sections)
  } catch (error) {
    console.error('Error obteniendo secciones:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// POST /api/songs/[songId]/sections - Crear una nueva sección
export async function POST(
  request: NextRequest,
  { params }: { params: { songId: string } }
) {
  try {
    const { type } = await request.json()

    // Validar campos requeridos
    if (!type) {
      return NextResponse.json(
        { error: 'Tipo de sección es requerido' },
        { status: 400 }
      )
    }

    // Verificar que la canción existe
    const song = await prisma.song.findUnique({
      where: { id: params.songId }
    })

    if (!song) {
      return NextResponse.json(
        { error: 'Canción no encontrada' },
        { status: 404 }
      )
    }

    // Crear la sección
    const newSection = await prisma.section.create({
      data: {
        type,
        songId: params.songId,
      },
      include: {
        lines: {
          include: {
            items: true
          }
        }
      }
    })

    return NextResponse.json(newSection, { status: 201 })
  } catch (error) {
    console.error('Error creando sección:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}