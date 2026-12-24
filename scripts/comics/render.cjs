// Turns the SVG pages of a folder into WebP files in public/comics/th: node scripts/comics/render.cjs <svg dir>
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const dir = path.resolve(process.argv[2]), out = path.resolve(__dirname, '../../public/comics/th');
  const sharp = require('sharp');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 2158 }, deviceScaleFactor: 1 });
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.svg')).sort()) {
    await p.goto('file://' + path.join(dir, f));
    const png = await p.screenshot();
    await sharp(png).webp({ quality: 80, effort: 6 }).toFile(path.join(out, f.replace('.svg', '.webp')));
  }
  await b.close();
})();
