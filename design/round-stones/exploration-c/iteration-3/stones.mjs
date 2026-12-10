let instance=0;
const stone=(number,key,label,shape,mid,hi)=>({number,key,label,body(p){const id=`c${number}-${++instance}`;return `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${id})"><path fill="${p.lo}" d="${shape}"/><path fill="${p.mid}" d="${mid}"/><path fill="${p.hi}" d="${hi}"/></g>`;}});
export const STONES=[
 stone(8,'crescent-dome','Crescent dome',
 'M48 10C70 10 86 26 86 48C86 69 70 86 48 86C26 86 10 69 10 48C10 26 26 10 48 10Z',
 'M0 0H96V38C82 56 66 69 47 73C29 77 14 70 0 58Z',
 'M0 0H67C46 18 31 30 26 47C24 54 24 60 25 65C11 58 0 38 0 0Z'),
 stone(9,'swept-crown','Swept crown',
 'M48 11C71 11 87 28 87 49C87 70 69 85 48 85C26 85 9 70 9 49C9 27 26 11 48 11Z',
 'M0 0H96V32C78 40 73 61 52 72C35 81 15 75 0 64Z',
 'M0 0H96V15C77 19 66 35 48 41C32 47 17 46 0 41Z'),
 stone(10,'raised-lens','Raised lens',
 'M48 12C70 12 87 28 87 48C87 69 70 84 48 84C26 84 9 69 9 48C9 28 26 12 48 12Z',
 'M0 0H96V51C82 61 64 72 46 72C27 72 12 63 0 51Z',
 'M0 0H96V13C78 16 75 38 58 49C42 59 22 55 0 45Z')
];
