// Initial four smooth lens constructions. All geometry uses the 96×96 view box.
function lens(number, label, outer, mid, hi) {
  return { number, key: `smooth-lens-${number}`, label, body(p) {
    const id = `a${number}-${p.hi.replace(/[^a-z0-9]/gi, '')}`;
    return `<defs><clipPath id="${id}">${outer}</clipPath></defs><g clip-path="url(#${id})"><rect width="96" height="96" fill="${p.lo}"/><path d="${mid}" fill="${p.mid}"/><path d="${hi}" fill="${p.hi}"/></g>`;
  }};
}
export const STONES = [
  lens(1, 'Balanced dome', '<ellipse cx="48" cy="48" rx="40" ry="38"/>',
    'M4 6H91V30C89 58 71 79 46 80C21 80 6 62 4 42Z',
    'M4 7H86V22C59 19 30 33 16 59C8 52 4 37 4 7Z'),
  lens(2, 'Low lens', '<ellipse cx="48" cy="50" rx="40" ry="31"/>',
    'M4 10H92V38C89 59 69 72 46 72C23 72 8 62 4 45Z',
    'M4 10H91V27C60 21 30 33 17 54C9 49 4 34 4 10Z'),
  lens(3, 'Full dome', '<ellipse cx="48" cy="48" rx="38" ry="40"/>',
    'M5 4H90V26C87 55 68 78 44 81C21 81 7 61 5 39Z',
    'M4 3H82V18C53 19 31 42 24 68C10 61 4 41 4 3Z'),
  lens(4, 'Deep belly', '<ellipse cx="48" cy="49" rx="40" ry="36"/>',
    'M5 7H88V29C87 52 69 69 47 71C25 73 8 60 5 42Z',
    'M4 5H85V22C56 18 31 30 19 53C9 48 4 30 4 5Z'),
];
