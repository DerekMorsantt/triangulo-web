/**
 * ============================================================
 *  CONFIGURACIÓN CENTRAL DEL SITIO — TRIÁNGULO
 * ============================================================
 *  Casi todo el contenido editable vive aquí. Cambia un dato en
 *  este archivo y se actualiza en todas las páginas.
 *
 *  Los servicios viven en /src/content/servicios (Markdown).
 *  Los campos marcados con `TODO` necesitan confirmación.
 * ============================================================
 */

import type { IconName } from '../lib/icons';

export const site = {
  name: 'Triángulo Agencia de Reclutamiento',
  shortName: 'Triángulo',
  url: 'https://www.triangulo.com.gt',
  locale: 'es_GT',
  description:
    'Agencia de reclutamiento en Guatemala. Reclutamiento y selección de personal, headhunting, pruebas psicométricas y de integridad, polígrafo y estudios socioeconómicos.',
  tagline: 'Encontrar candidatos es fácil. Encontrar el indicado requiere método.',
  shortBio:
    'Agencia guatemalteca especializada en reclutamiento, selección de personal y evaluaciones de talento humano.',

  /**
   * Mientras el sitio esté en revisión, `showPlaceholders` muestra los
   * espacios pendientes (cifras, logos de clientes, fotos) con una marca
   * visible. En producción ponlo en `false`: los bloques sin datos reales
   * se ocultan automáticamente.
   */
  showPlaceholders: false,

  /** Año de fundación: los "años de experiencia" se calculan solos cada año. */
  foundedYear: 2024,

  /**
   * Textos legales (política de privacidad y términos) redactados como
   * borrador. Mientras sea `false`, esas páginas no se indexan en Google.
   * Cámbialo a `true` cuando el asesor legal los apruebe.
   */
  legalReviewed: true,
};

/** Años de experiencia (mínimo 1) */
export const yearsActive = Math.max(1, new Date().getFullYear() - site.foundedYear);

/**
 * LOGOTIPOS ORIGINALES — no rediseñar ni recrear.
 * Coloca los archivos oficiales en /public/brand/ y escribe aquí su ruta:
 *  - onDark:  versión para fondos azul marino (normalmente blanca/dorada)
 *  - onLight: versión para fondos blancos (normalmente azul)
 * Mientras estén vacías se muestra un marcador de texto provisional.
 */
export const brand = {
  // Horizontal HD (1267×320) armado con las piezas del logotipo oficial
  // "Logo dorado de Triángulo". Ver README, sección 9.
  logoOnDark: '/brand/triangulo-logo-blanco.webp',
  /** Versión vertical oficial (footer) */
  logoVertical: '/brand/triangulo-logo-vertical.webp',
  logoVerticalWidth: 640,
  logoVerticalHeight: 506,
  logoOnLight: '', // versión para fondos blancos: pendiente (hoy el sitio no la necesita)
  logoWidth: 1267,
  logoHeight: 320,
  isotipo: '/brand/triangulo-isotipo.png',
};

export const contact = {
  pbx: '2435-3867',
  pbxHref: 'tel:+50224353867',
  whatsapp: '5514-7814',
  whatsappHref: 'https://wa.me/50255147814',
  whatsappMessage: 'Hola, me gustaría recibir información sobre sus servicios de reclutamiento.',
  /** Mensajes listos según la página (botón flotante y botones "Hablar con un especialista") */
  whatsappQuoteMessage: 'Hola, quiero cotizar un proceso de reclutamiento.',
  whatsappJobsMessage: 'Hola, busco empleo y quiero información sobre las vacantes.',
  email: 'reclutamiento@triangulo.com.gt',
  /** Horario de atención (se muestra en contacto y footer) */
  hours: 'Lunes a viernes, de 8:00 a. m. a 5:00 p. m.',
  /** Mismo horario en formato para Google (schema.org) */
  openingHours: 'Mo-Fr 08:00-17:00',
  website: 'www.triangulo.com.gt',
  /** Dirección tomada del sitio anterior */
  address: 'Calzada Roosevelt, Zona 2 de Mixco, C.C. Molino Las Flores, oficina 114, segundo nivel',
  addressShort: 'C.C. Molino Las Flores, oficina 114, Zona 2 de Mixco',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Centro+Comercial+Molino+Las+Flores+Calzada+Roosevelt+Zona+2+Mixco',
  city: 'Mixco',
  country: 'GT',
};

/** Perfiles sociales. Si una URL queda vacía, su ícono se muestra como pendiente. */
export const social: { name: string; href: string; icon: IconName }[] = [
  { name: 'Facebook', href: 'https://www.facebook.com/TrianguloReclutamiento', icon: 'facebook' },
  { name: 'Instagram', href: 'https://www.instagram.com/trianguloreclutamiento/', icon: 'instagram' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/triangulo-guatemala/', icon: 'linkedin' },
];

export const nav = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Empresas', href: '/empresas' },
  { label: 'Vacantes', href: '/vacantes' },
  { label: 'Contacto', href: '/contacto' },
];

export const quoteCta = { label: 'Solicitar cotización', href: '/contacto?motivo=cotizacion#formulario' };

/**
 * Portal de empleos HireX (listado de vacantes, confirmado por Triángulo).
 */
export const hirex = {
  jobsUrl: 'https://tringulo.hirex.app/jobs/search',
  verified: true,
};

/**
 * Indicadores de confianza. NO inventar cifras: deja `value: null`
 * hasta tener un dato real y verificado.
 *
 * Cifras confirmadas por Triángulo (diciembre 2026).
 */
