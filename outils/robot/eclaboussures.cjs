// node eclaboussures.cjs <html> <outdir> <tStop> : le robot joue la course 1 ; images à tStop (vol), contact avec l'eau, chute
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, tStopArg] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  const r = await page.evaluate((tStop) => {
    save.joueur.pseudo = 'Maël';
    showScreen('accueil');
    { let s = 773; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    startRace('course1');
    step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
    let burst = 0, nextPump = 0, frames = 0; const vmax = CONFIG.glisse.vitesseMax;
    while (frames++ < 60 * 200 && !race.finished) {
      keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
      const st = rider.state;
      if (st === 'vol' || st === 'eauProfonde') {
        const T = guideTarget(race.tracker, rider.x, rider.z);
        const rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
        if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
      }
      if (st === 'eauProfonde' && simTime >= nextPump) { press('Space'); nextPump = simTime + 0.45; }
      if (st === 'vol') {
        const kmh = rider.speed * 3.6;
        if (burst > 0 && simTime >= nextPump) { press('Space'); burst--; nextPump = simTime + 0.3; }
        else if (burst === 0 && simTime >= nextPump && ((kmh < vmax - 2.2 && !rider.onWave) || kmh < CONFIG.glisse.vitesseVol + 1.5)) burst = 3;
        if (burst === 0 && simTime >= nextPump) nextPump = simTime + 0.85;
        if (rider.jumpY === 0 && rider.jumpCooldown <= 0) {
          const fx = Math.cos(rider.heading), fz = Math.sin(rider.heading); let hit = false;
          for (let tt = 0; tt <= 0.35 && !hit; tt += 0.05) { const px = rider.x + fx * rider.speed * tt, pz = rider.z + fz * rider.speed * tt;
            for (const ob of race.obstacles) if (Math.hypot(px - ob.x, pz - ob.z) < CONFIG.obstacles[ob.type].rayon + 0.35) { hit = true; break; } }
          if (hit) press('ControlLeft');
        }
      }
      step(1);
      const t = simTime - race.goTime;
      if (tStop ? t >= tStop : (rider.draft || 0) >= 1) break;
    }
    return { t: +(simTime - race.goTime).toFixed(2), draft: rider.draft, kmh: +(rider.speed * 3.6).toFixed(1) };
  }, tStopArg ? +tStopArg : 0);
  console.log(JSON.stringify(r));
  await page.evaluate(() => renderNow());
  await page.screenshot({ path: `${out}/vol.png` });
  await page.evaluate(() => { rider.height = 0.0; rider.heightVel = 0; step(6); renderNow(); });
  await page.screenshot({ path: `${out}/contact.png` });
  await page.evaluate(() => { rider.protect = 0; rider.state = 'vol'; fall('test'); step(40); renderNow(); });
  await page.screenshot({ path: `${out}/chute.png` });
  await browser.close();
})();
