// New table actions, on the original 96 × 96 grid.
// Fixed style: two warm theme tones per physical part, one upper-left diagonal;
// no decorative outlines. Main unit 12; inspect at 18 and 24 px.
// Three editable iterations and the open-metaphor sketches are retained below.
import { lit, rr, circ, poly, path, bar, band } from './reference-icons.mjs';

const T = ['var(--ic-a0)', 'var(--ic-a4)'];
const two = (shape, box, options) => lit(shape, box, T, options);
let serial = 0;
const cut = (body, holes) => {
  const id = `tableCut${++serial}`;
  return `<mask id="${id}" maskUnits="userSpaceOnUse" x="-10" y="-10" width="116" height="116"><rect x="-10" y="-10" width="116" height="116" fill="white"/><g fill="black">${holes}</g></mask><g mask="url(#${id})">${body}</g>`;
};
const arrowRight = (x, y, w, h, stem = 14) => path(`M${x} ${y + (h-stem)/2} H${x+w-h/2} V${y} L${x+w} ${y+h/2} L${x+w-h/2} ${y+h} V${y+(h+stem)/2} H${x} Z`);
const plus = (cx, cy, span = 32, unit = 12) => rr(cx-unit/2,cy-span/2,unit,span,3)+rr(cx-span/2,cy-unit/2,span,unit,3);

function exit(version) {
  // An open doorway is functional object geometry, rather than a surrounding border.
  const v = version === 1;
  const frame = path(v ? 'M8 12 H44 V24 H22 V72 H44 V84 H8 Z' : 'M8 10 Q8 6 12 6 H44 V20 H22 V76 H44 V90 H12 Q8 90 8 86 Z');
  const shape = v ? arrowRight(34,28,54,40,12) : arrowRight(34,24,58,48,14);
  return two(frame,[8,v?12:6,44,v?84:90])+two(shape,[34,v?28:24,v?88:92,v?68:72]);
}

function mug(version) {
  const v = version === 1;
  const handle = cut(two(circ(67,v?51:52,v?19:21),[46,31,88,73]),circ(68,v?51:52,v?8:10));
  const body = two(path(v ? 'M8 28 H62 V68 Q62 82 48 82 H22 Q8 82 8 68 Z' : 'M8 26 H62 V66 Q62 84 44 84 H26 Q8 84 8 66 Z'),[8,v?28:26,62,v?82:84]);
  return handle + body;
}

function returnArrow(version) {
  if (version === 1) return two(path('M48 8 L20 34 L48 60 V42 H61 Q74 42 74 55 Q74 70 59 70 H36 V84 H59 Q90 84 90 55 Q90 28 61 28 H48 Z'),[20,8,90,84]);
  // The 32-high arrowhead stays uncompressed; the broad open centre survives 18 px.
  return two(path('M38 8 L8 36 L38 64 V44 H59 Q76 44 76 61 Q76 78 59 78 H36 V92 H59 Q90 92 90 61 Q90 30 59 30 H38 Z'),[8,8,90,92]);
}

function chip(cx, y, width = 52, version = 1) {
  const x=cx-width/2, h=version===1?18:20;
  const side=path(`M${x} ${y} V${y+12} C${x} ${y+25} ${x+width} ${y+25} ${x+width} ${y+12} V${y} Z`);
  const face=`<ellipse cx="${cx}" cy="${y}" rx="${width/2}" ry="${h/2}"/>`;
  const outer=two(side,[x,y,x+width,y+22],{k:-.35})+two(face,[x,y-h/2,x+width,y+h/2]);
  // Broad edge spots are physical chip markings; no centre hole, roulette-ring appearance,
  // or small cross. Their opening is 10 grid units.
  return cut(outer,rr(x+9,y-9,10,11,2)+rr(x+width-19,y-9,10,11,2));
}

