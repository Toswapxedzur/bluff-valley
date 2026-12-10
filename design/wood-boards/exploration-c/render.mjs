import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { pathToFileURL } from 'node:url';
const dir = path.dirname(new URL(import.meta.url).pathname);
const iteration = process.argv[2];
const source = iteration ? path.join(dir, 'iterations', iteration, 'boards.mjs') : path.join(dir, 'boards.mjs');
const {BOARDS} = await import(pathToFileURL(source));
const out = iteration ? path.join(dir,'iterations', iteration) : dir;
const grid = `<g stroke="#3E3A31" stroke-width="2.8" stroke-linecap="round">${Array.from({length:9},(_,i)=>{const p=64+i*48;return `<path d="M64 ${p}H448 M${p} 64V448"/>`;}).join('')}</g>`;
const wrap = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">${body}${grid}</svg>`;
const pngs=[];
for(const board of BOARDS) {
 const svg=wrap(board.body());
 await fs.writeFile(path.join(out,`${board.number}-${board.key}.svg`),svg);
 const png=await sharp(Buffer.from(svg)).png().toBuffer();
 pngs.push(png);
 await fs.writeFile(path.join(out,`${board.number}-${board.key}.png`),png);
}
for(const [size,name] of [[512,'preview.png'],[256,'preview-256.png']]) {
 const inputs=await Promise.all(pngs.map(async(png,i)=>({input: await sharp(png).resize(size,size).png().toBuffer(),left:i*size,top:0})));
 await sharp({create:{width:size*3,height:size,channels:4,background:'#F4F1EA'}}).composite(inputs).png().toFile(path.join(out,name));
}
console.log(`Rendered ${out}`);
