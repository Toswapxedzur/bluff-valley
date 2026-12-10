let instance=0;
const stone=(number,key,label,shape,mid,hi)=>({number,key,label,body(p){const id=`c${number}-${++instance}`;return `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${id})"><path fill="${p.lo}" d="${shape}"/><path fill="${p.mid}" d="${mid}"/><path fill="${p.hi}" d="${hi}"/></g>`;}});
export const STONES=[
 stone(8,'crescent-dome','Crescent dome',
 'M48 10C70 10 86 26 86 48C86 69 70 86 48 86C26 86 10 69 10 48C10 26 26 10 48 10Z',
 'M0 0H96V39C83 57 67 70 47 75C30 79 15 72 0 60Z',
 'M0 0H77C67 18 46 24 34 36C23 47 21 57 20 66C9 57 0 38 0 0Z'),
 stone(9,'swept-crown','Swept crown',
 'M48 11C71 11 87 28 87 49C87 70 69 85 48 85C26 85 9 70 9 49C9 27 26 11 48 11Z',
 'M0 0H96V27C81 35 73 54 57 65C40 77 17 80 0 66Z',
 'M0 0H85V16C64 15 45 24 30 40C22 49 18 60 17 69C5 60 0 39 0 0Z'),
 stone(10,'raised-lens','Raised lens',
 'M48 9C70 9 85 26 85 48C85 70 69 87 48 87C27 87 11 70 11 48C11 26 26 9 48 9Z',
 'M0 0H96V49C85 57 73 66 58 70C36 76 16 65 0 53Z',
 'M0 0H96V20C76 18 65 26 49 34C34 42 22 47 7 45Z')
];
