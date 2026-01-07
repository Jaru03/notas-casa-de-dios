import { useMutation, useQuery } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import type { RegisterForm, LoginForm, CreateSongData, CreateSectionData, CreateLineItemData } from '@/src/types'

// Hook específico para login usando axios con navegación
export const useLogin = () => {
  const router = useRouter()

  return useMutation({
    mutationFn: async (data: LoginForm) => {
      const response = await axios.post('/api/auth/login', data)
      return response.data
    },
    onSuccess: (data) => {
      // Guardar token en localStorage
      localStorage.setItem('token', data.token)
      // Navegar al dashboard después del login exitoso
      router.push('/songs')
    },
    onError: (error: Error) => {
      console.error("Error en login:", error)
    },
  })
}

// Hooks para Songs
export const useSongs = () => {
  return useQuery({
    queryKey: ['songs'],
    queryFn: async () => {
      const response = await axios.get('/api/songs')
      return response.data
    },
  })
}

export const useSong = (id: string) => {
  return useQuery({
    queryKey: ['song', id],
    queryFn: async () => {
      const response = await axios.get(`/api/songs/${id}`)
      return response.data
    },
    enabled: !!id,
  })
}

// Hook específico para registro usando axios con navegación
export const useRegister = () => {
  const router = useRouter()

  return useMutation({
    mutationFn: async (data: RegisterForm) => {
      const response = await axios.post('/api/auth/register', data)
      return response.data
    },
    onSuccess: () => {
      // Navegar a login después del registro exitoso
      router.push('/login')
    },
    onError: (error: Error) => {
      console.error("Error en registro:", error)
    },
  })
}

// Hook para obtener usuario actual
export const useCurrentUser = () => {
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: async () => {
      // Obtener token del localStorage
      const token = localStorage.getItem('token')
      if (!token) return null

      // Decodificar token básico (en producción usar una librería como jsonwebtoken)
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        return {
          id: payload.userId,
          userName: payload.userName,
          name: payload.name,
          lastName: payload.lastName
        }
      } catch (error) {
        console.error('Error decodificando token:', error)
        return null
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutos
  })
}

