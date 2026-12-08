// v2-14 : appels de dessin par image (rendu principal et image du reflet) en course 1, à 0, 3, 8, 15 et 25 s.
// Utilisation : node reflets-cout.cjs /chemin/index.html
const { open } = require('./harness.cjs');
(async () => {
  const [file] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  const r = await page.evaluate(() => {
    save.joueur.pseudo = 'Maël'; showScreen('accueil'); startRace('course1');
    step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
    const out = [];
    const rr = window.renderReflection;
    for (const T of [0, 3, 8, 15, 25]) {
      while (simTime - race.goTime < T) { keyboard.held.add('Space'); step(1); }
      let rc = 0, rt = 0;
      if (rr) { window.renderReflection = () => { const t0 = performance.now(); rr(); rt = performance.now() - t0; rc = renderer.info.render.calls; }; }
      renderNow();
      out.push({ T, main: renderer.info.render.calls, refl: rc, reflMs: +rt.toFixed(2) });
    }
    return out;
  });
  console.log(JSON.stringify(r));
  await browser.close();
})();
