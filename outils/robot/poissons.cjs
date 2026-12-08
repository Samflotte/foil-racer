// v2-15 : bancs de poissons et coraux vus de près : caméra du jeu + vue plongeante, bancs placés devant la caméra.
// Utilisation : [COURSE=entrainement] node poissons.cjs /chemin/index.html /chemin/images
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, W = 1280, H = 720] = process.argv.slice(2);
  require('fs').mkdirSync(out, { recursive: true });
  const { browser, page } = await open(file, +W, +H, 1);
  const E = (f, a) => page.evaluate(f, a);
  await E((course) => { save.joueur.pseudo = 'Maël'; showScreen('choix'); startRace(course); step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
    for (let i = 0; i < 60 * 5; i++) { keyboard.held.add('Space'); step(1); } keyboard.held.delete('Space'); }, process.env.COURSE || 'course1');
  const place = () => E(() => {
    if (typeof fishSchools === 'undefined') return;
    const f = new THREE.Vector3(); camera.getWorldDirection(f); f.y = 0; f.normalize();
    const L = new THREE.Vector3(-f.z, 0, f.x);
    [[9, -2.5], [14, 3], [22, -4], [30, 5], [6, 4], [40, 0]].forEach(([d, l], i) => { const s = fishSchools[i]; if (!s) return;
      s.x = camera.position.x + f.x * d + L.x * l; s.z = camera.position.z + f.z * d + L.z * l; s.heading = Math.atan2(f.z, f.x) + 0.5 * i; s.spread = 0; });
    fishUpdate(0);
  });
  await place();
  await E(() => { renderNow(); });
  await page.screenshot({ path: `${out}/jeu.png` });
  // vue plongeante : 3 m au-dessus de l'eau, regard 40° vers le bas
  await E(() => {
    const f = new THREE.Vector3(); camera.getWorldDirection(f); f.y = 0; f.normalize();
    const p = camera.position.clone();
    window.__doRender = true;
    camera.position.set(p.x, 3.2, p.z); camera.lookAt(p.x + f.x * 6, 0, p.z + f.z * 6); camera.updateMatrixWorld();
    if (typeof renderReflection === 'function') renderReflection(); window.__render(scene, camera);
    window.__doRender = false;
  });
  await page.screenshot({ path: `${out}/plongee.png` });
  await browser.close();
})();
