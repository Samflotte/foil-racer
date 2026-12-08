// v2-15 : patates de corail vues d'en haut (9 m), à 6 endroits du plan d'eau (poissons écartés).
// Utilisation : node coraux.cjs /chemin/index.html /chemin/images
const { open } = require('./harness.cjs');
(async () => {
  const [file, out] = process.argv.slice(2);
  require('fs').mkdirSync(out, { recursive: true });
  const { browser, page } = await open(file, 1280, 720, 1);
  const E = (f, a) => page.evaluate(f, a);
  await E(() => { save.joueur.pseudo = 'Maël'; showScreen('accueil'); ecran.hidden = true; step(60);
    if (typeof fishSchools !== 'undefined') fishSchools.forEach(s => { s.x = 1e5; s.z = 1e5; }); });
  const views = {}; [[150,-20],[100,60],[250,-80],[300,40],[60,-120],[200,120]].forEach(([x,z],i)=>views['h'+i]=[x,9,z,x+0.01,0,z+7]);
  for (const [n, v] of Object.entries(views)) {
    await E((v) => { window.__doRender = true; if (typeof fishUpdate === 'function') fishUpdate(0);
      camera.position.set(v[0], v[1], v[2]); camera.lookAt(v[3], v[4], v[5]); camera.updateMatrixWorld();
      water.position.set(v[0], 0, v[2]);
      if (typeof renderReflection === 'function') renderReflection(); window.__render(scene, camera); window.__doRender = false; }, v);
    await page.screenshot({ path: `${out}/${n}.png` });
  }
  await browser.close();
})();
