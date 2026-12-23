# Propuesta de Escalabilidad Frontend y Estado de Implementación
## Plataforma Digital: Geometrías Vivas

---

## 1. Resumen Ejecutivo y Diagnóstico

El sitio web original de **Geometrías Vivas** (heredado de un volcado/scraping de Zyro) presentaba múltiples cuellos de botella:
* Código duplicado en más de 18 archivos HTML estáticos.
* Contenido atrapado en etiquetas HTML con estilos inline complejos (`style="color: rgb(26, 26, 26)"`, `dir="auto"`).
* Nombres genéricos y numéricos de cámara en imágenes (`img_1234.jpg`, `darla-bw-...`).
* Fechas desordenadas en texto crudo sin tipado.
* Hoja de estilos monolítica de más de 1,100 líneas con riesgo de colisiones globales.

Se definió e implementó la migración completa hacia **Astro 4 con arquitectura Static Site Generation (SSG)**, logrando Zero-JS por defecto, compresión automática de imágenes a WebP y gestión de contenidos tipada.

---

## 2. Estado de Implementación: Lo que se ha Completado ✅

```
[✓] MIGRACIÓN A ASTRO 4 (SSG)
    ├── [✓] Zero-JS en el cliente por defecto
    ├── [✓] Layouts centralizados: BaseLayout.astro y ArticleLayout.astro
    └── [✓] Componentes reutilizables: Header, Footer, PostCard, SEO

[✓] GESTIÓN DE CONTENIDOS (CONTENT COLLECTIONS)
    ├── [✓] Esquemas Zod estrictos en src/content/config.ts
    ├── [✓] 14 publicaciones migradas a Markdown puro (repertorio, editorial, investigacion)
    ├── [✓] Fechas estandarizadas a formato ISO YYYY-MM-DD con coerción Zod
    ├── [✓] Utilidad de localización src/utils/date.ts ("20 de noviembre de 2026")
    └── [✓] Páginas dinámicas [slug].astro con ordenamiento cronológico descendente

[✓] OPTIMIZACIÓN DE ASSETS MULTIMEDIA
    ├── [✓] 37 imágenes renombradas semánticamente en kebab-case descriptivo
    ├── [✓] Migración de imágenes a src/assets/images/ para procesamiento automático
    ├── [✓] astro:assets con componente <Image /> generando 39 imágenes WebP ligeras
    ├── [✓] Corrección de fotografías de elenco y colaboradoras en artistas.astro
    └── [✓] Favicon vectorial SVG precolombino con fallback a PNG

[✓] ARQUITECTURA CSS MODULAR
    ├── [✓] Descomposición de styles.css monolítico
    ├── [✓] Estilos escopados (<style>) en Header, Footer, PostCard, ArticleLayout, artistas e index
    └── [✓] styles.css global reducido a resets, tipografías y estilos markdown (.post-content-body)

[✓] GOBERNANZA, REGLAS Y SKILLS AGÉNTICAS
    ├── [✓] Creación de AGENTS.md con directrices de desarrollo y arquitectura
    ├── [✓] Skill publicar-contenido-gv (creación de nuevas obras/artículos)
    ├── [✓] Skill migrar-sitio-a-astro (metodología universal de migración)
    ├── [✓] Skill auditar-seo-rendimiento-gv (auditoría de metadatos y a11y)
    ├── [✓] Skill gestion-elenco-artistas (mantenimiento del catálogo de artistas)
    ├── [✓] Skill despliegue-produccion-gv (guía de publicación y hosting)
    └── [✓] Skill curaduria-multimedia-gv (optimización de video y galerías)
```

---

## 3. Arquitectura Actual del Proyecto

