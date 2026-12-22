// v2-53 : la planche et le foil restent visibles quand on relance une partie, par tous les boutons, dans les 7 courses.
// Utilisation : node rejouer.cjs /chemin/ABSOLU/index.html
const { open } = require('./harness.cjs');
(async () => {
  const { browser, page } = await open(process.argv[2], 640, 360, 1);
  const res = await page.evaluate(() => {
    const out = [];
    const parts = (b) => b.children.map(c => +c.visible).join('');
    const btn = (t) => { const r = screenRows().find(r => r.label.includes(t)); if (!r) throw new Error('bouton absent : ' + t + ' sur ' + game.screen); r.action(); renderScreen(); };
    const begin = () => { if (race.drone) droneEnd(true); step(20); };
    const finish = () => { playerFinish(95); showScreen('podium'); step(5); };
    save.joueur.pseudo = 'Maël';
    for (const key of TOUTES) {
      showScreen('accueil'); startRace(key); begin();
      const ref = parts(board);   // 1re partie : ce qui doit être visible
      const check = (nom) => {
        const bad = [];
        if (parts(board) !== ref) bad.push('joueur ' + parts(board) + ' au lieu de ' + ref);
        for (const o of opponents) if (o.active && !o.vis.board.children[0].visible) bad.push(o.def.nom + ' sans planche');
        if (podiumShown) bad.push('podium pas rangé');
        out.push(`${bad.length ? 'RATÉ' : 'OK  '} ${key} : ${nom} ${bad.join(', ')}`);
      };
      finish(); btn('Rejouer'); begin(); check('podium, Rejouer');
      setPaused(true); renderScreen(); btn('Recommencer'); begin(); check('pause, Recommencer');
      finish(); btn('Rejouer'); begin(); finish(); btn('Rejouer'); begin(); check('Rejouer deux fois de suite');
      finish(); btn('Changer de course'); step(5); startRace(key); begin(); check('podium, Changer de course');
      finish(); btn('Accueil'); step(5); startRace(key); begin(); check('podium, Accueil');
      race.lost = true; showScreen('perdu'); step(5); btn('Recommencer'); begin(); check('3 vies perdues, Recommencer');
    }
    // Carrière : podium puis « Course suivante »
    showScreen('accueil'); champGo(); btn('C\'est parti'); begin();
    const ref = parts(board);
    finish(); btn('Course suivante'); step(5); btn('C\'est parti'); begin();
    out.push(`${parts(board) === ref && !podiumShown ? 'OK  ' : 'RATÉ'} carrière : Course suivante`);
    return out;
  });
  console.log(res.join('\n'));
  await browser.close();
})();
