let serial = 0;
const stone = (number, key, label, silhouette, face, light) => ({number,key,label,body(p){
  const id = `b${number}-${++serial}`;
  return `<defs><clipPath id="${id}"><path d="${face}"/></clipPath></defs><path fill="${p.lo}" d="${silhouette}"/><path fill="${p.mid}" d="${face}"/><path fill="${p.hi}" clip-path="url(#${id})" d="${light}"/>`;
}});
export const STONES = [
  stone(5,'flat-lens','Flat lens',
    'M 9,48 C 9,29 26,15 48,15 C 70,15 87,29 87,48 C 87,67 70,81 48,81 C 26,81 9,67 9,48 Z',
    'M 9,46 C 9,28 26,15 48,15 C 69,15 85,28 85,45 C 85,61 69,73 47,73 C 25,73 9,61 9,46 Z',
    'M 0,0 H 90 L 70,23 C 58,37 43,49 27,52 C 19,54 11,53 0,49 Z'),
  stone(6,'soft-bevel','Soft bevel',
    'M 11,46 C 11,24 27,10 48,10 C 70,10 85,26 85,48 C 85,71 70,86 48,86 C 26,86 11,69 11,46 Z',
    'M 11,44 C 11,24 27,10 48,10 C 68,10 82,25 82,44 C 82,63 68,77 47,77 C 26,77 11,63 11,44 Z',
    'M 0,0 H 90 L 67,22 C 61,37 47,48 30,52 C 18,55 8,53 0,48 Z'),
  stone(7,'round-cushion','Round cushion',
    'M 9,45 C 9,23 24,9 47,9 C 71,9 87,25 87,48 C 87,73 72,87 48,87 C 24,87 9,72 9,45 Z',
    'M 9,43 C 9,22 25,9 47,9 C 68,9 82,23 82,43 C 82,62 67,75 46,75 C 24,75 9,62 9,43 Z',
    'M 0,0 H 90 L 61,17 C 60,32 48,47 33,52 C 18,57 6,52 0,47 Z')
];
