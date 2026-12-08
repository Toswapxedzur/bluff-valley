import {writeFileSync} from 'node:fs';
import sharp from 'sharp';
import {revisions} from './icons.mjs';
import {UTILITY_ICONS} from '../utilities.mjs';
import {L5,D5} from '../reference-icons.mjs';
const dir=new URL('./',import.meta.url);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const color=(b,dark)=>b.replace(/var\(--ic-a([0-4])\)/g,(_,i)=>(dark?L5:D5)[i]);
const stamp=(item,x,y,size,dark)=>`<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 96 96">${color(item.body(),dark)}</svg>`;
for(let version=1;version<=3;version++){
 const items=revisions(version);
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="600">';
 for(let pane=0;pane<2;pane++){
  const x=pane*540,dark=pane===0,fg=dark?'#D6DFEA':'#354254',muted=dark?'#A9B8CB':'#52647A';
  svg+=`<rect x="${x}" width="540" height="600" fill="${dark?'#192636':'#E9EDF6'}"/><g font-family="Arial,sans-serif" fill="${fg}"><text x="${x+24}" y="38" font-size="20" font-weight="600">${dark?'Dark':'Light'} theme</text><text x="${x+224}" y="78" font-size="14">Before</text><text x="${x+390}" y="78" font-size="14" font-weight="600">Revised</text>`;
  items.forEach((item,i)=>{
   const y=102+i*155,before=UTILITY_ICONS.find(j=>j.key===item.key);
   svg+=`<text x="${x+24}" y="${y+41}" font-size="17" font-weight="600">${item.number} ${esc(item.label)}</text>`;
   svg+=stamp(before,x+218,y,80,dark)+stamp(item,x+384,y,80,dark);
   svg+=stamp(before,x+225,y+103,22,dark)+stamp(before,x+265,y+100,28,dark)+stamp(item,x+391,y+103,22,dark)+stamp(item,x+431,y+100,28,dark);
  });
  svg+=`<text x="${x+24}" y="579" fill="${muted}" font-size="12">22 / 28 px below each enlarged glyph · original numbering</text></g>`;
 }
 svg+='</svg>';
 writeFileSync(new URL(`review-v${version}.svg`,dir),svg);await sharp(Buffer.from(svg)).png().toFile(new URL(`review-v${version}.png`,dir).pathname);
}
for(const item of revisions()){
 for(const dark of [true,false]){
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">${color(item.body(),dark)}</svg>`;
  writeFileSync(new URL(`${item.key}-${dark?'dark':'light'}.svg`,dir),svg);
 }
}
console.log('Rendered three design iterations and six standalone artwork assets.');
