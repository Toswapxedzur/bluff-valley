import sharp from 'sharp';import {writeFileSync,mkdirSync}from'node:fs';
import{CORE_ACTION_ICONS}from'./core-actions.mjs';import{L5,D5}from'./reference-icons.mjs';
const version=process.argv[2]||'v1',out=new URL('../../.agent-sessions/design-1/rest-pass/core-art/',import.meta.url);mkdirSync(out,{recursive:true});
let s='<svg xmlns="http://www.w3.org/2000/svg" width="900" height="480">';
for(let row=0;row<2;row++){const y=row*240,dark=row===0;s+=`<rect y="${y}" width="900" height="240" fill="${dark?'#192640':'#e7edf6'}"/>`;CORE_ACTION_ICONS.forEach((i,n)=>{const x=n*180,body=()=>i.body().replace(/var\(--ic-a([0-4])\)/g,(_,j)=>(dark?L5:D5)[j]);s+=`<text x="${x+12}" y="${y+24}" fill="${dark?'#c6cfdd':'#48566a'}" font-size="13" font-family="Arial" font-weight="600">${49+n} ${i.label}</text><svg x="${x+50}" y="${y+44}" width="80" height="80" viewBox="0 0 96 96">${body()}</svg>`;[18,22].forEach((z,j)=>s+=`<svg x="${x+50+j*45}" y="${y+171}" width="${z}" height="${z}" viewBox="0 0 96 96">${body()}</svg>`);});}
s+='</svg>';writeFileSync(new URL(`core-${version}.svg`,out),s);await sharp(Buffer.from(s)).png().toFile(new URL(`core-${version}.png`,out).pathname);
