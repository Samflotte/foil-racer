// v2-18 : vue de drone au départ : images au fil du vol (caméra du jeu), état de la course, Entrée pour passer, Rejouer sans drone.
// Utilisation : node drone.cjs /chemin/ABSOLU/index.html /chemin/images [course1]
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, key = 'course1'] = process.argv.slice(2);
  require('fs').mkdirSync(out, { recursive: true });
  const { browser, page } = await open(file, 1280, 720, 1);
  const E = (f, a) => page.evaluate(f, a);
  const info = [];
  await E((key) => { save.joueur.pseudo = 'Maël'; showScreen('choix'); game.meteoLibre = {}; game.lumiereLibre = {}; startRace(key); window.__t0 = simTime; }, key);
  for (const T of [0, 1, 2, 3, 3.9, 4.6, 6.2]) {
    const st = await E((T) => { while (simTime - window.__t0 < T - 1e-6) step(1); renderNow();
      return { T, drone: !!race.drone, etat: rider.state, attente: +rider.stateTime.toFixed(2), avantPartez: race.goTime === Infinity ? null : +(race.goTime - simTime).toFixed(2),
        hud: !hud['course-hud'].hidden, message: hud.message.classList.contains('visible') ? hud.message.textContent : '', appels: renderer.info.render.calls, programmes: renderer.info.programs.length }; }, T);
    info.push(st);
    await page.screenshot({ path: `${out}/vol-${String(T).replace('.', '_')}.png` });
  }
  // Entrée pendant le drone : on passe, et pas de faux départ
  const skip = await E((key) => { endRace(); showScreen('choix'); startRace(key); step(30); press('Enter'); step(2);
    const a = { drone: !!race.drone, etat: rider.state, bloque: rider.blockedUntil, avantPartez: +(race.goTime - simTime).toFixed(2) };
    step(Math.ceil((race.goTime - simTime) * 60) + 6); press('Enter'); step(2);
    return { ...a, apresPartez: rider.state, bloqueApres: rider.blockedUntil }; }, key);
  // Rejouer et Recommencer : sans drone
  const rejouer = await E((key) => { endRace(); startRace(key, { rejouer: true }); return { drone: !!race.drone, avantPartez: +(race.goTime - simTime).toFixed(2), hud: !hud['course-hud'].hidden }; }, key);
  // Pause pendant le drone
  const pause = await E((key) => { endRace(); showScreen('choix'); startRace(key); step(20); press('Escape'); step(30); const t = race.drone.t; press('Escape'); step(1); const a = { pause: paused, t: +t.toFixed(2) }; step(400); return { ...a, apres: !!race.drone }; }, key);
  console.log(JSON.stringify({ info, skip, rejouer, pause }, null, 1));
  await browser.close();
})();
