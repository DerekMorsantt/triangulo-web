// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Ruta base del sitio.
 * - Producción (Cloudflare / dominio propio): "/" (valor por defecto).
 * - Demo en GitHub Pages: "/triangulo-web" (lo define el workflow
 *   .github/workflows/github-pages.yml con la variable BASE_PATH).
 */
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '') || '/';

/**
 * Cuando el sitio vive en una subcarpeta (GitHub Pages), agrega la ruta base
 * a todos los enlaces internos del HTML ya generado: href="/servicios" pasa
 * a href="/triangulo-web/servicios". En producción no hace nada.
 * @returns {import('astro').AstroIntegration}
 */
function baseRewrite() {
  return {
    name: 'triangulo-base-rewrite',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (base === '/') return;
        const escaped = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').slice(1);
        // href="/x", src="/x", action="/x" — sin tocar "//dominio" ni rutas que ya tienen la base
        const pattern = new RegExp(`(\\s(?:href|src|action)=")\\/(?!\\/|${escaped}(?:\\/|"))`, 'g');
        /** @param {string} folder */
        const walk = async (folder) => {
          for (const entry of await readdir(folder, { withFileTypes: true })) {
            const path = join(folder, entry.name);
            if (entry.isDirectory()) await walk(path);
            else if (entry.name.endsWith('.html')) {
              const html = await readFile(path, 'utf8');
              await writeFile(path, html.replace(pattern, `$1${base}/`));
            }
          }
        };
        await walk(fileURLToPath(dir));
      },
    },
  };
}

// Sitio 100 % estático. El formulario se procesa en una Cloudflare Pages
// Function (/functions/api/contact.ts), sin necesidad de adaptador.
export default defineConfig({
  site: 'https://www.triangulo.com.gt',
  base,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
    baseRewrite(),
  ],
  image: {
    // Astro genera WebP/AVIF optimizados para las fotos en src/assets
    responsiveStyles: true,
  },
  vite: {
    // El plugin de Tailwind puede traer una versión de Vite distinta a la de
    // Astro: funcionan juntas, pero sus tipos no coinciden. El cast evita el
    // falso error de `astro check`.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
