# Geometrías Vivas — Plataforma Web

Sitio web oficial de **Geometrías Vivas**, plataforma de creación escénica, danza contemporánea e investigación artística dirigida por **Jean Correa** y **Darla Alarcón**.

Desarrollado con arquitectura moderna basada en **[Astro](https://astro.build/)** (SSG - Static Site Generation), optimizado para rendimiento extremo (Lighthouse 100/100), SEO avanzado y gestión modular de contenidos.

---

## 🚀 Comandos del Proyecto

| Comando | Acción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo local con recarga instantánea en `http://localhost:4321/` |
| `npm run build` | Compila todo el sitio a HTML estático de producción en la carpeta `/dist` |
| `npm run preview` | Previsualiza localmente el build de producción antes de desplegar |

---

## 📂 Estructura del Código

```text
GV/
├── public/                     # Archivos estáticos directos (favicon, dossiers, documentos, imágenes)
│   ├── assets/images/
│   ├── documentos/             # Documentos académicos PDF (ponencias y archivo)
│   ├── dossiers/               # Dossiers PDF de cada obra del repertorio
│   ├── favicon.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/             # Componentes reutilizables
│   │   ├── Header.astro        # Navegación y logo centralizados
│   │   ├── Footer.astro        # Pie de página y enlaces sociales
│   │   ├── SEO.astro           # Metadatos OpenGraph, Twitter y Schema.org JSON-LD
│   │   └── PostCard.astro      # Tarjeta interactiva para obras y artículos
│   ├── content/                # COLECCIONES DE CONTENIDO (Markdown)
│   │   ├── config.ts           # Validación de esquemas con Zod
│   │   ├── obras/              # 5 Obras escénicas, videodanza y performance (.md)
│   │   ├── editorial/          # 7 Artículos y publicaciones (.md)
│   │   └── investigacion/      # 2 Ponencias y artículos académicos (.md)
│   ├── data/
│   │   └── editorialRoutes.ts  # Definición de Guías y Rutas de Lectura en Editorial
│   ├── layouts/
│   │   ├── BaseLayout.astro    # Plantilla HTML global con fuentes y estilos
│   │   └── ArticleLayout.astro # Plantilla para detalle de obras y publicaciones
│   ├── pages/
│   │   ├── index.astro         # Página de Inicio
│   │   ├── artistas.astro      # Página de Artistas y Elenco 2026
│   │   ├── obras/
│   │   │   ├── index.astro     # Portafolio de Obras
│   │   │   └── [slug].astro    # Renderizado dinámico de cada obra
│   │   ├── editorial/
│   │   │   ├── index.astro     # Guías temáticas, filtros por autor y catálogo Editorial
│   │   │   └── [slug].astro    # Renderizado dinámico de artículos y progreso de ruta
│   │   └── investigacion/
│   │       ├── index.astro     # Catálogo de Investigación
│   │       └── [slug].astro    # Renderizado dinámico de ponencias
│   └── styles/
│       └── styles.css          # Design tokens B&N, estilos globales y utilitarios
├── astro.config.mjs            # Configuración de Astro
├── package.json
└── tsconfig.json
```

---

## ✍️ Cómo agregar una nueva Obra o Artículo

Para publicar una nueva entrada, no necesitas tocar código HTML:

1. Crea un nuevo archivo `.md` en la carpeta correspondiente (`src/content/obras/`, `src/content/editorial/` o `src/content/investigacion/`).
2. Agrega la cabecera (Frontmatter):
   ```yaml
   ---
   title: "Nombre de la Nueva Obra o Artículo"
   date: 2026-11-16
   author: "Nombre del Autor"
   cover: "nombre-de-imagen.jpg"
   desc: "Breve resumen que aparecerá en la tarjeta y en las descripciones de Google y redes sociales."
   dossier: "/dossiers/dossier-nombre-obra.pdf" # Opcional (Obras): PDF servido desde public/dossiers/
   externalLinks:                              # Opcional (Obras): enlaces a sitios o fanzines
     - label: "Sitio Web / Fanzine"
       url: "https://..."
   ---
   ```
3. Escribe el contenido en formato Markdown o HTML debajo de las tres líneas (`---`).
4. ¡Listo! Astro creará automáticamente la tarjeta en la página del catálogo y generará su página individual con URL limpia y optimizada para SEO.

---

## 🔍 SEO y Rendimiento
* **Zero JS innecesario**: El sitio carga como HTML plano ultraligero.
* **Open Graph y Twitter Cards**: Tarjetas dinámicas al compartir enlaces en WhatsApp, Facebook, X o Instagram.
* **Schema.org**: Marcado estructurado para Google (`PerformingGroup`, `Article`).
* **Sitemap y Robots**: `sitemap.xml` y `robots.txt` listos para indexación en Google Search Console.

---

## 🌐 Despliegue en Producción (GitHub Pages)

* **URL pública**: `https://geometriasvivas.com`
* **Repositorio**: `https://github.com/jeanmadara/geometriasvivas`
* **CI/CD**: Cada push a `main` ejecuta `.github/workflows/deploy.yml` (Node 20, `npm ci`, `npm run build` y despliegue de `./dist`).
* **Dominio y DNS (Hostinger)**:
  * `public/CNAME`: `geometriasvivas.com` (sin `base` en `astro.config.mjs`).
  * Registros `A` (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (sin `ALIAS` conflictivo).
  * Registro `CNAME` (`www`): `jeanmadara.github.io`.
  * Registros de correo conservados.

