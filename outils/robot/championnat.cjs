// v2-11 : node championnat.cjs <index.html> <dossier-images> [largeur hauteur] : parcours du championnat au clavier, points, égalité, sauvegarde, captures.
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, W, H] = process.argv.slice(2);
  const { browser, page } = await open(file, +(W || 1280), +(H || 720), 1);
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  const log = [];
  try {
  const E = (f, a) => page.evaluate(f, a);
  const txt = () => E(() => document.querySelector('#ecran-carte').innerText.replace(/\n+/g, ' | '));
  const key = async (k, n = 1) => { for (let i = 0; i < n; i++) await E((k) => { menuKey(k); step(2); }, k); };
  const shot = async (name, n = 60) => { await E((n) => { step(n); renderNow(); }, n); await page.screenshot({ path: `${out}/${name}.png` }); };
  // 1. sauvegarde neuve : ligne verrouillée
  await E(() => showScreen('accueil'));
  await key('ArrowDown');
  log.push(['accueil verrouillé', await txt(), await E(() => game.screen)]);
  await key('Enter');
  log.push(['après Entrée sur verrou', await E(() => game.screen)]);
  await shot('accueil-verrou', 10);
  // 2. ouvert : écran du championnat
  await E(() => { save.joueur.pseudo = 'Maël'; save.debloque.course1 = true; showScreen('accueil'); });
  await key('ArrowDown'); await key('Enter');
  log.push(['écran champ', await E(() => game.screen), await txt()]);
  await shot('champ-debut', 30);
  await key('Enter');
  log.push(['ailes', await E(() => game.screen + ' ' + game.courseChoisie + ' champ=' + game.champ), await txt()]);
  await key('ArrowDown'); await key('Enter');
  const finish = async (mode) => {
    await E(() => step(Math.ceil((race.goTime - simTime) * 60) + 30));
    await E((mode) => {
      if (mode === 'perdu') { race.lives = 1; onPlayerFall('Test : 3e chute'); }
      else playerFinish(simTime - race.goTime + 60);
      step(60 * 14);
    }, mode);
  };
  log.push(['course', await E(() => race.key + ' champ=' + race.champ)]);
  await finish('fini');
  log.push(['podium 1', await E(() => game.screen), await txt(), await E(() => JSON.stringify(save.championnat))]);
  await shot('podium-course1', 60);
  // 3. course suivante, perdue (3 vies)
  await key('Enter');
  log.push(['ailes 2', await E(() => game.screen + ' ' + game.courseChoisie), await txt()]);
  await key('ArrowDown'); await key('Enter');
  await finish('perdu');
  log.push(['podium 2 perdu', await E(() => game.screen), await txt(), await E(() => JSON.stringify(save.championnat.manches[1]))]);
  await shot('podium-course2-perdu', 60);
  // 4. sauvegarde relue
  log.push(['relu', await E(() => { const d = JSON.parse(localStorage.getItem(SAVE_KEY)); const f = fillSave(d); return JSON.stringify({ n: f.championnat.manches.length, fini: f.championnat.fini, next: (save = f, champNext()) }); })]);
  log.push(['sauvegarde abîmée', await E(() => JSON.stringify([fillSave({ championnat: { manches: [{ course: 'course2' }] } }).championnat, fillSave({ championnat: 'x' }).championnat, fillSave({}).championnat]))]);
  // 5. classement du championnat, puis course 3 quittée (ne compte pas)
  await E(() => showScreen('podium'));
  await E(() => { game.champ = true; showScreen('champ'); });
  log.push(['champ milieu', await txt()]);
  await shot('champ-milieu', 30);
  await key('Enter'); await key('ArrowDown'); await key('Enter');
  log.push(['course 3', await E(() => race.key + ' champ=' + race.champ)]);
  await E(() => { step(120); });
  await E(() => { setPaused(true); });
  log.push(['pause', await txt()]);
  await key('ArrowDown'); await key('ArrowDown'); await key('Enter');
  log.push(['quitté', await E(() => game.screen + ' manches=' + save.championnat.manches.length)]);
  // 6. course 3 finie : fin du championnat, coupe
  await key('Enter'); await key('ArrowDown'); await key('Enter');
  await finish('fini');
  log.push(['final', await E(() => game.screen + ' final=' + game.resultats.final + ' podium=' + game.resultats.podium.map(r => r.nom).join(',') + ' cup=' + (trophy && trophy.visible)), await txt()]);
  await shot('podium-final-coupe', 90);
  await key('Enter');
  log.push(['champ fini', await E(() => game.screen + ' cup=' + trophy.visible), await txt()]);
  await shot('champ-fini', 30);
  // 7. égalité : même total, la dernière course départage
  log.push(['égalité', await E(() => JSON.stringify(champStandings({ manches: [
    { course: 'course1', ordre: ['joueur', 'Tom Tornade', 'Rocket Léo', 'Nina Turbo', 'Max Requin'], points: [10, 8, 6, 4, 2] },
    { course: 'course2', ordre: ['Tom Tornade', 'joueur', 'Rocket Léo', 'Nina Turbo', 'Max Requin'], points: [10, 8, 6, 4, 2] }] }).map(r => r.nom + ':' + r.points)))]);
  await key('Enter');
  log.push(['nouveau', await E(() => JSON.stringify(save.championnat)), await txt()]);
  // 8. le jeu normal garde « Rejouer »
  await E(() => { showScreen('choix'); game.courseChoisie = 'course1'; startRace('course1'); });
  await finish('fini');
  log.push(['normal', await E(() => game.screen + ' champ=' + game.resultats.champ), await txt()]);
  } catch (e) { log.push(['ERREUR', String(e)]); }
  console.log(JSON.stringify({ log, errs }, null, 1));
  await browser.close();
})();
