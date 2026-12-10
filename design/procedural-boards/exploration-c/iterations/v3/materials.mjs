// All colour and detail are calculated from coordinates; no image inputs.
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
function hash(x, y, seed) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ seed;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function noise(x, y, seed) {
  const ix = Math.floor(x), iy = Math.floor(y), a = smooth(x - ix), b = smooth(y - iy);
  return mix(mix(hash(ix, iy, seed), hash(ix + 1, iy, seed), a),
    mix(hash(ix, iy + 1, seed), hash(ix + 1, iy + 1, seed), a), b);
}
function fbm(x, y, seed) {
  return .57 * noise(x, y, seed) + .28 * noise(x * 2.17 + 7, y * 2.17, seed + 1)
    + .15 * noise(x * 4.61, y * 4.61 + 3, seed + 2);
}
const profiles = [
  {number: 8, key: 'amber-cathedral', label: 'Amber cathedral', seed: 81371, center: .45, tilt: .13, cut: .28, rate: 28, warp: .055, base: .56, dark: [112, 60, 24], mid: [169, 106, 50], light: [213, 154, 82]},
  {number: 9, key: 'caramel-ribbon', label: 'Caramel ribbon', seed: 94213, center: -.27, tilt: -.18, cut: .49, rate: 34, warp: .075, base: .53, dark: [112, 60, 24], mid: [163, 99, 45], light: [207, 145, 74]},
  {number: 10, key: 'walnut-flame', label: 'Walnut flame', seed: 107819, center: .66, tilt: -.14, cut: .21, rate: 34, warp: .10, base: .47, dark: [112, 60, 24], mid: [153, 91, 42], light: [208, 146, 77]},
];

export function generateWood(profile, size = 1024, iteration = 3) {
  if (!Number.isInteger(size) || size < 1) throw new Error('size must be a positive integer');
  const p = profile, seed = p.seed, data = new Uint8Array(size * size * 3);
  for (let py = 0; py < size; py++) {
    const y = py / size;
    const drift = (fbm(y * 2.2, 2, seed + 23) - .5) * .21;
    const center = p.center + p.tilt * (y - .5) + drift;
    // The trunk center lies above the face: grain arches remain open.
    const depth = .10 + p.cut * (y + .08);
    for (let px = 0; px < size; px++) {
      const x = px / size;
      const distortion = (fbm(x * 3.5, y * 2.2, seed + 40) - .5) * p.warp;
      const xx = x - center + distortion;
      const radius = Math.sqrt(xx * xx + depth * depth);
      const flow = radius * p.rate + (fbm(x * 6, y * 3, seed + 60) - .5) * .8;
      const phase = flow + (noise(flow * .37, 1, seed + 7) - .5) * (iteration > 1 ? 1.7 : .9)
        + (iteration > 1 ? (noise(flow * .92, y * 1.6, seed + 8) - .5) * .65 : 0);
      const f = phase - Math.floor(phase);
      const ringStrength = iteration > 1 ? .40 + .80 * noise(Math.floor(phase) * 3.7, y * 2, seed + 145) : 1;
      const ringWidth = iteration > 1 ? .045 + .07 * noise(Math.floor(phase) * 2.1, y, seed + 146) : .105;
      const latewood = Math.exp(-(((f - .76) / ringWidth) ** 2)) * ringStrength;
      const seasonal = .5 + .5 * Math.sin(phase * Math.PI * 2);
      const broad = iteration > 2 ? .65 * seasonal + .35 * noise(phase * .7, y * .8, seed + 162) : seasonal;
      const fibreX = x + distortion * .55 + drift * .3;
      const fibre = iteration > 1 ? fbm(phase * 19, y * 13, seed + 80) - .5 : fbm(fibreX * 450, y * 8, seed + 80) - .5;
      const pores = iteration > 1 ? Math.pow(noise(phase * 31, y * 95, seed + 90), 10) : Math.pow(noise(fibreX * 620, y * 80, seed + 90), 13);
      const body = fbm(x * 4, y * 4, seed + 120) - .5;
      let value = p.base + (iteration > 1 ? .26 : .18) * (broad - .5) - (iteration > 1 ? .19 : .22) * latewood
        + (iteration > 1 ? .29 : .15) * body + (iteration > 1 ? .19 : .15) * fibre - (iteration > 1 ? .20 : .12) * pores;
      if (iteration > 2) {
        // Small irregular earlywood threads follow the same warped growth face.
        const thread = Math.pow(noise(phase * 8.4, y * 8, seed + 170), 6);
        const vessel = Math.pow(noise(phase * 64, y * 160, seed + 190), 12);
        value += .20 * (noise(phase * .18, y * 2.5, seed + 180) - .5) - .11 * thread - .15 * vessel;
      }
      value = clamp(value);
      const t = value < .5 ? value * 2 : (value - .5) * 2;
      const c0 = value < .5 ? p.dark : p.mid, c1 = value < .5 ? p.mid : p.light;
      const idx = (py * size + px) * 3;
      for (let c = 0; c < 3; c++) data[idx + c] = Math.round(mix(c0[c], c1[c], t));
    }
  }
  return { data, width: size, height: size, channels: 3 };
}
export const MATERIALS = profiles.map(p => ({...p, generate: (size = 1024) => generateWood(p, size, 3)}));
