# Triángulo Agencia de Reclutamiento — sitio web

Sitio corporativo construido con **Astro + TypeScript + Tailwind CSS v4**, sin WordPress. Pensado para publicarse en **Cloudflare Pages** desde **GitHub**.

> **Estado: versión 0.1 (primera etapa).** Página principal completa, encabezado, footer, páginas de servicios y estructura de todas las rutas. Las páginas internas que faltan muestran el aviso "Página en desarrollo".

---

## 1. Poner en marcha

Requisitos: Node.js 22 (indicado en `.nvmrc`; Cloudflare Pages lo usa automáticamente).

```bash
npm install          # instala dependencias y genera package-lock.json
npm run dev          # servidor local en http://localhost:4321
npm run build        # verifica tipos (astro check) y genera /dist
npm run preview      # sirve /dist localmente
npm run pages:dev    # prueba el sitio + formulario como en Cloudflare (wrangler)
```

Para probar el formulario localmente, crea un archivo `.dev.vars` (no se sube a GitHub) con las variables secretas de la sección 5.

---

## 2. Dónde se edita cada cosa

| Quiero cambiar…                                   | Archivo                                       |
| ------------------------------------------------- | --------------------------------------------- |
| Teléfonos, WhatsApp, correo, dirección            | `src/data/site.ts` → `contact`                |
| Redes sociales                                    | `src/data/site.ts` → `social`                 |
| Menú de navegación                                | `src/data/site.ts` → `nav`                    |
| Estadísticas (indicadores)                        | `src/data/site.ts` → `stats`                  |
| Logos de clientes                                 | `src/data/site.ts` → `clients` + `public/clientes/` |
| Enlace a vacantes (HireX)                         | `src/data/site.ts` → `hirex.jobsUrl`          |
| Etapas del método                                 | `src/data/site.ts` → `method`                 |
| Ventajas comerciales / garantía                   | `src/data/site.ts` → `businessAdvantages`     |
| Fotografías                                       | `src/data/site.ts` → `photos`                 |
| Logotipos oficiales                               | `src/data/site.ts` → `brand` + `public/brand/` |
| Textos de un servicio (descripción, pruebas, qué incluye, beneficios) | `src/content/servicios/<servicio>.md` |
| Colores, tipografía, espaciados                   | `src/styles/global.css` → bloque `@theme`     |
| Redirecciones desde el sitio anterior             | `public/_redirects`                           |

### Modo revisión: `showPlaceholders`

En `src/data/site.ts`, `site.showPlaceholders: true` muestra marcadores visibles (cifras por verificar, espacios para logos de clientes). **Antes de publicar, cámbialo a `false`**: los bloques sin datos reales se ocultan solos. Nada se inventa.

---

## 3. Contenido pendiente (marcado en el sitio)

- [x] Logotipo oficial en HD: horizontal (encabezado), vertical (footer), isotipo y favicon. Ver sección 10.
- [ ] **Versión del logotipo para fondos blancos** (aún no se usa en el sitio).
- [x] La portada usa la ilustración del método (isotipo de Penrose con las 5 etapas; los íconos crecen al pasar el cursor). Sobre nosotros y candidatos usan fotografías. Las ilustraciones están en `src/lib/illustrations.ts`. Si más adelante se desea usar fotografías, basta con indicar su ruta en `photos.*.src` y la ilustración se reemplaza sola.
- [x] Imagen Open Graph 1200×630 → `public/og/triangulo-og.jpg`.
- [x] Cifras reales confirmadas por Triángulo (ver sección 10).
- [x] Logos de clientes (6) en `public/clientes/`, registrados en `clients`. Uso autorizado, confirmado por Triángulo (diciembre de 2026).
- [x] Redes sociales: Facebook, Instagram y LinkedIn.
- [x] URL de HireX confirmada: `https://tringulo.hirex.app/jobs/search`.
- [x] Textos legales (política de privacidad y términos) aprobados por Triángulo (diciembre de 2026); `site.legalReviewed` en `true`, ya se indexan en Google.
- [ ] **Descripciones de las 5 etapas del método** y de las modalidades de reclutamiento: redactadas como propuesta, revisar.
- [x] Redirecciones 301 del sitio WordPress → `public/_redirects` (lista de páginas indexadas en Search Console, diciembre de 2026).
- [x] `/empresas` con contenido propio.
- [x] WhatsApp confirmado: 5514-7814.

