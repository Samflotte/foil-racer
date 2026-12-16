// Classement en ligne de Foil Racer (v2-43, plan/PLAN-CLASSEMENT.md, recos C1-C13 validées par Sam le 15.12.2026).
// Morceaux communs aux deux « boîtes aux lettres » du site : api/scores.js (le jeu) et api/admin.js (effacer un score).
// Le « _ » devant le nom dit à Vercel que ce fichier n'est pas une adresse du site.
//
// Aucun secret ici : le dépôt est public. L'adresse et la clé de la base (Upstash Redis, branchée par Sam dans Vercel)
// arrivent par les variables KV_REST_API_URL et KV_REST_API_TOKEN (ou UPSTASH_REDIS_REST_URL et _TOKEN), que Vercel remplit tout seul. Pas de npm : on parle à
// la base avec fetch (API « REST » d'Upstash).

'use strict';

const crypto = require('node:crypto');

// C11 : une « saison » par réglage du vol. Si un jour le vol change (et que les records sont remis à zéro), on passe à 2 ici
// ET dans CONFIG.classement.saison du jeu : l'ancien classement reste dans la base, à part, sans se mélanger.
const SAISON = 2;   // v2-45a (D4 de plan/PLAN-DEUX-COURSES.md) : nouveaux parcours, le classement repart à zéro
const PREFIXE = `fr:s${SAISON}:`;

// C1 : les courses (v2-45a : 7, deux par lieu + l'entraînement). Le nombre = le temps de l'or en secondes (CONFIG.medailles.temps du jeu, à garder pareil).
// C9 : un temps de moins de 80 % de l'or est impossible (le robot sans faute fait à peu près l'or) : refusé.
const COURSES = {
  entrainement: 45, lac1: 72, lac2: 82, port1: 77, port2: 88, course1: 68, course2: 80,
};
const PART_MINI_OR = 0.8;
const TEMPS_MAXI = 900;          // s : au-delà, ce n'est plus une course
const AILES = ['decouverte', 'course', 'polyvalente', 'fusee'];
const NIVEAUX = ['decouverte', 'normal', 'pratiquant'];
const METEOS = ['calme', 'houle', 'vent', 'clapot', 'ventLac', 'brise', 'grosseHoule'];   // v2-45b : 3 météos nouvelles
const PSEUDO_MINI = 2, PSEUDO_MAXI = 16;
const ATTENTE_ENVOI = 10;        // s entre deux envois d'un même appareil (C9)

// ----- Base de données (Upstash Redis, API REST) -----

// Vercel les nomme KV_REST_API_* ; une base reliée autrement (ou avec un autre préfixe) peut les nommer UPSTASH_REDIS_REST_*.
function adresseBase() { return process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || ''; }
function cleBase() { return process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || ''; }
function baseReglee() {
  return !!(adresseBase() && cleBase());
}

