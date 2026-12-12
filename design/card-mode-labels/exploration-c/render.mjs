import sharp from 'sharp';
import {CANDIDATES} from './candidates.mjs';
import {writeFile} from 'node:fs/promises';
const out = new URL('./',import.meta.url);
const wrap=(body,size)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 96 96">${body}</svg>`;
for (const c of CANDIDATES) for (const theme of ['dark','light']) {
  const svg=wrap(c.body(theme),96);
  await writeFile(new URL(`${c.key}-${theme}.svg`,out),svg);
}
const width=780,height=420;
const cells=[];
for (let ti=0;ti<2;ti++) for (let ci=0;ci<3;ci++) {
  const theme=['dark','light'][ti], bg=theme==='dark'?'#101b32':'#eef1f6';
  const fg=theme==='dark'?'#b9c4d8':'#4b586e';
  const c=CANDIDATES[ci],x=ci*260,y=ti*210;
  cells.push({input:Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="260" height="210"><rect width="260" height="210" fill="${bg}"/><text x="22" y="29" fill="${fg}" font-family="Arial" font-weight="600" font-size="16">${c.label}</text><text x="22" y="190" fill="${fg}" font-family="Arial" font-size="12">96 px · 48 px · 32 px</text></svg>`),left:x,top:y});
  for (const [size,ox,oy] of [[96,16,58],[48,139,83],[32,211,99]]) {
    const image=await sharp(Buffer.from(wrap(c.body(theme),size))).png().toBuffer();
    cells.push({input:image,left:x+ox,top:y+oy});
  }
}
await sharp({create:{width,height,channels:4,background:'#101b32'}}).composite(cells).png().toFile(new URL('preview.png',out).pathname);
