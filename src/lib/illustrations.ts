/**
 * Ilustraciones de marca (SVG puro, sin imágenes externas).
 *
 * Se muestran en lugar de las fotografías mientras `photos.*.src` esté vacío
 * en src/data/site.ts. Al colocar una foto real, la ilustración se reemplaza
 * automáticamente. Construidas con íconos Lucide y la paleta corporativa.
 */
import { icons, type IconName } from './icons';

export type IllustrationName = 'hero' | 'about' | 'jobs';

const GOLD = '#eecf37';
const NAVY = '#151c32';
const NAVY_DEEP = '#0b2035';

/** Ícono Lucide posicionado dentro de un SVG */
const icon = (name: IconName, cx: number, cy: number, size: number, color: string, opacity = 1, sw = 1.75) =>
  `<svg x="${cx - size / 2}" y="${cy - size / 2}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;

const dots = (w: number, h: number, gap: number, color: string, opacity: number) => {
  let out = '';
  for (let y = gap; y < h; y += gap) for (let x = gap; x < w; x += gap) out += `<circle cx="${x}" cy="${y}" r="1" fill="${color}" fill-opacity="${opacity}"/>`;
  return out;
};

/** HERO — embudo de selección: muchos perfiles → evaluación → el indicado */
function hero(): string {
  const cx = 320;
  const top = 110;
  const apex = 560;
  const half = 215;
  const halfAt = (y: number) => (half * (apex - y)) / (apex - top);
  const rows = [
    { y: 160, n: 7, op: 0.3, label: 'Búsqueda' },
    { y: 265, n: 5, op: 0.45, label: 'Evaluación' },
    { y: 365, n: 3, op: 0.65, label: 'Selección' },
  ];
  let people = '';
  let ticks = '';
  for (const r of rows) {
    const start = cx - ((r.n - 1) * 52) / 2;
    for (let i = 0; i < r.n; i++)
      people += `<g class="ill-node"><circle cx="${start + i * 52}" cy="${r.y}" r="22" fill="transparent"/>${icon('user', start + i * 52, r.y, 30, '#ffffff', r.op)}</g>`;
    const edge = cx + halfAt(r.y);
    ticks += `<line x1="${edge + 10}" y1="${r.y}" x2="572" y2="${r.y}" stroke="#ffffff" stroke-opacity="0.12"/>`;
    ticks += `<text x="582" y="${r.y + 4}" font-size="15" font-weight="600" fill="#aab3c5" font-family="inherit">${r.label}</text>`;
  }
  const fy = 462;
  ticks += `<line x1="${cx + 48}" y1="${fy}" x2="572" y2="${fy}" stroke="${GOLD}" stroke-opacity="0.5"/>`;
  ticks += `<text x="582" y="${fy + 4}" font-size="15" font-weight="700" fill="${GOLD}" font-family="inherit">El indicado</text>`;

  return `<svg viewBox="60 70 620 520" preserveAspectRatio="xMidYMid meet" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  ${dots(680, 680, 34, '#ffffff', 0.06)}
  <path d="M${cx - half} ${top} L${cx + half} ${top} L${cx} ${apex} Z" fill="${GOLD}" fill-opacity="0.03" stroke="${GOLD}" stroke-opacity="0.45" stroke-width="1.25" stroke-linejoin="round"/>
  <path d="M${cx - half + 46} ${top + 26} L${cx + half - 46} ${top + 26} L${cx} ${apex - 70} Z" fill="none" stroke="#ffffff" stroke-opacity="0.08"/>
  ${people}
  <g class="ill-node">
  <circle cx="${cx}" cy="${fy}" r="40" fill="${GOLD}" fill-opacity="0.12"/>
  <circle cx="${cx}" cy="${fy}" r="30" fill="${NAVY_DEEP}" stroke="${GOLD}" stroke-width="1.5"/>
  ${icon('user', cx, fy, 30, GOLD, 1, 2)}
  </g>
  <circle cx="${cx}" cy="${apex}" r="3.5" fill="${GOLD}"/>
  ${ticks}
</svg>`;
}

/** SOBRE NOSOTROS — una empresa conectada con el talento adecuado */
function about(): string {
  const cx = 200;
  const cy = 250;
  const r = 132;
  const nodes = [-90, -30, 30, 90, 150, 210].map((deg, i) => {
    const a = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), hit: i === 2 };
  });
  const lines = nodes
    .map((n) => `<line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" stroke="${n.hit ? GOLD : '#ffffff'}" stroke-opacity="${n.hit ? 0.9 : 0.14}" stroke-width="${n.hit ? 1.5 : 1}"/>`)
    .join('');
  const circles = nodes
    .map(
      (n) =>
        `<g class="ill-node"><circle cx="${n.x}" cy="${n.y}" r="27" fill="${NAVY_DEEP}" stroke="${n.hit ? GOLD : '#ffffff'}" stroke-opacity="${n.hit ? 1 : 0.18}" stroke-width="${n.hit ? 1.5 : 1}"/>` +
        icon('user', n.x, n.y, 22, n.hit ? GOLD : '#ffffff', n.hit ? 1 : 0.7) +
        '</g>',
    )
    .join('');
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="500" fill="${NAVY}"/>
  ${dots(400, 500, 28, '#ffffff', 0.05)}
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ffffff" stroke-opacity="0.1" stroke-dasharray="3 6"/>
  <circle cx="${cx}" cy="${cy}" r="${r + 52}" fill="none" stroke="#ffffff" stroke-opacity="0.05"/>
  ${lines}
  <g class="ill-node">
  <rect x="${cx - 40}" y="${cy - 40}" width="80" height="80" rx="8" fill="${GOLD}"/>
  ${icon('building', cx, cy, 36, NAVY, 1, 1.75)}
  </g>
  ${circles}
  <path d="M28 472 H120" stroke="${GOLD}" stroke-width="1.5"/>
