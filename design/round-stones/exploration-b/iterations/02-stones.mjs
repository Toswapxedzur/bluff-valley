let serial = 0;
const stone = (number, key, label, silhouette, face, light) => ({number,key,label,body(p){
  const id = `b${number}-${++serial}`;
  return `<defs><clipPath id="${id}"><path d="${face}"/></clipPath></defs><path fill="${p.lo}" d="${silhouette}"/><path fill="${p.mid}" d="${face}"/><path fill="${p.hi}" clip-path="url(#${id})" d="${light}"/>`;
}});
export const STONES = [
  stone(5,'flat-lens','Flat lens',
    'M 8,47 C 8,30 26,18 48,18 C 70,18 88,30 88,47 C 88,65 70,78 48,78 C 26,78 8,65 8,47 Z',
    'M 8,45 C 8,29 26,18 48,18 C 69,18 86,29 86,44 C 86,59 69,69 47,69 C 25,69 8,59 8,45 Z',
    'M 0,0 H 96 V 13 L 70,24 C 58,38 42,47 25,50 C 16,51 7,50 0,47 Z'),
  stone(6,'soft-bevel','Soft bevel',
    'M 11,47 C 11,25 27,10 48,10 C 69,10 85,25 85,47 C 85,69 69,86 48,86 C 27,86 11,69 11,47 Z',
    'M 11,44 C 11,24 27,10 48,10 C 68,10 82,24 82,44 C 82,63 67,76 47,76 C 27,76 11,63 11,44 Z',
    'M 0,0 H 96 V 7 L 72,20 C 56,38 40,50 20,53 L 0,50 Z'),
  stone(7,'round-cushion','Round cushion',
    'M 8,45 C 8,24 24,12 47,12 C 71,12 88,26 88,47 C 88,71 72,84 48,84 C 24,84 8,71 8,45 Z',
    'M 8,43 C 8,24 24,12 47,12 C 67,12 81,24 81,42 C 81,60 66,71 45,71 C 23,71 8,60 8,43 Z',
    'M 0,0 H 96 V 9 L 67,19 C 65,36 51,49 34,53 C 19,57 7,52 0,47 Z')
];
