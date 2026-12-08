/* 「X入り」の足し物と、爆破の皿 */
// the surface of a finished dish, found by looking straight down at it
function surfaceOf(g) {
  g.updateMatrixWorld(true);
  const rc = new THREE.Raycaster(), top = topOf(g) + 1, down = V3(0, -1, 0), cache = new Map();
  return (x, z) => { const key = Math.round(x * 50) + ',' + Math.round(z * 50); if (cache.has(key)) return cache.get(key); rc.set(V3(x, top, z), down); const h = rc.intersectObject(g, true).find(i => i.object.visible); const y = h ? h.point.y : Y; cache.set(key, y); return y; };
}
function addExtra(g, n, prep = {}, m = 'yaku') {
  const top = topOf(g);
  const yfn = surfaceOf(g);
  if (SAUCE[n]) {
    // 調味料はかけるだけ（前は、つや系・汁系が料理の上に大きな玉になって浮いていた）
    const [col, kind] = SAUCE[n];
    if (kind === 'sprinkle') g.add(chunks(col, 50, .06, 1.2, yfn, 'box', .7));
    else if (kind === 'lattice') g.add(lattice(col, 1.1, top));
    else if (kind === 'dollop') g.add(dollop(col, .35, 0, yfn(0, 0) - .1, 0));
    else if (kind === 'glaze') g.add(drizzle(col, 1, top, .3, .05, 7));
    else if (kind === 'pool') g.add(dollop(col, .45, .3, yfn(.3, .2) - .15, .2));
    else g.add(drizzle(col, 1.1, top, .6));
    return;
  }
  const bits = m === 'ageru' ? friedBits(n, prep, 3) : dishBits(n, m, prep, isOdd(n) ? 3 : 6, .6);
  const sp = spots(bits.length, isOdd(n) ? .7 : 1);
  const pile = new THREE.Group();
  bits.forEach((w, i) => pile.add(layOn(w, sp[i][0], sp[i][1], yfn, isOdd(n) ? .2 : .35, .3)));
  if (m !== 'ageru') treat(pile, m === 'niru' ? 'stew' : 'sear');
  g.add(pile);
}
function blastDish(picks, prep = {}) {
  const g = new THREE.Group();
  let pcs = []; picks.forEach(n => { pcs = pcs.concat(SAUCE[n] ? [] : dishPiecesOf(n, prep)); });
  pcs = shuffle(pcs).slice(0, 16);
  pcs.forEach(p => { const a = rr(0, 6.28), d = rr(.6, 2.4); p.position.set(Math.cos(a) * d, .05, Math.sin(a) * d * .8); p.rotation.set(rr(-1.5, 1.5), rr(0, 6), rr(-1.5, 1.5)); g.add(p); });
  treat(g, 'burnt');
  g.add(chunks('#1e1a17', 14, .3, 2.2, .05, 'blob', .95));
  const sh = grp(); for (let i = 0; i < 5; i++) sh.add(mesh(new THREE.CylinderGeometry(rr(.6, 1.1), rr(.6, 1.1), .06, 3), M('#f2efe6', .2), [rr(-2, 2), .05, rr(-1.6, 1.6)], [rr(-.2, .2), rr(0, 6), rr(-.2, .2)]));
  g.add(sh);
  return g;
}
