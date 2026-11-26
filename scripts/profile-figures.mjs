/* SVG drawing code for the profile badges. The wording lives in profile-content.mjs.
   Every figure is self-contained: a <title>, no script, no foreignObject, no external reference,
   and any motion sits behind prefers-reduced-motion: no-preference. */

export const PALETTE = {
  light: {
    paper: "#f7f5f0",
    surface: "#fdfbf6",
    ink: "#171512",
    muted: "#6b675e",
    line: "#d4cec0",
    accent: "#bc3d18",
    accentHover: "#9c3112",
    accentContrast: "#fdfbf6",
    selection: "#efd4c7",
  },
  dark: {
    paper: "#0b0b0a",
    surface: "#141412",
    ink: "#f2efe8",
    muted: "#a9a49a",
    line: "#35322c",
    accent: "#ff7a52",
    accentHover: "#ff9473",
    accentContrast: "#0b0b0a",
    selection: "#4a2418",
  },
};

export const FONTS = {
  sans: '"Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, "SF Mono", "Cascadia Mono", Consolas, monospace',
  serif: '"Instrument Serif", Georgia, "Times New Roman", serif',
};

const XML = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
export const escapeXml = (value) => String(value).replace(/[&<>"']/g, (ch) => XML[ch]);

const hexToRgb = (hex) => {
  const clean = String(hex).replace("#", "");
  return [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16));
};

export function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((value) => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a, b) {
  const x = relativeLuminance(a);
  const y = relativeLuminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/* Rough advance width, enough to size a pill without pulling in a font library. */
export function textWidth(text, size = 14) {
  const narrow = /[ilI.,'!|:;]/;
  const wide = /[MWmwGOQ@#%&]/;
  return [...String(text)].reduce((width, ch) => {
    if (ch === " ") return width + size * 0.3;
    if (narrow.test(ch)) return width + size * 0.3;
    if (wide.test(ch)) return width + size * 0.82;
    return width + size * 0.58;
  }, 0);
}

const LIGHT = PALETTE.light;
const DARK = PALETTE.dark;

const STYLE = `:root{--paper:${LIGHT.paper};--surface:${LIGHT.surface};--ink:${LIGHT.ink};--muted:${LIGHT.muted};--line:${LIGHT.line};--accent:${LIGHT.accent};--accent-hover:${LIGHT.accentHover};--accent-contrast:${LIGHT.accentContrast};--selection:${LIGHT.selection}}
@media (prefers-color-scheme: dark){:root{--paper:${DARK.paper};--surface:${DARK.surface};--ink:${DARK.ink};--muted:${DARK.muted};--line:${DARK.line};--accent:${DARK.accent};--accent-hover:${DARK.accentHover};--accent-contrast:${DARK.accentContrast};--selection:${DARK.selection}}}
.badge-bg{fill:var(--surface);stroke:var(--line);stroke-width:1}
.badge-text{fill:var(--ink);font-family:${FONTS.sans};font-size:13.5px;font-weight:600;letter-spacing:.1px}
.tech-text{font-size:13px}
.badge-icon{color:var(--brand,var(--accent))}
.badge-dot{stroke:var(--line);stroke-width:1}
a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
@media (prefers-color-scheme: dark){.badge-icon{color:var(--brand-dark,var(--brand,var(--accent)))}.badge-dot{stroke:var(--muted)}}
@media (prefers-reduced-motion: no-preference){.badge-icon{animation:badge-breathe 4s ease-in-out infinite alternate}@keyframes badge-breathe{from{opacity:.78}to{opacity:1}}}`;

function frame(width, height, title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title"><title id="title">${escapeXml(title)}</title><style>${STYLE}</style>${body}</svg>`;
}

/* 24x24 line icons. Kept simple on purpose: a badge is a signpost, not an illustration. */
const ICONS = {
  coffee: `<path d="M5 8h11v6a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3v2.5M12 3v2.5"/>`,
  linkedin: `<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4"/>`,
  mail: `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>`,
  instagram: `<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r=".8"/>`,
  tiktok: `<path d="M14 4v9.5a4 4 0 1 1-4-4"/><path d="M14 4c.9 2 2.4 3.1 4.2 3.4"/>`,
  youtube: `<rect x="2.5" y="6" width="19" height="12" rx="4"/><path d="m10.5 9.5 4.5 2.5-4.5 2.5z"/>`,
};

export function socialBadge({ label, icon, accent = LIGHT.accent, accentDark = accent }) {
  const width = Math.round(54 + textWidth(label, 13.5));
  const height = 40;
  const body = `<rect class="badge-bg" x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="20"/><g class="badge-icon" transform="translate(13 10) scale(.8333)" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="--brand:${accent};--brand-dark:${accentDark}">${ICONS[icon] || ICONS.mail}</g><text class="badge-text" x="41" y="24.6">${escapeXml(label)}</text>`;
  return frame(width, height, label, body);
}

export function techBadge({ label, color }) {
  const width = Math.round(46 + textWidth(label, 13));
  const height = 34;
  const body = `<rect class="badge-bg" x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="17"/><circle class="badge-dot" cx="16" cy="17" r="5" fill="${color}"/><text class="badge-text tech-text" x="28" y="21.5">${escapeXml(label)}</text>`;
  return frame(width, height, label, body);
}
