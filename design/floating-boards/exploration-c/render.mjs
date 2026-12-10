import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

// Artwork only. Cell count and pixel dimensions are independent.
const dir = new URL('./', import.meta.url);
const approved = Object.fromEntries(['black', 'ivory'].map(k => [k,
  readFileSync(new URL(`../../round-stones/assets/08-${k}.svg`, import.meta.url), 'utf8')
    .replace(/^.*?<svg[^>]*>/s, '').replace(/<\/svg>\s*$/, '')]));
const themes = {
  dark: { bg: '#172334', face: '#67788F', underside: '#324A66', grid: '#24354C', shadow: '#101925' },
  light: { bg: '#E7EDF6', face: '#59697E', underside: '#324A66', grid: '#BFCBDA', shadow: '#172334' }
};
let serial = 0;
const ns = svg => { const id = `c${++serial}-`; return svg.replace(/id="([^"]+)"/g, (_, v) => `id="${id}${v}"`).replace(/url\(#([^)]*)\)/g, (_, v) => `url(#${id}${v})`); };
export function board({ theme = 'dark', n = 9, size = 640, stage = 3, pieces = true, comparison = false } = {}) {
  if (!Number.isInteger(n) || n < 2) throw new Error('n must be an integer >= 2');
  const t = themes[theme], face = theme === 'dark' ? (stage === 1 ? '#7D91AC' : stage === 2 ? '#74869E' : t.face) : t.face;
  const a = 44, width = 552, inset = 32, lo = a + inset, hi = a + width - inset;
  const step = (hi - lo) / (n - 1), stroke = stage < 3 ? 3.2 : Math.max(1.7, Math.min(3.2, step * .055));
  const radius = 17, id = `shadow${++serial}`, depth = stage === 1 ? 12 : 7;
  let s = `<defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="175%"><feDropShadow dx="0" dy="15" stdDeviation="14" flood-color="${t.shadow}" flood-opacity="${theme === 'dark' ? '.35' : '.20'}"/></filter></defs>`;
  s += `<rect x="${a}" y="${a + depth}" width="${width}" height="${width}" rx="${radius}" fill="${t.underside}" filter="url(#${id})"/>`;
  s += `<rect x="${a}" y="${a}" width="${width}" height="${width}" rx="${radius}" fill="${face}"/>`;
  s += `<g fill="none" stroke="${t.grid}" stroke-width="${stroke}" stroke-linecap="round">`;
  for (let i = 0; i < n; i++) { const p = lo + i * step; s += `<path data-grid="h" d="M${lo} ${p}H${hi}"/><path data-grid="v" d="M${p} ${lo}V${hi}"/>`; }
  s += '</g>';
  if (pieces) {
    const placements = comparison ? [[2/8,2/8,'black'],[3/8,2/8,'ivory'],[4/8,3/8,'black'],[3/8,4/8,'ivory'],[5/8,4/8,'black'],[5/8,5/8,'ivory'],[4/8,6/8,'black']] : [[.25,.25,'black'],[.5,.5,'ivory'],[.75,.625,'black'],[.375,.75,'ivory'],[.625,.25,'ivory']];
    const stoneBox = step * 1.08;
    const occupied = new Set();
    for (const [xf,yf,k] of placements) {
      const ix = Math.round(xf * (n-1)), iy = Math.round(yf * (n-1)), key = `${ix},${iy}`;
      if (occupied.has(key)) continue;
      occupied.add(key);
      const x = lo + ix * step, y = lo + iy * step;
      let body = approved[k];
      // Rejected stage2 is retained; final preserves the exact approved warm pair.
      if (theme === 'dark' && k === 'ivory' && stage === 2) body = body.replaceAll('#E1D3AD','#E9EEF7').replaceAll('#F1E9D3','#F0F4FA').replaceAll('#FBF8EF','#F8FAFF');
      s += `<svg x="${x-stoneBox/2}" y="${y-stoneBox/2}" width="${stoneBox}" height="${stoneBox}" viewBox="0 0 96 96">${ns(body)}</svg>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 640 640">${s}</svg>`;
}
const embed = (body,x,y,size) => body.replace('<svg ', `<svg x="${x}" y="${y}" `).replace(/width="640" height="640"/, `width="${size}" height="${size}"`);
async function save(name,svg) { writeFileSync(new URL(`${name}.svg`,dir),svg); await sharp(Buffer.from(svg)).png().toFile(new URL(`${name}.png`,dir).pathname); }
function pair(stage) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="720" viewBox="0 0 1400 720"><rect width="700" height="720" fill="${themes.dark.bg}"/><rect x="700" width="700" height="720" fill="${themes.light.bg}"/>${embed(board({theme:'dark',stage}),30,40,640)}${embed(board({theme:'light',stage}),730,40,640)}</svg>`;
}
await save('iteration-01',pair(1));
await save('iteration-02',pair(2));
await save('paired-preview',pair(3));
for (const theme of ['dark','light']) {
  await save(`${theme}-9`,board({theme}));
  await save(`${theme}-9-context`,`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640"><rect width="640" height="640" fill="${themes[theme].bg}"/>${board({theme})}</svg>`);
  const inner = board({theme,comparison:true}).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
  await save(theme,`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><rect width="600" height="600" fill="${themes[theme].bg}"/><text x="40" y="40" fill="${theme === 'dark' ? '#E9EEF7' : '#222C3C'}" font-family="Arial,sans-serif" font-size="20" font-weight="600">C · Suspended slate</text><g transform="translate(21.7391304348 33.7391304348) scale(.869565217391)">${inner}</g></svg>`);
}
let scale = '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">';
for (let r=0;r<2;r++) for (let c=0;c<3;c++) {
  const theme=['dark','light'][r], n=[5,13,19][c];
  scale += `<rect x="${c*400}" y="${r*400}" width="400" height="400" fill="${themes[theme].bg}"/>${embed(board({theme,n}),c*400,r*400,400)}`;
}
await save('scaling-preview',scale+'</svg>');
// Practical-size 9x9 and 19x19 specimens, rendered from the actual SVG.
await sharp(Buffer.from(pair(3))).resize(700,360).png().toFile(new URL('paired-preview-700.png',dir).pathname);
const checks=[];
for (const theme of ['dark','light']) for (const n of [2,5,9,13,19,27]) {
  const svg=board({theme,n});
  if ((svg.match(/data-grid="h"/g)||[]).length!==n || (svg.match(/data-grid="v"/g)||[]).length!==n) throw new Error('Grid count mismatch');
  checks.push({theme,n,horizontalLines:n,verticalLines:n,intersections:n*n});
}
writeFileSync(new URL('checks.json',dir),JSON.stringify(checks,null,2)+'\n');
console.log('Rendered C: 3 iterations, paired themes, 5/13/19 scale study, arbitrary-N line-count checks.');
