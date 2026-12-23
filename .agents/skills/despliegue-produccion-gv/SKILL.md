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

## 2. Despliegue Activo en Producción (GitHub Pages)

El sitio **Geometrías Vivas** está desplegado actualmente en **GitHub Pages** con dominio propio **`https://geometriasvivas.com`**:

* **Repositorio**: `https://github.com/jeanmadara/geometriasvivas` (rama `main`).
* **Workflow CI/CD**: `.github/workflows/deploy.yml` (Node 20, `npm ci`, `npm run build`, `actions/upload-pages-artifact@v3` con `./dist` y `actions/deploy-pages@v4`).
* **Dominio propio**: `public/CNAME` contiene `geometriasvivas.com`. Mantener `site: 'https://geometriasvivas.com'` **sin** propiedad `base` en `astro.config.mjs` para que `/_astro/`, `/assets/images/`, `/dossiers/` y `/documentos/` resuelvan correctamente desde la raíz.
* **DNS en Hostinger**:
  * Sin registro `ALIAS` conflictivo.
  * 4 registros `A` (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
  * Registro `CNAME` (`www`): `jeanmadara.github.io`.
  * Registros de correo electrónico conservados intactos.
* **Configuración en GitHub**: **Settings > Pages > Source: GitHub Actions** y **Custom domain: `geometriasvivas.com`**.

> **Nota**: No abrir ni validar las rutas de producción desde la subruta temporal `jeanmadara.github.io/geometriasvivas/` cuando no hay `base` configurado, ya que los recursos en `/_astro/...` devolverán 404 hasta resolverse desde `https://geometriasvivas.com/`.

---

## 3. Alternativas de Despliegue (Cloudflare Pages, Netlify, Vercel)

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

## 4. Caché y Optimización de Encabezados

Los assets generados por Astro en `dist/_astro/` contienen hashes únicos en sus nombres de archivo (ej. `portada.BKouikhY.webp`).

* **Regla de Caché**:
  * Archivos en `/_astro/*`: Deben servirse con `Cache-Control: public, max-age=31536000, immutable`.
  * Archivos HTML (`/*.html`): Deben servirse con `Cache-Control: public, max-age=0, must-revalidate` para que los usuarios vean el contenido nuevo instantáneamente tras cada despliegue.

---

## 5. Lista de Comprobación Pre-Despliegue

Antes de conectar el repositorio a producción, comprobar:
- [ ] `npm run build` termina con código de salida `0` sin advertencias.
- [ ] El año en el Footer es dinámico (`{currentYear}`).
- [ ] Los enlaces a Instagram y YouTube abren en pestaña nueva con `noopener noreferrer`.
- [ ] Las imágenes de portadas y avatares cargan en WebP.
- [ ] No existen enlaces a dominios de prueba o rutas de scraping residuales.
