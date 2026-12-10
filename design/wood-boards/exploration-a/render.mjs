import fs from 'node:fs/promises';
import sharp from 'sharp';
const phase=Number(process.argv[2]??3);
const root=new URL('./',import.meta.url);
const folder=new URL('iterations/0'+phase+'/',root);
const {BOARDS}=await import(new URL('boards.mjs',folder));
const grid=Array.from({length:9},(_,i)=>{const p=64+i*48;return '<path d="M64 '+p+'H448 M'+p+' 64V448"/>';}).join('');
const svg=(board,size=512)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="'+size+'" height="'+size+'">'+board.body()+'<g fill="none" stroke="#3E3A31" stroke-width="2.2">'+grid+'</g></svg>';
for(const b of BOARDS){
 await fs.writeFile(new URL(b.key+'.svg',folder),svg(b));
 await sharp(Buffer.from(svg(b))).png().toFile(new URL(b.key+'.png',folder).pathname);
 await sharp(Buffer.from(svg(b,256))).png().toFile(new URL(b.key+'-256.png',folder).pathname);
}
const sheet='<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="1160" viewBox="0 0 1120 1160"><rect width="1120" height="1160" fill="#18232B"/>'+BOARDS.map((b,i)=>{const x=32+(i%2)*552,y=28+Math.floor(i/2)*572;return '<text x="'+(x+16)+'" y="'+(y+20)+'" fill="#F1E9D3" font-family="Arial" font-weight="600" font-size="18">'+b.number+' · '+b.label+'</text><svg x="'+x+'" y="'+(y+28)+'" width="512" height="512" viewBox="0 0 512 512">'+b.body()+'<g fill="none" stroke="#3E3A31" stroke-width="2.2">'+grid+'</g></svg>';}).join('')+'</svg>';
await fs.writeFile(new URL('preview.svg',folder),sheet);
await sharp(Buffer.from(sheet)).png().toFile(new URL('preview.png',folder).pathname);
const small='<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="316"><rect width="1120" height="316" fill="#18232B"/>'+BOARDS.map((b,i)=>'<text x="'+(24+i*276)+'" y="26" fill="#F1E9D3" font-family="Arial" font-size="16">'+b.number+' · '+b.label+'</text><svg x="'+(16+i*276)+'" y="40" width="256" height="256" viewBox="0 0 512 512">'+b.body()+'<g fill="none" stroke="#3E3A31" stroke-width="2.2">'+grid+'</g></svg>').join('')+'</svg>';
await sharp(Buffer.from(small)).png().toFile(new URL('preview-256.png',folder).pathname);
