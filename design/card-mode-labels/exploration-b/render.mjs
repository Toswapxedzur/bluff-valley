import fs from 'node:fs/promises';
import sharp from 'sharp';
import { CANDIDATES, revision } from './candidates.js';
const root = new URL('.', import.meta.url);
const wrap=(body,size=96)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 96 96">${body}</svg>`;
const version=Number(process.argv[2]||3);
const candidates=version===3?CANDIDATES:revision(version);
const assets=[];
for(const theme of ['dark','light']) for(const c of candidates){
  const name=`${c.key}-${theme}`;
  if(version===3) await fs.writeFile(new URL(`${name}.svg`,root),wrap(c.body(theme)));
  for(const size of [96,48,32]) assets.push({theme,c,size,input:await sharp(Buffer.from(wrap(c.body(theme),size))).png().toBuffer()});
}
const width=720, height=440;
let labels=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="720" height="220" fill="#101a30"/><rect y="220" width="720" height="220" fill="#edf0f5"/>`;
const composite=[];
const vectorIcons=[];
for(const asset of assets){
 const col=candidates.findIndex(c=>c.key===asset.c.key), row=asset.theme==='dark'?0:1;
 const x=col*240, y=row*220;
 const pos=asset.size===96?[x+20,y+34]:asset.size===48?[x+138,y+43]:[x+196,y+51];
 composite.push({input:asset.input,left:pos[0],top:pos[1]});
 vectorIcons.push(`<svg x="${pos[0]}" y="${pos[1]}" width="${asset.size}" height="${asset.size}" viewBox="0 0 96 96">${asset.c.body(asset.theme)}</svg>`);
}
for(let row=0;row<2;row++)for(let i=0;i<3;i++){
 const fill=row===0?'#aab6cc':'#526076';
 labels+=`<text x="${i*240+20}" y="${row*220+161}" font-family="Arial,sans-serif" font-size="18" font-weight="600" fill="${fill}">${candidates[i].label}</text><text x="${i*240+20}" y="${row*220+187}" font-family="Arial,sans-serif" font-size="12" fill="${fill}">96 px</text><text x="${i*240+138}" y="${row*220+118}" font-family="Arial,sans-serif" font-size="12" fill="${fill}">48 px</text><text x="${i*240+196}" y="${row*220+118}" font-family="Arial,sans-serif" font-size="12" fill="${fill}">32 px</text>`;
}
labels+='</svg>';
const name=version===3?'sheet':`iteration-${version}`;
await fs.writeFile(new URL(`${name}.svg`,root),labels.replace('</svg>',vectorIcons.join('')+'</svg>'));
await sharp(Buffer.from(labels)).composite(composite).png().toFile(new URL(`${name}.png`,root).pathname);
console.log(`${name}.png`);
