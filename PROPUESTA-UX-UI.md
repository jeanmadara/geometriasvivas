# Propuesta de Mejora UX/UI — Geometrías Vivas

Documento de diagnóstico y plan de implementación por fases para elevar la experiencia de usuario (UX), la identidad visual (UI), la accesibilidad y la arquitectura de información del sitio web de **Geometrías Vivas** (Astro 4 SSG, Zero-JS por defecto).

---

## 1. Diagnóstico Actual (Basado en el Código)

Tras revisar los layouts, componentes, páginas y estilos globales (`src/styles/styles.css`, `BaseLayout.astro`, `Header.astro`, `Footer.astro`, `PostCard.astro`, `ArticleLayout.astro`, `index.astro`, `artistas.astro`), se identifican los siguientes puntos de mejora:

### 1.1 Identidad Visual y Sistema de Diseño
* **Inconsistencia cromática**: El pie de página usa un tono tierra cálido (`#7A6B5F`), mientras que tarjetas, enlaces y etiquetas de artículos usan acentos violetas (`#673de6`, `#8c85ff`) heredados de plantilla. No existe una paleta unificada que refleje cuerpo, territorio, iconografía precolombina y tecnología.
* **Ausencia de Design Tokens**: Colores, espaciados, radios de borde y sombras están hardcodeados en cada componente `.astro` en lugar de centralizarse en variables CSS (`:root`).
* **Logo en Header**: El logotipo en `Header.astro` es un `<svg>` con `<text font-family="sans-serif">` genérico, sin aprovechar la identidad tipográfica ni el símbolo de marca (`geometrias-vivas-simbolo.png`).
* **Contraste y Accesibilidad (WCAG)**: El color de fecha `#8c85ff` sobre fondo blanco `#ffffff` en `PostCard.astro` tiene un contraste aproximado de ~3.0:1 (por debajo del mínimo 4.5:1 para texto pequeño).

### 1.2 Experiencia de Usuario (UX) y Arquitectura de Información
* **Página de Inicio (`index.astro`)**: Solo muestra el Hero (sin botón de acción/CTA) y un bloque "Sobre nosotros" con 5 párrafos largos en `text-align: justify`. Quien llega al inicio no ve las obras de **Repertorio**, los ensayos de **Editorial** ni las publicaciones de **Investigación** sin navegar manualmente al menú.
* **Footer (`Footer.astro`)**:
  * La columna **Investigación** está completamente vacía (solo el título).
  * Teléfono y correo son texto plano (`<p>`), no enlaces interactivos (`tel:` / `mailto:`).
  * El copyright está en inglés (`All rights reserved.`) en un sitio 100% en español.
* **Página de Artistas (`artistas.astro`)**: Es una página extensa sin navegación rápida interna (anclas o pestañas entre *Directores*, *Elenco 2026* y *Colaboradores*) y con saltos en la jerarquía de encabezados (`h1` → `h3`, `h2` → `h4`).
* **Listados y Artículos (`PostCard.astro`, `ArticleLayout.astro`)**:
  * Faltan metadatos útiles para lectura (tiempo estimado de lectura, tipo de contenido o etiquetas).
  * En artículos no hay navegación a **Anterior / Siguiente** ni **Artículos relacionados** al final.
  * Los videos incrustados (`.post-video-block iframe`) usan altura fija (`height: 480px`) en lugar de `aspect-ratio: 16 / 9` responsivo.
  * Las galerías (`.post-gallery-grid`) no permiten ampliar imágenes al hacer clic.
* **Navegación Móvil y Accesibilidad**:
  * Falta enlace *Skip to content* (`Saltar al contenido`).
  * El botón hamburguesa no actualiza dinámicamente `aria-expanded`, ni soporta cierre con tecla `Escape`.

---

## 2. Propuesta de Mejora UX/UI