```
GV/
├── .agents/
│   └── skills/                   # Habilidades operativas del asistente
│       ├── auditar-seo-rendimiento-gv/
│       ├── curaduria-multimedia-gv/
│       ├── despliegue-produccion-gv/
│       ├── gestion-elenco-artistas/
│       ├── migrar-sitio-a-astro/
│       └── publicar-contenido-gv/
├── public/                       # Archivos estáticos de paso directo
│   ├── assets/images/            # Fotos para galerías HTML crudas
│   ├── favicon.svg               # Favicon moderno SVG
│   ├── favicon.png               # Fallback 32x32
│   └── robots.txt
├── src/
│   ├── assets/images/            # Imágenes procesadas por astro:assets (WebP)
│   ├── components/               # Componentes con estilos escopados (<style>)
│   │   ├── Header.astro          # Navegación y menú responsive
│   │   ├── Footer.astro          # Redes oficiales y copyright dinámico
│   │   ├── PostCard.astro        # Tarjetas de blog con metadatos
│   │   └── SEO.astro             # Metadatos Open Graph y Twitter Cards
│   ├── content/                  # Colecciones tipadas en Markdown
│   │   ├── config.ts             # Esquema Zod (title, description, date, cover, author)
│   │   ├── editorial/            # Ensayos y reflexiones (7 entradas)
│   │   ├── investigacion/        # Ponencias y revistas académicas (2 entradas)
│   │   └── repertorio/           # Obras escénicas y videodanza (5 entradas)
│   ├── layouts/
│   │   ├── BaseLayout.astro      # Shell global y SEO
│   │   └── ArticleLayout.astro   # Plantilla para lectura de obras y artículos
│   ├── pages/                    # Rutas y páginas dinámicas
│   │   ├── index.astro           # Portada principal (Hero y Sobre Nosotros)
│   │   ├── artistas.astro        # Directores, Elenco y Colaboradores
│   │   ├── editorial/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── investigacion/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   └── repertorio/
│   │       ├── index.astro
│   │       └── [slug].astro
│   ├── styles/
│   │   └── styles.css            # Resets, tipografía global y .post-content-body
│   └── utils/
│       └── date.ts               # Formateador de fechas en español
├── AGENTS.md                     # Reglas inmutables del repositorio
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 4. Backlog de Tareas Pendientes y Próximas Fases 📋

Aunque el sitio ya es 100% funcional y compila sin errores (`npm run build` en ~8s generando 19 páginas), las siguientes tareas permitirán llevar el proyecto a su estado definitivo en producción:

### Fase A: Despliegue en Producción y Dominio Canónico (Inmediata)
- [ ] **Configurar URL canónica en `astro.config.mjs`**: Definir el valor final de `site` (ej. `https://geometriasvivas.com` o la URL de Cloudflare Pages).
- [ ] **Integrar sitemap automático**: Instalar y configurar `@astrojs/sitemap` para generar automáticamente `sitemap-index.xml` en cada build.
- [ ] **Automatización de Despliegue (CI/CD)**: Conectar el repositorio a **Cloudflare Pages** o **Netlify** para compilaciones automáticas cada vez que se haga un push.
- [ ] **Configuración de DNS y SSL**: Conectar el dominio personalizado con certificado SSL gratuito (HTTPS forzado).

### Fase B: Datos Estructurados Schema.org (SEO Avanzado)
- [ ] **Enriquecer `SEO.astro` con JSON-LD**:
  - `PerformingArtsGroup` en la página de inicio (con miembros: Darla Alarcón, Jean Correa, país: Ecuador).
  - `CreativeWork` / `TheaterEvent` en las obras de repertorio.
  - `ScholarlyArticle` en los artículos de investigación (vinculando a revistas como F-ILIA o congresos).

### Fase C: Modelado de Colección para Artistas (Escalabilidad de Elenco)
- [ ] **Migrar `src/pages/artistas.astro` a Content Collection**:
  - Actualmente los textos y fotos de los artistas están codificados dentro del archivo `artistas.astro`.
  - Crear la colección `src/content/artistas/` tipada con campos: `nombre`, `rol`, `bio`, `foto`, `creditos_foto`, `seccion` (`directores` | `elenco` | `colaboradores`), y `orden`.
  - Esto permitirá que cualquier nuevo integrante se agregue simplemente creando un archivo `.md`.

### Fase D: Optimización Multimedia Avanzada (Core Web Vitals)
- [ ] **Fachada Ligera de Videos (Lite-YouTube)**:
  - Reemplazar los iframes de YouTube en Markdown por componentes de carga bajo demanda (mostrar solo la miniatura y botón de play, descargando el reproductor únicamente cuando el usuario hace clic).
- [ ] **Lightbox para Galerías Fotográficas**:
  - Integrar una solución Zero-JS o script mínimo accesible (`<dialog>`) para permitir ampliar a pantalla completa las fotos de las performances en espacios públicos.

### Fase E: Panel de Gestión Visual para el Colectivo (Opcional a Mediano Plazo)
- [ ] **Integración de Git-based CMS (Keystatic o Decap CMS)**:
  - Configurar un panel visual (`/admin`) donde los artistas y directores de Geometrías Vivas puedan redactar notas de prensa, subir fotos de ensayos y publicar obras sin requerir conocimientos técnicos de Git o Markdown.

---

## 5. Mantenimiento y Buenas Prácticas

* **Nuevas publicaciones**: Utilizar la skill `publicar-contenido-gv` para garantizar que las portadas queden en `src/assets/images/` y las fechas en ISO `YYYY-MM-DD`.
* **Nuevos artistas**: Utilizar la skill `gestion-elenco-artistas` para mantener los créditos fotográficos y el componente `<Image />`.
* **Verificación de Compilación**: Antes de cualquier commit o push a producción, ejecutar siempre:
  ```bash
  npm run build
  ```
