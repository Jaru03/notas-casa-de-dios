import * as z from "zod"
import type { LoginForm } from "./songs"
import type { RegisterForm } from "./user"

// Schema para login
export const loginSchema = z.object({
  userName: z.string().min(1, "El nombre de usuario es requerido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
}) satisfies z.ZodType<LoginForm>

// Schema para registro
export const registerSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  lastName: z.string().min(2, "El apellido debe tener al menos 2 caracteres"),
  userName: z.string().min(2, "El nombre de usuario debe tener al menos 2 caracteres"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
}) satisfies z.ZodType<RegisterForm>