function rebuy(version) {
  if(version===1) return chip(31,57,50,1)+two(plus(77,38,30,12),[62,23,92,53]);
  if(version===2 || version===3) {
    const side=path('M4 55 V67 C4 88 68 88 68 67 V55 Z');
    const face='<ellipse cx="36" cy="55" rx="32" ry="21"/>';
    const body=two(side,[4,55,68,83],{k:-.25})+two(face,[4,34,68,76]);
    // Final pass opens the front spot through the cylinder edge. The previous
    // enclosed slot looked like an unexplained hole rather than a rim marking.
    return cut(body,rr(30,31,12,13,3)+rr(30,67,12,version===2?13:24,3)+rr(0,49,13,12,3)+rr(59,49,13,12,3))+two(plus(77,24,32,12),[61,8,93,40]);
  }
}

function robot(add, version) {
  const head=version===1?rr(4,26,52,54,10):rr(2,28,50,52,10);
  const eyes=version===1?circ(20,46,5)+circ(40,46,5):rr(12,40,10,10,3)+rr(32,40,10,10,3);
  const mouth=version===1?rr(19,64,22,8,3):rr(16,60,22,10,3);
  const antenna=version===1?rr(24,10,12,20,5):rr(21,10,12,20,5);
  const headMarkup=cut(two(head,version===1?[4,26,56,80]:[2,28,52,80]),eyes+mouth);
  const modifier = add ? plus(78,52,version===1?28:32,12) : rr(62,46,32,12,3);
  return two(antenna,version===1?[24,10,36,30]:[21,10,33,30])+headMarkup+two(modifier,[62,36,94,68]);
}

const entries = (version) => [
  ['stand','Stand',()=>exit(version)],
  ['sit-out','Sit out',()=>mug(version)],
  ['sit-back','Sit back',()=>returnArrow(version)],
  ['rebuy','Rebuy',()=>rebuy(version)],
  ['add-bot','Add bot',()=>robot(true,version)],
  ['remove-bot','Remove bot',()=>robot(false,version)],
];

export const TABLE_ADDITION_DRAFTS = [entries(1),entries(2),entries(3)];
export const NEW_ICONS = TABLE_ADDITION_DRAFTS[2];

// Cheap, equally legible alternatives for ambiguous action metaphors. These are
// local proposals, not owner selections. Coffee/return keep their table meaning
// through the visible labels; pause/play provide the most literal resume pair.
export const TABLE_ADDITION_ALTERNATIVES = [
  ['stand-chair','Stand / chair',()=>two(rr(14,40,58,16,5)+rr(20,56,12,32,4)+rr(54,56,12,32,4)+rr(14,10,14,38,5),[14,10,72,88])+two(path('M64 4 L88 30 H74 V46 H60 V30 H46 Z'),[46,4,88,46])],
  ['sit-out-pause','Sit out / pause',()=>two(rr(18,12,22,72,5),[18,12,40,84])+two(rr(56,12,22,72,5),[56,12,78,84])],
  ['sit-back-play','Sit back / play',()=>two(path('M24 10 Q20 8 20 14 V82 Q20 88 25 85 L82 51 Q87 48 82 45 Z'),[20,10,86,86])],
  ['rebuy-arrow','Rebuy / top up',()=>chip(36,67,58,2)+two(path('M72 8 L94 36 H80 V62 H64 V36 H50 Z'),[50,8,94,62])],
];

export const TABLE_ADDITION_NOTES = {
  unit:12, intendedPixels:[18,24],
  iteration1:'Initial full set: exit, break mug, return, one small chip plus, robot modifiers. Render review at 18/24 px found rebuy too slight, return opening tight, robot mouth thinner than the other features and modifier crosses smaller than desirable. The exploratory two-chip stack was also inspected and read as two drums.',
  iteration2:'Broadened exit arrow and return opening; enlarged mug handle hole, robot mouth and modifiers. Replaced rebuy with one larger chip and a full 32-unit plus, retaining actual cylinder depth and four broad rim spots.',
  iteration3:'Final render review found the front chip spot enclosed inside the cylinder. Opened it through the outer rim so every negative-space spot is an edge marking, with no centre hole. Labels help distinguish return-to-play from undo; pause/play alternatives are retained for parent comparison.',
};
