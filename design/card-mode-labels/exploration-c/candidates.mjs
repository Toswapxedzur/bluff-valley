// Independent relationship-led set. 96-grid, substantial filled geometry.
export const PALETTE = {
  light: ['#FBF8EF','#F6F0E1','#F1E9D3','#E9DEC0','#E1D3AD'],
  dark: ['#6E685B','#565146','#3E3A31','#2D2A23','#1C1A15']
};
let seq = 0;
function shade(shape, theme, center = 96, spread = 24, secondary = false) {
  const p = PALETTE[theme === 'light' ? 'dark' : 'light'];
  const tones = secondary ? [p[1],p[2],p[3],p[4],p[4]] : p;
  const id = `mc${++seq}`;
  let result = `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})"><rect width="96" height="96" fill="${tones[0]}"/>`;
  for (let i=1;i<5;i++) {
    const cut = center + (i-2.5)*spread;
    result += `<path d="M-192 ${cut+192}L${cut+192} -192L288 -192L288 288L-192 288Z" fill="${tones[i]}"/>`;
  }
  return result + '</g>';
}
function bust(cx, top, scale=1) {
  // The neck overlaps both head and shoulders. One clipping silhouette avoids seams.
  return `<path transform="translate(${cx} ${top}) scale(${scale})" d="M10 10A10 10 0 1 1-10 10A10 10 0 1 1 10 10Z M-6 13H6V25H-6Z M-18 37V31C-18 23-12 20-6 20H6C12 20 18 23 18 31V37Q18 40 14 40H-14Q-18 40-18 37Z"/>`;
}
function landlord(theme) {
  // One large independent role faces a vertically coupled pair of opponents.
  return shade(bust(26,20,1.15),theme,77,21)
    + shade(bust(74,5,.82)+bust(74,58,.82),theme,104,21,true);
}
function team(cx, top) {
  // A pair shares one broad shoulder mass: connected partnership, not four isolated users.
  return `<path transform="translate(${cx} ${top})" d="M-5 10A10 10 0 1 1-25 10A10 10 0 1 1-5 10Z M25 10A10 10 0 1 1 5 10A10 10 0 1 1 25 10Z M-21 14H-9V27H-21Z M9 14H21V27H9Z M-31 35V29Q-31 21-21 21H21Q31 21 31 29V35Q31 39 27 39H-27Q-31 39-31 35Z"/>`;
}
function guandan(theme) {
  // Two fixed partnerships occupy ascending steps; no crown or card imagery.
  return shade(team(55,5),theme,84,22)
    + shade(team(41,52),theme,119,22,true);
}
function omaha(theme) {
  // A substantial open caliper selects a pair. The wide opening is intentional and structural.
  const frame = '<path d="M48 7C54 7 59 12 59 18C72 29 82 44 83 60Q83 66 78 70L68 76Q61 80 57 74Q54 69 60 65L68 60C65 47 58 35 48 28C38 35 31 47 28 60L36 65Q42 69 39 74Q35 80 28 76L18 70Q13 66 13 60C14 44 24 29 37 18C37 12 42 7 48 7Z"/>';
  const pair = '<circle cx="35" cy="83" r="10"/><circle cx="61" cy="83" r="10"/>';
  return shade(frame,theme,83,24) + shade(pair,theme,131,18,true);
}
export const CANDIDATES = [
  {key:'landlord',label:'Landlord',meaning:'One independent role faces a paired opposition: the asymmetric one-versus-two contest.',body:(theme='dark')=>landlord(theme)},
  {key:'guandan',label:'Guandan',meaning:'Two connected partnerships climb in staggered formation: fixed two-versus-two and progression.',body:(theme='dark')=>guandan(theme)},
  {key:'omaha',label:'Omaha',meaning:'A hinged grabber selects exactly a pair: selection of exactly two private components.',body:(theme='dark')=>omaha(theme)}
];
