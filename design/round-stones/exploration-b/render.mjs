import sharp from 'sharp';
import {pathToFileURL} from 'node:url';
import {writeFile} from 'node:fs/promises';
const base = new URL('./', import.meta.url);
const input = process.argv[2] || 'stones.mjs';
const output = process.argv[3] || 'preview.png';
const {STONES} = await import(new URL(input,base));
const dark = {hi:'#6E685B',mid:'#3E3A31',lo:'#1C1A15'};
const ivory = {hi:'#FBF8EF',mid:'#F1E9D3',lo:'#E1D3AD'};
const W=1080,H=600;
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#E2E6E4"/><rect y="362" width="${W}" height="238" fill="#19232D"/><g fill="#37414B" font-family="Arial,sans-serif" font-weight="600"><text x="30" y="36" font-size="18">ROUND STONES · 5–7</text><text x="30" y="60" font-size="13">96 unit artwork · matching black / ivory pairs · upper-left stepped light</text></g>`;
for(let i=0;i<STONES.length;i++){
 const s=STONES[i], x=40+i*350;
 svg+=`<text x="${x}" y="97" fill="#37414B" font-family="Arial,sans-serif" font-size="17" font-weight="600">${s.number} · ${s.label}</text>`;
 for(const [j,p] of [dark,ivory].entries()){
  const sx=x+j*150;
  svg+=`<g transform="translate(${sx},112) scale(1.45)">${s.body(p)}</g>`;
  svg+=`<g transform="translate(${sx+12},287) scale(.5)">${s.body(p)}</g>`;
  svg+=`<g transform="translate(${sx+82},293) scale(.25)">${s.body(p)}</g>`;
  svg+=`<g transform="translate(${sx+12},407) scale(.5)">${s.body(p)}</g>`;
  svg+=`<g transform="translate(${sx+82},413) scale(.25)">${s.body(p)}</g>`;
 }
 svg+=`<text x="${x+14}" y="352" fill="#5A646C" font-family="Arial,sans-serif" font-size="12">48px</text><text x="${x+83}" y="352" fill="#5A646C" font-family="Arial,sans-serif" font-size="12">24px</text>`;
 svg+=`<text x="${x+14}" y="474" fill="#CCD2D6" font-family="Arial,sans-serif" font-size="12">48px</text><text x="${x+83}" y="474" fill="#CCD2D6" font-family="Arial,sans-serif" font-size="12">24px</text>`;
}
svg+='</svg>';
await writeFile(new URL(output.replace(/\.png$/,'.svg'),base),svg);
await sharp(Buffer.from(svg)).png().toFile(new URL(output,base).pathname);
console.log(new URL(output,base).pathname);
