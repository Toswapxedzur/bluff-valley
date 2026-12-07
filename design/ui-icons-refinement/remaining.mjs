// Remaining Table/Casino controls in the selected warm, substantial two-tone style.
import {ICONS,lit,rr,path,poly} from './reference-icons.mjs';
import {REVISED} from './icons.mjs';
const two=(shape,box=[4,4,92,92])=>lit(shape,box,['var(--ic-a0)','var(--ic-a4)']);
const plus=(x,y)=>rr(x-6,y-18,12,36,4)+rr(x-18,y-6,36,12,4);
const list=()=>[[15,38],[42,38],[69,30]].map(([y,w])=>two(rr(8,y,w,12,5),[8,y,8+w,y+12])).join("");
const find=key=>(REVISED.find(i=>i.key===key)?.body||ICONS.find(i=>i[0]===key)[3]);
const spin=()=>two(path('M79.1 69.8 A38 38 0 1 1 74.9 21.1 L78 9 L90 40 Q91 43 88 43 L55 33 L63.6 32.4 A22 22 0 1 0 66 60.6 Z'),[10,9,90,86]);
export const REMAINING_ICONS=[
 ['clear','Clear',()=>two(path('M42 12 Q47 7 52 12 L88 43 Q93 48 88 53 L59 84 Q56 87 51 87 H33 Q29 87 26 84 L9 69 Q4 64 9 59 Z'),[5,7,92,87])],
 ['skip','Skip',()=>find('step')()],
 ['spin','Spin',spin],
 ['hit','Hit',()=>two(rr(5,12,43,72,8),[5,12,48,84])+two(plus(76,48),[58,30,94,66])],
 ['hold','Blackjack Stand',()=>two(path('M18 43 V27 Q18 20 24 20 Q30 20 30 27 V41 H38 V15 Q38 8 44 8 Q50 8 50 15 V40 H58 V11 Q58 4 64 4 Q70 4 70 11 V41 H78 V24 Q78 17 84 17 Q90 17 90 24 V62 Q90 89 59 91 Q40 91 28 74 L8 53 Q2 46 9 41 Q15 37 21 44 L26 49 Z'),[4,4,90,91])],
 ['waitlist-join','Join waitlist',()=>list()+two(plus(76,55),[58,37,94,73])],
 ['waitlist-leave','Leave waitlist',()=>list()+two(rr(58,49,36,12,4),[58,49,94,61])],
 ['invite','Invite',()=>find('friend-add')()]
].map(([key,label,body],i)=>({number:41+i,key,label,body}));
