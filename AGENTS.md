# Geometrías Vivas — Directrices de Desarrollo y Arquitectura

Este archivo contiene las reglas y convenciones obligatorias para cualquier agente o desarrollador que trabaje en el repositorio **Geometrías Vivas**.

---

## 1. Stack Tecnológico y Comandos Clave

* **Framework**: Astro 4 (Static Site Generation / SSG).
* **Filosofía**: Zero-JS por defecto en el cliente; HTML y CSS limpios y semánticos.
* **Lenguaje**: TypeScript y Astro Components (`.astro`).
* **Optimización de Assets**: `astro:assets` con `<Image />` para compresión automática a WebP/AVIF.
* **Comandos**:
  ```bash
  npm run dev      # Servidor local de desarrollo
  npm run build    # Compilación estática de producción (verificación obligatoria)
  npm run preview  # Previsualización del build estático local
  ```

---

## 2. Gestión de Imágenes y Assets Multimedia

1. **Ubicación obligatoria para optimización**:
   * Las imágenes que se cargan mediante el componente `<Image />` o se configuran como `cover` en Markdown **deben existir en `src/assets/images/`**.
   * La carpeta `public/assets/images/` se reserva únicamente para archivos estáticos de paso directo (pass-through) como fotos referenciadas en bloques de galería HTML crudo.
   * Los documentos PDF descargables o visualizables se alojan en `public/dossiers/` (dossiers de obras) y `public/documentos/` (ponencias y archivo académico). **No** crear subcarpetas en `public/` con el mismo nombre de una colección dinámica (`obras`, `editorial`, `investigacion`) para evitar colisiones de rutas con `[slug].astro` en desarrollo.
2. **Nomenclatura semántica**:
   * **Siempre usar kebab-case descriptivo en español**: `obra-nombre-portada.jpg`, `elenco-nombre-apellido.jpg`, `colaborador-nombre.jpg`.
   * **Prohibidos** nombres genéricos o volcados directos de cámara/scraping (`img_1234.jpg`, `darla-bw-000...`, `vid_...`).
3. **Optimización con `<Image />`**:
   * En componentes `.astro`, usar `import { Image } from 'astro:assets'`.
   * Para imports dinámicos en colecciones o páginas dinámicas, utilizar `import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/*.{jpeg,jpg,png,gif,webp}')`.

---

## 3. Colecciones de Contenido (`src/content/`)

El sitio cuenta con 3 colecciones tipadas en `src/content/config.ts`:
* `obras`: Obras escénicas, videodanza, performances y piezas coreográficas.
* `editorial`: Ensayos, artículos críticos, reflexiones y rutas de aprendizaje.
* `investigacion`: Ponencias, memorias de congresos, publicaciones académicas y revistas.

### Reglas de Frontmatter:
```yaml
---
title: "Título descriptivo del artículo u obra"
description: "Resumen conciso para tarjetas y metadatos SEO (Open Graph / Twitter)."
date: 2026-11-20          # Formato ISO YYYY-MM-DD obligatorio (coercionado por Zod)
cover: "nombre-semantico-portada.jpg" # Nombre del archivo en src/assets/images/
author: "Nombre del Autor" # Opcional pero recomendado en editorial e investigación
dossier: "/dossiers/dossier-obra.pdf" # Opcional (obras): ruta al PDF en public/dossiers/
externalLinks:                        # Opcional (obras): enlaces externos (dossier web, fanzine)
  - label: "Título del recurso"
    url: "https://..."
---
```

### Reglas para el Cuerpo del Documento:
* **Markdown puro**: Utilizar sintaxis estándar (`##`, `###`, `*cursiva*`, `**negrita**`, `- listas`).
* **Cero HTML inline innecesario**: No introducir `<div class="post-text-block">`, atributos `style="..."`, ni etiquetas `<p>` redundantes de scraping.
* **Excepción de Galerías**: Las cuadrículas visuales complejas pueden usar `<div class="post-gallery-grid"><div class="gallery-item"><img src="/assets/images/..." loading="lazy"></div>...</div>` sin sangría de 4 espacios (para evitar que se interprete como bloque de código).

---

## 4. Estilos y CSS Scoped

1. **Estilos Escopados (`<style>`)**:
   * Todo componente o página nueva (`Header`, `Footer`, `PostCard`, `ArticleLayout`, vistas individuales) debe encapsular sus estilos dentro de su bloque `<style>` propio en el archivo `.astro`.
2. **Uso de `src/styles/styles.css`**:
   * Debe permanecer minimalista y ligero.
   * Reservado **exclusivamente** para:
     * Reset y estilos base (`*`, `body`, `a`, `img`).
     * Tipografía global (`Outfit`, `Plus Jakarta Sans`, `Roboto Condensed`, `Lobster`) y design tokens B&N (`:root`).
     * Clases utilitarias compartidas (`.section-container`, `.page-padding-top`, `.lobster-font`, `.text-center`).
     * Estilos tipográficos del Markdown inyectado en artículos (`.post-content-body ...`).
3. **Selectores Globales en Componentes**:
   * Si un estilo escopado necesita afectar clases manipuladas por JavaScript (como `.scrolled` o `.active`) o imágenes generadas por `<Image />`, usar `:global(.clase)` o `:global(img)`.

---

## 5. Fechas y Localización

* Las fechas en el frontmatter se almacenan estrictamente como ISO `YYYY-MM-DD`.
* Al renderizar en componentes visuales (`PostCard`, `ArticleLayout`), **nunca mostrar la fecha cruda en inglés**. Usar siempre la utilidad:
  ```ts
  import { formatDate } from '../utils/date';
  const fechaLegible = formatDate(date); // e.g. "20 de noviembre de 2026"
  ```
* En páginas de listado, ordenar siempre las entradas de forma descendente (las más recientes primero):
  ```ts
  posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  ```

---

## 6. Redes Sociales y Marca

* **Redes oficiales activas**:
  * Instagram: `https://www.instagram.com/geometriasvivas/`
  * YouTube: `https://www.youtube.com/@geometriasvivas`
* **Restricción de Redes**: No agregar enlaces a Facebook, TikTok, ni X (Twitter).
* **Copyright**: El pie de página calcula el año actual dinámicamente con `new Date().getFullYear()`.

---

## 7. Buenas Prácticas del Agente

* **Edición directa de archivos**: Preferir siempre las herramientas directas de lectura y edición de archivos (`read_file`, `edit_file`, `write_file`). No crear scripts de Python temporales para modificaciones que pueden realizarse limpiamente de forma directa.
* **Verificación de Compilación**: Antes de dar por finalizada cualquier adición de contenido o cambio estructural de componentes, ejecutar siempre `npm run build` para asegurar cero regresiones.
