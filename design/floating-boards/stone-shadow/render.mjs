import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

// Local artwork correction: original stone8 shape/colors, single clipped face.
const dir = new URL('./', import.meta.url);
const shape = 'M48 10C70 10 86 26 86 48C86 69 70 86 48 86C26 86 10 69 10 48C10 26 26 10 48 10Z';
const lower = 'M0 58C14 70 29 77 47 73C66 69 82 56 96 38V96H0Z';
const highlight = 'M0 0H67C46 18 31 30 26 47C24 54 24 60 25 65C11 58 0 38 0 0Z';
const palettes = {black:{hi:'#6E685B',mid:'#3E3A31',lo:'#1C1A15'},ivory:{hi:'#FBF8EF',mid:'#F1E9D3',lo:'#E1D3AD'}};
const themes = {dark:{bg:'#172334',board:'#67788F',grid:'#24354C',text:'#E9EEF7'},light:{bg:'#E7EDF6',board:'#59697E',grid:'#BFCBDA',text:'#222C3C'}};
let seq = 0;
export function face(kind) {
  const p = palettes[kind], id = `clean${++seq}`;
  // The middle fill extends beyond the silhouette, so dark paint no longer
  // underlies the upper contour. The silhouette mask is applied just once.
  return `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath><filter id="${id}-paint" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" x="0" y="0" width="96" height="96"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"/></filter></defs><g clip-path="url(#${id})"><g filter="url(#${id}-paint)"><rect width="96" height="96" fill="${p.mid}"/><path fill="${p.lo}" d="${lower}"/><path fill="${p.hi}" d="${highlight}"/></g></g>`;
}
export function placedStone(kind, x, y, box, {shadow=true}={}) {
  const id=`cast${++seq}`, body=face(kind);
  return `<g data-stone="${kind}" transform="translate(${x-box/2} ${y-box/2}) scale(${box/96})">${shadow?`<defs><filter id="${id}" filterUnits="userSpaceOnUse" x="-16" y="-16" width="128" height="140" color-interpolation-filters="sRGB"><feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#101925" flood-opacity=".36"/></filter></defs><g filter="url(#${id})">${body}</g>`:body}</g>`;
}
function board(theme) {
  const t=themes[theme], id=`panel${++seq}`, a=44,w=552,start=76,end=564,pitch=61;
  let s=`<defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="175%"><feDropShadow dx="0" dy="15" stdDeviation="14" flood-color="#101925" flood-opacity="${theme==='dark'?'.35':'.20'}"/></filter></defs><rect x="${a}" y="${a+7}" width="${w}" height="${w}" rx="17" fill="#324A66" filter="url(#${id})"/><rect x="${a}" y="${a}" width="${w}" height="${w}" rx="17" fill="${t.board}"/>`;
  s+=`<g fill="none" stroke="${t.grid}" stroke-width="3.2" stroke-linecap="round">`;
  for(let i=0;i<9;i++){const p=start+i*pitch;s+=`<path data-axis="h" d="M${start} ${p}H${end}"/><path data-axis="v" d="M${p} ${start}V${end}"/>`;}
  s+='</g>';
  for(const [x,y,k] of [[2,2,'black'],[3,2,'ivory'],[4,3,'black'],[3,4,'ivory'],[5,4,'black'],[5,5,'ivory'],[4,6,'black']])s+=placedStone(k,start+x*pitch,start+y*pitch,pitch*1.08);
  return `<svg x="30" y="40" width="640" height="640" viewBox="0 0 640 640">${s}</svg>`;
}
const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
async function save(name,source){writeFileSync(new URL(`${name}.svg`,dir),source);await sharp(Buffer.from(source)).png().toFile(new URL(`${name}.png`,dir).pathname);}

// Export both the clean face and a padded standalone shadow specimen.
for(const k of ['black','ivory']){
  await save(`${k}-face`,svg(96,96,face(k)));
  await save(`${k}-shadow`,`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="-16 -16 128 128">${placedStone(k,48,48,96)}</svg>`);
}
let pair='';
for(const [i,theme] of ['dark','light'].entries()) pair+=`<svg x="${i*700}" y="0" width="700" height="720" viewBox="0 0 700 720"><rect width="700" height="720" fill="${themes[theme].bg}"/>${board(theme)}</svg>`;
await save('preview',svg(1400,720,pair));

let detail='';
for(const [i,theme] of ['dark','light'].entries()){
  const x=i*520,t=themes[theme];
  detail+=`<rect x="${x}" width="520" height="360" fill="${t.board}"/><g stroke="${t.grid}" stroke-width="3.2"><path d="M${x} 180H${x+520}"/><path d="M${x+150} 0V360"/><path d="M${x+370} 0V360"/></g>`;
  detail+=placedStone('black',x+150,180,208)+placedStone('ivory',x+370,180,208);
}
await save('detail',svg(1040,360,detail));

// Side-by-side raster audit: same original and corrected faces on a flat board,
// no cast shadows, both at96px and288px to separate edge paint from shadow.
let audit='';
for(const [row,theme] of ['dark','light'].entries()){
  const t=themes[theme],y=row*390;
  audit+=`<rect y="${y}" width="1260" height="390" fill="${t.board}"/>`;
  for(const [i,k]of ['black','ivory'].entries()){
    let old=readFileSync(new URL(`../../round-stones/assets/08-${k}.svg`,import.meta.url),'utf8').replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
    const p=`old${++seq}-`;old=old.replace(/id="([^"]+)"/g,(_,id)=>`id="${p}${id}"`).replace(/url\(#([^\)]+)\)/g,(_,id)=>`url(#${p}${id})`);
    const x=i*630;
    audit+=`<svg x="${x+6}" y="${y+50}" width="288" height="288" viewBox="0 0 96 96">${old}</svg><svg x="${x+300}" y="${y+50}" width="288" height="288" viewBox="0 0 96 96">${face(k)}</svg><text x="${x+150}" y="${y+375}" text-anchor="middle" font-family="Arial" font-size="18" fill="${t.text}">Before</text><text x="${x+444}" y="${y+375}" text-anchor="middle" font-family="Arial" font-size="18" fill="${t.text}">Clean edge</text>`;
  }
}
await save('edge-check',svg(1260,780,audit));
const sha=b=>createHash('sha256').update(b).digest('hex');
const receipt={scope:'Design-only local repair of stone8 layer construction, plus soft cast shadow',shape,palettes,shadow:{dx:0,dy:5,stdDeviation:3,color:'#101925',opacity:.36,coordinateUnits:'96-unit original stone'},originalSources:Object.fromEntries(['black','ivory'].map(k=>[k,sha(readFileSync(new URL(`../../round-stones/assets/08-${k}.svg`,import.meta.url)))])),outputs:Object.fromEntries(['preview','detail','edge-check','black-face','ivory-face','black-shadow','ivory-shadow'].map(k=>[k,sha(readFileSync(new URL(k+'.png',dir)))]))};
writeFileSync(new URL('receipt.json',dir),JSON.stringify(receipt,null,2)+'\n');
console.log('Rendered corrected three-tone faces, soft shadows, paired boards, close detail and edge audit.');
