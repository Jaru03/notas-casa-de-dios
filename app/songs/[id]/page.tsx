'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useSong } from '@/src/hooks/useQuery'
import { createSection, createLine, createLineItem } from '@/app/actions/songs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Plus, Music, FileText, Hash, Type } from 'lucide-react'
import type { SectionResponse, LineResponse, LineItemResponse } from '@/src/types'

export default function SongDetailPage() {
  const params = useParams()
  const songId = params.id as string
  const { data: song, isLoading, error } = useSong(songId)

  const [isCreatingSection, setIsCreatingSection] = useState(false)
  const [selectedSection, setSelectedSection] = useState<string | null>(null)
  const [isCreatingLine, setIsCreatingLine] = useState(false)
  const [selectedLine, setSelectedLine] = useState<string | null>(null)
  const [isCreatingItem, setIsCreatingItem] = useState(false)

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando canción...</p>
        </div>
      </div>
    )
  }

  if (error || !song) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error al cargar la canción</p>
          <p className="text-gray-600 mt-2">{error?.message}</p>
          <Link href="/songs">
            <Button className="mt-4">Volver a canciones</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/songs">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Music className="h-8 w-8" />
                {song.title}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Clave: {song.baseKey} • Preparada por {song.creator.name} {song.creator.lastName}
              </p>
            </div>
          </div>
          <Button
            onClick={() => setIsCreatingSection(true)}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Nueva Sección
          </Button>
        </div>

        {/* Create Section Modal */}
        {isCreatingSection && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Crear Nueva Sección</CardTitle>
                <CardDescription>
                  Elige el tipo de sección musical para la adoración
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form action={createSection.bind(null, songId)} className="space-y-4">
                  <div>
                    <Label htmlFor="sectionType">Tipo de Sección</Label>
                    <select
                      id="sectionType"
                      name="type"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="Intro">Intro</option>
                      <option value="Verse">Verso</option>
                      <option value="PreChorus">Pre-Estribillo</option>
                      <option value="Chorus">Estribillo</option>
                      <option value="PostChorus">Post-Estribillo</option>
                      <option value="Bridge">Puente</option>
                      <option value="Interlude">Interludio</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button type="submit" className="flex-1">
                      Crear Sección
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsCreatingSection(false)}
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

        {/* Song Content */}
        <div className="space-y-6">
          {song.sections && song.sections.length > 0 ? (
            song.sections.map((section: SectionResponse) => (
              <Card key={section.id} className="w-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      {section.type}
                    </CardTitle>
                    <Button
                      size="sm"
                      onClick={() => {
                        setSelectedSection(section.id)
                        setIsCreatingLine(true)
                      }}
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Nueva Línea
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {section.lines && section.lines.length > 0 ? (
                    <div className="space-y-4">
                      {section.lines.map((line: LineResponse) => (
                        <div key={line.id} className="border-l-4 border-blue-500 pl-4 py-2">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                              Línea {(section.lines?.indexOf(line) ?? -1) + 1}
                            </span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedLine(line.id)
                                setIsCreatingItem(true)
                              }}
                            >
                              <Plus className="h-3 w-3 mr-1" />
                              Agregar
                            </Button>
                          </div>

                          {line.items && line.items.length > 0 ? (
                            <div className="space-y-1">
                              {line.items.map((item: LineItemResponse) => (
                                <div key={item.id} className="flex items-center gap-4 text-sm">
                                  {item.chord && (
                                    <span className="font-mono bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded text-blue-800 dark:text-blue-200">
                                      {item.chord}
                                    </span>
                                  )}
                                  {item.text && (
                                    <span className="text-gray-900 dark:text-gray-100">
                                      {item.text}
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-gray-500 italic text-sm">
                              Esta línea no tiene contenido aún
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">
                      Esta sección no tiene líneas aún
                    </p>
                  )}
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-12">
              <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No hay secciones aún
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Crea secciones para empezar a escribir tu canción
              </p>
              <Button onClick={() => setIsCreatingSection(true)}>
                Crear Primera Sección
              </Button>
            </div>
          )}
        </div>

        {/* Create Line Modal */}
        {isCreatingLine && selectedSection && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Crear Nueva Línea</CardTitle>
                <CardDescription>
                  Agrega una línea musical a esta sección de adoración
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Se creará una línea vacía que podrás llenar con acordes y texto.
                  </p>

                  <div className="flex gap-2 pt-4">
                    <Button
                      onClick={() => createLine(songId, selectedSection)}
                      className="flex-1"
                    >
                      Crear Línea
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsCreatingLine(false)
                        setSelectedSection(null)
                      }}
                      className="flex-1"
                    >
                      Cancelar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Create Item Modal */}
        {isCreatingItem && selectedLine && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Agregar Contenido</CardTitle>
                <CardDescription>
                  Agrega acordes y/o texto a esta línea
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form action={createLineItem.bind(null, songId, selectedSection || '', selectedLine)} className="space-y-4">
                  <div>
                    <Label htmlFor="chord">Acorde (opcional)</Label>
                    <Input
                      id="chord"
                      name="chord"
                      placeholder="Ej: C, Dm, G7"
                    />
                  </div>

                  <div>
                    <Label htmlFor="text">Texto (opcional)</Label>
                    <Input
                      id="text"
                      name="text"
                      placeholder="Letra para la adoración congregacional"
                    />
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button type="submit" className="flex-1">
                      Agregar
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsCreatingItem(false)
                        setSelectedLine(null)
                      }}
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
      </div>
    </div>
  )
}