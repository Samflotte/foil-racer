// v2-50 : météo et lumière au hasard en course libre, en passant par les vrais boutons des menus.
// Utilisation : node hasard-libre.cjs /chemin/ABSOLU/index.html
const { open } = require('./harness.cjs');
(async () => {
  const { browser, page } = await open(process.argv[2], 640, 360, 1);
  const res = await page.evaluate(() => {
    const out = [], ok = (nom, vrai, info = '') => out.push(`${vrai ? 'OK ' : 'RATÉ'} ${nom} ${info}`);
    const btn = (t) => { const r = screenRows().find(r => r.label.startsWith(t)); if (!r) throw new Error('bouton absent : ' + t + ' sur ' + game.screen); r.action(); renderScreen(); };
    const now = () => race.meteo.id + '/' + lightId, plain = () => ecranCarte.textContent;
    const M = CONFIG.meteo, L = CONFIG.lumiere, lieu = (k) => CONFIG.parcours[k].lieu || 'lagon';
    save.joueur.pseudo = 'Maël';
    const seen = {};
    for (const key of TOUTES) {
      let bad = [], prev = '', same = 0; seen[key] = { m: new Set(), l: new Set() };
      for (let n = 0; n < 12; n++) {
        game.screen = 'accueil'; showScreen('choix'); game.courseChoisie = key; renderScreen();
        const W = weatherOf(key), T = L.types[lightOf(key)], txt = plain();
        if (!txt.includes(W.nom + (T.dans || ''))) bad.push('choix : ' + W.nom);
        btn('Partir'); showScreen('choix'); btn('Partir');   // retour des ailes : rien ne change
        btn('C\'est parti'); if (race.drone) droneEnd(true);
        if (race.meteo.id !== W.id || L.types[lightId] !== T) bad.push('départ différent de l\'écran');
        for (let k = 0; k < 3; k++) {   // pause puis « Recommencer », ou arrivée puis « Rejouer »
          const [m, l] = now().split('/'); seen[key].m.add(m); seen[key].l.add(l);
          if (key !== 'entrainement' && !M.auHasard[lieu(key)].includes(m)) bad.push('météo interdite ici : ' + m);
          prev = now(); step(20);
          if (k % 2) { setPaused(true); renderScreen(); btn('Recommencer'); }
          else { playerFinish(95); showScreen('podium'); btn('Rejouer'); }
          const [m2, l2] = now().split('/');
          if (l2 === l || (key !== 'entrainement' && m2 === m)) same++;
        }
        endRace();
      }
      ok(key, !bad.length && !same, `météos : ${[...seen[key].m].join(' ')} | lumières : ${seen[key].l.size}/7 ${bad.join(' ; ')} ${same ? same + ' fois la même' : ''}`);
    }
    // Carrière : toujours les conditions fixées, même après des courses libres
    for (const e of CONFIG.carriere.etapes) for (const key of champDef(e.id).courses) {
      showScreen('choix'); game.champ = true; game.etape = e.id; game.courseChoisie = key; startRace(key); if (race.drone) droneEnd(true);
      const a = now(), want = M.parCourse[key] + '/' + (L.parCourse[key] || 'jour');
      setPaused(true); renderScreen(); btn('Recommencer');
      ok('carrière ' + key, a === want && now() === want && race.champ, now());
      endRace();
    }
    // Démo : toujours la même
    const demo = new Set();
    for (let i = 0; i < 4; i++) { showScreen('accueil'); showScreen('choix'); showScreen('accueil'); const g = JSON.stringify([game.meteoLibre, game.lumiereLibre]); startDemo(); demo.add(now()); stopDemo(); if (g !== JSON.stringify([game.meteoLibre, game.lumiereLibre])) demo.add('tirage perdu'); }
    ok('démo', demo.size === 1, [...demo].join(' '));
    return out;
  });
  console.log(res.join('\n'));
  await browser.close();
})();