### 2.1 Sistema de Diseño (Design Tokens en `src/styles/styles.css`)
Definir variables CSS en `:root` manteniendo la filosofía Zero-JS:
* **Paleta de Marca Propuesta** (a confirmar con el equipo):
  * Primario / Tierra: `#7A6B5F` (o variante oscura `#5C4F45` para alto contraste en texto/botones).
  * Fondo base: `#FAF8F5` (marfil cálido) o `#FFFFFF` puro + superficie secundaria `#F3EFEA`.
  * Texto principal: `#1D1E20` | Texto secundario: `#52545A`.
  * Acento secundario (tecnología / contemporáneo): Terracota `#B85D43` o Índigo profundo `#4338CA` (con contraste ≥ 4.5:1).
* **Tipografía y Legibilidad**:
  * Mantener `Outfit` para encabezados y `Lobster` para acentos puntuales de marca.
  * Evaluar el cuerpo de texto largo (`ArticleLayout` y `index`): `Roboto Condensed` funciona bien en UI/metadatos, pero una fuente de ancho regular (ej. `Plus Jakarta Sans`, `Inter` o `Source Sans 3`) mejora notablemente la lectura prolongada de ensayos e investigación.
  * Eliminar `text-align: justify` en web (evita "ríos" de espacio en móvil) y usar alineación izquierda con `max-width: 65ch`.

### 2.2 Rediseño de Componentes Estructurales

#### A. Header (`src/components/Header.astro`)
* Integrar símbolo de marca + tipografía consistente (o logo SVG limpio con fuente de marca).
* Añadir estado `:focus-visible` claro para navegación por teclado.
* Agregar enlace accesible `Saltar al contenido` al inicio de `BaseLayout.astro`.
* Mejorar menú móvil: actualizar `aria-expanded`, cerrar con `Escape` y resaltar ruta activa con indicador táctil claro.

#### B. Footer (`src/components/Footer.astro`)
* Completar la columna **Investigación** con enlaces directos a `/repertorio`, `/editorial`, `/investigacion` y `/artistas` (o últimas publicaciones).
* Convertir teléfono (`tel:+593962558509`) y correo (`mailto:geometriasvivas@gmail.com`) en enlaces clicables con icono sutil.
* Localizar el copyright al español: `© {currentYear} Geometrías Vivas. Todos los derechos reservados.`

### 2.3 Mejoras por Página

#### 1. Inicio (`src/pages/index.astro`)
* **Hero con propósito**: Añadir 1–2 CTAs claros (ej. *"Explorar Repertorio"* y *"Conocer el Proyecto"*), mejor contraste con gradiente vertical en `.hero-overlay` y altura adaptable (`min-height: clamp(480px, 75vh, 680px)`).
* **Sobre Geometrías Vivas (Escaneable)**: Sintetizar el bloque inicial en una introducción clara + tarjetas o hitos clave (ej. *Creación Escénica*, *Territorio y Comunidad*, *Tecnología y Archivo*), manteniendo la historia completa accesible sin abrumar en el primer pantallazo.
* **Vitrina Dinámica (Lo Último)**: Mostrar automáticamente desde `astro:content`:
  * 3 obras destacadas de **Repertorio**.
  * 2–3 publicaciones recientes de **Editorial / Investigación**.
* **Cinta de Aliados / Trayectoria**: Mención visual limpia de festivales y espacios colaboradores (Universidad de las Artes, Museo de Manta, ENTÉPOLA, etc.).

#### 2. Artistas (`src/pages/artistas.astro`)
* **Navegación interna (Sub-nav sticky o píldoras)**: Botones de salto rápido: `Directores` · `Elenco 2026` · `Colaboradores`.
* **Jerarquía semántica correcta**: Corregir saltos `h1` → `h2` → `h3`.
* **Tarjetas de artista mejoradas**:
  * Créditos de foto discretos y legibles en esquina o pie de imagen.
  * Opcional: enlaces a Instagram / portafolio / web por artista o colaborador.
  * Espaciado uniforme entre biografías largas y cortas.

#### 3. Listados (`repertorio/`, `editorial/`, `investigacion/`) y `PostCard.astro`
* **Tarjeta destacada (Hero Card)**: La publicación más reciente en ancho completo (imagen + resumen lateral en escritorio).
* **Metadatos accesibles**: Corregir contraste de fecha, mostrar tiempo de lectura aproximado en ensayos/investigación y etiqueta de colección.
* **Micro-interacciones suaves**: Transición sutil en bordes/sombras y estado de foco visible.

