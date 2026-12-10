/**
 * Ilustraciones de marca (SVG puro, sin imágenes externas).
 *
 * Se muestran en lugar de las fotografías mientras `photos.*.src` esté vacío
 * en src/data/site.ts. Al colocar una foto real, la ilustración se reemplaza
 * automáticamente. Construidas con íconos Lucide y la paleta corporativa.
 */
import { icons, type IconName } from './icons';
import { penrosePath } from './brand-shapes';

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

/** HERO — el método: isotipo de Penrose con las 5 etapas alrededor y "el indicado" al centro */
function hero(): string {
  const cx = 320;
  const cy = 300;
  const r = 215;
  const steps: { name: IconName; n: string; title: string }[] = [
    { name: 'target', n: '01', title: 'Perfil' },
    { name: 'user-search', n: '02', title: 'Búsqueda' },
    { name: 'brain', n: '03', title: 'Evaluación' },
    { name: 'users', n: '04', title: 'Terna' },
    { name: 'handshake', n: '05', title: 'Seguimiento' },
  ];
  const text = (x: number, y: number, t: string, color: string, size: number) =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${color}" font-family="inherit">${t}</text>`;
  let nodes = '';
  steps.forEach((st, i) => {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    const below = y > cy + 40;
    // .hx-in (aparición) envuelve a .ill-node (crece al pasar el cursor): así no compiten por `transform`
    // Cada etapa se enciende poco a poco al acercarse el punto de la órbita (vuelta de 16 s, 5 etapas)
    const pass = `animation-delay:${(i * 3.2 - 1).toFixed(2)}s`; // empieza 1 s antes de que llegue el punto
    nodes += `<g class="hx-in" style="animation-delay:${0.15 + i * 0.15}s"><g class="ill-node ill-node--lg"><circle class="hx-node-c" style="${pass}" cx="${x}" cy="${y}" r="31" fill="${GOLD}" fill-opacity="0.1" stroke="${GOLD}" stroke-opacity="0.75" stroke-width="1.5"/>${icon(st.name, x, y, 26, GOLD, 1, 1.9).replace('<svg ', `<svg class="hx-node-i" style="${pass}" `)}</g></g>`;
    nodes += text(x, below ? y + 56 : y - 46, st.title, '#ffffff', 16);
    nodes += text(x, below ? y + 76 : y - 66, st.n, '#aab3c5', 13);
  });
  // Isotipo en tres intensidades de dorado (una por cara)
  const s = 0.62;
  const faces = penrosePath
    .split('Z')
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d, i) => `<path d="${d} Z" fill="${GOLD}" fill-opacity="${[0.1, 0.2, 0.32][i]}" stroke="${GOLD}" stroke-opacity="0.7" stroke-width="2" stroke-linejoin="round"/>`)
    .join('');
  return `<svg viewBox="0 0 640 600" preserveAspectRatio="xMidYMid meet" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  ${dots(640, 600, 34, '#ffffff', 0.06)}
  <circle class="hx-orbit" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${GOLD}" stroke-opacity="0.2" stroke-dasharray="3 7"/>
  <g class="hx-comet"><circle cx="${cx}" cy="${cy - r}" r="12" fill="${GOLD}" fill-opacity="0.18"/><circle cx="${cx}" cy="${cy - r}" r="4.5" fill="${GOLD}"/></g>
  <g transform="translate(${cx - (420 * s) / 2} ${cy - (368 * s) / 2 + 6}) scale(${s})">${faces}</g>
  ${nodes}
  <g class="hx-in" style="animation-delay:0.95s"><g class="ill-node ill-node--lg"><circle class="hx-halo" cx="${cx}" cy="${cy + 22}" r="44" fill="${GOLD}" fill-opacity="0.16"/><circle cx="${cx}" cy="${cy + 22}" r="33" fill="${GOLD}"/>${icon('user-check', cx, cy + 22, 32, NAVY, 1, 2)}</g></g>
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
  hero: 'Ilustración del método de Triángulo: cinco etapas (perfil, búsqueda, evaluación, terna y seguimiento) alrededor del candidato indicado.',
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

/* ------------------------------------------------------------------ */
/* Ilustraciones para encabezados de páginas internas (PageHero `art`). */
/* Todo el movimiento es CSS (src/styles/global.css) y se desactiva con  */
/* prefers-reduced-motion: el estado sin animación es el estado final.  */
/* ------------------------------------------------------------------ */

const text = (x: number, y: number, t: string, color: string, size: number, weight = 700, anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" font-family="inherit">${t}</text>`;

