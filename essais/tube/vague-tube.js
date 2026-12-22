// ESSAI T1 (plan/PLAN-TUBES.md) : une vague qui fait un tube, au récif de Bora Bora. Ajouté SEULEMENT dans la page d'essai
// par essais/tube/assembler.mjs : le jeu (src/jeu.html) n'est pas modifié. On regarde la vague, on ne joue pas encore.
//
// Repère de la vague : X = vers la plage (sens où elle avance), Y = haut, q = le long de la vague, dans le sens où le coureur
// va (vers sa droite). La forme est fixe dans ce repère, et c'est le repère qui avance : le déferlement suit donc le coureur.
(() => {
  // ---------- Réglages (à ajuster librement) ----------
  const T = {
    direction: [-0.995, -0.075],  // sens où la vague avance (x, z) : du large vers le récif, en biais (comme à côté d'une passe)
    fin: [925, -279],             // m : où la vague finit, tout près de la barrière de corail (eau turquoise, corail au fond)
    avance: 4.2,                  // m/s : vitesse de la vague vers la plage
    defile: 5.8,                  // m/s : vitesse du déferlement le long de la vague (avec « avance » : ≈ 26 km/h pour le coureur)
    taille: 1.0,                  // taille de la vague (1 = crête à ≈ 3,2 m, tube ≈ 2,7 m de haut)
    monte: 5, casse: 4, tient: 32, retombe: 6,   // s : elle monte, s'enroule, tient le tube, s'effondre
    ondulation: 0.05,             // m : petits mouvements de la surface de la vague
    mesure: 30,                   // s : durée de chaque mesure (Ultra, puis Beau)
  };
  const DUREE = T.monte + T.casse + T.tient + T.retombe;
  const dl = Math.hypot(...T.direction), D = { x: T.direction[0] / dl, z: T.direction[1] / dl }, H = { x: -D.z, z: D.x };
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
  const S0 = T.taille;

  function buildGeometry() {
    const n = NU * NQ, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
    const data = new Float32Array(n * 4), xf = new Float32Array(n * 2);
    const rnd = mulberry32(5), ragged = QS.map(() => rnd() - 0.5);
    const rows = [];
    for (let j = 0; j < NQ; j++) {
      const q = QS[j], full = sliceAt(KEYS, q);
      // Bout de la lèvre un peu irrégulier (jamais un bord droit).
      const rag = (ragged[j] * 0.12 + 0.10 * Math.sin(q * 2.3) + 0.07 * Math.sin(q * 5.1 + 1)) * sm(-q, -7, -3) * (1 - sm(-q, 11, 14));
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
      const curled = sm(-q, -9, -4) * (1 - sm(-q, 12, 16));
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
        const lip = curled * Math.exp(-tipD * (k <= TIP ? 3.2 : 1.5)) * 0.95;
        const fall = sm(-q, -0.6, 1.2) * Math.exp(-Math.pow((x - 4.6 - 0.5 * ragged[j]) / (1.2 + 0.7 * sm(-q, 0, 10)), 2)) * (k <= TIP ? 1 : 0) * (1 - white * 0.3);
        const crest = Math.exp(-tipD * 2.2) * sm(-q, -20, -8) * 0.5;
        const back = k > TIP ? 0.42 * sm(-q, -3, 6) * sm(-x, 0, 2) * (1 - sm(-x, 12, 26)) * (1 - sm(-q, 60, 88)) : 0;
        const foam = Math.min(1, Math.max(body, lip, fall, crest, back));
        data.set([wall, thick, occ, foam], v * 4);
      }
    }
    const idx = [];
    for (let j = 0; j < NQ - 1; j++) for (let k = 0; k < NU - 1; k++) { const a = j * NU + k, b = a + 1, c = a + NU, d = c + 1; idx.push(a, b, c, b, d, c); }
    // La forme est rangée dans 3 images : la carte graphique y lit la coupe à dessiner. Pour faire naître la vague, elle répète
    // la coupe « uQs » partout derrière, et uQs recule de l'épaule (houle lisse) jusqu'à la mousse.
    const A = new Float32Array(n * 4), B = new Float32Array(n * 4);
    for (let v = 0; v < n; v++) { A.set([pos[v * 3], pos[v * 3 + 1], xf[v * 2], 0], v * 4); B.set([nor[v * 3], nor[v * 3 + 1], nor[v * 3 + 2], 0], v * 4); }
    const tex = a => { const t = new THREE.DataTexture(a, NU, NQ, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t; };
    U.uShA.value = tex(A); U.uShB.value = tex(B); U.uShC.value = tex(data);
    U.uRows.value = new THREE.DataTexture(Float32Array.from({ length: NR }, (_, i) => rowOf(96 - i / 2)), NR, 1, THREE.RedFormat, THREE.FloatType); U.uRows.value.needsUpdate = true;
    const g = new THREE.BufferGeometry(), at = new Float32Array(n * 3);
    for (let j = 0; j < NQ; j++) for (let k = 0; k < NU; k++) at.set([k, j, QS[j]], (j * NU + k) * 3);
    g.setAttribute('position', new THREE.BufferAttribute(at, 3));
    g.setIndex(idx);
    g.userData.rows = rows;
    return g;
  }

  // ---------- Dessin : le même shader que l'eau du jeu, avec la paroi, la lumière qui traverse et l'écume en plus ----------
  function patch(src, from, to) { if (src.split(from).length !== 2) throw new Error('Repère introuvable dans le shader : ' + from.slice(0, 60)); return src.replace(from, () => to); }
  const U = { uTO: { value: new THREE.Vector2() }, uTD: { value: new THREE.Vector2(D.x, D.z) }, uTH: { value: new THREE.Vector2(H.x, H.z) }, uGrow: { value: 0 }, uBreak: { value: 0 }, uQs: { value: 60 }, uShift: { value: 0 }, uRows: { value: null }, uShA: { value: null }, uShB: { value: null }, uShC: { value: null }, uWob: { value: T.ondulation } };
  const X0 = 23.4 * S0, X1 = -29.2 * S0, Q0 = 95, Q1 = -89;   // rectangle où l'eau du jeu laisse la place à la vague
  const TUBE_VERTEX = () => `
    ${WAVE_GLSL}
    uniform sampler2D uDetail; uniform float uFadeStart, uFadeEnd, uGrow, uBreak, uWob; uniform vec2 uTO, uTD, uTH;
    uniform float uQs, uShift; uniform sampler2D uShA, uShB, uShC, uRows;   // position.x : colonne, .y : numéro de coupe, .z : place le long de la vague (m)
    vec4 sh(sampler2D t, float j) { int k = int(position.x + 0.5), a = int(floor(j)); return mix(texelFetch(t, ivec2(k, a), 0), texelFetch(t, ivec2(k, min(a + 1, ${NQ - 1})), 0), fract(j)); }
    invariant gl_Position;
    varying vec3 vWorld; varying vec2 vParam; varying float vFade; varying vec3 vTN; varying vec4 vData; varying vec3 vShape;
    void main() {
      // uQs : coupe la plus avancée (naissance de la vague) ; uShift : tout passe à la mousse (fin de la vague)
      float ql = position.z - uShift, f = clamp((96.0 - max(ql, uQs)) * 2.0, 0.0, ${(NR - 1).toFixed(1)}); int fi = int(f);
      float row = mix(texelFetch(uRows, ivec2(fi, 0), 0).r, texelFetch(uRows, ivec2(min(fi + 1, ${NR - 1}), 0), 0).r, fract(f));
      vec4 A0 = sh(uShA, row), B0 = sh(uShB, row), aData = sh(uShC, row);
      float ends = 1.0 - smoothstep(60.0, 88.0, -position.z), old = step(ql, uQs);
      vec3 s = vec3(A0.x, A0.y * uGrow * mix(1.0, ends, old), position.z);
      vec3 n = B0.xyz; n.z *= 1.0 - old;
      vec2 aFlow = vec2(A0.z, 0.0);
      float wall = aData.x * uGrow * mix(1.0, ends, old), fm = aData.w * uBreak * mix(1.0, ends, old);
      // petits mouvements : clapot sur la paroi, bouillons dans la mousse
      float a = aFlow.x + dot(uTO, uTD), l = position.z + dot(uTO, uTH);
      float w1 = sin(a * 1.7 + l * 0.9) * 0.6 + sin(a * 0.8 - l * 1.9 + uTime * 0.7) * 0.4;
      float w2 = sin(a * 2.9 + l * 2.3 + uTime * 2.0) * sin(l * 3.1 - a * 1.3 - uTime * 1.4) + 0.6 * sin(a * 5.3 - l * 4.7 + uTime * 3.1);
      float white = smoothstep(0.55, 0.95, fm) * smoothstep(0.1, 0.6, s.y) * smoothstep(-8.0, -13.0, ql);
      s += normalize(n) * wall * uWob * w1;
      float boil = max(white, smoothstep(0.25, 0.8, fm) * smoothstep(2.2, 3.6, s.x) * smoothstep(1.0, -3.0, ql));
      if (boil > 0.01) {
        // gros bouillons d'écume : relief lu dans la texture du jeu, qui roule avec l'eau
        vec2 bp = vec2(a * 0.085 - uTime * 0.05, l * 0.075), bq = vec2(a * 0.21 + uTime * 0.09, l * 0.19);
        float b0 = textureLod(uDetail, bp, 3.0).a + 0.55 * textureLod(uDetail, bq, 4.0).a;
        float bx = textureLod(uDetail, bp + vec2(0.03, 0.0), 3.0).a + 0.55 * textureLod(uDetail, bq + vec2(0.05, 0.0), 4.0).a;
        float bz = textureLod(uDetail, bp + vec2(0.0, 0.03), 3.0).a + 0.55 * textureLod(uDetail, bq + vec2(0.0, 0.05), 4.0).a;
        s += normalize(n + vec3(0.0, 0.6, 0.0)) * boil * uBreak * (b0 - 0.62) * 1.25;
        n = normalize(n) + boil * uBreak * vec3((b0 - bx) * 2.6, 0.0, (b0 - bz) * 2.6);
      }
      vec2 base = uTO + uTD * s.x + uTH * s.z;
      vec2 p = uTO + uTD * aFlow.x + uTH * s.z;
      float fade = 1.0 - smoothstep(uFadeStart, uFadeEnd, length(base - cameraPosition.xz));
      vec3 disp = vec3(0.0);
      for (int i = 0; i < WAVE_COUNT; i++) {
        vec4 A = uWaveA[i];
        float th = A.w * dot(A.xy, base) - uWaveB[i].x * uTime + uWaveB[i].y;
        float q = uSteep / (A.w * A.z * float(WAVE_COUNT)), h = waveAmp(A, uWaveB[i], base), c = cos(th);
        disp += vec3(q * h * A.x * c, h * sin(th), q * h * A.y * c);
      }
      vec3 wp = vec3(base.x, s.y, base.y) + disp * fade * (1.0 - wall);
      vWorld = wp; vParam = p; vFade = fade * (1.0 - wall);
      vTN = n; vData = vec4(wall, aData.y, aData.z, fm); vShape = s;
      gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
    }`;
  function tubeFragment() {
    let f = WATER_FRAGMENT;
    f = patch(f, 'varying float vFade;\n\n', 'varying float vFade;\n  varying vec3 vTN; varying vec4 vData; varying vec3 vShape; uniform vec2 uTD, uTH; uniform float uBreak;\n\n');
    f = patch(f, 'vec3 N = waveNormal(vParam, vFade);', `
      vec3 tn = normalize(vTN);
      float wall = vData.x, thick = vData.y, occ = clamp(vData.z, 0.0, 1.0);
      vec3 tTan = normalize(vec3(uTD.x * tn.y, -tn.x, uTD.y * tn.y) + 1e-5), tBin = vec3(uTH.x, 0.0, uTH.y);
      vec3 Nw = vec3(uTD.x * tn.x + uTH.x * tn.z, tn.y, uTD.y * tn.x + uTH.y * tn.z);
      vec3 N = normalize(mix(waveNormal(vWorld.xz, vFade), Nw, clamp(wall * 1.4 + 0.25, 0.0, 1.0)));`);
    f = patch(f, 'N = normalize(vec3(N.x + slope.x * ds * uRipple, N.y, N.z + slope.y * ds * uRipple));', `
      { vec2 sl = slope * ds * uRipple * mix(1.0, 0.8, wall);
        N = normalize(N + tTan * dot(sl, uTD) + tBin * dot(sl, uTH));
        if (dot(N, V) < 0.0) N = normalize(N - 1.02 * dot(N, V) * V); }`);
    // Ce qui se reflète : sous la lèvre, c'est la vague elle-même (vert sombre), pas le ciel.
    f = patch(f, 'vec3 reflection = textureCube(uEnv, R).rgb;', `
      vec3 L0 = uSunColor * 0.55 + uAmbient;
      vec3 inside = vec3(0.012, 0.115, 0.125) * L0;
      vec3 reflection = textureCube(uEnv, R).rgb;
      float seeSky = smoothstep(0.10, 0.75, occ + 0.45 * max(dot(R, tBin), 0.0) * smoothstep(-9.0, 4.0, vShape.z));
      reflection = mix(inside, min(reflection, vec3(mix(6.0, 60.0, smoothstep(0.45, 0.9, occ)))), seeSky);   // pas d'éclat du soleil au fond du tube
      // l'eau plate devant la vague reflète la paroi
      { float up = atan(R.y, max(-dot(R.xz, uTD), 0.001)), seen = atan(2.9 * uBreak * smoothstep(40.0, 5.0, vShape.z) * smoothstep(-70.0, -20.0, vShape.z), max(vShape.x + 0.8, 0.3));
        float k = (1.0 - wall) * step(0.0, vShape.x) * smoothstep(0.0, 0.12, seen - up) * smoothstep(0.0, 0.3, -dot(R.xz, uTD)) * smoothstep(13.0, 3.0, vShape.x);
        reflection = mix(reflection, inside * 2.0, k * 0.7); }`);
    f = patch(f, 'foam *= 1.0 - reefPass(vParam);', 'foam *= (1.0 - reefPass(vParam)) * (1.0 - smoothstep(0.0, 0.3, wall));');   // l'écume du récif reste sur le récif
    f = patch(f, 'rf.a * uReflK.x);', 'rf.a * uReflK.x * (1.0 - smoothstep(0.0, 0.35, wall)));');   // pas de miroir plat sur la paroi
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
        vec3 body = mix(deepC, thinC, tl) * L0 * mix(0.62, 1.0, occ);
        body += vec3(0.05, 0.42, 0.34) * uSunColor * tl * back * 0.55;
        under = mix(under, body, clamp(wall * 1.25, 0.0, 1.0));
        glint *= mix(1.0, smoothstep(0.55, 0.95, occ), wall);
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
        float lines = wall * uBreak * smoothstep(0.60, 0.76, st) * (0.15 + 0.5 * g1) * smoothstep(22.0, 6.0, vShape.z);
        float foamT = max(smoothstep(1.02 - fmA, 1.30 - fmA * 0.95, gr + 0.42 * fmA + 0.12) * smoothstep(0.02, 0.15, fmA), lines);
        foamT = clamp(foamT, 0.0, 1.0);
        if (foamT > 0.01) {
        vec2 bs = (texture2D(uDetail, fp * 0.31).rg + texture2D(uDetail, fp * 0.83).rg - 1.0) * fmA;
        vec3 Nf = normalize(Nw + tTan * bs.x * 1.5 + tBin * bs.y * 1.5);
        float lit = 0.34 + 0.66 * clamp(dot(Nf, uSunDir) * 0.8 + 0.2, 0.0, 1.0);
        vec3 foamC = (uSunColor * 0.98 * lit + uAmbient * 1.7) * mix(vec3(0.34, 0.50, 0.52), vec3(1.0), occ) * (0.84 + 0.24 * g2);
        foamC = mix(vec3(dot(foamC, vec3(0.3, 0.5, 0.2))), foamC, 0.38);   // l'écume reste blanche, même le soir
        color = mix(color, foamC, foamT * 0.95);
        } }
      }
    // Brume vers l'horizon.`);
    return f;
  }

  // Caméra d'essai (5) : pour regarder la fin du tube de près.
  const V = { t: 0, on: true, cam: 1, mesh: null, rider: { X: 0.55, q: -1.2 }, pause: false };
  function createWave() {
    const base = water.material, uniforms = {};
    for (const k in base.uniforms) uniforms[k] = base.uniforms[k];   // mêmes réglages que l'eau du jeu (partagés)
    Object.assign(uniforms, U);
    const mat = new THREE.ShaderMaterial({ vertexShader: TUBE_VERTEX(), fragmentShader: tubeFragment(), uniforms, defines: Object.assign({}, base.defines, { FISH_COUNT: 0 }), side: THREE.DoubleSide });
    V.mesh = new THREE.Mesh(buildGeometry(), mat);
    V.mesh.frustumCulled = false; V.mesh.renderOrder = 0.9;
    scene.add(V.mesh);
    // D'abord la forme seule (sans couleur) : la carte graphique sait ensuite ce qui est caché et ne calcule chaque point qu'une fois.
    const only = new THREE.ShaderMaterial({ vertexShader: TUBE_VERTEX(), fragmentShader: 'void main() { gl_FragColor = vec4(0.0); }', uniforms, defines: mat.defines, side: THREE.DoubleSide, colorWrite: false });
    V.pre = new THREE.Mesh(V.mesh.geometry, only); V.pre.frustumCulled = false; V.pre.renderOrder = 0.8; V.mesh.add(V.pre);
    // L'eau du jeu ne se dessine pas là où est la vague.
    base.uniforms.uTO = U.uTO; base.uniforms.uTD = U.uTD; base.uniforms.uTH = U.uTH; base.uniforms.uHole = { value: 1 };
    base.fragmentShader = patch(base.fragmentShader, 'vec3 toCam = cameraPosition - vWorld;', `
      if (uHole > 0.5) { vec2 r = vParam - uTO; float hx = dot(r, uTD), hq = dot(r, uTH); if (hx < ${X0.toFixed(2)} && hx > ${X1.toFixed(2)} && hq < ${Q0.toFixed(2)} && hq > ${Q1.toFixed(2)}) discard; }
      vec3 toCam = cameraPosition - vWorld;`);
    base.fragmentShader = patch(base.fragmentShader, 'uniform samplerCube uEnv;', 'uniform samplerCube uEnv; uniform vec2 uTO, uTD, uTH; uniform float uHole;');
    base.needsUpdate = true;
  }

  // Hauteur de la vague sous le coureur (paroi du bas seulement : une seule hauteur par point, comme le reste du jeu).
  function faceHeight(X, q) {
    const rows = V.mesh.geometry.userData.rows; q = Math.max(q - (V.shift || 0), V.qs ?? -90);
    let j = 0; while (j < NQ - 2 && QS[j + 1] > q) j++;
    const at = P => { for (let k = 0; k < TIP; k++) if (P[k][0] >= X && P[k + 1][0] < X) return lerp(P[k][1], P[k + 1][1], (P[k][0] - X) / (P[k][0] - P[k + 1][0])); return P[TIP][1]; };
    return lerp(at(rows[j]), at(rows[j + 1]), (QS[j] - q) / (QS[j] - QS[j + 1])) * U.uGrow.value;
  }
  const toWave = (x, z) => { const rx = x - U.uTO.value.x, rz = z - U.uTO.value.y; return [rx * D.x + rz * D.z, rx * H.x + rz * H.z]; };
  const toWorld = (X, q, y, out) => out.set(U.uTO.value.x + D.x * X + H.x * q, y, U.uTO.value.y + D.z * X + H.z * q);

  // ---------- La scène de l'essai ----------
  const _p = new THREE.Vector3(), _l = new THREE.Vector3(), _v = new THREE.Vector3();
  const speed = Math.hypot(T.avance, T.defile);
  function placeWave() {
    const t = V.t, back = DUREE - t;
    U.uTO.value.set(T.fin[0] - (D.x * T.avance + H.x * T.defile) * back, T.fin[1] - (D.z * T.avance + H.z * T.defile) * back);
    U.uGrow.value = sm(t, 0, T.monte) * (1 - sm(t, DUREE - 2, DUREE + 1));
    // la coupe la plus avancée : on part de l'épaule (houle), on arrive à la mousse tout au bout
    const u = clamp(t / (T.monte + T.casse), 0, 1), qs = u < 0.5 ? lerp(60, 14, u * 2) : u < 0.8 ? lerp(14, -2, (u - 0.5) / 0.3) : lerp(-2, -90, Math.pow((u - 0.8) / 0.2, 1.5));
    V.qs = U.uQs.value = qs;
    // fin : le tube se referme (toute la vague passe à la mousse), puis la mousse s'étale
    V.shift = U.uShift.value = 42 * Math.pow(clamp((t - (DUREE - T.retombe)) / T.retombe, 0, 1), 1.4);
    U.uBreak.value = 1 - sm(qs, -1, 13);
  }
  const CAMS = {
    1: { nom: 'Dans le tube', fov: 64, pos: [1.0, -5.1, 1.12], look: [1.05, 6, 1.02] },
    2: { nom: 'De la plage', fov: 46, pos: [8.2, 12.5, 1.5], look: [0.6, -0.8, 1.45] },
    3: { nom: 'Vue de drone', fov: 52, pos: [24, 14, 13], look: [0, -6, 0.5] },
    5: { nom: 'Fin du tube', fov: 50, pos: [13, -9, 3.2], look: [1.5, -12.5, 0.9] },
    4: { nom: 'Derrière le coureur, en l\'air', fov: 58, pos: [7.5, -9, 3.4], look: [0.6, 3, 1.1] },
  };
  function spray(dt) {
    if (U.uBreak.value < 0.6 || U.uGrow.value < 0.3) return;
    const n = dt * 60, vx = D.x * T.avance + H.x * T.defile * 0.2, vz = D.z * T.avance + H.z * T.defile * 0.2;
    const many = (k, f) => { const c = Math.floor(k * n + fxRand()); for (let i = 0; i < c; i++) f(); };
    // la lèvre qui tombe fait gicler l'eau devant elle
    many(5, () => { const q = -0.3 - fxRand() * 13, w = fxRand(); toWorld(3.6 + fxRand() * 0.8, q, 0.05, _p);
      particles.emit(_p.x, _p.y, _p.z, vx * 0.7 + D.x * (0.5 + w * 2.2), 1.5 + fxRand() * 3.4, vz * 0.7 + D.z * (0.5 + w * 2.2), 0.45 + fxRand() * 0.5, 0.05 + fxRand() * 0.12, 0); });
    // brume d'eau au-dessus de la chute (grandes taches légères)
    many(1.1, () => { const q = -1.5 - fxRand() * 22; toWorld(4.0 + fxRand() * 1.6, q, 0.6 + fxRand() * 0.7, _p);
      particles.emit(_p.x, _p.y, _p.z, vx * 0.8, 0.5 + fxRand() * 0.8, vz * 0.8, 0.7 + fxRand() * 0.6, 0.45 + fxRand() * 0.55, 1); });
    // la mousse qui roule
    many(4, () => { const q = -13 - fxRand() * 34; toWorld(1.0 + fxRand() * 2.6, q, 0.6 + fxRand() * 0.8, _p);
      particles.emit(_p.x, _p.y, _p.z, vx + D.x * fxRand() * 1.5, 0.8 + fxRand() * 2.6, vz + D.z * fxRand() * 1.5, 0.5 + fxRand() * 0.5, 0.08 + fxRand() * 0.2, 0); });
    // embruns arrachés à la crête, qui partent vers le large
    many(3, () => { const q = 12 - fxRand() * 20; toWorld(-0.4 - fxRand(), q, 3.12 * S0, _p);
      particles.emit(_p.x, _p.y, _p.z, vx * 0.3 - D.x * 1.5, 0.6 + fxRand() * 1.1, vz * 0.3 - D.z * 1.5, 0.6 + fxRand() * 0.6, 0.05 + fxRand() * 0.10, 0); });
  }
  function essaiUpdate(dt) {
    if (V.pause) dt = 0;
    V.t += dt; simTime += dt;
    if (V.t > DUREE + 1.5) { V.t = 0; particles.clear(); camInit = false; }
    placeWave();
    // Coureur : il file dans le tube, en montant et descendant un peu sur la paroi.
    const R = V.rider, w = simTime * 0.9;
    R.X = 0.62 + 0.28 * Math.sin(w); R.q = -0.9 + 0.7 * Math.sin(simTime * 0.37) + 0.8 * (V.shift || 0);   // à la fin, il file vers l'épaule
    toWorld(R.X, R.q, 0, _p);
    const face = faceHeight(R.X, R.q);
    Object.assign(rider, { state: 'vol', x: _p.x, z: _p.z, waterY: face, height: 0.36, heading: Math.atan2(D.z * T.avance + H.z * T.defile, D.x * T.avance + H.x * T.defile) + 0.62 - 0.10 * Math.cos(w),
      speed, turn: 0.22 * Math.sin(w), jumpY: 0 });
    animateRacer(rider, { board, parts: riderParts }, dt || 1e-4);
    // Caméra
    const c = CAMS[V.cam], k = camInit ? 1 - Math.exp(-dt * 6) : 1;
    if (Math.abs(camera.fov - c.fov) > 0.01) { camera.fov = c.fov; resize(); }
    V.c = V.c || { p: new THREE.Vector3(), l: new THREE.Vector3() };
    _v.set(c.pos[0] + (V.cam === 1 ? 0.35 * (R.X - 0.62) : 0), c.pos[2], c.pos[1] + (V.cam === 1 ? R.q + 0.9 : 0)); V.c.p.lerp(_v, k);
    _v.set(c.look[0], c.look[2], c.look[1]); V.c.l.lerp(_v, k);
    toWorld(V.c.p.x, V.c.p.z, V.c.p.y, camera.position); toWorld(V.c.l.x, V.c.l.z, V.c.l.y, _l);
    camera.lookAt(_l); camInit = true;
    if (dt > 0 && V.on) spray(dt);
    particles.update(dt);
    water.position.set(camera.position.x, 0, camera.position.z);
    water.material.uniforms.uTime.value = simTime;
    decor.time.value = simTime; sky.material.uniforms.time.value = simTime;
    mesureUpdate();
  }

  // ---------- Mesure de fluidité : 30 s en « Ultra », puis 30 s en « Beau » ----------
  const M = { on: false, step: 0, res: [] };
  function mesureStart() { M.on = true; M.step = 0; M.res = []; V.pause = false; V.cam = 1; CONFIG.dureeMesure = T.mesure; mesureNext(); }
  function mesureNext() {
    const k = ['ultra', 'beau'][M.step];
    save.qualitePC = k; ultraTrial = null; applyQuality(k, 'essai du tube'); Object.assign(V.mesh.material.defines, water.material.defines, { FISH_COUNT: 0 }); V.mesh.material.needsUpdate = true; V.pre.material.needsUpdate = true;
    V.t = T.monte + T.casse; camInit = false; bench.reset(); panel();
  }
  function mesureUpdate() {
    if (!M.on) return;
    // Pendant la mesure, la vague ne s'arrête jamais : on revient au début du tube avant qu'elle retombe.
    if (V.t > DUREE - T.retombe - 0.1) { V.t = T.monte + T.casse; particles.clear(); }
    if (bench.result) {
      M.res.push(Object.assign({ nom: quality.nom, w: renderer.domElement.width, h: renderer.domElement.height }, bench.result));
      M.step++;
      if (M.step < 2) mesureNext(); else { M.on = false; panel(); }
    }
  }

  // ---------- Affichage ----------
  const box = document.createElement('div');
  box.id = 'essai-tube';
  box.style.cssText = 'position:fixed;left:16px;top:16px;z-index:99999;max-width:min(560px,calc(100vw - 32px));background:rgba(6,34,52,.82);color:#fff;font:16px/1.45 system-ui,sans-serif;padding:14px 18px;border-radius:12px';
  let panelOn = true;
  function panel() {
    box.hidden = !panelOn && !M.on && !M.res.length;
    if (M.on) { box.innerHTML = `<b>Mesure ${M.step + 1} sur 2 en cours</b><br>${T.mesure} secondes en qualité « ${quality.nom} ». Ne touche à rien et reste sur cette page.`; return; }
    if (M.res.length) {
      const row = r => `<tr><td style="padding:4px 14px 4px 0">${r.nom}</td><td style="padding-right:14px">${fmt(r.avg, 1)}</td><td style="padding-right:14px">${r.missed}</td><td style="padding-right:14px">${r.gpu === null ? '?' : fmt(r.gpu, 1) + ' ms'}</td><td>${fmt(r.finesse[0] * 100)} %</td></tr>`;
      box.innerHTML = `<b>Résultat : prends cet écran en photo</b><table style="margin:8px 0;border-collapse:collapse"><tr style="opacity:.75;font-size:14px;text-align:left"><td>Qualité</td><td>Images/s</td><td>Ratées</td><td>Carte graphique</td><td>Finesse</td></tr>${M.res.map(row).join('')}</table>`
        + `<span style="opacity:.8;font-size:14px">Écran ${innerWidth} × ${innerHeight}, ${shortGpu(gpuName)}</span><br>H : cacher ce tableau`;
      return;
    }
    box.innerHTML = `<b>Essai de la vague en tube</b><br>1 : dans le tube &nbsp; 2 : de la plage &nbsp; 3 : drone &nbsp; 4 : derrière<br>Espace : arrêter l'image &nbsp; R : recommencer la vague &nbsp; L : changer la lumière<br><b>M : mesurer la fluidité (1 minute)</b> &nbsp; H : cacher ce texte`;
  }
  const LIGHTS = ['jour', 'midi', 'apresMidi', 'soleilBas'];
  function essaiKeys(ev) {
    ev.stopImmediatePropagation();
    if (ev.ctrlKey || ev.metaKey || ev.altKey || /^F\d+$/.test(ev.code)) return;   // F5, F11 : laissées au navigateur
    ev.preventDefault();
    if (ev.repeat || M.on) return;
    const n = /^(?:Digit|Numpad)([1-4])$/.exec(ev.code), key = (ev.key || '').toLowerCase();
    if (n) { V.cam = +n[1]; camInit = false; }
    else if (ev.code === 'Space') V.pause = !V.pause;
    else if (key === 'r') { V.t = 0; particles.clear(); }
    else if (key === 'l') applyLight(LIGHTS[(LIGHTS.indexOf(lightId) + 1) % LIGHTS.length]);
    else if (key === 'h') { if (M.res.length) M.res = []; else panelOn = !panelOn; panel(); }
    else if (key === 'm') mesureStart();
  }

  function essaiStart() {
    // L'essai ne doit rien changer à la vraie sauvegarde du jeu.
    try { Storage.prototype.setItem = () => {}; } catch (e) { /* sans importance */ }
    applyPlace('lagon'); applyLight('jour'); applyWeather('entrainement');
    createWave();
    const keep = new Set([sky, sunLight, sunLight.target, skyFill, water, board, V.mesh, particles.mesh, decor.group]);
    for (const o of scene.children) if (!keep.has(o) && !o.isLight) o.visible = false;
    board.visible = true;
    const dg = decor.group.children; dg[dg.length - 1].visible = false; dg[dg.length - 2].visible = false;   // podium et hôtel : à 1 km
    water.material.uniforms.uFishB.value.forEach(b => { b.w = 0; });
    waterHeight = (x, z) => { const [X, q] = toWave(x, z); return faceHeight(X, q); };
    waterSlope = (x, z) => { const [X, q] = toWave(x, z), e = 0.15, a = clamp((faceHeight(X + e, q) - faceHeight(X - e, q)) / (2 * e), -1.2, 1.2); return { sx: a * D.x, sz: a * D.z }; };
    update = essaiUpdate;
    handleKeys = () => { keyboard.queue.length = 0; };
    updateHud = () => {}; updateTouchControls = () => {};
    const css = document.createElement('style');
    css.textContent = 'body > *:not(canvas):not(#essai-tube):not(#infos):not(script):not(style) { display: none !important; }';
    document.head.append(css); document.body.append(box);
    document.title = 'Essai : vague en tube';
    addEventListener('keydown', essaiKeys, true);
    V.t = 0; camInit = false; panel();
  }
  window.essai = { V, T, U, M, CAMS, start: essaiStart, faceHeight, QS, NU, NQ };
  essaiStart();
})();
