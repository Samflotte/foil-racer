// v2-17 : public et drapeaux vus depuis l'arrivée, le long du départ et de près (public qui applaudit), à la hauteur de la caméra du jeu.
// Utilisation : node spectateurs.cjs /chemin/index.html /chemin/images   (chemin ABSOLU du fichier html)
const { open } = require('./harness.cjs');
(async () => {
  const [file, out] = process.argv.slice(2);
  require('fs').mkdirSync(out, { recursive: true });
  const { browser, page } = await open(file, 1280, 720, 1);
  const E = (f, a) => page.evaluate(f, a);
  await E(() => { save.joueur.pseudo = 'Maël'; showScreen('choix'); game.meteoLibre = {}; game.lumiereLibre = {}; startRace('course1'); step(30); });
  for (const [n, v] of Object.entries({ arrivee1: [52, 2.6, 6, -4, 2.5, 30], arrivee2: [130, 2.6, 30, -4, 2.5, 25], cote: [20, 2.6, 0, -4, 2.5, 40], pres: [8, 3.2, 24, -4, 2.8, 34] })) {
    await E((v) => { if (typeof crowd !== 'undefined' && crowd.mesh) crowd.cheer.value = 1;
      window.__doRender = true; camera.position.set(v[0], v[1], v[2]); camera.lookAt(v[3], v[4], v[5]); camera.updateMatrixWorld();
      water.position.set(v[0], 0, v[2]); if (typeof renderReflection === 'function') renderReflection(); window.__render(scene, camera); window.__doRender = false; }, v);
    await page.screenshot({ path: `${out}/${n}.png` });
  }
  await browser.close();
})();
