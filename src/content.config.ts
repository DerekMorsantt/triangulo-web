import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { icons } from './lib/icons';

const iconNames = Object.keys(icons) as [keyof typeof icons, ...(keyof typeof icons)[]];

/**
 * SERVICIOS — un archivo .md por servicio en src/content/servicios.
 * El nombre del archivo es la URL: poligrafia.md → /servicios/poligrafia
 */
const servicios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicios' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(180),
    icon: z.enum(iconNames),
    order: z.number(),
    modalities: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
    /** Mensaje destacado (p. ej. "Somos proveedores de las pruebas") */
    callout: z.object({ title: z.string(), text: z.string() }).optional(),
    /** Pruebas o herramientas que se aplican (p. ej. Cleaver, IPV) */
    tests: z.array(z.object({ name: z.string(), text: z.string() })).optional(),
    testsNote: z.string().optional(),
    /** Catálogo agrupado por categoría (pruebas disponibles en HireX) */
    catalog: z.array(z.object({ category: z.string(), tests: z.array(z.object({ name: z.string(), text: z.string() })) })).optional(),
    catalogNote: z.string().optional(),
    /** "¿Qué incluye?" — pasos o componentes del servicio */
    includes: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
    /** Beneficios para la empresa */
    benefits: z.array(z.string()).optional(),
    /** Fotografía lateral (en /public/fotos). Si existe, reemplaza a la ilustración. */
    image: z.object({ src: z.string(), alt: z.string(), position: z.string().optional() }).optional(),
    /** Ilustración lateral: íconos alrededor del servicio (máximo 6) */
    visual: z.array(z.object({ icon: z.enum(iconNames), label: z.string().max(18) })).max(6).optional(),
    /** Puestos o situaciones en que se recomienda */
    idealFor: z.array(z.string()).optional(),
    seoTitle: z.string(),
    seoDescription: z.string().max(160),
  }),
});

export const collections = { servicios };
