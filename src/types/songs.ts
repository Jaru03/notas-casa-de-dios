// Tipos para Songs y entidades relacionadas
export type CreateSongData = {
  title: string
  baseKey?: string  // Opcional inicialmente
  creatorId: string
}

export type CreateSectionData = {
  type: string
}

export type CreateLineItemData = {
  chord?: string
  text?: string
}

// Tipos para respuestas de la API
export type SongResponse = {
  id: string
  title: string
  baseKey?: string | null  // Opcional inicialmente
  creatorId: string
  createdAt: string
  updatedAt: string
  creator: {
    id: string
    name: string
    lastName: string
    userName: string
  }
  sections?: SectionResponse[]
}

export type SectionResponse = {
  id: string
  type: string
  songId: string
  createdAt: string
  updatedAt: string
  lines?: LineResponse[]
}

export type LineResponse = {
  id: string
  sectionId: string
  createdAt: string
  updatedAt: string
  items?: LineItemResponse[]
}

export type LineItemResponse = {
  id: string
  lineId: string
  chord?: string | null
  text?: string | null
  createdAt: string
  updatedAt: string
}

// Tipos para Login (mover aquí desde hooks)
export type LoginForm = {
  userName: string
  password: string
}
