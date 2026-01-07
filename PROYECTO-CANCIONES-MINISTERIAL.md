# 🎵 Plataforma Ministerial de Canciones y Acordes

## 📌 Descripción general

Aplicación web orientada al ámbito **ministerial y de adoración**, diseñada para la iglesia  
**Comunidad Cristiana Casa de Dios Madrid**.

La plataforma permite **crear, editar, visualizar y organizar canciones con letra y acordes**, similar a Cifra Club, pero con un enfoque estructurado, flexible y optimizado para músicos de iglesia.

---

## 🎯 Objetivos principales

- Crear canciones con **letra y acordes mezclados de forma natural**
- Soportar **secciones musicales** (Intro, Verso, Coro, Puente, etc.)
- Permitir **líneas solo de acordes** (arreglos, interludios, intros)
- Definir un **tono base obligatorio**
- Asociar canciones a un **creador** (usuario o banda)
- Facilitar el uso a músicos con y sin conocimientos teóricos
- Preparar la base para:
  - Autocompletado de acordes
  - Transposición
  - Corrección automática de formato con IA

---

## 🧠 Decisiones clave de diseño

### Escritura de canciones (modelo híbrido)

- **Letra y acordes se escriben mezclados**, no en capas separadas
- Cada fragmento puede tener:
  - solo texto
  - solo acorde
  - acorde + texto
- Esto permite:
  - Acordes en medio de palabras
  - Arreglos después del texto
  - Máxima flexibilidad musical

Ejemplo conceptual:

[C] [G]
Tu gracia me alcanza
[Am]
Y me levanta

## 🧩 Modelo conceptual de datos

Jerarquía principal:

Song
└─ Section (Intro, Verse, Chorus, etc.)
└─ Line
└─ LineItem { chord?, text? }

### Reglas importantes

- Una canción **SIEMPRE tiene un tono base**
- Una línea puede no tener texto
- Un acorde no está ligado a una palabra, sino a una posición
- El creador es obligatorio (`creatorId`)
- No existe `creatorType` (simplificación intencional)

---

## 🧱 Stack tecnológico

### Frontend
- Next.js 13+ (App Router)
- React + TypeScript
- Tailwind CSS

### Estado y datos
- **TanStack Query**
  - Uso exclusivo en **Client Components**
  - Para editor, autocompletado y sincronización
- **Zod**
  - Validación de datos frontend y backend
  - Tipos TypeScript derivados de schemas

### Backend / Persistencia
- Prisma ORM
- Supabase (PostgreSQL + Auth)
- API Routes con `route.ts`

---

## 📁 Estructura del proyecto (resumen)

app/
├─ songs/
│ ├─ page.tsx
│ └─ [id]/
│ ├─ page.tsx
│ └─ edit/page.tsx
├─ api/
│ ├─ songs/route.ts
│ ├─ sections/route.ts
│ └─ lines/route.ts

src/
├─ components/
│ └─ Editor/
├─ hooks/
│ └─ useSongQuery.ts
├─ lib/
│ ├─ prisma.ts
│ ├─ chordUtils.ts
│ └─ iaFormatter.ts
├─ types/
│ └─ zodSchemas.ts

---

## ✍️ Editor de canciones

### Principios

- Editor **WYSIWYG musical**
- No se usa Markdown como editor principal
- Componentes React controlados
- Render visual:
  - Acordes arriba
  - Texto abajo

### Autocompletado

- Basado en:
  - Tono base (si el usuario lo conoce)
  - Patrones de acordes (si aún no lo conoce)
- El tono base **es obligatorio antes de guardar**

---

## 🤖 IA para corrección de formato

### Caso de uso

- Usuario pega texto desde una web externa
- La IA:
  - Limpia el texto
  - Corrige estructura
  - Devuelve **texto plano formateado**, NO JSON

### Flujo

Texto pegado → IA → Texto corregido → Preview → Parseo interno

### Reglas

- La IA no guarda datos
- Zod valida el resultado
- El usuario revisa antes de guardar

---

## 🔐 Reglas del sistema

- ❌ No se puede crear una canción sin tono base
- ❌ No se puede guardar sin creador
- ✅ Se permiten líneas sin texto
- ✅ Se permiten acordes sin letra
- ✅ El editor corre en Client Components

---

## 🚀 Fases recomendadas de desarrollo

1. Setup del proyecto + Prisma + Supabase
2. CRUD básico de canciones
3. Render simple de canción
4. Editor híbrido (secciones → líneas → fragmentos)
5. TanStack Query (cache y mutations)
6. Autocompletado de acordes
7. IA para formateo automático

---

## 🎯 Visión final

Una herramienta **ministerial, clara y robusta**, pensada para músicos reales,  
que permita preparar canciones con excelencia, orden y facilidad,  
sirviendo al propósito de la adoración congregacional.