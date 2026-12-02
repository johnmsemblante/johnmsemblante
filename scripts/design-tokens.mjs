export const dark = {
  bg: '#0d111a', surface: '#121a27', raised: '#182232', border: '#364459',
  text: '#f0f6fc', muted: '#b7c3d6', dim: '#93a4bb', track: '#303b4d',
  blue: '#58a6ff', cyan: '#51dafa', violet: '#b48bff', green: '#48e39b',
};

export const light = {
  bg: '#f6f8ff', surface: '#ffffff', raised: '#edf1fb', border: '#bac8e0',
  text: '#18213c', muted: '#323e5a', dim: '#475579', track: '#dce4f3',
  blue: '#125ab2', cyan: '#066982', violet: '#6935ac', green: '#107552',
};

export const themes = { dark, light };
export const font = 'system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif';
export const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
})[char]);

export function svg(width, height, title, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
  <title id="title">${escape(title)}</title>
  <g font-family="${font}">${content}</g>
</svg>
`;
}

export function label(x, y, value, options = {}) {
  const { fill = dark.text, size = 16, weight = 500, anchor = 'start', spacing = 0 } = options;
  return `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" letter-spacing="${spacing}">${escape(value)}</text>`;
}

export function lines(x, y, values, leading, options) {
  return values.map((value, index) => label(x, y + index * leading, value, options)).join('');
}

export function gradient(id, start, end, vertical = false) {
  return `<linearGradient id="${id}" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}"><stop stop-color="${start}"/><stop offset="1" stop-color="${end}"/></linearGradient>`;
}

export function frame(width, height, theme, fill = theme.surface, radius = 14, stroke = theme.border) {
  return `<rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;
}

const glyphs = {
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  laptop: '<rect x="4" y="4" width="16" height="12" rx="1.5"/><path d="M4 16l-2 4h20l-2-4M9 20h6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-16-4 20"/>',
  tools: '<path d="m3 3 4 1 2 3-2 2-3-2-1-4Zm5 5 5 5m1 1 6 6m-1-17 2 2-4 4-3-1-10 12-2-2L14 8l-1-3 4-4Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  bolt: '<path d="M13 2 5 14h6l-1 8 9-12h-6z"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',
  cart: '<path d="M2 3h3l3 12h11l3-9H6"/><circle cx="9" cy="20" r="1"/><circle cx="19" cy="20" r="1"/>',
  pen: '<path d="m13 4 7 7m-1-8 2 2a2 2 0 0 1 0 3L9 20l-6 1 1-6L16 3a2 2 0 0 1 3 0Z"/>',
  bot: '<rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 3v4M1 13h3m16 0h3M8 13h1m6 0h1m-7 4h6"/>',
  external: '<path d="M14 3h7v7m0-7-9 9m-1-7H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/>',
  repo: '<path d="M5 19V5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0 0 4h12m-10-4v5l2-1 2 1v-5"/>',
  gist: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m10 9-3 3 3 3m4-6 3 3-3 3"/>',
  users: '<circle cx="9" cy="7" r="3"/><path d="M2 20v-3a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3m1-16a3 3 0 0 1 0 6m1 3a4 4 0 0 1 4 4v3"/>',
  user: '<circle cx="9" cy="7" r="3"/><path d="M2 20v-3a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3m3-11v6m-3-3h6"/>',
  fields: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h3m4 0h3M7 15h10"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  cube: '<path d="m12 3 9 5v8l-9 5-9-5V8l9-5Zm0 10v8m-9-13 9 5 9-5"/>',
  rocket: '<path d="M13 6c2-2 5-3 8-3 0 3-1 6-3 8l-6 6-5-5 6-6Zm-5 6-4 1-1 4 5-1m4 1-1 4 4-1 1-4m-9 1c-2 0-4 2-4 4 2 0 4-2 4-4Z"/><circle cx="16" cy="8" r="1.5"/>',
  chart: '<path d="M3 21h18M5 18v-5h3v5m3 0V8h3v10m3 0V3h3v15"/>',
};

export function icon(name, x, y, size, color) {
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]}</svg>`;
}

export function inlineImage(mime, buffer, x, y, width, height, fit = 'xMidYMid slice') {
  return `<image x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="${fit}" href="data:image/${mime};base64,${buffer.toString('base64')}"/>`;
}
