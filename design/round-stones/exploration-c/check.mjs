import sharp from 'sharp';
import {STONES} from './stones.mjs';
const palettes={black:{hi:'#6E685B',mid:'#3E3A31',lo:'#1C1A15'},ivory:{hi:'#FBF8EF',mid:'#F1E9D3',lo:'#E1D3AD'}};
const wrap=(body,size)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 96 96">${body}</svg>`;
const report=[];
for(const s of STONES)for(const [family,p] of Object.entries(palettes)){
 const body=s.body(p);
 if(/gradient|opacity|stroke|filter|image|text/i.test(body))throw Error(`Forbidden feature in ${s.number}`);
 const colors=[...new Set([...body.matchAll(/fill="(#[A-Fa-f0-9]+)"/g)].map(x=>x[1]))];
 if(colors.length!==3||colors.some(c=>!Object.values(p).includes(c)))throw Error('Palette mismatch');
 for(const size of [96,48,24]){
  const {data}=await sharp(Buffer.from(wrap(body,size))).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const counts=Object.fromEntries(Object.values(p).map(c=>[c,0]));
  let minX=size,minY=size,maxX=-1,maxY=-1;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const i=(y*size+x)*4;if(!data[i+3])continue;
   minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);
   if(data[i+3]===255){const c='#'+[data[i],data[i+1],data[i+2]].map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();if(c in counts)counts[c]++;}
  }
  if(Object.values(counts).some(n=>n<8))throw Error(`Tone too small: ${s.number}/${family}/${size}`);
  if(size===96&&(minX<8||minY<8||maxX>87||maxY>87))throw Error('Outside footprint');
  report.push({number:s.number,family,size,bounds:[minX,minY,maxX,maxY],solidTonePixels:counts});
 }
}
console.log(JSON.stringify(report,null,2));