---

## 4. Estructura

```
src/
  data/site.ts            ← configuración central (contacto, menú, cifras…)
  content.config.ts       ← esquema de los servicios
  content/servicios/*.md  ← un archivo por servicio = una página
  styles/global.css       ← sistema de diseño (tokens de marca)
  lib/icons.ts            ← íconos Lucide como SVG (0 KB de JavaScript)
  lib/jobs.ts             ← integración opcional con API de HireX
  layouts/BaseLayout.astro← <head>, SEO, Open Graph, datos estructurados
  components/
    ui/                   ← Button, Icon, Photo, SectionHeader, GeoAccent
    layout/               ← Header, Footer, Logo, PageHero, WhatsApp, Analytics
    home/                 ← las 10 secciones de la página principal
    forms/ContactForm.astro
  pages/                  ← cada archivo es una URL
functions/api/contact.ts  ← procesa el formulario (Cloudflare Pages Function)
public/                   ← robots.txt, _headers, _redirects, favicon, imágenes
```

---

## 5. Formulario de contacto

El formulario **no simula envíos**. Mientras falten las variables, muestra "Envío pendiente de configuración" y sugiere escribir al correo.

Para probarlo en tu computadora antes de tener las claves reales, usa las claves de prueba oficiales de Cloudflare en `.dev.vars` y `.env`: `PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA` y `TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA` (siempre aprueban; nunca usarlas en producción). Ejecuta `npm run pages:dev` para tener el formulario y su función juntos.

