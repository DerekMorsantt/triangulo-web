/** Marcado de Google para preguntas frecuentes (FAQPage) */
export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

/**
 * Preguntas de cada servicio, armadas SOLO con la información ya aprobada del
 * servicio (src/content/servicios/*.md) y del sitio. No agregar respuestas
 * que no estén respaldadas por esos textos.
 */
export function serviceFaqs(
  d: {
    title: string;
    includes?: { title: string }[];
    modalities?: { title: string }[];
    tests?: { name: string }[];
    idealFor?: string[];
  },
  opts: { isRecruitment: boolean; whatsapp: string },
) {
  const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}` : xs[0]);
  const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
  const out: { q: string; a: string }[] = [];
  if (d.includes?.length) out.push({ q: `¿Qué incluye el servicio?`, a: `${list(d.includes.map((i, n) => (n ? lower(i.title) : i.title)))}.` });
  if (d.modalities?.length) out.push({ q: '¿Qué modalidades ofrecen?', a: `${list(d.modalities.map((m, n) => (n ? lower(m.title) : m.title)))}.` });
  if (d.tests?.length) out.push({ q: '¿Qué pruebas aplican?', a: `Aplicamos ${list(d.tests.map((t) => t.name))}. Somos proveedores de las pruebas: recibes los resultados en cuanto el candidato termina.` });
  if (d.idealFor?.length) out.push({ q: '¿En qué casos se recomienda?', a: `${list(d.idealFor.map((x, n) => (n ? lower(x) : x)))}.` });
  if (opts.isRecruitment) {
    out.push({ q: '¿Cobran anticipo por el reclutamiento?', a: 'No. El servicio de reclutamiento no requiere anticipo.' });
    out.push({ q: '¿Qué garantía ofrecen?', a: 'El reclutamiento incluye una garantía de 30 días, sujeta a las condiciones del servicio. Te las explicamos en detalle en la propuesta comercial.' });
  }
  out.push({ q: '¿Cómo solicito una cotización?', a: `Llena el formulario de esta página o escríbenos por WhatsApp al ${opts.whatsapp}. Te enviamos una propuesta comercial a la medida del servicio que necesitas.` });
  return out;
}
