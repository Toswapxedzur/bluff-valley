import sharp from 'sharp';
import {writeFile} from 'node:fs/promises';
import {TABLE_ADDITION_DRAFTS,TABLE_ADDITION_ALTERNATIVES} from '../table-additions.mjs';
const directory = new URL('.',import.meta.url);
const xml = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const colors={dark:['#192642','#FBF8EF','#E1D3AD'],light:['#F6F7FA','#6E685B','#1C1A15']};
const body=(fn,palette)=>fn().replaceAll('var(--ic-a0)',palette[1]).replaceAll('var(--ic-a4)',palette[2]);
async function render(name,icons) {
  const w=960,h=410;
  let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#0B1221"/>`;
  for(const [row,[theme,palette]] of Object.entries(colors).entries()) {
    const y=row*205;
    svg+=`<rect y="${y}" width="${w}" height="205" fill="${palette[0]}"/>`;
    icons.forEach(([key,label,fn],i)=>{
      const x=i*160+32;
      svg+=`<svg x="${x}" y="${y+12}" width="96" height="96" viewBox="0 0 96 96">${body(fn,palette)}</svg>`;
      svg+=`<text x="${x+48}" y="${y+130}" fill="${row?'#565E6B':'#B8C4D9'}" font-size="14" font-family="sans-serif" font-weight="600" text-anchor="middle">${xml(label)}</text>`;
      [18,24].forEach((s,j)=>svg+=`<svg x="${x+24+j*42}" y="${y+153}" width="${s}" height="${s}" viewBox="0 0 96 96">${body(fn,palette)}</svg>`);
    });
  }
  svg+='</svg>';
  await writeFile(new URL(name+'.svg',directory),svg);
  await sharp(Buffer.from(svg)).png().toFile(new URL(name+'.png',directory).pathname);
}
for(let i=0;i<3;i++) await render(`iteration-${i+1}`,TABLE_ADDITION_DRAFTS[i]);
await render('alternatives',TABLE_ADDITION_ALTERNATIVES);
