# FM Store - Landing Page

Landing page para **FM Store | Servicio Técnico Especializado**, desarrollada con Next.js 14, App Router y Tailwind CSS.

## 🚀 Características

- ✅ Diseño dark moderno y responsive (mobile first)
- ✅ Secciones: Navbar, Hero, Servicios, Por qué elegirnos, Cómo trabajamos, Testimonios, Contacto y Footer
- ✅ Integración con WhatsApp (botón flotante y CTAs)
- ✅ Mapa de Google Maps embebido
- ✅ Scroll suave entre secciones
- ✅ Menú hamburguesa para mobile
- ✅ Optimizado para Vercel
- ✅ Preparado para Google Analytics 4 y Meta Pixel

## 📋 Prerequisitos

- Node.js 18+ 
- npm o yarn

## 🛠️ Instalación

1. Instala las dependencias:

```bash
npm install
```

2. (Opcional) Configura las variables de entorno:

Crea un archivo `.env.local` con:

```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu_api_key_aqui
```

**Nota:** El mapa de Google Maps funcionará sin API key usando el método básico de embed. Si quieres usar la API de Google Maps Embed v1, necesitarás una API key.

## 🚀 Desarrollo

Ejecuta el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📦 Build para Producción

```bash
npm run build
npm start
```

## 🌐 Deploy en Vercel

1. Conecta tu repositorio a Vercel
2. (Opcional) Agrega la variable de entorno `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` si quieres usar la API de Google Maps Embed v1
3. Deploy automático en cada push

## 📝 Información del Negocio

- **Nombre:** FM Store | Servicio Técnico Especializado
- **Ubicación:** José María Bedoya 546, Córdoba, Argentina
- **WhatsApp:** 351 218-1280
- **Instagram:** [@fm.store.service](https://www.instagram.com/fm.store.service/)

## 🎨 Estilos

El proyecto usa Tailwind CSS con un tema dark personalizado. Los colores principales están definidos en `tailwind.config.ts` con acentos verdes (inspirado en WhatsApp).

## 📊 Analytics

El proyecto está preparado para agregar:

- **Google Analytics 4:** Descomenta el script en `app/layout.tsx` y reemplaza `G-XXXXXXXXXX` con tu ID de seguimiento.
- **Meta Pixel:** Descomenta el script en `app/layout.tsx` y reemplaza `YOUR_PIXEL_ID` con tu ID de pixel.

## 📄 Estructura del Proyecto

```
fm-store-landing/
├── app/
│   ├── layout.tsx          # Layout principal con metadata y preparación para analytics
│   ├── page.tsx            # Página principal que importa todos los componentes
│   └── globals.css         # Estilos globales con Tailwind
├── components/
│   ├── Navbar.tsx          # Barra de navegación con menú hamburguesa
│   ├── Hero.tsx            # Sección hero con CTAs
│   ├── Services.tsx        # Sección de servicios
│   ├── WhyChooseUs.tsx     # Sección "Por qué elegirnos"
│   ├── HowWeWork.tsx       # Sección "Cómo trabajamos"
│   ├── Testimonials.tsx    # Sección de testimonios
│   ├── Contact.tsx         # Sección de contacto y mapa
│   ├── Footer.tsx          # Footer
│   └── WhatsAppButton.tsx  # Botón flotante de WhatsApp
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 📄 Licencia

Este proyecto es privado y propiedad de FM Store.
