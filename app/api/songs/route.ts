import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/src/lib/prisma'

// GET /api/songs - Obtener todas las canciones
export async function GET() {
  try {
    const songs = await prisma.song.findMany({
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            lastName: true,
            userName: true,
          }
        },
        sections: {
          include: {
            lines: {
              include: {
                items: true
              }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(songs)
  } catch (error) {
    console.error('Error obteniendo canciones:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// POST /api/songs - Crear una nueva canción
export async function POST(request: NextRequest) {
  try {
    const { title, baseKey, creatorId } = await request.json()

    // Validar campos requeridos
    if (!title || !creatorId) {
      return NextResponse.json(
        { error: 'Título e ID del creador son requeridos' },
        { status: 400 }
      )
    }

    // Verificar que el creador existe
    const creator = await prisma.user.findUnique({
      where: { id: creatorId }
    })

    if (!creator) {
      return NextResponse.json(
        { error: 'Creador no encontrado' },
        { status: 404 }
      )
    }

    // Crear la canción
    const newSong = await prisma.song.create({
      data: {
        title,
        baseKey,
        creatorId,
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            lastName: true,
            userName: true,
          }
        }
      }
    })

    return NextResponse.json(newSong, { status: 201 })
  } catch (error) {
    console.error('Error creando canción:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}