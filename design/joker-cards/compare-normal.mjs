import{readFileSync,writeFileSync}from'node:fs';import sharp from'sharp';
import{renderSmall,renderBoard}from'../../src/lib/poker/composer.js';
const dir=new URL('./',import.meta.url),record=new URL('../../.agent-sessions/design-1/joker-cards/',import.meta.url),version=Number(process.argv[2]||7);
const inline=svg=>svg.replaceAll(/href="\/deck-parts\/([^\"]+)"/g,(_,file)=>`href="data:image/svg+xml;base64,${readFileSync(new URL('../../static/deck-parts/'+file,import.meta.url)).toString('base64')}"`);
const unwrap=html=>inline(html.match(/<svg[\s\S]*<\/svg>/)[0]);
let sheet='<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="660"><rect width="1000" height="660" fill="#192636"/><g fill="#d6dfea" font-family="Arial,sans-serif"><text x="28" y="32" font-size="20" font-weight="600">Normal cards and jokers · matched lettering</text>';
const labels=['Normal black','Black joker','Normal red','Red joker'];
for(let row=0;row<2;row++){
 const size=row===0?'small':'big',y=100+row*285;
 sheet+=`<text x="28" y="${y-38}" fill="#a9b8cb" font-size="14">${row===0?'Small · 36-unit lettering':'Full · 18-unit lettering'}</text>`;
 const svgs=[unwrap(row===0?renderSmall('Js',42):renderBoard('Js',82)),readFileSync(new URL(`black-${size}-v${version}.svg`,record),'utf8'),unwrap(row===0?renderSmall('Jh',42):renderBoard('Jh',82)),readFileSync(new URL(`red-${size}-v${version}.svg`,record),'utf8')];
 for(let col=0;col<4;col++){
  const x=32+col*245;sheet+=`<text x="${x}" y="${y-12}" font-size="15" font-weight="600">${labels[col]}</text>`+svgs[col].replace('<svg ',`<svg x="${x}" y="${y}" `).replace(/width="\d+" height="\d+"/,'width="180" height="234"');
 }
}
sheet+='<text x="28" y="646" fill="#a9b8cb" font-size="13">Same enlargement within each row · current normal-card renderer used unchanged</text></g></svg>';
writeFileSync(new URL(`normal-comparison-v${version}.svg`,record),sheet);await sharp(Buffer.from(sheet)).png().toFile(new URL(`normal-comparison-v${version}.png`,dir).pathname);
