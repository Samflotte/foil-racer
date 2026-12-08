// node deblocage-course3.cjs <html> : finit la course 2 en tête (déblocage de la course 3, sauvegarde), puis la course 3 (message, météo, médailles)
const { open } = require('./harness.cjs');
(async () => {
  const { browser, page } = await open(process.argv[2], 640, 360, 1);
  const r = await page.evaluate(() => {
    save.joueur.pseudo = 'Maël'; save.debloque.course1 = save.debloque.course2 = true; save.debloque.course3 = false;
    startRace('course2'); step(400); playerFinish(60); step(2);
    const a = { d3: save.debloque.course3, msg: race.unlock, stored: JSON.parse(localStorage.getItem('foilracer.v1') || '{}').debloque };
    startRace('course3'); step(400); playerFinish(70); step(2);
    a.msg3 = race.unlock; a.meteo = race.meteo.id; a.med = medalLine('course3');
    return a;
  });
  console.log(JSON.stringify(r));
  await browser.close();
})();
