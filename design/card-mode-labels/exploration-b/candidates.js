// Exploration B: bidding tool, linked partners, and a four-source cooking pot.
// Standalone SVG bodies on 96 × 96. All colors are the owner's ten chess tones.
export const LIGHT = ['#FBF8EF', '#F6F0E1', '#F1E9D3', '#E9DEC0', '#E1D3AD'];
export const DARK = ['#6E685B', '#565146', '#3E3A31', '#2D2A23', '#1C1A15'];
let serial = 0;
function shade(shape, tones, cut = 96, span = 20) {
  const id = `mode-b-${++serial}`;
  return `<defs><clipPath id="${id}">${shape}</clipPath></defs><g clip-path="url(#${id})"><path d="M-100-100H200V200H-100Z" fill="${tones[0]}"/>${tones.slice(1).map((color,i)=>{const t=cut+(i-1.5)*span;return `<path d="M${t-200} 200H200V${t-200}Z" fill="${color}"/>`;}).join('')}</g>`;
}
const palette = theme => theme === 'light' ? [DARK,LIGHT] : [LIGHT,DARK];
function landlord(theme='dark', version=3) {
  const [p,q] = palette(theme);
  const shaft = version === 1 ? 12 : 15;
  return shade(`<rect x="${48-shaft/2}" y="31" width="${shaft}" height="48" rx="${shaft/2}" transform="rotate(-36 48 55)"/>`, p, 96, 16)
    + shade('<rect x="17" y="14" width="54" height="29" rx="10" transform="rotate(-36 44 28.5)"/>',p,77,16)
    + shade(`<rect x="${version===1?23:17}" y="75" width="${version===1?50:62}" height="14" rx="7"/>`,version===1?q:p.slice(2),126,16);
}
function linkShape(x,y,w,h) {
  const r=w/2, bar=12;
  return `<path fill-rule="evenodd" d="M${x+r} ${y}A${r} ${r} 0 0 1 ${x+w} ${y+r}V${y+h-r}A${r} ${r} 0 0 1 ${x} ${y+h-r}V${y+r}A${r} ${r} 0 0 1 ${x+r} ${y}ZM${x+r} ${y+bar}A${r-bar} ${r-bar} 0 0 0 ${x+bar} ${y+r}V${y+h-r}A${r-bar} ${r-bar} 0 0 0 ${x+w-bar} ${y+h-r}V${y+r}A${r-bar} ${r-bar} 0 0 0 ${x+r} ${y+bar}Z"/>`;
}
function guandan(theme='dark', version=3) {
  const [p,q] = palette(theme);
  // Wide tubular links; the last segment crosses above the nearer link.
  const a=linkShape(25,5,42,56), b=linkShape(25,35,42,56);
  let s=shade(a,p,77,16)+shade(b,version===1?q:p,116,16);
  if(version>1) s+=shade('<path d="M25 40V35H37V40A9 9 0 0 0 46 49V61A21 21 0 0 1 25 40Z"/>',p,80,16);
  return `<g transform="rotate(-38 46 48)">${s}</g>`;
}
function omaha(theme='dark', version=3) {
  const [p,q] = palette(theme);
  const beadR=version===1?7:8;
  let s=[15,37,59,81].map((x,i)=>{const inner=i===1||i===2; const y=version===1?20:inner?23:16; return shade(`<circle cx="${x}" cy="${y}" r="${beadR}"/>`,version===1?(inner?p:[q[0],q[1],q[2]]):p,x+y,12)}).join('');
  s+=shade('<path d="M18 44H78L75 66Q73 84 56 84H40Q23 84 21 66Z"/>',p,108,18);
  s+=shade(version===3?'<rect x="5" y="44" width="22" height="19" rx="7"/><rect x="69" y="44" width="22" height="19" rx="7"/>':'<path d="M20 44H11Q5 44 5 50V56Q5 64 14 64H23V53H17V52H21ZM76 44H85Q91 44 91 50V56Q91 64 82 64H73V53H79V52H75Z"/>',p,104,18);
  s+=shade('<ellipse cx="48" cy="43" rx="33" ry="12"/>',p,91,18);
  s+=shade(`<ellipse cx="48" cy="41" rx="${version===3?24:25}" ry="${version===3?6:7}"/>`,q,89,15);
  return s;
}
export const CANDIDATES = [
  {key:'landlord',label:'Landlord',meaning:'An auction gavel: the bidding phase determines the solo landlord.',body:theme=>landlord(theme)},
  {key:'guandan',label:'Guandan',meaning:'Two interlocked links: partners progress as a joined team.',body:theme=>guandan(theme)},
  {key:'omaha',label:'Omaha',meaning:'A pot beneath four source beads, with a prominent inner pair: four private options, two used, and pot-limit betting.',body:theme=>omaha(theme)},
];
export function revision(version) { return [landlord,guandan,omaha].map((fn,i)=>({...CANDIDATES[i],body:theme=>fn(theme,version)})); }
