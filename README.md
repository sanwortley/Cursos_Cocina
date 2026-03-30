# 🍳 Cursos de Cocina - Plataforma LMS

> [!IMPORTANT]
> **ESTADO DEL PROYECTO: EN PAUSA**
> Este proyecto se encuentra temporalmente en pausa por motivos de presupuesto. El código refleja un estado funcional y avanzado de la plataforma, listo para ser retomado en el futuro.

## 🚀 Sobre el Proyecto
Esta es una plataforma de gestión de aprendizaje (LMS) diseñada específicamente para la enseñanza de gastronomía. Permite a los instructores subir cursos, gestionar alumnos y procesar pagos de manera automatizada.

### ✨ Funcionalidades Implementadas
- **Sistema de Cursos:** Reproductor de video optimizado con soporte para módulos y lecciones.
- **Pagos Integrados:** Conexión con **Mercado Pago** para la venta de cursos.
- **Panel Administrativo:** Gestión completa de alumnos, ventas y contenido.
- **Notificaciones WhatsApp:** Sistema automatizado de avisos (Bridge) para comunicación con alumnos.
- **PWA (Progressive Web App):** La plataforma es instalable en dispositivos móviles y funciona offline.
- **Autenticación:** Sistema seguro con **Supabase** (Google OAuth y Email).

## 🛠️ Tecnologías Utilizadas
- **Framework:** Next.js 15+ (App Router)
- **Estilos:** Tailwind CSS 4 & Shadcn UI
- **Base de Datos & Auth:** Supabase (PostgreSQL)
- **Pagos:** Mercado Pago API
- **Infraestructura:** Vercel

---

## 🏗️ Cómo retomar el proyecto (Guía para el futuro)

### 1. Requisitos Previos
- Node.js instalado.
- Cuenta en Supabase (DB y variables de entorno).
- Cuenta en Mercado Pago (Credenciales de prueba/producción).

### 2. Instalación
```bash
npm install
```

### 3. Variables de Entorno
Copia el archivo `.env.local.example` a `.env.local` y completa las credenciales de Supabase y Mercado Pago.

### 4. Modo Desarrollo
```bash
npm run dev
```

---

*Desarrollado con ❤️ para transformar la enseñanza gastronómica.*
