---
name: migrar-sitio-a-astro
description: Metodología integral y estructurada por fases para migrar cualquier sitio web (HTML crudo, scraping de Zyro/Wix/Squarespace/Webflow, CMS clásicos como WordPress/Ghost, o SPAs de React/Vue) a Astro 4/5 con arquitectura Static Site Generation (SSG), Content Collections tipadas con Zod, optimización de imágenes con astro:assets, CSS modular/scoped y máxima puntuación SEO y Core Web Vitals (100/100 Lighthouse). Usar cuando el usuario pida migrar, clonar o refactorizar un sitio existente a Astro.
---

# Guía de Migración de Sitios Web a Astro (Universal SSG)

Esta skill proporciona un protocolo estructurado por fases para transformar cualquier sitio web existente (volcados estáticos, scraping de plataformas no-code, CMS o SPAs) en una plataforma moderna, ultra-rápida y tipada en **Astro**.

---

## Principios Fundamentales de la Migración

1. **Zero-JS por defecto**: Cero JavaScript en el cliente a menos que sea estrictamente necesario (menús móviles, interactividad interactiva puntual).
2. **Contenido Limpio y Tipado**: El contenido debe residir en archivos Markdown puros dentro de `src/content/`, tipados y validados estrictamente con Zod en `src/content/config.ts`.
3. **Assets Optimizados**: Las imágenes nunca se dejan con nombres genéricos de cámara o hashes de CMS. Se renombran semánticamente y se procesan automáticamente con `astro:assets` a WebP/AVIF.
4. **CSS Escopado y Modular**: Ningún archivo CSS global debe convertirse en un monolito inmanejable. Cada componente `.astro` encapsula sus estilos en `<style>`.
5. **Flujo por Fases Aprobadas**: Nunca realizar una migración a ciegas. Presentar siempre el diagnóstico y la arquitectura al usuario antes de implementar.

---

## Flujo de Trabajo por Fases

```
┌────────────────────────────────────────────────────────────────────────┐
│                        FLUJO DE MIGRACIÓN A ASTRO                      │
├────────────────┬───────────────────┬───────────────────┬───────────────┤
│    FASE 1      │      FASE 2       │      FASE 3       │    FASE 4     │
│ Diagnóstico y  │ Arquitectura Base │ Content           │ Assets e      │
│ Mapeo de Rutas │ y Layouts         │ Collections (MD)  │ Imágenes      │
├────────────────┴───────────────────┴───────────────────┴───────────────┤
│                                 FASE 5                                 │
│                   Modularización CSS & Build Final                     │
└────────────────────────────────────────────────────────────────────────┘
```

---

### Fase 1: Diagnóstico, Auditoría y Mapeo de Rutas

Antes de escribir código, audita el sitio de origen:
1. **Identificar la fuente**:
   * *Scraping / No-Code (Zyro, Wix, Squarespace, Webflow)*: Identificar divs basura, clases autogeneradas, inline styles, y bloques de datos en JSON embebido (`pageData`).
   * *CMS (WordPress, Ghost)*: Exportar o volcar entradas (HTML/XML/JSON), taxonomías y autores.
   * *SPA (React, Vue)*: Identificar rutas de cliente y componentes que pueden convertirse en HTML estático sin hidratación.
2. **Crear la Matriz de Rutas y Contenidos**:
   * Mapear cada URL original a su ruta limpia en Astro (ejemplo: `/obra.html` o `/obra/index.html` → `/repertorio/obra`).
   * Categorizar páginas fijas (`/`, `/artistas`, `/contacto`) vs colecciones dinámicas (`editorial/`, `repertorio/`, `blog/`).
3. **Presentar al usuario el plan de migración** y solicitar su visto bueno antes de continuar.

---

### Fase 2: Inicialización y Arquitectura Base

1. **Estructura recomendada de carpetas**:
   ```
   src/
   ├── assets/images/          # Imágenes procesables por <Image />
   ├── components/             # Header, Footer, PostCard, SEO, Navigation
   ├── content/                # Colecciones Markdown tipadas
   │   ├── config.ts           # Definición de esquemas Zod
   │   └── <coleccion>/        # Archivos .md
   ├── layouts/
   │   ├── BaseLayout.astro    # Shell HTML global, fuentes, SEO, scripts de UI
   │   └── ArticleLayout.astro # Plantilla para entradas de colecciones
   ├── pages/                  # Rutas estáticas e index de colecciones
   ├── styles/
   │   └── styles.css          # Reset, tipografía y utilidades globales
   └── utils/                  # Formateadores (fechas en español, slugs)
   public/
   ├── assets/images/          # Fallbacks estáticos / fotos para galerías HTML
   ├── favicon.svg             # Favicon vectorial moderno
   └── favicon.png             # Fallback clásico
   ```

2. **BaseLayout y SEO**:
   * Configurar `<SEO />` en el `<head>` con títulos dinámicos, descripción, canonical URL, Open Graph (`og:title`, `og:image`, `og:type`), y Twitter Cards.
   * Integrar preconnect para Google Fonts o fuentes autohospedadas.
   * Implementar `Header.astro` y `Footer.astro` con HTML semántico. Si requiere menú hamburguesa móvil o scroll shadow, usar vanilla JS ultraligero en `<script>` sin frameworks externos.

---

### Fase 3: Modelado de Content Collections (`src/content/`)

