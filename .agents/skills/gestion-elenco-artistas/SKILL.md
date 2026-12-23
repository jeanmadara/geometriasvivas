---
name: gestion-elenco-artistas
description: Guía para agregar, actualizar y auditar perfiles de artistas, directores, elenco de obras y colaboradores en la página de Artistas de Geometrías Vivas (artistas.astro). Usar cuando el usuario pida agregar nuevos integrantes, cambiar biografías o actualizar fotos del equipo.
---

# Gestión de Elenco y Artistas — Geometrías Vivas

Esta skill guía el mantenimiento y actualización de la página `src/pages/artistas.astro`, garantizando la uniformidad en estilos, créditos fotográficos y optimización de imágenes con `astro:assets`.

---

## 1. Estructura de la Página de Artistas

La página se divide en tres secciones claramente estructuradas:

1. **Sección 1: Directores** (`.artists-directors`)
   * Perfiles de Jean Correa y Darla Alarcón.
   * Tarjetas grandes `.artist-card-lg` con imagen de 600x700 px y foto central a dúo `.artist-duo-photo-center`.
2. **Sección 2: Las Conjuras de la Umiña / Elenco 2026** (`.artists-cast-section`)
   * Intérpretes y bailarines de la obra en cuadrícula `.cast-grid`.
   * Bloque destacado para músicos invitados (`.musician-spotlight`).
3. **Sección 3: Artistas Colaboradores** (`.artists-collaborators-section`)
   * Creadores multidisciplinarios (dirección audiovisual, fotografía, artes visuales, producción) en cuadrícula `.collaborators-grid`.

---

## 2. Preparación y Nomenclatura de Fotografías

Cada integrante nuevo o actualizado debe contar con una fotografía procesable por Astro:

1. **Nomenclatura Semántica Obligatoria (kebab-case)**:
   * Directores: `directora-darla-alarcon.jpg`, `director-jean-correa.jpg`
   * Elenco: `elenco-<nombre>-<apellido>.jpg` (ej. `elenco-maria-fernanda-lara.jpg`)
   * Músicos: `musico-<nombre>-<apellido>.jpg` (ej. `musico-luis-mendoza.jpg`)
   * Colaboradores: `colaborador-<nombre>-<apellido>.jpg` (ej. `colaborador-francisco-tama.jpg`)
2. **Ubicación del Archivo**:
   * Guardar la imagen en: `src/assets/images/`.
   * Proporción recomendada: vertical (3:4 o 4:5), resolución mínima de 800x1000 px.

---

## 3. Plantilla de Tarjeta de Artista (`.artist-card`)

Para agregar un nuevo integrante al Elenco o a Artistas Colaboradores en `src/pages/artistas.astro`:

```astro
<!-- Nombre del Artista -->
<div class="artist-card">
  <div class="artist-card__img-wrap">
    <Image 
      src={getImage("elenco-o-colaborador-nombre-apellido.jpg")} 
      alt="Nombre Completo del Artista" 
      width={400} 
      height={500} 
      format="webp" 
      class="artist-img" 
    />
    <span class="photo-credit">Foto: @usuario_credito</span>
  </div>
  <div class="artist-card__info">
    <h3 class="artist-name lobster-font">Nombre Completo del Artista</h3>
    <h4 class="artist-role">ROL EN MAYÚSCULAS (ej. BAILARINA, ARTISTA VISUAL)</h4>
    <p class="artist-bio">
      Biografía concisa (entre 3 y 5 líneas). Describir su formación académica, investigación corporal y aportes a la propuesta de Geometrías Vivas.
    </p>
  </div>
</div>
```

---

## 4. Reglas Críticas de Diseño y Tipografía

* **Nombres**: Siempre con la clase utilitaria `lobster-font` (`<h3 class="artist-name lobster-font">`).
* **Roles**: Siempre en mayúsculas sostenidas, con letra espaciada mediante `.artist-role`.
* **Créditos de Foto**: Siempre presentes mediante `<span class="photo-credit">Foto: ...</span>`. Si no hay fotógrafo específico, indicar el colectivo o archivo.
* **Componente `<Image />`**: Utilizar siempre la función helper local:
  ```ts
  const getImage = (name: string) => {
    const path = `/src/assets/images/${name}`;
    if (!images[path]) throw new Error(`Image not found: ${path}`);
    return images[path]();
  };
  ```

---

## 5. Verificación de Compilación

Tras cualquier modificación en `artistas.astro`:
```bash
cd c:\Users\jean\Desktop\code\GV; npm run build
```
Asegurarse de que no salte la excepción `Image not found: ...` y que todas las tarjetas compilen con dimensiones proporcionales.