#### 4. Vista de Artículo / Obra (`src/layouts/ArticleLayout.astro`)
* **Video responsivo**: Reemplazar `height: 480px` por `aspect-ratio: 16 / 9; width: 100%; height: auto;`.
* **Lightbox ligero (opcional, Vanilla JS mínimo o `<dialog>` nativo)**: Permitir ampliar fotografías de `.post-gallery-grid` al hacer clic sin librerías pesadas.
* **Navegación continua**: Bloque al pie del artículo con **Entrada anterior / Entrada siguiente** dentro de la misma colección.
* **Botón de compartir / copiar enlace** discreto junto a los metadatos.

---

## 3. Plan de Implementación por Fases

| Fase | Alcance | Archivos principales | Impacto |
| :--- | :--- | :--- | :--- |
| **Fase 1: Tokens, Accesibilidad y Shell** | Paleta unificada en `:root`, contraste WCAG, `Header` (skip-link, `aria-expanded`, logo), `Footer` completo en español | `styles.css`, `BaseLayout.astro`, `Header.astro`, `Footer.astro` | Alto (global en todo el sitio) |
| **Fase 2: Home y Vitrina de Contenido** | Hero con CTA, sección "Sobre nosotros" escaneable, grillas dinámicas de `repertorio` y `editorial`/`investigacion` | `index.astro`, `PostCard.astro` | Alto (primera impresión y retención) |
| **Fase 3: Artistas y Navegación Interna** | Sub-menú ancla (`Directores`, `Elenco`, `Colaboradores`), corrección de headings, refinamiento de tarjetas | `artistas.astro` | Medio-Alto |
| **Fase 4: Experiencia de Lectura y Multimedia** | Video 16:9 responsivo, navegación anterior/siguiente en `ArticleLayout`, lightbox nativo con `<dialog>` para galerías | `ArticleLayout.astro`, `[slug].astro`, `styles.css` | Medio-Alto |
| **Fase 5: Verificación y QA** | Pruebas responsive (375px, 768px, 1280px), Lighthouse (Accesibilidad/SEO/Performance) y `npm run build` | Todo el proyecto | Obligatorio |

---

## 4. Decisiones Confirmadas y Ajustes al Plan

Con base en tus respuestas, el diseño y la implementación quedan definidos así:

1. **Identidad Cromática — Minimalista Blanco y Negro**:
   * **Paleta monocromática de alto contraste**: Fondo `#FFFFFF`, superficies sutiles `#F6F6F6` / `#EFEFEF`, bordes `#E2E2E2`, tinta principal `#111111` / `#1D1E20`, tinta secundaria `#555555`, y negro puro `#000000` para botones, estados activos y acentos (eliminando tanto el violeta `#673de6` / `#8c85ff` de plantilla como el marrón `#7A6B5F` del footer para unificar todo en B&N editorial).
   * En `Footer.astro`, pasar a fondo `#111111` (o `#0D0D0D`) con texto blanco `#FFFFFF` para coherencia total con el sistema blanco y negro.
2. **Sistema Tipográfico**:
   * `Outfit` para encabezados y títulos.
   * `Plus Jakarta Sans` (o `Inter`) para cuerpo de texto largo en ensayos, investigación y biografías.
   * `Lobster` reservado exclusivamente para acentos puntuales de marca.
   * `Roboto Condensed` opcional para metadatos compactos (fechas, etiquetas, créditos).
3. **Diferenciación Conceptual y de Interfaz: Obras vs. Editorial**:
   * **Renombre conceptual de "Repertorio" → "Obras"** (en navegación, títulos, breadcrumbs y vitrina; evaluando si mantener redirección o mantener `/obras` + alias `/repertorio` para no romper enlaces existentes).
   * **Diferenciación visual clara**:
     * **Obras**: Enfoque escénico/visual tipo portafolio o ficha técnica (imagen protagonista, formato/año, sinopsis, ficha artística, galería y videodanza).
     * **Editorial**: Enfoque de lectura y crítica (autoría destacada, fecha, tiempo de lectura, filtros por autor).
   * **Filtros por autor** en Editorial (y/o Investigación) para explorar textos de Jean Correa, Darla Alarcón y colaboradores.
