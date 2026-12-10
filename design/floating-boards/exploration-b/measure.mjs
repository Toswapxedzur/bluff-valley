import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
const base = new URL('./', import.meta.url);
const lum = h => h.replace('#','').match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
const contrast = (a,b) => +((Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05)).toFixed(3);
const stoneColors = { blackHighlight:'#6E685B',blackMain:'#3E3A31',blackLow:'#1C1A15',ivoryHighlight:'#FBF8EF',ivoryMain:'#F1E9D3',ivoryLow:'#E1D3AD' };
const measures = { theme:{}, gridCounts:[], sources:{} };
for (const [theme,face] of Object.entries({dark:'#7488A4',light:'#78869A'})) {
  measures.theme[theme] = { face, grid:'#24354C', gridContrast:contrast(face,'#24354C'),stoneContrast:Object.fromEntries(Object.entries(stoneColors).map(([k,c])=>[k,contrast(c,face)])) };
  for (const n of [9,13,19]) {
    const source = readFileSync(new URL(`${theme}-${n}x${n}.svg`,base),'utf8');
    const v = (source.match(/data-axis="vertical"/g)||[]).length, h = (source.match(/data-axis="horizontal"/g)||[]).length;
    if(v!==n || h!==n) throw Error('Grid count mismatch');
    const {data,info} = await sharp(new URL(`${theme}-${n}x${n}.png`,base).pathname).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    let exact = 0, occupied = 0, antialiasedGrid = 0, other = 0, weakestSampledGridContrast = Infinity;
    for(let r=0;r<n;r++) for(let c=0;c<n;c++) {
      const p = ((104+r*432/(n-1))*info.width+104+c*432/(n-1))*4;
      const px = data.subarray(p,p+4);
      if(px[0]===36&&px[1]===53&&px[2]===76&&px[3]===255){exact++;weakestSampledGridContrast=Math.min(weakestSampledGridContrast,contrast('#24354C',face));}
      else if(Object.values(stoneColors).some(h=>h.match(/[\da-f]{2}/gi).every((v,i)=>parseInt(v,16)===px[i])))occupied++;
      else if([36,53,76].every((v,i)=>px[i]>=v && px[i]-v<=12)){antialiasedGrid++;weakestSampledGridContrast=Math.min(weakestSampledGridContrast,contrast('#'+px.subarray(0,3).toString('hex'),face));}
      else other++;
    }
    if(exact+occupied+antialiasedGrid!==n*n || other) throw Error('Raster intersection mismatch');
    measures.gridCounts.push({theme,n,vertical:v,horizontal:h,exactUnoccupiedIntersections:exact,stoneOccupiedIntersections:occupied,antialiasedGrid,weakestSampledGridContrast,other});
  }
}
for (const k of ['black','ivory']) {
 const data=readFileSync(new URL(`../../round-stones/assets/08-${k}.svg`,import.meta.url));
 measures.sources[k]={path:`design/round-stones/assets/08-${k}.svg`,sha256:createHash('sha256').update(data).digest('hex'),modifications:'ID namespace only; geometry and three fills preserved'};
}
measures.stoneMainContrast=contrast(stoneColors.blackMain,stoneColors.ivoryMain);
measures.geometry={face:{x:48,y:48,width:544,height:544,radius:27},grid:{start:104,end:536,span:432,formula:'step=432/(N-1)'},stoneActualDiameterOverGridStep:1.1*76/96,normalizedFace:{x:60,y:72,width:480,height:480}};
writeFileSync(new URL('checks.json',base),JSON.stringify(measures,null,2)+'\n');
console.log(JSON.stringify(measures,null,2));