// Envoie plusieurs commandes d'un coup ; rend la liste des résultats (une erreur arrête tout).
async function base(commandes) {
  const rep = await fetch(adresseBase().replace(/\/$/, '') + '/pipeline', {
    method: 'POST',
    headers: { Authorization: `Bearer ${cleBase()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(commandes.map(c => c.map(String))),
  });
  if (!rep.ok) throw new Error(`base : ${rep.status}`);
  const liste = await rep.json();
  return liste.map(r => {
    if (r.error) throw new Error(`base : ${r.error}`);
    return r.result;
  });
}

const cle = {
  temps: course => `${PREFIXE}t:${course}`,      // liste triée : joueur → temps en millièmes (le plus petit d'abord)
  infos: course => `${PREFIXE}i:${course}`,      // joueur → « aile|niveau|météo|date » de son meilleur temps
  pseudos: () => `${PREFIXE}pseudos`,            // joueur → pseudo (le dernier envoyé)
  bloques: () => 'fr:bloques',                   // pseudos effacés par Sam (C8), écrits « à plat » (voir aPlat)
  attente: qui => `fr:attente:${qui}`,           // C9 : envoi récent de cet appareil (s'efface tout seul)
};

// ----- Échanges avec le jeu -----

function entetes(res, cache) {
  // Le jeu peut être ouvert d'un double-clic (fichier sur le PC) : il faut accepter toutes les origines.
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Code-Admin');
  res.setHeader('Access-Control-Max-Age', '86400');
  res.setHeader('Cache-Control', cache || 'no-store');
}

function repondre(res, code, donnees, cache) {
  entetes(res, cache);
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(donnees));
}

// Corps de la demande : déjà lu par Vercel (req.body), sinon on le lit (essais sur le PC).
async function lireCorps(req) {
  let brut;
  if ('body' in req && req.body !== undefined) brut = req.body;
  else {
    const morceaux = [];
    let taille = 0;
    for await (const m of req) {
      taille += m.length;
      if (taille > 8000) throw new Error('trop long');
      morceaux.push(m);
    }
    brut = Buffer.concat(morceaux).toString('utf8');
  }
  if (Buffer.isBuffer(brut)) brut = brut.toString('utf8');
  if (typeof brut === 'string') {
    if (brut.length > 8000) throw new Error('trop long');
    return brut ? JSON.parse(brut) : {};
  }
  return brut || {};
}

function parametres(req) {
  return new URL(req.url, 'http://x').searchParams;
}

// Empreinte de l'adresse internet : sert 10 s à bloquer les envois trop rapprochés, jamais gardée (pas de donnée personnelle).
function empreinte(req) {
  const ip = String(req.headers['x-forwarded-for'] || (req.socket && req.socket.remoteAddress) || '').split(',')[0].trim();
  return crypto.createHash('sha256').update('foil-racer|' + ip).digest('hex').slice(0, 20);
}

// ----- Pseudo et gros mots (C7) -----

// Le pseudo « à plat » : minuscules, sans accents, chiffres lus comme des lettres (c0n → con), lettres doublées réduites.
const LEET = { 0: 'o', 1: 'i', 2: 'z', 3: 'e', 4: 'a', 5: 's', 6: 'g', 7: 't', 8: 'b', 9: 'g' };
function sansAccents(t) {
  return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[0-9]/g, c => LEET[c]);
}
function reduire(t) { return t.replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1'); }
function aPlat(pseudo) { return reduire(sansAccents(pseudo)); }

// Mots interdits partout dans le pseudo (assez longs pour ne pas toucher des mots innocents).
const DANS_LE_PSEUDO = [
  'salope', 'salaud', 'encule', 'enkule', 'connard', 'connasse', 'batard', 'putain', 'pute', 'merde', 'couille', 'branleur',
  'branlette', 'petasse', 'pouffiasse', 'enfoire', 'niquetamere', 'nikta', 'tamere', 'sucemoi', 'bougnoul', 'youpin',
  'negre', 'negro', 'nazi', 'hitler', 'gouine', 'pedophile', 'fuck', 'shit', 'bitch', 'cunt', 'pussy', 'asshole',
  'nigger', 'nigga', 'faggot', 'whore', 'slut', 'porn', 'sex', 'penis', 'vagin', 'bite', 'zob',
].map(reduire);
// Mots courts interdits seulement s'ils sont seuls ou forment un morceau du pseudo (« Con », « Léo-cul ») :
// « con » est dans « Conrad », « nique » dans « technique ». Jamais de mot qui, lettres doublées réduites, deviendrait
// trop court (« ass » → « as », « xxx » → « x ») : il refuserait des pseudos innocents.
const MOT_ENTIER = [
  'con', 'cons', 'conne', 'cul', 'pd', 'pede', 'fdp', 'ntm', 'tg', 'nique', 'niquer', 'chier', 'suce', 'tapette', 'viol',
  'dick', 'cock', 'fag', 'rape',
].map(reduire);

function grosMot(pseudo) {
  const plat = aPlat(pseudo);
  if (DANS_LE_PSEUDO.some(m => plat.includes(m))) return true;
  const morceaux = sansAccents(pseudo).split(/[^a-z]+/).map(reduire).filter(Boolean);
  return [plat, ...morceaux].some(m => MOT_ENTIER.includes(m));
}

// Pseudo propre : lettres, chiffres, « _ », « - » et espaces seulement ; 2 à 16 caractères. Rend null s'il ne va pas.
function nettoyerPseudo(p) {
  if (typeof p !== 'string') return null;
  const propre = [...p.normalize('NFC')].filter(c => /^[\p{L}\p{N}_ -]$/u.test(c)).join('').replace(/\s+/g, ' ').trim();
  const n = [...propre].length;
  if (n < PSEUDO_MINI || n > PSEUDO_MAXI) return null;
  return propre;
}

module.exports = {
  SAISON, COURSES, PART_MINI_OR, TEMPS_MAXI, AILES, NIVEAUX, METEOS, ATTENTE_ENVOI,
  baseReglee, base, cle, entetes, repondre, lireCorps, parametres, empreinte, aPlat, grosMot, nettoyerPseudo,
};
