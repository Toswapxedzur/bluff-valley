// Design-only joker cards composed from the current deck glyphs and Aguilar references.
import {readFileSync,writeFileSync,mkdirSync}from'node:fs';
import sharp from'sharp';
import{PARTS}from'../../src/lib/poker/deck-parts.js';
const dir=new URL('./',import.meta.url),W=60,H=78,VERSION=Number(process.argv[2]||8);
const record=new URL('../../.agent-sessions/design-1/joker-cards/',import.meta.url);mkdirSync(record,{recursive:true});
const INK='#0a1428',RED='#c81e2a';
const f=n=>Math.round(n*100)/100;
function glyph(key,x,y,h,color,bold=0.8){
 const p=PARTS['rank-'+key],[vx,vy,vw,vh]=p.vb,s=h/vh;
 return `<g transform="translate(${x} ${y}) scale(${f(s)}) translate(${-vx} ${-vy})" fill="${color}" stroke="${color}" stroke-width="${bold}" stroke-linejoin="round">${p.body.replace(/fill="[^"]*"/g,`fill="${color}"`)}</g>`;
}
function letterO(x,y,h,color){return `<path transform="translate(${x} ${y}) scale(${h/12})" fill="${color}" fill-rule="evenodd" d="M4.4 0 C1.5 0 0 2.3 0 6 C0 9.7 1.5 12 4.4 12 C7.3 12 8.8 9.7 8.8 6 C8.8 2.3 7.3 0 4.4 0 Z M4.4 1.8 C6 1.8 6.3 3.4 6.3 6 C6.3 8.6 6 10.2 4.4 10.2 C2.8 10.2 2.5 8.6 2.5 6 C2.5 3.4 2.8 1.8 4.4 1.8 Z"/>`;}
const frame='<rect x=".5" y=".5" width="59" height="77" rx="6" fill="#fff" stroke="#0a1428" stroke-opacity=".18"/>';
const art={};
for(const[k,file]of[['black','j02'],['red','j03']]){
 const source=readFileSync(new URL(`../joker-reference/${file}.svg`,import.meta.url));
 // Union clip excludes the two original Joker labels while keeping the entire jester silhouette.
 const clip='M9.3 11 H63 V54 H52 V80 H8 V54 H0 V31.8 H9.3 Z';
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 11 63 69"><defs><clipPath id="figureCrop"><path d="${clip}"/></clipPath></defs><image width="63" height="88" clip-path="url(#figureCrop)" href="data:image/svg+xml;base64,${source.toString('base64')}"/></svg>`;
 if(VERSION>=2){
  const {data,info}=await sharp(Buffer.from(svg)).resize(630,690).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let x0=630,y0=690,x1=0,y1=0;
  for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++){const i=(y*info.width+x)*4;
   if(data[i+3]>127&&Math.min(data[i],data[i+1],data[i+2])<200){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
  }
  const vb=[x0/10-1.2,11+y0/10-1.2,(x1-x0+1)/10+2.4,(y1-y0+1)/10+2.4].map(f);
  svg=svg.replace('viewBox="0 11 63 69"',`viewBox="${vb.join(' ')}"`);
 }
 writeFileSync(new URL(`jester-${k}.svg`,dir),svg);art[k]='data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64');
}
export function joker(kind,size,version=1){
 const color=kind==='red'?RED:INK;
 let body=frame;
 if(size==='small'){
  body+=version>=5?glyph('J',5,5,36,color,1.3)+glyph('K',27.69,39.92,36,color,1.3):version>=3?glyph('J',6,6,32,color)+glyph('K',28,35,32,color):version>=2?glyph('J',6,6,32,color)+glyph('K',25,34,32,color):glyph('J',6,6,31,color)+glyph('K',27,36,31,color);
 }else{
  body+=version>=8?glyph('J',4,4,18,color)+glyph('K',4,24,18,color):version>=5?glyph('J',4,4,18,color)+letterO(5.4,25.4,15.2,color)+glyph('K',4,44,18,color):glyph('J',4,5,12,color)+letterO(4,19,11,color)+glyph('K',4,32,12,color);
  const box=version>=5?'x="19.5" y="6" width="35" height="66"':version>=2?'x="14.5" y="9" width="42" height="62"':'x="17" y="10" width="39" height="60"';
  body+=`<image ${box} preserveAspectRatio="xMidYMid meet" href="${art[kind]}"/>`;
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="78" viewBox="0 0 60 78">${body}</svg>`;
}
async function render(version=1){
 let sheet='<svg xmlns="http://www.w3.org/2000/svg" width="1060" height="600"><rect width="1060" height="600" fill="#192636"/><g fill="#d6dfea" font-family="Arial,sans-serif"><text x="28" y="34" font-size="20" font-weight="600">Jokers · small and full card designs</text>';
 const entries=[['black','small','1 · Black — small'],['red','small','2 · Red — small'],['black','big','3 · Black — full'],['red','big','4 · Red — full']];
 for(let i=0;i<entries.length;i++){
  const[k,size,label]=entries[i],svg=joker(k,size,version),x=30+i*260;
  writeFileSync(new URL(`${k}-${size}-v${version}.svg`,record),svg);writeFileSync(new URL(`${k}-${size}.svg`,dir),svg);
  sheet+=`<text x="${x}" y="76" font-size="16" font-weight="600">${label}</text>`+svg.replace('<svg ',`<svg x="${x}" y="94" `).replace('width="60" height="78"','width="220" height="286"');
  const widths=size==='small'?[42]:version>=3?[82,108]:[108];
  widths.forEach((width,j)=>{const h=Math.round(width*H/W),left=x+(j===1?96:0);
   sheet+=svg.replace('<svg ',`<svg x="${left}" y="${540-h}" `).replace('width="60" height="78"',`width="${width}" height="${h}"`)+`<text x="${left}" y="558" font-size="12" fill="#a9b8cb">${width}px</text>`;
  });
 }
 sheet+='<text x="28" y="587" font-size="12" fill="#a9b8cb">Actual-size samples below each enlarged design</text></g></svg>';
 writeFileSync(new URL(`preview-v${version}.svg`,record),sheet);await sharp(Buffer.from(sheet)).png().toFile(new URL(`preview-v${version}.png`,dir).pathname);
}
await render(VERSION);
