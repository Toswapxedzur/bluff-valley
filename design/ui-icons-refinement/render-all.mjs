// One numbered review table, using revised geometry where available.
import sharp from 'sharp';
import {writeFileSync} from 'node:fs';
import {ICONS,L5,D5} from './reference-icons.mjs';
import {REVISED,EXTRA_ICONS} from './icons.mjs';
import {NEW_ICONS} from './table-additions.mjs';
import {REMAINING_ICONS} from './remaining.mjs';
import {CORE_ACTION_ICONS} from './core-actions.mjs';
import {UTILITY_ICONS} from './utilities.mjs';
const revised=new Map(REVISED.map(icon=>[icon.key,icon]));
const all=[...ICONS.map(([key,label,,body],i)=>({number:i+1,key,label,body:revised.get(key)?.body??body})),...NEW_ICONS.map(([key,label,body],i)=>({number:28+i,key,label,body})),...EXTRA_ICONS,...REMAINING_ICONS,...[...CORE_ACTION_ICONS,...UTILITY_ICONS].map((r,i)=>({...r,number:49+i}))];
if(all.length!==79||all.some((icon,i)=>icon.number!==i+1))throw Error('Incomplete icon table');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const fill=s=>s.replace(/var\(--ic-a([0-4])\)/g,(_,i)=>L5[i]).replace(/var\(--ic-b([0-4])\)/g,(_,i)=>D5[i]);
const cols=8,cellW=160,cellH=152,gap=8,pad=16;
const width=pad*2+cols*cellW+(cols-1)*gap,height=pad*2+Math.ceil(all.length/cols)*cellH+(Math.ceil(all.length/cols)-1)*gap;
let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#0b1222"/>`;
for(const [i,icon]of all.entries()){
 const x=pad+(i%cols)*(cellW+gap),y=pad+Math.floor(i/cols)*(cellH+gap);
 const lines=icon.label.includes(' / ')?icon.label.split(' / '):[icon.label];
 svg+=`<rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="12" fill="#192640"/><text x="${x+12}" y="${y+24}" fill="#e2e8f2" font-family="Arial,sans-serif" font-size="16" font-weight="700">${icon.number}</text><svg x="${x+44}" y="${y+31}" width="72" height="72" viewBox="0 0 96 96">${fill(icon.body())}</svg>`;
 lines.forEach((line,j)=>svg+=`<text x="${x+cellW/2}" y="${y+124+j*15}" text-anchor="middle" fill="#b9c2d3" font-family="Arial,sans-serif" font-size="12" font-weight="600">${esc(line)}</text>`);
}
svg+='</svg>';
writeFileSync(new URL('./preview-all.svg',import.meta.url),svg);
await sharp(Buffer.from(svg)).png().toFile(new URL('./preview-all.png',import.meta.url).pathname);
console.log(`All ${all.length} icons, ${width} × ${height}`);
