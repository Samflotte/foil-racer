// v2-52 : chocs entre coureurs. node chocs.cjs /chemin/ABSOLU/index.html [/chemin/prefixe] [course1]
// Place Nina à côté du joueur, sur une route qui le coupe, et vérifie : les deux tombent, une seule vie perdue, pas de choc
// en sautant, juste après un départ, à l'arrivée ; chute entre adversaires ; écart après le choc. Avec un préfixe : images de la caméra du jeu.
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, key = 'course1'] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  await page.evaluate(() => {
    window.prep = (key, o = {}) => {
      showScreen('accueil');
      { let s = 5; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
      window.__doRender = true; startRace(key); if (race.drone) droneEnd(true); window.__doRender = false;
      race.obstacles = []; step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
      let next = 0; const until = simTime + (o.t || 5);
      while (simTime < until) { if (rider.state === 'vol' && simTime > next) { press('Space'); next = simTime + 0.35 + (rider.speed * 3.6 > 20 ? 1 : 0); } step(1); }
      const n = opponents[2]; opponents.forEach(p => { if (p !== n) p.active = false; });
      const fx = Math.cos(rider.heading), fz = Math.sin(rider.heading), side = o.side ?? -1.8;
      Object.assign(n, { x: rider.x + fx * 0.3 - fz * side, z: rider.z + fz * 0.3 + fx * side, heading: rider.heading, speed: rider.speed, state: 'vol', stateTime: 5, jumpY: 0, jumpVel: 0, height: rider.height, blockEnd: 0, tracker: JSON.parse(JSON.stringify(race.tracker)), aim: race.tracker.idx });
      if ('flyTime' in n) n.flyTime = o.fly ?? 10;
      return n;
    };
    // le joueur vise Nina (elle suit sa route vers la bouée)
    window.go = (n, s, jump) => { const r = { min: 9, choc: null }; const t0 = simTime;
      for (let i = 0; i < s * 60; i++) { keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
        if (rider.state === 'vol') { const l = Math.hypot(n.x - rider.x, n.z - rider.z) > 1.5 ? 0.35 : 0.1;
          const rel = wrapAngle(Math.atan2(n.z + Math.sin(n.heading) * n.speed * l - rider.z, n.x + Math.cos(n.heading) * n.speed * l - rider.x) - rider.heading); keyboard.held.add(rel > 0 ? 'ArrowRight' : 'ArrowLeft'); if (jump && i % 20 === 0) press('ControlLeft'); }
        step(1); const d = Math.hypot(rider.x - n.x, rider.z - n.z); if (rider.state === 'vol') r.min = Math.min(r.min, d); if (rider.state === 'chute' && r.choc === null) r.choc = +(simTime - t0).toFixed(2); }
      keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight'); return { min: +r.min.toFixed(2), choc: r.choc, toi: rider.state, elle: n.state, vies: race.lives, raison: rider.fallReason, chutes: rider.falls, ecart: +Math.hypot(rider.x - n.x, rider.z - n.z).toFixed(2) }; };
  });
  const T = async (nom, f, a) => console.log(nom, JSON.stringify(await page.evaluate(f, a)));
  await T('choc de côté, 2,5 s :', (k) => go(prep(k), 2.5), key);
  await T('  puis 9 s plus tard :', () => { const v = race.lives; step(60 * 9); return { vies: race.lives, avant: v, elle: opponents[2].state, toi: rider.state, ecart: +Math.hypot(rider.x - opponents[2].x, rider.z - opponents[2].z).toFixed(2) }; });
  await T('pendant ses 3 premières s de vol :', (k) => go(prep(k, { fly: 0 }), 2.5), key);
  await T('joueur en l\'air (saut) :', (k) => { const n = prep(k, { side: 0.3 }); rider.jumpY = 0.9; rider.jumpVel = 0; const r = go(n, 0.15); return r; }, key);
  await T('joueur protégé :', (k) => { const n = prep(k); rider.protect = 9; return go(n, 2.5); }, key);
  await T('deux adversaires :', (k) => { const n = prep(k, { side: 12 }), m = opponents[3]; m.active = true; Object.assign(m, { tracker: JSON.parse(JSON.stringify(race.tracker)), aim: race.tracker.idx, x: n.x + 0.5, z: n.z + 0.5, heading: n.heading, speed: n.speed, state: 'vol', stateTime: 5, jumpY: 0, height: n.height }); m.flyTime = 10; step(2); return { nina: n.state, max: m.state, vies: race.lives, toi: rider.state }; }, key);
  await T('entraînement (vies illimitées) :', () => { prep('entrainement'); return { actifs: opponents.filter(o => o.active).length, vies: String(race.lives) }; });
  if (out) {
    await page.evaluate((k) => { window.__n = prep(k); }, key);
    let i = 0;
    for (const s of [0.4, 0.45, 0.5, 1.2]) { await page.evaluate((s) => { go(window.__n, s); renderNow(); }, s); await page.screenshot({ path: `${out}-${++i}.png` }); }
  }
  await browser.close();
})();
