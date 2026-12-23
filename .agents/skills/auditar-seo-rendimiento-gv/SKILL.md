---
name: auditar-seo-rendimiento-gv
description: Auditoría exhaustiva de SEO técnico, metadatos Open Graph, Core Web Vitals, accesibilidad y consistencia de contenido para Geometrías Vivas (Astro 4). Usar cuando el usuario pida auditar el sitio, verificar SEO, optimizar metadatos o revisar errores antes de un lanzamiento.
---

# Auditoría de SEO y Rendimiento — Geometrías Vivas

Esta skill proporciona una lista de verificación y procedimientos automatizables para auditar el SEO técnico, la integridad de metadatos y el rendimiento del sitio antes de cualquier publicación o despliegue.

---

## 1. Auditoría de Metadatos en Content Collections

Para cada archivo `.md` en `src/content/repertorio/`, `src/content/editorial/` e `src/content/investigacion/`:

### A. Longitud y Calidad del Título y Descripción:
* **`title`**: Entre 30 y 60 caracteres. Debe ser evocador y claro (evitar títulos genéricos).
* **`description`**: Entre 120 y 160 caracteres. Debe sintetizar el tema para snippets de Google y tarjetas de WhatsApp/redes.
* **`date`**: Formato ISO estricto `YYYY-MM-DD` (ej. `2026-11-20`).
* **`author`**: Recomendado en `editorial` e `investigacion` para enriquecer metadatos de autoría y créditos.

### B. Verificación de Imágenes de Portada (`cover`):
* Verificar que el archivo especificado en `cover: "..."` exista físicamente en `src/assets/images/`.
* Comprobar que no contenga espacios ni caracteres extraños en el frontmatter (ej. saltos de línea `\n`).

---

## 2. Auditoría de Open Graph y Redes Sociales

Verificar el componente `src/components/SEO.astro` y las etiquetas generadas en `dist/`:

1. **Etiquetas Requeridas en el `<head>`**:
   * `<meta property="og:title" content="..." />`
   * `<meta property="og:description" content="..." />`
   * `<meta property="og:image" content="..." />` (Debe apuntar a una imagen válida con URL absoluta o relativa correcta).
   * `<meta property="og:type" content="website" | "article" />`
   * `<meta name="twitter:card" content="summary_large_image" />`
2. **Favicon**:
   * Verificar que `BaseLayout.astro` tenga cargado el favicon vectorial SVG y el PNG de respaldo:
     ```html
     <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
     <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
     ```

---

## 3. Auditoría de Rendimiento y Assets

1. **Compresión WebP**:
   * Tras ejecutar `npm run build`, revisar que todas las imágenes mostradas en `dist/_astro/` se hayan transformado a `.webp`.
   * Verificar que las imágenes destacadas de primer plano (Hero en `index.astro` o imagen principal en `ArticleLayout.astro`) tengan `loading="eager"`.
   * Verificar que las imágenes de tarjetas en listados (`PostCard.astro`) tengan `loading="lazy"`.
2. **Cero JS Innecesario**:
   * Asegurarse de que el sitio no cargue bibliotecas JavaScript cliente pesadas. Solo debe existir el script mínimo de navegación en `BaseLayout.astro`.

---

## 4. Auditoría de Enlaces y Accesibilidad (a11y)

1. **Textos Alternativos (`alt`)**:
   * Cada `<Image />` o `<img>` debe contar con un atributo `alt` significativo (ej. `"Danza contemporánea Geometrías Vivas en Museo Manta"` en lugar de `"foto"` o `""`).
2. **Enlaces Externos**:
   * Todo enlace externo (redes sociales, revistas externas) debe incluir `target="_blank"` y `rel="noopener noreferrer"`.
3. **Enlaces de Marca**:
   * Confirmar que solo se apunte a Instagram y YouTube oficiales (`@geometriasvivas`). Prohibidos enlaces a redes inactivas.

---

## 5. Comando de Comprobación Final

Ejecutar la compilación para validar que no haya referencias rotas:
```bash
cd c:\Users\jean\Desktop\code\GV; npm run build
```
Si el build finaliza sin advertencias y todas las páginas se generan correctamente en `dist/`, el sitio está listo para producción.
