# Sistema de Autenticación - Notas Casa de Dios

## 🚀 Implementación Completa

Este proyecto incluye un sistema completo de autenticación con login y registro usando Next.js, Prisma, shadcn/ui y tipos inferidos.

## 📋 Características

- ✅ **Formularios con shadcn/ui**: Interfaz moderna y accesible
- ✅ **Validación con Zod**: Validación en tiempo real
- ✅ **Tipos inferidos de Prisma**: Type safety completo
- ✅ **Autenticación JWT**: Tokens seguros
- ✅ **Hashing de contraseñas**: bcryptjs
- ✅ **Base de datos PostgreSQL**: Con Prisma ORM

## 🗂️ Estructura de Archivos

```
app/
├── (auth)/
│   ├── login/page.tsx          # Formulario de login
│   └── register/page.tsx       # Formulario de registro
├── api/auth/
│   ├── login/route.ts          # API de login
│   └── register/route.ts       # API de registro
└── generated/prisma/           # Tipos generados por Prisma

src/
├── hooks/
│   └── useQuery.ts             # Hooks personalizados para React Query
├── lib/
│   ├── prisma.ts               # Configuración de Prisma
│   └── fetch.ts                # Utilidades de fetch
├── providers/
│   └── QueryProvider.tsx       # Provider de React Query
└── types/
    ├── user.ts                 # Tipos de usuario
    └── zodSchemas.ts           # Schemas de validación
```

## 🔧 Configuración

### 1. Variables de Entorno

Copia `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

Configura las variables:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/notas_casa_de_dios"
JWT_SECRET="your-super-secret-jwt-key-here"
```

### 2. Base de Datos

```bash
# Generar tipos de Prisma
npx prisma generate

# Ejecutar migraciones
npx prisma migrate dev

# (Opcional) Abrir Prisma Studio
npx prisma studio
```

### 3. Instalar Dependencias

```bash
pnpm install
```

### 4. Ejecutar el Proyecto

```bash
pnpm run dev
```

## 🎯 Uso de la API

### Login

```typescript
POST /api/auth/login
Content-Type: application/json

{
  "userName": "johndoe",
  "password": "password123"
}
```

**Respuesta exitosa:**
```json
{
  "message": "Login exitoso",
  "user": {
    "id": "uuid",
    "name": "John",
    "lastName": "Doe",
    "userName": "johndoe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "jwt-token-here"
}
```

### Registro

```typescript
POST /api/auth/register
Content-Type: application/json

{
  "name": "John",
  "lastName": "Doe",
  "userName": "johndoe",
  "password": "password123"
}
```

**Respuesta exitosa:**
```json
{
  "message": "Usuario registrado exitosamente",
  "user": {
    "id": "uuid",
    "name": "John",
    "lastName": "Doe",
    "userName": "johndoe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## 🔐 Seguridad

- **Contraseñas hasheadas** con bcrypt (12 rounds)
- **JWT tokens** con expiración de 7 días
- **Validación de entrada** en frontend y backend
- **Protección contra SQL injection** con Prisma

## 🎨 Interfaz de Usuario

Los formularios incluyen:

- **Validación en tiempo real** con mensajes de error
- **Estados de carga** durante las peticiones
- **Responsive design** con Tailwind CSS
- **Modo oscuro** soportado
- **Accesibilidad** con shadcn/ui

## 📝 Tipos TypeScript

### Formularios con tipos inferidos:

```typescript
// Login - inferido de Prisma
type LoginForm = Pick<UserCreateInput, "userName"> & {
  password: string
}

// Register - inferido de Prisma
type RegisterForm = Pick<UserCreateInput, "name" | "lastName" | "userName"> & {
  password: string
  confirmPassword: string
}
```

### Schemas de validación:

```typescript
const loginSchema = z.object({
  userName: z.string().min(1, "El nombre de usuario es requerido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
}) satisfies z.ZodType<LoginForm>
```

## 🚀 Próximos Pasos

Para completar la implementación, considera:

1. **Middleware de autenticación** para rutas protegidas
2. **Refresh tokens** para mantener sesiones activas
3. **Rate limiting** para prevenir ataques de fuerza bruta
4. **Email verification** para nuevos usuarios
5. **Password reset** functionality
6. **Role-based access control** (RBAC)

## 🐛 Solución de Problemas

### Error: "Cannot find module '@/app/generated/prisma'"

```bash
npx prisma generate
```

### Error: "bcryptjs not found"

```bash
pnpm add bcryptjs jsonwebtoken @types/bcryptjs @types/jsonwebtoken
```

### Error de conexión a DB

Verifica tu `DATABASE_URL` en `.env.local` y que PostgreSQL esté corriendo.

---

¡El sistema de autenticación está listo para usar! 🎉