/** Pseudoaleatorio con semilla fija: el dibujo es idéntico en cada compilación */
const seeded = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/** Duración de una vuelta del radar (debe coincidir con .rd-sweep en global.css) */
const RADAR_S = 6;

/** EMPRESAS — radar: entre muchos candidatos, el barrido encuentra al indicado */
export function radarIllustration(): string {
  const cx = 330;
  const cy = 300;
  const R = 250;
  const rnd = seeded(11);
  const delay = (deg: number) => ((((deg + 90) % 360) + 360) % 360) / 360 * RADAR_S;
  let out = '';
  [85, 170, 250].forEach((r) => {
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${GOLD}" stroke-opacity="${r === 250 ? 0.35 : 0.16}"${r === 170 ? ' stroke-dasharray="3 7"' : ''}/>`;
  });
  out += `<line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="#fff" stroke-opacity="0.06"/><line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${cy + R}" stroke="#fff" stroke-opacity="0.06"/>`;
  // Barrido: sectores con opacidad decreciente; el borde de ataque apunta a 0° y el grupo gira
  let sweep = '';
  for (let k = 0; k < 10; k++) {
    const a0 = (-k * 5 * Math.PI) / 180;
    const a1 = (-(k + 1) * 5 * Math.PI) / 180;
    sweep += `<path d="M${cx} ${cy} L${(cx + R * Math.cos(a0)).toFixed(1)} ${(cy + R * Math.sin(a0)).toFixed(1)} A${R} ${R} 0 0 0 ${(cx + R * Math.cos(a1)).toFixed(1)} ${(cy + R * Math.sin(a1)).toFixed(1)} Z" fill="${GOLD}" fill-opacity="${((0.28 * (10 - k)) / 10).toFixed(3)}"/>`;
  }
  sweep += `<line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="${GOLD}" stroke-width="2"/>`;
  out += `<g class="rd-sweep">${sweep}</g>`;
  // Candidatos: se encienden cuando pasa el barrido
  const tAng = 60;
  const tx = cx + 170 * Math.cos((tAng * Math.PI) / 180);
  const ty = cy + 170 * Math.sin((tAng * Math.PI) / 180);
  for (let i = 0; i < 34; i++) {
    const a = rnd() * 360;
    const r = 40 + rnd() * 200;
    const x = cx + r * Math.cos((a * Math.PI) / 180);
    const y = cy + r * Math.sin((a * Math.PI) / 180);
    if (Math.hypot(x - tx, y - ty) < 50 || Math.hypot(x - cx, y - cy) < 34 || (Math.abs(x - cx) < 70 && y > cy + 28 && y < cy + 74)) continue;
    out += `<circle class="rd-dot" style="animation-delay:${delay(a).toFixed(2)}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="#fff" fill-opacity="0.3"/>`;
  }
  // El indicado aparece la primera vez que el barrido pasa por su posición
  out += `<g class="rd-target" style="animation-delay:${delay(tAng).toFixed(2)}s"><g class="ill-node ill-node--lg"><circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="40" fill="${GOLD}" fill-opacity="0.16"/><circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="29" fill="${GOLD}"/>${icon('user-check', tx, ty, 28, NAVY, 1, 2)}</g>${text(tx, ty + 62, 'El indicado', GOLD, 15, 800)}</g>`;
  // Centro: tu empresa
  out += `<g class="ill-node ill-node--lg"><circle cx="${cx}" cy="${cy}" r="26" fill="${NAVY_DEEP}" stroke="${GOLD}" stroke-opacity="0.75" stroke-width="1.5"/>${icon('building', cx, cy, 24, GOLD, 1, 1.9)}</g>`;
  // Etiqueta con fondo opaco: se lee aunque pase el barrido o haya puntos detrás
  out += `<rect x="${cx - 56}" y="${cy + 36}" width="112" height="30" rx="15" fill="${NAVY_DEEP}" stroke="${GOLD}" stroke-opacity="0.45"/>${text(cx, cy + 56, 'Tu empresa', '#ffffff', 15, 800)}`;
  return `<svg viewBox="0 0 660 600" preserveAspectRatio="xMidYMid meet" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${dots(660, 600, 34, '#ffffff', 0.05)}${out}</svg>`;
}
export const radarAlt = 'Ilustración de un radar que, entre muchos candidatos, encuentra al indicado para tu empresa.';

