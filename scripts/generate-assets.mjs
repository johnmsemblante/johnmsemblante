import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dark, themes, frame, gradient, icon, inlineImage, label, lines, svg } from './design-tokens.mjs';

const assets = new URL('../assets/', import.meta.url);
const read = (path) => readFile(new URL(path, assets));
const save = (path, value) => writeFile(new URL(path, assets), value);

const workstation = await read('hero/workstation.webp');
const screenshots = Object.fromEntries(await Promise.all(
  ['portfolio', 'qr-generator', 'startup-calculator'].map(async (name) => [name, await read('screenshots/' + name + '.webp')]),
));

const buttons = [
  ['portfolio', 'Visit My Portfolio', 'globe', true, 204],
  ['work', 'View My Work', 'code', false, 165],
  ['tools', 'Online Tools', 'tools', false, 155],
  ['contact', 'Contact Me', 'mail', false, 150],
  ['projects', 'Work & Projects', 'code', false, 174],
];

const skills = [
  ['frontend', 'Frontend', 'monitor', '#58a6ff', [
    ['HTML5', 'html5'], ['CSS3', 'css3'], ['Sass', 'sass'],
    ['JavaScript', 'javascript'], ['React', 'react'], ['Next.js', 'nextjs'],
  ]],
  ['backend', 'Backend & Database', 'database', '#51dafa', [
    ['PHP', 'php'], ['Node.js', 'nodejs'], ['MySQL*', 'mysql'],
    ['REST APIs', '@code'],
  ]],
  ['commerce', 'CMS & eCommerce', 'cart', '#48e39b', [
    ['WordPress', 'wordpress'], ['WooCommerce', 'woocommerce'], ['Shopify', 'shopify', '#94bf47'],
    ['Elementor*', 'elementor', '#f56eac'], ['Divi*', '@layers'], ['ACF*', '@fields'],
  ]],
  ['design', 'Design & Creative', 'pen', '#b48bff', [
    ['Figma', 'figma'], ['Photoshop*', 'photoshop'], ['UI/UX', '@pen'],
    ['Responsive', '@monitor'], ['Three.js', 'threejs', '#e9e6ff'],
  ]],
  ['development', 'AI & Development Tools', 'bot', '#cf9cff', [
    ['Claude', 'claude', '#e48669'], ['OpenAI Codex', '@code'], ['Cursor IDE', '@cube'],
    ['GitHub Copilot*', 'githubcopilot', '#79d4fb'], ['Git', 'git'], ['Docker', 'docker'],
  ]],
];

const work = [
  {
    id: 'portfolio', name: 'Personal Portfolio Website', header: ['Personal', 'Portfolio'],
    description: ['My professional work, independent products,', 'and interactive web experiences.'],
    tags: ['Next.js', 'React', 'Tailwind CSS'], colors: ['#131c43', '#654591', '#b4a8ff'],
  },
  {
    id: 'qr-generator', name: 'QR Code Generator', header: ['QR Code', 'Generator'],
    description: ['Create custom QR codes and download them', 'as PNG or SVG directly from your browser.'],
    tags: ['React', 'TypeScript', 'QR Code Styling'], colors: ['#351873', '#8b4ec9', '#dcc0ff'],
  },
  {
    id: 'startup-calculator', name: 'Business Startup Calculator', header: ['Business', 'Startup', 'Calculator'],
    description: ['Estimate startup capital, operating costs,', 'and break-even sales for a Philippine business.'],
    tags: ['React', 'TypeScript', 'CSS'], colors: ['#0a383c', '#168c76', '#a2f0d7'],
  },
];

const brands = new Map(await Promise.all(
  [...new Set(skills.flatMap((card) => card[4].map((entry) => entry[1])))]
    .filter((id) => !id.startsWith('@'))
    .map(async (id) => [id, (await read('icons/' + id + '.svg')).toString().trim()]),
));

