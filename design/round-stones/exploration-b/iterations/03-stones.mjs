/** Three flat-tone Go-like stone studies on a 96×96 transparent grid.
 * Broad filled surfaces, upper-left light, no strokes or gradients.
 * Clip IDs are scoped per invocation, so matching pairs can share one SVG.
 */
let serial = 0;
const stone = (number, key, label, silhouette, face, light) => ({number,key,label,body(palette){
  const id = `b${number}-face-${++serial}`;
  return `<defs><clipPath id="${id}"><path d="${face}"/></clipPath></defs><path fill="${palette.lo}" d="${silhouette}"/><path fill="${palette.mid}" d="${face}"/><path fill="${palette.hi}" clip-path="url(#${id})" d="${light}"/>`;
}});
export const STONES = [
  stone(5,'flat-lens','Flat lens',
    'M 8,47 C 8,30 26,18 48,18 C 70,18 88,30 88,47 C 88,65 70,78 48,78 C 26,78 8,65 8,47 Z',
    'M 8,45 C 8,29 26,18 48,18 C 69,18 86,29 86,44 C 86,58 69,68 47,68 C 25,68 8,58 8,45 Z',
    'M 0,0 H 96 V 13 L 70,24 C 58,38 42,47 25,50 C 16,51 7,50 0,47 Z'),
  stone(6,'soft-bevel','Soft bevel',
    'M 11,47 C 11,25 27,10 48,10 C 69,10 85,25 85,47 C 85,69 69,86 48,86 C 27,86 11,69 11,47 Z',
    'M 11,44 C 11,24 27,10 48,10 C 68,10 82,24 82,44 C 82,63 67,76 47,76 C 27,76 11,63 11,44 Z',
    'M 0,0 H 96 V 7 L 72,20 C 57,35 43,48 25,52 C 16,54 7,53 0,50 Z'),
  stone(7,'round-cushion','Round cushion',
    'M 8,47 C 8,25 22,12 48,12 C 74,12 88,25 88,47 C 88,72 73,84 48,84 C 23,84 8,72 8,47 Z',
    'M 8,43 C 8,24 23,12 48,12 C 70,12 82,24 82,42 C 82,60 67,72 45,72 C 23,72 8,61 8,43 Z',
    'M 0,0 H 96 V 9 L 68,19 C 64,37 51,50 34,54 C 20,57 8,54 0,49 Z')
];
