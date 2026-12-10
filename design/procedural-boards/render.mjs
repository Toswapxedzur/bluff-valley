// Procedural wood materials + deterministic vector grid. No image/photo inputs.
import{readFileSync,writeFileSync,mkdirSync}from'node:fs';import{createHash}from'node:crypto';import sharp from'sharp';
import{STONES}from'../round-stones/exploration-c/stones.mjs';
const dir=new URL('./',import.meta.url),mods=await Promise.all(['a','b','c'].map(k=>import(`./exploration-${k}/materials.mjs`)));
const materials=mods.flatMap(m=>m.MATERIALS).sort((a,b)=>a.number-b.number);
if(materials.length!==10||materials.some((m,i)=>m.number!==i+1))throw Error('Expected10numbered materials');
mkdirSync(new URL('textures/',dir),{recursive:true});mkdirSync(new URL('boards/',dir),{recursive:true});
const hash=data=>createHash('sha256').update(data).digest('hex'),GRID='#1C1A15';let uid=0;
const ns=s=>{const prefix=`p${++uid}-`;return s.replace(/id="([^"]+)"/g,(_,id)=>`id="${prefix}${id}"`).replace(/url\(#([^\)]+)\)/g,(_,id)=>`url(#${prefix}${id})`);};
function grid(){let s=`<g fill="none" stroke="${GRID}" stroke-width="4" stroke-linecap="round">`;for(let i=0;i<9;i++){const v=64+i*48;s+=`<line data-grid="v" x1="${v}" y1="64" x2="${v}" y2="448"/><line data-grid="h" x1="64" y1="${v}" x2="448" y2="${v}"/>`;}return s+'</g>';}
const stone=STONES.find(s=>s.number===8),P={black:{hi:'#6E685B',mid:'#3E3A31',lo:'#1C1A15'},ivory:{hi:'#FBF8EF',mid:'#F1E9D3',lo:'#E1D3AD'}};
const stones=()=>[[2,2,'black'],[4,4,'ivory'],[6,5,'black']].map(([x,y,k])=>`<svg x="${64+x*48-28}" y="${64+y*48-28}" width="56" height="56" viewBox="0 0 96 96">${ns(stone.body(P[k]))}</svg>`).join('');
function board(m,texture,context=false){const id=`face${++uid}`,radius=[12,7,10,6,12,7,20,12,6,10][m.number-1];return `<defs><clipPath id="${id}"><rect x="16" y="16" width="480" height="480" rx="${radius}"/></clipPath></defs><rect x="16" y="24" width="480" height="480" rx="${radius}" fill="#75451F"/><image x="16" y="16" width="480" height="480" clip-path="url(#${id})" href="${texture}"/>${grid()}${context?stones():''}`;}
const records=[],items=[];
for(const m of materials){
 const a=m.generate(64),b=m.generate(64);if(hash(a.data)!==hash(b.data))throw Error('Nondeterministic '+m.number);
 const raw=m.generate(1024),texture=await sharp(Buffer.from(raw.data),{raw:{width:raw.width,height:raw.height,channels:raw.channels}}).png().toBuffer(),name=String(m.number).padStart(2,'0');
 writeFileSync(new URL(`textures/${name}.png`,dir),texture);const dataUrl='data:image/png;base64,'+texture.toString('base64');
 const standalone=`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${board(m,`../textures/${name}.png`)}</svg>`;
 writeFileSync(new URL(`boards/${name}.svg`,dir),standalone);
 const inline=`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${board(m,dataUrl)}</svg>`;
 await sharp(Buffer.from(inline)).png().toFile(new URL(`boards/${name}.png`,dir).pathname);
 const{data,info}=await sharp(Buffer.from(inline)).ensureAlpha().raw().toBuffer({resolveWithObject:true});let exact=0;
 for(let y=0;y<9;y++)for(let x=0;x<9;x++){const i=((64+y*48)*info.width+64+x*48)*4;if(data[i]===28&&data[i+1]===26&&data[i+2]===21&&data[i+3]===255)exact++;}
 if(exact!==81||(inline.match(/data-grid="v"/g)||[]).length!==9||(inline.match(/data-grid="h"/g)||[]).length!==9)throw Error('Grid mismatch '+name);
 records.push({number:m.number,key:m.key,label:m.label,seed:m.seed,texture:`textures/${name}.png`,rawSha256:hash(raw.data),pngSha256:hash(texture),deterministic:true,verticalLines:9,horizontalLines:9,renderedIntersections:exact,grid:{from:64,to:448,step:48,color:GRID,stroke:4}});items.push({m,dataUrl});
}
for(const context of[false,true]){
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="740"><rect width="1600" height="740" fill="#A7B4C1"/><g fill="#283747" font-family="Arial,sans-serif"><text x="28" y="34" font-size="22" font-weight="600">Procedural dark wood · 9 × 9${context?' · stone 8':''}</text>`;
 for(let i=0;i<items.length;i++){const{m,dataUrl}=items[i],x=20+(i%5)*316,y=52+Math.floor(i/5)*328;s+=`<text x="${x+140}" y="${y+20}" text-anchor="middle" font-size="20" font-weight="600">${m.number}</text><svg x="${x}" y="${y+28}" width="280" height="280" viewBox="0 0 512 512">${board(m,dataUrl,context)}</svg>`;}
 s+='<text x="28" y="724" font-size="14" fill="#40536A">Seeded mathematical grain · 9 charcoal lines each way · 81 intersections</text></g></svg>';
 await sharp(Buffer.from(s)).png().toFile(new URL(context?'with-stone-8.png':'ten-boards.png',dir).pathname);
}
writeFileSync(new URL('checks.json',dir),JSON.stringify(records,null,2)+'\n');console.log('10seeded materials,10boards,810exact grid intersections;deterministic rawpixel checks passed.');
