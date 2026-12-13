// 使い方: node export.js [scale]   (既定 scale=2。確認用は 1)
// 各HTMLの .canvas 要素をPNGに書き出す。scale=1 のときは _preview_1x/ に出力。
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const files = ['01_eyecatch','02_uriba_hikaku','03_floor_mokushiki','04_handan_chart','05_junbi_flow','06_kensho_hyo','07_timeline'];
(async () => {
  const scale = Number(process.argv[2] || 2);
  const outDir = scale === 2 ? __dirname : path.join(__dirname, '_preview_1x');
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: scale });
  const page = await ctx.newPage();
  for (const f of files) {
    await page.goto('file://' + path.join(__dirname, f + '.html'));
    await page.evaluate(() => document.fonts.ready);
    const el = await page.$('.canvas');
    const box = await el.boundingBox();
    const out = path.join(outDir, f + '.png');
    await el.screenshot({ path: out });
    console.log(out, Math.round(box.width) + 'x' + Math.round(box.height), '(css px) scale', scale);
  }
  await browser.close();
})();
