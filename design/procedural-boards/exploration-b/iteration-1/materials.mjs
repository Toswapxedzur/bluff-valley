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
    dark: [112, 60, 24], mid: [171, 107, 50], light: [213, 154, 82] },
  { number: 6, key: 'caramel-cathedral', label: 'Caramel cathedral', seed: 683127, kind: 1,
    dark: [111, 59, 28], mid: [168, 102, 49], light: [209, 147, 78] },
  { number: 7, key: 'curled-walnut', label: 'Curled warm walnut', seed: 794231, kind: 2,
    dark: [110, 59, 27], mid: [159, 96, 47], light: [204, 140, 73] },
];

export function generateWood(spec, size = 1024, iteration = 1) {
  if (!Number.isInteger(size) || size < 1) throw new RangeError('size must be a positive integer');
  const { seed, kind } = spec;
  const data = new Uint8Array(size * size * 3);
  for (let py = 0; py < size; py++) {
    const y = (py + .5) / size;
    for (let px = 0; px < size; px++) {
      const x = (px + .5) / size;
      const slow = fbm(x * 3.8 + 3, y * 1.7 + 9, seed);
      const bend = (slow - .5) * .12 + Math.sin(y * 7 + 2.4) * .026;
      const drift = (noise(x * 9 + 3, y * 3.8, seed + 3) - .5) * .028;
      const u = x + bend + drift;
      let field;
      if (kind === 1) {
        const dx = u - .48, dy = (y + .16) * .42;
        field = Math.sqrt(dx * dx + dy * dy) * 1.18 + u * .13;
      } else if (kind === 2) {
        field = u + Math.sin(y * 15 + noise(x * 3, y * 1.3, seed + 10) * 5) * .018;
      } else field = u;
      const phase = field * (kind === 1 ? 37 : 46)
        + (noise(u * 8, y * 2.3, seed + 5) - .5) * 2.5;
      const wave = Math.sin(TAU * phase);
      const bands = wave * .17 + Math.sin(TAU * phase * .493 + slow * 2) * .07;
      const latewood = Math.pow(clamp((wave + .3) / 1.3), 7) * .17;
      const fine = noise(u * 440, y * 12, seed + 20) - .5;
      const fibres = Math.sin(TAU * (field * 294 + noise(u * 85, y * 6, seed + 33) * .5));
      const micro = hash(px, py, seed + 42) - .5;
      let tone = .57 + bands - latewood + fine * .09 + fibres * .025 + micro * .022;
      tone += (noise(x * 2.4, y * 2.4, seed + 80) - .5) * .11;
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
  ...spec, generate: (size = 1024) => generateWood(spec, size, 1),
}));
