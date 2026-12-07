// Review proposal only: original numbering, source set untouched.
import {ICONS,lit,rr,circ,poly,path,bar,band} from './reference-icons.mjs';
const tones=['var(--ic-a0)','var(--ic-a4)'];
const two=(shape,box=[4,4,92,92])=>lit(shape,box,tones);
let uid=0;
const cut=(body,holes)=>{const id=`refine-${++uid}`;return `<mask id="${id}"><rect width="96" height="96" fill="white"/><g fill="black">${holes}</g></mask><g mask="url(#${id})">${body}</g>`};
const ray=(a)=>rr(42,3,12,16,5).replace('<rect ',`<rect transform="rotate(${a} 48 48)" `);
const capsule=(x,y,w,h,angle=0)=>rr(x,y,w,h,w/2).replace('<rect ',`<rect transform="rotate(${angle} ${x+w/2} ${y+h/2})" `);
const plus=(x,y)=>rr(x-7,y-22,14,44,5)+rr(x-22,y-7,44,14,5);
const tick=(x=0,y=0)=>path(`M${8+x} ${38+y} Q${3+x} ${32+y} ${9+x} ${27+y} Q${14+x} ${23+y} ${19+x} ${29+y} L${29+x} ${40+y} L${55+x} ${10+y} Q${60+x} ${5+y} ${65+x} ${10+y} Q${70+x} ${15+y} ${65+x} ${21+y} L${35+x} ${57+y} Q${30+x} ${63+y} ${24+x} ${57+y} Z`);
const handset=path('M17 9 Q10 8 9 16 C5 40 23 72 52 84 Q66 91 77 87 Q83 84 83 78 L81 66 Q80 60 73 60 L59 59 Q53 59 51 65 L48 72 C39 61 30 48 27 35 L30 34 Q36 32 35 26 L32 14 Q31 8 24 9 Z');
const hung=path('M8 48 C25 26 71 26 88 48 Q92 53 88 59 L81 70 Q77 76 71 72 L61 66 Q56 63 59 57 L61 46 Q48 37 35 46 L37 57 Q40 63 35 66 L25 72 Q19 76 15 70 L8 59 Q4 53 8 48 Z');
const bust=()=>two(circ(27,26,15),[12,11,42,41])+two(path('M5 87 C5 64 13 52 27 52 C41 52 49 64 49 87 Z'),[5,52,49,87]);
const revised={
 'sound-off':()=>two(rr(12,34,20,28,3)+poly([[28,34],[52,14],[56,16],[56,80],[52,82],[28,62]]),[12,14,56,82])+two(capsule(72,28,12,40,-36),[60,27,96,70]),
 'sun':()=>{let rays='';for(let i=0;i<8;i++)rays+=ray(i*45);return two(rays,[3,3,93,93])+two(circ(48,48,18),[30,30,66,66]);},
 'mic-off':()=>ICONS.find(i=>i[0]==='mic')[3]()+two(capsule(42,-6,12,108,-45),[4,4,92,92]),
 'phone':()=>two(handset,[6,8,85,89]),
 'hang-up':()=>two(hung,[4,29,92,76]),
 'chat':()=>cut(two(path('M28 10 H68 Q90 10 90 32 V48 Q90 70 68 70 H40 L12 90 L18 66 Q6 61 6 48 V32 Q6 10 28 10 Z'),[6,10,90,90]),circ(28,40,7.5)+circ(48,40,7.5)+circ(68,40,7.5)),
 'trophy':()=>cut(two(path('M5 10 H91 V29 Q91 53 68 56 Q60 64 54 65 V74 H65 Q70 74 72 80 L75 90 H21 L24 80 Q26 74 31 74 H42 V65 Q36 64 28 56 Q5 53 5 29 Z'),[8,10,88,90]),path('M16 21 H31 V44 Q16 41 16 27 Z M65 21 H80 V27 Q80 41 65 44 Z')),
 'medal':()=>two(poly([[14,4],[34,4],[48,28],[62,4],[82,4],[60,40],[36,40]]),[18,4,78,40])+cut(two(circ(48,65,27),[21,38,75,92]),poly([[48,46],[66,65],[48,84],[30,65]])),
 'lock':()=>two(band(48,40,15,27,180,360)+rr(21,38,12,12)+rr(63,38,12,12),[21,13,75,50])+cut(two(rr(12,46,72,46,10),[12,46,84,92]),path('M48 54 A10 10 0 0 1 54 72 V84 H42 V72 A10 10 0 0 1 48 54 Z')),
 'friend-add':()=>bust()+two(plus(74,45),[52,23,96,67]),
 'friend-ok':()=>bust()+two(path('M56 42 L66 52 L85 29 Q89 24 94 29 Q98 33 94 38 L72 65 Q67 70 62 65 L47 50 Z'),[47,25,96,68]),
 'transfer':()=>cut(two(path('M4 48 V62 C4 79 56 79 56 62 V48 Z'),[4,48,56,76])+two('<ellipse cx="30" cy="48" rx="26" ry="21"/>',[4,27,56,69]),rr(24,24,12,14,3)+rr(24,60,12,20,3)+rr(0,42,12,12,3)+rr(48,42,12,12,3))+two(poly([[62,40],[77,40],[77,28],[96,48],[77,68],[77,56],[62,56]]),[62,28,96,68])
};
export const REVISED=ICONS.flatMap(([key,label,,body],i)=>revised[key]?[{number:i+1,key,label,body:revised[key],old:body}]:[]);
export const EXTRA_ICONS=[
 ['fold','Fold',()=>two(path('M17 16 H44 Q50 16 50 22 V74 Q50 80 44 80 H17 Q11 80 11 74 V22 Q11 16 17 16 Z'),[11,16,50,80])+two(poly([[60,24],[92,48],[60,72],[60,57],[38,57],[38,39],[60,39]]),[38,24,92,72])],
 ['check','Check',()=>two(tick(10,12),[13,18,78,77])],
 ['call-bet','Call bet',()=>two(rr(8,14,80,22,7),[8,14,88,36])+two(rr(8,60,80,22,7),[8,60,88,82])],
 ['raise','Raise',()=>two(path('M48 9 Q51 9 54 12 L85 43 Q91 49 84 55 Q79 59 73 54 L57 38 V81 Q57 88 48 88 Q39 88 39 81 V38 L23 54 Q17 60 11 54 Q5 48 11 42 L42 12 Q45 9 48 9 Z'),[8,9,88,88])],
 ['all-in','All in',()=>{
   // One recognizable casino chip, matching Rebuy/Chips sent; shallow physical rim.
   const side=path('M10 44 V56 C10 82 86 82 86 56 V44 Z');
   const face='<ellipse cx="48" cy="44" rx="38" ry="29"/>';
   return cut(two(side,[10,44,86,76])+two(face,[10,15,86,73]),rr(41,12,14,17,4)+rr(41,62,14,21,4)+rr(5,37,18,14,4)+rr(73,37,18,14,4));
 }],
 ['history','History',()=>cut(two(circ(48,48,39),[9,9,87,87]),circ(48,48,25))+two(rr(42,25,12,27,5)+rr(43,45,23,12,5),[42,25,66,57])],
 ['help','Help',()=>{
   // Offset one centreline by7units on each side: constant14-unit weight.
   const curves=[[[28,28],[28,8],[70,8],[70,28]],[[70,28],[70,43],[48,44],[48,59]]];
   const left=[],right=[];
   for(const [a,b,c,d]of curves)for(let i=0;i<=32;i++){
     if(left.length&&i===0)continue;
     const t=i/32,u=1-t;
     const x=u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0];
     const y=u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1];
     const dx=3*u*u*(b[0]-a[0])+6*u*t*(c[0]-b[0])+3*t*t*(d[0]-c[0]);
     const dy=3*u*u*(b[1]-a[1])+6*u*t*(c[1]-b[1])+3*t*t*(d[1]-c[1]);
     const l=Math.hypot(dx,dy),nx=-dy/l*7,ny=dx/l*7;
     left.push([x+nx,y+ny]);right.push([x-nx,y-ny]);
   }
   const pt=p=>p.map(v=>v.toFixed(2)).join(' ');
   const outline='M'+left.map(pt).join(' L')+' A7 7 0 0 0 '+pt(right.at(-1))+' L'+right.reverse().slice(1).map(pt).join(' L')+' A7 7 0 0 0 '+pt(left[0])+' Z';
   return two(path(outline),[21,6,77,66])+two(circ(48,81,7),[41,74,55,88]);
 }]
].map(([key,label,body],i)=>({number:34+i,key,label,body}));
