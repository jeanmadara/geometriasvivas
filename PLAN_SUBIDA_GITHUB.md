# Plan de Subida a GitHub — Geometrías Vivas

Este documento define la estrategia paso a paso para inicializar Git, configurar `.gitignore`, subir el proyecto **Geometrías Vivas** (Astro 4 SSG) a GitHub y mantener una estructura escalable tanto para el código y los archivos multimedia como para la gestión de `AGENTS.md` y `.agents/skills/`.

---

## 1. Estado Actual del Repositorio (Desplegado)

* **Repositorio en GitHub**: `https://github.com/jeanmadara/geometriasvivas` (rama principal `main`).
* **Despliegue activo**: **GitHub Pages** con **GitHub Actions** (`.github/workflows/deploy.yml`) en dominio propio **`https://geometriasvivas.com`**.
* **Tamaño actual observado**:
  * `src/`: ~7.74 MB (código Astro, colecciones Markdown e imágenes optimizables).
  * `public/`: ~50.03 MB (archivos estáticos directos; incluye PDFs pesados como `public/documentos/GV_congreso2026.pdf` de ~17.5 MB, `public/dossiers/dossier-geometrias-precolombinas.pdf` de ~13.0 MB y `public/dossiers/dossier-rituales-itinerantes.pdf` de ~8.9 MB).
* **Directorios generados ignorados**: `node_modules/`, `dist/`, `.astro/`.
* **Configuración de agentes versionada**:
  * `AGENTS.md` en la raíz.
  * 6 skills en `.agents/skills/` (`auditar-seo-rendimiento-gv`, `curaduria-multimedia-gv`, `despliegue-produccion-gv`, `gestion-elenco-artistas`, `migrar-sitio-a-astro`, `publicar-contenido-gv`).

---

## 2. Política de `.gitignore` (Qué ignorar y qué versionar)

Antes de ejecutar `git add`, es obligatorio crear un archivo `.gitignore` en la raíz del proyecto.

### 2.1. `.gitignore` recomendado

```gitignore
# Dependencias
node_modules/

# Salidas de compilación y caché de Astro
dist/
.astro/

# Logs y depuración
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
.DS_Store
Thumbs.db

# Variables de entorno y secretos
.env
.env.*
!.env.example

# Editores / IDEs (mantener configuración personal fuera)
.vscode/*
!.vscode/extensions.json
.idea/
*.swp
*.swo

# Estado local de herramientas IA (no compartir sesiones/cachés privadas)
.gemini/
.cursor/
```

### 2.2. Qué SÍ se versiona en GitHub

* **Código y configuración**: `src/`, `astro.config.mjs`, `package.json`, `package-lock.json` (clave para builds reproducibles en CI/CD), `tsconfig.json`.
* **Assets estáticos necesarios para el sitio**: `public/` (favicon, `robots.txt`, `sitemap.xml`, dossiers, documentos y galerías).
* **Documentación y reglas del proyecto**: `README.md`, `AGENTS.md` y `.agents/skills/`.
* **Documentos de planificación**: `PLAN_EDITORIAL_GEOMETRIAS_VIVAS.md`, `PROPUESTA-UX-UI.md`, `PROPUESTA_ESCALABILIDAD_FRONTEND.md` (opcionalmente pueden moverse a una carpeta `docs/` en un commit posterior para mantener la raíz limpia).

---

## 3. Escalabilidad del Proyecto en GitHub

### 3.1. Gestión de Archivos Pesados (PDFs e Imágenes)

Actualmente ningún archivo supera el límite estricto de 100 MB por archivo de GitHub, por lo que la subida inicial funcionará sin bloqueos. Sin embargo, para que el repositorio no se vuelva lento al clonar conforme crezca el repertorio y el archivo académico:

