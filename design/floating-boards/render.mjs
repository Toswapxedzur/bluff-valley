import { writeFileSync, readFileSync } from 'node:fs';
import sharp from 'sharp';
import { board, themes } from './exploration-a/render.mjs';
const dir = new URL('./', import.meta.url);

// Static design study only; no application/game integration.
let sizes = '<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1100" viewBox="0 0 1500 1100">';
for (const [row, theme] of ['dark', 'light'].entries()) {
  const t = themes[theme], y = row * 550;
  sizes += `<rect y="${y}" width="1500" height="550" fill="${t.bg}"/>`;
  for (const [i, n] of [9, 13, 19].entries()) {
    sizes += `<text x="${i * 500 + 40}" y="${y + 42}" fill="${t.text}" font-family="Arial,sans-serif" font-size="21" font-weight="600">${n} × ${n}</text>`;
    sizes += board({theme, x: i * 500 + 40, y: y + 76, size: 420, columns: n});
  }
}
sizes += '</svg>';
writeFileSync(new URL('grid-sizes.svg', dir), sizes);
await sharp(Buffer.from(sizes)).png().toFile(new URL('grid-sizes.png', dir).pathname);

const strip = svg => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
export async function comparison() {
  let svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 1800 1200">';
  for (const [i, name] of ['a','b','c'].entries()) {
    for (const [row, theme] of ['dark','light'].entries()) {
      const source = readFileSync(new URL(`exploration-${name}/${theme}.svg`, dir), 'utf8');
      const root = /<svg[^>]*viewBox="([^"]+)"/.exec(source)?.[1] || '0 0 600 600';
      const prefix = `${name}${theme}-`;
      const body = strip(source).replace(/id="([^"]+)"/g, (_,id) => `id="${prefix}${id}"`).replace(/url\(#([^\)]+)\)/g, (_,id) => `url(#${prefix}${id})`);
      svg += `<svg x="${i*600}" y="${row*600}" width="600" height="600" viewBox="${root}">${body}</svg>`;
    }
  }
  svg += '</svg>';
  writeFileSync(new URL('comparison.svg', dir), svg);
  await sharp(Buffer.from(svg)).png().toFile(new URL('comparison.png', dir).pathname);
}
if (process.argv.includes('--comparison')) await comparison();
