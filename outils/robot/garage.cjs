// v2-13 : node garage.cjs <index.html> <dossier-images> : garage (étoiles, objets ouverts/fermés), choix sautant les objets fermés, message au podium, sauvegarde.
const { open } = require('./harness.cjs');
(async () => {
  const [file, out, W, H] = process.argv.slice(2);
  const { browser, page } = await open(file, +(W || 1280), +(H || 720), 1);
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  const log = [];
  const E = (f, a) => page.evaluate(f, a);
  const txt = () => E(() => document.querySelector('#ecran-carte').innerText.replace(/\n+/g, ' | '));
  const key = async (k, n = 1) => { for (let i = 0; i < n; i++) await E((k) => { menuKey(k); step(2); }, k); };
  const shot = async (name, n = 30) => { await E((n) => { step(n); renderNow(); }, n); await page.screenshot({ path: `${out}/${name}.png` }); };
  try {
    await E(() => { save.joueur.pseudo = 'Maël'; save.debloque.course1 = true; showScreen('accueil'); });
    log.push(['accueil', await txt()]);
    await E(() => showScreen('garage'));
    log.push(['garage 0', await txt()]);
    await shot('garage-0');
    // ailes : 0 étoile → seulement Découverte et Course
    await E(() => { showScreen('choix'); game.courseChoisie = 'course1'; showScreen('ailes'); });
    const seen = [];
    for (let i = 0; i < 5; i++) { await key('ArrowRight'); seen.push(await E(() => wingKey)); }
    log.push(['ailes à 0 ★', seen.join(','), await txt()]);
    // perso : tenues et planches
    await E(() => showScreen('perso'));
    const t = []; await key('ArrowDown', 3);
    for (let i = 0; i < 8; i++) { await key('ArrowRight'); t.push(await E(() => save.joueur.tenue)); }
    log.push(['tenues à 0 ★', t.join(','), await txt()]);
    // médailles : or c1 + argent entr. = 5 ★ → Polyvalente, planche Or, tenues Médaille + Champion
    await E(() => { showScreen('choix'); startRace('course1'); step(Math.ceil((race.goTime - simTime) * 60) + 30); save.medailles = { entrainement: 'argent' }; playerFinish(60); step(60 * 9); });
    log.push(['podium', await E(() => game.screen + ' stars=' + starsOf() + ' ' + JSON.stringify(game.resultats.garage)), await txt()]);
    await shot('podium-garage', 60);
    await E(() => showScreen('garage'));
    log.push(['garage 5', await txt()]);
    await shot('garage-5');
    await E(() => { showScreen('choix'); game.courseChoisie = 'course1'; showScreen('ailes'); });
    const seen2 = [];
    for (let i = 0; i < 5; i++) { await key('ArrowRight'); seen2.push(await E(() => wingKey)); }
    log.push(['ailes à 5 ★', seen2.join(',')]);
    await E(() => { applyWing('polyvalente'); renderScreen(); });
    await shot('ailes-polyvalente', 40);
    await E(() => { save.medailles = { entrainement: 'or', course1: 'or', course2: 'argent' }; applyWing('fusee'); save.aile = 'fusee'; renderScreen(); });
    await shot('ailes-fusee', 40);
    // sauvegarde avec un objet fermé
    log.push(['enforce', await E(() => { save.medailles = {}; save.joueur.tenue = 6; save.joueur.planche = 9; save.aile = 'fusee'; enforceGarage(); return JSON.stringify([save.joueur.tenue, save.joueur.planche, save.aile]); })]);
    // champion : tenue Champion + planche Étoile, vus avec la caméra du jeu au ponton
    await E(() => { save.medailles = { entrainement: 'or', course1: 'or' }; save.joueur.tenue = 6; save.joueur.planche = 9; applyPlayerLook(); showScreen('perso'); });
    await shot('perso-champion', 40);
  } catch (e) { log.push(['ERREUR', String(e)]); }
  console.log(JSON.stringify({ log, errs }, null, 1));
  await browser.close();
})();
