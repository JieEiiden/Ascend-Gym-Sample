// Makes web-ready crops from /assets. The originals are never changed.
// Crop boxes are fractions of the original: [left, top, width, height].
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const A = 'assets/';
const OUT = 'src/photos/';
await mkdir(OUT, { recursive: true });

const shots = {
  hero: ['model working out.jpg', [0, 0.02, 1, 0.9]],
  room: ['cardio room.jpg', [0, 0, 0.82, 1]], // leaves out the exercise balls
  cardio: ['another cardio room.jpg', [0.2, 0.08, 0.7, 0.73]], // leaves out the loose ball and wheel
  studio: ['class or event room for yoga etc.jpg', [0, 0.18, 0.84, 0.82]],
  lockers: ['locker room.jpg', [0.08, 0.37, 0.84, 0.62]],
  sauna: ['spa room.jpg', [0.34, 0.06, 0.62, 0.9]],
  pool: ['swimming pool.jpg', [0.04, 0.14, 0.92, 0.78]],
  court: ['indoor basketball half court.jpg', [0, 0.16, 1, 0.8], [1.06, 1.0, 0.9]], // hoop and floor, warmed
  weights: ['weight room.jpg', [0, 0.04, 0.905, 0.84]], // leaves out the ladder
  machines: ['weight room corner.jpg', [0, 0.2, 1, 0.72]],
  dumbbells: ['dumbell rack.jpg', [0, 0.1, 1, 0.88]],
  doorway: ['random room.jpg', [0.17, 0, 0.6, 1]],
  pulldown: ['model working out girl.avif', [0.14, 0, 0.78, 1]],
};

for (const [name, [file, [l, t, w, h], warm]] of Object.entries(shots)) {
  const { data, info } = await sharp(A + file).rotate().resize({ width: 4200, withoutEnlargement: true })
    .removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  let img = sharp(data, { raw: info }).extract({
    left: Math.round(l * W), top: Math.round(t * H),
    width: Math.floor(w * W), height: Math.floor(h * H),
  });
  if (warm) img = img.linear(warm, [0, 0, 0]);
  img = sharp(await img.png().toBuffer()).resize({ width: 2400, withoutEnlargement: true });
  const o = await img.jpeg({ quality: 88, mozjpeg: true }).toFile(`${OUT}${name}.jpg`);
  console.log(name, o.width, o.height);
}

// Logo pieces, cut straight from the supplied logo file.
const logo = A + 'Ascend Fitness logo.png';
const m = await sharp(logo).metadata();
console.log('logo', m.width, m.height, 'alpha', m.hasAlpha);
const cut = (x, y, w, h) => ({ left: x, top: y, width: w, height: h });
await sharp(logo).extract(cut(699, 299, 602, 602)).resize(256).png().toFile(OUT + 'mark.png');
// The wordmark gets a see-through background so it also works on dark wood.
{
  const { data, info } = await sharp(logo).extract(cut(140, 1096, 1708, 230)).resize({ width: 1600 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const a = Math.min(1, Math.max(0, (255 - data[i * 3 + 2]) / (255 - 0x6a)));
    px.set([0xe8, 0xc5, 0x6a, Math.round(a * 255)], i * 4);
  }
  await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(OUT + 'wordmark.png');
}
await sharp(logo).extract(cut(699, 299, 602, 602)).resize(96).png().toFile('public/favicon.png');
await sharp(OUT + 'hero.jpg').resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 82 }).toFile('public/share.jpg');
