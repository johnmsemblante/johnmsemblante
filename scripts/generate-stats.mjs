import { access, mkdir, mkdtemp, rename, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { dark, frame, gradient, icon, label, svg } from './design-tokens.mjs';

const user = process.env.PROFILE_USERNAME || 'johnmsemblante';
const token = process.env.GITHUB_TOKEN;
const api = 'https://api.github.com';
const output = fileURLToPath(new URL('../assets/generated/', import.meta.url));
const dayMs = 86_400_000;
const dateLabel = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });

if (!/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(user)) throw new Error('Invalid GitHub username.');

async function request(url, json = true) {
  const headers = { 'User-Agent': 'profile-readme-dashboard' };
  if (json) {
    headers.Accept = 'application/vnd.github+json';
    headers['X-GitHub-Api-Version'] = '2022-11-28';
    if (token) headers.Authorization = 'Bearer ' + token;
  } else {
    headers.Accept = 'text/html';
  }

  for (let attempt = 1; attempt <= 3; attempt++) {
    let response;
    try {
      response = await fetch(url, { headers, redirect: 'error', signal: AbortSignal.timeout(12_000) });
    } catch (error) {
      if (attempt === 3) throw new Error('Network request failed for ' + url, { cause: error });
    }
    if (response?.ok) return json ? response.json() : response.text();
    if (response && (response.status < 500 || attempt === 3)) {
      throw new Error('GitHub returned HTTP ' + response.status + ' for ' + url);
    }
    await new Promise((resolve) => setTimeout(resolve, attempt * 700));
  }
}

async function repositories() {
  const projects = [];
  for (let page = 1; ; page++) {
    const entries = await request(api + '/users/' + user + '/repos?type=owner&per_page=100&sort=full_name&page=' + page);
    if (!Array.isArray(entries)) throw new Error('GitHub returned an invalid repositories response.');
    for (const repo of entries) {
      if (typeof repo.fork !== 'boolean' || typeof repo.private !== 'boolean' || typeof repo.name !== 'string'
        || repo.owner?.login.toLowerCase() !== user.toLowerCase()) {
        throw new Error('GitHub returned an invalid repository record.');
      }
      if (!repo.fork && !repo.private) projects.push(repo.name);
    }
    if (entries.length < 100) return [...new Set(projects)];
  }
}

async function languages() {
  const repos = await repositories();
  const totals = new Map();
  for (const name of repos) {
    const bytes = await request(api + '/repos/' + user + '/' + encodeURIComponent(name) + '/languages');
    if (!bytes || typeof bytes !== 'object' || Array.isArray(bytes)) throw new Error('GitHub returned invalid language data for ' + name);
    for (const [language, count] of Object.entries(bytes)) {
      if (!language || !Number.isSafeInteger(count) || count < 0) throw new Error('Invalid language byte count for ' + name);
      if (count > 0) totals.set(language, (totals.get(language) ?? 0) + count);
    }
  }
  return [...totals].sort(([a, aBytes], [b, bBytes]) => bBytes - aBytes || a.localeCompare(b, 'en'));
}

async function contributions() {
  const html = await request('https://github.com/users/' + user + '/contributions', false);
  const cells = new Map();
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/gi)) {
    if (!/\bContributionCalendar-day\b/.test(tag)) continue;
    const date = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const level = tag.match(/\bdata-level="([0-4])"/)?.[1];
    const timestamp = Date.parse(date + 'T00:00:00Z');
    if (level === undefined || !Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== date || cells.has(timestamp)) {
      throw new Error('The public GitHub contribution calendar contains an invalid day.');
    }
    cells.set(timestamp, Number(level));
  }
  const dates = [...cells].sort(([a], [b]) => a - b);
  if (dates.length < 350 || dates.length > 372 || dates.some(([time], i) => i > 0 && time - dates[i - 1][0] !== dayMs)) {
    throw new Error('The public GitHub contribution calendar could not be read as a complete date range.');
  }
  return dates;
}

function panel(width, title, description, body) {
  return svg(width, 182, description, '<defs>' + gradient('panel', '#192435', '#0f1622', true) + '</defs>'
    + frame(width, 182, dark, 'url(#panel)', 12)
    + label(14, 26, title, { size: 18, weight: 760 }) + body);
}

function statsPanel(profile) {
  const keys = ['public_repos', 'public_gists', 'followers', 'following'];
  if (profile.login?.toLowerCase() !== user.toLowerCase() || keys.some((key) => !Number.isSafeInteger(profile[key]) || profile[key] < 0)
    || !Number.isFinite(Date.parse(profile.created_at))) {
    throw new Error('GitHub returned an invalid public profile response.');
  }
  const rows = [
    ['repo', 'Public repositories', profile.public_repos],
    ['gist', 'Public gists', profile.public_gists],
    ['users', 'Followers', profile.followers],
    ['user', 'Following', profile.following],
    ['calendar', 'Joined GitHub', dateLabel.format(new Date(profile.created_at))],
  ];
  return panel(255, 'My GitHub Stats', rows.map(([, name, value]) => name + ' ' + value).join(', '),
    rows.map(([glyph, name, value], i) => {
      const y = 56 + i * 26;
      return icon(glyph, 15, y - 14, 17, '#c6b3fb')
        + label(40, y, name, { size: 14, fill: dark.muted })
        + label(241, y, value, { size: 14, weight: 670, anchor: 'end' });
    }).join(''));
}

