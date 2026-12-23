/* ---------- v2-55a : mode surf, une vague qui fait un tube au récif de Bora Bora (CONFIG.surf, plan/PLAN-TUBES.md) ----------
   Ce fichier est rangé dans le jeu par outils/assembler.mjs (repère %%SURF%% de src/jeu.html).
   1. La vague (surfSea) : sa forme, son dessin, sa hauteur en un point.   2. Le décor : la côte et les dauphins.
   3. La partie : allongé, on rame, la vague nous prend, on se lève, on surfe et on pompe.
   Repère de la vague : X = vers la plage (sens où elle avance), Y = haut, q = le long de la vague, dans le sens où le coureur va
   (vers sa droite). La forme est posée dans ce repère, et c'est le repère qui avance. */
const surfMode = () => CONFIG.surf.actif && !game.champ && game.mode === 'surf';
const surfOn = () => !!(race && race.surf);

const surfSea = (() => {
  const C = CONFIG.surf.vague, dl = Math.hypot(...C.direction);
  const D = { x: C.direction[0] / dl, z: C.direction[1] / dl }, H = { x: -D.z, z: D.x };   // vers la plage ; le long de la vague
  const sm = THREE.MathUtils.smoothstep, lerp = THREE.MathUtils.lerp, clamp = THREE.MathUtils.clamp;

  // ---------- Forme de la vague : des coupes, dessinées à la main, le long de la vague ----------
  // Chaque coupe a 2 morceaux : « i » (dessous) : de l'eau plate devant, par le creux et la paroi, jusqu'au bout de la lèvre ;
  // « o » (dessus) : du bout de la lèvre, par la crête, jusqu'à l'eau plate derrière. Points [X, Y] en mètres.
  const FI = [24, 15, 10, 7, 5, 3.6, 2.5, 1.6, 0.8, 0.1, -0.5, -0.9, -1.2, -1.4], FO = [-1.4, -1.8, -2.5, -3.6, -5.2, -7.5, -11, -17, -30];
  const flat = { i: FI.map(x => [x, 0]), o: FO.map(x => [x, 0]) };
  // Bosse lisse (houle, épaule) : hauteur h, crête en c, raideur devant wf et derrière wb.
  const bump = (h, c, wf, wb) => {
    const f = x => { const u = (x - c) / (x > c ? wf : wb); return h * Math.exp(-u * u); };
    const xi = FI.map((x, k) => k < 3 ? x : lerp(10, c, Math.pow((k - 2) / 11, 0.85))), xo = FO.map((x, k) => c + (x - FO[0]) * (-30 - c) / (-30 - FO[0]));
    return { i: xi.map(x => [x, f(x) * (1 - sm(x, 12, 24))]), o: xo.map(x => [x, f(x) * (1 - sm(-x, 17, 30))]) };
  };
  const tube = (roof, tipX, tipY, open = 1, up = 0) => ({   // up : hauteur de l'eau qui rejaillit devant la lèvre tombée
    // roof : hauteur du plafond ; tip : bout de la lèvre ; open : largeur du tube
    i: [[24, 0], [15, 0], [10, 0], [7, -0.03 + up * 0.15], [5, -0.12 + up], [3.4, -0.26 + up * 0.35], [2.0, -0.28], [0.8, -0.02], [-0.25 * open, 0.55], [-0.85 * open, 1.25],
        [-0.85 * open, 1.95], [-0.15 * open, roof - 0.15], [lerp(-0.1, tipX, 0.52), lerp(roof, tipY, 0.10) + 0.08], [tipX, tipY]],
    o: [[tipX, tipY], [lerp(tipX, 1.2, 0.18) + 0.12, lerp(tipY, roof + 0.3, 0.42)], [lerp(tipX, 0.4, 0.52) + 0.1, lerp(tipY, roof + 0.4, 0.84)], [0.3, roof + 0.42], [-1.6, roof + 0.18],
        [-4.2, roof * 0.66], [-8, roof * 0.30], [-15, 0.12], [-30, 0]],
  });
  const mound = (h, front, w) => ({   // mousse : un talus d'écume qui roule
    i: FI.map((x, k) => { const u = k / 13, X = k < 3 ? x : lerp(10, front - w * 0.5, Math.pow((k - 2) / 11, 0.8)); return [X, h * (1 - sm(X, front - w * 0.45, front + 0.5)) + 0.0 * u]; }),
    o: FO.map((x, k) => { const X = lerp(front - w * 0.5, -30, Math.pow(k / 8, 1.5)); return [X, h * (1 - sm(-X, -front + w * 0.5, 13 + w))]; }),
  });
  const KEYS = [
    [96, flat], [75, bump(0.55, -2.2, 6.5, 9)], [52, bump(1.15, -2.0, 5.2, 8)], [34, bump(1.8, -1.7, 3.9, 7)], [22, bump(2.35, -1.4, 2.9, 6.3)], [14, bump(2.8, -1.1, 2.15, 5.8)],
    [9, { i: [[24, 0], [15, 0], [10, 0], [7, 0], [5, 0.02], [3.4, -0.08], [2.1, 0.06], [1.1, 0.45], [0.35, 1.0], [-0.15, 1.6], [-0.4, 2.15], [-0.45, 2.6], [-0.35, 2.9], [-0.15, 3.05]],
           o: [[-0.15, 3.05], [-0.45, 3.13], [-1.0, 3.08], [-1.9, 2.8], [-3.2, 2.2], [-5.2, 1.35], [-9, 0.5], [-16, 0.08], [-30, 0]] }],
    [5.5, tube(2.72, 1.15, 2.72, 0.75)], [3.2, tube(2.76, 2.35, 1.95, 0.92)], [1.2, tube(2.74, 3.15, 0.7)], [-0.4, tube(2.72, 3.5, -0.75)],
    [-2.5, tube(2.68, 3.5, -0.8, 1, 0.55)], [-5, tube(2.62, 3.5, -0.8, 1, 0.95)], [-8.5, tube(2.35, 3.35, -0.8, 0.9, 1.15)], [-11.5, tube(1.75, 3.2, -0.6, 0.45, 1.25)],
    [-15, mound(1.75, 5.0, 5)], [-24, mound(1.4, 4.6, 6)], [-42, mound(0.95, 3.2, 7)], [-66, mound(0.5, 1.6, 8)], [-90, flat],
  ];

  // v2-66 (Sam, 23.12.2026 : « chaque vague soit différente […] des vagues gigantesques comme à Nazaré ») : une deuxième forme, sans
  // tube. Un pic : une grande pente lisse, plus basse des deux côtés, et la crête qui s'écroule en avalanche de mousse. À Nazaré, deux
  // houles se croisent au-dessus du canyon et s'ajoutent en un pic (swellnet.com, « River deep, mountain high », 11.02.2020).
  const KEYS_PIC = [
    [96, flat], [46, bump(0.12, -2.4, 7, 9)], [34, bump(0.5, -2.3, 6.2, 8.5)], [24, bump(1.15, -2.1, 5.2, 8)], [16, bump(1.95, -1.9, 4.2, 7.4)], [10, bump(2.6, -1.7, 3.4, 6.8)],
    [5.5, bump(3.0, -1.5, 2.85, 6.3)], [2, bump(3.12, -1.4, 2.6, 6)], [-1.5, bump(3.05, -1.35, 2.55, 6)], [-5, bump(2.8, -1.2, 2.8, 6.2)], [-9, bump(2.4, -0.9, 3.4, 6.6)],
    [-14, mound(1.95, 5.2, 6)], [-24, mound(1.45, 4.6, 6.5)], [-42, mound(0.9, 3.2, 7)], [-66, mound(0.4, 1.6, 8)], [-90, flat],
  ];
  // Jusqu'où l'avalanche est descendue (hauteur, en tailles de vague) à la place q : tout en haut à 6, en bas à −9.
  const slideAt = q => 3.35 - 3.35 * Math.pow(sm(-q, -6, 9), 0.85);

  // Courbe douce qui passe par des points (pas d'écart régulier) : tangentes « monotones » pour éviter les bosses parasites.
  function curve(ts, vs, t) {
    const n = ts.length;
    let k = 0; while (k < n - 2 && t > ts[k + 1]) k++;
    const slope = j => (vs[j + 1] - vs[j]) / (ts[j + 1] - ts[j]);
    const tan = j => { if (j === 0 || j === n - 1) return 0; const a = slope(j - 1), b = slope(j); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
    const h = ts[k + 1] - ts[k], u = clamp((t - ts[k]) / h, 0, 1), u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * vs[k] + (u3 - 2 * u2 + u) * h * tan(k) + (-2 * u3 + 3 * u2) * vs[k + 1] + (u3 - u2) * h * tan(k + 1);
  }
  const catmull = (P, s) => {   // P : points [X, Y] ; s : 0 à P.length − 1
    const k = Math.min(P.length - 2, Math.floor(s)), u = s - k, a = P[Math.max(0, k - 1)], b = P[k], c = P[k + 1], d = P[Math.min(P.length - 1, k + 2)];
    return [0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u));
  };
  function sliceAt(keys, q) {
    const ts = keys.map(k => -k[0]);
    const part = (name, n) => Array.from({ length: n }, (_, j) => [0, 1].map(c => curve(ts, keys.map(k => k[1][name][j][c]), -q)));
    return { i: part('i', 14), o: part('o', 9) };
  }

  // Position des points du maillage : serrés dans le tube, plus larges au loin.
  const SI = []; for (let k = 0; k <= 13 * 6; k++) SI.push(k / 6);
  const SO = []; for (let k = 1; k <= 8 * 6; k++) SO.push(k / 6);
  const QS = []; { let q = 96; while (q > -90) { QS.push(q); const a = Math.abs(q + 2); q -= a < 13 ? 0.33 : q < 0 ? Math.min(1.5, 0.33 + (a - 13) * 0.022) : Math.min(2.4, 0.33 + (a - 13) * 0.05); } QS.push(-90); }
  const NU = SI.length + SO.length, NQ = QS.length, TIP = SI.length - 1;
  const NR = 373;   // table « place (m) → numéro de coupe », tous les 0,5 m, de 96 à −90
  const rowOf = q => { let j = 0; while (j < NQ - 2 && QS[j + 1] > q) j++; return clamp(j + (QS[j] - q) / (QS[j] - QS[j + 1]), 0, NQ - 1); };
  const S0 = 1;

  // pic : la forme sans tube. On range ses coupes dans 3 images ; le maillage, lui, est le même pour toutes les vagues.
  function buildShape(keys, pic) {
    const n = NU * NQ, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
    const data = new Float32Array(n * 4), xf = new Float32Array(n * 2);
    const rnd = mulberry32(5), ragged = QS.map(() => rnd() - 0.5);
    const rows = [];
    for (let j = 0; j < NQ; j++) {
      const q = QS[j], full = sliceAt(keys, q);
      // Bout de la lèvre un peu irrégulier (jamais un bord droit).
      const rag = (ragged[j] * 0.12 + 0.10 * Math.sin(q * 2.3) + 0.07 * Math.sin(q * 5.1 + 1)) * sm(-q, -7, -3) * (1 - sm(-q, 11, 14)) * (pic ? 0 : 1);
      full.i[13][0] += rag; full.o[0][0] += rag;
      const pts = [...SI.map(s => catmull(full.i, s)), ...SO.map(s => catmull(full.o, s))].map(p => [p[0] * S0, p[1] * S0]);
      rows.push(pts);
      // Longueur le long de la surface : l'eau (rides, écume) monte la paroi et passe dans la lèvre, sans s'étirer.
      const arc = [0]; for (let k = 1; k < NU; k++) arc.push(arc[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
      const off = pts[0][0] - arc[TIP] - pts[TIP][0];
      for (let k = 0; k < NU; k++) {
        const v = j * NU + k, X = pts[k][0];
        pos.set([X, pts[k][1], q], v * 3);
        xf[v * 2] = k <= TIP ? pts[0][0] - arc[k] : X + off * (1 - sm(arc[k] - arc[TIP], 0, 16)); xf[v * 2 + 1] = arc[k];
      }
    }
    // Perpendiculaires à la surface (vers l'eau libre : vers le haut sur l'eau plate).
    const normals = (P, out) => {
      const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), g = (j, k) => (j * NU + k) * 3;
      for (let j = 0; j < NQ; j++) for (let k = 0; k < NU; k++) {
        const j0 = Math.max(0, j - 1), j1 = Math.min(NQ - 1, j + 1), k0 = Math.max(0, k - 1), k1 = Math.min(NU - 1, k + 1);
        a.set(P[g(j, k1)] - P[g(j, k0)], P[g(j, k1) + 1] - P[g(j, k0) + 1], P[g(j, k1) + 2] - P[g(j, k0) + 2]);   // le long de la coupe (X qui diminue)
        b.set(P[g(j1, k)] - P[g(j0, k)], P[g(j1, k) + 1] - P[g(j0, k) + 1], P[g(j1, k) + 2] - P[g(j0, k) + 2]);   // le long de la vague (q qui diminue)
        c.crossVectors(a, b).normalize();
        out.set([c.x, c.y, c.z], g(j, k));
      }
      // sens commun : sur l'eau plate, la perpendiculaire doit monter
      if (out[g(Math.floor(NQ / 2), 1) + 1] < 0) for (let i = 0; i < out.length; i++) out[i] = -out[i];
    };
    normals(pos, nor);
    // Ciel visible (occ) et épaisseur d'eau (thick), calculés une fois dans chaque coupe avec des rayons.
    const RAYS = 14;
    for (let j = 0; j < NQ; j++) {
      const P = rows[j], q = QS[j];
      const curled = pic ? 0 : sm(-q, -9, -4) * (1 - sm(-q, 12, 16)), slide = slideAt(q);
      for (let k = 0; k < NU; k++) {
        const v = j * NU + k, x = P[k][0], y = P[k][1], nx = nor[v * 3], ny = nor[v * 3 + 1];
        const hit = (dx, dy) => {
          let best = 1e9;
          for (let m = 0; m < NU - 1; m++) {
            if (Math.abs(m - k) < 2 || Math.abs(m + 1 - k) < 2) continue;
            const ax = P[m][0] - x, ay = P[m][1] - y, ex = P[m + 1][0] - P[m][0], ey = P[m + 1][1] - P[m][1], den = dx * ey - dy * ex;
            if (Math.abs(den) < 1e-9) continue;
            const t = (ax * ey - ay * ex) / den, s = (ax * dy - ay * dx) / den;
            if (t > 0.02 && s >= 0 && s <= 1 && t < best) best = t;
          }
          return best;
        };
        let occ = 1, thick = 6;
        if (curled > 0 && Math.abs(x) < 8) {
          let free = 0;
          for (let r = 0; r < RAYS; r++) { const a = Math.PI * (r + 0.5) / RAYS, up = Math.sin(a), dx = Math.cos(a); if (hit(dx, up) > 30) free += up; }
          occ = lerp(1, free / 8.95, curled);
        }
        if (y > 0.25 || (curled > 0 && k > 62 && k < TIP + 14)) thick = Math.min(6, hit(-nx, -ny));
        const wall = Math.max(sm(y, 0.12, 0.9), curled * (1 - sm(x, 3.2, 6.5)) * sm(x, -9, -5)) * (1 - sm(Math.abs(q - 3), 78, 90));
        // Écume : talus de mousse, bout de la lèvre, point de chute de la lèvre, traces derrière.
        const white = sm(-q, 7.5, 12) * (1 - sm(-q, 60, 88));
        const body = white * (1 - sm(x, 4.8 + ragged[j], 7.2 + 1.5 * ragged[j])) * (1 - sm(-x, 2, 20) * 0.65);
        const tipD = k <= TIP ? xf[(j * NU + TIP) * 2 + 1] - xf[v * 2 + 1] : xf[v * 2 + 1] - xf[(j * NU + TIP) * 2 + 1];
        const lip = Math.max(curled, sm(-q, -19, -10) * 0.92) * Math.exp(-tipD * (k <= TIP ? 3.2 : 1.5)) * 0.95;   // la crête blanchit avant de tomber
        const fall = sm(-q, -0.6, 1.2) * Math.exp(-Math.pow((x - 4.6 - 0.5 * ragged[j]) / (1.2 + 0.7 * sm(-q, 0, 10)), 2)) * (k <= TIP ? 1 : 0) * (1 - white * 0.3);
        const crest = Math.exp(-tipD * 2.2) * sm(-q, -20, -8) * 0.5;
        const back = k > TIP ? 0.42 * sm(-q, -3, 6) * sm(-x, 0, 2) * (1 - sm(-x, 12, 26)) * (1 - sm(-q, 60, 88)) : 0;
        let foam = Math.min(1, Math.max(body, lip, fall, crest, back));
        if (pic) {                                               // l'avalanche : tout est blanc au-dessus d'une ligne déchirée, qui descend la pente
          const on = sm(-q, -7, -2.5) * (1 - sm(-q, 60, 88)), tear = 0.2 * Math.sin(q * 1.3 + x * 0.6) + 0.13 * Math.sin(q * 2.9 - x * 0.9) + 0.07 * Math.sin(q * 5.3 + 2);
          const front = k <= TIP ? sm(y + tear, slide - 0.25, slide + 0.45) * (1 - sm(x, 5.4, 7.8)) : 1 - 0.75 * sm(-x, 3, 15);
          foam = Math.min(1, Math.max(on * front, 0.55 * sm(-q, -13, -5) * sm(y, 2.75, 3.1)));   // la crête fume déjà avant de tomber
        }
        data.set([wall, thick, occ, foam], v * 4);
      }
    }
    const n4 = n * 4, A = new Float32Array(n4), B = new Float32Array(n4);
    for (let v = 0; v < n; v++) { A.set([pos[v * 3], pos[v * 3 + 1], xf[v * 2], 0], v * 4); B.set([nor[v * 3], nor[v * 3 + 1], nor[v * 3 + 2], 0], v * 4); }
    const tex = a => { const t = new THREE.DataTexture(a, NU, NQ, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t; };
    return { rows, A: tex(A), B: tex(B), C: tex(data) };
  }
  function buildGeometry() {
    const n = NU * NQ, idx = [];
    for (let j = 0; j < NQ - 1; j++) for (let k = 0; k < NU - 1; k++) { const a = j * NU + k, b = a + 1, c = a + NU, d = c + 1; idx.push(a, b, c, b, d, c); }
    // La forme est rangée dans 3 images : la carte graphique y lit la coupe à dessiner. Pour faire naître la vague, elle répète
    // la coupe « uQs » partout derrière, et uQs recule de l'épaule (houle lisse) jusqu'à la mousse.
    U.uRows.value = new THREE.DataTexture(Float32Array.from({ length: NR }, (_, i) => rowOf(96 - i / 2)), NR, 1, THREE.RedFormat, THREE.FloatType); U.uRows.value.needsUpdate = true;
    const g = new THREE.BufferGeometry(), at = new Float32Array(n * 3);
    for (let j = 0; j < NQ; j++) for (let k = 0; k < NU; k++) at.set([k, j, QS[j]], (j * NU + k) * 3);
    g.setAttribute('position', new THREE.BufferAttribute(at, 3));
    g.setIndex(idx);
    return g;
  }

  // ---------- Dessin : le même shader que l'eau du jeu, avec la paroi, la lumière qui traverse et l'écume en plus ----------
  function patch(src, from, to) { if (src.split(from).length !== 2) throw new Error('Repère introuvable dans le shader : ' + from.slice(0, 60)); return src.replace(from, () => to); }
  const U = { uTO: { value: new THREE.Vector2() }, uTD: { value: new THREE.Vector2(D.x, D.z) }, uTH: { value: new THREE.Vector2(H.x, H.z) }, uGrow: { value: 0 }, uBreak: { value: 0 }, uQs: { value: 60 }, uShift: { value: 0 }, uRows: { value: null }, uShA: { value: null }, uShB: { value: null }, uShC: { value: null }, uWob: { value: C.ondulation },
    uVar: { value: new THREE.Vector4() }, uPh: { value: new THREE.Vector4() }, uAl: { value: 0 }, uSz: { value: 1 },
    uForm: { value: new THREE.Vector4(0, 0, 0, 1) }, uTint: { value: new THREE.Vector4(1, 1, 1, 0) } };   // v2-66 : largeur, hauteur, lèvre jetée, épaule plus courte (> 1) ou plus longue (< 1) ; couleur de l'eau, et 1 = eau du grand large
  const X0 = 23.4 * S0, X1 = -29.2 * S0, Q0 = 95, Q1 = -89;   // rectangle où l'eau du jeu laisse la place à la vague
  const TUBE_VERTEX = () => `
    ${WAVE_GLSL}
    uniform sampler2D uDetail; uniform float uFadeStart, uFadeEnd, uGrow, uBreak, uWob; uniform vec2 uTO, uTD, uTH;
    uniform vec4 uVar, uPh, uForm, uTint; uniform float uAl, uSz;   // uSz : taille de la vague
    uniform float uQs, uShift; uniform sampler2D uShA, uShB, uShC, uRows;   // position.x : colonne, .y : numéro de coupe, .z : place le long de la vague (m)
    vec4 sh(sampler2D t, float j) { int k = int(position.x + 0.5), a = int(floor(j)); return mix(texelFetch(t, ivec2(k, a), 0), texelFetch(t, ivec2(k, min(a + 1, ${NQ - 1})), 0), fract(j)); }
    invariant gl_Position;
    varying vec3 vWorld; varying vec2 vParam; varying float vFade; varying vec3 vTN; varying vec4 vData; varying vec3 vShape;
    void main() {
      // uQs : coupe la plus avancée (naissance de la vague) ; uShift : tout passe à la mousse (fin de la vague)
      // v2-55a : la forme change le long de la vague (même calcul que vary() dans le code du jeu)
      float al = position.z + uAl;   // en « tailles de vague »
      vec3 vr = vec3(0.62 * sin(al * 0.118 + uPh.x) + 0.38 * sin(al * 0.047 + uPh.y), 0.58 * sin(al * 0.094 + uPh.y) + 0.42 * sin(al * 0.21 + uPh.z), 0.6 * sin(al * 0.133 + uPh.z) + 0.4 * sin(al * 0.31 + uPh.w));
      float ql = position.z - uShift + uVar.w * vr.z * smoothstep(-40.0, -14.0, position.z) * smoothstep(40.0, 14.0, position.z);
      { float e = max(ql - 6.0, 0.0); ql += (uForm.w - 1.0) * e * e / (e + 6.0) * (1.0 - smoothstep(45.0, 88.0, ql)); }   // v2-66 (même calcul que stretch())
      float f = clamp((96.0 - max(ql, uQs)) * 2.0, 0.0, ${(NR - 1).toFixed(1)}); int fi = int(f);
      float row = mix(texelFetch(uRows, ivec2(fi, 0), 0).r, texelFetch(uRows, ivec2(min(fi + 1, ${NR - 1}), 0), 0).r, fract(f));
      vec4 A0 = sh(uShA, row), B0 = sh(uShB, row), aData = sh(uShC, row);
      float ends = 1.0 - smoothstep(60.0, 88.0, -position.z), old = step(ql, uQs);
      vec3 s = vec3(A0.x, A0.y * uGrow * mix(1.0, ends, old), position.z);
      vec3 n = B0.xyz; n.z *= 1.0 - old;
      { float gx = exp(-s.x * s.x / 40.0), sx = 1.0 + (uForm.x + uVar.x * vr.x) * gx, sy = 1.0 + uForm.y + uVar.y * vr.y, ln = uForm.z + uVar.z * vr.z;
        s.y *= sy; s.x = s.x * sx + ln * max(s.y, 0.0);
        n = vec3(n.x / sx, n.y / sy - ln * n.x, n.z); }
      vec2 aFlow = vec2(A0.z, 0.0);
      float wall = aData.x * uGrow * mix(1.0, ends, old), fm = aData.w * uBreak * mix(1.0, ends, old);
      // petits mouvements : clapot sur la paroi, bouillons dans la mousse
      float a = aFlow.x * uSz + dot(uTO, uTD), l = position.z * uSz + dot(uTO, uTH);
      float w1 = sin(a * 1.7 + l * 0.9) * 0.6 + sin(a * 0.8 - l * 1.9 + uTime * 0.7) * 0.4;
      float w2 = sin(a * 2.9 + l * 2.3 + uTime * 2.0) * sin(l * 3.1 - a * 1.3 - uTime * 1.4) + 0.6 * sin(a * 5.3 - l * 4.7 + uTime * 3.1);
      float white = smoothstep(0.55, 0.95, fm) * smoothstep(0.1, 0.6, s.y) * smoothstep(-8.0, -13.0, ql);
      s += normalize(n) * wall * uWob / uSz * w1;
      float boil = max(white, smoothstep(0.25, 0.8, fm) * smoothstep(2.2, 3.6, s.x) * smoothstep(1.0, -3.0, ql));
      boil = max(boil, uTint.a * smoothstep(0.45, 1.0, aData.w) * smoothstep(6.0, 4.0, s.x));   // v2-66 : l'avalanche de la géante a du volume
      if (boil > 0.01) {
        // gros bouillons d'écume : relief lu dans la texture du jeu, qui roule avec l'eau
        vec2 bp = vec2(a * 0.085 - uTime * 0.05, l * 0.075) * mix(1.0, 0.42, uTint.a), bq = vec2(a * 0.21 + uTime * 0.09, l * 0.19) * mix(1.0, 0.36, uTint.a);   // géante : boules plus grosses, plus douces
        float b0 = textureLod(uDetail, bp, 3.0).a + 0.55 * textureLod(uDetail, bq, 4.0).a;
        float bx = textureLod(uDetail, bp + vec2(0.03, 0.0), 3.0).a + 0.55 * textureLod(uDetail, bq + vec2(0.05, 0.0), 4.0).a;
        float bz = textureLod(uDetail, bp + vec2(0.0, 0.03), 3.0).a + 0.55 * textureLod(uDetail, bq + vec2(0.0, 0.05), 4.0).a;
        s += normalize(n + vec3(0.0, 0.6, 0.0)) * boil * uBreak * (b0 - 0.62 + 0.04 * uTint.a) * mix(1.25, 0.5, uTint.a);
        n = normalize(n) + boil * uBreak * vec3((b0 - bx) * 2.6, 0.0, (b0 - bz) * 2.6) * mix(1.0, 0.6, uTint.a);
      }
      vec2 base = uTO + (uTD * s.x + uTH * s.z) * uSz;
      vec2 p = uTO + (uTD * aFlow.x + uTH * s.z) * uSz;
      float fade = 1.0 - smoothstep(uFadeStart, uFadeEnd, length(base - cameraPosition.xz));
      vec3 disp = vec3(0.0);
      for (int i = 0; i < WAVE_COUNT; i++) {
        vec4 A = uWaveA[i];
        float th = A.w * dot(A.xy, base) - uWaveB[i].x * uTime + uWaveB[i].y;
        float q = uSteep / (A.w * A.z * float(WAVE_COUNT)), h = waveAmp(A, uWaveB[i], base), c = cos(th);
        disp += vec3(q * h * A.x * c, h * sin(th), q * h * A.y * c);
      }
      vec3 wp = vec3(base.x, s.y * uSz, base.y) + disp * fade * (1.0 - wall);
      vWorld = wp; vParam = p; vFade = fade * (1.0 - wall);
      vTN = n; vData = vec4(wall, aData.y, aData.z, fm); vShape = vec3(s.xy, ql);
      gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
    }`;
  function tubeFragment() {
    let f = WATER_FRAGMENT;
    f = patch(f, 'varying float vFade;\n\n', 'varying float vFade;\n  varying vec3 vTN; varying vec4 vData; varying vec3 vShape; uniform vec2 uTD, uTH; uniform float uBreak; uniform vec4 uTint;\n\n');
    f = patch(f, 'vec3 N = waveNormal(vParam, vFade);', `
      vec3 tn = normalize(vTN);
      float wall = vData.x, thick = vData.y, occ = clamp(vData.z, 0.0, 1.0);
      vec3 tTan = normalize(vec3(uTD.x * tn.y, -tn.x, uTD.y * tn.y) + 1e-5), tBin = vec3(uTH.x, 0.0, uTH.y);
      vec3 Nw = vec3(uTD.x * tn.x + uTH.x * tn.z, tn.y, uTD.y * tn.x + uTH.y * tn.z);
      float only = clamp(wall * 1.4 + 0.25, 0.0, 1.0);
      vec3 N = only < 1.0 ? normalize(mix(waveNormal(vWorld.xz, vFade), Nw, only)) : Nw;`);
    // v2-63 (mesure de Sam du 22.12.2026 : 12,2 ms, limite 12) : ce qui comptait pour zéro n'est plus calculé. Même image.
    f = patch(f, 'wakeH(vParam, wakeGrad, wakeCrest, wakeTrail);', '');   // ni bateau ni vague à mousse dans ce mode
    f = patch(f, 'foamWaveH(vParam, wakeGrad, foamWave);', '');
    f = patch(f, 'vec4 rc = uReflMat * vec4(vWorld.x, 0.0, vWorld.z, 1.0);', 'if (wall < 0.35) {\n      vec4 rc = uReflMat * vec4(vWorld.x, 0.0, vWorld.z, 1.0);');
    f = patch(f, 'N = normalize(vec3(N.x + slope.x * ds * uRipple, N.y, N.z + slope.y * ds * uRipple));', `
      { vec2 sl = slope * ds * uRipple * mix(1.0, 0.8, wall);
        N = normalize(N + tTan * dot(sl, uTD) + tBin * dot(sl, uTH));
        if (dot(N, V) < 0.0) N = normalize(N - 1.02 * dot(N, V) * V); }`);
    // Ce qui se reflète : sous la lèvre, c'est la vague elle-même (vert sombre), pas le ciel.
    f = patch(f, 'vec3 reflection = textureCube(uEnv, R).rgb;', `
      vec3 L0 = uSunColor * 0.55 + uAmbient;
      vec3 inside = vec3(0.012, 0.115, 0.125) * uTint.rgb * L0;
      vec3 reflection = textureCube(uEnv, R).rgb;
      float seeSky = smoothstep(0.10, 0.75, occ + 0.45 * max(dot(R, tBin), 0.0) * smoothstep(-9.0, 4.0, vShape.z));
      { float peak = max(reflection.r, max(reflection.g, reflection.b)), cap = mix(mix(6.0, 60.0, smoothstep(0.45, 0.9, occ)), 7.0, smoothstep(0.1, 0.5, wall));
        reflection *= min(1.0, cap / max(peak, 0.001)); }   // pas de grande tache blanche du soleil sur la paroi : seulement des éclats (glint)
      reflection = mix(reflection, mix(inside * 2.4, reflection, smoothstep(-0.12, 0.03, R.y)), smoothstep(0.1, 0.5, wall));   // vers le bas, la paroi reflète la mer
      reflection = mix(inside, reflection, seeSky);
      // l'eau plate devant la vague reflète la paroi
      { float up = atan(R.y, max(-dot(R.xz, uTD), 0.001)), seen = atan(2.9 * uBreak * smoothstep(40.0, 5.0, vShape.z) * smoothstep(-70.0, -20.0, vShape.z), max(vShape.x + 0.8, 0.3));
        float k = (1.0 - wall) * step(0.0, vShape.x) * smoothstep(0.0, 0.12, seen - up) * smoothstep(0.0, 0.3, -dot(R.xz, uTD)) * smoothstep(13.0, 3.0, vShape.x);
        reflection = mix(reflection, inside * 2.0, k * 0.7); }`);
    f = patch(f, 'foam *= 1.0 - reefPass(vParam);', 'foam *= (1.0 - reefPass(vParam)) * (1.0 - smoothstep(0.0, 0.3, wall));');   // l'écume du récif reste sur le récif
    f = patch(f, 'rf.a * uReflK.x);', 'rf.a * uReflK.x * (1.0 - smoothstep(0.0, 0.35, wall))); }');   // pas de miroir plat sur la paroi
    // Le fond de la mer (sable, corail, reflets) n'est calculé que là où on le voit : pas sur la paroi. Pareil pour l'écume du récif.
    f = patch(f, 'vec3 T = refract(-V, N, 0.75);', 'vec3 under = vec3(0.0);\n    if (wall < 0.8) {\n    vec3 T = refract(-V, N, 0.75);');
    f = patch(f, 'vec3 under = sand * floorLight', 'under = sand * floorLight');
    f = patch(f, '* (1.0 - exp(-uScatterK * pathView));\n    #if FISH_COUNT > 0', '* (1.0 - exp(-uScatterK * pathView));\n    }\n    #if FISH_COUNT > 0');
    f = patch(f, 'float rd = reefDist(vParam);', 'float rd = wall < 0.3 ? reefDist(vParam) : -1000.0;');
    f = patch(f, 'under *= uLight16.x;', `
      {
        // La paroi : épaisse = bleu-vert profond ; mince (la lèvre) = la lumière la traverse, turquoise clair.
        float tl = exp(-thick * 1.15);
        float back = pow(clamp(dot(-V, normalize(uSunDir + vec3(0.0, 0.25, 0.0))) * 0.5 + 0.5, 0.0, 1.0), 2.0);
        float streak = texture2D(uDetail, vec2(dot(vParam, uTD) * 0.045, dot(vParam, uTH) * 0.33)).a;
        vec3 deepC = mix(vec3(0.006, 0.078, 0.115), vec3(0.012, 0.150, 0.175), smoothstep(0.2, 2.6, vShape.y)) * (0.72 + 0.6 * streak);
        vec3 thinC = vec3(0.070, 0.42, 0.40) * (0.62 + 0.75 * streak);
        deepC = mix(deepC, vec3(0.006, 0.050, 0.068) * (0.55 + 0.9 * streak) * (0.8 + 0.25 * vShape.y), uTint.a) * uTint.rgb; thinC = mix(thinC, vec3(0.05, 0.24, 0.24) * (0.62 + 0.75 * streak), uTint.a) * uTint.rgb;   // v2-66
        vec3 body = mix(deepC, thinC, tl) * L0 * mix(0.62, 1.0, occ);
        body += vec3(0.05, 0.42, 0.34) * uSunColor * tl * back * 0.55;
        under = mix(under, body, clamp(wall * 1.25, 0.0, 1.0));
        glint *= mix(1.0, 0.2 * smoothstep(0.55, 0.95, occ), wall);   // des paillettes, pas une plaque blanche
      }
      under *= uLight16.x;`);
    f = patch(f, '    // Brume vers l\'horizon.', `
      {
        // Écume : deux grains qui glissent avec l'eau ; en lambeaux quand il y en a peu, pleine et bosselée dans la mousse.
        float fmA = vData.w;
        vec2 fp = vec2(dot(vParam, uTD), dot(vParam, uTH));
        if (fmA > 0.02 || wall * uBreak > 0.02) {
        float g1 = texture2D(uDetail, fp * vec2(0.10, 0.21) + vec2(uTime * 0.012, 0.0)).a, g2 = texture2D(uDetail, fp * 0.63 + vec2(0.0, uTime * 0.05)).a, g3 = texture2D(uDetail, fp * 1.9).a;
        float gr = g1 * 0.45 + g2 * 0.35 + g3 * 0.2;
        // traits d'écume étirés, aspirés par la paroi
        float st = texture2D(uDetail, fp * vec2(0.09, 0.41) + 0.05 * (g1 - 0.5)).a * 0.6 + texture2D(uDetail, fp * vec2(0.27, 1.05) + vec2(0.3, 0.1 * g2)).a * 0.4;
        float lines = wall * uBreak * smoothstep(0.60, 0.76, st) * (0.15 + 0.5 * g1) * smoothstep(22.0, 6.0, vShape.z) * (1.0 - 0.8 * uTint.a);
        float foamT = max(smoothstep(1.02 - fmA, 1.30 - fmA * 0.95, gr + 0.42 * fmA + 0.12) * smoothstep(0.02, 0.15, fmA), lines);
        foamT = clamp(foamT, 0.0, 1.0);
        if (foamT > 0.01) {
        vec2 bs = (texture2D(uDetail, fp * 0.31).rg + texture2D(uDetail, fp * 0.83).rg - 1.0) * fmA;
        vec3 Nf = normalize(Nw + tTan * bs.x * 1.5 + tBin * bs.y * 1.5);
        float lit = 0.34 + 0.66 * clamp(dot(Nf, uSunDir) * 0.8 + 0.2, 0.0, 1.0);
        vec3 foamC = (uSunColor * 0.98 * lit + uAmbient * 1.7) * mix(vec3(0.34, 0.50, 0.52), vec3(1.0), occ) * (0.84 + 0.24 * g2);
        foamC *= mix(vec3(1.0), mix(vec3(0.42, 0.58, 0.68), vec3(1.02), smoothstep(0.32, 0.72, texture2D(uDetail, fp * 0.031).a * 0.55 + g1 * 0.45)), uTint.a);   // v2-66 : grosses boules d'écume, creux bleutés
        foamC = mix(vec3(dot(foamC, vec3(0.3, 0.5, 0.2))), foamC, 0.38);   // l'écume reste blanche, même le soir
        color = mix(color, foamC, foamT * 0.95);
        } }
      }
    // Brume vers l'horizon.`);
    return f;
  }

  // La forme qui varie : largeur du tube, hauteur, lèvre jetée plus ou moins loin, et l'endroit où elle tombe. al : place le long du récif (m).
  // Z : taille de la vague (1 = crête à ≈ 3 m). X, q et les coupes sont comptés en « tailles de vague », les hauteurs renvoyées en mètres.
  const V = { Z: 1, mesh: null, pre: null, hole: null, base: null, on: false, qs: 60, shift: 0, al: 0, O: U.uTO.value, U };
  const vary = (al) => { const p = U.uPh.value, s = Math.sin; return [0.62 * s(al * 0.118 + p.x) + 0.38 * s(al * 0.047 + p.y), 0.58 * s(al * 0.094 + p.y) + 0.42 * s(al * 0.21 + p.z), 0.6 * s(al * 0.133 + p.z) + 0.4 * s(al * 0.31 + p.w)]; };
  const stretch = q => { const e = Math.max(q - 6, 0); return q + (U.uForm.value.w - 1) * e * e / (e + 6) * (1 - sm(q, 45, 88)); };
  // v2-66 : largeur, hauteur et lèvre à cet endroit : ce qui est propre à cette vague, plus ce qui change le long d'elle.
  const shapeAt = v => { const F = U.uForm.value, W = U.uVar.value; return { large: F.x + W.x * v[0], haut: 1 + F.y + W.y * v[1], lean: F.z + W.z * v[2] }; };
  // Coupe de la vague à la place q : grand = houle lisse, 14 = paroi raide, 5 à −8 = tube, en dessous = mousse.
  function section(q) {
    const v = vary(q + V.al), lag = U.uVar.value.w * v[2] * sm(q, -40, -14) * (1 - sm(q, 14, 40));
    return { q: Math.max(stretch(q - V.shift + lag), V.qs), v };
  }
  // Hauteur de la vague (paroi du bas seulement : une seule hauteur par point, comme le reste du jeu).
  function face(X, q) {
    if (!V.mesh || X > 23 || X < -29 || q > 94 || q < -88) return 0;
    const rows = V.shape.rows, S = section(q), F = shapeAt(S.v), sq = S.q;
    let j = 0; while (j < NQ - 2 && QS[j + 1] > sq) j++;
    const at = (P, x) => { for (let k = 0; k < P.length - 1; k++) if (P[k][0] >= x && P[k + 1][0] < x) return lerp(P[k][1], P[k + 1][1], (P[k][0] - x) / (P[k][0] - P[k + 1][0])); return P[P.length - 1][1]; };
    const u = (QS[j] - sq) / (QS[j] - QS[j + 1]), sy = F.haut, ln = F.lean;
    let x = X, y = 0;
    for (let i = 0; i < 3; i++) { y = lerp(at(rows[j], x), at(rows[j + 1], x), u) * sy * U.uGrow.value; x = (X - ln * Math.max(y, 0)) / (1 + F.large * Math.exp(-x * x / 40)); }
    return y * V.Z;
  }
  // v2-66 : la forme de la vague qui arrive (« tube » ou « pic »).
  function use(kind) { V.shape = V.shapes[kind]; U.uShA.value = V.shape.A; U.uShB.value = V.shape.B; U.uShC.value = V.shape.C; }
  const toWave = (x, z) => { const rx = x - V.O.x, rz = z - V.O.y; return [(rx * D.x + rz * D.z) / V.Z, (rx * H.x + rz * H.z) / V.Z]; };
  const toWorld = (X, q, y, out) => out.set(V.O.x + (D.x * X + H.x * q) * V.Z, y, V.O.y + (D.z * X + H.z * q) * V.Z);

  // Fabrique la vague à la première partie (les courses n'en ont pas besoin : rien ne change pour elles).
  function make() {
    if (V.mesh) return;
    const base = V.base = water.material, uniforms = {};
    for (const k in base.uniforms) uniforms[k] = base.uniforms[k];   // mêmes réglages que l'eau du jeu (partagés)
    Object.assign(uniforms, U);
    const defs = () => Object.assign({}, base.defines, { FISH_COUNT: 0 });
    const mat = new THREE.ShaderMaterial({ vertexShader: TUBE_VERTEX(), fragmentShader: tubeFragment(), uniforms, defines: defs(), side: THREE.DoubleSide });
    V.shapes = { tube: buildShape(KEYS, false), pic: buildShape(KEYS_PIC, true) }; use('tube');
    V.mesh = new THREE.Mesh(buildGeometry(), mat);
    V.mesh.frustumCulled = false; V.mesh.renderOrder = 0.9;
    // D'abord la forme seule (sans couleur) : la carte graphique sait ensuite ce qui est caché et ne calcule chaque point qu'une fois.
    const only = new THREE.ShaderMaterial({ vertexShader: TUBE_VERTEX(), fragmentShader: 'void main() { gl_FragColor = vec4(0.0); }', uniforms, defines: defs(), side: THREE.DoubleSide, colorWrite: false });
    V.pre = new THREE.Mesh(V.mesh.geometry, only); V.pre.frustumCulled = false; V.pre.renderOrder = -1; V.mesh.add(V.pre);
    scene.add(V.mesh);
    // Une 2e version de l'eau du jeu, qui laisse un trou à la place de la vague. L'eau des courses, elle, n'est pas touchée.
    V.hole = new THREE.ShaderMaterial({ vertexShader: base.vertexShader, uniforms, defines: base.defines, side: base.side, transparent: base.transparent, depthWrite: base.depthWrite,
      fragmentShader: patch(patch(base.fragmentShader, 'vec3 toCam = cameraPosition - vWorld;', `
      { vec2 r = vParam - uTO; r /= uSz; float hx = dot(r, uTD), hq = dot(r, uTH); if (hx < ${X0.toFixed(2)} && hx > ${X1.toFixed(2)} && hq < ${Q0.toFixed(2)} && hq > ${Q1.toFixed(2)}) discard; }
      vec3 toCam = cameraPosition - vWorld;`), 'uniform samplerCube uEnv;', 'uniform samplerCube uEnv; uniform vec2 uTO, uTD, uTH; uniform float uSz;') });
    V.hole.defines = base.defines;   // la même liste : un changement de qualité vaut pour les deux
  }
  // Après un changement de qualité pendant la partie : la vague prend les mêmes réglages que l'eau.
  function sync() {
    if (!V.mesh) return;
    for (const m of [V.mesh.material, V.pre.material]) { m.defines = Object.assign({}, V.base.defines, { FISH_COUNT: 0 }); m.needsUpdate = true; }
    V.hole.needsUpdate = V.base.needsUpdate = true; V.grid = ''; lighten();
  }
  // v2-63 : dans ce mode, la mer est presque plate et souvent cachée par la vague : maillage de « Beau » et reflet du décor plus petit.
  function lighten() {
    const Q = CONFIG.niveaux, a = V.on ? Math.min(quality.anneauxEau, Q.beau.anneauxEau) : quality.anneauxEau, b = V.on ? Math.min(quality.rayonsEau, Q.beau.rayonsEau) : quality.rayonsEau;
    if (V.grid === a + '/' + b) return;
    V.grid = a + '/' + b; water.geometry.dispose(); water.geometry = makeWaterGeometry(a, b);
  }
  function show(on) {
    if (on === V.on) return;
    if (on) make();
    V.on = on; V.mesh.visible = on; lighten();
    water.material = on ? V.hole : V.base;
    if (!on) V.base.needsUpdate = true;
  }
  return Object.assign(V, { D, H, use, shapeAt, slideAt, section, face, toWave, toWorld, make, sync, show, curve });
})();

// ---------- 2. Le décor : la côte ----------
// Une longue baie, en biais : la plage et ses cocotiers défilent à gauche, et la pointe avec ses collines ferme l'horizon devant.
// u : m le long du trajet, w : m vers la terre (à gauche du trajet). Même matière que l'île de Bora Bora.
const surfCoast = { group: null, P: null, L: null, x0: 0, z0: 0 };
function surfShore(u) {   // m entre le trajet et le bord de l'eau
  const K = CONFIG.surf.cote, s = THREE.MathUtils.smoothstep;
  return K.distance + 9 * Math.sin(u / 47) + 6 * Math.sin(u / 19 + 1) - (K.distance + K.pointe) * s(u, K.longueur * 0.62, K.longueur);
}
function surfCoastMake() {
  if (surfCoast.group) return;
  const K = CONFIG.surf.cote, C = CONFIG.surf.vague, Sx = surfSea, rnd = mulberry32(91), n2 = makeNoise2(23), sm = THREE.MathUtils.smoothstep;
  let px = Sx.D.x * C.avance + Sx.H.x * C.defile, pz = Sx.D.z * C.avance + Sx.H.z * C.defile; const pl = Math.hypot(px, pz); px /= pl; pz /= pl;
  const lx = pz, lz = -px, [x0, z0] = CONFIG.surf.depart;                 // la gauche du trajet
  const at = (u, w) => [x0 + px * u + lx * w, z0 + pz * u + lz * w];
  // Relief : plage, bande de cocotiers, puis collines couvertes de forêt, plus hautes vers la pointe.
  const height = (u, d) => {   // d : m depuis le bord de l'eau
    if (d < 0) return Math.max(-3, d * 0.12);
    const hill = sm(d, 26, 150) * (K.collines * (0.45 + 0.55 * n2(u / 95 + 7, d / 80)) * (0.6 + 0.7 * sm(u, 150, K.longueur)) + 9 * n2(u / 21, d / 19));
    return 1.9 * sm(d, 0, 14) + 0.7 * n2(u / 9, d / 7) * sm(d, 10, 20) + hill;
  };
  const U0 = -170, NU = 150, NW = 34, pos = [], ao = [], idx = [];
  for (let i = 0; i <= NU; i++) {
    const u = U0 + (K.longueur + 260 - U0) * i / NU, w0 = surfShore(u);
    for (let j = 0; j <= NW; j++) {
      const d = -14 + 330 * Math.pow(j / NW, 1.9), h = height(u, d), [x, z] = at(u, w0 + d);
      pos.push(x, h, z);
      const avg = (height(u + 9, d) + height(u - 9, d) + height(u, d + 9) + height(u, Math.max(0, d - 9))) / 4;
      ao.push(1 - THREE.MathUtils.clamp((avg - h) / 9, 0, 0.55));
    }
  }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NW; j++) { const a = i * (NW + 1) + j, b = a + 1, c = a + NW + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aAO', new THREE.Float32BufferAttribute(ao, 1));
  g.setIndex(idx); g.computeVertexNormals();
  if (g.attributes.normal.getY(20) < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]]; g.setIndex(idx); g.computeVertexNormals(); }
  const G = surfCoast.group = new THREE.Group();
  // Même matière que l'île, mais plus claire : on passe tout près, on doit voir les arbres.
  const isle = decor.lagonOnly[0].material, land = isle.clone();
  land.envMapIntensity = 1; land.customProgramCacheKey = () => 'coteSurf';
  land.onBeforeCompile = (s, r) => { isle.onBeforeCompile(s, r); s.fragmentShader = s.fragmentShader.replace('diffuseColor.rgb = col * mix(0.42, 1.0, vAO);', `
          float crowns = mix(0.5, dNoise(p * 0.19 + 21.0) * 0.6 + dNoise(p * 0.62 + 4.0) * 0.4, aa2);   // les cimes, vues de près
          diffuseColor.rgb = col * mix(vec3(1.0), mix(vec3(1.3, 1.5, 1.1), vec3(3.6, 3.7, 2.1), smoothstep(0.32, 0.7, crowns)), smoothstep(2.0, 4.5, y)) * mix(0.5, 1.0, vAO);`); };
  G.add(new THREE.Mesh(g, land));
  // Cocotiers : en rangs irréguliers derrière la plage. Plus nombreux là où on passe, plus rares au loin.
  const spots = [];
  for (let k = 0; k < K.cocotiers; k++) {
    const u = -90 + (K.longueur + 190) * (k + rnd()) / K.cocotiers, d = 9 + 26 * rnd() * rnd() + 3 * rnd(), [x, z] = at(u, surfShore(u) + d);
    spots.push({ x, z, y: height(u, d) - 0.2, rot: Math.atan2(lz, -lx) + (rnd() - 0.5) * 1.6, scale: 0.55 + rnd() * 0.42 });
  }
  for (const m of makePalms(spots)) { m.frustumCulled = false; G.add(m); }
  // Quelques paillotes au bord de l'eau.
  const { body, roof } = makeBungalowGeometries(), old = decor.group.children, H = CONFIG.decor.hotel;
  const bm = new THREE.InstancedMesh(body, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }), K.paillotes.length);
  const rm = new THREE.InstancedMesh(roof, new THREE.MeshStandardMaterial({ map: makeThatchTexture(), vertexColors: true, roughness: 1, side: THREE.DoubleSide }), K.paillotes.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
  K.paillotes.forEach((u, i) => { const [x, z] = at(u, surfShore(u) + 1 + 4 * ((i * 0.618) % 1)); q.setFromAxisAngle(up, Math.atan2(lz, -lx) + 0.3 * Math.sin(i * 5)); m4.compose(new THREE.Vector3(x, 0.1, z), q, one); bm.setMatrixAt(i, m4); rm.setMatrixAt(i, m4); });
  bm.frustumCulled = rm.frustumCulled = false; G.add(bm, rm);
  scene.add(G);
}

