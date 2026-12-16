// Classement en ligne de Foil Racer (v2-43c, C8) : la boîte aux lettres de la page d'effacement (admin.html), à l'adresse /api/admin.
// Réservée à Sam : chaque demande porte le code secret (en-tête X-Code-Admin), comparé à la variable ADMIN_CODE rangée dans
// Vercel (jamais dans le dépôt, qui est public). Après 10 mauvais codes en 10 minutes, la porte se ferme 10 minutes.
//
// – GET ?course=lac1 : tous les temps de la course (200 au plus), avec le numéro de chaque joueur.
// – GET ?bloques=1 : les pseudos effacés et bloqués.
// – POST { action: 'effacer', course, id } : efface un temps.
// – POST { action: 'effacerJoueur', id } : efface tous les temps d'un joueur et bloque son pseudo (gros mot).
// – POST { action: 'debloquer', plat } : rend un pseudo bloqué de nouveau possible.

'use strict';

const crypto = require('node:crypto');
const C = require('./_commun.js');

const ID_OK = /^[a-z0-9]{12,40}$/;
const ESSAIS = 10, FERMETURE = 600;

function memeCode(a, b) {
  const h = t => crypto.createHash('sha256').update(String(t)).digest();
  return crypto.timingSafeEqual(h(a), h(b));
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') { C.entetes(res); res.statusCode = 204; return res.end(); }
  if (!C.baseReglee()) return C.repondre(res, 503, { erreur: 'base', message: 'La base n\'est pas encore branchée sur Vercel.' });
  const code = process.env.ADMIN_CODE || '';
  if (code.length < 12) return C.repondre(res, 503, { erreur: 'code', message: 'Le code secret (ADMIN_CODE, 12 caractères au moins) n\'est pas encore réglé dans Vercel.' });
  try {
    const echecs = `fr:admin-echecs:${C.empreinte(req)}`;
    const [deja] = await C.base([['GET', echecs]]);
    if (Number(deja) >= ESSAIS) return C.repondre(res, 429, { erreur: 'ferme', message: 'Trop de mauvais codes : réessaie dans 10 minutes.' });
    if (!memeCode(req.headers['x-code-admin'] || '', code)) {
      await C.base([['INCR', echecs], ['EXPIRE', echecs, FERMETURE]]);
      return C.repondre(res, 403, { erreur: 'code', message: 'Mauvais code.' });
    }
    if (req.method === 'GET') return await lire(req, res);
    if (req.method === 'POST') return await agir(req, res);
    return C.repondre(res, 405, { erreur: 'methode' });
  } catch (e) {
    console.error('admin :', e.message);
    return C.repondre(res, 503, { erreur: 'panne', message: 'La base ne répond pas.' });
  }
};

async function lire(req, res) {
  const p = C.parametres(req);
  if (p.get('bloques')) {
    const [liste] = await C.base([['SMEMBERS', C.cle.bloques()]]);
    return C.repondre(res, 200, { bloques: (liste || []).sort() });
  }
  const course = p.get('course');
  if (!Object.prototype.hasOwnProperty.call(C.COURSES, course)) return C.repondre(res, 400, { erreur: 'course' });
  const [plat, total] = await C.base([['ZRANGE', C.cle.temps(course), 0, 199, 'WITHSCORES'], ['ZCARD', C.cle.temps(course)]]);
  const ids = [], temps = [];
  for (let i = 0; i < (plat || []).length; i += 2) { ids.push(plat[i]); temps.push(Number(plat[i + 1]) / 1000); }
  const [pseudos, infos] = ids.length ? await C.base([['HMGET', C.cle.pseudos(), ...ids], ['HMGET', C.cle.infos(course), ...ids]]) : [[], []];
  const lignes = ids.map((id, i) => {
    const [aile, niveau, meteo, date] = String(infos[i] || '|||').split('|');
    return { rang: i + 1, id, pseudo: pseudos[i] || '?', temps: temps[i], aile, niveau, meteo, date };
  });
  return C.repondre(res, 200, { course, total: Number(total), lignes });
}

async function agir(req, res) {
  let d;
  try { d = await C.lireCorps(req); } catch (e) { return C.repondre(res, 400, { erreur: 'corps' }); }
  if (d.action === 'effacer') {
    if (!Object.prototype.hasOwnProperty.call(C.COURSES, d.course) || !ID_OK.test(String(d.id))) return C.repondre(res, 400, { erreur: 'demande' });
    const [n] = await C.base([['ZREM', C.cle.temps(d.course), d.id], ['HDEL', C.cle.infos(d.course), d.id]]);
    return C.repondre(res, 200, { ok: true, efface: Number(n) });
  }
  if (d.action === 'effacerJoueur') {
    if (!ID_OK.test(String(d.id))) return C.repondre(res, 400, { erreur: 'demande' });
    const [pseudo] = await C.base([['HMGET', C.cle.pseudos(), d.id]]);
    const cmd = [];
    for (const course of Object.keys(C.COURSES)) cmd.push(['ZREM', C.cle.temps(course), d.id], ['HDEL', C.cle.infos(course), d.id]);
    cmd.push(['HDEL', C.cle.pseudos(), d.id]);
    if (pseudo && pseudo[0]) cmd.push(['SADD', C.cle.bloques(), C.aPlat(pseudo[0])]);
    const r = await C.base(cmd);
    const efface = r.filter((x, i) => i % 2 === 0 && i < 2 * Object.keys(C.COURSES).length).reduce((a, x) => a + Number(x), 0);   // v2-45a : 7 courses (avant : 20 = 10 courses écrit en dur)
    return C.repondre(res, 200, { ok: true, efface, bloque: pseudo && pseudo[0] ? C.aPlat(pseudo[0]) : null });
  }
  if (d.action === 'debloquer') {
    if (typeof d.plat !== 'string' || !/^[a-z]{1,40}$/.test(d.plat)) return C.repondre(res, 400, { erreur: 'demande' });
    await C.base([['SREM', C.cle.bloques(), d.plat]]);
    return C.repondre(res, 200, { ok: true });
  }
  return C.repondre(res, 400, { erreur: 'action' });
}
