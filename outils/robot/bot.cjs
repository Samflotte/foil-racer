// node bot.cjs <index.html> <seeds> [overrideJSON] : un robot joue sans faute ; on note son temps et ceux des adversaires.
// overrideJSON : { "f": 1.21, "v": [20,18.7,18.9,18.3], "fall": 0 }  (fall = n° de seconde où le robot tombe exprès, 0 = jamais)
const { open } = require('./harness.cjs');
(async () => {
  const [file, seedsArg, ov] = process.argv.slice(2);
  const O = ov ? JSON.parse(ov) : {};
  const seeds = (seedsArg || '777').split(',').map(Number);
  const { browser, page } = await open(file, 640, 360, 1);
  const out = await page.evaluate(({ seeds, O }) => {
    if (O.noBoat) CONFIG.bateau.actif = false;
    if (O.eclab === false && CONFIG.eclaboussures) CONFIG.eclaboussures.actif = false;
    if (O.aspi === false && CONFIG.aspiration) CONFIG.aspiration.actif = false;   // v2-03 : sans aspiration
    if (O.parfait === false && CONFIG.glisse.pompeParfaite) CONFIG.glisse.pompeParfaite.actif = false;   // v2-02 : sans pompe parfaite
    if (O.hp === false && CONFIG.houlePrenable) CONFIG.houlePrenable.actif = false;   // v2-06 : sans vagues prenables
    if (O.hp && typeof O.hp === 'object') Object.assign(CONFIG.houlePrenable, O.hp);
    if (O.js) eval(O.js);
    if (O.mousse) Object.assign(CONFIG.vaguesMousse, O.mousse);
    if (O.level) levelKey = O.level; if (O.aile) wingKey = O.aile;
    if (O.f) CONFIG.facteurVitesse = O.f;
    if (O.v) O.v.forEach((v, i) => CONFIG.adversaires[i].vitesse = v);
    applySettings();
    const res = []; window.__tr = [];
    for (const key of (O.keys || ['entrainement', 'course1'])) for (const seed of seeds) {
      showScreen('accueil');
      { let s = seed; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
      startRace(key); if (race.drone) droneEnd(true); window.__reasons = []; window.__dr = 0; window.__dra = 0; window.__ow = 0; window.__wc = []; window.__was = false; window.__sf = []; window.__bw = 0; window.__bwa = [0,0,0,0]; window.__ch = 0; if (!window.__fp) { window.__fp = 1; const of = onPlayerFall; onPlayerFall = (x) => { window.__reasons.push([+(simTime - race.goTime).toFixed(1), x, +rider.x.toFixed(0), +rider.z.toFixed(0)]); of(x); }; }
      step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
      let lastIdx = 0; const bt = []; const wk = [0, 0, 0, 0, 0]; let burst = 0, nextPump = 0, nextJump = 0, maxV = 0, pumps = 0, fell = false, frames = 0;
      const vmax = CONFIG.glisse.vitesseMax;
      while (frames < 60 * 300) {
        frames++;
        keyboard.held.delete('ArrowLeft'); keyboard.held.delete('ArrowRight');
        if (race.tracker.idx !== lastIdx) { lastIdx = race.tracker.idx; bt.push(+(simTime - race.goTime).toFixed(1)); }
        if (race.finished || race.lost) break;
        const st = rider.state;
        if (O.fall && !fell && simTime - race.goTime > O.fall && st === 'vol') { fell = true; fall && fall('test'); }
        if (st === 'vol' || st === 'eauProfonde') {
          const T = guideTarget(race.tracker, rider.x, rider.z);
          const rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
          if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
          if (O.serre) { if (st === 'vol' && Math.abs(rel) > O.serre) keyboard.held.add('ArrowUp'); else keyboard.held.delete('ArrowUp'); }   // v2-05 : virage serré si l'écart d'angle dépasse O.serre rad
        }
        if (st === 'eauProfonde' && simTime >= nextPump) { press('Space'); nextPump = simTime + 0.45; }
        if (st === 'vol') {
          const kmh = rider.speed * 3.6; maxV = Math.max(maxV, kmh);
          if (burst > 0 && simTime >= nextPump) { press('Space'); pumps++; burst--; nextPump = simTime + (burst > 0 || !O.pause ? 0.3 : O.pause); }   // v2-21f : option pause = glisse (s) après chaque salve, comme un vrai joueur
          else if (burst === 0 && simTime >= nextPump && ((kmh < vmax - (rider.energy > (O.eHaut ?? 0.45) ? (O.marge ?? 2.2) : (O.margeBas ?? 5)) && !rider.onWave) || (O.attrape && (rider.onWake || rider.foamState === 'zone' || (O.attrape > 1 && Math.abs(wakeAt(rider.x, rider.z, simTime)) > 0.05)) && kmh < (rider.foamState === 'zone' ? 24 : wakeShape.c * 3.6 * 0.97)) || kmh < CONFIG.glisse.vitesseVol + 1.5)) { burst = 3; }
          if (burst === 0 && simTime >= nextPump) nextPump = simTime + 0.85;
          if (rider.jumpY === 0 && rider.jumpCooldown <= 0) {
            const fx = Math.cos(rider.heading), fz = Math.sin(rider.heading); let hit = false;
            for (let tt = 0; tt <= 0.35 && !hit; tt += 0.05) {
              const px = rider.x + fx * rider.speed * tt, pz = rider.z + fz * rider.speed * tt;
              for (const ob of race.obstacles) if (Math.hypot(px - ob.x, pz - ob.z) < CONFIG.obstacles[ob.type].rayon + 0.35) { hit = true; break; }
            }
            if (hit) press('ControlLeft');
          }
        }
        if (O.cible && frames % 30 === 0) { const c = O.cible; window.__tr.push(['C', +(simTime-race.goTime).toFixed(1), +wakeAt(c[0], c[1], simTime).toFixed(2), +Math.hypot(rider.x-c[0], rider.z-c[1]).toFixed(0), race.boat.slots.map(x => x ? 1 : 0).join('')]); }
        if (O.trace && frames % (O.every || 30) === 0 && st === "vol") window.__tr.push([+(simTime-race.goTime).toFixed(1), +(rider.speed*3.6).toFixed(1), +rider.energy.toFixed(2), +rider.height.toFixed(2), race.tracker.idx, rider.onWave?1:0, rider.onWake?1:0, +(wakes[0].on+wakes[1].on).toFixed(2), +foamAt(rider.x,rider.z,simTime).toFixed(2), rider.foamCaught?1:0, Math.round(rider.heading*57.3)]);
        { const sw = rider.state === 'vol' && rider.onWave && !rider.onWake && !rider.foamCaught; if (sw) window.__ow += 1 / 60; if (sw && !window.__was) { window.__wc.push(+(simTime - race.goTime).toFixed(1)); const w = waves.find(v => v.surf); window.__sf.push(+serieFactor(w, rider.x, rider.z, simTime).toFixed(2)); } window.__was = sw; } if (rider.bigWave) window.__bw += 1 / 60; window.__ch = Math.max(window.__ch, rider.waveChain || 0); opponents.forEach((o, i) => { if (o.bigWave) window.__bwa[i] += 1 / 60; }); if (rider.onWake) wk[0] += 1 / 60; if ((rider.draft || 0) > 0.5) window.__dr = (window.__dr || 0) + 1 / 60; opponents.forEach(o => { if ((o.draft || 0) > 0.5) window.__dra = (window.__dra || 0) + 1 / 60; }); opponents.forEach((o, i) => { if (o.onWake) wk[i + 1] += 1 / 60; });
        step(1);
      }
      const r = { reasons: window.__reasons, key, seed, joueur: race.finished ? +race.finishTime.toFixed(2) : null, lost: race.lost, chutes: rider.falls, maxV: +maxV.toFixed(1), pumps, bt };
      // on laisse les adversaires finir
      race.endAt = Infinity; let k = 0; const ft = opponents.map(o => o.finished ? o.finishTime : null);
      while (opponents.some(o => o.active && !o.finished) && k++ < 60 * 120) { step(1); opponents.forEach((o, i) => { if (o.onWake) wk[i + 1] += 1 / 60; }); opponents.forEach((o, i) => { if (o.finished && ft[i] === null) ft[i] = simTime - race.goTime; }); }
      r.adv = opponents.map((o, i) => [o.def.nom.split(' ')[0], o.active ? +ft[i].toFixed(2) : null, o.pontoonFalls || 0]).filter(a => a[1] !== null);
      r.wake = wk.map(x => +x.toFixed(1)); r.aspi = [+window.__dr.toFixed(1), +window.__dra.toFixed(1)]; r.houle = { s: +window.__ow.toFixed(1), n: window.__wc.length, t: window.__wc, sf: window.__sf, bw: +window.__bw.toFixed(1), ch: window.__ch, bwa: window.__bwa.map(x => +x.toFixed(1)) }; res.push(r);
    }
    return O.trace ? { res, tr: window.__tr } : res;
  }, { seeds, O });
  if (O.trace) { for (const r of out.tr) console.log(r.join(' ')); for (const r of out.res) console.log(JSON.stringify(r)); } else for (const r of out) console.log(JSON.stringify(r));
  await browser.close();
})();
