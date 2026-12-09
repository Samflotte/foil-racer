// v2-21d : node championnat-europe.cjs <index.html ABSOLU> <dossier-images> : ouverture du lac par le top 3 de la Coupe du club
// (Q9), carte de la carrière, Championnat d'Europe au clavier (3 courses au lac), coupe, ouverture du port, sauvegarde relue.
const { open } = require('./harness.cjs');
(async () => {
  const [file, out] = process.argv.slice(2);
  const { browser, page } = await open(file, 1280, 720, 1);
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  const log = [];
  try {
    const E = (f, a) => page.evaluate(f, a);
    const txt = () => E(() => document.querySelector('#ecran-carte').innerText.replace(/\n+/g, ' | '));
    const key = async (k, n = 1) => { for (let i = 0; i < n; i++) await E((k) => { menuKey(k); step(2); }, k); };
    const shot = async (name, n = 60) => { await E((n) => { step(n); renderNow(); }, n); await page.screenshot({ path: `${out}/${name}.png` }); };
    // 1. Coupe du club finie 3e : le lac s'ouvre (sauvegarde relue, comme une ancienne sauvegarde)
    const coupe3e = { manches: ['course1', 'course2', 'course3'].map(c => ({ course: c, ordre: ['Nina Turbo', 'Rocket Léo', 'joueur', 'Tom Tornade', 'Max Requin'], points: [10, 8, 6, 4, 2], tombe: false })), fini: true };
    log.push(['relu 3e', await E((c) => { const f = fillSave({ joueur: { pseudo: 'Maël' }, debloque: { course1: true }, championnat: c, carriere: { lac: false } }); return JSON.stringify(f.carriere); }, coupe3e)]);
    log.push(['relu ancien gagné', await E(() => JSON.stringify(fillSave({ carriere: { lac: true } }).carriere))]);
    log.push(['relu 4e', await E((c) => { c = JSON.parse(JSON.stringify(c)); c.manches.forEach(m => { m.ordre = ['Nina Turbo', 'Rocket Léo', 'Tom Tornade', 'joueur', 'Max Requin']; }); return JSON.stringify(fillSave({ championnat: c }).carriere); }, coupe3e)]);
    // 2. Carte : lac fermé, puis ouvert
    await E(() => { save.joueur.pseudo = 'Maël'; save.debloque.course1 = true; save.carriere.lac = false; save.carriere.meilleur = {}; showScreen('carriere'); });
    await key('ArrowDown');
    log.push(['carte lac fermé', await txt()]);
    await shot('carte-lac-ferme', 10);
    await E((c) => { save = fillSave({ joueur: save.joueur, debloque: save.debloque, championnat: c }); writeSave(save); showScreen('carriere'); }, coupe3e);
    await key('ArrowDown');
    log.push(['carte lac ouvert', await txt()]);
    await shot('carte-lac-ouvert', 10);
    await key('Enter');
    log.push(['écran champ lac', await E(() => game.screen + ' etape=' + game.etape), await txt()]);
    await shot('champ-europe-debut', 30);
    // 3. Les 3 courses : 1re, 2e, 1re → champion d'Europe
    const finish = async (place) => {
      await E(() => { droneEnd(true); step(Math.ceil((race.goTime - simTime) * 60) + 30); });
      await E((place) => {
        // le joueur arrive juste devant ou juste derrière le meilleur adversaire
        const t = simTime - race.goTime + 60;
        opponents.forEach((o, i) => { if (i >= place - 1) return; o.finished = true; o.finishTime = t - 5 + i; });
        playerFinish(t);
        step(60 * 16);   // arrivée (7 s), puis ralenti (6 s), puis podium
      }, place);
    };
    for (const [n, place] of [[1, 1], [2, 2], [3, 1]]) {
      await key('Enter');   // Commencer / Continuer → ailes
      log.push([`ailes ${n}`, await E(() => game.screen + ' ' + game.courseChoisie + ' champ=' + game.champ), await txt()]);
      await key('ArrowDown'); await key('Enter');
      log.push([`course ${n}`, await E(() => race.key + ' champ=' + race.champ + ' lieu=' + placeId)]);
      await finish(place);
      log.push([`podium ${n}`, await E(() => game.screen + ' final=' + !!(game.resultats && game.resultats.final) + ' lieu=' + placeId), await txt()]);
      await shot(`podium-europe-${n}`, 60);
      if (n < 3) await key('Enter');   // Voir le championnat
    }
    log.push(['sauvegarde', await E(() => JSON.stringify({ lac: save.championnatLac, carriere: save.carriere, lagon: !!save.championnat }))]);
    await key('Enter');
    log.push(['champ fini', await E(() => game.screen), await txt()]);
    await shot('champ-europe-fini', 30);
    await E(() => showScreen('carriere'));
    await key('ArrowDown');
    log.push(['carte après', await txt()]);
    await shot('carte-apres', 10);
    // 4. La Coupe du club reste à part
    await E(() => { showScreen('carriere'); });
    await key('Enter');
    log.push(['coupe du club', await E(() => game.etape), await txt()]);
    log.push(['relu', await E(() => { const f = fillSave(JSON.parse(localStorage.getItem(SAVE_KEY))); return JSON.stringify({ lac: f.championnatLac && f.championnatLac.manches.length, fini: f.championnatLac && f.championnatLac.fini, carriere: f.carriere }); })]);
  } catch (e) { log.push(['ERREUR', String(e)]); }
  console.log(JSON.stringify({ log, errs }, null, 1));
  await browser.close();
})();
