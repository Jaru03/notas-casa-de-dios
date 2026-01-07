import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/src/lib/prisma'

// GET /api/songs/[songId]/sections/[sectionId]/lines/[lineId]/items/[itemId] - Obtener un item específico
export async function GET(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string; lineId: string; itemId: string } }
) {
  try {
    const item = await prisma.lineItem.findFirst({
      where: {
        id: params.itemId,
        line: {
          id: params.lineId,
          section: {
            id: params.sectionId,
            songId: params.songId
          }
        }
      }
    })

    if (!item) {
      return NextResponse.json(
        { error: 'Item no encontrado' },
        { status: 404 }
      )
    }

    return NextResponse.json(item)
  } catch (error) {
    console.error('Error obteniendo item:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// PUT /api/songs/[songId]/sections/[sectionId]/lines/[lineId]/items/[itemId] - Actualizar un item
export async function PUT(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string; lineId: string; itemId: string } }
) {
  try {
    const { chord, text } = await request.json()

    // Verificar que el item existe y pertenece a la línea/sección/canción correcta
    const existingItem = await prisma.lineItem.findFirst({
      where: {
        id: params.itemId,
        line: {
          id: params.lineId,
          section: {
            id: params.sectionId,
            songId: params.songId
          }
        }
      }
    })

    if (!existingItem) {
      return NextResponse.json(
        { error: 'Item no encontrado' },
        { status: 404 }
      )
    }

    // Actualizar el item
    const updatedItem = await prisma.lineItem.update({
      where: { id: params.itemId },
      data: {
        ...(chord !== undefined && { chord }),
        ...(text !== undefined && { text })
      }
    })

    return NextResponse.json(updatedItem)
  } catch (error) {
    console.error('Error actualizando item:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// DELETE /api/songs/[songId]/sections/[sectionId]/lines/[lineId]/items/[itemId] - Eliminar un item
export async function DELETE(
  request: NextRequest,
  { params }: { params: { songId: string; sectionId: string; lineId: string; itemId: string } }
) {
  try {
    // Verificar que el item existe y pertenece a la línea/sección/canción correcta
    const existingItem = await prisma.lineItem.findFirst({
      where: {
        id: params.itemId,
        line: {
          id: params.lineId,
          section: {
            id: params.sectionId,
            songId: params.songId
          }
        }
      }
    })

    if (!existingItem) {
      return NextResponse.json(
        { error: 'Item no encontrado' },
        { status: 404 }
      )
    }

    // Eliminar el item
    await prisma.lineItem.delete({
      where: { id: params.itemId }
    })

    return NextResponse.json({ message: 'Item eliminado exitosamente' })
  } catch (error) {
    console.error('Error eliminando item:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}