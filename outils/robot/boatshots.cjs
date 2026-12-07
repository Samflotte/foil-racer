// node boatshots.cjs <index.html> <prefixe> : images du bateau et de son sillage (course 1)
const { open } = require('./harness.cjs');
(async () => {
  const [file, pre] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  await page.evaluate(() => {
    window.drive = (n) => { let burst = 0, next = 0;
      for (let i = 0; i < n; i++) {
        keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
        if (rider.state === 'vol' || rider.state === 'eauProfonde') {
          const T = guideTarget(race.tracker, rider.x, rider.z), rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
          if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
          const kmh = rider.speed * 3.6;
          if (rider.jumpY === 0 && race.obstacles.some(ob => Math.hypot(rider.x + Math.cos(rider.heading) * rider.speed * 0.25 - ob.x, rider.z + Math.sin(rider.heading) * rider.speed * 0.25 - ob.z) < CONFIG.obstacles[ob.type].rayon + 0.4)) press('ControlLeft');
          if (simTime >= next) { if (burst > 0) { press('Space'); burst--; next = simTime + 0.3; } else if (kmh < CONFIG.glisse.vitesseMax - 2.2 || (Math.abs(wakeAt(rider.x, rider.z, simTime)) > 0.05 && kmh < 24) || (rider.foamState === 'zone' && kmh < 24)) burst = 3; else next = simTime + 0.5; }
        }
        step(1);
      } };
    window.freeShot = (cam, look, fov = 50) => {
      camera.clearViewOffset && camera.clearViewOffset();
      camera.fov = fov; camera.aspect = 1280 / 720; camera.updateProjectionMatrix();
      camera.position.set(...cam); camera.lookAt(new THREE.Vector3(...look)); camera.updateMatrixWorld(true);
      water.position.set(camera.position.x, 0, camera.position.z);
      __render(scene, camera);
    };
    window.boatPos = (i) => { const b = boats[i].group.position; return [b.x, b.y, b.z]; };
  });
  const snap = async (name) => page.screenshot({ path: `${pre}-${name}.png` });
  await page.evaluate(() => { showScreen('accueil'); startRace('course1'); step(30); renderNow(); });
  await snap('1-ponton');
  await page.evaluate(() => { const n = Math.ceil((race.goTime - simTime) * 60) + 2; step(n); press('Enter'); drive(60 * 6); renderNow(); });
  await snap('2-jeu-6s');
  await page.evaluate(() => { const [x, y, z] = boatPos(0); const W = wakes[0]; freeShot([x - W.ux * 45 + W.nx * 40, 22, z - W.uz * 45 + W.nz * 40], [x - W.ux * 25, 0, z - W.uz * 25], 55); });
  await snap('3-sillage-haut');
  await page.evaluate(() => { const [x, y, z] = boatPos(0); const W = wakes[0]; freeShot([x + W.nx * 11 + W.ux * 4, 2.2, z + W.nz * 11 + W.uz * 4], [x, 0.9, z], 45); });
  await snap('4-bateau-pres');
  await page.evaluate(() => { drive(60 * 7); renderNow(); });
  await snap('5-jeu-13s');
  await page.evaluate(() => { const fx = Math.cos(rider.heading), fz = Math.sin(rider.heading); freeShot([rider.x - fx * 9 - fz * 5, 3.5, rider.z - fz * 9 + fx * 5], [rider.x + fx * 6, 0.3, rider.z + fz * 6], 55); });
  await snap('6-rider-sillage');
  const info = await page.evaluate(() => JSON.stringify({ t: +(simTime - race.goTime).toFixed(1), kmh: +(rider.speed * 3.6).toFixed(1), onWake: rider.onWake, h: +wakeAt(rider.x, rider.z, simTime).toFixed(2) }));
  console.log(info);
  await browser.close();
})();