1. **Optimización previa de PDFs**: Comprimir dossiers y ponencias antes de hacer commit (objetivo ideal: < 5 MB por PDF cuando sea posible sin perder legibilidad).
2. **Regla de imágenes**:
   * Toda nueva portada o fotografía de obra/elenco debe ir en `src/assets/images/` para que Astro la procese con `<Image />` en build.
   * Evitar duplicar imágenes entre `src/assets/images/` y `public/assets/images/` salvo cuando sea estrictamente necesario para galerías HTML en Markdown.
3. **Plan de crecimiento (Git LFS o CDN externo)**:
   * Si el directorio `public/dossiers/` y `public/documentos/` supera los ~150–200 MB acumulados, migrar los PDFs a **Git LFS** (`git lfs track "*.pdf"`) o alojarlos en un bucket externo (ej. Cloudflare R2) manteniendo solo los enlaces en el frontmatter.

### 3.2. Flujo de Ramas y Colaboración

* **`main`**: Rama principal siempre estable y lista para producción. Activar protección de rama en GitHub (requerir que los checks pasen antes de hacer merge).
* **Ramas de trabajo**:
  * `content/<nombre>`: Nuevas obras, artículos o ponencias.
  * `feat/<nombre>`: Nuevos componentes, rutas o mejoras visuales.
  * `fix/<nombre>`: Correcciones de estilo, enlaces o SEO.
  * `chore/<nombre>`: Mantenimiento, dependencias o actualización de skills.
* **Convención de commits**: Usar prefijos claros (`feat:`, `content:`, `fix:`, `docs:`, `chore:`).

### 3.3. CI/CD y Despliegue Automático en GitHub Pages

El proyecto ya cuenta con el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que en cada push a `main` (o ejecución manual desde la pestaña *Actions*) ejecuta:

1. `actions/checkout@v4` y `actions/setup-node@v4` (Node.js `20` con caché de `npm`).
2. `npm ci` y `npm run build` (valida también los esquemas Zod de `src/content/config.ts`).
3. `actions/upload-pages-artifact@v3` con `./dist` y `actions/deploy-pages@v4`.

#### Configuración crítica de rutas y dominio en GitHub Pages

Antes de publicar, define cuál de estos dos escenarios usarás:

* **Escenario A — Dominio propio (`https://geometriasvivas.com`) o repositorio de usuario (`<usuario>.github.io`)**: *(Recomendado)*
  * Mantener `site: 'https://geometriasvivas.com'` en `astro.config.mjs` **sin** propiedad `base`.
  * Si usas dominio propio, crear `public/CNAME` con una sola línea: `geometriasvivas.com` (y configurar los registros DNS `A` / `CNAME` apuntando a GitHub Pages).
  * Todas las rutas raíz actuales (`/assets/images/...`, `/dossiers/...`, `/obras/...`) seguirán funcionando sin cambios.
* **Escenario B — Subruta por proyecto (`https://<usuario>.github.io/<repo>/`)**:
  * En `astro.config.mjs`, configurar `site: 'https://<usuario>.github.io'` y `base: '/<repo>'`.
  * **Importante**: Actualmente existen ~18 referencias raíz (`href="/..."` y `src="/..."`) en `src/`, además de rutas en el frontmatter (ej. `dossier: "/dossiers/..."`). En una subruta sin dominio propio habría que prefijarlas con `import.meta.env.BASE_URL` para evitar enlaces e imágenes rotas.

> **Nota sobre `sitemap.xml`**: `astro.config.mjs` importa `@astrojs/sitemap`, pero no lo tiene registrado en `integrations: [sitemap()]`, y actualmente se sirve `public/sitemap.xml` estático (referenciado en `public/robots.txt`). Si activas `@astrojs/sitemap` en el futuro, actualiza también `robots.txt` a `sitemap-index.xml`.

---

## 4. Gestión de `AGENTS.md` y `.agents/skills/`

Versionar `AGENTS.md` y `.agents/skills/` dentro del repositorio de GitHub es una práctica recomendada porque convierte las convenciones editoriales, técnicas y de diseño en **documentación ejecutable compartida** para cualquier desarrollador o agente que clone el proyecto.

