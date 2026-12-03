/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Clave pública (site key) de Cloudflare Turnstile */
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
  /** ID de medición de Google Analytics 4 (G-XXXXXXX) */
  readonly PUBLIC_GA4_ID?: string;
  /** ID de Meta Pixel */
  readonly PUBLIC_META_PIXEL_ID?: string;
  /** 'true' solo en la demo de GitHub Pages: no indexar */
  readonly PUBLIC_DEMO?: string;
  /** Código de verificación de Google Search Console */
  readonly PUBLIC_GSC_VERIFICATION?: string;
  /** Solo en compilación (nunca llega al navegador) */
  readonly HIREX_API_URL?: string;
  readonly HIREX_API_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
