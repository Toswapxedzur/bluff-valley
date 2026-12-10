// Seeded analytic growth fields + anisotropic noise. No source images or AI assets.
const TAU=Math.PI*2;
const mix=(a,b,t)=>a+(b-a)*t;
function hash(x,y,seed){let h=Math.imul(x,374761393)^Math.imul(y,668265263)^seed;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295;}
function noise(x,y,seed){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,s=fx*fx*(3-2*fx),t=fy*fy*(3-2*fy);return mix(mix(hash(ix,iy,seed),hash(ix+1,iy,seed),s),mix(hash(ix,iy+1,seed),hash(ix+1,iy+1,seed),s),t);}
function fbm(x,y,seed){return(noise(x,y,seed)*.57+noise(x*2.03+17,y*2.03-3,seed+97)*.29+noise(x*4.1-4,y*4.1+11,seed+193)*.14)*2-1;}
const configurations=[
 {number:1,key:'amber-crown',label:'Amber crown',seed:41021,angle:.06,cx:-.2,cy:2.4,taper:.34,bend:.20,rings:27,shadow:[92,42,17],mid:[163,91,38],light:[218,150,75]},
 {number:2,key:'walnut-flame',label:'Walnut flame',seed:82913,angle:-.16,cx:.3,cy:1.9,taper:.43,bend:.16,rings:31,shadow:[85,42,21],mid:[150,84,38],light:[203,136,69]},
 {number:3,key:'curly-amber',label:'Curly amber',seed:58149,angle:.24,cx:-.6,cy:2.8,taper:.28,bend:.28,rings:34,shadow:[100,48,18],mid:[172,96,37],light:[223,153,74]},
 {number:4,key:'deep-honey',label:'Deep honey',seed:96233,angle:-.04,cx:.45,cy:3.4,taper:.3,bend:.12,rings:33,shadow:[99,49,22],mid:[163,99,47],light:[208,149,82]}
];
function generate(p,size=1024,iteration=3){
 const data=new Uint8Array(size*size*3),c=Math.cos(p.angle),s=Math.sin(p.angle),phase=p.seed*.001;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const xx=(x+.5)/size*2-1,yy=(y+.5)/size*2-1,u=xx*c+yy*s,v=yy*c-xx*s;
  const macro=fbm(u*1.8+8,v*.8-5,p.seed),warp=fbm(u*3.1-2,v*1.3+7,p.seed+7);
  const bend=p.bend*Math.sin(v*2.1+phase)+.08*Math.sin(v*4.6+macro*.8);
  const q=u+bend+.11*warp;
  const radius=Math.hypot(q-p.cx,(v-p.cy)*p.taper);
  const annual=radius*p.rings+.65*warp+.3*Math.sin(v*3.1+macro);
  const early=.5+.5*Math.sin(annual*TAU),late=Math.pow(.5+.5*Math.sin(annual*TAU+.35),10);
  const fiberPhase=q*(iteration>=2?245:110)+.9*noise(q*24,v*4,p.seed+19)+.22*noise(q*76,v*20,p.seed+31);
  const fibers=Math.pow(.5+.5*Math.sin(fiberPhase*TAU),10)*(.3+.7*noise(u*95,v*36,p.seed+47));
  const pores=Math.pow(noise(u*200,v*115,p.seed+71),7);
  let tone=.62+.19*early-.25*late+.13*macro-(iteration>=2?.12:.025)*fibers-(iteration>=2?.13:0)*pores;
  if(iteration>=3)tone=.15+.79*tone;
  tone=Math.max(.1,Math.min(.96,tone));
  const a=tone<.5?p.shadow:p.mid,b=tone<.5?p.mid:p.light,t=tone<.5?tone*2:(tone-.5)*2,i=(y*size+x)*3;
  for(let k=0;k<3;k++)data[i+k]=Math.round(mix(a[k],b[k],t));
 }
 return{data,width:size,height:size,channels:3};
}
export const MATERIALS=configurations.map(p=>({...p,generate:(size=1024,iteration=3)=>generate(p,size,iteration)}));
