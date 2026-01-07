import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/src/lib/prisma'

// GET /api/songs/[songId] - Obtener una canción específica
export async function GET(
  request: NextRequest,
  { params }: { params: { songId: string } }
) {
  try {
    const song = await prisma.song.findUnique({
      where: { id: params.songId },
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
              },
              orderBy: {
                createdAt: 'asc'
              }
            }
          },
          orderBy: {
            createdAt: 'asc'
          }
        }
      }
    })

    if (!song) {
      return NextResponse.json(
        { error: 'Canción no encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json(song)
  } catch (error) {
    console.error('Error obteniendo canción:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// PUT /api/songs/[songId] - Actualizar una canción
export async function PUT(
  request: NextRequest,
  { params }: { params: { songId: string } }
) {
  try {
    const { title, baseKey } = await request.json()

    // Verificar que la canción existe
    const existingSong = await prisma.song.findUnique({
      where: { id: params.songId }
    })

    if (!existingSong) {
      return NextResponse.json(
        { error: 'Canción no encontrada' },
        { status: 404 }
      )
    }

    // Actualizar la canción
    const updatedSong = await prisma.song.update({
      where: { id: params.songId },
      data: {
        ...(title && { title }),
        ...(baseKey && { baseKey }),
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

    return NextResponse.json(updatedSong)
  } catch (error) {
    console.error('Error actualizando canción:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// DELETE /api/songs/[songId] - Eliminar una canción
export async function DELETE(
  request: NextRequest,
  { params }: { params: { songId: string } }
) {
  try {
    // Verificar que la canción existe
    const existingSong = await prisma.song.findUnique({
      where: { id: params.songId }
    })

    if (!existingSong) {
      return NextResponse.json(
        { error: 'Canción no encontrada' },
        { status: 404 }
      )
    }

    // Eliminar la canción (las secciones, líneas e items se eliminan en cascada)
    await prisma.song.delete({
      where: { id: params.songId }
    })

    return NextResponse.json({ message: 'Canción eliminada exitosamente' })
  } catch (error) {
    console.error('Error eliminando canción:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}