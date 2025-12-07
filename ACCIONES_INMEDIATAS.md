# ⚡ ACCIONES INMEDIATAS - Publicar y Posicionar tu Web

## 🎯 PASOS CRÍTICOS (Hacer HOY)

### 1. ACTUALIZAR URLs EN EL CÓDIGO (5 minutos)

**Archivos a modificar:**

#### `app/layout.tsx`
- **Línea 15:** Cambiar `url: "https://fmstore.com.ar"` por tu dominio real
- **Línea 64:** Cambiar `"image": "https://fmstore.com.ar/images/..."` por tu dominio real

#### `app/sitemap.ts`
- **Línea 4:** Cambiar `const baseUrl = 'https://fmstore.com.ar'` por tu dominio real

#### `public/robots.txt`
- **Línea 3:** Cambiar `Sitemap: https://fmstore.com.ar/sitemap.xml` por tu dominio real

---

### 2. VERIFICAR COORDENADAS GPS (2 minutos)

**Archivo:** `app/layout.tsx` líneas 73-75

Verificar que las coordenadas sean correctas para:
- **Dirección:** José María Bedoya 546, Córdoba

Puedes obtenerlas en: [Google Maps](https://www.google.com/maps) → Click derecho en la ubicación → Coordenadas

---

### 3. PUBLICAR EN VERCEL (10 minutos)

1. **Crear cuenta:** [vercel.com](https://vercel.com)
2. **Conectar GitHub:** Subir tu código a GitHub si no lo has hecho
3. **Importar proyecto:** Seleccionar tu repositorio
4. **Configurar:**
   - Framework Preset: Next.js
   - Build Command: `npm run build` (automático)
   - Output Directory: `.next` (automático)
5. **Deploy:** Clic en "Deploy"
6. **Dominio:** Agregar tu dominio personalizado en Settings → Domains

---

### 4. GOOGLE SEARCH CONSOLE (15 minutos)

1. Ir a: [search.google.com/search-console](https://search.google.com/search-console)
2. Agregar propiedad → URL prefix
3. Verificar propiedad (método DNS recomendado)
4. Ir a "Sitemaps" → Agregar: `https://tu-dominio.com.ar/sitemap.xml`
5. Ir a "Inspección de URL" → Ingresar tu URL → "Solicitar indexación"

**⚠️ CRÍTICO:** Esto acelera la indexación de días a horas

---

### 5. GOOGLE MY BUSINESS (20 minutos)

1. Ir a: [google.com/business](https://www.google.com/business)
2. Crear perfil o reclamar si ya existe
3. Completar:
   - Nombre: FM Store
   - Categoría: Servicio técnico de celulares / Reparación de teléfonos móviles
   - Dirección: José María Bedoya 546, Córdoba
   - Teléfono: 351 218-1280
   - Horarios: Lunes-Viernes 10-13:30 y 17-20:30, Sábados 11-13:30
   - Sitio web: Tu URL
4. Verificar con código postal o teléfono
5. Subir fotos del local

**💡 TIP:** Esto te posiciona en búsquedas locales inmediatamente

---

### 6. COMPARTIR EN REDES SOCIALES (5 minutos)

- Instagram: Story + Post anunciando nueva web
- Facebook: Publicar link
- WhatsApp: Compartir con contactos

---

## 📊 CONFIGURACIÓN OPCIONAL (Esta semana)

### Google Analytics 4

1. Crear cuenta: [analytics.google.com](https://analytics.google.com)
2. Obtener ID: G-XXXXXXXXXX
3. En `app/layout.tsx` líneas 107-119:
   - Descomentar el código
   - Reemplazar `G-XXXXXXXXXX` con tu ID real

---

## ✅ CHECKLIST RÁPIDO

- [ ] URLs actualizadas en código
- [ ] Coordenadas GPS verificadas
- [ ] Web publicada en Vercel
- [ ] Dominio configurado
- [ ] Google Search Console configurado
- [ ] Sitemap enviado
- [ ] Indexación solicitada
- [ ] Google My Business creado/completado
- [ ] Compartido en redes sociales

---

## 🎯 RESULTADOS ESPERADOS

### Inmediato (1-7 días):
- ✅ Web indexada en Google
- ✅ Aparece en búsquedas de marca ("FM Store")
- ✅ Aparece en Google Maps

### Corto plazo (2-4 semanas):
- ✅ Aparece en búsquedas locales ("reparación celulares Córdoba")
- ✅ Primeras posiciones en Google My Business
- ✅ Tráfico orgánico inicial

### Mediano plazo (2-3 meses):
- ✅ Top 10 en keywords principales
- ✅ Tráfico orgánico consistente
- ✅ Conversiones desde Google

---

## 🚨 IMPORTANTE

1. **Consistencia:** Nombre, dirección y teléfono deben ser IDÉNTICOS en:
   - Tu web
   - Google My Business
   - Todos los directorios

2. **Reseñas:** Pedir a clientes que dejen reseñas en Google My Business

3. **Paciencia:** El SEO toma tiempo, pero con estas acciones verás resultados en semanas

---

## 📞 ¿NECESITAS AYUDA?

- **Vercel:** [vercel.com/docs](https://vercel.com/docs)
- **Google Search Console:** [support.google.com/webmasters](https://support.google.com/webmasters)
- **Google My Business:** [support.google.com/business](https://support.google.com/business)

---

**¡Empieza ahora y en 1 hora tendrás todo configurado! 🚀**