Para activarlo:
1. **Turnstile**: en Cloudflare → Turnstile, crea un widget para el dominio. Obtendrás una *site key* (pública) y una *secret key*.
2. **Correo**: crea una cuenta en [Resend](https://resend.com) (u otro proveedor; el código está en `functions/api/contact.ts`), verifica el dominio `triangulo.com.gt` **agregando solo los registros que Resend indique para envío** (no modifica los MX ni el correo corporativo existente) y genera una API key.
3. En Cloudflare Pages → *Settings → Variables and Secrets*:

| Variable                    | Tipo    |
| --------------------------- | ------- |
| `PUBLIC_TURNSTILE_SITE_KEY` | Texto   |
| `TURNSTILE_SECRET_KEY`      | Secreto |
| `RESEND_API_KEY`            | Secreto |
| `CONTACT_TO`                | Texto (`reclutamiento@triangulo.com.gt`) |
| `CONTACT_FROM`              | Texto (`Sitio web <web@triangulo.com.gt>`) |

Protección incluida: validación en navegador y servidor, Turnstile, campo trampa, verificación de origen, escape de HTML y límites de longitud.

---

## 6. SEO, medición y consentimiento

- Título, descripción, canonical y Open Graph por página (`BaseLayout`).
- Datos estructurados `EmploymentAgency` en todo el sitio y `Service` en cada servicio.
- `sitemap-index.xml` automático (`@astrojs/sitemap`) y `robots.txt`.
- **Search Console**: variable `PUBLIC_GSC_VERIFICATION` (o verificación por DNS).
- **GA4 / Meta Pixel**: variables `PUBLIC_GA4_ID` y `PUBLIC_META_PIXEL_ID`. Si existen, aparece un aviso de cookies y **no se carga nada hasta que la persona acepta**.

---

## 7. Publicar en Cloudflare Pages

1. Crea un repositorio en GitHub y sube el proyecto:
   ```bash
   git init && git add . && git commit -m "Sitio Triángulo v0.1"
   git branch -M main
   git remote add origin git@github.com:<organizacion>/triangulo-web.git
   git push -u origin main
   ```
2. Cloudflare → *Workers & Pages → Create → Pages → Connect to Git* → elige el repositorio.
3. Configuración de compilación: *Framework preset* **Astro**, comando `npm run build`, carpeta `dist`.
4. Configura las variables de la sección 5.
5. Revisa el sitio en la URL de vista previa `*.pages.dev`.

> ⚠️ **No conectes el dominio todavía.** Esta etapa no modifica el dominio, DNS, registros MX, correo corporativo, WordPress, HireX ni las reglas de seguridad de Cloudflare. El dominio se conecta solo cuando la nueva versión esté aprobada, y tras cargar las redirecciones 301.

Cada `git push` a `main` publica automáticamente; cada rama genera una vista previa propia.

---

## 7.1 Demo en GitHub Pages

Para mostrar avances sin tocar el dominio, cada `git push` a `main` publica una demo en
**https://derekmorsantt.github.io/triangulo-web/** (workflow `.github/workflows/github-pages.yml`).

- Activación (una sola vez): en GitHub → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
- En una cuenta gratuita de GitHub, Pages solo funciona con el repositorio **público**. El código no contiene claves ni contraseñas.
- La demo usa la subcarpeta `/triangulo-web`: `astro.config.mjs` agrega esa ruta a todos los enlaces solo cuando existe la variable `BASE_PATH`. En Cloudflare y en el dominio final el sitio funciona en la raíz sin cambios.
- La demo **no se indexa** en Google (`PUBLIC_DEMO=true`) y el formulario aparece como pendiente, porque GitHub Pages no ejecuta la función de `/functions`. Los encabezados de seguridad (`_headers`) y las redirecciones (`_redirects`) solo aplican en Cloudflare.

## 8. Seguridad

El sitio es estático: no tiene base de datos, panel de administración ni plugins, que son la principal puerta de entrada de ataques en WordPress. Además incluye:

**Encabezados de seguridad** (`public/_headers`)
- `Strict-Transport-Security`: obliga a usar HTTPS. No incluye `includeSubDomains` ni `preload` a propósito, para no afectar otros subdominios de triangulo.com.gt (correo, paneles).
- `Content-Security-Policy`: solo permite cargar recursos propios y los servicios que el sitio usa (Turnstile; GA4 y Meta solo después del consentimiento). Bloquea plugins (`object-src 'none'`), que el sitio se muestre dentro de otros (`frame-ancestors 'none'`) y que los formularios se envíen a otros dominios.
- `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` (cámara, micrófono, ubicación, pagos, etc. desactivados), `Cross-Origin-Opener-Policy` y `Cross-Origin-Resource-Policy`.
- Si agregas un servicio externo nuevo (por ejemplo un mapa incrustado o un chat), debes autorizar su dominio en la `Content-Security-Policy` o el navegador lo bloqueará.

**Formulario** (`functions/api/contact.ts`)
- Solo acepta envíos desde el propio sitio (encabezados `Origin` y `Sec-Fetch-Site`).
- Límite de tamaño (20 KB) y tipos de contenido permitidos.
- Antispam en tres capas: campo trampa invisible, tiempo mínimo de llenado (3 s) y Cloudflare Turnstile, verificando que el token sea de este dominio.
- Validación estricta en el servidor, eliminación de saltos de línea en los campos que van al asunto (evita inyección de encabezados de correo) y escape de HTML en el mensaje.
- Las claves (`TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`) viven solo en las variables secretas de Cloudflare; nunca en el código ni en el navegador.

**Mantenimiento**
- `.github/dependabot.yml`: GitHub revisa cada semana si hay actualizaciones de seguridad y abre un Pull Request para aprobarlas.
- `npm run audit`: revisa vulnerabilidades conocidas en las dependencias.
- `public/.well-known/security.txt`: indica a quién reportar una vulnerabilidad. **Renovar la fecha `Expires` cada año** (vence el 3 de diciembre de 2027).

**Recomendado en Cloudflare (al publicar, con autorización)**
Estas opciones están en el panel de Cloudflare y no se activaron porque el brief pide no modificar las reglas de seguridad existentes:
- Regla de límite de solicitudes (*Rate limiting*) para `/api/contact`, por ejemplo 5 envíos por minuto por IP.
- *Bot Fight Mode* y modo SSL/TLS **Full (strict)**.
- Autenticación en dos pasos (2FA) en las cuentas de Cloudflare, GitHub y Resend.

Después de publicar, se puede verificar la configuración en https://securityheaders.com y https://observatory.mozilla.org.


- **CSP sin `'unsafe-inline'` en scripts (diciembre de 2026):** al compilar, `astro.config.mjs` (integración `cspHashes`) calcula la huella SHA-256 de cada script escrito dentro del HTML y la pone en `dist/_headers` en lugar de `'unsafe-inline'`. El archivo `public/_headers` conserva `'unsafe-inline'` a propósito: la compilación lo reemplaza. Si se agrega un script en línea nuevo, no hay que hacer nada: su huella se calcula sola. **No activar Rocket Loader** en Cloudflare: reescribe los scripts y la CSP los bloquearía.

## 9. Accesibilidad y rendimiento

- Objetivo WCAG 2.2 AA: contraste verificado de la paleta, foco visible dorado, enlace "Saltar al contenido", menú móvil con `aria-expanded` y cierre con Esc, mensajes de error asociados a cada campo.
- El dorado `#EECF37` **no se usa como color de texto sobre blanco** (contraste insuficiente): sobre fondos claros se usa como subrayado o detalle.
- `prefers-reduced-motion` desactiva animaciones.
- JavaScript mínimo: solo menú móvil, formulario, aparición de secciones y consentimiento.
- Fuente Manrope autoalojada (`@fontsource-variable/manrope`), sin llamadas a Google Fonts.
- Fotos: colócalas en `src/assets/` y usa `<Picture>` de `astro:assets` para generar AVIF/WebP (ver comentario en `components/ui/Photo.astro`).

---

## 10. Registro de cambios y decisiones

### Cifras (indicadores de la portada)
Datos confirmados por Triángulo en diciembre de 2026, editables en `src/data/site.ts` → `stats`:

| Indicador | Valor publicado | Dato entregado |
| --- | --- | --- |
| Procesos de reclutamiento exitosos | 1,000+ | "más de 1000" |
| Empresas aliadas | 86+ | "unas 86" |
| Candidatos que obtuvieron su primer empleo con nosotros | 174+ | "unos 174" |

- Se retiró "Oportunidades de primer empleo gestionadas" (no hay cifra actualizada) y "Clientes satisfechos 100 %" del sitio anterior (un porcentaje de satisfacción requiere una medición que lo respalde).
- **Conteo animado:** al entrar en pantalla, cada cifra sube de 0 a su valor en 1.6 s (`src/components/home/Stats.astro`). El HTML ya contiene la cifra final, así que Google y los navegadores sin JavaScript ven el número real. Con "reducir movimiento" activado en el equipo, la cifra aparece directamente sin animación.
- Para cambiar una cifra basta con editar `value` (por ejemplo `'1,200+'`); la animación se adapta sola.

### Logotipo HD
- Fuente: archivo oficial "Logo dorado de Triángulo de Reclutamiento" (versión vertical, 1536×1024).
- **Vertical** (`public/brand/triangulo-logo-vertical.webp`): el logotipo oficial tal cual, usado en el footer.
- **Horizontal** (`public/brand/triangulo-logo-blanco.webp`, 1267×320): armado con las piezas del mismo archivo oficial (isotipo a la izquierda y texto a la derecha, con las proporciones del logotipo horizontal anterior). Sin redibujar, sin ampliar y sin cambiar colores. Se usa en el encabezado.
- **Isotipo** (`public/brand/triangulo-isotipo.png`): favicon e ícono de iPhone.
- **Imagen para redes** (`public/og/triangulo-og.jpg`): logotipo vertical oficial sobre azul marino, 1200×630.
- **Contorno decorativo** (`src/lib/brand-shapes.ts`): silueta del isotipo extraída del archivo original, usada solo como líneas blancas al 16 % en encabezados internos y en "Soluciones para empresas".

### Años de experiencia, cifras y dirección
- Año de fundación: 2024 (`site.foundedYear`). Los años de experiencia se calculan solos (`yearsActive`) y aparecen en la barra de cifras, en el hero ("Desde 2024"), en el footer y en /empresas.
- Barra de cifras: línea "Resultados que respaldan nuestro método" (`statsHeading`) e ícono dorado por cifra (campo `icon` de cada elemento de `stats`).
- Dirección (tomada del sitio anterior): Calzada Roosevelt, Zona 2 de Mixco, C.C. Molino Las Flores, oficina 114, segundo nivel. Se muestra en contacto y footer, con enlace a Google Maps, y en los datos estructurados para Google.

### Página /empresas
Contenido propio (editable al inicio de `src/pages/empresas.astro`): por qué Triángulo, "¿Qué necesita tu empresa hoy?" (dirige a cada servicio según la necesidad), proceso de trabajo en 5 pasos, perfiles, logos de clientes y preguntas frecuentes (con datos estructurados `FAQPage` para Google).

### Textos legales
El sitio anterior no tenía política de privacidad ni términos. Se redactaron borradores (`src/pages/politica-de-privacidad.astro` y `terminos-y-condiciones.astro`) a partir de cómo funciona realmente el sitio: datos del formulario, WhatsApp, evaluaciones con consentimiento, HireX y cookies solo con aceptación. Guatemala no tiene, a diciembre de 2026, una ley específica de protección de datos personales (hay iniciativas en el Congreso), por lo que conviene que el asesor legal los revise y los actualice si se aprueba una ley.

### Fotografías
Fotos de bancos gratuitos con licencia de uso comercial sin costo (Pexels y Unsplash). No es obligatorio dar crédito, pero se registra aquí:

| Archivo (`public/fotos/`) | Uso | Autor / fuente |
| --- | --- | --- |
| `nosotros.webp` | Sobre nosotros | cottonbro studio — Pexels 5989933 |
| `candidatos.webp` | Para candidatos | Tima Miroshnichenko — Pexels 5439148 |
| `reclutamiento.webp` | Servicio de reclutamiento | Resume Genius — Unsplash IESB4iFVuzA |
| `psicometricas.webp` | Pruebas psicométricas | Borja Verbena — Unsplash ZxvBLkuErAY |
| `poligrafia.webp` | Polígrafo | Ron Lach — Pexels 9869647 |
| `socioeconomicos.webp` | Estudios socioeconómicos | Pavel Danilyuk — Pexels 7654450 |

- Cada foto existe en dos tamaños (`nombre.webp` y `nombre-800.webp`); el navegador descarga el que necesita.
- Son fotos de banco: no presentarlas como el equipo de Triángulo. Para "Sobre nosotros", lo ideal a futuro es una foto real del equipo.
- Para cambiar una foto: reemplaza ambos archivos con el mismo nombre, o cambia la ruta en `src/data/site.ts` (`photos`) o en el campo `image` del servicio. `position` ajusta qué parte se ve al recortar (por ejemplo `'70% 40%'`).

### Encabezados de páginas internas
Todas las páginas internas comparten la misma altura de encabezado (640 px en escritorio) y el contorno del isotipo se dimensiona según esa altura, así nunca se recorta (`src/components/layout/PageHero.astro`).

### Seguridad (3 de diciembre de 2026)
Encabezados reforzados, formulario con más capas de protección, `security.txt` y Dependabot. Detalle en la sección 8.

### HireX
- Todos los botones de vacantes llevan a https://tringulo.hirex.app/jobs/search (`src/data/site.ts` → `hirex.jobsUrl`).

### Redes sociales
- Facebook: https://www.facebook.com/TrianguloReclutamiento
- Instagram: https://www.instagram.com/trianguloreclutamiento/
- LinkedIn: https://www.linkedin.com/company/triangulo-guatemala/ (se quitó `?viewAsMember=true`, que es un parámetro de la vista de administrador).

### Contenido
- Talleres: sección, página y opción del formulario eliminadas; `/talleres` redirige a la portada.
- Pruebas psicométricas: catálogo de 20 pruebas de HireX en tarjetas, incluidas las de integridad (IntegrityX, Ética y cumplimiento empresarial). El servicio "Pruebas de confiabilidad" se eliminó por ser redundante; su URL redirige a psicométricas. Se indica que Triángulo es proveedor de las pruebas y envía los resultados en cuanto el candidato las resuelve.
- Fotografías provisionales reemplazadas por ilustraciones de marca (`src/lib/illustrations.ts`); los íconos crecen al pasar el cursor.
- Clientes: 6 logotipos en `public/clientes/` (Corporación Shaddai Jireh, Grupo Corporativo Fundea, Men's Fashion, Dental Plus, +Vision y Aire Libre). Los de menor resolución se mejoraron; el de Shaddai Jireh se usa en gris oscuro porque el original es blanco y la sección tiene fondo blanco; su símbolo es el original limpiado y el texto se reescribió en Poppins Bold porque el original medía 12 px de alto. Reemplazar por el archivo oficial cuando la empresa lo comparta. Uso de cada marca autorizado.
- Textos de servicios (qué incluye, beneficios, "recomendado para") redactados como propuesta: revisar que coincidan con la operación real.

### Estilo "line art" y animaciones (diciembre de 2026)
- **Portada:** las 5 etapas aparecen una por una, la órbita gira lento y un punto dorado la recorre; cada etapa se enciende en dorado de forma gradual cuando el punto pasa por ella, y el centro "respira" (`src/lib/illustrations.ts` → `hero()`).
- **Nuestro método:** sección en azul (en Nosotros y Servicios; se quitó de la portada). Tramos de línea entre los círculos que se llenan en orden y terminan en el último círculo (`src/components/home/Method.astro`).
- **Empresas:** radar en el encabezado; "El indicado" aparece cuando lo apunta el barrido y se desvanece después (`radarIllustration()`; `PageHero` acepta `art`).
- **Encabezados internos:** el contorno del isotipo se dibuja solo en dorado al abrir la página (`GeoAccent` con `draw`, usado por `PageHero`).
- **Menú:** subrayado dorado que se desliza entre opciones y vuelve a la página actual (`Header.astro`).
- **Clientes:** franja continua de logos; se detiene al pasar el mouse y, sin movimiento, los logos se muestran en filas (`Clients.astro`).
- **404:** "Esta página se salió del método", con la etapa de búsqueda fuera de la órbita (`notFoundIllustration()`).
- Todo el movimiento es CSS (`src/styles/global.css`, sin librerías) y se desactiva si el visitante pidió reducir el movimiento: en ese caso se ve el estado final.

## Mejoras de diciembre de 2026

- **WhatsApp con mensaje listo** (`src/components/layout/WhatsAppFab.astro`): el botón flotante se ve en celular y computadora. En Vacantes el mensaje dice "busco empleo"; en Empresas, Servicios y Contacto, "quiero cotizar". Los textos están en `contact` (`src/data/site.ts`).
- **Preguntas frecuentes** (`src/components/ui/Faq.astro`): en Empresas y en cada servicio, con marcado de Google (FAQPage). Las de cada servicio se arman solas con la información aprobada del servicio (`src/lib/faq.ts`).
- **Cotización por pasos** (`src/components/forms/ContactForm.astro`): servicio → vacante → contacto. Campos nuevos opcionales: puesto, número de personas y ubicación (también en `functions/api/contact.ts` y en la política de privacidad). Turnstile se dibuja al llegar al paso 3.
- **Protección de datos para candidatos** (`/proteccion-de-datos`): resumen de la política de privacidad. Si cambia la política, actualizar también esta página.
- **Servicios**: al pasar el mouse aparece una línea dorada y el ícono se dibuja.
