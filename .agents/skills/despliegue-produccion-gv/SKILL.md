---
name: despliegue-produccion-gv
description: Procedimiento para preparar, configurar y desplegar el sitio estático de Geometrías Vivas en plataformas de producción como Cloudflare Pages, Netlify, Vercel o GitHub Pages. Usar cuando el usuario pida publicar el sitio en internet, configurar dominio o automatizar CI/CD.
---

# Despliegue en Producción — Geometrías Vivas (Astro SSG)

Esta skill detalla los pasos para publicar y configurar el sitio web en cualquier plataforma de alojamiento estático (SSG), garantizando la indexación correcta y la seguridad en producción.

---

## 1. Configuración de URL Canónica y Sitemap

Antes de desplegar en producción con un dominio propio:

1. **Configurar `site` en `astro.config.mjs`**:
   ```javascript
   import { defineConfig } from 'astro/config';

   export default defineConfig({
     site: 'https://geometriasvivas.com', // O la URL asignada en Cloudflare/Netlify
   });
   ```
   *Esto asegura que las URLs en Open Graph, Twitter Cards y el sitemap no queden con `localhost`.*

2. **Verificar `public/robots.txt`**:
   Asegurar que apunte al sitemap de producción:
   ```text
   User-agent: *
   Allow: /

   Sitemap: https://geometriasvivas.com/sitemap-index.xml
   ```

---

## 2. Opciones de Despliegue Recomendadas

### Opción A: Cloudflare Pages (Altamente Recomendado)
* **Ventajas**: Ancho de banda ilimitado gratuito, CDN global ultra-rápido, certificados SSL automáticos.
* **Configuración en el Dashboard de Cloudflare**:
  * **Build command**: `npm run build`
  * **Build output directory**: `dist`
  * **Node.js Version**: Variable de entorno `NODE_VERSION` = `20` o superior.

### Opción B: Netlify
* **Configuración**: Crear archivo `netlify.toml` en la raíz:
  ```toml
  [build]
    command = "npm run build"
    publish = "dist"

  [[headers]]
    for = "/_astro/*"
    [headers.values]
      Cache-Control = "public, max-age=31536000, immutable"
  ```

### Opción C: Vercel
* Vercel detecta automáticamente proyectos de Astro.
* Configuración: Output Directory `dist`, Build Command `npm run build`.

---

## 3. Caché y Optimización de Encabezados

Los assets generados por Astro en `dist/_astro/` contienen hashes únicos en sus nombres de archivo (ej. `portada.BKouikhY.webp`).

* **Regla de Caché**:
  * Archivos en `/_astro/*`: Deben servirse con `Cache-Control: public, max-age=31536000, immutable`.
  * Archivos HTML (`/*.html`): Deben servirse con `Cache-Control: public, max-age=0, must-revalidate` para que los usuarios vean el contenido nuevo instantáneamente tras cada despliegue.

---

## 4. Lista de Comprobación Pre-Despliegue

Antes de conectar el repositorio a producción, comprobar:
- [ ] `npm run build` termina con código de salida `0` sin advertencias.
- [ ] El año en el Footer es dinámico (`{currentYear}`).
- [ ] Los enlaces a Instagram y YouTube abren en pestaña nueva con `noopener noreferrer`.
- [ ] Las imágenes de portadas y avatares cargan en WebP.
- [ ] No existen enlaces a dominios de prueba o rutas de scraping residuales.
