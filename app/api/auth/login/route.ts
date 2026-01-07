import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/src/lib/prisma'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export async function POST(request: NextRequest) {
  try {
    const { userName, password } = await request.json()

    // Validar campos requeridos
    if (!userName || !password) {
      return NextResponse.json(
        { error: 'Nombre de usuario y contraseña son requeridos' },
        { status: 400 }
      )
    }

    // Buscar usuario por userName
    const user = await prisma.user.findFirst({
      where: { userName },
      select: {
        id: true,
        name: true,
        lastName: true,
        userName: true,
        password: true,
        createdAt: true,
      }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Credenciales inválidas' },
        { status: 401 }
      )
    }

    // Verificar contraseña
    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Credenciales inválidas' },
        { status: 401 }
      )
    }

    // Generar JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        userName: user.userName,
        name: user.name,
        lastName: user.lastName
      },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '7d' }
    )

    // Crear respuesta sin el password
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json({
      message: 'Login exitoso',
      user: userWithoutPassword,
      token
    })

  } catch (error) {
    console.error('Error en login:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
