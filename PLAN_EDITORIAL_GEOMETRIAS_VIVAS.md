# Plan Estratégico y Editorial — Geometrías Vivas
**Autoría:** Darla Alarcón & Jean Correa  
**Sello Editorial:** *Geometrías Vivas Ediciones*  
**Formato de Lanzamiento:** Digital Inmediato (PDF Interactivo / EPUB) con proyección a Impresión Física (Print on Demand / Tiraje Artesanal)

---

## 1. Visión del Sello Editorial

El sello editorial de **Geometrías Vivas** no es solo un repositorio de memorias artísticas, sino un **dispositivo de legitimación teórica, transferencia pedagógica y sostenibilidad económica**. 

Los textos existentes ya cuentan con un rigor conceptual sobresaliente (articulando autores como Paxton, Lepkoff, Guattari, el sentipensar andino y la estética decolonial). El objetivo de esta publicación en dos tomos es separar con claridad dos nichos complementarios pero con necesidades distintas: **la investigación somática/corporal** y **la gestión política/callejera de la precariedad**.

```mermaid
flowchart TD
    Web["Artículos Web Abiertos (SEO & Tráfico Orgánico)"] --> Fanzine["Fanzine Aperitivo (Gratuito / Micro-pago $3)"]
    Fanzine --> LeadCapture["Captura de Comunidad / Lista de Interesados"]
    LeadCapture --> Tomo1["Tomo I: Micropolíticas del Cuerpo ($10 - $15)"]
    LeadCapture --> Tomo2["Tomo II: Territorio y Resistencia ($10 - $15)"]
    Tomo1 & Tomo2 --> Pack["Pack Colección Completa + Taller / Masterclass ($25 - $35)"]
    Pack --> EdicionFisica["Futura Edición Impresa (Eventos, Jams, Ferias)"]
```

---

## 2. Arquitectura de los Dos Tomos

### Tomo I: *Micropolíticas del Cuerpo: Somática, Contact Improvisación y Ética del Cuidado*
> **Enfoque:** Práctica escénica, conciencia somática, pedagogía del contacto y marcos éticos en el movimiento.  
> **Público Objetivo:** Bailarines, estudiantes de artes escénicas, practicantes de Contact Improvisación, talleristas y asistentes a encuentros/jams.

#### Estructura de Contenidos:
1. **Prólogo a Dos Voces:** El cuerpo que escucha y la palabra que sostiene (Jean Correa & Darla Alarcón).
2. **Capítulo 1: La Arquitectura Sináptica y el Salto al Vacío:**
   * Diálogo Lepkoff-Paxton: La danza como cuestionamiento en tiempo real.
   * La caída y la física gravitacional como lenguaje dialógico.
3. **Capítulo 2: Límites, Consentimiento y Prevención del Daño:**
   * Dinámicas de poder en el *jam* y el salón de entrenamiento.
   * Protocolos del cuidado: cómo generar espacios de contacto libres de violencia y revictimización.
4. **Capítulo 3: Memoria Ancestral y Somática Andina:**
   * Cruce epistémico: el Contact Improvisación dialogando con la cosmogonía andina y la memoria territorial.
5. **Sección Inédita / Valor Agregado:**
   * *Bitácora del EIMCILA (Quito)*: Notas de campo y transcripción de debates reales entre maestrxs.
   * *Cartografía de Ejercicios Somáticos*: 5 partituras/guías de movimiento para laboratorios de improvisación individual y en duplas.

---

### Tomo II: *Territorio, Calle y Resistencia: Guía de Autogestión y Creación en Espacios No Convencionales*
> **Enfoque:** Gestión cultural independiente, micropolíticas del afecto, ocupación del espacio público y supervivencia del artista escénico.  
> **Público Objetivo:** Gestores culturales independientes, directores, colectivos comunitarios, artistas de circo/calle y creadores autogestivos.

#### Estructura de Contenidos:
1. **Prólogo:** La calle como escenario no domesticado (Darla Alarcón & Jean Correa).
2. **Capítulo 1: Anatomía de la Precariedad y Máquinas Deseantes:**
   * De la institución formal al asfalto: Guattari y la economía de los afectos.
   * La Tribu / Fuera de la Caja: Experiencia de creación comunitaria frente a la ausencia de financiamiento.
3. **Capítulo 2: El Semáforo como Escuela y Trinchera:**
   * La pedagogía del semáforo: confrontar al transeúnte y desestabilizar la torre de marfil académica.
   * La economía de subsistencia: el acto de "semaforear" como entrenamiento corporal y político.
