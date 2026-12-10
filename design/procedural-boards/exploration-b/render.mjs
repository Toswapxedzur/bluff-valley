import sharp from 'sharp';
import { mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { MATERIALS } from './materials.mjs';
const root = dirname(fileURLToPath(import.meta.url));
const iteration = process.argv[2] || '3';
const out = join(root, `iteration-${iteration}`);
await mkdir(out, { recursive: true });
const boardSize = 512;
const placements = [];
const grid = Buffer.from(`<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg"><g stroke="#1C1A15" stroke-width="1.8" opacity=".96">${Array.from({length:9}, (_,i) => { const p = 36 + i * 55; return `<path d="M36 ${p}H476 M${p} 36V476"/>`; }).join('')}</g></svg>`);
for (let i = 0; i < MATERIALS.length; i++) {
  const m = MATERIALS[i];
  const start = performance.now();
  const raw = m.generate(1024);
  const image = sharp(raw.data, { raw: { width: raw.width, height: raw.height, channels: raw.channels } });
  const path = join(out, `${m.number}-${m.key}.png`);
  await image.clone().png().toFile(path);
  const board = await image.clone().resize(boardSize, boardSize).composite([{input: grid}]).png().toBuffer();
  const thumbnail = await image.clone().resize(256, 256).png().toBuffer();
  await sharp(board).toFile(join(out, `${m.number}-board512.png`));
  await sharp(thumbnail).toFile(join(out, `${m.number}-thumb256.png`));
  placements.push({ input: board, left: i * 512, top: 0 });
  placements.push({ input: thumbnail, left: i * 512 + 128, top: 528 });
  console.log(`${m.number} ${m.key}: ${Math.round(performance.now() - start)}ms`);
}
await sharp({ create: { width: 1536, height: 800, channels: 3, background: '#30271F' } })
  .composite(placements).png().toFile(join(out, 'preview.png'));
await copyFile(join(root, 'materials.mjs'), join(out, 'materials.mjs'));
if (iteration === '3') await copyFile(join(out, 'preview.png'), join(root, 'finalpreview.png'));
