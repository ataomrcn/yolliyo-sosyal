// Kullanım: node araclar/render.js kaynak/2026-12/2026-12-06_post_x.html  [başka.html ...]
// Çıktı: aynı adla <ay>/ klasörüne PNG (ör. 2026-12/2026-12-06_post_x.png).
// Boyut adından: "_post_" → 1080x1440, "_story_" → 1080x1920.
const fs = require('fs'), path = require('path'), puppeteer = require('puppeteer-core');
function chrome() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH && fs.existsSync(process.env.PUPPETEER_EXECUTABLE_PATH)) return process.env.PUPPETEER_EXECUTABLE_PATH;
  const root = '/opt/pw-browsers';
  if (fs.existsSync(root)) for (const d of fs.readdirSync(root)) {
    for (const c of [`${root}/${d}/chrome-headless-shell-linux64/chrome-headless-shell`, `${root}/${d}/chrome-linux/chrome`, `${root}/${d}/chrome-linux64/chrome`])
      if (fs.existsSync(c)) return c;
  }
  throw new Error('Chrome bulunamadı; PUPPETEER_EXECUTABLE_PATH ver.');
}
(async () => {
  const files = process.argv.slice(2);
  const b = await puppeteer.launch({ executablePath: chrome(), args: ['--no-sandbox'] });
  for (const f of files) {
    const abs = path.resolve(f), base = path.basename(f, '.html');
    const [w, h] = base.includes('_story_') ? [1080, 1920] : [1080, 1440];
    const month = base.slice(0, 7);
    const outDir = path.join(__dirname, '..', month); fs.mkdirSync(outDir, { recursive: true });
    const p = await b.newPage(); await p.setViewport({ width: w, height: h });
    await p.goto('file://' + abs, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 400));
    const overflow = await p.evaluate((W, H) => document.documentElement.scrollWidth > W || document.documentElement.scrollHeight > H, w, h);
    const out = path.join(outDir, base + '.png');
    await p.screenshot({ path: out, clip: { x: 0, y: 0, width: w, height: h } });
    console.log(out, `${w}x${h}`, overflow ? 'UYARI: içerik taşıyor' : 'ok');
  }
  await b.close();
})();
