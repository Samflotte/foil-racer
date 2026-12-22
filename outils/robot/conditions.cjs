// v2-50 : images caméra du jeu d'une course sous plusieurs lumières et météos (course libre), jouée par un robot simple.
// Utilisation : node conditions.cjs /chemin/ABSOLU/index.html /chemin/prefixe course1 12 matin:calme,crepuscule:vent
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, key, tA, list] = process.argv.slice(2);
  const { browser, page } = await open(file, 960, 540, 1);
  for (const c of list.split(',')) {
    const [lum, met] = c.split(':');
    const r = await page.evaluate(({ key, tStop, lum, met }) => {
      window.__doRender = true; save.joueur.pseudo = 'Maël'; showScreen('accueil');   // dessin allumé : la lumière du ciel se refait
      game.meteoLibre = { [key]: met }; game.lumiereLibre = { [key]: lum };
      { let s = 771; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
      startRace(key, { rejouer: true }); window.__doRender = false;
      step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
      let burst = 0, next = 0;
      while (simTime - race.goTime < tStop) {
        keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
        if (rider.state === 'vol') {
          const T = guideTarget(race.tracker, rider.x, rider.z), rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
          if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
          if (burst > 0 && simTime >= next) { press('Space'); burst--; next = simTime + 0.3; }
          else if (burst === 0 && simTime >= next && rider.speed * 3.6 < CONFIG.glisse.vitesseMax - 2.2) burst = 3;
          if (burst === 0 && simTime >= next) next = simTime + 0.85;
        }
        step(1);
      }
      return { lumiere: lightId, meteo: race.meteo.id, x: +rider.x.toFixed(1), t: +(simTime - race.goTime).toFixed(1) };
    }, { key, tStop: +tA, lum, met });
    console.log(JSON.stringify(r));
    await page.evaluate(() => renderNow());
    await page.screenshot({ path: `${out}-${key}-${lum}-${met}.png` });
  }
  await browser.close();
})();
