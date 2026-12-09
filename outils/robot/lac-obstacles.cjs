// v2-21c : gros plans des obstacles du lac (cygne, canard, bois flotté), puis vue à hauteur de la caméra du jeu.
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, key] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  await page.evaluate(k => { showScreen('accueil'); startRace(k); droneEnd(true); step(Math.ceil((race.goTime - simTime) * 60) + 2); press('Enter'); step(120); }, key || 'lac1');
  for (const [type, d, h] of [['cygne', 3.2, 1.0], ['canard', 2.2, 0.7], ['bois', 3.5, 1.1], ['cygne', 9, 1.7]]) {
    await page.evaluate(([type, d, h]) => {
      const o = race.obstacles.find(x => x.type === type && Math.hypot(x.x - rider.x, x.z - rider.z) > 20) || race.obstacles.find(x => x.type === type);
      camera.position.set(o.x + d * 0.8, h, o.z + d * 0.6); camera.lookAt(o.x, 0.25, o.z); camera.updateMatrixWorld();
      window.__doRender = true; renderReflection(); renderer.render(scene, camera); window.__doRender = false;
    }, [type, d, h]);
    await page.screenshot({ path: `${out}-${type}-${d}.png` });
  }
  await browser.close();
})();