</svg>`;
}

/** CANDIDATOS — la ruta hacia el empleo */
function jobs(): string {
  const cx = 250;
  const cy = 200;
  const r = 132;
  const sats: { deg: number; name: IconName }[] = [
    { deg: -150, name: 'graduation-cap' },
    { deg: -30, name: 'search' },
    { deg: 30, name: 'file-text' },
    { deg: 150, name: 'handshake' },
  ];
  const nodes = sats
    .map(({ deg, name }) => {
      const a = (deg * Math.PI) / 180;
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a);
      return `<g class="ill-node"><circle cx="${x}" cy="${y}" r="30" fill="#ffffff" stroke="${NAVY}" stroke-opacity="0.14"/>${icon(name, x, y, 24, NAVY, 0.85)}</g>`;
    })
    .join('');
  const diamonds = [-90, 90]
    .map((deg) => {
      const a = (deg * Math.PI) / 180;
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a);
      return `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" transform="rotate(45 ${x} ${y})" fill="${GOLD}"/>`;
    })
    .join('');
  return `<svg viewBox="0 0 500 400" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <rect width="500" height="400" fill="#e9ecf1"/>
  ${dots(500, 400, 26, NAVY, 0.07)}
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${NAVY}" stroke-opacity="0.18" stroke-dasharray="3 6"/>
  <circle cx="${cx}" cy="${cy}" r="88" fill="${NAVY}" fill-opacity="0.05"/>
  ${diamonds}
  ${nodes}
  <g class="ill-node">
  <circle cx="${cx}" cy="${cy}" r="62" fill="${NAVY}"/>
  ${icon('briefcase-business', cx, cy, 48, GOLD, 1, 1.6)}
  </g>
</svg>`;
}

/** Texto alternativo de cada ilustración (accesibilidad) */
export const illustrationAlt: Record<IllustrationName, string> = {
  hero: 'Ilustración de un proceso de selección: muchos perfiles pasan por búsqueda, evaluación y selección hasta llegar al candidato indicado.',
  about: 'Ilustración de una empresa conectada con varios profesionales, uno de ellos destacado.',
  jobs: 'Ilustración de un maletín rodeado de etapas de la búsqueda de empleo: formación, búsqueda, postulación y contratación.',
};

/**
 * SERVICIO — ícono del servicio al centro y sus componentes alrededor,
 * cada uno con una etiqueta corta. Datos en el campo `visual` de cada
 * servicio (src/content/servicios/*.md).
 */
export function serviceIllustration(center: IconName, nodes: { icon: IconName; label: string }[]): string {
  const cx = 220;
  const cy = 182;
  const r = 122;
  const n = nodes.length;
  const pos = nodes.map((node, i) => {
    const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
    return { ...node, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const lines = pos.map((p) => `<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}" stroke="#ffffff" stroke-opacity="0.12"/>`).join('');
  const items = pos
    .map(
      (p) =>
        `<g class="ill-node"><circle cx="${p.x}" cy="${p.y}" r="25" fill="${NAVY_DEEP}" stroke="#ffffff" stroke-opacity="0.2"/>${icon(p.icon, p.x, p.y, 21, '#ffffff', 0.85)}` +
        `<text x="${p.x}" y="${p.y + 42}" text-anchor="middle" font-size="12.5" font-weight="600" fill="#aab3c5" font-family="inherit">${esc(p.label)}</text></g>`,
    )
    .join('');
  return `<svg viewBox="0 0 440 380" preserveAspectRatio="xMidYMid meet" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  ${dots(440, 380, 26, '#ffffff', 0.05)}
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ffffff" stroke-opacity="0.1" stroke-dasharray="3 6"/>
  ${lines}
  <g class="ill-node">
  <circle cx="${cx}" cy="${cy}" r="56" fill="${GOLD}" fill-opacity="0.1"/>
  <rect x="${cx - 38}" y="${cy - 38}" width="76" height="76" rx="8" fill="${GOLD}"/>
  ${icon(center, cx, cy, 36, NAVY, 1, 1.75)}
  </g>
  ${items}
</svg>`;
}

export const illustrations: Record<IllustrationName, () => string> = { hero, about, jobs };
