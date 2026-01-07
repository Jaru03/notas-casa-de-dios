import { UserCreateInput } from "@/app/generated/prisma/models"

export type RegisterForm = Pick<UserCreateInput, "name" | "lastName" | "userName"> & {
  password: string
  confirmPassword: string
}