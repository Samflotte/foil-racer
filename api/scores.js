// Classement en ligne de Foil Racer (v2-43a) : la « boîte aux lettres » du jeu, à l'adresse /api/scores.
//
// Le jeu l'appelle de deux façons :
// – POST (envoyer) : { saison, id, pseudo, scores: [{ course, temps, aile, niveau, meteo }] }
//   → { ok, resultats: [{ course, rang, total, temps, ameliore }] }. Une seule ligne par joueur et par course : on garde
//   son meilleur temps (C2). Le pseudo est le dernier envoyé par ce joueur.
// – GET ?course=lac1[&n=10][&id=…] : le haut du classement d'une course (et ta place si id est donné).
//   GET ?meilleurs=1 : le meilleur temps de chaque course (écran de choix de la course).
//
// Réponses d'erreur : 400 (demande mal formée), 409 (jeu d'une autre saison), 422 (pseudo refusé), 429 (envoi trop rapproché),
// 503 (base pas encore branchée sur Vercel, ou en panne). Le jeu ne bloque jamais sur une erreur : il garde le temps pour plus tard.

'use strict';

const C = require('./_commun.js');

const ID_OK = /^[a-z0-9]{12,40}$/;

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') { C.entetes(res); res.statusCode = 204; return res.end(); }
  if (!C.baseReglee()) return C.repondre(res, 503, { erreur: 'base', message: 'Classement pas encore ouvert' });
  try {
    if (req.method === 'GET') return await lire(req, res);
    if (req.method === 'POST') return await envoyer(req, res);
    return C.repondre(res, 405, { erreur: 'methode' });
  } catch (e) {
    console.error('classement :', e.message);
    return C.repondre(res, 503, { erreur: 'panne' });
  }
};

// ----- Envoyer des temps -----

async function envoyer(req, res) {
  let d;
  try { d = await C.lireCorps(req); } catch (e) { return C.repondre(res, 400, { erreur: 'corps' }); }
  if (!d || typeof d !== 'object') return C.repondre(res, 400, { erreur: 'corps' });
  if (d.saison !== C.SAISON) return C.repondre(res, 409, { erreur: 'saison', saison: C.SAISON });
  if (typeof d.id !== 'string' || !ID_OK.test(d.id)) return C.repondre(res, 400, { erreur: 'id' });
  const pseudo = C.nettoyerPseudo(d.pseudo);
  if (!pseudo) return C.repondre(res, 400, { erreur: 'pseudo', message: 'Pseudo de 2 à 16 lettres ou chiffres' });
  if (C.grosMot(pseudo)) return C.repondre(res, 422, { erreur: 'pseudo', message: 'Choisis un autre pseudo' });
  if (!Array.isArray(d.scores) || d.scores.length < 1 || d.scores.length > 10) return C.repondre(res, 400, { erreur: 'scores' });

  // Chaque temps : une course connue, une seule fois ; aile, niveau et météo connus ; temps possible (C9).
  const vus = new Set(), bons = [], resultats = [];
  for (const s of d.scores) {
    if (!s || !Object.prototype.hasOwnProperty.call(C.COURSES, s.course) || vus.has(s.course)) return C.repondre(res, 400, { erreur: 'course' });
    vus.add(s.course);
    if (!C.AILES.includes(s.aile) || !C.NIVEAUX.includes(s.niveau) || !C.METEOS.includes(s.meteo)) return C.repondre(res, 400, { erreur: 'reglages' });
    const t = Number(s.temps);
    if (!Number.isFinite(t) || t < C.COURSES[s.course] * C.PART_MINI_OR || t > C.TEMPS_MAXI) {
      resultats.push({ course: s.course, erreur: 'temps' });   // refusé sans rien dire de plus : les autres temps passent
      continue;
    }
    bons.push({ course: s.course, ms: Math.round(t * 1000), infos: `${s.aile}|${s.niveau}|${s.meteo}|${new Date().toISOString().slice(0, 10)}` });
  }

  // Pseudo effacé par Sam (C8) ? Envoi trop rapproché (C9) ?
  const [bloque, libre] = await C.base([
    ['SISMEMBER', C.cle.bloques(), C.aPlat(pseudo)],
    ['SET', C.cle.attente(C.empreinte(req)), '1', 'NX', 'EX', C.ATTENTE_ENVOI],
  ]);
  if (bloque) return C.repondre(res, 422, { erreur: 'pseudo', message: 'Choisis un autre pseudo' });
  if (libre !== 'OK') return C.repondre(res, 429, { erreur: 'attente', attente: C.ATTENTE_ENVOI });

  // On garde le temps seulement s'il est meilleur (LT), et on sait s'il a changé (CH).
  const changes = await C.base([
    ['HSET', C.cle.pseudos(), d.id, pseudo],
    ...bons.map(b => ['ZADD', C.cle.temps(b.course), 'LT', 'CH', b.ms, d.id]),
  ]);
  const ameliore = bons.map((b, i) => Number(changes[i + 1]) > 0);
  const lectures = [];
  bons.forEach((b, i) => {
    if (ameliore[i]) lectures.push(['HSET', C.cle.infos(b.course), d.id, b.infos]);
    lectures.push(['ZRANK', C.cle.temps(b.course), d.id], ['ZCARD', C.cle.temps(b.course)], ['ZSCORE', C.cle.temps(b.course), d.id]);
  });
  const r = lectures.length ? await C.base(lectures) : [];
  let k = 0;
  bons.forEach((b, i) => {
    if (ameliore[i]) k++;
    const rang = r[k], total = r[k + 1], ms = r[k + 2];
    k += 3;
    resultats.push({ course: b.course, rang: rang === null ? null : Number(rang) + 1, total: Number(total), temps: Number(ms) / 1000, ameliore: ameliore[i] });
  });
  return C.repondre(res, 200, { ok: true, saison: C.SAISON, pseudo, resultats });
}