function brand(id, x, y, size, color) {
  if (id.startsWith('@')) return icon(id.slice(1), x, y, size, color);
  const original = brands.get(id);
  const [, attrs, content] = original.match(/<svg\b([^>]*)>([\s\S]*)<\/svg>/);
  const viewBox = attrs.match(/\bviewBox="([^"]+)"/)[1];
  const namespaced = content.replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\bid="([^"]+)"/g, (_, name) => 'id="' + id + '-' + name + '"')
    .replace(/url\(#([^)]+)\)/g, (_, name) => 'url(#' + id + '-' + name + ')')
    .replace(/\bhref="#([^"]+)"/g, (_, name) => 'href="#' + id + '-' + name + '"');
  return '<svg x="' + x + '" y="' + y + '" width="' + size + '" height="' + size
    + '" viewBox="' + viewBox + '"' + (color ? ' fill="' + color + '"' : '') + '>'
    + namespaced + '</svg>';
}

function hero(theme, mobile) {
  const isDark = theme === dark;
  const width = mobile ? 640 : 1200;
  const height = mobile ? 638 : 400;
  const x = mobile ? 34 : 53;
  const art = mobile ? [1, 309, 638, 328] : [636, 1, 563, 398];
  const metadata = [
    ['calendar', 'Developing for the web since 2013'],
    ['pin', 'Cebu, Philippines'],
    ['laptop', 'Open to remote opportunities'],
  ];
  const title = 'Hi, I’m John Clark Semblante. Full Stack Developer, Creative Developer, Digital Product Builder.';
  const masks = mobile
    ? '<linearGradient id="artFade" x2="0" y2="1"><stop stop-color="#000"/><stop offset=".31" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>'
    : '<linearGradient id="artFade" x2="1" y2="0"><stop stop-color="#000"/><stop offset=".27" stop-color="#fff"/></linearGradient>';
  const names = mobile ? [113, 181, 77] : [126, 201, 85];
  const titleY = mobile ? 220 : 241;
  const tags = ['Building digital experiences that combine clean code,', 'thoughtful design, and intelligent technology.'];
  const metaPositions = mobile ? [[x, 544], [x, 582], [257, 582]] : [[x, 352], [322, 352], [472, 352]];
  const metaColor = mobile ? '#edf4ff' : theme.text;
  const body = '<defs>' + gradient('heroBg', theme.bg, isDark ? '#151c39' : '#e1e8ff')
    + gradient('nameGradient', isDark ? '#d489ff' : '#7534a9', isDark ? '#779bff' : '#2357b0')
    + gradient('metaBg', '#0b1123', '#18233f', true) + masks
    + '<clipPath id="shape"><rect x="1" y="1" width="' + (width - 2) + '" height="' + (height - 2) + '" rx="17"/></clipPath>'
    + '<mask id="workstationFade"><rect x="' + art[0] + '" y="' + art[1] + '" width="' + art[2] + '" height="' + art[3] + '" fill="url(#artFade)"/></mask></defs>';
  return svg(width, height, title, body + frame(width, height, theme, 'url(#heroBg)', 17)
    + '<g clip-path="url(#shape)" mask="url(#workstationFade)">'
    + inlineImage('webp', workstation, ...art) + '</g>'
    + (mobile ? '<rect x="20" y="517" width="600" height="96" rx="12" fill="url(#metaBg)" stroke="#415575"/>' : '')
    + label(x, 49, 'Hi, I’m', { fill: theme.violet, size: 29, weight: 630 })
    + label(x, names[0], 'JOHN CLARK', { fill: theme.text, size: names[2], weight: 850, spacing: -2 })
    + label(x, names[1], 'SEMBLANTE', { fill: 'url(#nameGradient)', size: names[2], weight: 850, spacing: -2 })
    + lines(x, titleY, mobile ? ['Full Stack Developer  |  Creative Developer', 'Digital Product Builder'] : ['Full Stack Developer  |  Creative Developer  |  Digital Product Builder'], 25,
      { fill: theme.text, size: mobile ? 23 : 20, weight: 650 })
    + lines(x, mobile ? 279 : 289, tags, mobile ? 26 : 27, { fill: theme.muted, size: mobile ? 21 : 23 })
    + metadata.map(([symbol, message], i) => {
      const [mx, my] = metaPositions[i];
      return icon(symbol, mx, my - 18, 23, mobile ? '#c8b4ff' : theme.violet)
        + label(mx + 32, my, message, { fill: metaColor, size: mobile ? 19 : 14, weight: 610 });
    }).join(''));
}

