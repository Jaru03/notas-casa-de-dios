import * as z from "zod"
import type { CreateSongData, CreateSectionData, CreateLineItemData } from "./songs"

// Schema para crear canción
export const createSongSchema = z.object({
  title: z.string().min(1, "El título es requerido"),
  baseKey: z.string().optional(), // Opcional inicialmente
  creatorId: z.string().min(1, "El ID del creador es requerido"),
}) satisfies z.ZodType<CreateSongData>

// Schema para actualizar canción
export const updateSongSchema = z.object({
  title: z.string().min(1, "El título es requerido").optional(),
  baseKey: z.string().min(1, "La clave base es requerida").optional(),
}).partial()

// Schema para crear sección
export const createSectionSchema = z.object({
  type: z.string().min(1, "El tipo de sección es requerido"),
}) satisfies z.ZodType<CreateSectionData>

// Schema para crear item de línea
export const createLineItemSchema = z.object({
  chord: z.string().optional(),
  text: z.string().optional(),
}).refine((data) => data.chord || data.text, {
  message: "Debe proporcionar al menos un acorde o texto",
}) satisfies z.ZodType<CreateLineItemData>