### Reglas de mantenimiento y gobernanza

1. **Separación de responsabilidades**:
   * `AGENTS.md`: Reglas globales del repositorio (stack, nomenclatura, fechas, redes sociales, verificación con `npm run build`).
   * `.agents/skills/<nombre>/SKILL.md`: Procedimientos específicos por dominio (publicar contenido, curaduría multimedia, gestión de elenco, auditoría SEO, despliegue).
2. **Cero datos sensibles ni rutas locales**:
   * Nunca incluir claves API, tokens, contraseñas ni rutas absolutas del equipo local (ej. `C:\Users\...`) dentro de `AGENTS.md` o los `SKILL.md`. Usar siempre rutas relativas al proyecto (`src/content/...`, `public/dossiers/...`).
3. **Sincronización con el código (Co-evolución)**:
   * Si se modifica el esquema en `src/content/config.ts`, la estructura de `src/pages/artistas.astro` o la configuración de `astro.config.mjs`, actualizar la skill correspondiente en el **mismo Pull Request**.
4. **Aislamiento de configuración personal**:
   * Mantener `.agents/skills/` versionado, pero ignorar carpetas de estado/sesión local de herramientas IA (`.gemini/`, `.cursor/`, etc.) en `.gitignore`.

---

## 5. Paso a Paso para la Subida Inicial a GitHub

Ejecutar en orden desde la raíz `c:\Users\jean\Desktop\code\GV`:

1. **Verificación previa del proyecto**:
   ```bash
   npm run build
   ```
   Confirmar que compila sin errores antes de crear el historial inicial.

2. **Verificar `.gitignore` y el workflow**:
   Confirmar que `.gitignore` y `.github/workflows/deploy.yml` ya están presentes en el proyecto (si vas a usar dominio propio, añadir también `public/CNAME`).

3. **Inicializar el repositorio Git**:
   ```bash
   git init -b main
   ```

4. **Revisar qué archivos serán rastreados**:
   ```bash
   git status
   ```
   Verificar que **no** aparezcan `node_modules/`, `dist/` ni `.astro/`, y que **sí** aparezcan `src/`, `public/`, `AGENTS.md`, `.agents/skills/` y los archivos de configuración.

5. **Realizar el primer commit**:
   ```bash
   git add .
   git commit -m "chore: initial commit de Geometrías Vivas (Astro 4 + skills)"
   ```

6. **Crear el repositorio en GitHub y conectar el remoto**:
   * Crear un repositorio nuevo en GitHub (sin inicializar `README` ni `.gitignore` en la web para evitar conflictos).
   * Enlazar y subir:
     ```bash
     git remote add origin https://github.com/<usuario-o-org>/<nombre-repo>.git
     git push -u origin main
     ```

---

## 6. Checklist y Configuración DNS en Producción (Completado)

- [x] `.gitignore` configurado para excluir `node_modules/`, `dist/` y `.astro/`.
- [x] `AGENTS.md`, `.agents/skills/` y `.github/workflows/deploy.yml` versionados en `main`.
- [x] GitHub Pages habilitado en **Settings > Pages > Source: GitHub Actions**.
- [x] `public/CNAME` creado con `geometriasvivas.com` y guardado en **Settings > Pages > Custom domain**.
- [x] `astro.config.mjs` mantenido con `site: 'https://geometriasvivas.com'` sin propiedad `base`.
- [x] DNS configurado en **Hostinger**:
  - Registro `ALIAS` conflictivo eliminado.
  - 4 registros `A` (`@`) apuntando a: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
  - Registro `CNAME` para `www` apuntando a `jeanmadara.github.io`.
  - Registros de correo electrónico conservados intactos.
- [ ] Verificar/activar **Enforce HTTPS** en **Settings > Pages** una vez emitido el certificado SSL.
- [ ] Configurar protección de la rama `main` en **Settings > Branches**.
