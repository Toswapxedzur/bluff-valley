import{readFileSync,writeFileSync,mkdirSync}from'node:fs';
import{createHash}from'node:crypto';import sharp from'sharp';
import{CANDIDATES as A}from'./exploration-a/icons.mjs';
import{CANDIDATES as B}from'./exploration-b/candidates.js';
import{CANDIDATES as C}from'./exploration-c/candidates.mjs';
const dir=new URL('./',import.meta.url);mkdirSync(new URL('assets/',dir),{recursive:true});
let serial=0;
const ns=s=>{const prefix=`label${++serial}-`;return s.replace(/id="([^"]+)"/g,(_,id)=>`id="${prefix}${id}"`).replace(/url\(#([^\)]+)\)/g,(_,id)=>`url(#${prefix}${id})`).replace(/((?:xlink:)?href)="#([^"]+)"/g,(_,a,id)=>`${a}="#${prefix}${id}"`);};
const get=(set,key)=>set.find(c=>c.key===key);
const chosen=[{...get(B,'landlord'),source:'exploration-b/candidates.js'},{...get(C,'guandan'),source:'exploration-c/candidates.mjs'},{...get(A,'omaha'),source:'exploration-a/icons.mjs'}];
const themes={dark:{bg:'#172334',surface:'#24354C',text:'#E9EEF7',muted:'#A8B7CD'},light:{bg:'#E7EDF6',surface:'#F8FAFF',text:'#222C3C',muted:'#5A677A'}};
const root=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const icon=(c,theme,x,y,size)=>`<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 96 96">${ns(c.body(theme))}</svg>`;
async function save(name,svg){writeFileSync(new URL(name+'.svg',dir),svg);await sharp(Buffer.from(svg)).png().toFile(new URL(name+'.png',dir).pathname);}
for(const c of chosen)for(const theme of Object.keys(themes)){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="${c.label}"><title>${c.label}</title>${ns(c.body(theme))}</svg>`;
 writeFileSync(new URL(`assets/${c.key}-${theme}.svg`,dir),svg);
}
let sheet='';
for(const [r,theme]of Object.keys(themes).entries()){
 const y=r*300,t=themes[theme];sheet+=`<rect y="${y}" width="1200" height="300" fill="${t.bg}"/>`;
 for(const [i,c]of chosen.entries()){
  const cx=200+i*400;
  sheet+=icon(c,theme,cx-64,y+28,128)+`<text x="${cx}" y="${y+194}" fill="${t.text}" font-family="Hanken Grotesk,Arial,sans-serif" font-weight="600" font-size="25" text-anchor="middle">${c.label}</text>`;
  sheet+=icon(c,theme,cx-52,y+225,48)+icon(c,theme,cx+22,y+233,32);
 }
}
await save('labels',root(1200,600,sheet));

const previous=['holdem','big-two','blackjack'].map(key=>{
 const source=readFileSync(new URL(`../../static/games/${key}.svg`,import.meta.url),'utf8');
 return{key,label:{holdem:"Hold’em",'big-two':'Big Two',blackjack:'Blackjack'}[key],body:()=>source.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')};
});
let lobby='';
for(const [r,theme]of Object.keys(themes).entries()){
 const y=r*190,t=themes[theme];lobby+=`<rect y="${y}" width="1200" height="190" fill="${t.bg}"/>`;
 for(const [i,c]of [...previous,...chosen].entries()){
  const x=54+i*190,selected=c.key==='guandan';
  if(selected)lobby+=`<rect x="${x-10}" y="${y+26}" width="150" height="130" rx="16" fill="${t.surface}"/>`;
  lobby+=icon(c,theme,x+41,y+43,48)+`<text x="${x+65}" y="${y+124}" fill="${t.text}" font-family="Hanken Grotesk,Arial,sans-serif" font-weight="600" font-size="17" text-anchor="middle">${c.label}</text>`;
 }
}
await save('lobby-preview',root(1200,380,lobby));

let alternatives='';
for(const [r,set]of [A,B,C].entries()){
 const y=r*270,t=themes.dark;alternatives+=`<rect y="${y}" width="1200" height="270" fill="${t.bg}"/><text x="24" y="${y+34}" font-family="Arial" font-size="20" font-weight="600" fill="${t.muted}">${['A','B','C'][r]}</text>`;
 for(const [i,c]of set.entries()){
  const cx=200+i*400;
  alternatives+=icon(c,'dark',cx-64,y+44,128)+`<text x="${cx}" y="${y+210}" fill="${t.text}" font-family="Arial" font-size="22" font-weight="600" text-anchor="middle">${c.label}</text>`;
 }
}
await save('alternatives',root(1200,810,alternatives));
const sha=b=>createHash('sha256').update(b).digest('hex');
writeFileSync(new URL('proposal.json',dir),JSON.stringify({date:'2026-12-12',scope:'Design proposal only; no owner selection, mode registration or game implementation',labels:chosen.map(c=>({key:c.key,label:c.label,meaning:c.meaning,source:c.source,sourceSha256:sha(readFileSync(new URL(c.source,dir)))})),artifacts:Object.fromEntries(['labels','lobby-preview','alternatives'].map(k=>[k+'.png',sha(readFileSync(new URL(k+'.png',dir)))]))},null,2)+'\n');
console.log('Rendered three theme-aware label proposals,48/32px checks,lobby context and nine alternatives.');
