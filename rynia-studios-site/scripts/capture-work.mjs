// Captures real screenshots of live work as WebP files in public/assets/work/.
// Usage: node scripts/capture-work.mjs   (set CHROME_PATH if Chrome is elsewhere)
import { mkdir } from 'node:fs/promises';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const CUNDA = 'https://cunda-enginarcisi.pages.dev/';
const OUT = 'public/assets/work';
const executablePath =
  process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const shots = [
  { name: 'cunda-desktop', width: 1440, height: 900, out: [1440, 800] },
  { name: 'cunda-mobile', width: 390, height: 844, mobile: true, out: [520] },
  { name: 'cunda-catalog', width: 1440, height: 900, target: '#urunler', out: [1440, 800] },
  { name: 'cunda-reports', width: 1440, height: 900, target: '#pestisit', out: [1440, 800] },
];

await mkdir(OUT, { recursive: true });
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--hide-scrollbars'] });
try {
  for (const shot of shots) {
    const page = await browser.newPage();
    await page.setViewport({
      width: shot.width,
      height: shot.height,
      deviceScaleFactor: 2,
      isMobile: Boolean(shot.mobile),
      hasTouch: Boolean(shot.mobile),
    });
    const response = await page.goto(CUNDA, { waitUntil: 'networkidle2', timeout: 60_000 });
    if (!response?.ok()) throw new Error(`${CUNDA} returned ${response?.status()}`);
    // The site reserves a scrollbar gutter, which would show as an empty strip.
    await page.addStyleTag({ content: 'html { scrollbar-gutter: auto !important; }' });
    if (shot.target) {
      await page.evaluate((selector) => {
        document.querySelector(selector).scrollIntoView({ behavior: 'instant', block: 'start' });
      }, shot.target);
    }
    await new Promise((resolve) => setTimeout(resolve, 2500));
    const png = await page.screenshot({ type: 'png' });
    for (const width of shot.out) {
      const file = `${OUT}/${shot.name}-${width}.webp`;
      const info = await sharp(png).resize({ width }).webp({ quality: 80 }).toFile(file);
      console.log(file, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