1. **Definir el esquema Zod en `src/content/config.ts`**:
   ```typescript
   import { defineCollection, z } from 'astro:content';

   const blogCollection = defineCollection({
     schema: z.object({
       title: z.string(),
       description: z.string(),
       date: z.coerce.date(), // Permite parsear cadenas ISO "YYYY-MM-DD"
       cover: z.string().optional(),
       author: z.string().optional(),
       tags: z.array(z.string()).optional(),
     }),
   });

   export const collections = {
     editorial: blogCollection,
     repertorio: blogCollection,
   };
   ```

2. **Limpieza del Cuerpo del Contenido (HTML a Markdown puro)**:
   * **Eliminar**: `<div class="post-text-block">`, atributos `style="..."`, etiquetas `dir="auto"`, `<p>` vacíos de espaciado.
   * **Convertir**:
     * Títulos scraping `<h1>`/`<h2>`/`<h3>` → `##`, `###`.
     * Cursivas y negritas inline → `*cursiva*`, `**negrita**`.
     * Listas desordenadas/ordenadas → `- item`, `1. item`.
   * **Excepciones de HTML**:
     * Cuadrículas fotográficas complejas: mantener `<div class="post-gallery-grid"><div class="gallery-item"><img src="..." loading="lazy"></div></div>` **sin sangría de 4 espacios**.
     * Videos incrustados: `<div class="post-video-block"><iframe src="..." allowfullscreen></iframe></div>`.
3. **Formateo de Fechas**:
   * En el frontmatter, guardar fechas siempre en formato ISO: `date: 2026-11-20`.
   * Crear utilidad `src/utils/date.ts` con `Intl.DateTimeFormat` para renderizar en español natural ("20 de noviembre de 2026").
4. **Páginas dinámicas de colección (`src/pages/<coleccion>/[slug].astro`)**:
   * Usar `getStaticPaths()` para compilar en SSG todas las entradas.
   * Ordenar las entradas de forma descendente en las vistas de índice:
     ```ts
     const posts = (await getCollection('editorial')).sort(
       (a, b) => b.data.date.getTime() - a.data.date.getTime()
     );
     ```

---

### Fase 4: Estrategia de Assets y Optimización de Imágenes

1. **Renombrado Semántico (Obligatorio)**:
   * NUNCA conservar nombres como `img_2488.jpg-XZBj8q...` o `darla-bw-0002.jpg`.
   * Renombrar a kebab-case descriptivo: `<contexto>-<sujeto>-<rol>.<ext>` (ej. `obra-geometrias-precolombinas-portada.jpg`, `directora-darla-alarcon.jpg`).
2. **Ubicación de Imágenes**:
   * Portadas y fotos destacadas: colocar en `src/assets/images/` para ser procesadas y convertidas automáticamente a WebP/AVIF por Astro.
   * Imágenes de galerías referenciadas por URLs absolutas en bloques HTML: duplicar en `public/assets/images/`.
3. **Carga dinámica con `import.meta.glob` en componentes y tarjetas**:
   ```astro
   ---
   import { Image } from 'astro:assets';
   const images = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/*.{jpeg,jpg,png,gif,webp}');
   const imagePath = `/src/assets/images/${cover}`;
   const optimizedImage = images[imagePath];
   ---
   {optimizedImage ? (
     <Image src={optimizedImage()} alt={title} width={600} height={400} format="webp" loading="lazy" />
   ) : (
     <img src={`/assets/images/${cover}`} alt={title} loading="lazy" />
   )}
   ```

---

### Fase 5: Modularización de CSS y Limpieza Arquitectónica

1. **Estilos Escopados (`<style>`)**:
   * Cada archivo `.astro` debe encapsular sus estilos visuales.
   * Evitar clases genéricas con colisiones globales.
   * Si una clase es activada dinámicamente por JavaScript (ej. `.scrolled`, `.active`, `.open`), usar `:global(.scrolled)` dentro del `<style>`.
   * Si se estiliza una etiqueta generada por `<Image />`, usar `:global(img)`.
2. **Hoja Global (`styles.css`) Mínima**:
   * Limitar a:
     * Reset CSS (`*, *::before, *::after { box-sizing: border-box; margin: 0; }`).
     * Tipografía base y variables de diseño.
     * Cuadrículas utilitarias (`.section-container`, `.blog-grid`).
     * Estilos tipográficos para el Markdown inyectado en artículos (`.post-content-body p`, `h2`, `h3`, `a`, `blockquote`).

---

### Fase 6: Validación, Auditoría de Calidad y Cierre

1. **Compilación Estática Obligatoria**:
   ```bash
   npm run build
   ```
2. **Auditoría de Errores Comunes**:
   * **Fechas inválidas**: Errores en Zod por formatos de fecha en texto en lugar de ISO.
   * **Imágenes faltantes**: Advertencias de `import.meta.glob` o 404 en imágenes.
   * **Markdown roto**: Asteriscos no cerrados (`**texto sin cerrar`) que desbordan el formato.
   * **Bloques de código no deseados**: Etiquetas HTML en Markdown con sangría de 4 espacios interpretadas como `<pre><code>`.
3. **Previsualización Local**:
   ```bash
   npm run preview
   ```
   Verificar visualmente en el navegador que el pie de página, menús, enlaces de redes sociales e imágenes carguen correctamente en formato WebP.
