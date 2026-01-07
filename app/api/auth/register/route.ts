import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/src/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const { name, lastName, userName, password } = await request.json()

    // Validar campos requeridos
    if (!name || !lastName || !userName || !password) {
      return NextResponse.json(
        { error: 'Todos los campos son requeridos' },
        { status: 400 }
      )
    }

    // Verificar si el usuario ya existe
    const existingUser = await prisma.user.findFirst({
      where: { userName }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'El nombre de usuario ya está registrado' },
        { status: 409 }
      )
    }

    // Hashear la contraseña
    const hashedPassword = await bcrypt.hash(password, 12)

    // Crear el usuario
    const newUser = await prisma.user.create({
      data: {
        name,
        lastName,
        userName,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        lastName: true,
        userName: true,
        createdAt: true,
      }
    })

    return NextResponse.json({
      message: 'Usuario registrado exitosamente',
      user: newUser
    }, { status: 201 })

  } catch (error) {
    console.error('Error en registro:', error)

    // Manejar errores específicos de Prisma
    if (error instanceof Error && error.message.includes('Unique constraint')) {
      return NextResponse.json(
        { error: 'El nombre de usuario ya está registrado' },
        { status: 409 }
      )
    }

    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