export const stats: { label: string; value: string | null; icon: IconName }[] = [
  { label: `Conectando talento en Guatemala desde ${site.foundedYear}`, value: `${yearsActive} años`, icon: 'calendar-days' },
  { label: 'Procesos de reclutamiento exitosos', value: '1,000+', icon: 'briefcase-business' },
  { label: 'Empresas aliadas', value: '86+', icon: 'building' },
  { label: 'Candidatos que obtuvieron su primer empleo con nosotros', value: '174+', icon: 'user-check' },
];

/** Línea que aparece encima de las cifras */
export const statsHeading = 'Resultados que respaldan nuestro método';

/**
 * Logotipos de clientes. Solo agregar con autorización del cliente.
 * Coloca el archivo en /public/clientes/ (WebP o SVG con fondo transparente,
 * de al menos 200 px de alto) y regístralo con su ancho y alto en píxeles.
 * El tamaño visual se equilibra solo, según la proporción del logo.
 */
export const clients: { name: string; logo: string; width: number; height: number }[] = [
  { name: 'Corporación Shaddai Jireh, S.A.', logo: '/clientes/shaddai-jireh.webp', width: 1059, height: 200 },
  { name: 'Grupo Corporativo Fundea', logo: '/clientes/fundea.webp', width: 227, height: 200 },
  { name: "Men's Fashion", logo: '/clientes/mensfashion.webp', width: 1532, height: 200 },
  { name: 'Dental Plus', logo: '/clientes/dental-plus.webp', width: 407, height: 200 },
  { name: '+Vision Clínica Óptica', logo: '/clientes/mas-vision.webp', width: 699, height: 200 },
  { name: 'Aire Libre', logo: '/clientes/aire-libre.webp', width: 1518, height: 200 },
];

export const profileAreas = [
  'Administrativos',
  'Comerciales y ventas',
  'Servicio al cliente',
  'Operativos y logísticos',
  'Tecnológicos',
  'Ejecutivos',
];
export const companySizes = 'Para pequeñas, medianas y grandes empresas.';

export const method = [
  { step: '01', title: 'Análisis del perfil', text: 'Definimos contigo el puesto, la cultura de tu empresa y los resultados que esperas.' },
  { step: '02', title: 'Búsqueda y atracción de talento', text: 'Buscamos talento calificado, incluidos perfiles especializados y difíciles de encontrar.' },
  { step: '03', title: 'Evaluación y selección', text: 'Aplicamos entrevistas, evaluaciones y filtros especializados a cada candidato.' },
  { step: '04', title: 'Presentación de candidatos', text: 'Recibes una terna depurada con informes claros para decidir con confianza.' },
  { step: '05', title: 'Contratación y seguimiento', text: 'Acompañamos la incorporación y damos seguimiento al desempeño inicial.' },
];

/** Textos de la sección "Nuestro método" (basados en el sitio anterior). */
export const methodIntro =
  'Procesos de reclutamiento ágiles, efectivos y modernos: evaluación estratégica y tiempos de respuesta que optimizan los recursos y los resultados de tu empresa.';

/** Textos para candidatos (basados en el sitio anterior). */
/** Misión y visión (texto aprobado por Triángulo, diciembre de 2026) — se muestran en /nosotros */
export const missionVision = {
  mission:
    'Conectar a las empresas con el talento que necesitan y a las personas con oportunidades laborales acordes a su perfil. Acompañamos a ambas partes durante el proceso de selección, entendiendo las necesidades de cada empresa y valorando la experiencia, las habilidades y las aspiraciones de cada candidato. Buscamos que cada contratación fortalezca al equipo y represente una oportunidad de crecimiento profesional para la persona seleccionada.',
  vision:
    'Ser una agencia de reclutamiento referente en Guatemala, reconocida por la calidad de sus procesos, la confianza de sus clientes y su contribución al crecimiento de las empresas y al desarrollo profesional de las personas.',
};

export const candidates = {
  lead: 'Explora nuestras vacantes disponibles y encuentra oportunidades laborales que se adapten a tu experiencia, habilidades y objetivos profesionales.',
  values:
    'Nuestro valor principal es el desarrollo humano. Te guiamos y acompañamos en cada paso, también si buscas tu primera oportunidad profesional.',
  highlight: 'Conectamos talento joven con su primera gran oportunidad.',
};

export const businessAdvantages = [
  'Procesos personalizados',
  'Evaluación profesional de candidatos',
  'Acompañamiento durante el proceso',
  'Sin solicitud de anticipo',
  'Garantía de 30 días*',
];
export const guaranteeNote = '*Garantía aplicable al servicio de reclutamiento, sujeta a las condiciones del servicio.';

/**
 * Fotografías. Mientras `src` esté vacío se muestra un marcador
 * "Fotografía provisional". Coloca las fotos originales en
 * /src/assets/fotos/ (Astro las optimiza a WebP/AVIF) o en /public/fotos/.
 */
export const photos: Record<'hero' | 'about' | 'jobs', { src: string; alt: string; position?: string }> = {
  // Fotos de bancos gratuitos (Pexels / Unsplash). Créditos en el README.
  // `position` decide qué parte de la foto se ve cuando se recorta.
  hero: { src: '', alt: '' }, // vacío: se usa la ilustración del método (src/lib/illustrations.ts)
  about: { src: '/fotos/nosotros.webp', alt: 'Revisión de un currículum durante una entrevista', position: '62% 50%' },
  jobs: { src: '/fotos/candidatos.webp', alt: 'Candidata sonriente durante una entrevista de trabajo', position: '42% 40%' },
};

/**
 * Integraciones (se configuran con variables de entorno, ver .env.example):
 * PUBLIC_TURNSTILE_SITE_KEY, PUBLIC_GA4_ID, PUBLIC_META_PIXEL_ID.
 */

/** Enlace de WhatsApp con un mensaje ya escrito */
export const waLink = (message: string) => `${contact.whatsappHref}?text=${encodeURIComponent(message)}`;