// ---------- Les dauphins ----------
// Un grand dauphin (≈ 2,4 m) dessiné par le code : corps en fuseau, bec, aileron, nageoires, queue à plat. Il ondule en nageant.
function makeDolphinGeo() {
  const N = 30, M = 14, pos = [], col = [], idx = [], lerp = THREE.MathUtils.lerp, sm = THREE.MathUtils.smoothstep;
  // x (de la queue au bec, m), demi-hauteur, demi-largeur, axe
  const K = [[-1.12, 0.035, 0.022, 0.02], [-0.95, 0.075, 0.035, 0.02], [-0.7, 0.13, 0.075, 0.015], [-0.4, 0.2, 0.155, 0], [-0.05, 0.255, 0.22, 0], [0.3, 0.25, 0.225, 0], [0.6, 0.205, 0.19, -0.005], [0.8, 0.165, 0.145, -0.015],
    [0.92, 0.125, 0.105, -0.035], [0.98, 0.07, 0.06, -0.07], [1.08, 0.045, 0.045, -0.08], [1.18, 0.034, 0.036, -0.082], [1.23, 0.006, 0.006, -0.082]];
  const ts = K.map(k => k[0]), at = (x, c) => surfSea.curve(ts, K.map(k => k[c]), x);
  const dark = [0.055, 0.075, 0.10], mid = [0.17, 0.215, 0.26], pale = [0.62, 0.66, 0.68];
  const tint = (up, x) => { const a = sm(up, -0.55, -0.15), b = sm(up + 0.12 * Math.sin(x * 5), 0.15, 0.5); return [0, 1, 2].map(i => lerp(lerp(pale[i], mid[i], a), dark[i], b)); };
  for (let i = 0; i <= N; i++) {
    const x = lerp(-1.12, 1.23, i / N), h = at(x, 1), w = at(x, 2), y0 = at(x, 3);
    for (let j = 0; j <= M; j++) { const a = j / M * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); pos.push(x, y0 + h * s, w * c); col.push(...tint(s, x)); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + 1, c = a + M + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  // Une nageoire : contour [x, écart] posé à plat puis incliné. place(p, e) → point ; e : épaisseur (+ ou −).
  const fin = (pts, place, c) => {
    const b = pos.length / 3, n = pts.length;
    let cx = 0, cy = 0; for (const p of pts) { cx += p[0] / n; cy += p[1] / n; }
    for (const e of [1, -1]) { pos.push(...place([cx, cy], e)); col.push(...c); for (const p of pts) { pos.push(...place(p, 0)); col.push(...c); } }
    for (let k = 0; k < n; k++) { const k2 = (k + 1) % n; idx.push(b, b + 1 + k, b + 1 + k2, b + n + 1, b + n + 2 + k2, b + n + 2 + k); }
  };
  fin([[0.14, 0], [0.02, 0.13], [-0.12, 0.235], [-0.24, 0.27], [-0.2, 0.17], [-0.2, 0.08], [-0.26, 0]], (p, e) => [p[0], 0.225 + p[1], e * 0.022], dark);
  for (const s of [1, -1]) {
    fin([[0.5, 0], [0.4, 0.13], [0.24, 0.27], [0.12, 0.33], [0.17, 0.2], [0.24, 0.07], [0.27, 0]], (p, e) => [p[0], -0.1 - p[1] * 0.62 + e * 0.014, s * (0.16 + p[1] * 0.75)], dark);
    fin([[-1.0, 0], [-1.12, 0.12], [-1.3, 0.27], [-1.42, 0.32], [-1.33, 0.18], [-1.24, 0.05], [-1.22, 0]], (p, e) => [p[0], 0.02 + e * 0.014, s * p[1]], dark);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
const surfPod = { list: [], next: 0 };
function surfDolphinsMake() {
  if (surfPod.list.length) return;
  const geo = makeDolphinGeo();
  for (let i = 0; i < CONFIG.surf.dauphins.nombre; i++) {
    const bend = { value: 0 }, mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.22, metalness: 0, envMapIntensity: 1.1, side: THREE.DoubleSide });
    mat.onBeforeCompile = (sh) => { sh.uniforms.uBend = bend; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uBend;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y -= uBend * position.x * position.x * (position.x < 0.0 ? 1.25 : 0.8);'); };
    const m = new THREE.Mesh(geo, mat); m.visible = false; m.frustumCulled = false; scene.add(m);
    surfPod.list.push({ mesh: m, bend, on: false, t: 0 });
  }
}
// Un dauphin qui nage (v2-57, plus de sauts). X, q : sa place dans la vague ; vX, vq : m/s par rapport à elle ; dur : s avant de replonger.
function surfSwim(X, q, vX, vq, dur, wait) {
  const o = surfPod.list.find(v => !v.on); if (!o) return;
  Object.assign(o, { on: true, t: -wait, X, q, vX, vq, dur, ph: fxRand() * 6.28, up: 0, size: 0.85 + 0.25 * fxRand() });
}
const _dfA = new THREE.Vector3(), _dfF = new THREE.Vector3(), _dfN = new THREE.Vector3(), _dfS = new THREE.Vector3(), _dfM = new THREE.Matrix4();
function surfDolphins(dt) {
  const K = CONFIG.surf.dauphins, S = race.surf, W = surfSea, Z = W.Z, sm = THREE.MathUtils.smoothstep, riding = rider.state === 'vol' && S.step === 'surf';
  for (const o of surfPod.list) {
    if (!o.on) { o.mesh.visible = false; continue; }
    o.t += dt;
    if (o.t < 0) { o.mesh.visible = false; continue; }
    if (o.t >= o.dur || o.q < S.q - 9) { o.on = false; o.mesh.visible = false; continue; }
    o.X += o.vX * dt / Z; o.q += o.vq * dt / Z;                  // la vague l'emporte avec elle
    // Il suit la surface, penchée avec la vague : n = vers l'air, F = là où il va.
    W.toWorld(o.X, o.q, 0, _dfA);
    const y = waterHeight(_dfA.x, _dfA.z, simTime), e = 0.35, hx = waterHeight(_dfA.x + e, _dfA.z, simTime) - waterHeight(_dfA.x - e, _dfA.z, simTime), hz = waterHeight(_dfA.x, _dfA.z + e, simTime) - waterHeight(_dfA.x, _dfA.z - e, simTime);
    _dfN.set(-hx / (2 * e), 1, -hz / (2 * e)).normalize();
    _dfF.set(S.vx + W.D.x * o.vX + W.H.x * o.vq, 0, S.vz + W.D.z * o.vX + W.H.z * o.vq);
    _dfF.addScaledVector(_dfN, -_dfF.dot(_dfN)).normalize();
    // Il ondule : le dos sort un peu, l'aileron fend l'eau, puis il redescend. Au début il remonte du fond, à la fin il y retourne.
    const w = o.t * 2.6 + o.ph, deep = 1 - sm(o.t, 0, 1.3) * (1 - sm(o.t, o.dur - 1.3, o.dur)), wave = Math.sin(w), tilt = 0.13 * Math.cos(w) + (o.t < 1.3 ? 0.35 : -0.35) * deep;
    _dfA.y = y; _dfA.addScaledVector(_dfN, (-K.profond + K.dos * wave) * o.size - 1.3 * deep);
    const fx = _dfF.x, fz = _dfF.z, c = Math.cos(tilt), s = Math.sin(tilt), al0 = Math.hypot(fx, fz) || 1;
    _dfS.copy(_dfF); _dfF.multiplyScalar(c).addScaledVector(_dfN, s); _dfN.multiplyScalar(c).addScaledVector(_dfS, -s); _dfS.crossVectors(_dfF, _dfN);
    o.mesh.quaternion.setFromRotationMatrix(_dfM.makeBasis(_dfF, _dfN, _dfS));
    o.mesh.visible = deep < 0.98; o.mesh.position.copy(_dfA); o.mesh.scale.setScalar(o.size);
    o.bend.value = 0.05 + 0.07 * Math.sin(o.t * 8 + o.ph);       // la queue bat de haut en bas
    if (wave > 0.6 && o.up < 1 && deep < 0.3) { o.up = 1; _dfS.set(_dfA.x + fx / al0 * 0.5, y, _dfA.z + fz / al0 * 0.5); fxSplash(_dfS, 5, 0.3); } else if (wave < 0) o.up = 0;
    if (riding && S.safe <= 0 && deep < 0.5) {
      const ry = rider.waterY + rider.height + rider.jumpY, dx = rider.x - _dfA.x, dz = rider.z - _dfA.z, dy = Math.max(0, _dfA.y - (ry + 1.45), ry - 0.45 - _dfA.y);
      const ax = fx / al0, az = fz / al0, al = THREE.MathUtils.clamp(dx * ax + dz * az, -0.9, 0.9);
      if (Math.hypot(dx - al * ax, dz - al * az, dy) < K.choc * (levelKey === 'decouverte' ? 0.6 : 1)) surfFall('Tu as touché un dauphin : passe à côté ou saute par-dessus');
    }
  }
  if (S.time < surfPod.next || S.wave.grow < 0.5 || S.step === 'chute' || S.wave.forme.geante) return;
  const pick = (a, b) => a + fxRand() * (b - a), X = S.X, q = S.q, n = 2 + Math.floor(fxRand() * 2);
  if (riding && S.debout > K.apres && fxRand() < K.partTube) {   // dans la vague, devant le coureur : elle les porte, il les rattrape doucement
    const front = fxRand() < K.enFace, X0 = X + (front ? pick(-0.2, 0.3) : pick(1.3, 2)) / Z, q0 = q + pick(8, 11) / Z;   // le plus souvent à côté de lui, parfois droit devant
    for (let i = 0; i < n; i++) surfSwim(X0 + (i % 2 ? 0.9 : 0) / Z, q0 + i * 1.9 / Z, front ? pick(-0.1, 0.1) : pick(0, 0.12), pick(-2.0, -1.5), pick(...K.nage), i * 0.35);
    if (!S.hints.dauphin) { S.hints.dauphin = true; toast('Des dauphins ! Passe à côté', 3); }
  } else {                                                       // pour faire joli : entre toi et la côte, ils nagent dans le même sens
    const X0 = X + pick(6, 10) / Z, q0 = q + (riding ? pick(9, 15) : pick(-2, 4)) / Z;
    for (let i = 0; i < n; i++) surfSwim(X0 + (i % 2) * 1.3 / Z, q0 + i * 1.7 / Z, riding ? 0 : 0.4, riding ? pick(-1.1, -0.6) : 1.2, pick(...K.nage), i * 0.4);
  }
  surfPod.next = S.time + pick(K.pause[0], K.pause[1]);
}

// ---------- 3. La partie ----------
// step : 'rame' (allongé), 'pris' (la vague porte, il faut se lever), 'leve' (il se lève), 'surf', 'chute', 'fin'.
function surfState() {
  return { points: 0, time: 0, over: false, step: 'rame', n: 0, waves: [], hints: {},
    score: { recent: [], lastId: null, lastTime: -99, chain: 0 }, list: [], best: null, bestChain: 1, jump: null, arrow: null,   // v2-57 : les figures
    msgUntil: 0, safe: 0, v: 0, X: 0, q: 0, th: Math.PI / 2, s: 0, base: 0, elan: 0, climb: 0, slow: 0, go: 0, lowTime: 0, low: false, sec: 60, wallTime: 0,
    strokes: { 1: 0, '-1': 0.5 }, row: 0, rowTo: 0, vSeen: 0, wakeAt: 0, arm: 0, armTime: -9, stepTime: 0, tube: 0, inTube: 0, debout: 0, pumpTime: -9, vx: 0, vz: 0, inside: 0, wave: { t: 0, grow: 0 }, keys: '' };
}
// Début de la partie, appelé par startRace : on arrive au large, allongé sur la planche.
function surfStart() {
  const S = race.surf;
  surfCoastMake(); surfDolphinsMake();
  surfSea.show(true);
  surfScenery(true);
  race.goTime = simTime;
  document.body.classList.add('surf');
  surfPod.next = 6;
  opponents.forEach((o, i) => { o.active = o.vis.board.visible = surfCrewOn() && CONFIG.surf.surfeurs.qui.includes(i); o.sf = { points: 0, score: newFigureScore(), step: 'perdu' }; });   // v2-63
  race.rankNext = 0;
  surfNewWave(true);
  showMessage(S.wave.forme.nom, 'Rame : ← puis →'); S.msgUntil = 2.5;
}
// v2-63 : les rouleaux blancs du récif aussi : la vague passait dessus, et ils faisaient un voile blanc dans le tube.
// Le décor du lagon trop loin d'ici (hôtel, public, bateaux) n'est pas dessiné : la carte graphique garde ses forces pour la vague.
let surfHidden = null;
function surfScenery(on) {
  if (on && !surfHidden) {
    const G = decor.group.children, keep = new Set([sky, sunLight, sunLight.target, skyFill, water, board, surfSea.mesh, particles.mesh, decor.group, surfCoast.group, ...surfPod.list.map(o => o.mesh), ...fxFoams, ...opponents.map(o => o.vis.board)]);
    surfHidden = [...scene.children.filter(o => !keep.has(o) && !o.isLight), G[G.length - 1], G[G.length - 2], G[G.length - 3]].filter(o => o.visible);
    for (const o of surfHidden) o.visible = false;
  } else if (!on && surfHidden) { for (const o of surfHidden) o.visible = true; surfHidden = null; }
  if (surfCoast.group) surfCoast.group.visible = on;
}
function surfLeave() {
  if (!surfSea.on) return;
  surfSea.show(false); surfScenery(false);
  for (const o of surfPod.list) { o.on = false; o.mesh.visible = false; }
  document.body.classList.remove('surf');
  hideKeyPanel(); surfSound(0, 0);
  if (rider) rider.strokes = null;
  for (const o of opponents) { o.active = false; o.vis.board.visible = false; o.strokes = null; o.tuck = 0; o.trick = null; o.sf = null; }   // v2-63
  if (autoRes.scale < CONFIG.resolutionAuto.finesseMin) { autoRes.scale = CONFIG.resolutionAuto.finesseMin; autoRes.apply(); }   // v2-63 : hors du surf, l'image redevient aussi fine qu'avant
}
// Une nouvelle vague, jamais la même : elle naît derrière le coureur, qui l'attend allongé.
function surfNewWave(place) {
  const S = race.surf, C = CONFIG.surf.vague, W = surfSea, r = (a, b) => a + fxRand() * (b - a);
  if (place) {
    Object.assign(rider, { x: CONFIG.surf.depart[0], z: CONFIG.surf.depart[1], heading: Math.atan2(W.D.z, W.D.x), state: 'arrive', speed: 0, height: 0, heightVel: 0, jumpY: 0, jumpVel: 0, trick: null,
      turn: 0, boardPitch: 0, boardHeave: 0, boardRoll: 0, swellPitch: 0, swellRoll: 0, pumpAnim: 9, energy: 1, stateTime: 0, protect: 0, waterY: 0 });
    S.v = 0; camInit = false;
  }
  S.n++; S.step = 'rame'; S.stepTime = 0; S.lead = S.vSeen = 0; S.row = S.rowTo = 0; S.arm = 0; S.tube = S.inTube = S.debout = 0; S.th = Math.PI / 2; S.dropY = S.dropLow = null; S.dropMax = S.lowTime = S.foamTime = 0;
  rider.state = 'arrive'; rider.strokes = S.strokes;
  // v2-66 : une sorte de vague différente à chaque fois. La première est facile ; la géante vient une fois par partie, en 2e ou en 3e.
  const T = CONFIG.surf.tailles;
  if (!S.deck || !S.deck.length) {
    const mix = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(fxRand() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }, all = T.map((_, i) => i).filter(i => !T[i].geante);
    const first = mix(all.filter(i => T[i].facile))[0];
    S.deck = S.n === 1 ? [first, ...mix(all.filter(i => i !== first))] : mix(all.filter(i => i !== S.size));
    if (S.n === 1) S.deck.splice(1 + Math.floor(fxRand() * 2), 0, ...T.map((_, i) => i).filter(i => T[i].geante));
  }
  S.size = S.deck.shift(); if (S.force !== undefined) S.size = S.force;
  const F = T[S.size], M = F.forme, Z = W.Z = W.U.uSz.value = F.taille * r(0.92, 1.08), fast = Math.sqrt(Z), k = C.naissance / 26 * Math.sqrt(fast) * (F.naissance || 1);
  W.use(F.coupe); W.U.uForm.value.set(M.large + r(-0.06, 0.06), M.haut + r(-0.05, 0.05), M.levre + r(-0.05, 0.05), M.epaule * r(0.9, 1.1)); W.U.uTint.value.set(...(F.teinte || [1, 1, 1]), F.geante ? 1 : 0);
  if (place && F.large) { rider.x += -W.D.x * F.large; rider.z += -W.D.z * F.large; }   // la géante casse plus loin de la plage
  const q0 = 5, d0 = (C.avance * fast - 1.6) * 11 * k * (F.arrive || 1) / Z;       // la crête arrive sur lui quand la vague est assez raide pour le pousser
  W.O.set(rider.x - (W.D.x * d0 + W.H.x * q0) * Z, rider.z - (W.D.z * d0 + W.H.z * q0) * Z);
  const V = C.varie; { const v = F.varie ?? 1; W.U.uVar.value.set(V.largeur * v * r(0.8, 1.2), V.hauteur * v * r(0.8, 1.2), V.levre * v * r(0.8, 1.2), V.irregulier * v * r(0.8, 1.2)); }
  W.U.uPh.value.set(r(0, 6.28), r(0, 6.28), r(0, 6.28), r(0, 6.28));
  S.wave = { t: 0, k, fast, av: C.avance * fast, grow: 0, forme: F, along: 0, vq: 0, tube: F.coupe === 'tube', def: C.defile * (F.defile || 1), rythme: C.rythme * (F.rythme || 1), end: 26 * k + F.duree, wob: r(0, 6.28) };
  S.waves.push({ tube: 0, points: 0, figures: 0, nom: F.nom });
  surfWaveStep(0);
  surfCrewPlace();                                               // v2-63
}
// La vague avance. Toute sa vie, dans le temps : elle gonfle, se redresse, s'enroule petit à petit, tient, puis s'éteint.
function surfWaveStep(dt) {
  const S = race.surf, w = S.wave, C = CONFIG.surf.vague, W = surfSea, U = W.U, sm = THREE.MathUtils.smoothstep;
  w.t += dt;
  const t = w.t, k = w.k;                                                                           // naissance : s jusqu'au tube entier
  w.grow = sm(t, 0, 9 * k) * (1 - (w.t > w.end + 3 ? sm(t, w.end + 3, w.end + 8) : 0));
  if (w.lost !== undefined) { w.lost += dt; w.grow *= 1 - sm(w.lost, 0, 2.2); }
  W.qs = U.uQs.value = W.curve([0, 5, 9, 12, 15, 18, 21, 24, 26, 28].map(v => v * k), [60, 40, 26, 18, 13, 9.5, 6.2, 2.5, -6, -90], t);
  W.shift = U.uShift.value = 11 * sm(t, w.end, w.end + 5);
  U.uGrow.value = w.grow; U.uBreak.value = 1 - sm(W.qs, -1, 13);
  // Le déferlement part quand la vague est raide, puis il accélère et ralentit : le tube se rapproche, puis te laisse de l'avance.
  if (w.go0 === undefined && (S.step === 'leve' || t > 14 * k)) w.go0 = t;   // il part quand le coureur se lève (ou sans lui)
  const go = w.go0 === undefined ? 0 : sm(t, w.go0, w.go0 + 4.5 * w.fast);
  w.vq = go * w.fast * (w.def + w.rythme * Math.sin((t - 20) * 0.62 + w.wob) * sm(t, 24 * k, 30 * k) - 0.9 * sm(t, w.end - 3, w.end));
  w.along += w.vq * dt / W.Z; W.al = U.uAl.value = w.along;
  S.vx = W.D.x * w.av + W.H.x * w.vq; S.vz = W.D.z * w.av + W.H.z * w.vq;
  W.O.x += S.vx * dt; W.O.y += S.vz * dt;
}

function surfKey(code) {
  const S = race.surf;
  if (S.over) return;
  if (S.step === 'rame' && (code === 'ArrowLeft' || code === 'ArrowRight')) surfPaddle(code === 'ArrowLeft' ? 1 : -1);
  else if (code === 'Enter' && (S.step === 'rame' || S.step === 'pris')) surfStand();
  else if (S.step !== 'surf') return;
  else if (code === 'Space') { if (rider.jumpY === 0) surfPump(); }
  else if (code === 'ControlLeft') jump();
  else if (code.startsWith('Arrow')) { if (rider.jumpY > 0) freeTrick(code); else S.arrow = { code, t: simTime }; }   // v2-57 : figure en l'air
}
// v2-57 : sauter depuis la vague. Plus haut sur la vague (→ avant de sauter) = plus haut dans l'air. La vague continue de le porter.
function surfJump() {
  const S = race.surf, J = CONFIG.surf.saut, lerp = THREE.MathUtils.lerp;
  if (S.wave.tube && S.sec < J.tube || S.X < surfLipX(S.sec) - 0.7) { toast('La lèvre est au-dessus de toi : ← ou pompe, puis saute', 2.5); return; }
  const high = THREE.MathUtils.clamp((J.creux - S.X) / (J.creux - J.crete), 0, 1), h = lerp(J.bas, J.haut, high) + J.taille * (S.wave.fast - 1);
  surfCashTube();                                                // le tube d'avant est gagné
  S.jump = { high }; S.hold = THREE.MathUtils.clamp(S.X, J.retombe, 2.3); S.hints.saut = true;
  rider.trick = null; rider.jumpVel = Math.sqrt(2 * GRAVITY * h); rider.jumpY = 0.001;
  rider.jumpCooldown = J.delai + 2 * rider.jumpVel / GRAVITY;
  if (S.arrow && simTime - S.arrow.t < CONFIG.freestyle.avance) freeTrick(S.arrow.code);   // flèche tapée un tout petit peu trop tôt
  S.arrow = null;
}
// Jusqu'où avance la lèvre (en « tailles de vague »), avec la place du coureur : en l'air, il passe devant elle, jamais à travers.
function surfLipX(sec) { if (!race.surf.wave.tube) return -9; return surfSea.curve([-13, -9, -5.5, -3.2], [-3, -0.15, 1.15, 2.35], THREE.MathUtils.clamp(-sec, -13, -3.2)) + 1.05 / surfSea.Z; }
// Retour sur l'eau : la figure compte si elle est finie, sinon c'est la chute.
function surfLand() {
  const S = race.surf, D = trickDone(rider.trick), def = D.def, high = S.jump ? S.jump.high : 0;
  rider.trick = null; S.jump = null;
  if (D.rate) { surfFall(D.why); return false; }               // v2-65 : trop de travers
  particles.splash(boardWorldPos(0), 30, 0.6); splashSound(0.8); foamAt2(rider.x, rider.z, CONFIG.eclaboussures.ecumeSaut);
  if (S.over) return true;
  const R = figurePoints(S.score, def, high, simTime, D.k), pts = Math.round(R.points * S.wave.forme.points / 10) * 10;
  S.list.push({ id: def.id, points: pts }); S.waves[S.waves.length - 1].figures++;
  S.bestChain = Math.max(S.bestChain, R.chain);
  if (!S.best || pts > S.best.points) S.best = { nom: def.nom, points: pts };
  surfWin(pts, def.nom, [D.k < 1 ? `un peu de travers : × ${fmt(D.k, 1)}` : '', R.chain > 1 ? `enchaînement × ${fmt(R.chain, 1)}` : '', R.rep < 1 ? `déjà fait : × ${fmt(R.rep, 2)}` : '', high > 0.6 ? 'du haut de la vague' : ''].filter(Boolean).join(' · '));
  return true;
}
// Un coup de bras. À tour de rôle, gauche puis droite : la planche avance. Deux fois le même bras : presque rien.
function surfPaddle(arm) {
  const S = race.surf, R = CONFIG.surf.rame, other = arm !== S.arm;
  S.v = Math.max(S.v, Math.min(R.vitesseMax, S.v + (other ? R.poussee : R.poussee * 0.2) * (S.time - S.armTime < 0.13 ? 0.3 : 1)));   // au-delà, seule la vague pousse
  // v2-57 : les deux bras sont toujours à l'opposé l'un de l'autre. S.rowTo avance d'un demi-tour à chaque coup : ce bras tire, l'autre revient.
  if (other) { let to = Math.floor(S.rowTo * 2 + 1e-6) / 2 + 0.5; if ((Math.round(to * 2) % 2 === 1) !== (arm === 1)) to += 0.5; S.rowTo = to; }
  S.arm = arm; S.armTime = S.time; S.stroked = (S.stroked || 0) + 1;
  sons.rame();
  const f = boardWorldPos(0.75), side = arm > 0 ? -1 : 1, h = rider.heading;
  f.x += -Math.sin(h) * 0.32 * side; f.z += Math.cos(h) * 0.32 * side;
  f.y = waterHeight(f.x, f.z, simTime) + 0.05; fxSplash(f, 9, 0.4); foamAt2(f.x, f.z, 0.75);   // v2-57 : la tache d'écume reste sur place, la planche la dépasse
}
// v2-57 : on voit qu'il avance : un V d'écume part du nez, des ronds restent derrière la planche.
function surfPaddleWake(dt) {
  const S = race.surf, v = S.v; S.wakeAt -= dt * Math.max(0, v);
  if (v < 0.5 || S.wakeAt > 0) return;
  S.wakeAt = 0.22;                                               // tous les 22 cm parcourus
  const h = rider.heading, fx = Math.cos(h), fz = Math.sin(h), k = Math.min(1, v / 2);
  const put = (a, s, up) => { const x = rider.x + fx * a - fz * s, z = rider.z + fz * a + fx * s; return _dfA.set(x, waterHeight(x, z, simTime) + 0.09 + up, z); };
  for (const s of [1, -1]) {
    let p = put(0.55, 0.22 * s, 0.03); particles.emit(p.x, p.y, p.z, -fz * s * 0.6 * k, 0.45 * k, fx * s * 0.6 * k, 0.55, 0.09, 0);
    p = put(-0.7, 0.24 * s, 0.02); particles.emit(p.x, p.y, p.z, -fz * s * 0.16, 0, fx * s * 0.16, 2.4, 0.26 + 0.1 * k, 1);
  }
  const b = put(-1.0, 0, 0.02); particles.emit(b.x, b.y, b.z, 0, 0, 0, 3, 0.34 + 0.12 * k, 1);
}
// Le V du sillage derrière le nez de la planche (le même dessin que derrière le mât en course).
function surfPaddleV() {
  const S = race.surf, m = fxVs[0]; if (!m) return;
  const k = S.step === 'rame' || S.step === 'pris' ? THREE.MathUtils.clamp((S.v - 0.4) / 1.6, 0, 1) : 0;
  if (!k) { m.scale.set(1, 1, 1); return; }
  const h = rider.heading, fx = Math.cos(h), fz = Math.sin(h), x = rider.x + fx * 0.75, z = rider.z + fz * 0.75, y = waterHeight(x, z, simTime), b = waterHeight(x - fx * 2, z - fz * 2, simTime);
  m.visible = true; m.position.set(x, y + 0.09, z); m.rotation.set(0, -h, Math.atan2(y - b, 2), 'YXZ'); m.scale.set(0.75, 1, 0.9);
  m.material.opacity = 0.85 * k;
}
function surfStand() {
  const S = race.surf, W = surfSea;
  if (S.step === 'rame') {
    const near = S.X < 5 && S.X > -1 && S.wave.grow > 0.5;
    if (near) surfFall('Trop tôt : attends que la vague te pousse, puis Entrée');
    else toast('Attends la vague : rame d\'abord', 2);
    return;
  }
  S.step = 'leve'; S.stepTime = 0; S.standAt = S.time - S.caught;
  splashSound(0.5); hideMessage();
}
function surfPump() {
  const S = race.surf, P = CONFIG.surf.pompe, gap = S.time - S.pumpTime;
  if (gap < 0.16) return;
  if (rider.tuck > 0.5) { toast('À genoux, tu ne pompes pas : lâche ↓', 1.8); return; }
  const legs = legStrength(), k = gap < 0.26 ? 0.35 : 1;
  S.pumpTime = S.time;
  S.boost = Math.min(P.max, (S.boost || 0) + P.poussee * k * legs);
  rider.energy = Math.max(0, rider.energy - P.energie);
  rider.pumps++; rider.cyclePeriod = THREE.MathUtils.clamp(gap, 0.3, 0.55); rider.pumpAnim = 0; rider.pumpPower = 0.45 + 0.55 * legs;
  sons.pompe(rider.pumpPower);
}
function surfFall(why) {
  const S = race.surf; if (S.step === 'chute' || S.over) return;
  const lost = Math.round(S.tube);
  S.step = 'chute'; S.stepTime = 0; S.tube = 0; S.inTube = 0;
  S.score.chain = 0; S.score.lastTime = -99; S.jump = null;    // v2-57 : l'enchaînement s'arrête
  Object.assign(rider, { state: 'chute', stateTime: 0, jumpY: 0, jumpVel: 0, trick: null, strokes: null, turn: 0 });
  rider.falls++;
  fxSplash(boardWorldPos(0.2), 90); foamAt2(rider.x, rider.z, CONFIG.eclaboussures.ecumeChute); sons.plouf();
  showMessage('Plouf !', why + (lost >= 10 ? `<br>${lost} points de tube perdus` : '')); S.msgUntil = S.time + 2.6;
}
// Points gagnés, avec un message à gauche du coureur.
function surfWin(points, title, detail) {
  const S = race.surf; if (S.over) return;
  points = Math.round(points / 10) * 10; if (points <= 0) return;
  S.points += points; S.waves[S.waves.length - 1].points += points;
  showMessage(title, `+ ${fmt(points)}${detail ? ' · ' + detail : ''}`); hud.message.classList.add('figure'); S.msgUntil = S.time + 2;
}
function surfCashTube() {
  const S = race.surf, t = S.inTube;
  if (t > 0.4) { const w = S.waves[S.waves.length - 1]; w.tube = Math.max(w.tube, t); w.nom = S.wave.forme.nom; surfWin(S.tube, `Tube de ${fmt(t, 1)} s`, t > 5 ? 'Énorme !' : t > 2.5 ? 'Superbe !' : 'Sorti debout !'); }
  S.tube = S.inTube = 0;
}
// La vague est finie (elle s'éteint, ou on est sorti par-dessus) : on se rallonge pour la suivante.
function surfEndWave(title, text) {
  const S = race.surf; surfCashTube();
  S.step = 'fin'; S.stepTime = 0; S.endAt = S.time + 1.9;
  if (S.msgUntil < S.time || !hud.message.classList.contains('figure')) { showMessage(title, text || ''); S.msgUntil = S.time + 1.9; }
}

function surfUpdate(dt) {
  const G = CONFIG.surf, S = race.surf, W = surfSea, C = G.vague, sm = THREE.MathUtils.smoothstep, clamp = THREE.MathUtils.clamp, H = keyboard.held, lv = G.niveaux[levelKey];
  simTime += dt; S.time += dt; S.stepTime += dt; S.safe -= dt;
  rider.stateTime += dt; rider.pumpAnim += dt; rider.jumpCooldown = Math.max(0, rider.jumpCooldown - dt);
  surfWaveStep(dt);
  let [X, q] = W.toWave(rider.x, rider.z);
  const slopeAt = (x, k) => (W.face(x + 0.25, k) - W.face(x - 0.25, k)) / (0.5 * W.Z);
  S.row = Math.min(S.rowTo, S.row + dt * Math.max(0.5 / G.rame.geste, (S.rowTo - S.row) * 5));   // tape vite : il rame plus vite, sans sauter de geste
  S.strokes[1] = S.row % 1; S.strokes[-1] = (S.row + 0.5) % 1;

  if (S.step === 'rame' || S.step === 'pris' || S.step === 'leve') {
    // ----- Allongé : ses bras, le frein de l'eau, et la pente de la vague qui pousse la planche vers la plage -----
    const sl = -slopeAt(X, q), push = GRAVITY * sl / (1 + sl * sl) * G.rame.pente * (S.wave.forme.pousse || 1);
    if (S.step === 'rame') {
      // v2-64 : flèche gardée appuyée = il rame tout seul, un bras après l'autre, moins vite qu'en tapant
      if ((H.has('ArrowLeft') || H.has('ArrowRight')) && S.time - S.armTime > G.rame.garde) surfPaddle(S.arm === 1 ? -1 : 1);
      S.v += (push - G.rame.frein * S.v * (sl > 0.12 ? 0.35 : 1)) * dt; S.v = clamp(S.v, -0.8, Math.max(9, S.wave.av * 1.3));
      if (S.v > S.wave.av * lv.prise && sl > 0.12 && S.wave.grow > 0.6) {
        S.step = 'pris'; S.stepTime = 0; S.caught = S.time; sons.vague();
        showMessage('Elle te prend !', 'Entrée : debout !'); hud.message.classList.add('figure'); S.msgUntil = S.time + 9;
      } else if (X < -4.5 && S.wave.lost === undefined && S.wave.t > 4) { S.wave.lost = 0; toast(keysIn('Elle est passée sans toi : tape ← puis →, ou garde une flèche appuyée'), 4.5); }
      if (S.wave.lost > 2.4) { if (surfCrewOn()) surfAgain(); else surfNewWave(false); }   // v2-63 : les autres sont partis avec elle, on se retrouve tous au départ
    } else {
      S.v += (S.wave.av + (1.0 - X) * 0.9 * W.Z - S.v) * Math.min(1, dt * 3);
      if (S.step === 'pris' && S.stepTime > lv.seLever) { surfFall('Trop tard : lève-toi dès que la vague te porte (Entrée)'); }
    }
    let side = 0;
    if (S.step === 'leve') {                                    // il pousse sur ses mains, ses pieds passent dessous, il tourne vers la droite
      const u = clamp(S.stepTime / G.lever, 0, 1);
      S.s = Math.max(S.wave.av * 1.08, Math.hypot(S.wave.av, S.wave.vq));
      S.th = THREE.MathUtils.lerp(Math.PI / 2, Math.asin(S.wave.av / S.s), sm(u, 0.4, 1)); side = S.wave.vq * sm(u, 0.3, 1);
      if (u >= 1) {
        S.step = 'surf'; S.stepTime = 0; S.debout = 0; S.hold = X; S.turn = 0; S.boost = 0; S.wallTime = S.lowTime = 0; rider.tuck = 0; S.safe = 1.2; S.base = S.s; S.elan = S.climb = S.slow = 0; S.xs = null;
        Object.assign(rider, { state: 'vol', stateTime: 0, height: 0.02, strokes: null, pumpAnim: 9, swellPitch: 0, swellRoll: 0 });
        const good = S.standAt < lv.parfait; surfWin((good ? 200 : 100) * S.wave.forme.points, good ? 'Départ parfait !' : 'Debout !', good ? 'Levé au bon moment' : 'Plus vite levé = plus de points');
      }
    }
    if (S.step !== 'chute') {
      rider.x += (W.D.x * S.v + W.H.x * side) * dt; rider.z += (W.D.z * S.v + W.H.z * side) * dt;
      rider.speed = Math.max(0, S.v);                             // v2-64 : l'eau l'aspire un peu vers la vague ; on n'affiche pas « -1 km/h »
      if (S.step === 'rame') surfPaddleWake(dt);
    }
  } else if (S.step === 'surf') surfRide(dt, X, q, H, lv, slopeAt);
  else if (S.step === 'fin') {                                   // il se laisse glisser derrière la vague
    S.s = Math.max(1.5, S.s - 1.6 * dt); rider.speed = S.s; rider.height = Math.max(0.02, rider.height - 0.14 * dt);
    rider.x += Math.cos(rider.heading) * S.s * dt; rider.z += Math.sin(rider.heading) * S.s * dt; rider.turn *= 1 - Math.min(1, dt * 3);
    if (S.time > S.endAt && !S.over) surfAgain();
  } else if (S.step === 'chute') {
    rider.speed = Math.max(0, rider.speed - 5 * dt); rider.x += (S.vx * 0.35) * dt; rider.z += (S.vz * 0.35) * dt;
    if (S.stepTime > G.retour && !S.over) surfAgain();
  }
  [X, q] = W.toWave(rider.x, rider.z); S.X = X; S.q = q; S.sec = W.section(q).q;
  rider.waterY = waterHeight(rider.x, rider.z, simTime);
  if (S.step !== 'surf' && S.step !== 'fin' && S.step !== 'chute') {   // la pose allongée, puis le lever (même dessin que l'arrivée des courses)
    rider.stateTime = surfRise(S.step === 'leve' ? clamp(S.stepTime / G.lever, 0, 1) : 0);
    rider.heading = Math.atan2(W.D.z, W.D.x) + Math.PI / 2 - S.th;
  }
  animateRacer(rider, { board, parts: riderParts }, dt || 1e-4);
  if (rider.state === 'arrive') {                                 // la planche allongée suit toute la pente de la vague
    surfLie(rider, board, S.step === 'rame' && S.v > 0.3 ? S.row : null);
  } else if (rider.state === 'chute') surfLie(rider, board, null, 0.55);   // v2-63 : tombé, il reste sur la pente de l'eau au lieu de disparaître dessous
  surfCrew(dt);                                                  // v2-63
  surfDolphins(dt);
  surfSpray(dt);
  if (rider.state === 'vol') emitSprayAndWake(dt);
  surfRules();
  if (!race || race.surf !== S) return;                           // la partie vient de finir : on est au tableau des points
  surfCamera(dt);
  surfSound(sm(S.wave.grow, 0.2, 1) * (0.25 + 0.75 * W.U.uBreak.value), S.inside);
  updateGlideSound(false);
  splashFxUpdate(); surfPaddleV();
  particles.update(dt);
  water.position.set(camera.position.x, 0, camera.position.z);
  water.material.uniforms.uTime.value = simTime;
  syncWakeUniforms();
  if (decor) decor.time.value = simTime;
  sky.material.uniforms.time.value = simTime;
}
// De allongé (u = 0) à debout (u = 1) : la même suite de gestes que l'arrivée des courses, à l'envers.
function surfRise(u) {
  const A = CONFIG.course.arrivee, t1 = A.accroupi, t2 = t1 + A.genoux, t3 = t2 + A.mains, t4 = t3 + A.allonge;
  return A.glisse + Math.max(0, u <= 0 ? t4 + 0.6 : surfSea.curve([0, 0.38, 0.52, 0.62, 1], [t4, t3, t2, t1, 0], u));
}
// La planche allongée suit toute la pente de la vague et roule un peu à chaque coup de bras.
function surfLie(r, b, row, side = 0.6) {
  const sl = waterSlope(r.x, r.z, simTime), c = Math.cos(r.heading), s = Math.sin(r.heading);
  b.rotation.set(Math.atan(-sl.sx * s + sl.sz * c) * -side + (row !== null ? 0.07 * Math.sin(row * 2 * Math.PI) : 0), -r.heading, Math.atan(sl.sx * c + sl.sz * s) * 0.9 + 0.03, 'YXZ');
}

// ---------- v2-63 : trois autres surfeurs sur la même vague ----------
// Sam, 22.12.2026 : « Et ajoute trois autres surfeurs sur la même vague. Si les surfeurs se touchent, ils tombent tous les deux. »
// Ils rament, se lèvent, montent et descendent, sautent et passent dans le tube tout seuls. o.sf : { step, X, q (place dans la vague),
// vX, vq (m/s dans la vague), points… }. Hasard : fxRand seulement. Rien n'agit hors du mode Surf.
function surfCrewOn() { return CONFIG.surf.surfeurs.actif; }
// Au début de chaque vague : allongés devant le joueur, à quelques mètres les uns des autres.
function surfCrewPlace() {
  const G = CONFIG.surf.surfeurs, W = surfSea, r = (a, b) => a + fxRand() * (b - a);
  let k = 0;
  for (const o of opponents) {
    if (!o.active) continue;
    const f = o.sf, gap = G.ecart[k++], d = r(-0.7, 0.7);
    Object.assign(o, makeRacerState(), { x: rider.x + W.H.x * gap + W.D.x * d, z: rider.z + W.H.z * gap + W.D.z * d, heading: Math.atan2(W.D.z, W.D.x), state: 'arrive', stateTime: 99, height: 0, trick: null, tuck: 0,
      strokes: { 1: 0, '-1': 0.5 } });
    Object.assign(f, { step: 'rame', t: 0, v: 0, row: r(0, 1), pace: r(0.92, 1.08), gap, X: 0, q: 0, vX: 0, vq: 0, slope: 0, ph: r(0, 6.28), late: r(0.15, 0.7), rate: fxRand() < G.loupe, next: r(3, 6), tube: 0, tubeAt: r(9, 15), tubeEnd: 0, th: Math.PI / 2, safe: 0, jump: null, climb: 0 });
    o.vis.board.visible = true;
  }
}
function surfCrewFall(o, type) {
  const f = o.sf;
  Object.assign(o, { state: 'chute', stateTime: 0, jumpY: 0, jumpVel: 0, trick: null, strokes: null, turn: 0, tuck: 0, gagType: type || '' });
  f.step = 'chute'; f.t = 0; f.tube = 0; f.score.chain = 0; f.score.lastTime = -99;
  _dfA.set(o.x, o.waterY, o.z); fxSplash(_dfA, 70); foamAt2(o.x, o.z, CONFIG.eclaboussures.ecumeChute);
}
function surfCrew(dt) {
  const S = race.surf, G = CONFIG.surf, K = G.surfeurs, W = surfSea, w = S.wave, Z = W.Z, clamp = THREE.MathUtils.clamp, sm = THREE.MathUtils.smoothstep;
  if (!surfCrewOn()) return;
  const base = Math.atan2(W.D.z, W.D.x), crew = opponents.filter(o => o.active), win = (f, p) => { if (!S.over) f.points += Math.round(p / 10) * 10; };
  const mine = S.step === 'surf';
  for (const o of crew) {
    const f = o.sf, A = K.style[o.i]; if (f.step === 'perdu') continue;
    f.t += dt; f.safe -= dt; o.stateTime += dt; o.pumpAnim += dt;
    [f.X, f.q] = W.toWave(o.x, o.z);
    const slope = (W.face(f.X + 0.25, f.q) - W.face(f.X - 0.25, f.q)) / (0.5 * Z), sec = W.section(f.q).q;
    if (f.step === 'rame') {                                     // il rame au même rythme que toi, puis la vague le prend
      const near = clamp(1 - (f.X * Z - 15) / 6, 0, 1), push = GRAVITY * -slope / (1 + slope * slope) * G.rame.pente * (w.forme.pousse || 1);
      f.v += ((1.7 * near * f.pace - f.v) * 1.2 + (slope < -0.12 ? push : 0)) * dt; f.v = clamp(f.v, 0, Math.max(9, w.av * 1.3));
      f.row += dt * near * 0.5 / G.rame.geste * f.pace;
      if (w.lost === undefined && w.grow > 0.6 && slope < -0.12 && (f.X < 1.3 || S.step !== 'rame' && f.v > w.av * 0.8)) { f.step = 'pris'; f.t = 0; }
      else if (f.X < -5) { f.step = 'perdu'; o.vis.board.visible = false; continue; }
    } else if (f.step === 'pris' || f.step === 'leve') {
      f.v += (w.av + (1.0 - f.X) * 0.9 * Z - f.v) * Math.min(1, dt * 3);
      if (f.step === 'pris' && f.t > f.late) { f.step = 'leve'; f.t = 0; }
      else if (f.step === 'leve' && f.t > G.lever) {
        if (f.rate) { surfCrewFall(o, 'plat'); continue; }       // de temps en temps, il rate son départ
        Object.assign(o, { state: 'vol', stateTime: 0, height: 0.02, strokes: null, pumpAnim: 9 });
        Object.assign(f, { step: 'surf', t: 0, vX: 0, vq: 0, safe: 1.2, hold: f.X, y: null, hi: undefined, lo: 0 }); win(f, (f.late < 0.45 ? 200 : 100) * w.forme.points);
      }
    } else if (f.step === 'chute') {                             // la vague continue sans lui
      o.speed = Math.max(0, o.speed - 5 * dt); o.x += S.vx * 0.35 * dt; o.z += S.vz * 0.35 * dt;
      if (f.t > 3.2 || f.q < S.q - 14 / Z) { f.step = 'perdu'; o.vis.board.visible = false; continue; }
    } else if (f.step === 'fin') {
      f.s = Math.max(1.5, f.s - 1.6 * dt); o.speed = f.s; o.height = Math.max(0.02, o.height - 0.14 * dt); o.turn *= 1 - Math.min(1, dt * 3); o.tuck = Math.max(0, o.tuck - dt * 3);
      o.x += Math.cos(o.heading) * f.s * dt; o.z += Math.sin(o.heading) * f.s * dt;
    } else surfCrewRide(o, f, A, dt, sec, mine, win);
    if (['rame', 'pris', 'leve'].includes(f.step)) {
      const u = f.step === 'leve' ? clamp(f.t / G.lever, 0, 1) : 0, side = f.step === 'leve' ? w.vq * sm(u, 0.3, 1) : 0;
      o.x += (W.D.x * f.v + W.H.x * side) * dt; o.z += (W.D.z * f.v + W.H.z * side) * dt; o.speed = f.v;
      o.strokes[1] = f.row % 1; o.strokes[-1] = (f.row + 0.5) % 1;
      o.stateTime = surfRise(u); f.th = THREE.MathUtils.lerp(Math.PI / 2, Math.asin(clamp(w.av / Math.max(w.av * 1.08, Math.hypot(w.av, w.vq)), 0, 1)), sm(u, 0.4, 1));
      o.heading = base + Math.PI / 2 - f.th;
    }
    o.waterY = waterHeight(o.x, o.z, simTime);
    animateRacer(o, o.vis, dt || 1e-4);
    if (o.state === 'arrive') surfLie(o, o.vis.board, f.step === 'rame' && f.v > 0.3 ? f.row : null);
    else if (o.state === 'chute') surfLie(o, o.vis.board, null, 0.95);
    if (o.state === 'vol') emitSprayAndWake(dt, o);
    // La caméra ne passe jamais au travers de lui.
    o.vis.board.visible = Math.hypot(o.x - camera.position.x, o.z - camera.position.z) > 1.3;
  }
  surfCrewTouch(crew);
}
// Debout : il se place par rapport au tube (et à toi), monte et descend, saute, va dans le tube.
function surfCrewRide(o, f, A, dt, sec, mine, win) {
  const S = race.surf, G = CONFIG.surf, K = G.surfeurs, W = surfSea, w = S.wave, Z = W.Z, fast = w.fast, clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp, r = (a, b) => a + fxRand() * (b - a);
  const air = o.jumpY > 0, level = K.niveau[levelKey], room = w.forme.geante ? 2.4 : 1;   // v2-66 : tout va plus vite sur la géante, ils se laissent plus de place
  if (w.lost !== undefined || w.t > w.end + 4) { if (!air) { f.step = 'fin'; f.s = o.speed; f.jump = null; return; } }
  // Sa place : devant toi, plus ou moins loin. Au moment du tube, il se laisse rattraper.
  if (w.tube && !f.tubeEnd && f.t > f.tubeAt && W.qs < -4) f.tubeEnd = f.t + r(...K.tube);
  const tubing = f.tubeEnd && f.t < f.tubeEnd; if (f.tubeEnd && f.t > f.tubeEnd + 1) { f.tubeEnd = 0; f.tubeAt = f.t + r(7, 13); }
  const wave = Math.sin(f.t * A.rythme + f.ph), drift = 1.6 * Math.sin(f.t * 0.37 + f.ph * 2);
  let place = tubing ? A.fond : 6.5 + (f.gap * K.serre + drift) * room / Z, X = clamp(A.hauteur - 0.85 * wave * A.ampleur, 0.35, 2.4);
  if (tubing) X = 1.55;
  let vq = W.qs > -4 || !mine && S.step !== 'surf' ? (mine ? (S.q + (f.gap * K.serre + drift) * room / Z - f.q) * Z * 0.6 : 0) : (place - sec) * Z * 0.5;
  if (!tubing) f.pass = null;
  // Il fait attention aux autres : il s'écarte de celui qui est près de lui, vers le haut ou vers le bas.
  const others = [...(mine ? [{ X: S.X, q: S.q, me: true }] : []), ...opponents.filter(p => p !== o && p.active && p.sf.step === 'surf').map(p => p.sf)];
  for (const p of others) {
    const dq = (f.q - p.q) * Z, dX = (f.X - p.X) * Z;
    if (Math.abs(dq) > K.vue * room) continue;
    const k = (1 - Math.abs(dq) / (K.vue * room)) * (tubing && p.me ? 1 : A.attention);
    if (tubing && p.me) X = lerp(X, f.pass ?? (f.pass = p.X > 1.3 ? 0.35 : 2.5), Math.min(1, k * 2.5));   // il passe derrière toi par le côté libre
    else { vq += (dq >= 0 ? 1 : -1) * 2.2 * k; X += (dX >= 0 ? 1 : -1) * 0.7 * k; }
  }
  vq = clamp(vq, -2.4 * fast, 2.2 * fast);
  // Il ne te rentre pas dedans tout seul : il attend devant (ou derrière) tant qu'il n'y a pas la place de passer à côté de toi.
  let wait = 0;
  if (mine && !air) {
    const dq = (f.q - S.q) * Z, dX = Math.abs(f.X - S.X) * Z, far = K.garde * A.attention * room;
    if (Math.abs(dq) < far && dX < K.cote * room * room) { wait = Math.sign(dq || 1); vq = wait * Math.max(wait * vq, Math.min(K.fuite * fast, (far - Math.abs(dq)) * 1.6)); }
    if (tubing && wait > 0 && Math.abs(S.X - f.pass) * Z < K.cote) f.tubeEnd = f.t;   // pas la place : ce sera pour plus tard
  }
  X = clamp(X, sec < 6.5 ? 0.3 : 0.1, 2.5);
  if (air) { X = Math.max(f.hold, sec < 9 ? surfLipX(sec) : -9); vq = Math.max(vq, 0.4); }
  const vX = clamp((X - f.X) * Z * (air ? 3 : 1.5), -2.2 * fast, 2.6 * fast), y = W.face(f.X, f.q);
  f.vX += (vX - f.vX) * Math.min(1, dt * 3);
  if (!air) { f.climb += (((y - (f.y ?? y)) / Math.max(dt, 1e-3)) - f.climb) * Math.min(1, dt * 5); f.slope = clamp(-f.climb * 0.9, -2.2, 2.6) * fast; }   // descendre accélère, monter ralentit
  f.y = y;
  f.vq += (vq + (tubing || wait ? 0 : f.slope) - f.vq) * Math.min(1, dt * (wait ? 5 : 2.2));
  const nX = f.X + f.vX * dt / Z, nq = f.q + (w.vq + f.vq) * dt / Z - 0;
  // toWave a déjà compté l'avance de la vague vers la plage : on y reste en avançant comme elle.
  W.toWorld(nX + w.av * dt / Z, nq, 0, _dfA); o.x = _dfA.x; o.z = _dfA.z;
  const th = Math.atan2(w.av + f.vX, Math.max(1, w.vq + f.vq)), dh = THREE.MathUtils.clamp((f.th - th) / Math.max(dt, 1e-3) / G.glisse.rotation, -1, 1);
  o.turn += (dh - o.turn) * Math.min(1, dt * 6); f.th += (th - f.th) * Math.min(1, dt * 8);
  o.heading = Math.atan2(W.D.z, W.D.x) + Math.PI / 2 - f.th; o.speed = Math.hypot(w.av + f.vX, w.vq + f.vq);
  o.height += (0.36 - o.height) * Math.min(1, dt * 2.4);
  o.boardPitch += ((air ? 0 : clamp(f.climb * 0.07, -0.2, 0.2)) - o.boardPitch) * Math.min(1, dt * 6);
  if (!air && f.vq > 0.8 && o.pumpAnim > 0.45 && o.tuck === 0) { o.pumpAnim = 0; o.cyclePeriod = 0.42; o.pumpPower = 0.8; }   // il pompe pour garder de l'avance
  o.tuck = clamp(o.tuck + (w.tube && !air && sec < 1.2 ? dt : -dt) / G.genoux.temps, 0, 1);
  if (air) {
    o.jumpY += o.jumpVel * dt; o.jumpVel -= GRAVITY * dt;
    if (!o.trick && f.jump.def.duree && simTime >= f.jump.at) o.trick = { def: f.jump.def, t0: simTime, duree: f.jump.fail ? f.jump.def.duree * 1.5 : Math.min(f.jump.def.duree, airLeft(o) * 0.96), ok: !f.jump.fail };
    if (o.jumpY <= 0) {
      const J = f.jump; Object.assign(o, { jumpY: 0, jumpVel: 0, trick: null }); f.jump = null; f.next = f.t + level * r(...A.pause);
      if (J.fail) { surfCrewFall(o, 'plat'); return; }
      _dfA.set(o.x, o.waterY, o.z); fxSplash(_dfA, 18, 0.5); foamAt2(o.x, o.z, CONFIG.eclaboussures.ecumeSaut);
      win(f, figurePoints(f.score, J.def, J.high, simTime).points * w.forme.points);
    }
    return;
  }
  if (sec < G.glisse.mousse && f.safe <= 0) { surfCrewFall(o, 'roue'); return; }
  // Dans le tube
  if (w.tube && sec < 2.6 && nX < 3.1) f.tube += dt * G.points.tube * w.forme.points * (1 + clamp((2.2 - sec) / 8, 0, 1));
  else if (f.tube) { win(f, f.tube); f.tube = 0; }
  if (!w.tube) {                                                 // v2-66 : ses descentes rapportent comme les tiennes
    if (f.hi === undefined || y > f.hi) f.hi = f.lo = y;
    if (y < f.lo) f.lo = y;
    else if (y > f.lo + 0.12 * (f.hi - f.lo) + 0.05) { const P = G.points.descente, h = f.hi - f.lo; if (h > P.mini * Z * 0.6) win(f, (P.base + h * P.metre) * w.forme.points); f.hi = f.lo = y; }
  }
  // Une figure, quand il y a de la place autour de lui
  if (!tubing && f.t > f.next && sec > 5.5 && f.climb > -0.2 && !S.over && !others.some(p => Math.abs(p.q - f.q) * Z < 3)) {
    const pick = (l) => { let x = fxRand() * l.reduce((n, v) => n + v, 0); for (let i = 0; i < l.length; i++) { x -= l[i]; if (x < 0) return i; } return 0; };
    const same = (i) => String(f.score.lastId).startsWith(['grab', '360', 'salto', 'rodeo'][i]);
    let i = pick(A.figures); if (same(i)) i = pick(A.figures);
    const id = ['grab', fxRand() < 0.5 ? '360g' : '360d', 'salto', 'rodeo'][i], J = G.saut, high = clamp((J.creux - f.X) / (J.creux - J.crete), 0, 1);
    f.jump = { def: CONFIG.figures.find(v => v.id === id), fail: i > 0 && fxRand() < A.rate, high, at: simTime + 0.1 }; f.hold = clamp(f.X, J.retombe, 2.3);
    o.jumpVel = Math.sqrt(2 * GRAVITY * (lerp(J.bas, J.haut, high) + J.taille * (fast - 1))); o.jumpY = 0.001;
  }
}
// Deux surfeurs qui se touchent tombent tous les deux, toi compris. Sauter par-dessus l'autre, c'est permis.
function surfCrewTouch(crew) {
  const S = race.surf, C = CONFIG.surf.surfeurs.choc, up = crew.filter(o => o.sf.step === 'surf' && o.sf.safe <= 0);
  const touch = (a, b) => Math.hypot(a.x - b.x, a.z - b.z) < C.distance * (levelKey === 'decouverte' ? C.decouverte : 1) && Math.abs(a.jumpY + a.waterY - b.jumpY - b.waterY) < C.hauteur;
  for (let i = 0; i < up.length; i++) for (let j = i + 1; j < up.length; j++) if (up[i].sf.step === 'surf' && up[j].sf.step === 'surf' && touch(up[i], up[j])) { surfCrewFall(up[i], 'roue'); surfCrewFall(up[j], 'roue'); }
  if (S.step !== 'surf' || S.safe > 0) return;
  const hit = up.find(o => o.sf.step === 'surf' && touch(rider, o)); if (!hit) return;
  surfCrewFall(hit, 'roue'); rider.gagType = 'roue';
  surfFall(`Choc avec ${hit.def.nom} : vous tombez tous les deux`);
}
function surfRanking() {
  const S = race.surf;
  return [{ nom: playerName(), joueur: true, points: S.points, couleur: '#7ff3e6' }, ...opponents.filter(o => o.active).map(o => ({ nom: o.def.nom, points: o.sf.points, couleur: o.def.haut }))].sort((a, b) => b.points - a.points);
}
// ----- Debout. ← : vers le bas et la plage, → : vers le haut de la vague. ↑ : pied arrière, il freine (le tube te rattrape). Espace : pomper. -----
function surfSlope(dt, X, q, input, lv) {
  // v2-57 (Sam, 22.12.2026 : « On doit sentir l'effet de la pente. ») : monter coûte de la vitesse, descendre en donne, comme une bille
  // dans un bol : v² change de 2 × g × hauteur. Seul compte le déplacement DANS la vague : S.X est sa place à l'image d'avant.
  const S = race.surf, K = CONFIG.surf.glisse, W = surfSea, clamp = THREE.MathUtils.clamp, Z = W.Z, fast = S.wave.fast;
  S.go = clamp(S.wave.vq / (S.wave.def * fast * 0.8), 0, 1);   // au tout début de la vague, il n'a pas encore de vitesse à perdre
  const x0 = X + S.wave.av * dt / Z, dy = clamp(W.face(x0, q) - W.face(S.xs ?? x0, q), -0.5, 0.5), v = S.base + S.elan;
  S.xs = x0;
  S.climb += (dy / Math.max(dt, 1e-3) - S.climb) * Math.min(1, dt * 6);
  const ve = Math.min(v, K.vive * fast), v1 = v - ve + Math.sqrt(Math.max(1, ve * ve - 2 * GRAVITY * K.pente[dy > 0 ? 0 : 1] * lv.pente * S.go * dy));   // v2-67 : ve
  // En appuyant sur la flèche dans la partie raide, le poids tire vers le bas : contre lui en montant, avec lui en descendant.
  const steep = THREE.MathUtils.smoothstep((W.face(X - 0.3, q) - W.face(X + 0.3, q)) / (0.6 * Z), 0.15, 1.1);
  const pull = input > 0 ? -steep * K.poids[0] : input < 0 ? (0.35 + 0.65 * steep) * K.poids[1] * clamp((3.4 - X) / 1.4, 0, 1) : 0;
  S.elan += clamp(v1 - v + pull * lv.pente * S.go * fast * dt, -K.frein * fast * dt, K.frein * fast * dt);
  S.elan -= S.elan * K.oubli * dt * (input > 0 && S.elan < 0 ? 0.25 : 1);
  const low = S.wave.av * (K.arret + 0.1) - S.base;             // flèche → lâchée : la vague le reprend, il ne s'arrête pas
  if (input <= 0 && S.elan < low) S.elan += (low - S.elan) * Math.min(1, dt * 5);
  S.elan = clamp(S.elan, -9 * fast, K.elanMax * fast);
  if (S.elan < -1.6 * fast && !S.hints.monte) { S.hints.monte = true; toast('En montant, tu ralentis : redescends avec ← pour accélérer', 3); }
}
// v2-57 (Sam, 22.12.2026 : « Je dois pouvoir m'agenouiller sur la planche comme un vrai surfeur pour faire le tube ») : ↓ gardé.
// Très bas, genou arrière vers la planche, une main sur le bord, l'autre bras tendu vers la sortie. w : 0 debout, 1 à genoux.
function surfTuckPose(w) {
  const P = riderParts, d = boardParts.deckTop, G = CONFIG.gestes, v = (x, y, z) => new THREE.Vector3(x, d + y, z), hips = [];
  const F = { 1: { ankle: v(G.piedAvant, 0.025, 0), knee: v(G.piedAvant + 0.10, 0.40, 0.17), hip: v(-0.04, 0.40, -0.07) },
    [-1]: { ankle: v(G.piedArriere, 0.07, -0.02), knee: v(G.piedArriere + 0.36, 0.11, 0.18), hip: v(-0.16, 0.40, -0.04) } };
  for (const leg of P.legs) {
    const T = F[leg.side], top = new THREE.Vector3(0, leg.thigh.scale.y, 0).applyQuaternion(leg.thigh.quaternion).add(leg.knee.position);
    const an = leg.shin.position.clone().lerp(T.ankle, w), kn = leg.knee.position.clone().lerp(T.knee, w), hp = top.lerp(T.hip, w);
    placeLimb(leg.shin, an, kn); placeLimb(leg.thigh, kn, hp); leg.knee.position.copy(kn);
    if (leg.side < 0) { leg.foot.position.y += 0.05 * w; leg.foot.rotation.x += 0.7 * w; }   // talon arrière levé
    hips.push(hp);
  }
  const pelvis = hips[0].clone().add(hips[1]).multiplyScalar(0.5), L = THREE.MathUtils.lerp;
  P.hips.position.copy(pelvis).add(new THREE.Vector3(0, 0.02, 0));
  P.torso.position.copy(pelvis).add(new THREE.Vector3(0, 0.05, 0));
  P.torso.rotation.set(L(P.torso.rotation.x, 0.85, w), L(P.torso.rotation.y, 0.75, w), L(P.torso.rotation.z, 0, w));
  const top = new THREE.Vector3(0, 0.445, 0).applyEuler(P.torso.rotation).add(P.torso.position);
  const neck = new THREE.Vector3(0, 0.09, 0.02).applyEuler(P.torso.rotation).add(top);
  placeLimb(P.neck, top.clone().add(new THREE.Vector3(0, -0.03, 0)), neck);
  P.head.position.copy(neck).add(new THREE.Vector3(0.02 * w, 0.085, 0.01));
  for (const arm of P.arms) {
    const sh = new THREE.Vector3(0.15 * arm.side, 0.37, 0).applyEuler(P.torso.rotation).add(P.torso.position);
    const goal = arm.side > 0 ? sh.clone().add(new THREE.Vector3(0.42, 0.02, 0.10)) : v(0.02, 0.01, CONFIG.planche.largeur / 2 - 0.01);
    const hand = arm.hand.position.clone().lerp(goal, w), reach = hand.clone().sub(sh); if (reach.length() > 0.49) hand.copy(sh).addScaledVector(reach.normalize(), 0.49);
    const elbow = arm.elbow.position.clone().lerp(elbowFor(sh, hand, new THREE.Vector3(arm.side > 0 ? 0 : -0.4, -0.2, 0.8)), w);
    placeLimb(arm.upper, elbow, sh); placeLimb(arm.fore, hand, elbow);
    arm.elbow.position.copy(elbow); arm.hand.position.copy(hand); arm.hand.quaternion.copy(arm.fore.quaternion); arm.shoulder.position.copy(sh);
  }
  syncBody(P);
}
// À genoux, on passe là où le tube est trop bas pour un surfeur debout ; mais on ne pompe pas.
function surfTuck(dt, H, sec, air, lv) {
  const S = race.surf, K = CONFIG.surf.genoux, want = !air && H.has('ArrowDown') ? 1 : 0;
  rider.tuck = THREE.MathUtils.clamp((rider.tuck || 0) + (want ? dt : -dt) / K.temps, 0, 1);
  const v = surfSea.shapeAt(surfSea.section(S.q).v).haut - 1;     // tube plus ou moins haut en ce moment
  S.low = S.wave.tube && !air && sec < K.debout - K.taille * (S.wave.fast - 1) - v * K.hauteur && S.X < 3.1;
  if (S.low && rider.tuck < 0.5) {
    if (S.lowTime === 0) toast('Le tube est bas : garde ↓ pour t\'agenouiller', 2);
    S.lowTime += dt;
    if (S.lowTime > lv.tete) { surfFall('La lèvre t\'a touché la tête : garde ↓ pour t\'agenouiller au fond du tube'); return false; }
  } else if (!S.low) S.lowTime = 0;
  return true;
}
function surfRide(dt, X, q, H, lv, slopeAt) {
  const S = race.surf, G = CONFIG.surf, C = G.vague, W = surfSea, K = G.glisse, clamp = THREE.MathUtils.clamp, sm = THREE.MathUtils.smoothstep, w = S.wave;
  S.debout += dt;
  const air = rider.jumpY > 0;                                   // v2-57 : en l'air, les flèches font les figures
  const input = air ? 0 : (H.has('ArrowRight') ? 1 : 0) - (H.has('ArrowLeft') ? 1 : 0), brake = !air && H.has('ArrowUp'), sec = W.section(q).q;
  if (!surfTuck(dt, H, sec, air, lv)) return;
  S.boost = Math.max(0, (S.boost || 0) - dt * K.perteElan * (0.4 + S.boost));
  // Vitesse : la vague porte. Trop loin devant, elle pousse moins ; tout près du tube, elle pousse plus.
  const need = Math.max(w.av * 1.06, Math.hypot(w.av, w.vq)), target = need + clamp((K.place - sec) * K.rappel, -1.5, lv.aide) * w.fast + (W.qs > -5 ? clamp((-3 - q) * 0.5, 0, 2.6) * w.fast : 0)   // tant que le tube se forme, on ne reste pas loin derrière
    + S.boost - (brake ? K.freinPied * w.fast : 0) - clamp((X - 2.6) * K.plat, 0, 3) * w.fast;   // tout en bas, à plat, la vague ne pousse plus
  // S.base : la vitesse que donne la vague. S.elan : ce que la pente ajoute ou enlève (v2-57). S.s : la vitesse du coureur.
  S.base += (target - S.base) * Math.min(1, dt * K.reponse);
  if (air) S.xs = null; else surfSlope(dt, X, q, input, lv);
  S.s = clamp(S.base + S.elan, 1.2, Math.max(18, 10 * w.fast));
  if (S.s < w.av * K.arret * (w.forme.facile && !w.tube ? 0.75 : 1) && !air && input > 0 && S.go > 0.6) { S.slow += dt; if (S.slow > lv.arret) { surfFall('Trop haut, plus de vitesse : redescends avec ← avant de t\'arrêter'); return; } }
  else S.slow = Math.max(0, S.slow - dt * 2);
  const serre = carveStep(input, dt);   // v2-67 : flèche gardée = virage serré
  // Direction. Sans rien toucher : il garde sa hauteur sur la vague.
  let want;
  if (input) { S.hold = X; want = null; S.turn += (input - S.turn) * Math.min(1, dt * (7 + 7 * serre)); }
  else {
    const v = w.av + clamp((clamp(S.hold ?? X, 0.55, 2.3) - X) * 1.3 * W.Z, -1.6 * Math.max(1, w.fast), 1.6 * Math.max(1, w.fast));
    want = Math.asin(clamp(v / S.s, -0.9, 1));
    S.turn += (clamp((S.th - want) * 2.2, -1, 1) - S.turn) * Math.min(1, dt * 7);
  }
  S.th = clamp(S.th - S.turn * THREE.MathUtils.lerp(K.rotation, K.serre, serre) * dt, Math.min(S.th, -THREE.MathUtils.lerp(K.monte[0], K.monte[1], serre)), Math.PI / 2);
  const dX = S.s * Math.sin(S.th) / W.Z;   // la vague a déjà avancé (surfWaveStep) : X et q en tiennent compte
  // Paroi du tube : on la longe sans la traverser. Pousser contre elle trop longtemps : la planche décroche.
  let nX = X + dX * dt;
  if (!w.tube) S.wallTime = 0;                                   // v2-66 : pas de tube, pas de paroi au-dessus de lui
  else if (sec < 6.5 && nX < K.mur) { nX = K.mur; if (input > 0) { S.wallTime += dt; S.th = Math.max(S.th, 0.35); } S.hold = K.mur + 0.25; }
  else if (sec < 12 && nX < K.mur - 0.2) { nX = K.mur - 0.2; S.th = Math.max(S.th, 0.35); }   // v2-57 : la lèvre se jette, on ne passe plus au travers de la crête
  else S.wallTime = Math.max(0, S.wallTime - dt);
  if (S.wallTime > lv.mur) { surfFall('Trop haut dans le tube : redescends avec ←'); return; }
  let nq = q + S.s * Math.cos(S.th) * dt / W.Z;
  if (air) {                                                     // v2-57 : le saut part vers l'avant de la vague, à l'écart de la lèvre et du tube
    if (sec < 9) S.hold = Math.max(S.hold, surfLipX(sec));
    nX = X + (w.av + clamp((S.hold - X) * 3 * W.Z, -1.2, 2.4)) * dt / W.Z;   // w.av : rester au même endroit de la vague
    nq = Math.max(nq, q + (w.vq + clamp((8 - sec) * 0.6, 0, 1.6)) * dt / W.Z);
  }
  if (w.forme.facile && !w.tube) nX = Math.max(nX, -1.4);         // v2-66 : sur la vague douce, la crête te garde
  W.toWorld(nX, nq, 0, _dfA); rider.x = _dfA.x; rider.z = _dfA.z;
  rider.speed = S.s; rider.turn = clamp(S.turn, -1, 1);
  rider.heading = Math.atan2(W.D.z, W.D.x) + Math.PI / 2 - S.th;
  rider.height += ((brake ? 0.46 : 0.36) - rider.height) * Math.min(1, dt * 2.4);
  rider.boardPitch += ((brake ? 0.13 : 0) + (air ? 0 : clamp(S.climb * 0.07, -0.2, 0.2)) - rider.boardPitch) * Math.min(1, dt * 6);
  rider.energy = Math.min(1, rider.energy + dt * G.pompe.repos);
  if (air) {
    rider.jumpY += rider.jumpVel * dt; rider.jumpVel -= GRAVITY * dt; trickStep(dt);
    if (rider.jumpY <= 0) { rider.jumpY = 0; rider.jumpVel = 0; if (!surfLand()) return; }
    else if (sec >= K.mousse) return;                            // en vol, ni sortie ni fin de vague : on attend le retour sur l'eau
  }
  // Où en est-on ?
  const wide = 1 + Math.max(-0.3, W.shapeAt(W.section(nq).v).large) * 0.75;   // v2-66 : la lèvre tombe plus loin quand le tube est large
  if (S.safe <= 0) {
    if (sec < K.mousse && nX < 6.5) { surfFall('La mousse t\'a rattrapé : pompe (Espace) pour garder de l\'avance'); return; }
    if (!w.tube) {                                               // v2-66 : l'avalanche de mousse descend la pente derrière lui
      const over = W.face(nX, nq) / W.Z / W.shapeAt(W.section(nq).v).haut - W.slideAt(sec);
      S.foamTime = over > 0.2 && sec < 4 ? S.foamTime + dt : 0;
      if (S.foamTime > lv.tete * 0.45) { surfFall('L\'avalanche de mousse t\'a rattrapé : descends et pompe pour rester devant'); return; }
    } else if (sec < 2.2 && nX > 3.1 * wide && nX < 5.6 * wide) { surfFall('La lèvre t\'est tombée dessus : reste plus haut dans le tube'); return; }
  }
  if ((sec >= 12 || !w.tube) && nX < -2.1) { S.wave.lost = 0; surfEndWave('Sortie par-dessus !', 'La vague continue sans toi'); return; }
  if (nX > 8.5) { S.wave.lost = 0; surfEndWave('Vague perdue', 'Tu es parti trop loin devant : remonte avec →'); return; }
  if (w.t > w.end + 4.5) { surfEndWave('Belle vague !', 'Elle s\'éteint'); return; }
  // Dans le tube : la lèvre passe au-dessus de lui.
  const inn = sm(sec, 3.4, 1.2) || (1 - sm(sec, 1.2, 3.4)), deep = clamp((2.2 - sec) / 8, 0, 1);
  if (!w.tube) surfDrop(dt);
  const inside = w.tube && sec < 2.6 && nX < 3.1 * wide;
  S.inside += ((inside ? 1 : 0) - S.inside) * Math.min(1, dt * 5);
  if (inside) {
    if (S.inTube === 0 && !S.hints.tube) { S.hints.tube = true; toast('Dans le tube ! ↑ pour y rester, ↓ à genoux, Espace pour en sortir', 4.5); }
    S.inTube += dt; S.tube += dt * G.points.tube * w.forme.points * (1 + deep); S.outTime = 0;
  } else if (S.inTube > 0) { S.outTime = (S.outTime || 0) + dt; if (S.outTime > 0.45) surfCashTube(); }
}
// v2-66 : sur une vague sans tube, ce sont les grandes descentes qui rapportent : du plus haut au plus bas, sans remonter.
function surfDrop(dt) {
  const S = race.surf, P = CONFIG.surf.points, y = surfSea.face(S.X, S.q);
  if (S.dropY === null || y > S.dropY) S.dropY = y;              // il remonte : on repart de là
  if (S.dropLow === null || y < S.dropLow) { S.dropLow = y; S.dropAt = S.time; S.dropMax = Math.max(S.dropMax || 0, S.speedNow = rider.speed); }
  const h = S.dropY - S.dropLow;
  if (y > S.dropLow + 0.12 * h + 0.05 || S.time - S.dropAt > 0.5) {
    if (h > P.descente.mini * surfSea.Z) {
      const wv = S.waves[S.waves.length - 1]; wv.drop = Math.max(wv.drop || 0, h);
      surfWin((P.descente.base + h * P.descente.metre) * S.wave.forme.points, `Descente de ${fmt(h, h < 10 ? 1 : 0)} m`, `${Math.round(S.dropMax * 3.6)} km/h`);
    }
    S.dropY = S.dropLow = y; S.dropMax = 0; S.dropAt = S.time;
  }
}
function surfAgain() {
  if (!fadeEl) { fadeEl = document.createElement('div'); fadeEl.id = 'fondu'; uiRoot.prepend(fadeEl); }
  fadeEl.classList.remove('va'); void fadeEl.offsetWidth; fadeEl.classList.add('va');
  for (const o of surfPod.list) { o.on = false; o.mesh.visible = false; }
  particles.clear();
  surfNewWave(true);
  const S = race.surf; showMessage(S.wave.forme.nom, S.wave.forme.dit); S.msgUntil = S.time + 2.2;
}
// Le temps, les messages et la fin de la partie.
function surfRules() {
  const S = race.surf, G = CONFIG.surf;
  if (S.msgUntil && S.time > S.msgUntil) { S.msgUntil = 0; hideMessage(); }
  if (toastUntil && simTime > toastUntil) { toastUntil = 0; hud.astuce.classList.remove('visible'); }
  if (!S.over && S.step === 'surf' && !toastUntil && !S.wave.tube && S.debout > 2 && !S.hints.pente) { S.hints.pente = true; toast(keysIn('Pas de tube : descends toute la pente avec ←, remonte avec →'), 4); }   // v2-66
  if (!S.over && S.step === 'surf' && !toastUntil && S.debout > 7 && !S.hints.saut) { S.hints.saut = true; toast('Ctrl : saute ! En l\'air, garde une flèche pour tourner, lâche-la dans le vert', 4); }   // v2-57
  if (!S.over && S.step === 'surf' && !toastUntil && S.debout > 13 && S.wave.tube && !S.hints.frein) { S.hints.frein = true; toast('↑ : tu ralentis et le tube te rattrape', 4); }
  hud.astuce.classList.toggle('en-l-air', rider.jumpY > 0);
  // À la fin du temps, on finit la vague commencée (10 s au plus).
  const late = S.time - G.duree;
  if (!S.over && late >= 0 && (late > G.finVague || S.step !== 'surf') && !(rider.jumpY > 0)) {   // v2-57 : le saut commencé compte
    if (S.step === 'surf') surfCashTube();
    S.over = true; race.finished = true; race.finishTime = G.duree; race.endAt = simTime + 2.6;
    if (surfCrewOn()) { S.ranking = surfRanking(); S.place = S.ranking.findIndex(v => v.joueur) + 1; }   // v2-63
    const old = save.freestyle[race.key] || 0; S.old = old; S.record = S.points > old;
    if (S.record) { save.freestyle[race.key] = S.points; writeSave(save); }
    S.step = S.step === 'chute' ? 'chute' : 'fin'; S.stepTime = 0; hideKeyPanel();
    showMessage('Terminé !', `${fmt(S.points)} points${S.ranking ? `, ${placeText(S.place)} sur ${S.ranking.length}` : ''}${S.record && old ? '<br>Nouveau record !' : ''}`); S.msgUntil = 0;
    sons.applaudissements();
  }
  if (S.over && simTime >= race.endAt) { game.freeResult = Object.assign(S, { surf: true }); showScreen('figures'); }
}
// ----- Caméra : derrière le coureur, le long de la vague ; elle entre dans le tube avec lui. -----
const _scP = new THREE.Vector3(), _scL = new THREE.Vector3(), _scA = new THREE.Vector3();
function surfCamera(dt) {
  const S = race.surf, W = surfSea, V = CONFIG.surf.camera, sm = THREE.MathUtils.smoothstep, lerp = THREE.MathUtils.lerp, lying = S.step === 'rame' || S.step === 'pris' || S.step === 'leve';
  // k : 0 allongé (on voit la vague venir de la droite), 1 debout
  S.cam = THREE.MathUtils.clamp((S.cam || 0) + (S.step === 'surf' || S.step === 'fin' ? dt / 2.2 : lying ? (S.step === 'rame' ? -dt * 9 : 0) : 0), 0, 1);
  const k = sm(S.cam, 0, 1), Z = W.Z, big = S.wave.forme.camera || [1, 1, 0, 0, 0], back = lerp(V.couche[0], V.debout[0] * Math.sqrt(S.wave.fast) * big[0], k) / Z;
  let cq = S.q - back;
  if (S.step === 'rame') S.lead = (S.lead || 0) + Math.max(0, S.v) * dt;   // m parcourus en ramant : il traverse un peu l'image, de droite à gauche
  S.vSeen += (S.v - S.vSeen) * Math.min(1, dt * 1.1);            // v2-57 : à chaque coup de bras, la planche prend un peu d'avance sur la caméra
  const sec = W.section(cq).q, tube = S.wave.tube ? (1 - sm(sec, 3.5, 8)) * W.U.uBreak.value * k : 0;
  // Le fond du tube s'écrase : la caméra ne recule jamais jusque-là.
  if (tube > 0) cq = Math.max(cq, Math.min(S.q - 2.4 / Z, S.q + (V.fond - S.sec)));
  let cx = S.X + lerp(V.couche[1], V.debout[1] + big[2], k) / Z, cy = Math.max(W.face(cx, cq), rider.waterY * 0.6) + lerp(V.couche[2], V.debout[2] * big[1], k);
  const roof = 2.7 * Z * W.shapeAt(W.section(cq).v).haut;
  cx = lerp(cx, lerp(1.05, S.X, 0.25), tube); cy = lerp(cy, lerp(0.42 * roof, rider.waterY + 1.15, Z > 1 ? 0.5 : 0.2), tube);
  cq -= THREE.MathUtils.clamp(S.elan / S.wave.fast, -3, 6) * V.traine / Z * k * (1 - tube);   // v2-67 : la planche s'échappe en descendant, la caméra la rattrape en montant
  _scP.set(cx, cy, cq);
  const ahead = lerp(0, 4.5, k) / Z, turn = lerp(0, V.versCote, k * (1 - 0.75 * tube)) / Z;
  _scL.set(S.X + lerp(-1.2, 0, k) / Z + turn, rider.waterY + lerp(0.75, 0.95, k) + 0.5 * rider.jumpY, S.q + ahead);   // v2-57 : elle suit le saut
  _scL.x -= big[3] * k / Z; _scL.y += 0.55 * big[3] * k;           // v2-66 : la géante, on la regarde de plus loin, avec sa crête
  _scL.y = lerp(_scL.y, 0.38 * roof + 0.25 * rider.waterY, tube * 0.8);
  // Suivi en douceur, dans le repère de la vague (sinon la caméra traîne derrière à 26 km/h).
  S.cp = S.cp || new THREE.Vector3(); S.cl = S.cl || new THREE.Vector3();
  const e = camInit ? 1 - Math.exp(-dt * 5.5) : 1; if (!camInit) S.cam = 0;
  const lag = S.step === 'rame' ? ((S.vSeen - S.v) * CONFIG.surf.rame.elanVu + 1.3 - 2.1 * sm(S.lead, 0, 12)) / Z : 0; _scP.x += lag; _scL.x += lag;
  S.cp.lerp(_scP, e); S.cl.lerp(_scL, camInit ? 1 - Math.exp(-dt * 7) : 1);
  W.toWorld(S.cp.x, S.cp.z, S.cp.y, camera.position); W.toWorld(S.cl.x, S.cl.z, S.cl.y, _scA);
  camera.position.y = Math.max(camera.position.y, waterHeight(camera.position.x, camera.position.z, simTime) + 0.3);
  camera.lookAt(_scA); camInit = true;
  const push = S.step === 'surf' ? THREE.MathUtils.clamp(S.elan / S.wave.fast, -4, 6) : 0;   // v2-57 : la pente se voit, le champ s'ouvre en descendant et se referme en montant
  const fov = lerp(V.champ[0], V.champ[1] + big[4], k) + 6 * tube + V.pente * push * k * (1 - 0.6 * tube);
  if (Math.abs(fov - camera.fov) > 0.01) { camera.fov += (fov - camera.fov) * Math.min(1, dt * 4); camera.updateProjectionMatrix(); if (particles.mat) particles.mat.uniforms.uScale.value = window.innerHeight * renderer.getPixelRatio() / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))); }
}
// v2-66 : sans tube, l'écume saute au bord de l'avalanche, tout le long de la pente, et le vent arrache la crête.
function surfSlideSpray(many, br) {
  const S = race.surf, W = surfSea, Z = W.Z, pw = S.wave.fast, D = W.D, r = fxRand;
  if (br < 0.5) return;
  many(7, () => {
    const q = 4 - r() * 13, X = 4.6 - 5.6 * W.slideAt(q) / 3.35 + (r() - 0.7) * 1.2; W.toWorld(X, q, W.face(X, q) + 0.1 * Z, _spP);
    particles.emit(_spP.x, _spP.y, _spP.z, S.vx + D.x * r() * 2 * pw, (0.6 + r() * 1.8) * pw, S.vz + D.z * r() * 2 * pw, 0.5 + r() * 0.6, 0.06 + r() * 0.13 * pw, 0);
  });
  many(1.4, () => {
    const q = 3 - r() * 16, X = 3.2 - 4 * r(); W.toWorld(X, q, W.face(X, q) + (0.1 + 0.3 * r()) * Z, _spP);
    particles.emit(_spP.x, _spP.y, _spP.z, S.vx * 0.9, 0.5 + r() * pw, S.vz * 0.9, 0.7 + r() * 0.7, (0.25 + r() * 0.35) * Z, 1);
  });
}
// ----- Embruns : la lèvre qui tombe, la mousse qui roule, la crête arrachée par le vent -----
const _spP = new THREE.Vector3();
function surfSpray(dt) {
  const S = race.surf, W = surfSea, br = W.U.uBreak.value, g = S.wave.grow;
  if (g < 0.3 || dt <= 0) return;
  const n = dt * 60 * g, Z = W.Z, pw = S.wave.fast, D = W.D, vx = S.vx, vz = S.vz, r = fxRand;
  const many = (k, f) => { const c = Math.floor(k * n + r()); for (let i = 0; i < c; i++) f(); };
  if (!S.wave.tube) surfSlideSpray(many, br);
  if (br > 0.75) {
    if (S.wave.tube) many(5, () => { const q = -0.3 - r() * 13, w = r(); W.toWorld(3.6 + r() * 0.8, q, 0.05, _spP);
      particles.emit(_spP.x, _spP.y, _spP.z, vx * 0.6 + D.x * (0.5 + w * 2.2), (1.5 + r() * 3.4) * pw, vz * 0.6 + D.z * (0.5 + w * 2.2), (0.45 + r() * 0.5) * pw, 0.05 + r() * 0.12 * pw, 0); });
    if (S.wave.tube) many(1.1, () => { const q = -1.5 - r() * 22; W.toWorld(4.0 + r() * 1.6, q, (0.6 + r() * 0.7) * Z, _spP);
      particles.emit(_spP.x, _spP.y, _spP.z, vx * 0.8, 0.5 + r() * 0.8, vz * 0.8, 0.7 + r() * 0.6, (0.45 + r() * 0.55) * Z, 1); });
    many(4, () => { const q = -13 - r() * 34; W.toWorld(1.0 + r() * 2.6, q, (0.6 + r() * 0.8) * Z, _spP);
      particles.emit(_spP.x, _spP.y, _spP.z, vx + D.x * r() * 1.5, (0.8 + r() * 2.6) * pw, vz + D.z * r() * 1.5, 0.5 + r() * 0.5, 0.08 + r() * 0.2, 0); });
  }
  if (W.qs < 12) many(3 * br, () => { const q = 11 - r() * 18; W.toWorld(-0.5 - r(), q, 3.05 * Z * W.shapeAt(W.section(q).v).haut, _spP);
    particles.emit(_spP.x, _spP.y, _spP.z, vx * 0.3 - D.x * 1.5, 0.6 + r() * 1.1, vz * 0.3 - D.z * 1.5, 0.6 + r() * 0.6, 0.05 + r() * 0.10, 0); });
}
// ----- Son : le grondement de la vague, plus fort et plus sourd dans le tube -----
let surfNoise = null;
function surfSound(force, inside) {
  if (!audioOk()) return;
  if (!surfNoise) {
    if (!force) return;
    const src = audio.createBufferSource(); src.buffer = snd.noise; src.loop = true;
    const f = audio.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; f.Q.value = 0.5;
    const g = audio.createGain(); g.gain.value = 0;
    src.connect(f).connect(g).connect(snd.amb); src.start(0.3); surfNoise = { f, g };
  }
  const V = CONFIG.surf.son, t = audio.currentTime;
  surfNoise.g.gain.setTargetAtTime(document.hidden || paused ? 0 : force * (V.volume + V.tube * inside) * Math.min(1.5, surfSea.Z), t, 0.25);
  surfNoise.f.frequency.setTargetAtTime(420 + 900 * force - 500 * inside, t, 0.25);
}