function button([, text, glyph, primary, width]) {
  return svg(width, 48, text, '<defs>' + gradient('buttonFill', primary ? '#643be0' : '#1a2638', primary ? '#424fd8' : '#101724')
    + '</defs>' + frame(width, 48, dark, 'url(#buttonFill)', 10, primary ? '#a68aff' : '#52667f')
    + icon(glyph, 14, 14, 20, primary ? '#ffffff' : '#cebcff')
    + label(43, 30, text, { size: 16, weight: 650 })
    + (primary ? icon('external', 182, 18, 12, '#e6ddff') : ''));
}

function skillCard([, title, glyph, accent, entries]) {
  const width = 270;
  const height = 202;
  return svg(width, height, title, '<defs>' + gradient('cardFill', '#182234', dark.bg, true) + '</defs>'
    + frame(width, height, dark, 'url(#cardFill)')
    + '<path d="M15 1h240" stroke="' + accent + '" opacity=".52"/>'
    + icon(glyph, 13, 15, 25, accent)
    + label(45, 34, title, { size: title.length > 20 ? 17 : 19, weight: 720 })
    + '<path d="M14 49h242" stroke="' + dark.border + '"/>'
    + entries.map(([text, logo, color], i) => {
      const x = 47 + 88 * (i % 3);
      const y = 62 + 69 * Math.floor(i / 3);
      const logoBackground = logo === 'wordpress' ? '<circle cx="' + x + '" cy="' + (y + 16) + '" r="16" fill="#d7f2ff"/>' : '';
      return logoBackground + brand(logo, x - 16, y, 32, color ?? (logo.startsWith('@') ? accent : undefined))
        + label(x, y + 51, text, { size: text.length > 12 ? 13 : 14, fill: dark.text, anchor: 'middle', weight: 560 });
    }).join(''));
}

const services = [
  'Design and develop custom websites and web apps',
  'Build for WordPress, WooCommerce, and Shopify',
  'Turn Figma designs into responsive websites',
  'Integrate third-party APIs and services',
  'Improve performance, technical SEO, and accessibility',
  'Create browser-based tools and digital products',
  'Use AI to prototype, debug, and review code',
];

function whatIDo() {
  return svg(510, 247, 'What I Do', '<defs>' + gradient('serviceFill', '#221e3e', '#111a28') + '</defs>'
    + frame(510, 247, dark, 'url(#serviceFill)', 14, '#665780')
    + icon('bolt', 17, 15, 24, dark.cyan) + label(51, 35, 'What I Do', { size: 24, weight: 730 })
    + services.map((text, index) => {
      const y = 65 + index * 27;
      return icon('check', 18, y - 16, 17, index < 3 ? dark.cyan : dark.green)
        + label(46, y, text, { size: 17, weight: 540 });
    }).join(''));
}

