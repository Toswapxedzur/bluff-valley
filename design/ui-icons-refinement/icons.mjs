// Review proposal only: original numbering, source set untouched.
import {ICONS,lit,rr,circ,poly,path,bar,band} from './reference-icons.mjs';
const tones=['var(--ic-a0)','var(--ic-a4)'];
const two=(shape,box=[4,4,92,92])=>lit(shape,box,tones);
let uid=0;
const cut=(body,holes)=>{const id=`refine-${++uid}`;return `<mask id="${id}"><rect width="96" height="96" fill="white"/><g fill="black">${holes}</g></mask><g mask="url(#${id})">${body}</g>`};
const ray=(a)=>rr(42,3,12,16,5).replace('<rect ',`<rect transform="rotate(${a} 48 48)" `);
const plus=(x,y)=>rr(x-7,y-22,14,44,5)+rr(x-22,y-7,44,14,5);
const tick=(x=0,y=0)=>path(`M${8+x} ${38+y} Q${3+x} ${32+y} ${9+x} ${27+y} Q${14+x} ${23+y} ${19+x} ${29+y} L${29+x} ${40+y} L${55+x} ${10+y} Q${60+x} ${5+y} ${65+x} ${10+y} Q${70+x} ${15+y} ${65+x} ${21+y} L${35+x} ${57+y} Q${30+x} ${63+y} ${24+x} ${57+y} Z`);
const handset=path('M17 9 Q10 8 9 16 C5 40 23 72 52 84 Q66 91 77 87 Q83 84 83 78 L81 66 Q80 60 73 60 L59 59 Q53 59 51 65 L48 72 C33 64 23 52 20 38 L30 34 Q36 32 35 26 L32 14 Q31 8 24 9 Z');
const hung=path('M8 48 C25 26 71 26 88 48 Q92 53 88 59 L81 70 Q77 76 71 72 L61 66 Q56 63 59 57 L61 51 Q48 47 35 51 L37 57 Q40 63 35 66 L25 72 Q19 76 15 70 L8 59 Q4 53 8 48 Z');
const bust=()=>two(circ(27,26,15),[12,11,42,41])+two(path('M5 87 C5 64 13 52 27 52 C41 52 49 64 49 87 Z'),[5,52,49,87]);
const revised={
 'sound-off':()=>two(rr(12,34,20,28,3)+poly([[28,34],[52,14],[56,16],[56,80],[52,82],[28,62]]),[12,14,56,82])+two(bar(68,34,88,62,12),[62,28,94,68]),
 'sun':()=>{let rays='';for(let i=0;i<8;i++)rays+=ray(i*45);return two(rays,[3,3,93,93])+two(circ(48,48,18),[30,30,66,66]);},
 'mic-off':()=>ICONS.find(i=>i[0]==='mic')[3]()+two(bar(10,10,86,86,12),[4,4,92,92]),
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
 ['all-in','All in',()=>[69,43,17].map(y=>lit(path(`M12 ${y} V${y+9} C12 ${y+24} 84 ${y+24} 84 ${y+9} V${y} Z`),[12,y,84,y+21],['var(--ic-a3)','var(--ic-a4)'])+lit(`<ellipse cx="48" cy="${y}" rx="36" ry="10"/>`,[12,y-10,84,y+10],['var(--ic-a0)','var(--ic-a2)'])).join('')],
 ['history','History',()=>cut(two(circ(48,48,39),[9,9,87,87]),circ(48,48,25))+two(rr(42,25,12,27,5)+rr(43,45,23,12,5),[42,25,66,57])],
 ['help','Help',()=>two(path('M28 24 C28 6 69 6 71 27 C73 43 55 46 55 58 H41 C41 38 57 37 57 27 C57 19 42 18 42 26 Z'),[28,8,72,58])+two(circ(48,78,8),[40,70,56,86])]
].map(([key,label,body],i)=>({number:34+i,key,label,body}));
