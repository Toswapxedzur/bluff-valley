let instance=0;
const stone=(number,key,label,shape,mid,hi)=>({number,key,label,body(p){const id=`c${number}-${++instance}`;return `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${id})"><path fill="${p.lo}" d="${shape}"/><path fill="${p.mid}" d="${mid}"/><path fill="${p.hi}" d="${hi}"/></g>`;}});
export const STONES=[
 stone(8,'crescent-dome','Crescent dome',
 'M48 10C70 10 86 26 86 48C86 69 70 86 48 86C26 86 10 69 10 48C10 26 26 10 48 10Z',
 'M0 0H96V39C83 57 67 70 47 75C30 79 15 72 0 60Z',
 'M0 0H67C46 18 30 31 25 48C23 55 23 61 24 67C10 59 0 38 0 0Z'),
 stone(9,'swept-crown','Swept crown',
 'M48 11C71 11 87 28 87 49C87 70 69 85 48 85C26 85 9 70 9 49C9 27 26 11 48 11Z',
 'M0 0H96V32C78 40 73 61 52 72C35 81 15 75 0 64Z',
 'M0 0H96V15C77 19 66 35 48 41C32 47 17 46 0 41Z'),
 stone(10,'raised-lens','Raised lens',
 'M48 9C70 9 85 26 85 48C85 70 69 87 48 87C27 87 11 70 11 48C11 26 26 9 48 9Z',
 'M0 0H96V49C85 57 73 66 58 70C36 76 16 65 0 53Z',
 'M0 0H96V21C76 19 63 27 49 33C33 40 22 43 7 41Z')
];
