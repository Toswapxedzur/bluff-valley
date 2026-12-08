// Remaining shared utilities. Fixed warm filled style; 12-unit visual weight on96grid.
// Theme geometry identical; each physical part has exactly one upper-left diagonal split.
import {ICONS,lit,rr,circ,path,poly,band} from './reference-icons.mjs';
import {REVISED,EXTRA_ICONS} from './icons.mjs';
import {REMAINING_ICONS} from './remaining.mjs';
const two=(shape,box=[4,4,92,92])=>lit(shape,box,['var(--ic-a0)','var(--ic-a4)']);
let serial=0;
const cut=(body,holes)=>{const id=`utilCut${++serial}`;return `<mask id="${id}" maskUnits="userSpaceOnUse" x="-10" y="-10" width="116" height="116"><rect x="-10" y="-10" width="116" height="116" fill="white"/><g fill="black">${holes}</g></mask><g mask="url(#${id})">${body}</g>`;};
const find=key=>REVISED.find(i=>i.key===key)?.body||EXTRA_ICONS.find(i=>i.key===key)?.body||REMAINING_ICONS.find(i=>i.key===key)?.body||ICONS.find(i=>i[0]===key)?.[3];
const plus=(cx,cy)=>rr(cx-6,cy-18,12,36,4)+rr(cx-18,cy-6,36,12,4);
const minus=(cx,cy)=>rr(cx-18,cy-6,36,12,4);
const cross=()=>two(path('M18 10 Q21 7 25 11 L48 34 L71 11 Q75 7 79 11 L85 17 Q89 21 85 25 L62 48 L85 71 Q89 75 85 79 L79 85 Q75 89 71 85 L48 62 L25 85 Q21 89 17 85 L11 79 Q7 75 11 71 L34 48 L11 25 Q7 21 11 17 Z'),[8,8,88,88]);
const bust=(cx=29)=>two(circ(cx,25,15),[cx-15,10,cx+15,40])+two(path(`M${cx-24} 87 C${cx-24} 64 ${cx-14} 52 ${cx} 52 C${cx+14} 52 ${cx+24} 64 ${cx+24} 87 Z`),[cx-24,52,cx+24,87]);
const people=()=>two(circ(18,32,12),[6,20,30,44])+two(path('M2 86 C2 62 7 54 18 54 C29 54 34 62 34 86 Z'),[2,54,34,86])+two(circ(43,21,13),[30,8,56,34])+two(path('M29 86 C29 57 33 45 43 45 C53 45 57 57 57 86 Z'),[29,45,57,86]);
const download=(up=false)=>{const arr=up?path('M48 8 Q50 8 53 11 L75 33 Q79 38 74 42 Q70 45 66 41 L55 30 V65 H41 V30 L30 41 Q26 45 22 41 Q18 37 22 33 L43 11 Q46 8 48 8 Z'):path('M41 8 H55 V46 L66 35 Q70 31 74 35 Q78 39 74 43 L53 65 Q48 70 43 65 L22 43 Q18 39 22 35 Q26 31 30 35 L41 46 Z');return two(arr,[20,8,77,69])+two(path('M8 65 H22 V78 H74 V65 H88 V86 Q88 92 82 92 H14 Q8 92 8 86 Z'),[8,65,88,92]);};
function paperclip(){
 const curves=[[[31,30],[31,30],[31,60],[31,60]],[[31,60],[31,78],[63,78],[63,60]],[[63,60],[63,60],[63,24],[63,24]],[[63,24],[63,0],[9,0],[9,24]],[[9,24],[9,24],[9,60],[9,60]],[[9,60],[9,106],[85,106],[85,60]],[[85,60],[85,60],[85,30],[85,30]]];
 const pts=[];
 for(const [a,b,c,d]of curves)for(let i=0;i<=24;i++){if(pts.length&&i===0)continue;const t=i/24,u=1-t;pts.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]);}
 const left=[],right=[];
 for(let i=0;i<pts.length;i++){const p=pts[i],a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;left.push([p[0]-dy/l*7,p[1]+dx/l*7]);right.push([p[0]+dy/l*7,p[1]-dx/l*7]);}
 const f=p=>p.map(v=>v.toFixed(2)).join(' '),outline='M'+left.map(f).join(' L')+' A7 7 0 0 0 '+f(right.at(-1))+' L'+right.reverse().slice(1).map(f).join(' L')+' A7 7 0 0 0 '+f(left[0])+' Z';
 return two(path(outline).replace('<path ', '<path transform="translate(48 48) rotate(25) scale(.78) translate(-47 -49)" '),[2,2,94,94]);
}
export const UTILITY_ICONS=[
 ['accept','Accept',()=>find('check')()],
 ['decline','Decline',cross],
 ['friend-remove','Remove friend',()=>bust()+two(minus(76,45),[58,39,94,51])],
 ['group-add','Add group',()=>people()+two(plus(77,57),[59,39,95,75])],
 ['group-leave','Leave group',()=>people()+two(path('M65 42 H78 V31 L95 48 L78 65 V54 H65 Z'),[65,31,95,65])],
 ['group-remove','Remove group',()=>people()+two(minus(77,57),[59,51,95,63])],
 ['search','Search',()=>cut(two(circ(39,39,29),[10,10,68,68]),circ(39,39,16))+two(rr(66,53,14,38,7).replace('<rect ','<rect transform="rotate(-45 73 72)" '),[54,54,91,91])],
 ['edit','Edit',()=>two(path('M16 60 L59 17 Q65 11 71 17 L80 26 Q86 32 80 38 L37 81 L12 86 Z'),[12,13,84,86])],
 ['save','Save',()=>cut(two(path('M16 8 H68 L88 28 V81 Q88 88 81 88 H15 Q8 88 8 81 V16 Q8 8 16 8 Z'),[8,8,88,88]),rr(24,8,36,25,4)+rr(25,53,46,35,4))],
 ['delete','Delete',()=>cut(two(path('M18 30 H78 L73 82 Q72 90 64 90 H32 Q24 90 23 82 Z'),[18,30,78,90]),rr(31,42,12,34,4)+rr(53,42,12,34,4))+two(rr(8,16,80,12,5)+rr(35,5,26,18,5),[8,5,88,28])],
 ['upload','Upload',()=>download(true)],
 ['download','Download',()=>download(false)],
 ['close','Close',cross],
 ['profile','Profile',()=>two(circ(48,24,18),[30,6,66,42])+two(path('M10 88 C10 63 26 52 48 52 C70 52 86 63 86 88 Z'),[10,52,86,88])],
 ['stats','Statistics',()=>two(rr(8,55,20,33,5),[8,55,28,88])+two(rr(38,32,20,56,5),[38,32,58,88])+two(rr(68,8,20,80,5),[68,8,88,88])],
 ['attachment','Attachment',()=>paperclip()],
 ['claim','Claim',()=>cut(two(rr(12,38,72,51,6),[12,38,84,89])+two(rr(5,24,86,17,5),[5,24,91,41]),rr(42,24,12,68))+two(path('M42 25 C15 28 9 9 24 5 C37 1 46 15 48 23 C50 15 59 1 72 5 C87 9 81 28 54 25 Z'),[17,4,79,28])],
 ['menu','Menu',()=>[16,42,68].map(y=>two(rr(8,y,80,12,5),[8,y,88,y+12])).join('')],
 ['table-add','New table',()=>two('<ellipse cx="35" cy="32" rx="31" ry="18"/>',[4,14,66,50])+two(rr(11,44,12,40,4)+rr(47,44,12,40,4),[11,44,59,84])+two(plus(77,64),[59,46,95,82])],
 ['quick-play','Quick play',()=>find('play')()],
 ['join','Join',()=>two(path('M52 8 H84 Q90 8 90 14 V82 Q90 88 84 88 H52 V74 H76 V22 H52 Z'),[52,8,90,88])+two(path('M8 40 H38 V26 L64 48 L38 70 V56 H8 Z'),[8,26,64,70])],
 ['watch','Watch',()=>cut(two(path('M5 44 Q48 -20 91 44 Q94 48 91 52 Q48 116 5 52 Q2 48 5 44 Z'),[3,12,93,84]),path('M20 48 Q48 0 76 48 Q48 96 20 48 Z'))+two(circ(48,48,12),[36,36,60,60])],
 ['register','Register',()=>find('waitlist-join')()],
 ['loading','Loading',()=>find('spin')()],
 ['reset','Reset',()=>find('spin')()],
 ['filter','Filter',()=>two(path('M10 10 H86 Q92 10 88 17 L57 54 V82 Q57 87 52 89 L39 94 V54 L8 17 Q4 10 10 10 Z'),[6,10,90,94])]
].map(([key,label,body])=>({key,label,body}));
