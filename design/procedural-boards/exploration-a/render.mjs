import{mkdirSync,writeFileSync}from'node:fs';import sharp from'sharp';import{MATERIALS}from'./materials.mjs';
const dir=new URL('./',import.meta.url);mkdirSync(new URL('iterations/',dir),{recursive:true});
for(let pass=1;pass<=3;pass++){
 const comps=[];for(let i=0;i<MATERIALS.length;i++){
  const m=MATERIALS[i],r=m.generate(512,pass),buf=await sharp(Buffer.from(r.data),{raw:r}).png().toBuffer();
  const svg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><image width="512" height="512" href="data:image/png;base64,${buf.toString('base64')}"/><g stroke="#1C1A15" stroke-width="4">${Array.from({length:9},(_,j)=>{const v=64+j*48;return`<path d="M${v} 64V448 M64 ${v}H448"/>`;}).join('')}</g></svg>`);
  comps.push({input:await sharp(svg).resize(256).png().toBuffer(),left:i*272+8,top:40});
 }
 const label=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1088" height="320"><g fill="#d6dfea" font-family="Arial" font-size="16">${MATERIALS.map((m,i)=>`<text x="${i*272+8}" y="25">${m.number} ${m.label}</text>`).join('')}</g></svg>`);
 await sharp({create:{width:1088,height:320,channels:4,background:'#192636'}}).composite([...comps,{input:label}]).png().toFile(new URL(`iterations/pass-${pass}.png`,dir).pathname);
}
