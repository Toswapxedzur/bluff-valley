import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const modulePath = resolve(process.argv[2] || 'stones.mjs');
const output = resolve(process.argv[3] || 'preview.png');
const { STONES } = await import(pathToFileURL(modulePath));
const palettes = [
  {hi:'#6E685B',mid:'#3E3A31',lo:'#1C1A15'},
  {hi:'#FBF8EF',mid:'#F1E9D3',lo:'#E1D3AD'},
];
const glyph = (s,p,x,y,z) => `<svg x="${x}" y="${y}" width="${z}" height="${z}" viewBox="0 0 96 96">${s.body(p)}</svg>`;
let body = '<rect width="1040" height="520" fill="#172436"/><rect y="310" width="1040" height="210" fill="#E9E6DE"/>';
for (let i=0;i<STONES.length;i++) {
 const s=STONES[i],x=i*260;
 body += `<text x="${x+20}" y="35" fill="#E4E8EB" font-family="sans-serif" font-size="17" font-weight="600">${s.number} · ${s.label}</text>`;
 [[96,64,24,136],[48,193,65,129],[24,263,85,121],[48,348,65,129],[24,435,85,121]].forEach(([z,y,b,w])=>{
   body+=glyph(s,palettes[0],x+b,y,z)+glyph(s,palettes[1],x+w,y,z);
 });
 body+=`<text x="${x+20}" y="181" fill="#AAB5C2" font-family="sans-serif" font-size="12">96 px</text><text x="${x+20}" y="224" fill="#AAB5C2" font-family="sans-serif" font-size="12">48 px</text><text x="${x+20}" y="281" fill="#AAB5C2" font-family="sans-serif" font-size="12">24 px</text><text x="${x+20}" y="380" fill="#535A61" font-family="sans-serif" font-size="12">48 px</text><text x="${x+20}" y="453" fill="#535A61" font-family="sans-serif" font-size="12">24 px</text>`;
}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1040" height="520">${body}</svg>`;
await writeFile(output.replace(/\.png$/,'.svg'),svg);
await sharp(Buffer.from(svg)).png().toFile(output);
console.log(output);