const languageColors = {
  JavaScript: '#f1e05a', TypeScript: '#71b1ff', PHP: '#a2a7ff', CSS: '#b988f9',
  SCSS: '#ec8bad', HTML: '#ff8c70', Liquid: '#a8df62', Python: '#77b8ff',
  Ruby: '#fa7882', Java: '#f6b95c', Shell: '#a4dec3', Other: '#b0bbcd',
};

function languagePanel(data) {
  const width = 268;
  const total = data.reduce((sum, [, bytes]) => sum + bytes, 0);
  if (!total) {
    return panel(width, 'Most Used Languages', 'No language bytes reported by public, non-fork repositories.',
      label(14, 68, 'No language bytes reported yet.', { size: 14, fill: dark.muted }));
  }
  const rows = data.length > 5 ? [...data.slice(0, 4), ['Other', data.slice(4).reduce((sum, [, bytes]) => sum + bytes, 0)]] : data;
  const percentages = rows.map(([name, bytes]) => [name, bytes / total, (100 * bytes / total).toFixed(1) + '%']);
  return panel(width, 'Most Used Languages', percentages.map(([name, , value]) => name + ' ' + value).join(', '),
    percentages.map(([name, share, percent], i) => {
      const y = 54 + i * 25;
      const color = languageColors[name] ?? ['#55cee5', '#99bcff', '#83e7a6', '#f1b9f9', '#bec8d9'][i];
      return '<circle cx="19" cy="' + (y - 4) + '" r="4.2" fill="' + color + '"/>'
        + label(30, y, name.length > 13 ? name.slice(0, 12) + '…' : name, { size: 13, fill: dark.muted })
        + '<rect x="121" y="' + (y - 9) + '" width="89" height="7" rx="3.5" fill="' + dark.track + '"/>'
        + '<rect x="121" y="' + (y - 9) + '" width="' + Math.max(2, share * 89).toFixed(2) + '" height="7" rx="3.5" fill="' + color + '"/>'
        + label(253, y, percent, { size: 13, weight: 640, anchor: 'end' });
    }).join('') + label(15, 169, 'Public repositories · language bytes', { size: 11, fill: dark.dim }));
}

function contributionPanel(data) {
  const width = 426;
  if (!data) {
    return panel(width, 'Contribution Activity', 'Open the public GitHub contribution graph.',
      icon('calendar', 17, 56, 30, dark.green)
      + label(58, 76, 'View the contribution graph on GitHub', { size: 17, fill: dark.muted })
      + icon('external', 58, 94, 16, dark.cyan));
  }
  const first = data[0][0];
  const last = data.at(-1)[0];
  const anchor = first - new Date(first).getUTCDay() * dayMs;
  const shades = ['#273244', '#16423b', '#187350', '#28a767', '#6ee895'];
  const step = 7.1;
  const originX = 30;
  const originY = 63;
  const months = new Map();
  const cells = data.map(([time, level]) => {
    const date = new Date(time);
    const week = Math.floor((time - anchor) / (7 * dayMs));
    const x = originX + week * step;
    const y = originY + date.getUTCDay() * 10.3;
    if (date.getUTCDate() === 1 && x <= 398) months.set(week, monthLabel.format(date));
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="5.8" height="8.4" rx="1.1" fill="' + shades[level] + '"/>';
  }).join('');
  const dates = dateLabel.format(new Date(first)) + ' to ' + dateLabel.format(new Date(last));
  return panel(width, 'Contribution Activity', 'GitHub public contribution activity, ' + dates,
    [...months].map(([week, month]) => label(originX + week * step, 53, month, { size: 10, fill: dark.muted })).join('')
    + [[1, 'M'], [3, 'W'], [5, 'F']].map(([day, text]) => label(16, originY + 7 + day * 10.3, text, { size: 10, fill: dark.dim })).join('')
    + cells + label(14, 162, dates, { size: 11, fill: dark.dim }) + label(300, 162, 'Less', { size: 11, fill: dark.muted })
    + shades.map((color, index) => '<rect x="' + (326 + index * 12) + '" y="152" width="10" height="10" rx="1.5" fill="' + color + '"/>').join('')
    + label(389, 162, 'More', { size: 11, fill: dark.muted }));
}

async function updateContribution() {
  try {
    return contributionPanel(await contributions());
  } catch (error) {
    console.warn(error.message);
    try {
      await access(join(output, 'contributions.svg'));
    } catch (accessError) {
      if (accessError.code !== 'ENOENT') throw accessError;
      console.warn('Using the native GitHub contribution graph link.');
      return contributionPanel(null);
    }
    console.warn('Preserving the last available contribution graphic.');
    return null;
  }
}

const [profile, usage, activity] = await Promise.all([
  request(api + '/users/' + user),
  languages(),
  updateContribution(),
]);
const graphics = { 'github-stats.svg': statsPanel(profile), 'languages.svg': languagePanel(usage) };
if (activity) graphics['contributions.svg'] = activity;

await mkdir(output, { recursive: true });
const stage = await mkdtemp(join(output, '.update-'));
try {
  await Promise.all(Object.entries(graphics).map(([name, data]) => writeFile(join(stage, name), data)));
  for (const name of Object.keys(graphics)) await rename(join(stage, name), join(output, name));
} finally {
  await rm(stage, { recursive: true, force: true });
}
console.log('Refreshed ' + Object.keys(graphics).length + ' GitHub dashboard panels for ' + user + '.');
