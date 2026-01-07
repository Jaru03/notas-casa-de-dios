import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/src/lib/prisma'

// GET /api/songs/[songId]/sections/[sectionId]/lines/[lineId] - Obtener una línea específica
export async function GET(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string; lineId: string } }
) {
  try {
    const line = await prisma.line.findFirst({
      where: {
        id: params.lineId,
        section: {
          id: params.sectionId,
          songId: params.songId
        }
      },
      include: {
        items: true
      }
    })

    if (!line) {
      return NextResponse.json(
        { error: 'Línea no encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json(line)
  } catch (error) {
    console.error('Error obteniendo línea:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// PUT /api/songs/[songId]/sections/[sectionId]/lines/[lineId] - Actualizar una línea
export async function PUT(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string; lineId: string } }
) {
  try {
    // Verificar que la línea existe y pertenece a la sección/canción correcta
    const existingLine = await prisma.line.findFirst({
      where: {
        id: params.lineId,
        section: {
          id: params.sectionId,
          songId: params.songId
        }
      }
    })

    if (!existingLine) {
      return NextResponse.json(
        { error: 'Línea no encontrada' },
        { status: 404 }
      )
    }

    // Las líneas no tienen campos para actualizar, solo contienen items
    // Si se necesita actualizar algo, sería a través de los items
    return NextResponse.json({
      message: 'Línea encontrada, use los endpoints de items para actualizar contenido',
      line: existingLine
    })
  } catch (error) {
    console.error('Error actualizando línea:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// DELETE /api/songs/[songId]/sections/[sectionId]/lines/[lineId] - Eliminar una línea
export async function DELETE(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string; lineId: string } }
) {
  try {
    // Verificar que la línea existe y pertenece a la sección/canción correcta
    const existingLine = await prisma.line.findFirst({
      where: {
        id: params.lineId,
        section: {
          id: params.sectionId,
          songId: params.songId
        }
      }
    })

    if (!existingLine) {
      return NextResponse.json(
        { error: 'Línea no encontrada' },
        { status: 404 }
      )
    }

    // Eliminar la línea (los items se eliminan en cascada)
    await prisma.line.delete({
      where: { id: params.lineId }
    })

    return NextResponse.json({ message: 'Línea eliminada exitosamente' })
  } catch (error) {
    console.error('Error eliminando línea:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}