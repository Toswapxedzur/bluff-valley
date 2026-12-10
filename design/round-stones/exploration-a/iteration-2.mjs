// Second pass: stronger small-scale shadows and more curved body transitions. All geometry uses the 96×96 view box.
function lens(number, label, outer, mid, hi) {
  return { number, key: `smooth-lens-${number}`, label, body(p) {
    const id = `a${number}-${p.hi.replace(/[^a-z0-9]/gi, '')}`;
    return `<defs><clipPath id="${id}">${outer}</clipPath></defs><g clip-path="url(#${id})"><rect width="96" height="96" fill="${p.lo}"/><path d="${mid}" fill="${p.mid}"/><path d="${hi}" fill="${p.hi}"/></g>`;
  }};
}
export const STONES = [
  lens(1, 'Balanced dome', '<ellipse cx="48" cy="48" rx="40" ry="38"/>',
    'M4 6H91V26C86 55 68 74 43 76C20 75 6 59 4 42Z',
    'M4 7H86V21C59 16 32 32 18 60C8 54 4 37 4 7Z'),
  lens(2, 'Low lens', '<ellipse cx="48" cy="50" rx="40" ry="31"/>',
    'M4 10H92V34C87 55 67 70 44 71C22 69 8 58 4 45Z',
    'M4 10H91V26C62 18 33 30 18 54C9 49 4 34 4 10Z'),
  lens(3, 'Full dome', '<ellipse cx="48" cy="48" rx="38" ry="40"/>',
    'M5 4H90V22C85 51 63 76 40 79C19 78 7 59 5 39Z',
    'M4 3H82V18C53 15 32 38 25 68C11 63 4 41 4 3Z'),
  lens(4, 'Deep belly', '<ellipse cx="48" cy="49" rx="40" ry="36"/>',
    'M5 7H88V24C82 49 63 68 40 70C21 69 8 57 5 42Z',
    'M4 5H85V21C58 14 34 26 21 51C10 48 4 30 4 5Z'),
];
