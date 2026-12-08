// Design-only revisions: original numbers62,70,72. No runtime integration.
// 96-unit grid,14-unit table posts; bright/dark theme families remain unchanged.
import {lit,rr,path} from '../reference-icons.mjs';
const two=(shape,box,tones=['var(--ic-a0)','var(--ic-a4)'])=>lit(shape,box,tones);
let id=0;
const cut=(body,holes)=>{const key=`reworkMask${++id}`;return `<mask id="${key}" maskUnits="userSpaceOnUse" x="0" y="0" width="96" height="96"><rect width="96" height="96" fill="white"/><g fill="black">${holes}</g></mask><g mask="url(#${key})">${body}</g>`};
export function revisions(version=4){return [
 {number:72,key:'table-add',label:'New table',body:()=>{
  const wide=version===1?12:14;
  // Single central pedestal and broad foot overlap; the tabletop is drawn above the post.
  if(version>=4)return two(rr(24,32,14,50,5),[24,32,38,82])+two(rr(11,76,40,12,6),[11,76,51,88])+
   two('<ellipse cx="31" cy="30" rx="30" ry="18"/>',[1,12,61,48])+
   two(rr(73,49,12,34,4)+rr(62,60,34,12,4),[62,49,96,83]);
  // Earlier connected two-post exploration is retained for comparison.
  return two(rr(11,29,wide,55,5),[11,29,11+wide,84])+two(rr(41,29,wide,55,5),[41,29,41+wide,84])+
   two('<ellipse cx="31" cy="30" rx="30" ry="18"/>',[1,12,61,48])+
   two(rr(73,49,12,34,4)+rr(62,60,34,12,4),[62,49,96,83]);
 }},
 {number:70,key:'claim',label:'Claim',body:()=>{
  const bow=version===1?path('M42 25 C15 28 9 9 24 5 C37 1 46 15 48 23 C50 15 59 1 72 5 C87 9 81 28 54 25 Z'):
   version===2?path('M47 28 C32 28 18 25 16 15 C14 7 20 3 27 6 C37 9 44 18 48 25 C52 18 59 9 69 6 C76 3 82 7 80 15 C78 25 64 28 49 28 Z'):
   path('M47 28 C31 28 17 25 16 15 C15 7 21 4 28 7 C38 11 44 19 48 25 C52 19 58 11 68 7 C75 4 81 7 80 15 C79 25 65 28 49 28 Z');
  // The old negative centre stripe is gone: the present stays one broad solid body.
  return two(rr(12,40,72,49,6),[12,40,84,89])+two(rr(5,28,86,16,5),[5,28,91,44])+two(bow.replace('<path ', '<path transform="translate(0 2)" '),[16,6,80,30]);
 }},
 {number:62,key:'save',label:'Save',body:()=>{
  const shell=path('M16 8 H68 L88 28 V80 Q88 88 80 88 H16 Q8 88 8 80 V16 Q8 8 16 8 Z');
  // Both recesses are enclosed; a continuous substantial perimeter replaces the cut-open corners.
  const upper=version===1?rr(28,20,32,16,3):rr(28,20,30,16,3);
  const lower=version>=3?rr(26,56,44,18,3):rr(26,54,44,20,3);
  return cut(two(shell,[8,8,88,88]),upper+lower);
 }}
]}
