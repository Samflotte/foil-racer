// v2-22a : coût du dessin (rendu logiciel = comparaison relative seulement) au lagon, au lac et au port : le coureur placé au
// milieu du parcours, 4 directions, N images chacune ; temps moyen par image et appels de dessin (rendu + reflet).
// Utilisation : node cout-lieux.cjs /chemin/ABSOLU/index.html [course1,lac1,port1] [N]
const { open } = require('./harness.cjs');
(async () => {
  const [file, keys = 'course1,lac1,port1', N = '6'] = process.argv.slice(2);
  const { browser, page } = await open(file, 960, 540, 1);
  const POS = { course1: [100, 10], lac1: [90, -60], port1: [40, -100] };
  for (const key of keys.split(',')) {
    const r = await page.evaluate(([key, pos, N]) => {
      save.joueur.pseudo = 'Maël'; showScreen('choix'); game.meteoLibre = {}; game.lumiereLibre = {}; startRace(key, { rejouer: true });
      if (race.drone) droneEnd(true);
      step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter'); step(90);
      const gl = renderer.getContext(), px = new Uint8Array(4), out = [];
      for (const cap of [0, 1.57, 3.14, 4.71]) {
        let t = 0, calls = 0;
        for (let i = 0; i < N + 2; i++) {
          rider.x = pos[0]; rider.z = pos[1]; rider.heading = cap; rider.speed = 6; rider.state = 'vol';
          window.__T += 1000 / 60; update(1 / 60); updateFarDetails();
          rider.x = pos[0]; rider.z = pos[1]; rider.heading = cap;
          const t0 = performance.now();
          renderer.info.autoReset = false; renderer.info.reset();
          renderReflection(); window.__render(scene, camera);
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          if (i >= 2) { t += performance.now() - t0; calls += renderer.info.render.calls; }
          renderer.info.autoReset = true;
        }
        out.push([+(t / N).toFixed(0), Math.round(calls / N)]);
      }
      return out;
    }, [key, POS[key], +N]);
    const ms = r.map(x => x[0]), avg = ms.reduce((a, b) => a + b, 0) / ms.length;
    console.log(key.padEnd(10), 'moyenne', avg.toFixed(0), 'ms  directions', ms.join(' / '), '  appels', r.map(x => x[1]).join(' / '));
  }
  await browser.close();
})();
