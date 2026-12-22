// v2-57 : le commentateur. Un robot joue des courses (avec des chutes voulues) ; on note ce qui est dit, et quand.
// Utilisation : node commentateur.cjs /chemin/ABSOLU/index-avec-voix.html [course1,lac1,port1]
// Vérifie : 10 s de silence entre deux phrases (sauf arrivée et 3 vies perdues), silence en pause, en freestyle, en surf, dans la
// démo et à volume 0, et la ligne « Commentateur » des Options.
const { open } = require('./harness.cjs');
(async () => {
  const keys = (process.argv[3] || 'course1,lac1').split(',');
  const { browser, page } = await open(process.argv[2], 640, 360, 1);
  const out = await page.evaluate((keys) => {
    const out = [], check = (ok, t) => out.push(`${ok ? 'OK  ' : 'RATÉ'} ${t}`);
    save.joueur.pseudo = 'Robot';
    check(commentOn(), 'des voix dans ce fichier');
    // Un robot simple : il suit la flèche, pompe par 3 ; falls = secondes où il tombe exprès, miss = seconde où il est bloqué (bouée ratée)
    const play = (key, falls, opts = {}) => {
      const from = comment.log.length;
      startRace(key, opts);
      while (race.drone) step(1);
      const t0 = comment.t;
      step(Math.ceil((race.goTime - simTime) * 60) + 12); press('Enter');
      let burst = 0, next = 0, f = 0; const F = [...falls];
      for (let n = 0; n < 60 * 200 && !race.finished && !race.lost; n++) {
        const t = simTime - race.goTime, st = rider.state;
        keyboard.held.clear();
        if (F.length && t > F[0] && st === 'vol' && rider.protect <= 0) { F.shift(); fall(['Plus assez de vitesse : relance une salve plus tôt !', 'Tu as heurté une tortue', 'L\'aile est sortie de l\'eau'][f++ % 3]); }
        if (st === 'vol' || st === 'eauProfonde') {
          const T = guideTarget(race.tracker, rider.x, rider.z), rel = wrapAngle(Math.atan2(T.z - rider.z, T.x - rider.x) - rider.heading);
          if (rel > 0.04) keyboard.held.add('ArrowRight'); else if (rel < -0.04) keyboard.held.add('ArrowLeft');
          if (simTime >= next) {
            if (st === 'eauProfonde') { press('Space'); next = simTime + 0.45; }
            else if (burst > 0) { press('Space'); burst--; next = simTime + 0.3; }
            else if ((rider.speed * 3.6 < CONFIG.glisse.vitesseMax - (rider.energy > 0.45 ? 2.2 : 5) && !rider.onWave) || rider.speed * 3.6 < CONFIG.glisse.vitesseVol + 1.5) burst = 3;
            else next = simTime + 0.2;
          }
          if (st === 'vol' && rider.jumpY === 0 && rider.jumpCooldown <= 0) {   // il saute les obstacles
            const fx = Math.cos(rider.heading) * rider.speed, fz = Math.sin(rider.heading) * rider.speed;
            if ([0, 0.1, 0.2, 0.3].some(d => race.obstacles.some(o => Math.hypot(rider.x + fx * d - o.x, rider.z + fz * d - o.z) < CONFIG.obstacles[o.type].rayon + 0.35))) press('ControlLeft');
          }
          if (opts.miss && t > opts.miss && st === 'vol') { opts.miss = 0; blockPlayer(); }
        }
        step(1);
      }
      const fin = race.finished ? `arrivé ${race.place}e en ${fmtTime(race.finishTime)}` : race.lost ? 'plus de vies' : 'pas fini';
      step(60 * 4);
      const said = comment.log.slice(from);
      out.push(`---- ${key}, ${falls.length} chute(s) voulue(s), ${rider.falls} en tout : ${fin}`);
      for (const [t, id, m] of said) out.push(`     ${(t - t0).toFixed(1).padStart(6)} s  ${id.padEnd(3)} ${m}`);
      for (let i = 1; i < said.length; i++) {
        const free = /^place|record|perdu/.test(said[i][2]), gap = said[i][0] - said[i - 1][0] - VOICES[said[i - 1][1]].d;
        if (!free && gap < CONFIG.commentateur.ecart - 0.02) check(false, `silence de ${gap.toFixed(1)} s seulement avant ${said[i][1]}`);
      }
      return said;
    };
    for (const key of keys) {
      const a = play(key, []);
      check(a.length && /^place|^record|^perdu/.test(a[a.length - 1][2]), key + ' : la fin de course est commentée');
      play(key, [15, 40], { rejouer: true });
      play(key, [], { rejouer: true, miss: 20 });
      const c = play(key, [12, 26, 40], { rejouer: true });
      check(c.length && c[c.length - 1][2] === 'perdu', key + ' : les 3 vies perdues sont commentées');
    }
    // Pause : rien n'est dit, et une phrase prête est oubliée
    startRace(keys[0], { rejouer: true }); step(60 * 3); comment.until = -99; comment.next = null;
    commentSay(['chute'], 'calme', 0.5); setPaused(true); let n = comment.log.length; step(120);
    check(comment.log.length === n && !comment.next, 'pause : silence'); setPaused(false);
    // Volume 0, freestyle, surf, démo : silence
    const silent = (name, begin) => { n = comment.log.length; begin(); step(60 * 12); check(comment.log.length === n, name + ' : silence'); endRace(); showScreen('accueil'); };
    save.options.commentateur = 0; silent('volume à 0', () => startRace(keys[0])); save.options.commentateur = 10;
    const fk = Object.keys(CONFIG.parcours).find(k => CONFIG.parcours[k].freestyle), sk = Object.keys(CONFIG.parcours).find(k => CONFIG.parcours[k].surf);
    if (fk) silent('freestyle', () => startRace(fk));
    if (sk) silent('surf', () => startRace(sk));
    check(optionsRows().some(r => r.label === 'Commentateur'), 'Options : ligne « Commentateur »');
    out.push('phrases entendues : ' + Object.keys(comment.heard).length + ' sur ' + Object.keys(VOICES).length);
    return out;
  }, keys);
  console.log(out.join('\n'));
  await browser.close();
})();
