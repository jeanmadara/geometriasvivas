---
name: curaduria-multimedia-gv
description: Directrices y técnicas para incrustar, optimizar y diseñar galerías fotográficas y componentes de videodanza en Geometrías Vivas. Usar cuando el usuario pida agregar videos de YouTube, galerías de fotos de giras/festivales o resolver problemas de rendimiento visual.
---

# Curaduría Multimedia y Video — Geometrías Vivas

Esta skill establece los estándares para integrar registros visuales de danza contemporánea (videodanza, ensayos, teasers y galerías fotográficas) manteniendo un puntaje perfecto de Core Web Vitals y diseño responsive.

---

## 1. Incrustación Eficiente de Videos (YouTube / Vimeo)

Los iframes estándar de YouTube bloquean el hilo principal y descargan scripts pesados antes de que el usuario decida reproducir el video.

### A. Estándar de Incrustación en Markdown:
```html
<div class="post-video-block">
  <iframe 
    src="https://www.youtube.com/embed/ID_DEL_VIDEO" 
    title="Título de la Obra o Registro" 
    loading="lazy" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
    allowfullscreen>
  </iframe>
</div>
```

### Reglas críticas para videos:
* **`loading="lazy"`**: Obligatorio para evitar descargas anticipadas en navegadores móviles.
* **Proporción 16:9**: El contenedor `.post-video-block` mantiene el aspect ratio responsive evitando desbordamientos en pantallas pequeñas.
* **Cero sangría de 4 espacios**: Nunca indentar con espacios el bloque HTML dentro de archivos `.md`.

---

## 2. Galerías Fotográficas en Cuadrícula

Para registros de performances itinerantes y obras con múltiples tomas fotográficas (ejemplo: *Geometrías Precolombinas*):

### A. Estructura HTML para Markdown:
```html
<div class="post-gallery-grid">
  <div class="gallery-item">
    <img src="/assets/images/obra-galeria-1.jpg" alt="Detalle coreográfico en espacio público" loading="lazy">
  </div>
  <div class="gallery-item">
    <img src="/assets/images/obra-galeria-2.jpg" alt="Interacción de movimiento y territorio" loading="lazy">
  </div>
  <div class="gallery-item">
    <img src="/assets/images/obra-galeria-3.jpg" alt="Danza contemporánea y memoria ancestral" loading="lazy">
  </div>
</div>
```

### B. Reglas de Assets para Galerías:
1. **Ubicación**: Las imágenes referenciadas en las galerías crudas deben existir en `public/assets/images/` para ser servidas directamente por el servidor estático.
2. **Nombres Semánticos**: Seguir la convención `<obra-o-articulo>-galeria-<numero>.<ext>`. Prohibidos nombres numéricos de cámara (`_dsc2488.jpg`).
3. **Dimensiones y Peso**:
   * Las fotos de galería deben estar pre-comprimidas (máximo 300 kB por foto) y tener dimensiones uniformes (resolución recomendada: 1200x800 px o proporción 3:2).

---

## 3. Prevención de Cumulative Layout Shift (CLS)

Para evitar que la página "salte" mientras cargan las fotos o videos:
* Todo iframe o bloque de video debe tener un contenedor padre con aspect ratio definido (`aspect-ratio: 16 / 9;` o altura fija).
* Las fotos de galería deben tener estilos en el contenedor (`.gallery-item { height: 240px; overflow: hidden; border-radius: 12px; }`) con `object-fit: cover` en la imagen.

---

## 4. Verificación de Rendimiento

Tras agregar nuevos elementos multimedia:
1. Ejecutar `npm run build` para asegurar que las rutas sean válidas.
2. Comprobar que en dispositivos móviles las galerías colapsen limpiamente a una columna sin generar desplazamiento horizontal (`overflow-x`).
