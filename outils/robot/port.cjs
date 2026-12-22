// v2-22a : le port du Léman vu par la caméra du jeu (au départ) et de vues fixes, sans l'affichage (image de la 3D seule).
// Utilisation : node port.cjs /chemin/ABSOLU/index.html /chemin/images [port1] [vue1,vue2…]
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, key = 'port1', only = ''] = process.argv.slice(2);
  require('fs').mkdirSync(out, { recursive: true });
  const { browser, page } = await open(file, 1280, 720, 1);
  const E = (f, a) => page.evaluate(f, a);
  await page.addStyleTag({ content: 'body *:not(canvas) { visibility: hidden !important; } canvas { visibility: visible !important; }' });   // la 3D seule
  await E((key) => { save.joueur.pseudo = 'Maël'; showScreen('choix'); game.meteoLibre = {}; game.lumiereLibre = {}; startRace(key, { rejouer: true }); step(40); }, key);
  const views = {
    quai: [0, 1.6, -25, 0, 6, 220], est: [150, 2, -40, 1500, 150, -300], sud: [100, 2, 50, 200, 200, -900], ponton: [-150, 2.2, 130, -235, 1.5, 200], voiliers: [-170, 2.2, 120, -330, 6, 215],
    jetee: [150, 2.2, -40, 600, 8, -120], haut: [250, 170, -260, 0, 0, 160], ville: [-60, 30, 80, -200, 15, 300],
  };
  for (const [n, v] of Object.entries(views)) {
    if (only && !only.split(',').includes(n)) continue;
    await E((v) => { window.__doRender = true; camera.position.set(v[0], v[1], v[2]); camera.lookAt(v[3], v[4], v[5]); camera.updateMatrixWorld();
      water.position.set(v[0], 0, v[2]); renderReflection(); window.__render(scene, camera); window.__doRender = false; }, v);
    await page.locator('canvas').first().screenshot({ path: `${out}/${n}.png` });
  }
  if (!only || only.includes('depart')) {
    await E(() => { camInit = false; step(2); renderNow(); });
    await page.locator('canvas').first().screenshot({ path: `${out}/depart.png` });
  }
  await browser.close();
})();
