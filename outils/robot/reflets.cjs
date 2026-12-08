// v2-14 : vues pour juger les reflets et le sable net (accueil, podium, vues fixes vers l'île, l'hôtel et les motus).
// Utilisation : node reflets.cjs /chemin/index.html /chemin/images
const { open } = require('./harness.cjs');
(async () => {
  const [file, out] = process.argv.slice(2);
  require('fs').mkdirSync(out, { recursive: true });
  const { browser, page } = await open(file, 1280, 720, 1);
  const E = (f, a) => page.evaluate(f, a);
  await E(() => { save.joueur.pseudo = 'Maël'; showScreen('accueil'); ecran.hidden = true; step(60 * 20); renderNow(); renderNow(); ecran.hidden = true; });
  await page.screenshot({ path: `${out}/accueil-a.png` });
  await E(() => { step(60 * 40); renderNow(); renderNow(); ecran.hidden = true; });
  await page.screenshot({ path: `${out}/accueil-b.png` });
  // podium
  await E(() => { showScreen('choix'); startRace('course1'); step(Math.ceil((race.goTime - simTime) * 60) + 30); playerFinish(60); step(60 * 9); step(60); renderNow(); renderNow(); });
  await page.screenshot({ path: `${out}/podium.png` });
  // vue fixe : caméra à 2,5 m au-dessus de l'eau, regard vers l'île et l'hôtel
  await E(() => {
    showScreen('accueil'); ecran.hidden = true;
    const I = CONFIG.lagon.ile, h = decor.podium;
    const orig = renderer.render; 
    window.__fix = (x, z, tx, tz, y = 2.5) => { camera.position.set(x, y, z); camera.lookAt(tx, 8, tz); camera.updateMatrixWorld(); };
  });
  for (const n of ['ile', 'hotel', 'motus']) {
    await E((n) => {
      step(2);
      const sp = decor.hotel.spots[Math.floor(decor.hotel.spots.length / 2)];
      if (n === 'ile') __fix(150, -20, CONFIG.lagon.ile.x, CONFIG.lagon.ile.z);
      else if (n === 'hotel') __fix(sp.x + 45, sp.z - 70, sp.x, sp.z, 2.2);
      else __fix(300, 0, 900, 100, 2.5);
      window.__doRender = true;
      if (typeof renderReflection === 'function') renderReflection(); window.__render(scene, camera);
      window.__doRender = false;
    }, n);
    await page.screenshot({ path: `${out}/vue-${n}.png` });
  }
  await browser.close();
})();
