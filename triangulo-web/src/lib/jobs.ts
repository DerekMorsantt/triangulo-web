/**
 * Integración con HireX (portal de vacantes).
 *
 * HireX sigue siendo la plataforma de gestión de candidatos y vacantes:
 * este sitio NO guarda postulaciones ni duplica la base de candidatos.
 *
 * Estado actual: no hay API oficial confirmada → getJobs() devuelve []
 * y el sitio redirige al portal (data/site.ts → hirex.jobsUrl).
 *
 * Si HireX proporciona una API o feed autorizado:
 *  1. Define HIREX_API_URL (y HIREX_API_TOKEN si aplica) en Cloudflare Pages,
 *     nunca en el código.
 *  2. Ajusta `mapJob` al formato real de la respuesta.
 *  Las vacantes se leen en el momento de la compilación; programa un
 *  "deploy hook" diario en Cloudflare para mantenerlas al día.
 */

export interface Job {
  id: string;
  title: string;
  location: string;
  url: string;
}

function mapJob(raw: Record<string, unknown>): Job | null {
  // TODO: adaptar a la estructura real de la API de HireX.
  const id = String(raw.id ?? '');
  const title = String(raw.title ?? '');
  const url = String(raw.url ?? '');
  if (!id || !title || !url.startsWith('https://')) return null;
  return { id, title, location: String(raw.location ?? 'Guatemala'), url };
}

export async function getJobs({ limit = 6 }: { limit?: number } = {}): Promise<Job[]> {
  const apiUrl = import.meta.env.HIREX_API_URL;
  if (!apiUrl) return [];

  try {
    const res = await fetch(apiUrl, {
      headers: import.meta.env.HIREX_API_TOKEN ? { Authorization: `Bearer ${import.meta.env.HIREX_API_TOKEN}` } : {},
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as unknown;
    const list = Array.isArray(data) ? data : [];
    return list
      .map((r) => mapJob(r as Record<string, unknown>))
      .filter((j): j is Job => j !== null)
      .slice(0, limit);
  } catch {
    // Si HireX no responde, el sitio sigue funcionando con el enlace directo.
    return [];
  }
}
