
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSongs, useCurrentUser } from '@/src/hooks/useQuery'
import { createSong } from '@/app/actions/songs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Music, User } from 'lucide-react'
import type { SongResponse } from '@/src/types'

export default function SongsPage() {
  const { data: songs, isLoading, error } = useSongs()
  const { data: currentUser } = useCurrentUser()
  const [isCreating, setIsCreating] = useState(false)

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando canciones...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error al cargar canciones</p>
          <p className="text-gray-600 mt-2">{error.message}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Music className="h-8 w-8" />
              Canciones de Adoración
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Gestiona las canciones para la adoración congregacional
            </p>
          </div>
          {currentUser ? (
            <Button
              onClick={() => setIsCreating(true)}
              className="flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Nueva Canción
            </Button>
          ) : (
            <Link href="/login">
              <Button className="flex items-center gap-2">
                Iniciar Sesión
              </Button>
            </Link>
          )}
        </div>

        {/* Create Song Modal */}
        {isCreating && currentUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Crear Nueva Canción</CardTitle>
                <CardDescription>
                  Prepara una nueva canción para la adoración congregacional
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form action={createSong} className="space-y-4">
                  <input type="hidden" name="creatorId" value={currentUser.id} />

                  <div>
                    <Label htmlFor="title">Título</Label>
                    <Input
                      id="title"
                      name="title"
                      placeholder="Ingresa el título de la canción"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="baseKey">Clave Base (opcional)</Label>
                    <Input
                      id="baseKey"
                      name="baseKey"
                      placeholder="Ej: C, D, G, Am (puedes agregarlo después)"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Puedes definir el tono después de crear la canción
                    </p>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button type="submit" className="flex-1">
                      Crear Canción
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsCreating(false)}
                      className="flex-1"
                    >
                      Cancelar
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Songs Grid */}
        {songs && songs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {songs.map((song: SongResponse) => (
              <Card key={song.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="truncate">{song.title}</span>
                    <Music className="h-5 w-5 text-blue-600 flex-shrink-0" />
                  </CardTitle>
                  <CardDescription>
                    {song.baseKey ? `Clave: ${song.baseKey}` : 'Sin clave definida'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {song.creator.name} {song.creator.lastName}
                    </div>
                    <span>{song.sections?.length || 0} secciones</span>
                  </div>

                  <Link href={`/songs/${song.id}`}>
                    <Button className="w-full">
                      Ver Canción
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Music className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No tienes canciones aún
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Crea tu primera canción para empezar a componer
            </p>
            {currentUser ? (
              <Button onClick={() => setIsCreating(true)} className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Crear Primera Canción
              </Button>
            ) : (
              <Link href="/login">
                <Button className="flex items-center gap-2">
                  Iniciar Sesión para Crear Canciones
                </Button>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
