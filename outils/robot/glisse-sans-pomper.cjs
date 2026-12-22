// v2-21f : temps de vol sans pomper, de la vitesse max à la chute, pour les 4 ailes (lac 1, eau calme, ligne droite loin des bouées).
// Utilisation : node glisse-sans-pomper.cjs /chemin/ABSOLU/index.html [multiplicateurFreinage]
const { open } = require('./harness.cjs');
(async () => {
  const [file, mult] = process.argv.slice(2);
  const { browser, page } = await open(file, 320, 180, 1);
  const r = await page.evaluate((mult) => { if (mult) BASE.glisse.multiplicateurFreinage = +mult;
    const out = {};
    for (const aile of ['course', 'decouverte', 'polyvalente', 'fusee']) {
      wingKey = aile; applySettings();
      save.joueur.pseudo = 'Maël'; showScreen('choix'); game.meteoLibre = {}; game.lumiereLibre = {}; startRace('lac1', { rejouer: true });
      if (race.drone) droneEnd(true);
      step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter'); step(300);
      rider.x = 400; rider.z = -200; rider.heading = 0; rider.speed = CONFIG.glisse.vitesseMax / 3.6; rider.state = 'vol'; rider.turn = 0;
      const t0 = simTime; let n = 0; const vs = [];
      while (rider.state === 'vol' && n < 60 * 40) { rider.heading = 0; rider.z = -200; step(1); n++; if (n % 60 === 0) vs.push(+(rider.speed * 3.6).toFixed(1)); }
      out[aile] = { secondes: +(simTime - t0).toFixed(1), etat: rider.state, kmh: vs };
    }
    return out;
  }, mult);
  console.log(JSON.stringify(r));
  await browser.close();
})();
