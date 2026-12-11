/**
 * Cloudflare Pages Function — POST /api/contact
 *
 * 1. Valida todos los campos del lado del servidor.
 * 2. Descarta envíos de bots (honeypot + Cloudflare Turnstile).
 * 3. Envía el correo mediante la API de Resend (u otro proveedor).
 *
 * Variables de entorno (configurar en Cloudflare Pages → Settings → Variables,
 * marcadas como "Secret"; NUNCA en el código):
 *   TURNSTILE_SECRET_KEY   Clave secreta de Turnstile
 *   RESEND_API_KEY         Clave de API de Resend
 *   CONTACT_TO             Destino, p. ej. reclutamiento@triangulo.com.gt
 *   CONTACT_FROM           Remitente verificado, p. ej. "Sitio web <web@triangulo.com.gt>"
 *
 * Si falta alguna, responde 503 "pendiente de configuración" (no simula envíos).
 *
 * Capas de seguridad (ver README → Seguridad):
 *  - Solo POST, solo desde el propio sitio (Origin / Sec-Fetch-Site).
 *  - Tamaño máximo de la solicitud y tipo de contenido válido.
 *  - Honeypot + tiempo mínimo de llenado + Cloudflare Turnstile
 *    (verificando también el dominio del token).
 *  - Validación estricta de cada campo, sin saltos de línea en los campos
 *    que van al asunto del correo (evita inyección de encabezados).
 *  - Escape de HTML en el correo y errores genéricos (no se filtran detalles).
 */

interface Env {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

const SERVICES = new Set([
  'Reclutamiento y selección de personal',
  'Pruebas psicométricas',
  'Pruebas de polígrafo',
  'Estudios socioeconómicos',
  'Otro',
]);

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const clean = (v: FormDataEntryValue | null, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : '';

/** Para campos de una sola línea: elimina saltos de línea (inyección de encabezados) */
const oneLine = (v: FormDataEntryValue | null, max: number) => clean(v, max).replace(/[\r\n\u2028\u2029]+/g, ' ');

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_MS = 3_000; // un humano tarda más de 3 s en llenar el formulario

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const host = new URL(request.url).host;

  // 1. Solo desde el propio sitio
  const origin = request.headers.get('Origin');
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  let originOk = false;
  try {
    originOk = origin !== null && new URL(origin).host === host;
  } catch {
    originOk = false;
  }
  if (!originOk || (fetchSite && fetchSite !== 'same-origin')) {
    return json(403, { ok: false, message: 'Origen no permitido.' });
  }

  // 2. Tamaño y tipo de contenido
  const length = Number(request.headers.get('Content-Length') ?? '0');
  const type = request.headers.get('Content-Type') ?? '';
  if (length > MAX_BODY_BYTES || !/^(multipart\/form-data|application\/x-www-form-urlencoded)/i.test(type)) {
    return json(413, { ok: false, message: 'Solicitud no válida.' });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(400, { ok: false, message: 'Solicitud no válida.' });
  }

  // 3. Honeypot y tiempo mínimo de llenado: a los bots les respondemos "ok" sin enviar nada
  if (clean(form.get('website'), 200)) return json(200, { ok: true });
  const startedAt = Number(clean(form.get('started_at'), 20));
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) return json(200, { ok: true });

  const data = {
    name: oneLine(form.get('name'), 120),
    company: oneLine(form.get('company'), 120),
    email: oneLine(form.get('email'), 160),
    phone: oneLine(form.get('phone'), 20),
    service: oneLine(form.get('service'), 80),
    position: oneLine(form.get('position'), 120),
    vacancies: oneLine(form.get('vacancies'), 6),
    location: oneLine(form.get('location'), 120),
    message: clean(form.get('message'), 2000),
    privacy: clean(form.get('privacy'), 5),
  };

  const errors: Record<string, string> = {};
  if (data.name.length < 3) errors.name = 'Nombre inválido.';
  if (data.company.length < 2) errors.company = 'Empresa inválida.';
  if (!/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i.test(data.email)) errors.email = 'Correo inválido.';
  if (data.phone.replace(/\D/g, '').length < 8 || !/^[0-9+\-\s()]+$/.test(data.phone)) errors.phone = 'Teléfono inválido.';
  if (!SERVICES.has(data.service)) errors.service = 'Servicio inválido.';
  // Con "Otro" se pide el mensaje; con los demás servicios, puesto y número de personas
  if (data.service === 'Otro') {
    if (data.message.length < 10) errors.message = 'Cuéntanos lo que necesitas.';
  } else {
    if (data.position.length < 2) errors.position = 'Escribe el puesto.';
    if (!/^[1-9][0-9]{0,3}$/.test(data.vacancies)) errors.vacancies = 'Número de personas inválido.';
    if (data.message && data.message.length < 10) errors.message = 'Mensaje demasiado corto.';
  }
  if (data.privacy !== 'yes') errors.privacy = 'Debe aceptar la política de privacidad.';
  if (Object.keys(errors).length) {
    return json(422, { ok: false, message: 'Revisa los campos marcados.', errors });
  }

  if (!env.TURNSTILE_SECRET_KEY || !env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return json(503, {
      ok: false,
      message: 'El envío en línea está pendiente de configuración. Escríbenos a reclutamiento@triangulo.com.gt.',
    });
  }

  // Verificación de Turnstile
  const token = clean(form.get('cf-turnstile-response'), 2048);
  const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({
      secret: env.TURNSTILE_SECRET_KEY,
      response: token,
      remoteip: request.headers.get('CF-Connecting-IP') ?? '',
    }),
  });
  const verdict = (await verify.json()) as { success: boolean; hostname?: string };
  // El token debe haberse emitido para este mismo dominio
  if (!verdict.success || (verdict.hostname && verdict.hostname !== host.split(':')[0])) {
    return json(400, { ok: false, message: 'No pudimos verificar que eres una persona. Recarga la página e inténtalo de nuevo.' });
  }

  const rows = [
    ['Nombre', data.name],
    ['Empresa', data.company],
    ['Correo', data.email],
    ['Teléfono', data.phone],
    ['Servicio', data.service],
    ['Puesto', data.position],
    ['Número de personas', data.vacancies],
    ['Ubicación', data.location],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#64748b">${k}</td><td style="padding:6px 0"><strong>${escapeHtml(v)}</strong></td></tr>`)
    .join('');

  const send = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: data.email,
      subject: `Nueva solicitud web: ${data.service}${data.position ? ` (${data.position})` : ''} — ${data.company}`,
      html: `<div style="font-family:Arial,sans-serif;color:#151c32"><h2>Nueva solicitud desde el sitio web</h2><table>${rows}</table>${data.message ? `<p style="margin-top:16px;white-space:pre-wrap">${escapeHtml(data.message)}</p>` : ''}</div>`,
    }),
  });

  if (!send.ok) {
    return json(502, { ok: false, message: 'No pudimos enviar tu solicitud en este momento. Inténtalo más tarde o escríbenos por correo.' });
  }
  return json(200, { ok: true });
};

export const onRequest: PagesFunction<Env> = async () => json(405, { ok: false, message: 'Método no permitido.' });
