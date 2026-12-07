import sharp from 'sharp';
import {writeFileSync,mkdirSync} from 'node:fs';
import {L5,D5} from './reference-icons.mjs';
import {REVISED,EXTRA_ICONS} from './icons.mjs';
import {NEW_ICONS} from './table-additions.mjs';
const out=new URL('../../.agent-sessions/design-1/icon-reference/refinement/',import.meta.url);mkdirSync(out,{recursive:true});
const revision=process.argv[2]||'v1';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const fill=(s,dark=true)=>s.replace(/var\(--ic-a([0-4])\)/g,(_,i)=>(dark?L5:D5)[i]).replace(/var\(--ic-b([0-4])\)/g,(_,i)=>(dark?D5:L5)[i]);
const icon=(body,x,y,size,dark=true)=>`<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 96 96">${fill(body(),dark)}</svg>`;
const text=(s,x,y,size=14,color='#b9c2d3')=>`<text x="${x}" y="${y}" fill="${color}" font-family="Arial,sans-serif" font-size="${size}" font-weight="600">${esc(s)}</text>`;
async function save(name,body,w,h){const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#0b1222"/>${body}</svg>`;writeFileSync(new URL(`${name}-${revision}.svg`,out),svg);await sharp(Buffer.from(svg)).png().toFile(new URL(`${name}-${revision}.png`,out).pathname);}
let body=text('Refined originals',24,30,20);REVISED.forEach((r,i)=>{const x=24+(i%4)*300,y=52+Math.floor(i/4)*230;body+=`<rect x="${x}" y="${y}" width="284" height="214" rx="12" fill="#192640"/>`+text(`${r.number}  ${r.label}`,x+14,y+25)+text('Before',x+31,y+49,11)+text('After',x+166,y+49,11)+icon(r.old,x+28,y+61,70)+icon(r.body,x+166,y+61,70)+text('18',x+18,y+172,11)+icon(r.body,x+42,y+155,18)+text('24',x+84,y+172,11)+icon(r.body,x+108,y+151,24)+`<rect x="${x+158}" y="${y+144}" width="110" height="48" rx="10" fill="#ecf0f7"/>`+icon(r.body,x+176,y+156,24,false)+icon(r.body,x+225,y+159,18,false);});await save('refined-originals',body,1232,758);
const additions=[...NEW_ICONS.map(([key,label,body],i)=>({number:28+i,key,label,body})),...EXTRA_ICONS];
body=text('New matching icons',24,30,20);additions.forEach((r,i)=>{const x=24+(i%7)*178,y=52+Math.floor(i/7)*202;body+=`<rect x="${x}" y="${y}" width="162" height="186" rx="12" fill="#192640"/>`+text(`${r.number}  ${r.label}`,x+12,y+25,13)+icon(r.body,x+47,y+42,68)+icon(r.body,x+18,y+137,18)+icon(r.body,x+55,y+134,24)+`<rect x="${x+96}" y="${y+124}" width="52" height="42" rx="9" fill="#ecf0f7"/>`+icon(r.body,x+110,y+133,24,false);});await save('new-icons',body,1278,470);
writeFileSync(new URL('numbering.json',out),JSON.stringify([...REVISED,...additions].map(({number,key,label})=>({number,key,label})),null,2));
console.log(`${revision}: ${REVISED.length} refined, ${additions.length} additions`);
