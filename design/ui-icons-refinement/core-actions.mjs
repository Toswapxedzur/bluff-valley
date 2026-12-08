// Additional gameplay/shared actions: clear silhouettes in the selected two-tone family.
import {lit,rr,circ,path,poly} from './reference-icons.mjs';
const two=(shape,box=[4,4,92,92])=>lit(shape,box,['var(--ic-a0)','var(--ic-a4)']);
let serial=0;
const cut=(body,holes)=>{const id=`coreCut${++serial}`;return `<mask id="${id}"><rect width="96" height="96" fill="white"/><g fill="black">${holes}</g></mask><g mask="url(#${id})">${body}</g>`};
function chip(cx,cy,r=24){
 const x=cx-r,w=r*2;
 const side=path(`M${x} ${cy} V${cy+8} C${x} ${cy+28} ${x+w} ${cy+28} ${x+w} ${cy+8} V${cy} Z`);
 const face=`<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r*.72}"/>`;
 return cut(two(side,[x,cy,x+w,cy+22])+two(face,[x,cy-r*.72,x+w,cy+r*.72]),rr(cx-5,cy-r*.72-3,10,12,3)+rr(cx-5,cy+13,10,14,3)+rr(x-3,cy-5,12,10,3)+rr(x+w-9,cy-5,12,10,3));
}
export const CORE_ACTION_ICONS=[
 {key:'double',label:'Double',body:()=>chip(31,36,27)+chip(65,61,27)},
 {key:'surrender',label:'Surrender',body:()=>two(rr(12,8,14,82,6),[12,8,26,90])+two(path('M26 12 C46 0 65 28 88 13 V57 C65 72 46 44 26 56 Z'),[26,6,88,64])},
 {key:'send',label:'Send',body:()=>two(poly([[7,39],[89,8],[47,57]]),[7,8,89,57])+two(poly([[89,8],[61,88],[47,57]]),[47,8,89,88])},
 {key:'bet',label:'Bet / Ante',body:()=>chip(29,57)+two(path('M69 9 H83 V38 H95 L76 63 L57 38 H69 Z'),[57,9,95,63])},
 {key:'replay',label:'Replay',body:()=>two(path('M79.1 69.8 A38 38 0 1 1 74.9 21.1 L78 9 L90 40 Q91 43 88 43 L55 33 L66.4 29.6 A26 26 0 1 0 69.3 62.9 Z').replace('<path ','<path transform="translate(96 0) scale(-1 1)" '),[6,9,90,86])}
];
