// Design-only wooden9×9 boards. One shared exact grid keeps artwork candidates comparable.
import{readFileSync,writeFileSync,mkdirSync}from'node:fs';import sharp from'sharp';
import{STONES}from'../round-stones/exploration-c/stones.mjs';
const dir=new URL('./',import.meta.url),mods=await Promise.all(['a','b','c'].map(k=>import(`./exploration-${k}/boards.mjs`)));
const boards=mods.flatMap(m=>m.BOARDS).sort((a,b)=>a.number-b.number);
if(boards.length!==10||boards.some((b,i)=>b.number!==i+1))throw Error('Expected numbered boards1–10');
let serial=0;
const ns=s=>{const prefix=`wood${++serial}-`;return s.replace(/id="([^"]+)"/g,(_,id)=>`id="${prefix}${id}"`).replace(/url\(#([^\)]+)\)/g,(_,id)=>`url(#${prefix}${id})`);};
function grid(){let s='<g stroke="#3E3A31" stroke-width="3.2" stroke-linecap="round">';for(let i=0;i<9;i++){const v=64+i*48;s+=`<line data-grid="vertical" x1="${v}" y1="64" x2="${v}" y2="448"/><line data-grid="horizontal" x1="64" y1="${v}" x2="448" y2="${v}"/>`;}return s+'</g>';}
const stone=STONES.find(s=>s.number===8),palette={black:{hi:'#6E685B',mid:'#3E3A31',lo:'#1C1A15'},ivory:{hi:'#FBF8EF',mid:'#F1E9D3',lo:'#E1D3AD'}};
function sampleStones(){return [[2,2,'black'],[4,4,'ivory'],[6,5,'black']].map(([x,y,k])=>`<svg x="${64+x*48-28}" y="${64+y*48-28}" width="56" height="56" viewBox="0 0 96 96">${ns(stone.body(palette[k]))}</svg>`).join('');}
const stamp=(b,x,y,size,context=false)=>`<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 512 512">${ns(b.body())}${grid()}${context?sampleStones():''}</svg>`;
mkdirSync(new URL('assets/',dir),{recursive:true});const checks=[];
for(const b of boards){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${ns(b.body())}${grid()}</svg>`;
 const vertical=(svg.match(/data-grid="vertical"/g)||[]).length,horizontal=(svg.match(/data-grid="horizontal"/g)||[]).length;
 if(vertical!==9||horizontal!==9)throw Error('Wrong grid count on '+b.number);
 const file=`assets/${String(b.number).padStart(2,'0')}.svg`;writeFileSync(new URL(file,dir),svg);await sharp(Buffer.from(svg)).png().toFile(new URL(file.replace('.svg','.png'),dir).pathname);
 const {data,info}=await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer({resolveWithObject:true});let renderedCharcoalIntersections=0;
 for(let gy=0;gy<9;gy++)for(let gx=0;gx<9;gx++){const k=((64+gy*48)*info.width+64+gx*48)*4;if(data[k]===62&&data[k+1]===58&&data[k+2]===49&&data[k+3]===255)renderedCharcoalIntersections++;}
 if(renderedCharcoalIntersections!==81)throw Error('Rendered grid mismatch: '+b.number);
 checks.push({number:b.number,key:b.key,label:b.label,file,verticalLines:vertical,horizontalLines:horizontal,intersections:81,renderedCharcoalIntersections,grid:{from:64,to:448,step:48,color:'#3E3A31',strokeWidth:3.2}});
}
for(const context of[false,true]){
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="740"><rect width="1600" height="740" fill="#A7B4C1"/><g fill="#283747" font-family="Arial,sans-serif"><text x="28" y="34" font-size="22" font-weight="600">Wooden boards · 9 × 9${context?' · stone 8':''}</text>`;
 for(let i=0;i<boards.length;i++){const b=boards[i],x=20+(i%5)*316,y=52+Math.floor(i/5)*328;s+=`<text x="${x+140}" y="${y+20}" text-anchor="middle" font-size="20" font-weight="600">${b.number}</text>`+stamp(b,x,y+28,280,context);}
 s+='<text x="28" y="724" fill="#40536A" font-size="14">Nine charcoal lines each way · 81 intersections</text></g></svg>';
 const name=context?'with-stone-8':'ten-boards';writeFileSync(new URL(name+'.svg',dir),s);await sharp(Buffer.from(s)).png().toFile(new URL(name+'.png',dir).pathname);
}
writeFileSync(new URL('checks.json',dir),JSON.stringify(checks,null,2)+'\n');console.log('10wooden boards exported;9vertical +9horizontal lines each;81intersections.');