4. **Capítulo 3: Rituales Itinerantes: Conjurando el Espacio Público:**
   * Caso de estudio: U-miña, Geometrías Vivas y ENTEPOLA 2025 en el sur de Guayaquil.
   * Autoficción y memoria documental en el espacio público hostil.
5. **Sección Inédita / Valor Agregado ("Manual Práctico de Gestión"):**
   * *Checklist de Autogestión Callejera*: Logística, permisos, seguridad del elenco y resolución de conflictos en calle.
   * *Matriz de Sostenibilidad Afectiva*: Cómo sostener un elenco sin presupuesto estatal a través del intercambio de saberes y micro-economías.

---

## 3. El Fanzine Aperitivo: Estrategia de Atracción y Validación

Para no esperar a tener maquetados los libros completos para empezar a generar tracción y monetización, se diseña una **publicación intermedia de bajo coste / alto impacto**:

* **Nombre sugerido:** *Geometrías Vivas: Cuaderno de Campo #0 — Cartografías del Cuerpo y la Calle*.
* **Extensión:** 16 a 24 páginas.
* **Contenido:**
  * Extracto del manifiesto de Geometrías Vivas.
  * Resumen del marco ético de cuidado en el Contact Improvisación.
  * Un mapa visual de la experiencia del semáforo y la calle en Guayaquil.
  * Fotos analógicas/digitales en blanco y negro de los procesos.
* **Modelo de Acceso:**
  * **Descarga Libre con Registro (Lead Magnet)**: Se descarga dejando correo y WhatsApp en la web (crea la base de datos para la preventa de los tomos).
  * **Aportación Solidaria Opcional**: $2.00 o $3.00 vía PayPhone / Transferencia / Ko-fi.
  * **Físico en funciones**: Impreso en A5 doblado (fanzine clásico) para repartir o vender a $2.00 en cada presentación de repertorio.

---

## 4. Embudo de Monetización y Plataforma Técnica en Astro

Integración sin fricciones en el sitio web actual (`GV`):

### A. Nueva Vista `/editorial/publicaciones` o Bloques en `/editorial`
* **Página de Catálogo Editorial**:
  * Ficha estética de cada tomo con mockups 3D del libro digital/físico.
  * Índice completo y lectura de las primeras 5 páginas (Preview interactivo).
  * Reseñas o palabras de artistas invitados/maestros de la red.
* **Llamadas a la acción (CTAs) dentro de los artículos existentes**:
  * Al final de artículos como *Cuerpos en Diálogo...*, agregar un banner editorial escopado:
    > *"Este artículo forma parte del Tomo I: Micropolíticas del Cuerpo. [Conoce la edición expandida y la guía de ejercicios aquí →]"*

### B. Canales de Pago Adaptados a la Realidad Local e Internacional
1. **Ecuador (Local - Cero fricción)**:
   * **Botón PayPhone Directo**: Permite pago con tarjeta de débito/crédito ecuatoriana sin registrarse.
   * **Transferencia Bancaria (Pichincha / Guayaquil / Produbanco)**: Botón interactivo con copia de datos en un clic + enlace a WhatsApp con mensaje pre-rellenado para recibir el comprobante y enviar el enlace de descarga seguro.
2. **Internacional (Fácil acceso)**:
   * **Gumroad** o **Lemon Squeezy**: Permite cobrar en dólares por tarjeta o PayPal y maneja la entrega automática del PDF con marca de agua personalizada anti-piratería.

---

## 5. Hoja de Ruta de Implementación

| Fase | Tarea Principal | Entregable Clave |
| :--- | :--- | :--- |
| **Fase 1** | **Curaduría & Estructura de Índices** | Índices definitivos de Tomo I y Tomo II con asignación de materiales inéditos. |
| **Fase 2** | **Creación del Fanzine #0 (Aperitivo)** | Documento maquetado (PDF A5) listo para web e impresión rápida. |
| **Fase 3** | **Diseño de la Landing Editorial en Astro** | Componente de catálogo `/editorial/publicaciones` + banners de conversión en artículos existentes. |
| **Fase 4** | **Configuración de Pasarela de Cobro** | Integración de botones PayPhone / WhatsApp Directo / Gumroad en la web. |
| **Fase 5** | **Maquetación y Lanzamiento de Tomo I** | Publicación del Tomo I (Preventa + Lanzamiento oficial digital). |
| **Fase 6** | **Maquetación y Lanzamiento de Tomo II** | Publicación del Tomo II y oferta del pack combinado (Tomo I + II). |
