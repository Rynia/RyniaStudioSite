// Renders the 1200x630 social image to public/og/rynia-studios.jpg and the Aurelia screenshots.
// Usage: node scripts/build-og.mjs   (set CHROME_PATH if Chrome is elsewhere)
import { mkdir, readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const executablePath =
  process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const dataUrl = async (file, type) =>
  `data:${type};base64,${(await readFile(file)).toString('base64')}`;

const font = await dataUrl('src/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'font/woff2');
const icon = await dataUrl('public/rynia-icon.png', 'image/png');
const shot = await dataUrl('public/assets/work/cunda-desktop-1440.webp', 'image/webp');

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: PJS; src: url(${font}); font-weight: 200 800; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; background: #090c0a; color: #f2f5ef; font-family: PJS; position: relative; }
.brand { position: absolute; left: 72px; top: 64px; display: flex; align-items: center; gap: 16px; font-size: 28px; font-weight: 700; letter-spacing: -0.02em; }
.brand img { width: 48px; height: 48px; border-radius: 6px; }
h1 { position: absolute; left: 72px; bottom: 132px; font-size: 104px; line-height: 0.98; letter-spacing: -0.04em; word-spacing: 0.06em; }
p { position: absolute; left: 72px; bottom: 68px; color: #b5beb3; font-size: 24px; }
.shot { position: absolute; left: 680px; top: 128px; width: 760px; border: 1px solid #394339; border-radius: 8px; }
</style><div class="brand"><img src="${icon}">Rynia Studios</div>
<h1>Craft over<br>bloat.</h1><p>Independent web &amp; software studio</p><img class="shot" src="${shot}">`;

await mkdir('public/og', { recursive: true });
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--hide-scrollbars'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const og = await sharp(await page.screenshot({ type: 'png' }))
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile('public/og/rynia-studios.jpg');
  console.log('og', `${og.width}x${og.height}`, og.size);

  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(pathToFileURL('public/demos/aurelia/index.html').href, { waitUntil: 'networkidle2' });
  const aurelia = await page.screenshot({ type: 'png' });
  for (const width of [1440, 800]) {
    const file = `public/assets/work/aurelia-${width}.webp`;
    const info = await sharp(aurelia).resize({ width }).webp({ quality: 80 }).toFile(file);
    console.log(file, `${info.width}x${info.height}`, info.size);
  }
} finally {
  await browser.close();
}
