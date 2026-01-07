'use server'

import { revalidatePath } from 'next/cache'
import prisma from '@/src/lib/prisma'
import { redirect } from 'next/navigation'
import { SectionType } from '@/app/generated/prisma/enums'
import type { CreateSongData, CreateSectionData, CreateLineItemData } from '@/src/types'

// Server Actions para Songs
export async function createSong(formData: FormData) {
  const title = formData.get('title') as string
  const baseKey = formData.get('baseKey') as string
  const creatorId = formData.get('creatorId') as string

  // Validación básica
  if (!title) {
    throw new Error('El título es requerido')
  }

  if (!creatorId) {
    throw new Error('Debes iniciar sesión para crear canciones')
  }

  await prisma.song.create({
    data: {
      title,
      baseKey: baseKey , // Convertir string vacío a undefined
      creatorId,
    },
  })

  revalidatePath('/songs')
  redirect('/songs')
}

export async function updateSong(id: string, formData: FormData) {
  const title = formData.get('title') as string
  const baseKey = formData.get('baseKey') as string

  try {
    await prisma.song.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(baseKey && { baseKey }),
      },
    })

    revalidatePath('/songs')
    revalidatePath(`/songs/${id}`)
  } catch (error) {
    throw new Error('Error actualizando canción')
  }
}

export async function deleteSong(id: string) {
  try {
    await prisma.song.delete({
      where: { id },
    })

    revalidatePath('/songs')
    redirect('/songs')
  } catch (error) {
    throw new Error('Error eliminando canción')
  }
}

// Server Actions para Sections
export async function createSection(songId: string, formData: FormData) {
  const typeValue = formData.get('type') as string

  if (!typeValue) {
    throw new Error('Tipo de sección es requerido')
  }

  // Validar que el tipo sea válido
  const validTypes = Object.values(SectionType)
  if (!validTypes.includes(typeValue as SectionType)) {
    throw new Error('Tipo de sección inválido')
  }

  try {
    await prisma.section.create({
      data: {
        type: typeValue as SectionType,
        songId,
      },
    })

    revalidatePath(`/songs/${songId}`)
  } catch (error) {
    throw new Error('Error creando sección')
  }
}

export async function updateSection(songId: string, sectionId: string, formData: FormData) {
  const typeValue = formData.get('type') as string

  try {
    await prisma.section.update({
      where: { id: sectionId },
      data: {
        ...(typeValue && { type: typeValue as SectionType })
      },
    })

    revalidatePath(`/songs/${songId}`)
  } catch (error) {
    throw new Error('Error actualizando sección')
  }
}

export async function deleteSection(songId: string, sectionId: string) {
  try {
    await prisma.section.delete({
      where: { id: sectionId },
    })

    revalidatePath(`/songs/${songId}`)
  } catch (error) {
    throw new Error('Error eliminando sección')
  }
}

// Server Actions para Lines
export async function createLine(songId: string, sectionId: string) {
  try {
    await prisma.line.create({
      data: {
        sectionId,
      },
    })

    revalidatePath(`/songs/${songId}`)
  } catch (error) {
    throw new Error('Error creando línea')
  }
}

// Server Actions para LineItems
export async function createLineItem(songId: string, sectionId: string, lineId: string, formData: FormData) {
  const chord = formData.get('chord') as string
  const text = formData.get('text') as string

  try {
    await prisma.lineItem.create({
      data: {
        lineId,
        chord: chord || null,
        text: text || null,
      },
    })

    revalidatePath(`/songs/${songId}`)
  } catch (error) {
    throw new Error('Error creando item de línea')
  }
}
