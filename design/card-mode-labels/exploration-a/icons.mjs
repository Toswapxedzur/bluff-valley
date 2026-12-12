// A: familiar objects, matching the existing solid game-label artwork.
const LIGHT=['#FBF8EF','#F1E9D3','#E1D3AD'],DARK=['#6E685B','#3E3A31','#1C1A15'];
const primary=theme=>theme==='light'?DARK:LIGHT;
const secondary=theme=>theme==='light'?LIGHT:DARK;
let count=0;
function shade(shape,tones){
 const id=`objA${++count}`;
 // Paint the tonal field before clipping once, avoiding an antialiased rim.
 return `<defs><clipPath id="${id}">${shape}</clipPath><filter id="${id}-paint" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" x="-100" y="-100" width="300" height="300"><feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/></filter></defs><g clip-path="url(#${id})"><g filter="url(#${id}-paint)"><rect x="-100" y="-100" width="300" height="300" fill="${tones[0]}"/><path d="M-100 172L172 -100H200V200H-100Z" fill="${tones[1]}"/><path d="M-100 220L220 -100H200V200H-100Z" fill="${tones[2]||tones[1]}"/></g></g>`;
}
function landlord(theme){
 const p=primary(theme),q=secondary(theme);
 return shade('<path d="M16 48V40C16 22 30 12 48 12C66 12 80 22 80 40V48Z"/>',p)
  +shade('<rect x="16" y="44" width="64" height="20" rx="7"/>',q)
  +shade('<rect x="8" y="60" width="80" height="14" rx="7"/>',p)
  +shade('<rect x="40" y="38" width="16" height="18" rx="5"/>',p)
  +shade('<circle cx="48" cy="12" r="5"/>',p);
}
function guandan(theme){
 const p=primary(theme),q=theme==='light'?['#6E685B','#565146','#3E3A31']:['#F1E9D3','#E9DEC0','#E1D3AD'];
 const link=(x,y,tones)=>`<g transform="rotate(42 ${x} ${y})">${shade(`<path fill-rule="evenodd" clip-rule="evenodd" d="M${x-29} ${y}A21 21 0 0 1 ${x-8} ${y-21}H${x+8}A21 21 0 0 1 ${x+29} ${y}A21 21 0 0 1 ${x+8} ${y+21}H${x-8}A21 21 0 0 1 ${x-29} ${y}Z M${x-17} ${y}A9 9 0 0 0 ${x-8} ${y+9}H${x+8}A9 9 0 0 0 ${x+17} ${y}A9 9 0 0 0 ${x+8} ${y-9}H${x-8}A9 9 0 0 0 ${x-17} ${y}Z"/>`,tones)}</g>`;
 return link(34,34,q)+link(62,62,p);
}
function chip(cx,cy,theme){
 const p=primary(theme),q=secondary(theme),rx=19,ry=8,h=11;
 const point=(a,scale=1)=>{const t=a*Math.PI/180;return[cx+rx*scale*Math.cos(t),cy+ry*scale*Math.sin(t)];};
 const coords=pts=>pts.map(([x,y])=>`${x.toFixed(3)},${y.toFixed(3)}`).join(' ');
 const arc=a=>Array.from({length:7},(_,i)=>point(a-13+i*26/6));
 let s=shade(`<path d="M${cx-rx} ${cy}V${cy+h}A${rx} ${ry} 0 0 0 ${cx+rx} ${cy+h}V${cy}A${rx} ${ry} 0 0 1 ${cx-rx} ${cy}Z"/>`,[p[1],p[2],p[2]]);
 // One angular interval defines each physical spot on both faces. A small
 // internal overlap prevents a hairline at the projected top/side join.
 let sideSpots='';
 for(const a of [30,90,150]){
  const outer=arc(a),top=outer.map(([x,y])=>[x,y-.6]),bottom=outer.map(([x,y])=>[x,y+h]).reverse();
  sideSpots+=`<polygon points="${coords([...top,...bottom])}" fill="${q[1]}"/>`;
 }
 s+=shade(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`,p);
 for(const a of [30,90,150,210,270,330]){
  const outer=arc(a),inner=Array.from({length:7},(_,i)=>point(a+13-i*26/6,.66));
  s+=`<polygon points="${coords([...outer,...inner])}" fill="${a===210||a===270?q[0]:q[1]}"/>`;
 }
 return s+sideSpots;
}
function omaha(theme){return chip(27,23,theme)+chip(69,23,theme)+chip(27,63,theme)+chip(69,63,theme);}
export const CANDIDATES=[
 {key:'landlord',label:'Landlord',meaning:'Landowner’s rounded cap: role and bidding identity',body:landlord},
 {key:'guandan',label:'Guandan',meaning:'Two substantial links: partnership and coordination',body:guandan},
 {key:'omaha',label:'Omaha',meaning:'Four separate physical chips: four sources, distinct from Hold’em stacks',body:omaha}
];