4. **Orden de Ejecución**:
   * Iniciar por **Fase 1** (Design Tokens B&N en `styles.css`, tipografía, `Header`, `Footer` y accesibilidad) y **Fase 2** (`index.astro` con Hero + vitrina diferenciada de Obras y Editorial).
   * Continuar luego con **Fase 3** (filtros por autor, diferenciación visual Obras/Editorial y mejoras en `artistas.astro`) y **Fase 4** (lectura y multimedia).

---

## 5. Reserva para Futura Implementación: Modo Oscuro

Para mantener coherencia visual sin transiciones bruscas entre páginas, todas las secciones principales conservan el fondo claro (`#ffffff`). Se guarda la configuración base probada en `/obras` para un futuro toggle global `[data-theme="dark"]` en `:root`:

```css
/* Tokens reservados para futuro Modo Oscuro global */
[data-theme="dark"] {
  --color-bg: #111111;
  --color-surface: #181818;
  --color-surface-alt: #222222;
  --color-border: #2c2c2c;
  --color-ink: #ffffff;
  --color-ink-muted: #c7c7c7;
  --color-ink-subtle: #a3a3a3;
}
```

---

## 6. Estado de Implementación y Pendientes Futuros

### Completado (Fases 1 a 5)
* **Fase 1**: Design tokens B&N en `styles.css`, tipografía legible (`Plus Jakarta Sans` + `Outfit` + `Roboto Condensed`), renombre integral `Repertorio → Obras`, accesibilidad en `BaseLayout` y `Header`, y `Footer` unificado en español.
* **Fase 2**: Rediseño de `index.astro` con Hero con CTAs, sección introductoria con 3 pilares (*Cuerpo, Territorio, Tecnología*), vitrina diferenciada de **Obras** y **Editorial**, y cinta de aliados.
* **Fase 3**: Portafolio claro en `/obras`, diseño de revista con filtros dinámicos por autor en `/editorial`, y sub-navegación *sticky* + jerarquía semántica en `/artistas`.
* **Fase 4**: **Guías temáticas / Rutas de aprendizaje** (`src/data/editorialRoutes.ts`), bloque de 3 rutas en `/editorial` con hitos `Próximamente`, y barra de progreso + navegación paso a paso en `ArticleLayout.astro`.
* **Fase 5**: Auditoría estática de `dist/` (`0` enlaces rotos, `0` imágenes faltantes) e inspección en Chrome (`1280×800` y `375×812`) aprobada en las 6 rutas principales.

### Pendiente (Próximas Iteraciones)
1. **Contenido de los hitos marcados como `Próximamente`** en las 3 rutas de Editorial (cuando se redacten, actualizar `status: 'published'` y `slug` en `src/data/editorialRoutes.ts`).
2. **Mejoras visuales opcionales de artículos**:
   * *Lightbox* nativo con `<dialog>` para ampliar fotografías de `.post-gallery-grid`.
   * Botón discreto de compartir / copiar enlace en `ArticleLayout.astro`.
   * Etiquetas de formato (`category`: `Danza`, `Videodanza`, `Performance`) en el frontmatter de los `.md` de `src/content/obras/` (el diseño de tarjetas ya soporta `category` cuando exista).
3. **Modo Oscuro global (`[data-theme="dark"]`)**: selector de tema en el `Header` usando los tokens reservados en la Sección 5.
4. **Sello Editorial (`PLAN_EDITORIAL_GEOMETRIAS_VIVAS.md`)**:
   * Maquetación del *Fanzine #0* y Tomos I y II.
   * Nueva vista `/editorial/publicaciones` con catálogo y pasarelas (PayPhone / Transferencia / Gumroad).
   * Banners de conversión al pie de los artículos vinculados a cada tomo.
5. **Despliegue y verificación en producción**: publicar el sitio (`dist/`) y validar `sitemap.xml` (ya actualizado a `/obras`) en Google Search Console.
