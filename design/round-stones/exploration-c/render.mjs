import sharp from 'sharp';
import {mkdir,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
const dir=path.resolve(process.argv[2]||'.');
const {STONES}=await import(pathToFileURL(path.join(dir,'stones.mjs')));
const black={hi:'#6E685B',mid:'#3E3A31',lo:'#1C1A15'};
const ivory={hi:'#FBF8EF',mid:'#F1E9D3',lo:'#E1D3AD'};
const wrap=(body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">${body}</svg>`;
await mkdir(dir,{recursive:true});
const items=[];
const put=(s,p,x,y,size)=>`<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 96 96">${s.body(p)}</svg>`;
for(let i=0;i<STONES.length;i++){
 const s=STONES[i],x=24+i*308;
 for(const [name,p] of [['black',black],['ivory',ivory]])await writeFile(path.join(dir,`${s.number}-${s.key}-${name}.svg`),wrap(s.body(p)));
 items.push(`<text x="${x+12}" y="41" class="title">${s.number} · ${s.label}</text>`);
 for(const [y,fill] of [[60,'#19272E'],[277,'#EEE9DF']]){
  items.push(`<rect x="${x}" y="${y}" width="284" height="198" rx="16" fill="${fill}"/>`);
  items.push(put(s,black,x+34,y+17,96),put(s,ivory,x+154,y+17,96));
  items.push(put(s,black,x+29,y+131,48),put(s,ivory,x+87,y+131,48));
  items.push(put(s,black,x+179,y+140,24),put(s,ivory,x+217,y+140,24));
 }
}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="948" height="500" viewBox="0 0 948 500"><style>.title{font:600 18px sans-serif;fill:#42433F}</style><rect width="948" height="500" fill="#D8D4CB"/>${items.join('')}</svg>`;
await writeFile(path.join(dir,'preview.svg'),svg);
await sharp(Buffer.from(svg)).png().toFile(path.join(dir,'preview.png'));
console.log(path.join(dir,'preview.png'));
