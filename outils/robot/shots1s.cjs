const { open } = require('./harness.cjs');
(async () => {
  const [file, pre, attrape] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  await page.evaluate((att) => {
    window.__next = 0; window.__burst = 0;
    window.drive1 = () => {
      keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
      if (rider.state === 'vol' || rider.state === 'eauProfonde') {
        const T = guideTarget(race.tracker, rider.x, rider.z), rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
        if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
        const kmh = rider.speed * 3.6;
        if (rider.jumpY === 0 && race.obstacles.some(ob => Math.hypot(rider.x + Math.cos(rider.heading) * rider.speed * 0.25 - ob.x, rider.z + Math.sin(rider.heading) * rider.speed * 0.25 - ob.z) < CONFIG.obstacles[ob.type].rayon + 0.4)) press('ControlLeft');
        const onW = rider.onWake;
        if (simTime >= window.__next) { if (window.__burst > 0) { press('Space'); window.__burst--; window.__next = simTime + 0.3; } else if ((!onW && kmh < CONFIG.glisse.vitesseMax - 2.2) || (att && Math.abs(wakeAt(rider.x, rider.z, simTime)) > 0.05 && kmh < 26)) window.__burst = 3; else window.__next = simTime + 0.5; }
      }
      step(1);
    };
    window.vueDessus = () => {
      camera.clearViewOffset && camera.clearViewOffset(); camera.fov = 50; camera.aspect = 1280 / 720; camera.updateProjectionMatrix();
      camera.position.set(75, 230, -60); camera.lookAt(new THREE.Vector3(75, 0, 8)); camera.updateMatrixWorld(true);
      water.position.set(camera.position.x, 0, camera.position.z); __render(scene, camera);
    };
  }, !!attrape);
  await page.evaluate((K) => { showScreen('accueil'); startRace(K); step(Math.ceil((race.goTime - simTime) * 60) + 2); press('Enter'); }, process.env.K || 'course1');
  for (const T of (process.env.T || '3,6,12,17,21').split(',').map(Number)) {
    const info = await page.evaluate((T) => { while (simTime - race.goTime < T) drive1(); renderNow();
      return { t: T, kmh: +(rider.speed * 3.6).toFixed(1), onWake: rider.onWake, wave: document.querySelector('#vague') ? document.querySelector('#vague').textContent : '' }; }, T);
    await page.screenshot({ path: `${pre}-jeu-${T}.png` }); console.log(JSON.stringify(info));
    if (T === 12) { await page.evaluate(() => vueDessus()); await page.screenshot({ path: `${pre}-dessus.png` }); }
  }
  await browser.close();
})();
