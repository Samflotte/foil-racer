// Pilote le jeu image par image (temps fixe), hasard à graine fixe, sans son.
const { chromium } = require('playwright');
const INIT = `
(() => {
  let s = 12345; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  window.AudioContext = undefined; window.webkitAudioContext = undefined;
  window.__raf = []; window.requestAnimationFrame = (f) => { window.__raf.push(f); return 1; };
  try { localStorage.clear(); } catch (e) {}
})();`;
async function open(file, w = 1280, h = 720, scale = 1) {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  page.on('pageerror', e => console.log('PAGEERROR', e.message));
  page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await page.addInitScript(INIT);
  await page.goto('file://' + file);
  await page.waitForFunction(() => typeof frame === 'function' && typeof renderer !== 'undefined' && renderer);
  await page.evaluate(() => {
    window.__T = 1000;
    window.__render = renderer.render.bind(renderer);
    window.__doRender = false;
    renderer.render = (s, c) => { if (window.__doRender) window.__render(s, c); };
    window.step = (n, keysFn) => { for (let i = 0; i < n; i++) { if (keysFn) keysFn(i); window.__T += 1000 / 60; frame(window.__T); } };
    window.press = (code) => { keyboard.queue.push(code); keyboard.presses[code]++; };
    window.renderNow = () => { window.__doRender = true; window.__T += 1000 / 60; frame(window.__T); window.__doRender = false; };
  });
  return { browser, page };
}
module.exports = { open };
