// v2-12 : node carriere.cjs <index.html> <dossier-images> [largeur hauteur] : accueil (Carrière / Course libre), carte des îles, météo au hasard en course libre, lac ouvert par la Coupe du club.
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
    await E(() => { save.joueur.pseudo = 'Maël'; showScreen('accueil'); });
    log.push(['accueil neuf', await txt()]);
    await key('ArrowDown');
    log.push(['carrière verrouillée', await txt()]);
    await shot('accueil-neuf');
    await key('ArrowUp'); await key('Enter');
    log.push(['course libre', await E(() => game.screen + ' ' + JSON.stringify(game.meteoLibre)), await txt()]);
    await key('ArrowRight');
    log.push(['course 1 libre', await txt()]);
    // ailes puis retour : même météo
    const m1 = await E(() => JSON.stringify(game.meteoLibre));
    await E(() => { save.debloque.course1 = true; game.courseChoisie = 'course1'; renderScreen(); });
    await key('ArrowDown', 2); await key('Enter');
    log.push(['ailes', await E(() => game.screen), await txt()]);
    await key('Escape');
    log.push(['retour des ailes : même météo', String(m1 === await E(() => JSON.stringify(game.meteoLibre)))]);
    // médailles selon la météo
    log.push(['médailles c1', await E(() => JSON.stringify({ houle: medalTimes('course1', 'course', 'houle'), calme: medalTimes('course1', 'course', 'calme'), vent: medalTimes('course1', 'course', 'vent'), c3houle: medalTimes('course3', 'course', 'houle'), c3calme: medalTimes('course3', 'course', 'calme') }))]);
    // course libre calme sur la course 1
    await E(() => { game.meteoLibre.course1 = 'calme'; startRace('course1'); step(30); });
    log.push(['course 1 en calme', await E(() => race.meteo.id + ' amp0=' + waves[0].amp.toFixed(3) + ' ' + document.querySelector('#message').innerText.replace(/\n+/g, ' | '))]);
    await E(() => { step(Math.ceil((race.goTime - simTime) * 60) + 30); playerFinish(68); step(60 * 9); });
    log.push(['podium libre', await E(() => game.screen + ' meteo=' + game.resultats.meteo + ' medal=' + game.resultats.medal), await txt()]);
    // carrière ouverte
    await E(() => showScreen('accueil'));
    log.push(['accueil ouvert', await txt()]);
    await key('Enter');
    log.push(['carrière', await E(() => game.screen), await txt()]);
    await shot('carriere');
    await key('ArrowDown');
    await shot('carriere-lac');
    log.push(['lac', await txt()]);
    await key('Enter');
    log.push(['Entrée sur lac', await E(() => game.screen)]);
    await key('ArrowUp'); await key('Enter');
    log.push(['lagon → champ', await E(() => game.screen), await txt()]);
    await key('Escape');
    log.push(['retour champ', await E(() => game.screen)]);
    // Coupe du club gagnée
    await E(() => {
      save.championnat = { manches: [
        { course: 'course1', ordre: ['joueur', 'Tom Tornade', 'Nina Turbo', 'Rocket Léo', 'Max Requin'], points: [10, 8, 6, 4, 2], tombe: false },
        { course: 'course2', ordre: ['joueur', 'Nina Turbo', 'Tom Tornade', 'Max Requin', 'Rocket Léo'], points: [10, 8, 6, 4, 2], tombe: false }], fini: false };
      showScreen('carriere');
    });
    log.push(['carrière en cours', await txt()]);
    await E(() => { showScreen('champ'); champGo(); startRace(game.courseChoisie); step(Math.ceil((race.goTime - simTime) * 60) + 30); playerFinish(simTime - race.goTime + 60); step(60 * 9); });
    log.push(['final gagné', await E(() => game.screen + ' lac=' + save.carriere.lac + ' meteo=' + game.resultats.meteo), await txt()]);
    await shot('final-gagne', 60);
    await E(() => showScreen('carriere'));
    log.push(['carrière gagnée', await txt()]);
    await shot('carriere-gagnee');
    log.push(['vieille sauvegarde', await E(() => JSON.stringify([fillSave({ tour: 8 }).carriere, fillSave({ carriere: { lac: 1 } }).carriere, JSON.parse(localStorage.getItem(SAVE_KEY)).carriere]))]);
  } catch (e) { log.push(['ERREUR', String(e)]); }
  console.log(JSON.stringify({ log, errs }, null, 1));
  await browser.close();
})();
