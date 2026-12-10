import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
const version = Number(process.argv[2] || 3);
const {MATERIALS, generateWood} = await import(version < 3 ? `./iterations/v${version}/materials.mjs` : './materials.mjs');
const directory = new URL(`./iterations/v${version}/`, import.meta.url);
await mkdir(directory, {recursive:true});
const boards = [], thumbs = [];
for (const m of MATERIALS) {
  const raw = generateWood(m, 1024, version);
  const png = await sharp(raw.data, {raw:{width:raw.width,height:raw.height,channels:3}}).png().toBuffer();
  await sharp(png).toFile(new URL(`${m.number}-${m.key}.png`, directory).pathname);
  const lines = Array.from({length:9}, (_, i) => {
    const q = 32 + i * 56;
    return `<path d="M32 ${q}H480 M${q} 32V480"/>`;
  }).join('');
  const overlay = Buffer.from(`<svg width="512" height="512"><g fill="none" stroke="#1C1A15" stroke-width="1.8" opacity=".91">${lines}</g></svg>`);
  const board = await sharp(png).resize(512,512).composite([{input:overlay}]).png().toBuffer();
  await sharp(board).toFile(new URL(`${m.number}-board512.png`, directory).pathname);
  const thumb = await sharp(board).resize(256,256).png().toBuffer();
  await sharp(thumb).toFile(new URL(`${m.number}-thumb256.png`, directory).pathname);
  boards.push(board); thumbs.push(thumb);
}
const composites = [];
for (let i=0;i<3;i++) {
  composites.push({input:boards[i],left:i*536+16,top:16});
  composites.push({input:thumbs[i],left:i*536+144,top:552});
}
await sharp({create:{width:1608,height:824,channels:3,background:'#eee6da'}}).composite(composites).png().toFile(new URL('preview.png',directory).pathname);
console.log(new URL('preview.png',directory).pathname);
