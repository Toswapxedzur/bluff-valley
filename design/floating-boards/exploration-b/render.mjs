// Artwork only. Reuses approved stone 8 paths without modifying geometry or colors.
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const root = new URL('./', import.meta.url);
const approved = Object.fromEntries(['black', 'ivory'].map(k => [k,
  readFileSync(new URL(`../../round-stones/assets/08-${k}.svg`, import.meta.url), 'utf8')
    .replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')]));
const themes = {
  dark: { bg: '#172334', text: '#E9EEF7' },
  light: { bg: '#E7EDF6', text: '#222C3C' }
};
const iterations = {
  1: { dark: '#6E839E', light: '#91A0B1', gridWidth: 1.7, stoneScale: 1, blur: 12, dy: 13, opacity: .26 },
  2: { dark: '#7488A4', light: '#78869A', gridWidth: 2.1, stoneScale: 1, blur: 12, dy: 13, opacity: .26 },
  3: { dark: '#7488A4', light: '#78869A', gridWidth: 2.1, stoneScale: 1.10, blur: 17, dy: 11, opacity: .22 }
};
let serial = 0;
const ns = (s, prefix) => s.replace(/id="([^"]+)"/g, (_, id) => `id="${prefix}${id}"`)
  .replace(/url\(#([^\)]+)\)/g, (_, id) => `url(#${prefix}${id})`);

function board(theme, n, version, populated = true, comparison = false) {
  const s = iterations[version], prefix = `b${serial++}-`, step = 432 / (n - 1);
  const lineWidth = n === 19 ? Math.max(1.8, s.gridWidth - .2) : s.gridWidth;
  let art = version === 3
    ? `<defs><filter id="${prefix}shadow" x="-35%" y="-35%" width="170%" height="180%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="${s.blur}"/><feOffset dy="${s.dy}" result="offset"/><feFlood flood-color="${theme === 'dark' ? '#000000' : '#0F172A'}" flood-opacity="${theme === 'dark' ? .28 : .14}"/><feComposite in2="offset" operator="in"/></filter></defs>`
    : `<defs><filter id="${prefix}shadow" x="-35%" y="-35%" width="170%" height="180%"><feDropShadow dx="0" dy="${s.dy}" stdDeviation="${s.blur}" flood-color="#172334" flood-opacity="${theme === 'dark' ? s.opacity + .12 : s.opacity}"/></filter></defs>`;
  art += `<rect x="48" y="48" width="544" height="544" rx="27" fill="${s[theme]}" filter="url(#${prefix}shadow)"/>`;
  if(version === 3) art += `<rect x="48" y="48" width="544" height="544" rx="27" fill="${s[theme]}"/>`;
  art += `<g stroke="#24354C" stroke-width="${lineWidth}" stroke-linecap="round">`;
  for (let i = 0; i < n; i++) {
    const p = 104 + i * step;
    art += `<path data-axis="vertical" d="M${p} 104V536"/><path data-axis="horizontal" d="M104 ${p}H536"/>`;
  }
  art += '</g>';
  // A compact local position, not a move sequence or a claim of any game rules.
  const spots = comparison ? [[2,2,'black'],[3,2,'ivory'],[4,3,'black'],[3,4,'ivory'],[5,4,'black'],[5,5,'ivory'],[4,6,'black']] : n === 9 ? [[2,2,'black'],[3,2,'ivory'],[3,3,'black'],[4,3,'ivory'],[5,4,'black'],[4,5,'ivory'],[6,6,'black'],[6,5,'ivory']]
    : [[Math.floor(n/2)-1,Math.floor(n/2),'black'],[Math.floor(n/2),Math.floor(n/2),'ivory'],[Math.floor(n/2),Math.floor(n/2)-1,'black'],[Math.floor(n/2)+1,Math.floor(n/2)-1,'ivory'],[n-4,3,'black'],[n-4,4,'ivory']];
  if (populated) for (let i = 0; i < spots.length; i++) {
    const [c, r, k] = spots[i], size = step * s.stoneScale;
    art += `<svg data-stone="${k}" x="${104+c*step-size/2}" y="${104+r*step-size/2}" width="${size}" height="${size}" viewBox="0 0 96 96">${ns(approved[k], `${prefix}s${i}-`)}</svg>`;
  }
  return art;
}
const svg = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
async function save(name, content) {
  writeFileSync(new URL(`${name}.svg`,root), content);
  await sharp(Buffer.from(content)).png().toFile(new URL(`${name}.png`,root).pathname);
}
function pair(version, n = 9) {
  let art = '';
  for (const [i,theme] of ['dark','light'].entries()) {
    const x = i*720, t = themes[theme];
    art += `<rect x="${x}" width="720" height="780" fill="${t.bg}"/><text x="${x+72}" y="52" fill="${t.text}" font-family="Arial,sans-serif" font-weight="600" font-size="22">${theme === 'dark' ? 'Dark' : 'Light'}</text><svg x="${x+40}" y="78" width="640" height="640" viewBox="0 0 640 640">${board(theme,n,version)}</svg>`;
  }
  return svg(1440,780,art);
}
for (const v of [1,2,3]) await save(`iteration-${v}`, pair(v));
await save('paired-9x9', pair(3));
let adaptation = '';
for (const [i,theme] of ['dark','light'].entries()) {
  const t = themes[theme], y = i*540;
  adaptation += `<rect y="${y}" width="1120" height="540" fill="${t.bg}"/>`;
  for (const [j,n] of [13,19].entries()) {
    adaptation += `<text x="${j*560+56}" y="${y+40}" font-family="Arial,sans-serif" font-size="20" font-weight="600" fill="${t.text}">${n} × ${n}</text><svg x="${j*560+40}" y="${y+48}" width="480" height="480" viewBox="0 0 640 640">${board(theme,n,3)}</svg>`;
  }
}
await save('adaptation-13-19', svg(1120,1080,adaptation));
for (const theme of ['dark','light']) for (const n of [9,13,19]) {
  await save(`${theme}-${n}x${n}`, svg(640,640,`<rect width="640" height="640" fill="${themes[theme].bg}"/>${board(theme,n,3)}`));
}
// Shared comparison geometry: face exactly 480 square at (60,72).
for (const theme of ['dark','light']) {
  const scale = 480 / 544;
  await save(theme, svg(600,600,`<rect width="600" height="600" fill="${themes[theme].bg}"/><text x="40" y="40" fill="${themes[theme].text}" font-family="Arial,sans-serif" font-size="20" font-weight="600">B · Slate field</text><g transform="translate(${60-48*scale} ${72-48*scale}) scale(${scale})">${board(theme,9,3,true,true)}</g>`));
}
console.log('Rendered three iterations, final pair, 13/19 adaptation and six standalone boards.');
