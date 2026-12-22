// v2-19 : le robot joue une course jusqu'à l'arrivée, puis images du ralenti (2 angles), Entrée pour passer, coût de l'enregistrement.
// Utilisation : [AVANT=1] node ralenti.cjs /chemin/ABSOLU/index.html /chemin/images [course1]   (AVANT=1 : version sans ralenti, image juste avant le podium)
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, key = 'course1'] = process.argv.slice(2);
  require('fs').mkdirSync(out, { recursive: true });
  const { browser, page } = await open(file, 1280, 720, 1);
  const E = (f, a) => page.evaluate(f, a);
  const drive = (key) => {
    save.joueur.pseudo = 'Maël'; showScreen('choix'); game.meteoLibre = {}; game.lumiereLibre = {}; startRace(key, { rejouer: true });
    step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
    let burst = 0, nextPump = 0, frames = 0; const vmax = CONFIG.glisse.vitesseMax;
    while (frames++ < 60 * 200 && !race.finished && !race.lost) {
      keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
      const st = rider.state;
      if (st === 'vol' || st === 'eauProfonde') {
        const T = guideTarget(race.tracker, rider.x, rider.z), rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
        if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
      }
      if (st === 'eauProfonde' && simTime >= nextPump) { press('Space'); nextPump = simTime + 0.45; }
      if (st === 'vol') {
        const kmh = rider.speed * 3.6;
        if (burst > 0 && simTime >= nextPump) { press('Space'); burst--; nextPump = simTime + 0.3; }
        else if (burst === 0 && simTime >= nextPump && ((kmh < vmax - 2.2 && !rider.onWave) || kmh < CONFIG.glisse.vitesseVol + 1.5)) burst = 3;
        if (burst === 0 && simTime >= nextPump) nextPump = simTime + 0.85;
        if (rider.jumpY === 0 && rider.jumpCooldown <= 0) { const fx = Math.cos(rider.heading), fz = Math.sin(rider.heading); let hit = false;
          for (let tt = 0; tt <= 0.35 && !hit; tt += 0.05) { const px = rider.x + fx * rider.speed * tt, pz = rider.z + fz * rider.speed * tt;
            for (const ob of race.obstacles) if (Math.hypot(px - ob.x, pz - ob.z) < CONFIG.obstacles[ob.type].rayon + 0.35) { hit = true; break; } }
          if (hit) press('ControlLeft'); }
      }
      step(1);
    }
    keyboard.held.clear();
    return { fini: race.finished, perdu: race.lost, chrono: race.finishTime, noeuds: race.rec ? race.rec.nodes.length : 0, images: race.rec ? race.rec.frames.length : 0 };
  };
  const r = await E(drive, key);
  if (process.env.AVANT) {   // version d'avant : l'image juste avant le podium, avec la caméra du jeu
    await E(() => { while (simTime < race.endAt - 0.05) step(1); renderNow(); });
    await page.screenshot({ path: `${out}/avant-podium.png` }); await browser.close(); return;
  }
  // coût de l'enregistrement
  r.msParImage = await E(() => { const t0 = performance.now(); for (let i = 0; i < 200; i++) { const f = race.finished; race.finished = false; replayRecord(); race.finished = f; } return +((performance.now() - t0) / 200).toFixed(3); });
  await E(() => { while (!(race.replay && race.replay.on)) step(1); });
  r.ralenti = await E(() => ({ t0: +(race.replay.t0 - race.lineTime).toFixed(2), t1: +(race.replay.t1 - race.lineTime).toFixed(2), hud: !hud['course-hud'].hidden, tele: hud.tele.textContent }));
  for (const T of [0.3, 1.5, 2.7, 3.3, 4.5, 5.7]) {
    await E((T) => { while (race.replay.t < T) step(1); renderNow(); }, T);
    await page.screenshot({ path: `${out}/ralenti-${String(T).replace('.', '_')}.png` });
  }
  await E(() => { step(40); renderNow(); });
  r.apres = await E(() => ({ ecran: game.screen, tele: hud.tele.hidden }));
  await page.screenshot({ path: `${out}/podium.png` });
  // Entrée pour passer
  const r2 = await E(drive, key);
  r.passer = await E(() => { while (!(race.replay && race.replay.on)) step(1); step(20); press('Enter'); step(2); return { ecran: game.screen }; });
  console.log(JSON.stringify(r, null, 1));
  await browser.close();
})();
