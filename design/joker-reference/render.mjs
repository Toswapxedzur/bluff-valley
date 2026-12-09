// Reference presentation only: original source artwork is not redrawn or integrated.
import sharp from 'sharp';
import {writeFileSync} from 'node:fs';
const dir=new URL('./',import.meta.url),composites=[];
for(let i=1;i<=3;i++){
 const name=`j0${i}`;
 const card=await sharp(new URL(`${name}.svg`,dir).pathname,{density:192}).resize({width:300}).png().toBuffer();
 writeFileSync(new URL(`${name}.png`,dir),card);
 composites.push({input:card,left:30+(i-1)*330,top:52});
}
const labels=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1020" height="496"><g fill="#d6dfea" font-family="Arial,sans-serif" font-size="22" font-weight="600" text-anchor="middle"><text x="180" y="32">1</text><text x="510" y="32">2</text><text x="840" y="32">3</text></g></svg>');
await sharp({create:{width:1020,height:496,channels:4,background:'#192636'}}).composite([...composites,{input:labels,top:0,left:0}]).png().toFile(new URL('three-jokers.png',dir).pathname);
console.log('Rendered original three joker references.');
