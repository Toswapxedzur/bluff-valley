import {readFileSync,writeFileSync}from'node:fs';import sharp from'sharp';
import{renderSmall,renderBoard}from'../../src/lib/poker/composer.js';
const dir=new URL('./',import.meta.url),results=[];
function inline(svg){return svg.replaceAll(/href="\/deck-parts\/([^\"]+)"/g,(_,file)=>`href="data:image/svg+xml;base64,${readFileSync(new URL('../../static/deck-parts/'+file,import.meta.url)).toString('base64')}"`);}
async function measure(svg,small){
 svg=inline(svg).replace(/width="\d+" height="\d+"/,'width="600" height="780"');
 const{data}=await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer({resolveWithObject:true});let x0=600,y0=780,x1=0,y1=0;
 for(let y=20;y<(small?420:220);y++)for(let x=20;x<(small?300:180);x++){const i=(y*600+x)*4;if(data[i+3]>127&&Math.min(data[i],data[i+1],data[i+2])<100){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}
 return[x0/10,y0/10,(x1-x0+1)/10,(y1-y0+1)/10];
}
for(const kind of['black','red'])for(const size of['small','big']){
 const small=size==='small',face=kind==='black'?'Js':'Jh',normal=(small?renderSmall(face,42):renderBoard(face,82)).match(/<svg[\s\S]*<\/svg>/)[0];
 const a=await measure(normal,small),b=await measure(readFileSync(new URL(`${kind}-${size}.svg`,dir),'utf8'),small);
 const maxDifference=Math.max(...a.map((n,i)=>Math.abs(n-b[i])));if(maxDifference>.11)throw Error('Letter metrics mismatch '+kind+size+JSON.stringify({a,b}));
 results.push({kind,size,normalJInkBounds:a,jokerJInkBounds:b,maxDifferenceUnits:Number(maxDifference.toFixed(2))});
}
writeFileSync(new URL('lettering-check.json',dir),JSON.stringify({nominalSmallHeight:36,nominalFullHeight:18,smallStroke:1.3,fullStroke:.8,smallInset:5,fullInset:4,smallLowerLetterCentre:[40.8,57.92],fullArtBox:[19.5,6,35,66],results},null,2)+'\n');console.log(JSON.stringify(results));
