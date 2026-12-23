---
name: publicar-contenido-gv
description: Guía paso a paso para crear, redactar y publicar nuevas obras, artículos o investigaciones en Geometrías Vivas (Astro 4). Usar cuando el usuario pida agregar nuevo contenido a repertorio, editorial o investigación.
---

# Procedimiento para Publicar Contenido en Geometrías Vivas

Sigue esta guía paso a paso cada vez que se deba agregar una nueva entrada a una de las tres colecciones del sitio (`repertorio`, `editorial`, `investigacion`).

---

## Paso 1: Determinar la Colección y el Slug

1. Identifica la categoría correspondiente:
   * **`repertorio`** (`src/content/repertorio/`): Obras escénicas, performances, coreografías, montajes teatrales.
   * **`editorial`** (`src/content/editorial/`): Ensayos, artículos de opinión, reseñas, textos críticos.
   * **`investigacion`** (`src/content/investigacion/`): Ponencias, participaciones en congresos, artículos científicos, revistas académicas.
2. Define un slug en **kebab-case** sin tildes ni caracteres especiales:
   * Ejemplo: `las-conjuras-de-la-umina.md`, `danza-y-resistencia-a-la-precariedad.md`.

---

## Paso 2: Preparar la Imagen de Portada

1. Obtén la imagen provista por el usuario o identifica la ruta de origen.
2. Asígnale un nombre semántico en kebab-case:
   * Formato: `<slug-del-articulo>-portada.<ext>` (ej. `mi-nueva-obra-portada.jpg`).
3. **Colocación del archivo**:
   * Guarda o copia la imagen en: `src/assets/images/`.
   * Si la publicación incluirá también una galería fotográfica en HTML dentro del markdown, copia también los archivos correspondientes a `public/assets/images/`.

---

## Paso 3: Estructurar el Archivo Markdown

Crea el archivo `.md` en `src/content/<coleccion>/<slug>.md` con la siguiente estructura:

```markdown
---
title: "Título Completo de la Obra o Artículo"
description: "Resumen claro de 1 a 3 oraciones que describe la publicación. Este texto aparece en la tarjeta del listado y en los metadatos SEO."
date: YYYY-MM-DD
cover: "nombre-semantico-portada.jpg"
author: "Nombre del Autor o Colectivo"
---

Párrafo introductorio de la publicación. Redactado en Markdown limpio.

## Primer Subtítulo

Texto del artículo. Recuerda utilizar cursivas para nombres de obras (*Geometrías Precolombinas*) y negritas para énfasis conceptuales (**danza contemporánea**).

### Ficha Técnica o Créditos (si aplica)

- **Dirección y Coreografía:** Darla Alarcón y Jean Correa
- **Interpretación:** Elenco Geometrías Vivas
- **Diseño Sonoro:** Luis Andrés Hinojosa
- **Registro Audiovisual:** Francisco Tama
```

### Reglas críticas de redacción:
* **Fecha**: Siempre en formato ISO `YYYY-MM-DD` (ejemplo: `2026-11-25`). El sistema la formateará automáticamente a español ("25 de noviembre de 2026") en la UI.
* **Cero HTML inline decorativo**: No usar `<div class="post-text-block">` ni estilos en línea.
* **Cierre de marcas**: Asegurarse de que cada `**` o `*` esté debidamente cerrado en la misma línea.

---

## Paso 4: Agregar Galerías o Videos (Opcional)

Si el contenido cuenta con galería fotográfica o video de YouTube:

### Galería de Fotos:
```html
<div class="post-gallery-grid">
  <div class="gallery-item"><img src="/assets/images/nombre-galeria-1.jpg" alt="Descripción de la foto 1" loading="lazy"></div>
  <div class="gallery-item"><img src="/assets/images/nombre-galeria-2.jpg" alt="Descripción de la foto 2" loading="lazy"></div>
</div>
```
*(Importante: No sangrar las etiquetas HTML con 4 espacios para evitar que Markdown las interprete como código).*

### Video Incrustado:
```html
<div class="post-video-block">
  <iframe src="https://www.youtube.com/embed/ID_DEL_VIDEO" title="Título del Video" allowfullscreen></iframe>
</div>
```

---

## Paso 5: Validación y Build

Ejecuta el comando de compilación para comprobar la validez de los esquemas Zod y la optimización de las imágenes:

```bash
cd c:\Users\jean\Desktop\code\GV; npm run build
```

Revisa que:
1. El build termine con código 0 (`Complete!`).
2. La nueva página figure en la lista generada (`dist/<coleccion>/<slug>/index.html`).
3. Astro haya optimizado la nueva imagen a WebP sin reportar rutas no encontradas.
