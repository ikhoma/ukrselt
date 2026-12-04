/**
 * OG-картинки для сторінок лікарів (рішення Івана 04.12): портрет вертикальний, а прев'ю 1200×630,
 * тому звичайна обрізка ріже обличчя. Ставимо портрет від маківки до грудей по центру,
 * боки заповнюємо тим самим фото, розмитим (фон на портретах і так розмитий), стик м'який.
 *
 * Запуск після зміни портрета або появи нової сторінки лікаря:  node tools/og-team.mjs
 * Результат: src/assets/og/team-<slug>.jpg (їх бере src/pages/team/[slug].astro).
 */
import sharp from 'sharp';
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const W = 1200, H = 630, TOP = 0.62, FEATHER = 60, BLUR = 28;
const teamDir = 'src/content/team/uk';

for (const file of readdirSync(teamDir).filter((f) => f.endsWith('.json'))) {
  const data = JSON.parse(readFileSync(join(teamDir, file), 'utf8'));
  if (!data.page) continue;
  const slug = file.replace(/\.json$/, '');
  const src = resolve(teamDir, data.photo);
  const { width: w, height: h } = await sharp(src).metadata();
  const crop = sharp(src).extract({ left: 0, top: 0, width: w, height: Math.round(h * TOP) });
  const cropBuf = await crop.toBuffer();
  const fw = Math.round((w * H) / Math.round(h * TOP));

  const bg = await sharp(cropBuf).resize(W, H, { fit: 'cover', position: 'top' }).blur(BLUR).toBuffer();
  const fg = await sharp(cropBuf).resize(fw, H).removeAlpha().toBuffer();
  // Альфа-маска: краї портрета плавно переходять у розмитий фон.
  const alpha = Buffer.alloc(fw * H, 255);
  for (let y = 0; y < H; y++) for (let x = 0; x < FEATHER; x++) {
    const a = Math.round((255 * x) / FEATHER);
    alpha[y * fw + x] = a; alpha[y * fw + fw - 1 - x] = a;
  }
  const fgA = await sharp(fg).joinChannel(alpha, { raw: { width: fw, height: H, channels: 1 } }).png().toBuffer();
  const out = `src/assets/og/team-${slug}.jpg`;
  await sharp(bg).composite([{ input: fgA, left: Math.round((W - fw) / 2), top: 0 }]).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  console.log(out);
}
