// Mathematical wood only: seeded lattice noise, warped growth fields and fibres.
// No sampled image, image generation, random state, grid or lighting overlay.
const TAU = Math.PI * 2;
const mix = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
function hash(x, y, seed) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function noise(x, y, seed) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const sx = smooth(x - ix), sy = smooth(y - iy);
  return mix(mix(hash(ix, iy, seed), hash(ix + 1, iy, seed), sx),
    mix(hash(ix, iy + 1, seed), hash(ix + 1, iy + 1, seed), sx), sy);
}
function fbm(x, y, seed) {
  return noise(x, y, seed) * .58 + noise(x * 2.07, y * 2.07, seed + 31) * .28
    + noise(x * 4.11, y * 4.11, seed + 71) * .14;
}
const SPECS = [
  { number: 5, key: 'amber-silk', label: 'Amber silk grain', seed: 572019, kind: 0,
    dark: [112, 60, 24], mid: [169, 103, 47], light: [213, 154, 82] },
  { number: 6, key: 'caramel-cathedral', label: 'Caramel cathedral', seed: 683127, kind: 1,
    dark: [111, 59, 28], mid: [168, 102, 49], light: [209, 147, 78] },
  { number: 7, key: 'curled-walnut', label: 'Curled warm walnut', seed: 794231, kind: 2,
    dark: [110, 59, 27], mid: [159, 96, 47], light: [204, 140, 73] },
];

export function generateWood(spec, size = 1024) {
  if (!Number.isInteger(size) || size < 1) throw new RangeError('size must be a positive integer');
  const { seed, kind } = spec;
  const data = new Uint8Array(size * size * 3);
  for (let py = 0; py < size; py++) {
    const y = (py + .5) / size;
    for (let px = 0; px < size; px++) {
      const x = (px + .5) / size;
      const slow = fbm(x * 3.8 + 3, y * 1.7 + 9, seed);
      const bend = (slow - .5) * .09 + Math.sin(y * 6.4 + 2.4) * .022;
      const drift = (noise(x * 9 + 3, y * 3.8, seed + 3) - .5) * .028;
      const u = x + bend + drift;
      let field;
      if (kind === 1) {
        const dx = u - .48, dy = (y + .16) * .42;
        field = Math.sqrt(dx * dx + dy * dy) * 1.18 + u * .13;
      } else if (kind === 2) {
        field = u + Math.sin(y * 15 + noise(x * 3, y * 1.3, seed + 10) * 5) * .018;
      } else field = u;
      const phase = field * (kind === 1 ? 45 : kind === 2 ? 57 : 52)
        + (noise(field * 9, y * .7, seed + 5) - .5) * 4.5
        + (noise(field * 31, y * 1.8, seed + 6) - .5) * .72;
      const wave = Math.sin(TAU * phase);
      const ringStrength = .24 + hash(Math.floor(phase), 2, seed + 15) * .76;
      const ringWear = .67 + noise(field * 13, y * 4.6, seed + 16) * .33;
      const bands = wave * .056 + (noise(field * 14, y * 1.1, seed + 8) - .5) * .20;
      const latewood = Math.pow(clamp((wave + 1) / 2), 7) * .38 * ringStrength * ringWear;
      const fine = noise(u * 530, y * 23, seed + 20) - .5;
      const fibreWave = Math.sin(TAU * (field * 443 + noise(u * 90, y * 8, seed + 33) * .42));
      const fibres = Math.pow((fibreWave + 1) * .5, 8) * (.4 + noise(u * 120, y * 16, seed + 34) * .6);
      const poreX = u * 930, poreY = y * 36;
      const cellX = Math.floor(poreX), cellY = Math.floor(poreY);
      const poreSeed = hash(cellX, cellY, seed + 54);
      const poreDx = (poreX - cellX - .5) * 4.3;
      const poreDy = (poreY - cellY - .5) * 2.5;
      const pore = poreSeed > .78 ? Math.exp(-(poreDx * poreDx + poreDy * poreDy) * 3) * .13 : 0;
      const micro = hash(px, py, seed + 42) - .5;
      let tone = .64 + bands - latewood + fine * .15 - fibres * .063 + micro * .034 - pore;
      tone += (noise(x * 2.4, y * 2.4, seed + 80) - .5) * .20;
      tone = clamp(tone, .08, .94);
      const t = tone < .5 ? tone * 2 : (tone - .5) * 2;
      const a = tone < .5 ? spec.dark : spec.mid;
      const b = tone < .5 ? spec.mid : spec.light;
      const index = (py * size + px) * 3;
      for (let c = 0; c < 3; c++) data[index + c] = Math.round(mix(a[c], b[c], t));
    }
  }
  return { data, width: size, height: size, channels: 3 };
}
export const MATERIALS = SPECS.map(spec => ({
  ...spec, generate: (size = 1024) => generateWood(spec, size),
}));
