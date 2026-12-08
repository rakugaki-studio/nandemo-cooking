/* 下ごしらえを料理に映す applyPrepDish */
const matsOf = m => Array.isArray(m.material) ? m.material : [m.material];
// 切った・つぶした食材の粒を、楕円 F の中に置く。mat はもとの部品の材質（衣・模様もそのまま）
function prepBitsIn(F, st, mat, yfn, budget) {
  const out = new THREE.Group(), lv = st.cut;
  if (st.mash) {   // つぶした：ぺたんこのペースト
    const h = clamp(F.hy * .35, .08, .22);   // もとの部品があった高さに置く（上の具を隠さない）
    out.add(mesh(displace(sph(1, 28, 14), .12, 2.2, F.cx * 7 + F.cz), mat, [F.cx, F.cy, F.cz], [0, rr(0, 6), 0], [F.rx * .75, h, F.rz * .75]));
    return out;
  }
  const s = lv === 1 ? clamp(F.maxd * .45, .24, .6) : lv === 2 ? clamp(F.maxd * .25, .15, .3) : .085;
  const fill = lv === 3 ? .55 : .42, n = Math.round(clamp(Math.PI * F.rx * F.rz / (s * s) * fill, lv === 3 ? 6 : 2, Math.min(budget, lv === 3 ? 90 : 26)));
  const geos = lv === 3 ? [rbox(s, s * .7, s, s * .2, 1)] : [0, 1, 2].map(i => rbox(s * rr(.8, 1.2), s * rr(.5, .8), s * rr(.8, 1.25), s * .15, 2));
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, d = Math.sqrt(Math.random()), x = F.cx + Math.cos(a) * d * F.rx, z = F.cz + Math.sin(a) * d * F.rz;
    out.add(mesh(geos[i % geos.length], mat, [x, yAt(yfn, x, z) + s * .25, z], [rr(-.4, .4), rr(0, 6), rr(-.4, .4)]));
  }
  return out;
}
function applyPrepDish(g, d, picks, prep) {
  const tbl = PREP_PARTS[d.n] || {};
  for (const n of d.ing) {
    const st = prep[n];
    if (!st || SAUCE[n] || !picks.includes(n) || !(st.cut || st.mash)) continue;
    const keys = tbl[n];
    g.updateMatrixWorld(true);
    const hits = [];
    g.traverse(m => { if (!m.isMesh || !m.material) return; if (m.userData.ing ? m.userData.ing === n : Array.isArray(keys) && matsOf(m).some(x => keys.includes(x.userData.hex))) hits.push(m); });
    if (!hits.length) {   // 中に混ぜ込んである物：切った粒を表面に少し散らす（つぶしたら見えない）
      if (keys && keys.mix && !st.mash) { const yfn = surfaceOf(g); g.add(prepBitsIn({cx:0, cz:0, rx:1.1, rz:1.1, hy:.2, maxd:.5}, {cut:st.cut}, M(keys.mix, .5), yfn, [0, 5, 10, 26][st.cut])); }
      continue;
    }
    // 部品ごとの大きさ。小さい部品がたくさんなら、まとめて1つの広さとして扱う
    const box = new THREE.Box3(), all = new THREE.Box3(), size = V3(0, 0, 0), fs = [];
    let mat = null;
    for (const m of hits) {
      box.setFromObject(m); all.union(box); box.getSize(size);
      fs.push({cx:(box.min.x + box.max.x) / 2, cy:(box.min.y + box.max.y) / 2, cz:(box.min.z + box.max.z) / 2, rx:Math.max(.15, size.x / 2), rz:Math.max(.15, size.z / 2), hy:size.y, maxd:Math.max(size.x, size.y, size.z)});
      if (!mat) { const ms = matsOf(m); mat = (Array.isArray(keys) && ms.find(x => x.userData.hex === keys[0])) || ms.find(x => !x.isMeshBasicMaterial) || ms[0]; }
    }
    let F = fs;
    if (st.mash || hits.length > 12 || fs.every(f => f.maxd < .3)) { /* つぶした物は1つの山にまとめる */ all.getSize(size); F = [{cx:(all.min.x + all.max.x) / 2, cy:(all.min.y + all.max.y) / 2, cz:(all.min.z + all.max.z) / 2, rx:clamp(size.x / 2, .25, 1.7), rz:clamp(size.z / 2, .25, 1.7), hy:Math.min(size.y, .6), maxd:Math.max(...fs.map(f => f.maxd))}]; }
    hits.forEach(m => m.parent && m.parent.remove(m));
    const yfn = surfaceOf(g), budget = Math.max(4, Math.floor(120 / F.length));
    for (const f of F) g.add(prepBitsIn(f, st, mat, yfn, budget));
  }
}