/** 404 — el método con una etapa "perdida" fuera de la órbita */
export function notFoundIllustration(): string {
  const cx = 320;
  const cy = 300;
  const r = 215;
  const steps: IconName[] = ['target', 'user-search', 'brain', 'users', 'handshake'];
  const s = 0.62;
  const faces = penrosePath
    .split('Z')
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d, i) => `<path d="${d} Z" fill="${GOLD}" fill-opacity="${[0.1, 0.2, 0.32][i]}" stroke="${GOLD}" stroke-opacity="0.7" stroke-width="2" stroke-linejoin="round"/>`)
    .join('');
  let nodes = '';
  steps.forEach((name, i) => {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    if (i === 1) {
      // La etapa de búsqueda se salió de la órbita: queda su lugar vacío y una lupa flotando
      const lx = x + 95;
      const ly = y - 70;
      nodes += `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${GOLD}" stroke-opacity="0.6"/>`;
      nodes += `<line x1="${x + 22}" y1="${y - 16}" x2="${lx - 26}" y2="${ly + 18}" stroke="${GOLD}" stroke-opacity="0.45" stroke-dasharray="3 5"/>`;
      nodes += `<g class="nf-lost"><circle cx="${lx}" cy="${ly}" r="31" fill="none" stroke="${GOLD}" stroke-opacity="0.6" stroke-dasharray="4 5"/>${icon('search', lx, ly, 24, GOLD, 1, 1.9)}</g>`;
    } else {
      nodes += `<g class="ill-node ill-node--lg"><circle cx="${x}" cy="${y}" r="31" fill="${GOLD}" fill-opacity="0.1" stroke="${GOLD}" stroke-opacity="0.75" stroke-width="1.5"/>${icon(name, x, y, 26, GOLD, 1, 1.9)}</g>`;
    }
  });
  return `<svg viewBox="0 0 640 600" preserveAspectRatio="xMidYMid meet" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  ${dots(640, 600, 34, '#ffffff', 0.06)}
  <circle class="hx-orbit" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${GOLD}" stroke-opacity="0.2" stroke-dasharray="3 7"/>
  <g transform="translate(${cx - (420 * s) / 2} ${cy - (368 * s) / 2 + 6}) scale(${s})">${faces}</g>
  ${nodes}
  <g><circle class="hx-halo" cx="${cx}" cy="${cy + 22}" r="44" fill="${GOLD}" fill-opacity="0.16"/><circle cx="${cx}" cy="${cy + 22}" r="33" fill="${GOLD}"/>${text(cx, cy + 30, '404', NAVY, 20, 800)}</g>
</svg>`;
}
export const notFoundAlt = 'Ilustración del método de Triángulo con la etapa de búsqueda fuera de su órbita.';
