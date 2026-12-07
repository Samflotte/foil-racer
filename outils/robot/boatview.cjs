// node boatview.cjs <index.html> <prefixe> <parcours> : image caméra du jeu quand le bateau est bien visible, puis sur le sillage
const { open } = require('./harness.cjs');
(async () => {
  const [file, pre, key] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  const src = require('fs').readFileSync(__dirname + '/boatshots.cjs', 'utf8');
  const driveSrc = src.slice(src.indexOf('window.drive ='), src.indexOf('window.freeShot ='));
  await page.evaluate(driveSrc);
  const res = await page.evaluate((key) => {
    showScreen('accueil'); startRace(key); const n = Math.ceil((race.goTime - simTime) * 60) + 2; step(n); press('Enter');
    const fr = new THREE.Frustum(), m = new THREE.Matrix4(), out = {};
    for (let k = 0; k < 140; k++) {
      drive(30);
      const b = boats.find(x => x && x.group.visible);
      if (!out.vue && b && b.group.material !== null) {
        camera.updateMatrixWorld(true); m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); fr.setFromProjectionMatrix(m);
        const d = camera.position.distanceTo(b.group.position);
        if (fr.containsPoint(b.group.position) && d < 110 && d > 35) { out.vue = +(simTime - race.goTime).toFixed(1); return out; }
      }
    }
    return out;
  }, key);
  await page.evaluate(() => renderNow());
  await page.screenshot({ path: `${pre}-vue-bateau.png` });
  const res2 = await page.evaluate(() => { for (let k = 0; k < 200; k++) { drive(15); if (rider.onWake && rider.speed * 3.6 > 24.5) return +(simTime - race.goTime).toFixed(1); } return null; });
  await page.evaluate(() => renderNow());
  await page.screenshot({ path: `${pre}-sur-sillage.png` });
  console.log(JSON.stringify(res), res2);
  await browser.close();
})();
