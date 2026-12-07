import sharp from 'sharp';
import {writeFileSync} from 'node:fs';
import {REMAINING_ICONS} from './remaining.mjs';
import {L5,D5} from './reference-icons.mjs';
const version=process.argv[2]||'v1';
const out=new URL('../../.agent-sessions/design-1/icon-completion/',import.meta.url);
const fill=(s,dark)=>s.replace(/var\(--ic-a([0-4])\)/g,(_,i)=>(dark?L5:D5)[i]);
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="530"><rect width="100%" height="100%" fill="#0b1222"/>';
for(const [theme,dark]of [true,false].entries()){
 const y=theme*265;svg+=`<rect y="${y}" width="1200" height="265" fill="${dark?'#192640':'#e7edf6'}"/>`;
 REMAINING_ICONS.forEach((r,i)=>{const x=i*150;svg+=`<text x="${x+12}" y="${y+26}" fill="${dark?'#d8deea':'#3d485c'}" font-size="14" font-family="Arial" font-weight="700">${r.number}</text><svg x="${x+35}" y="${y+45}" width="80" height="80" viewBox="0 0 96 96">${fill(r.body(),dark)}</svg><text x="${x+75}" y="${y+154}" text-anchor="middle" fill="${dark?'#b9c2d3':'#48566a'}" font-size="12" font-family="Arial" font-weight="600">${r.label}</text>`;[18,22].forEach((s,j)=>svg+=`<svg x="${x+40+j*42}" y="${y+191}" width="${s}" height="${s}" viewBox="0 0 96 96">${fill(r.body(),dark)}</svg>`);});
}
svg+='</svg>';writeFileSync(new URL(`remaining-${version}.svg`,out),svg);await sharp(Buffer.from(svg)).png().toFile(new URL(`remaining-${version}.png`,out).pathname);
