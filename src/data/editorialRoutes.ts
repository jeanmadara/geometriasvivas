export interface RouteStep {
  slug?: string;
  title: string;
  status: 'published' | 'upcoming';
}

export interface EditorialRoute {
  id: string;
  code: string;
  title: string;
  description: string;
  planRef: string;
  steps: RouteStep[];
}

export interface RouteContext {
  route: EditorialRoute;
  stepNumber: number;
  totalPublished: number;
  prevStep?: RouteStep;
  nextStep?: RouteStep;
  upcomingStep?: RouteStep;
}

export const editorialRoutes: EditorialRoute[] = [
  {
    id: 'contact-improvisacion',
    code: 'Ruta 01',
    title: 'Contact Improvisación, Somática y Ética del Cuidado',
    description:
      'Recorrido por la física relacional del contacto, los límites y el cuidado en el jam, hasta su cruce epistémico con la somática andina.',
    planRef: 'Base Tomo I · Micropolíticas del Cuerpo',
    steps: [
      {
        slug: 'cuerpos-en-dialogo-limites-cuidado-y-la-arquitectura-sinaptica-del-contact-improvisacion',
        title: 'Cuerpos en Diálogo: Límites, Cuidado y Arquitectura Sináptica',
        status: 'published'
      },
      {
        slug: 'memoria-ancestral-e-improvisacion-de-contacto-un-dialogo-epistemico-desde-los-andes',
        title: 'Memoria Ancestral e Improvisación de Contacto desde los Andes',
        status: 'published'
      },
      {
        title: 'Cartografía de ejercicios somáticos y partituras de movimiento',
        status: 'upcoming'
      }
    ]
  },
  {
    id: 'rituales-itinerantes',
    code: 'Ruta 02',
    title: 'Metodología de Rituales Itinerantes',
    description:
      'Del origen conceptual a la intervención en calle: cómo diseñar partituras escénicas, dialogar con la contingencia urbana y activar territorios.',
    planRef: 'Base Tomo II · Territorio, Calle y Resistencia',
    steps: [
      {
        slug: 'rituales-itinerantes-performance-y-territorio',
        title: 'Rituales Itinerantes: Performance y Territorio',
        status: 'published'
      },
      {
        slug: 'rituales-itinerantes-en-el-espacio-publico-performance-y-apropiacion-territorial-en-guayaquil',
        title: 'Intervención y Apropiación Territorial en Guayaquil',
        status: 'published'
      },
      {
        slug: 'rituales-de-resistencia-en-el-sur-de-guayaquil-entepola-2025',
        title: 'Rituales de Resistencia en el Sur de Guayaquil (ENTEPOLA 2025)',
        status: 'published'
      },
      {
        title: 'Manual práctico y partituras para intervención en espacio público',
        status: 'upcoming'
      }
    ]
  },
  {
    id: 'autogestion-ecologia',
    code: 'Ruta 03',
    title: 'Autogestión, Resistencia y Ecología Cultural',
    description:
      'Reflexiones sobre sostenibilidad afectiva frente a la precariedad institucional y prácticas corporales situadas en entornos comunitarios y naturales.',
    planRef: 'Base Tomo II · Gestión y Comunidad',
    steps: [
      {
        slug: 'danza-y-resistencia-a-la-precariedad-institucional',
        title: 'Danza y Resistencia a la precariedad institucional',
        status: 'published'
      },
      {
        slug: 'jornadas-culturales-centro-cultural-las-gilces',
        title: 'Jornadas Culturales Centro Cultural “Las Gilces”',
        status: 'published'
      },
      {
        title: 'Checklist de autogestión callejera y matriz de sostenibilidad afectiva',
        status: 'upcoming'
      }
    ]
  }
];

/**
 * Returns the learning route context for a given editorial article slug.
 */
export function getRouteContextBySlug(slug: string): RouteContext | undefined {
  for (const route of editorialRoutes) {
    const publishedSteps = route.steps.filter((s) => s.status === 'published');
    const publishedIndex = publishedSteps.findIndex((s) => s.slug === slug);
    if (publishedIndex === -1) continue;

    const upcomingStep = route.steps.find((s) => s.status === 'upcoming');
    return {
      route,
      stepNumber: publishedIndex + 1,
      totalPublished: publishedSteps.length,
      prevStep: publishedIndex > 0 ? publishedSteps[publishedIndex - 1] : undefined,
      nextStep:
        publishedIndex < publishedSteps.length - 1
          ? publishedSteps[publishedIndex + 1]
          : undefined,
      upcomingStep: publishedIndex === publishedSteps.length - 1 ? upcomingStep : undefined
    };
  }
  return undefined;
}
