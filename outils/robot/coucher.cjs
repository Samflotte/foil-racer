// v2-16 : course 3, vues fixes : vers le soleil couchant (ouest), vers l'île, et le ponton de départ ; puis caméra du jeu.
// Utilisation : node coucher.cjs /chemin/index.html /chemin/images
const { open } = require('./harness.cjs');
(async () => {
  const [file, out] = process.argv.slice(2);
  require('fs').mkdirSync(out, { recursive: true });
  const { browser, page } = await open(file, 1280, 720, 1);
  const E = (f, a) => page.evaluate(f, a);
  await E(() => { save.joueur.pseudo = 'Maël'; showScreen('choix'); startRace('course3'); step(30); });
  const views = { soleil: [120, 2.5, 10, -200, 6, -10], reflet: [120, 2.5, 10, 0, -6, -8], ile: [60, 2.5, 80, 0, 60, 552], ponton: [30, 3, 25, 0, 1, 0] };
  for (const [n, v] of Object.entries(views)) {
    await E((v) => { window.__doRender = true; camera.position.set(v[0], v[1], v[2]); camera.lookAt(v[3], v[4], v[5]); camera.updateMatrixWorld();
      water.position.set(v[0], 0, v[2]); if (typeof renderReflection === 'function') renderReflection(); window.__render(scene, camera); window.__doRender = false; }, v);
    await page.screenshot({ path: `${out}/${n}.png` });
  }
  await E(() => { step(Math.ceil((race.goTime - simTime) * 60) - 60); renderNow(); });
  await page.screenshot({ path: `${out}/depart.png` });
  await browser.close();
})();
