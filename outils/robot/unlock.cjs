const { open } = require('./harness.cjs');
(async () => {
  const { browser, page } = await open(process.argv[2], 1280, 720, 1);
  page.on('console', m => console.log('LOG', m.text()));
  const out = await page.evaluate(() => {
    const r = {};
    r.avant = { c2: courseOpen('course2'), label: courseLabel('course2'), info: courseInfo('course2') };
    // une course 1 jouée par le robot
    window.__next = 0; window.__burst = 0;
    showScreen('accueil'); startRace('course1'); step(Math.ceil((race.goTime - simTime) * 60) + 2); press('Enter');
    let k = 0;
    while (!race.finished && k++ < 60 * 150) {
      keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
      if (rider.state === 'vol' || rider.state === 'eauProfonde') {
        const T = guideTarget(race.tracker, rider.x, rider.z), rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
        if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
        if (rider.jumpY === 0 && race.obstacles.some(ob => Math.hypot(rider.x + Math.cos(rider.heading) * rider.speed * 0.25 - ob.x, rider.z + Math.sin(rider.heading) * rider.speed * 0.25 - ob.z) < CONFIG.obstacles[ob.type].rayon + 0.4)) press('ControlLeft');
        const kmh = rider.speed * 3.6;
        if (simTime >= window.__next) { if (window.__burst > 0) { press('Space'); window.__burst--; window.__next = simTime + 0.3; } else if (kmh < CONFIG.glisse.vitesseMax - 2.2) window.__burst = 3; else window.__next = simTime + 0.5; }
      }
      step(1);
    }
    const pl = race.place, ul = race.unlock; step(60 * 9);
    r.apres = { place: pl, unlock: ul, c2: courseOpen('course2'), label: courseLabel('course2'), info: courseInfo('course2'), sauve: localStorage.getItem('foilracer.v1') };
    return r;
  });
  console.log(JSON.stringify(out, null, 1));
  await page.evaluate(() => { showScreen('accueil'); }); await page.evaluate(() => { game.courseChoisie = 'course2'; showScreen('choix'); });
  await page.evaluate(() => renderNow());
  await page.screenshot({ path: '/tmp/w/shots/menu-course2.png' });
  await browser.close();
})();
