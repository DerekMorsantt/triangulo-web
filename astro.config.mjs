// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Sitio 100 % estático. El formulario se procesa en una Cloudflare Pages
// Function (/functions/api/contact.ts), sin necesidad de adaptador.
export default defineConfig({
  site: 'https://www.triangulo.com.gt',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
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