function projectCard({ id, name, header, description, tags, colors }) {
  const [start, end, accent] = colors;
  const imageX = id === 'portfolio' ? 175 : 176;
  const bounds = [imageX, 28, 241, 111];
  const digits = ['#eee9ff', '#e9f6ff', '#e4fff5'];
  const scheme = work.findIndex((project) => project.id === id);
  let tagX = 15;
  return svg(408, 251, name, '<defs>' + gradient('preview', start, end)
    + gradient('projectFill', dark.raised, dark.bg, true)
    + '<clipPath id="projectClip"><rect x="1" y="1" width="406" height="249" rx="13"/></clipPath>'
    + '<clipPath id="previewClip"><rect x="1" y="1" width="406" height="134"/></clipPath>'
    + '<clipPath id="screenClip"><rect x="' + imageX + '" y="31" width="241" height="114" rx="3"/></clipPath></defs>'
    + frame(408, 251, dark, 'url(#projectFill)', 13)
    + '<g clip-path="url(#projectClip)"><g clip-path="url(#previewClip)">'
    + '<rect width="408" height="136" fill="url(#preview)"/>'
    + '<circle cx="357" cy="-38" r="189" fill="none" stroke="' + accent + '" opacity=".23"/>'
    + '<circle cx="357" cy="-38" r="222" fill="none" stroke="' + accent + '" opacity=".17"/>'
    + '<path d="M0 113h113l17-14h68M265 11h143" fill="none" stroke="' + accent + '" opacity=".33"/>'
    + '<g transform="translate(0 8) rotate(' + (scheme === 1 ? '4' : '-6') + ' 302 77)">'
    + '<rect x="' + (imageX + 5) + '" y="25" width="248" height="137" rx="9" fill="#070b1a" opacity=".45"/>'
    + '<rect x="' + (imageX - 4) + '" y="17" width="249" height="132" rx="7" fill="#13192d" stroke="' + accent + '"/>'
    + '<circle cx="' + (imageX + 5) + '" cy="24" r="1.6" fill="#f499ac"/><circle cx="' + (imageX + 11) + '" cy="24" r="1.6" fill="#ffca85"/><circle cx="' + (imageX + 17) + '" cy="24" r="1.6" fill="#7ee3bc"/>'
    + '<g clip-path="url(#screenClip)">' + inlineImage('webp', screenshots[id], ...bounds) + '</g></g>'
    + lines(17, header.length === 3 ? 51 : 61, header, 29, { fill: digits[scheme], size: 27, weight: 800, spacing: -.6 })
    + '</g><path d="M0 135h408" stroke="' + accent + '" opacity=".3"/>'
    + label(15, 162, name, { size: 21, weight: 730 })
    + lines(15, 185, description, 18, { size: 16, fill: dark.muted })
    + tags.map((tag) => {
      const chipWidth = tag.length * 7.3 + 17;
      const element = '<rect x="' + tagX + '" y="215" width="' + chipWidth + '" height="23" rx="6" fill="' + accent + '" fill-opacity=".14"/>'
        + label(tagX + 8, 231, tag, { size: 13, weight: 620, fill: accent });
      tagX += chipWidth + 7;
      return element;
    }).join('')
    + icon('external', 370, 216, 20, dark.text) + '</g>');
}

function closing(theme, mobile) {
  const width = mobile ? 640 : 1200;
  const height = mobile ? 196 : 147;
  const bodyX = mobile ? 24 : 155;
  return svg(width, height, 'Let’s Build Something Meaningful', '<defs>'
    + gradient('closingFill', theme === dark ? '#261e42' : '#eee6fc', theme === dark ? '#121d30' : '#e7efff')
    + '</defs>' + frame(width, height, theme, 'url(#closingFill)', 16)
    + (mobile ? icon('laptop', 26, 23, 42, theme.violet) : icon('laptop', 36, 28, 76, theme.violet))
    + label(mobile ? 79 : bodyX, mobile ? 55 : 58, 'Let’s Build Something Meaningful', { fill: theme.text, size: mobile ? 33 : 37, weight: 800, spacing: -.6 })
    + lines(bodyX, mobile ? 103 : 94, mobile
      ? ['I’m open to development opportunities, collaborations,', 'and projects that bring together technology, creativity,', 'and real business value.']
      : ['I’m open to development opportunities, collaborations, and projects that bring together', 'technology, creativity, and real business value.'], mobile ? 29 : 26,
    { fill: theme.muted, size: mobile ? 21 : 22 }));
}

for (const directory of ['buttons', 'stack', 'projects', 'sections']) await mkdir(new URL(directory + '/', assets), { recursive: true });

const jobs = Object.entries(themes).flatMap(([name, theme]) => [
  save('hero/hero-' + name + '.svg', hero(theme, false)),
  save('hero/hero-' + name + '-mobile.svg', hero(theme, true)),
  save('sections/closing-' + name + '.svg', closing(theme, false)),
  save('sections/closing-' + name + '-mobile.svg', closing(theme, true)),
]);
jobs.push(...buttons.map((entry) => save('buttons/' + entry[0] + '.svg', button(entry))));
jobs.push(...skills.map((entry) => save('stack/' + entry[0] + '.svg', skillCard(entry))));
jobs.push(...work.map((entry) => save('projects/' + entry.id + '.svg', projectCard(entry))));
jobs.push(save('sections/what-i-do.svg', whatIDo()));
for (const [name, glyph, accent] of [
  ['about', 'user', '#9971e4'], ['stack', 'layers', '#319dd0'],
  ['projects', 'rocket', '#448de6'], ['activity', 'chart', '#9971e4'],
]) {
  jobs.push(save('sections/' + name + '-icon.svg', svg(24, 24, name, icon(glyph, 0, 0, 24, accent))));
}
await Promise.all(jobs);
console.log('Generated ' + jobs.length + ' static profile assets.');
