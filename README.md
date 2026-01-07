# 🎵 Canciones de Adoración - Comunidad Cristiana Casa de Dios Madrid

Plataforma web ministerial para crear, editar, visualizar y organizar canciones con letra y acordes, optimizada para la adoración congregacional.

## 📌 Descripción

Aplicación web orientada al ámbito **ministerial y de adoración**, diseñada específicamente para la iglesia **Comunidad Cristiana Casa de Dios Madrid**.

La plataforma permite **crear, editar, visualizar y organizar canciones con letra y acordes**, similar a Cifra Club, pero con un enfoque estructurado, flexible y optimizado para músicos de iglesia.

## 🎯 Características Principales

- ✅ **Creación de canciones** con título obligatorio y clave base opcional
- ✅ **Estructura jerárquica**: Canción → Secciones → Líneas → Items
- ✅ **Secciones musicales**: Intro, Verso, Coro, Puente, etc.
- ✅ **Acordes y letra mezclados** de forma natural
- ✅ **Interfaz intuitiva** para músicos con y sin conocimientos teóricos
- ✅ **Autenticación JWT** segura
- ✅ **Responsive design** para móvil y desktop

## 🧩 Modelo de Datos

```
Song (Canción)
├── title: string (obligatorio)
├── baseKey?: string (opcional inicialmente)
├── creatorId: string (obligatorio)
└── sections: Section[]

Section (Sección)
├── type: SectionType (Intro, Verse, Chorus, etc.)
└── lines: Line[]

Line (Línea)
└── items: LineItem[]

LineItem (Item de línea)
├── chord?: string (opcional)
└── text?: string (opcional)
```

## 🛠️ Stack Tecnológico

### Frontend
- **Next.js 13+** (App Router)
- **React** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **React Query** para estado del servidor
- **Zod** para validación

### Backend
- **Next.js API Routes** (lectura)
- **Server Actions** (escritura)
- **Prisma ORM** + **PostgreSQL**
- **Supabase** (base de datos + auth)
- **bcryptjs** + **JWT**

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone <repository-url>
cd canciones-ministeriales
```

### 2. Instalar dependencias
```bash
pnpm install
```

### 3. Configurar variables de entorno
```bash
# .env.local
DATABASE_URL="postgresql://..."
JWT_SECRET="tu-jwt-secret-super-seguro"
```

### 4. Configurar base de datos
```bash
# Generar tipos de Prisma
npx prisma generate

# Ejecutar migraciones
npx prisma migrate dev
```

### 5. Iniciar servidor de desarrollo
```bash
pnpm run dev
```

## 📁 Estructura del Proyecto

```
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── songs/
│   │   ├── page.tsx           # Lista de canciones
│   │   └── [id]/page.tsx      # Detalle de canción
│   ├── api/
│   │   ├── auth/              # APIs de autenticación
│   │   └── songs/             # APIs de canciones
│   └── actions/
│       └── songs.ts           # Server Actions
├── src/
│   ├── types/                 # Tipos TypeScript
│   │   ├── index.ts          # Exporta todos los tipos
│   │   ├── songs.ts          # Tipos de canciones
│   │   ├── authSchemas.ts    # Schemas de auth
│   │   └── songSchemas.ts    # Schemas de songs
│   ├── hooks/
│   │   └── useQuery.ts       # React Query hooks
│   ├── lib/
│   │   ├── prisma.ts         # Cliente Prisma
│   │   └── fetch.ts          # Utilidades
│   └── providers/
│       └── QueryProvider.tsx # React Query provider
└── prisma/
    └── schema.prisma          # Esquema de base de datos
```

## 🎼 Uso de la Aplicación

### 1. Registro/Inicio de Sesión
- Crea una cuenta o inicia sesión
- La autenticación usa JWT para mantener la sesión

### 2. Crear una Canción
- Haz clic en "Nueva Canción"
- Ingresa título (obligatorio) y clave base (opcional)
- La canción se crea automáticamente

### 3. Agregar Secciones
- Dentro de la canción, haz clic en "Nueva Sección"
- Selecciona el tipo: Intro, Verso, Coro, Puente, etc.

### 4. Crear Líneas Musicales
- En cada sección, haz clic en "Nueva Línea"
- Se crea una línea vacía lista para contenido

### 5. Agregar Acordes y Letra
- En cada línea, haz clic en "Agregar"
- Ingresa acordes (C, Dm, G7) y/o texto
- Los acordes aparecen arriba, el texto abajo

## 🔐 Reglas del Sistema

- ❌ **No se puede crear una canción sin título**
- ❌ **No se puede guardar sin creador asignado**
- ✅ **La clave base es opcional inicialmente** (se puede definir después)
- ✅ **Se permiten líneas sin texto** (solo acordes)
- ✅ **Se permiten acordes sin letra** (arreglos)
- ✅ **Máxima flexibilidad musical**

## 🤖 Funcionalidades Futuras

- **Autocompletado de acordes** basado en la clave
- **Transposición automática** de canciones
- **IA para corrección de formato** de letras pegadas
- **Exportación a PDF** para uso en iglesia
- **Colaboración en tiempo real**

## 📈 Fases de Desarrollo

1. ✅ **Setup básico** + Prisma + Supabase
2. ✅ **CRUD básico** de canciones
3. ✅ **Render simple** de canción
4. ✅ **Editor híbrido** (secciones → líneas → items)
5. ✅ **React Query** + Server Actions
6. 🔄 **Autocompletado de acordes**
7. 🔄 **IA para formateo automático**

## 🙏 Propósito Ministerial

Esta herramienta está diseñada para servir al propósito de la **adoración congregacional**, facilitando a los músicos de iglesia la preparación de canciones con **excelencia, orden y facilidad**.

**"Canten salmos, himnos y canciones espirituales con gratitud a Dios en su corazón"** - Colosenses 3:16

---

## 📞 Soporte

Para soporte técnico o preguntas sobre el proyecto, contacta al equipo de desarrollo de la **Comunidad Cristiana Casa de Dios Madrid**.

---

**🎵 Desarrollado con ❤️ para la gloria de Dios**