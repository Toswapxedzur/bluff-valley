// Design-only contact sheets and standalone assets. No game/source integration.
import{readFileSync,writeFileSync,mkdirSync}from'node:fs';import sharp from'sharp';
const dir=new URL('./',import.meta.url);
const groups=await Promise.all(['a','b','c'].map(k=>import(`./exploration-${k}/stones.mjs`)));
const stones=groups.flatMap(m=>m.STONES).sort((a,b)=>a.number-b.number);
if(stones.length!==10||stones.some((s,i)=>s.number!==i+1))throw Error('Expected numbered options1–10');
const BLACK={hi:'#6E685B',mid:'#3E3A31',lo:'#1C1A15'},IVORY={hi:'#FBF8EF',mid:'#F1E9D3',lo:'#E1D3AD'};
const themes=[['black',BLACK],['ivory',IVORY]];
let serial=0;
function body(s,p){
 const prefix=`stone${++serial}-`;
 return s.body(p).replace(/id="([^"]+)"/g,(_,id)=>`id="${prefix}${id}"`).replace(/url\(#([^\)]+)\)/g,(_,id)=>`url(#${prefix}${id})`);
}
const stamp=(s,p,x,y,size)=>`<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 96 96">${body(s,p)}</svg>`;
let sheet='<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="550"><rect width="1440" height="550" fill="#A7B4C1"/><g font-family="Arial,sans-serif" fill="#283747"><text x="30" y="36" font-size="22" font-weight="600">Round stones · 10 designs</text>';
for(let i=0;i<stones.length;i++){
 const s=stones[i],x=20+(i%5)*284,y=62+Math.floor(i/5)*222;
 sheet+=`<text x="${x+134}" y="${y+20}" text-anchor="middle" font-size="20" font-weight="600">${s.number}</text>`+stamp(s,BLACK,x+14,y+42,116)+stamp(s,IVORY,x+142,y+42,116);
}
sheet+='<text x="30" y="526" font-size="14" fill="#40536A">Each design shown in charcoal and ivory · exactly three flat tones per stone</text></g></svg>';
writeFileSync(new URL('ten-stones.svg',dir),sheet);await sharp(Buffer.from(sheet)).png().toFile(new URL('ten-stones.png',dir).pathname);
const receipts=[];
mkdirSync(new URL('assets/',dir),{recursive:true});
for(const s of stones)for(const[name,p]of themes){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">${body(s,p)}</svg>`;
 const colors=[...new Set(svg.match(/#[0-9a-f]{6}/gi)||[])].sort(),expected=Object.values(p).sort();
 if(JSON.stringify(colors)!==JSON.stringify(expected))throw Error(`Palette violation ${s.number}/${name}: ${colors}`);
 if(/(?:linearGradient|radialGradient)|(?:opacity=["']0\.)/i.test(svg))throw Error('Gradient/opacity in stone');
 const file=`assets/${String(s.number).padStart(2,'0')}-${name}.svg`;writeFileSync(new URL(file,dir),svg);
 const{data,info}=await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer({resolveWithObject:true});let nonzero=0,edge=0;
 for(let yy=0;yy<96;yy++)for(let xx=0;xx<96;xx++){const a=data[(yy*96+xx)*4+3];if(a>127){nonzero++;if(xx<6||xx>89||yy<6||yy>89)edge++;}}
 if(nonzero<1000||edge)throw Error('Empty or clipped stone '+file);receipts.push({number:s.number,key:s.key,color:name,file,colors,solidPixels:nonzero});
}
for(const r of receipts){
 const palette=r.color==='black'?BLACK:IVORY,svg=readFileSync(new URL(r.file,dir),'utf8');
 const {data}=await sharp(Buffer.from(svg)).resize(24,24).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 r.solidTonePixelsAt24=Object.values(palette).map(hex=>{const rgb=hex.slice(1).match(/../g).map(s=>parseInt(s,16));let n=0;for(let i=0;i<data.length;i+=4)if(data[i+3]===255&&rgb.every((v,j)=>data[i+j]===v))n++;return n;});
 if(r.solidTonePixelsAt24.some(n=>n<8))throw Error('Tone too small: '+r.file);
}
const norm=(s,p)=>Object.values(p).reduce((v,c,i)=>v.replaceAll(c,['HI','MID','LO'][i]),s).replace(/id="[^"]+"/g,'id="ID"').replace(/url\(#[^\)]+\)/g,'url(#ID)');
for(let n=1;n<=10;n++){
 const a=receipts.find(r=>r.number===n&&r.color==='black'),b=receipts.find(r=>r.number===n&&r.color==='ivory');
 if(norm(readFileSync(new URL(a.file,dir),'utf8'),BLACK)!==norm(readFileSync(new URL(b.file,dir),'utf8'),IVORY))throw Error('Pair geometry mismatch: '+n);
}
writeFileSync(new URL('checks.json',dir),JSON.stringify(receipts,null,2)+'\n');
let qa='<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="540">';
for(let row=0;row<2;row++){
 const y=row*270;qa+=`<rect y="${y}" width="1280" height="270" fill="${row?'#E9EDF6':'#192636'}"/>`;
 for(let i=0;i<stones.length;i++){
  const s=stones[i],x=14+i*126;
  qa+=`<text x="${x+45}" y="${y+24}" fill="${row?'#354254':'#D6DFEA'}" font-family="Arial" font-size="14">${s.number}</text>`;
  qa+=stamp(s,BLACK,x,y+42,48)+stamp(s,IVORY,x+55,y+42,48)+stamp(s,BLACK,x+12,y+112,24)+stamp(s,IVORY,x+66,y+112,24);
 }
 qa+=`<text x="16" y="${y+235}" fill="${row?'#52647A':'#A9B8CB'}" font-family="Arial" font-size="13">48 px and 24 px · ${row?'light':'dark'} ground</text>`;
}
qa+='</svg>';writeFileSync(new URL('size-check.svg',dir),qa);await sharp(Buffer.from(qa)).png().toFile(new URL('size-check.png',dir).pathname);
console.log('10 matched pairs exported; exactly3 palette colors each;20 nonempty in-bounds SVGs.');