// ----- Lire le classement -----

async function lire(req, res) {
  const p = C.parametres(req);
  if (p.get('meilleurs')) return meilleurs(res);
  const course = p.get('course');
  if (!Object.prototype.hasOwnProperty.call(C.COURSES, course)) return C.repondre(res, 400, { erreur: 'course' });
  const n = Math.max(1, Math.min(50, parseInt(p.get('n'), 10) || 10));
  const id = p.get('id');
  const avecMoi = typeof id === 'string' && ID_OK.test(id);
  const cmd = [['ZRANGE', C.cle.temps(course), 0, n - 1, 'WITHSCORES'], ['ZCARD', C.cle.temps(course)]];
  if (avecMoi) cmd.push(['ZRANK', C.cle.temps(course), id], ['ZSCORE', C.cle.temps(course), id]);
  const r = await C.base(cmd);
  const plat = r[0] || [], ids = [], temps = [];
  for (let i = 0; i < plat.length; i += 2) { ids.push(plat[i]); temps.push(Number(plat[i + 1]) / 1000); }
  const [pseudos, infos] = ids.length
    ? await C.base([['HMGET', C.cle.pseudos(), ...ids], ['HMGET', C.cle.infos(course), ...ids]])
    : [[], []];
  const haut = ids.map((qui, i) => {
    const [aile, niveau, meteo, date] = String(infos[i] || '|||').split('|');
    return { rang: i + 1, pseudo: pseudos[i] || '?', temps: temps[i], aile, niveau, meteo, date, moi: avecMoi && qui === id };
  });
  const moi = avecMoi && r[2] !== null ? { rang: Number(r[2]) + 1, temps: Number(r[3]) / 1000 } : null;
  return C.repondre(res, 200, { saison: C.SAISON, course, total: Number(r[1]), haut, moi },
    avecMoi ? 'no-store' : 'public, s-maxage=15, stale-while-revalidate=60');
}

async function meilleurs(res) {
  const courses = Object.keys(C.COURSES);
  const r = await C.base(courses.flatMap(c => [['ZRANGE', C.cle.temps(c), 0, 0, 'WITHSCORES'], ['ZCARD', C.cle.temps(c)]]));
  const ids = courses.map((c, i) => (r[2 * i] || [])[0]).filter(Boolean);
  const pseudos = ids.length ? (await C.base([['HMGET', C.cle.pseudos(), ...ids]]))[0] : [];
  const sortie = {};
  let j = 0;
  courses.forEach((c, i) => {
    const top = r[2 * i] || [];
    sortie[c] = top.length ? { pseudo: pseudos[j++] || '?', temps: Number(top[1]) / 1000, total: Number(r[2 * i + 1]) } : null;
  });
  return C.repondre(res, 200, { saison: C.SAISON, courses: sortie }, 'public, s-maxage=30, stale-while-revalidate=120');
}