// ----- Affichage -----
function surfHud() {
  const S = race.surf, G = CONFIG.surf;
  setText('chrono', fmtTime(Math.max(0, G.duree - S.time)));
  document.getElementById('chrono').classList.toggle('fin', !S.over && S.time > G.duree - 10);
  setText('bouee-txt', `${fmt(S.points)} points`);
  setText('place-txt', S.wave.forme.nom);
  setText('vies-txt', !S.wave.tube && S.step === 'surf' && S.dropY - S.dropLow > 1 ? `Descente ${fmt(S.dropY - S.dropLow, 0)} m` : S.inTube > 0 ? `Tube ${fmt(S.inTube, 1)} s · ${fmt(Math.round(S.tube / 10) * 10)}` : '');
  setText('vitesse-chiffre', String(Math.round(rider.speed * 3.6)));
  hud['energie-remplie'].style.transform = `scaleX(${rider.energy.toFixed(3)})`;
  setText('energie-texte', rider.energy < CONFIG.glisse.seuilJambesLourdes ? 'Jambes lourdes !' : Math.round(rider.energy * 100) + ' %');
  surfPanel();
  if (surfCrewOn()) {                                            // v2-63 : les points de chacun, 4 fois par seconde, et les noms
    if (simTime >= race.rankNext) {
      race.rankNext = simTime + 0.25;
      const html = (S.ranking || surfRanking()).map((v, k) => `<div class="${v.joueur ? 'moi' : ''}"><b>${k + 1}</b><i style="background:${v.couleur}"></i>${esc(v.nom)}<em>${fmt(v.points)}</em></div>`).join('');
      if (hud.last.classement !== html) { hud.last.classement = html; hud.classement.innerHTML = html; }
    }
    updateNameLabels();
  }
  stackMessages();
}
// Les grosses touches, au moment où on en a besoin.
function surfPanel() {
  const S = race.surf, k = (t, off) => `<kbd class="${off ? 'attend' : ''}">${esc(t)}</kbd>`;
  let keys = '', mot = '', dit = '';
  if (S.over || paused) { /* rien */ }
  else if (S.step === 'rame') {
    const far = S.X * surfSea.Z > 16, next = S.arm === 1 ? -1 : 1;
    keys = k(keyName('gauche'), !far && next !== 1) + k(keyName('droite'), !far && next !== -1);
    mot = far ? 'Prépare-toi' : 'Rame !'; dit = far ? 'La vague arrive : ← puis →, sans t\'arrêter' : 'Tape ← puis →, ou garde une flèche appuyée';
  } else if (S.step === 'pris') { keys = k('Entrée'); mot = 'Debout !'; dit = 'La vague te porte : lève-toi'; }
  else if (S.step === 'surf' && S.n <= 2 && S.debout < 7 && !S.jump && !S.list.length) { keys = k(keyName('gauche')) + k(keyName('droite')) + k(keyName('pomper')); mot = 'Surfe !'; dit = '← descendre, → monter, Espace accélérer'; }
  const html = keys ? `<div class="touches${keys.split('<kbd').length > 3 ? ' trois' : ''}">${keys}</div><div class="mot">${mot}</div><div class="dit">${keysIn(dit)}</div>` : '';
  if (html === S.keys) return;
  S.keys = html;
  if (html) showKeyPanel('', touchText(html)); else hideKeyPanel();
}
function surfSheet() {
  const G = CONFIG.surf, key = G.parcours, best = save.freestyle[key];
  return `<p class="desc"><b>Une vague qui fait un tube</b>${surfCrewOn() ? 'Quatre surfeurs sur la même vague' : 'Seul sur ta vague'}, au récif de Bora Bora. Le plus de points en ${G.duree / 60} minutes.</p>` + sheet([
    ['Ton record', best ? `<b>${fmt(best)}</b> points` : 'pas encore'],
    ['Allongé', `${keyName('gauche')} puis ${keyName('droite')} : ramer. <b>Entrée</b> : se lever`],
    ['Debout', `${keyName('gauche')} descendre, ${keyName('droite')} monter, ${keyName('pomper')} pomper. Monter ralentit, descendre accélère. Flèche gardée : virage serré`],
    ['Figures', `${keyName('sauter')}, puis garde une flèche : ← → 360, ↑ salto, ↓ rodéo. Lâche-la quand le rond est vert`],   // v2-57
    ['Le tube', `${keyName('arriere')} ralentir pour qu'il t'avale, ${keyName('avant')} gardé : à genoux, pour aller au fond`],
    ['Les vagues', `Sept sortes, jamais deux fois la même à la suite. Une fois par partie, <b>la géante</b> : 19 m, pas de tube, une immense pente à descendre`],   // v2-66
    ['Chute', `${surfCrewOn() ? 'Si deux surfeurs se touchent, ils tombent tous les deux. ' : ''}Le tube ou la figure en cours est perdu.`],   // v2-63
    ['Lumière', (CONFIG.lumiere.types[lightOf(key)] || {}).nom || 'Jour'],
  ]);
}
function surfResultHtml() {
  const S = game.freeResult, best = S.waves.reduce((m, w) => Math.max(m, w.tube), 0);
  const list = S.waves.filter(w => w.points > 0).map((w, i) => `<tr><td>${i + 1}</td><td>${w.nom || ''}</td><td>${[w.tube > 0 ? `Tube de ${fmt(w.tube, 1)} s` : '', w.drop > 0 ? `Descente de ${fmt(w.drop, w.drop < 10 ? 1 : 0)} m` : '', w.figures ? `${w.figures} saut${w.figures > 1 ? 's' : ''}` : ''].filter(Boolean).join(', ') || 'Sans figure'}</td><td>${fmt(w.points)}</td></tr>`).join('');
  const rank = (S.ranking || []).map((v, k) => `<tr class="${v.joueur ? 'moi' : ''}"><td>${k + 1}</td><td><i style="background:${v.couleur}"></i> ${esc(v.nom)}</td><td>${fmt(v.points)}</td></tr>`).join('');   // v2-63
  return `<h1>${S.place === 1 ? 'Bravo, premier !' : `${fmt(S.points)} points`}</h1>${S.record ? `<p class="bravo">${S.old ? 'Nouveau record !' : 'Ton premier score !'}</p>` : `<p class="petit">Ton record : ${fmt(S.old)} points</p>`}`
    + (rank ? `<table class="resultats">${rank}</table>` : '')
    + (list ? `<table class="resultats vagues">${list}</table>` : '<p>Pas encore de vague : rame ← puis → quand elle arrive, puis Entrée dès qu\'elle te porte.</p>')
    + (best > 0 ? `<p class="petit">Ton plus long tube : ${fmt(best, 1)} s</p>` : '')
    + (S.best ? `<p class="petit">Meilleure figure : ${S.best.nom}, ${fmt(S.best.points)} points${S.bestChain > 1 ? ` · meilleur enchaînement ×&nbsp;${fmt(S.bestChain, 1)}` : ''}</p>` : '');
}
