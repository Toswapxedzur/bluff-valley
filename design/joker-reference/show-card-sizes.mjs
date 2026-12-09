// Design reference rendered from the current app composer. No runtime edits.
import {readFileSync,writeFileSync} from 'node:fs';
import sharp from 'sharp';
import {renderSmall,renderBoard,formFor} from '../../src/lib/poker/composer.js';
const dir=new URL('./',import.meta.url),card='Kh',examples=[['Small',42],['Board',82],['Large',108]];
let out='<svg xmlns="http://www.w3.org/2000/svg" width="840" height="410"><rect width="840" height="410" fill="#192636"/><text x="24" y="28" fill="#d6dfea" font-family="Arial,sans-serif" font-size="18" font-weight="600">King of hearts</text>';
for(let i=0;i<examples.length;i++){
 const[label,width]=examples[i],cx=140+i*280,w=width*2,h=Math.round(width*78/60)*2;
 let svg=(formFor(width)===1?renderSmall(card,width):renderBoard(card,width)).match(/<svg[\s\S]*<\/svg>/)[0];
 svg=svg.replaceAll(/href="\/deck-parts\/([^\"]+)"/g,(_,file)=>{
  const text=readFileSync(new URL('../../static/deck-parts/'+file,import.meta.url));return `href="data:image/svg+xml;base64,${text.toString('base64')}"`;
 });
 svg=svg.replace('<svg ',`<svg x="${cx-w/2}" y="${334-h}" `).replace(/width="\d+" height="\d+"/,`width="${w}" height="${h}"`);
 out+=svg+`<text x="${cx}" y="363" text-anchor="middle" fill="#d6dfea" font-family="Arial,sans-serif" font-size="17" font-weight="600">${label} · ${width} px</text>`;
}
out+='<text x="420" y="395" text-anchor="middle" fill="#a9b8cb" font-family="Arial,sans-serif" font-size="13">All three shown at 2× for inspection</text></svg>';
writeFileSync(new URL('card-size-example.svg',dir),out);await sharp(Buffer.from(out)).png().toFile(new URL('card-size-example.png',dir).pathname);
console.log('Rendered Kh using the current Card.svelte selection logic at42/82/108px.');
