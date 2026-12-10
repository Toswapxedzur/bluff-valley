import sharp from 'sharp';
import {writeFile} from 'node:fs/promises';
import {STONES} from './stones.mjs';
const families={black:{hi:'#6E685B',mid:'#3E3A31',lo:'#1C1A15'},ivory:{hi:'#FBF8EF',mid:'#F1E9D3',lo:'#E1D3AD'}};
const results=[];
const folder=new URL('./',import.meta.url);
for(const s of STONES)for(const [family,p]of Object.entries(families)){
 const inner=s.body(p);
 const fills=[...new Set([...inner.matchAll(/fill="([^"]+)"/g)].map(m=>m[1]))].sort();
 if(JSON.stringify(fills)!==JSON.stringify(Object.values(p).sort()))throw Error(`Palette mismatch ${s.number} ${family}`);
 if(/gradient|opacity|stroke=|filter=/.test(inner))throw Error('Forbidden paint');
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">${inner}</svg>`;
 await writeFile(new URL(`stone-${s.number}-${family}.svg`,folder),svg);
 const scales=[];
 for(const size of[96,48,24]){
  const {data,info}=await sharp(Buffer.from(svg)).resize(size,size).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const counts=Object.fromEntries(Object.entries(p).map(([k])=>[k,0]));
  const rgb=Object.fromEntries(Object.entries(p).map(([k,v])=>[k,[1,3,5].map(i=>parseInt(v.slice(i,i+2),16))]));
  let minX=size,minY=size,maxX=-1,maxY=-1;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const o=(y*size+x)*info.channels;
   if(data[o+3]){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}
   for(const[k,v]of Object.entries(rgb))if(data[o]===v[0]&&data[o+1]===v[1]&&data[o+2]===v[2]&&data[o+3]===255)counts[k]++;
  }
  if(Object.values(counts).some(n=>n<3))throw Error(`Tone absent ${s.number} ${family} ${size}`);
  if(size===96&&(minX<8||minY<8||maxX>87||maxY>87))throw Error(`Outside footprint ${s.number}`);
  scales.push({size,opaqueTonePixels:counts,alphaBounds:[minX,minY,maxX,maxY]});
 }
 results.push({number:s.number,family,fills,scales});
}
await writeFile(new URL('audit.json',folder),JSON.stringify(results,null,2)+'\n');
console.log('PASS: 8 stones, 3 exact SVG fill colors each, all tones present at 96/48/24, transparent footprint inside 8..88.');
console.log(JSON.stringify(results.map(r=>({number:r.number,family:r.family,pixels24:r.scales[2].opaqueTonePixels}))));
