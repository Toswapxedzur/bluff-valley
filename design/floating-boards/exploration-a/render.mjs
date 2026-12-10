import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const dir = new URL('./', import.meta.url);
const stoneSource = Object.fromEntries(['black', 'ivory'].map(k => [k, readFileSync(new URL(`../../round-stones/assets/08-${k}.svg`, import.meta.url), 'utf8')]));
export const themes = {
  dark: { bg: '#172334', board: '#7D91AC', grid: '#24354C', text: '#E9EEF7', muted: '#A8B7CD', shadow: '#080F19', dot: '#A8B7CD' },
  light: { bg: '#E7EDF6', board: '#BFCBDA', grid: '#59697E', text: '#222C3C', muted: '#5A677A', shadow: '#24354C', dot: '#59697E' }
};
let serial = 0;
function stone(kind, x, y, diameter) {
  const prefix = `a${++serial}-`;
  const source = stoneSource[kind].replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')
    .replace(/id="([^"]+)"/g, (_, id) => `id="${prefix}${id}"`).replace(/url\(#([^\)]+)\)/g, (_, id) => `url(#${prefix}${id})`);
  return `<svg x="${x - diameter / 2}" y="${y - diameter / 2}" width="${diameter}" height="${diameter}" viewBox="0 0 96 96">${source}</svg>`;
}

export function board({ theme = 'dark', x = 0, y = 0, size = 480, columns = 9, rows = columns, occupied = true } = {}) {
  if (!Number.isInteger(columns) || !Number.isInteger(rows) || columns < 2 || rows < 2) throw Error('Integer grid dimensions >= 2 required');
  const t = themes[theme], uid = `board${++serial}`, inset = size * .09;
  const dx = (size - inset * 2) / (columns - 1), dy = (size - inset * 2) / (rows - 1);
  const lineWidth = Math.max(1.35, Math.min(2.8, Math.min(dx, dy) * .052));
  const diameter = Math.min(dx, dy) * 1.10; // painted stone is .792 of its source box
  let content = `<defs><filter id="${uid}-lift" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="${size * .032}" stdDeviation="${size * .03}" flood-color="${t.shadow}" flood-opacity="${theme === 'dark' ? '.38' : '.18'}"/></filter><filter id="${uid}-stone" x="-45%" y="-45%" width="190%" height="200%"><feDropShadow dx="0" dy="${Math.min(dx, dy) * .055}" stdDeviation="${Math.min(dx, dy) * .05}" flood-color="#172334" flood-opacity=".45"/></filter></defs>`;
  content += `<rect data-surface="board" x="${x}" y="${y}" width="${size}" height="${size}" rx="${size * .042}" fill="${t.board}" filter="url(#${uid}-lift)"/>`;
  content += `<g data-grid="${columns}x${rows}" fill="none" stroke="${t.grid}" stroke-width="${lineWidth}" stroke-linecap="round">`;
  for (let c = 0; c < columns; c++) content += `<line data-axis="v" x1="${x + inset + c * dx}" y1="${y + inset}" x2="${x + inset + c * dx}" y2="${y + size - inset}"/>`;
  for (let r = 0; r < rows; r++) content += `<line data-axis="h" x1="${x + inset}" y1="${y + inset + r * dy}" x2="${x + size - inset}" y2="${y + inset + r * dy}"/>`;
  content += '</g>';
  if (occupied) {
    const coords = [[.25,.25,'black'],[.375,.25,'ivory'],[.5,.375,'black'],[.375,.5,'ivory'],[.625,.5,'black'],[.625,.625,'ivory'],[.5,.75,'black']];
    content += `<g filter="url(#${uid}-stone)">`;
    for (const [cx, cy, kind] of coords) content += stone(kind, x + inset + Math.round(cx * (columns - 1)) * dx, y + inset + Math.round(cy * (rows - 1)) * dy, diameter);
    content += '</g>';
  }
  return content;
}

export function scene(theme, { size = 480, n = 9, label = true } = {}) {
  const t = themes[theme], uid = `dots${++serial}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><defs><pattern id="${uid}" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="${t.dot}" opacity=".05"/></pattern></defs><rect width="600" height="600" fill="${t.bg}"/><rect width="600" height="600" fill="url(#${uid})"/>${label ? `<text x="40" y="40" fill="${t.text}" font-family="Arial,sans-serif" font-size="20" font-weight="600">A · Slate panel</text>` : ''}${board({ theme, x: (600-size)/2, y: (600-size)/2+12, size, columns: n })}</svg>`;
}

async function render() {
  for (const theme of Object.keys(themes)) {
    const svg = scene(theme);
    writeFileSync(new URL(`${theme}.svg`, dir), svg);
    await sharp(Buffer.from(svg)).png().toFile(new URL(`${theme}.png`, dir).pathname);
  }
  const pair = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600">${Object.keys(themes).map((theme, i) => `<svg x="${i * 600}" y="0" width="600" height="600">${scene(theme).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</svg>`).join('')}</svg>`;
  writeFileSync(new URL('pair.svg', dir), pair);
  await sharp(Buffer.from(pair)).png().toFile(new URL('pair.png', dir).pathname);
}
if (process.argv[1] === new URL(import.meta.url).pathname) await render();
