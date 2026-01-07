import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/src/lib/prisma'

// GET /api/songs/[songId]/sections/[sectionId] - Obtener una sección específica
export async function GET(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string } }
) {
  try {
    const section = await prisma.section.findFirst({
      where: {
        id: params.sectionId,
        songId: params.songId
      },
      include: {
        lines: {
          include: {
            items: true
          },
          orderBy: {
            createdAt: 'asc'
          }
        }
      }
    })

    if (!section) {
      return NextResponse.json(
        { error: 'Sección no encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json(section)
  } catch (error) {
    console.error('Error obteniendo sección:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// PUT /api/songs/[songId]/sections/[sectionId] - Actualizar una sección
export async function PUT(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string } }
) {
  try {
    const { type } = await request.json()

    // Verificar que la sección existe y pertenece a la canción
    const existingSection = await prisma.section.findFirst({
      where: {
        id: params.sectionId,
        songId: params.songId
      }
    })

    if (!existingSection) {
      return NextResponse.json(
        { error: 'Sección no encontrada' },
        { status: 404 }
      )
    }

    // Actualizar la sección
    const updatedSection = await prisma.section.update({
      where: { id: params.sectionId },
      data: {
        ...(type && { type })
      },
      include: {
        lines: {
          include: {
            items: true
          }
        }
      }
    })

    return NextResponse.json(updatedSection)
  } catch (error) {
    console.error('Error actualizando sección:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// DELETE /api/songs/[songId]/sections/[sectionId] - Eliminar una sección
export async function DELETE(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string } }
) {
  try {
    // Verificar que la sección existe y pertenece a la canción
    const existingSection = await prisma.section.findFirst({
      where: {
        id: params.sectionId,
        songId: params.songId
      }
    })

    if (!existingSection) {
      return NextResponse.json(
        { error: 'Sección no encontrada' },
        { status: 404 }
      )
    }

    // Eliminar la sección (las líneas e items se eliminan en cascada)
    await prisma.section.delete({
      where: { id: params.sectionId }
    })

    return NextResponse.json({ message: 'Sección eliminada exitosamente' })
  } catch (error) {
    console.error('Error eliminando sección:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}