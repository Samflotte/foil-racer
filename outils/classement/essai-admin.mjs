// Essais de la page d'effacement (v2-43c) avec la fausse base : node outils/classement/essai-admin.mjs
import { serveurEssai } from './serveur-essai.mjs';

let rates = 0, ip = 1;
const ok = (cond, texte, info) => { console.log(`${cond ? 'OK   ' : 'RATÉ '} ${texte}${cond ? '' : '  ' + JSON.stringify(info)}`); if (!cond) rates++; };
const CODE = 'code-essai-tres-long';
async function appel(s, chemin, corps, code = CODE, memeIp = false) {
  if (!memeIp) ip++;
  const h = { 'Content-Type': 'application/json', 'X-Forwarded-For': `10.9.0.${ip}`, 'X-Code-Admin': code };
  const r = await fetch(s.adresse + chemin, corps === undefined ? { headers: h } : { method: 'POST', headers: h, body: JSON.stringify(corps) });
  return { code: r.status, d: await r.json().catch(() => null) };
}
const score = (course, temps) => ({ course, temps, aile: 'course', niveau: 'normal', meteo: 'calme' });

{ // sans code réglé dans Vercel : porte fermée
  const s = await serveurEssai();
  const r = await appel(s, '/api/admin?course=lac1');
  ok(r.code === 503 && r.d.erreur === 'code', 'ADMIN_CODE pas réglé : 503 « code »', r);
  await s.fermer();
}
const s = await serveurEssai(0, { codeAdmin: CODE });
for (const [id, p, t] of [['joueur000000001', 'Maël', 80], ['joueur000000002', 'Tricheur', 60], ['joueur000000003', 'Gentil', 85]])
  await appel(s, '/api/scores', { saison: 1, id, pseudo: p, scores: [score('lac1', t), score('lac2', t + 8)] });
let r = await appel(s, '/api/admin?course=lac1', undefined, 'mauvais-code');
ok(r.code === 403, 'mauvais code : 403', r);
r = await appel(s, '/api/admin?course=lac1');
ok(r.code === 200 && r.d.lignes.length === 3 && r.d.lignes[0].pseudo === 'Tricheur' && r.d.lignes[0].id === 'joueur000000002', 'bon code : la liste avec les numéros', r.d);
r = await appel(s, '/api/admin', { action: 'effacer', course: 'lac1', id: 'joueur000000002' });
ok(r.code === 200 && r.d.efface === 1, 'effacer un temps', r);
r = await appel(s, '/api/scores?course=lac1');
ok(r.d.total === 2 && r.d.haut[0].pseudo === 'Maël', 'le classement public ne l\'a plus', r.d);
r = await appel(s, '/api/scores?course=lac2');
ok(r.d.total === 3, 'ses autres temps restent', r.d);
r = await appel(s, '/api/admin', { action: 'effacerJoueur', id: 'joueur000000002' });
ok(r.code === 200 && r.d.efface === 1 && r.d.bloque === 'tricheur', 'effacer le joueur partout et bloquer son pseudo', r);
r = await appel(s, '/api/scores?course=lac2');
ok(r.d.total === 2, 'plus aucun temps du joueur', r.d);
r = await appel(s, '/api/scores', { saison: 1, id: 'joueur000000009', pseudo: 'TRICHEUR', scores: [score('lac1', 90)] });
ok(r.code === 422, 'pseudo bloqué : refusé, même écrit autrement', r);
r = await appel(s, '/api/admin?bloques=1');
ok(r.d.bloques.length === 1 && r.d.bloques[0] === 'tricheur', 'liste des pseudos bloqués', r.d);
r = await appel(s, '/api/admin', { action: 'debloquer', plat: 'tricheur' });
r = await appel(s, '/api/scores', { saison: 1, id: 'joueur000000009', pseudo: 'Tricheur', scores: [score('lac1', 90)] });
ok(r.code === 200, 'débloqué : de nouveau accepté', r);
r = await appel(s, '/api/admin', { action: 'effacer', course: 'lune', id: 'x' });
ok(r.code === 400, 'demande mal formée : 400', r);
// 10 mauvais codes du même endroit : porte fermée, même avec le bon code
for (let i = 0; i < 10; i++) await appel(s, '/api/admin?course=lac1', undefined, 'faux' + i, true);
r = await appel(s, '/api/admin?course=lac1', undefined, CODE, true);
ok(r.code === 429, '10 mauvais codes : fermé 10 minutes (même avec le bon code)', r);
r = await appel(s, '/api/admin?course=lac1');
ok(r.code === 200, 'depuis un autre endroit : ouvert', r);
await s.fermer();
console.log(rates ? `${rates} essai(s) raté(s)` : 'Tous les essais sont bons.');
process.exit(rates ? 1 : 0);
