import {writeFileSync} from 'node:fs';import sharp from 'sharp';import{CANDIDATES}from'./icons.mjs';
const dir=new URL('./',import.meta.url);
let s='<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="620">';
for(const [r,t]of ['dark','light'].entries()){
 const y=r*310,bg=t==='dark'?'#172334':'#E7EDF6',ink=t==='dark'?'#E9EEF7':'#222C3C';
 s+=`<rect y="${y}" width="1000" height="310" fill="${bg}"/>`;
 for(const [i,c]of CANDIDATES.entries()){
  const x=i*330;
  s+=`<svg x="${x+107}" y="${y+24}" width="116" height="116" viewBox="0 0 96 96">${c.body(t)}</svg><text x="${x+165}" y="${y+178}" text-anchor="middle" font-family="Arial" font-size="24" font-weight="600" fill="${ink}">${c.label}</text>`;
  for(const [j,size]of [48,32].entries())s+=`<svg x="${x+115+j*68}" y="${y+222}" width="${size}" height="${size}" viewBox="0 0 96 96">${c.body(t)}</svg>`;
 }
}
s+='</svg>';writeFileSync(new URL('preview.svg',dir),s);await sharp(Buffer.from(s)).png().toFile(new URL('preview.png',dir).pathname);
