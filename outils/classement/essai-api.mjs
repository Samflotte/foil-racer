// Essais du classement en ligne (v2-43) avec la fausse base : node outils/classement/essai-api.mjs
// Chaque ligne « OK » ou « RATÉ » ; le script s'arrête avec une erreur si un essai rate.

import { serveurEssai } from './serveur-essai.mjs';

let rates = 0, ip = 1;
const ok = (cond, texte, info) => { console.log(`${cond ? 'OK   ' : 'RATÉ '} ${texte}${cond ? '' : '  ' + JSON.stringify(info)}`); if (!cond) rates++; };

async function appel(s, chemin, corps, { memeAppareil = false, entetes = {} } = {}) {
  if (!memeAppareil) ip++;
  const r = await fetch(s.adresse + chemin, corps === undefined ? { headers: entetes } : {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': `10.0.0.${ip}`, ...entetes }, body: JSON.stringify(corps),
  });
  return { code: r.status, d: await r.json().catch(() => null), h: r.headers };
}
const score = (course, temps, plus = {}) => ({ course, temps, aile: 'course', niveau: 'normal', meteo: 'calme', ...plus });
const envoi = (id, pseudo, scores) => ({ saison: 2, id, pseudo, scores });

// 1. Sans base branchée : réponse 503, le jeu sait qu'il doit garder ses temps.
{
  const s = await serveurEssai(0, { sansBase: true });
  const r = await appel(s, '/api/scores', envoi('joueur000000001', 'Maël', [score('lac1', 80)]));
  ok(r.code === 503 && r.d.erreur === 'base', 'sans base : 503 « base »', r);
  await s.fermer();
}

const s = await serveurEssai();
// 2. Envoi normal, puis classement.
let r = await appel(s, '/api/scores', envoi('joueur000000001', 'Maël', [score('lac1', 80.5)]));
ok(r.code === 200 && r.d.resultats[0].rang === 1 && r.d.resultats[0].total === 1 && r.d.resultats[0].ameliore, 'premier temps : 1er sur 1', r);
ok(r.h.get('access-control-allow-origin') === '*', 'accepté depuis un fichier ouvert d\'un double-clic (CORS *)', [...r.h]);
r = await appel(s, '/api/scores', envoi('joueur000000002', 'Tom', [score('lac1', 76.25, { aile: 'fusee', niveau: 'pratiquant', meteo: 'houle' })]));
ok(r.d.resultats[0].rang === 1 && r.d.resultats[0].total === 2, 'meilleur temps : passe 1er sur 2', r);
r = await appel(s, '/api/scores', envoi('joueur000000001', 'Maël', [score('lac1', 90)]));
ok(r.code === 200 && !r.d.resultats[0].ameliore && r.d.resultats[0].temps === 80.5 && r.d.resultats[0].rang === 2, 'temps moins bon : l\'ancien meilleur est gardé', r);
r = await appel(s, '/api/scores', envoi('joueur000000001', 'Maël', [score('lac1', 75)]));
ok(r.d.resultats[0].ameliore && r.d.resultats[0].rang === 1, 'temps meilleur : remplacé, une seule ligne par joueur', r);
r = await appel(s, '/api/scores?course=lac1&id=joueur000000002');
ok(r.code === 200 && r.d.total === 2 && r.d.haut.length === 2 && r.d.haut[0].pseudo === 'Maël' && r.d.haut[0].temps === 75
  && r.d.haut[1].aile === 'fusee' && r.d.haut[1].meteo === 'houle' && r.d.moi.rang === 2 && r.d.haut[1].moi, 'lecture : top, aile, météo et ta place', r);
ok(r.h.get('cache-control') === 'no-store', 'lecture avec ta place : pas gardée en cache', r.h.get('cache-control'));
r = await appel(s, '/api/scores?course=lac1');
ok(r.h.get('cache-control').includes('s-maxage'), 'lecture sans ta place : gardée 15 s en cache (moins d\'appels)', r.h.get('cache-control'));
r = await appel(s, '/api/scores', envoi('joueur000000001', 'Maël2', [score('port1', 70)]));
r = await appel(s, '/api/scores?course=lac1');
ok(r.d.haut[0].pseudo === 'Maël2', 'nouveau pseudo : changé partout', r.d.haut);

// 3. Plusieurs temps d'un coup (temps gardés quand il n'y avait pas internet).
r = await appel(s, '/api/scores', envoi('joueur000000003', 'Nina', [score('lac2', 85), score('course1', 70), score('entrainement', 46)]));
ok(r.code === 200 && r.d.resultats.length === 3 && r.d.resultats.every(x => x.rang === 1), '3 temps d\'un coup', r);
r = await appel(s, '/api/scores?meilleurs=1');
ok(r.code === 200 && r.d.courses.lac1.pseudo === 'Maël2' && r.d.courses.lac1.total === 2 && r.d.courses.course2 === null
  && Object.keys(r.d.courses).length === 7, 'meilleur temps de chaque course', r.d);

// 4. Triche et erreurs (C9).
r = await appel(s, '/api/scores', envoi('joueur000000004', 'Rapide', [score('lac1', 72 * 0.79), score('port2', 90)]));
ok(r.code === 200 && r.d.resultats.find(x => x.course === 'lac1').erreur === 'temps' && r.d.resultats.find(x => x.course === 'port2').rang === 1,
  'temps impossible (< 80 % de l\'or) refusé, l\'autre passe', r);
r = await appel(s, '/api/scores?course=lac1');
ok(r.d.total === 2, 'le temps impossible n\'est pas dans la base', r.d);
r = await appel(s, '/api/scores', envoi('joueur000000005', 'Leo', [score('lac1', 80)]));
const r2 = await appel(s, '/api/scores', envoi('joueur000000005', 'Leo', [score('lac2', 85)]), { memeAppareil: true });
ok(r.code === 200 && r2.code === 429, 'deux envois en moins de 10 s du même appareil : le 2e attend (429)', [r.code, r2.code]);
for (const [corps, attendu, texte] of [
  [{ ...envoi('joueur000000006', 'Leo', [score('lac1', 80)]), saison: 0 }, 409, 'ancienne saison : 409'],
  [envoi('court', 'Leo', [score('lac1', 80)]), 400, 'id trop court : 400'],
  [envoi('joueur000000006', 'L', [score('lac1', 80)]), 400, 'pseudo d\'une lettre : 400'],
  [envoi('joueur000000006', 'Léo<script>', [score('lac1', 80)]), 200, 'pseudo avec < > : nettoyé (200)'],
  [envoi('joueur000000007', 'Leo', [score('lune', 80)]), 400, 'course inconnue : 400'],
  [envoi('joueur000000008', 'Leo', [score('lac1', 80, { aile: 'turbo' })]), 400, 'aile inconnue : 400'],
  [envoi('joueur000000009', 'Leo', [score('lac1', 80), score('lac1', 81)]), 400, 'même course deux fois : 400'],
  [envoi('joueur000000010', 'Leo', []), 400, 'aucun temps : 400'],
]) { r = await appel(s, '/api/scores', corps); ok(r.code === attendu, texte, r); }
r = await appel(s, '/api/scores?course=lac1&n=50');
ok(r.d.haut.some(x => x.pseudo === 'Léoscript'), 'le pseudo nettoyé s\'affiche sans < >', r.d.haut.map(x => x.pseudo));

// 5. Gros mots (C7) : refusés, sans toucher les pseudos innocents.
for (const p of ['Connard', 'c0nnard', 'SALOPE', 'Le-con', 'FDP', 'fuck_you', 'nique ta mère', 'Pute', 'Encülé']) {
  r = await appel(s, '/api/scores', envoi('joueur000000011', p, [score('lac1', 80)]));
  ok(r.code === 422, `gros mot refusé : ${p}`, r);
}
for (const p of ['Conrad', 'Hercule', 'Technique', 'Constance', 'Maël', 'Rocket Léo', 'Nina_Turbo', 'Cassandre', 'Basile', 'Assia', 'As', 'Max X', 'Kiki']) {
  r = await appel(s, '/api/scores', envoi('joueur000000012', p, [score('lac1', 99)]));
  ok(r.code === 200, `pseudo innocent accepté : ${p}`, r);
}
console.log(`Commandes envoyées à la base : ${s.base.commandes()}`);
await s.fermer();
console.log(rates ? `${rates} essai(s) raté(s)` : 'Tous les essais sont bons.');
process.exit(rates ? 1 : 0);
