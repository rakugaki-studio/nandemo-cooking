/* ---- でっち上げ料理の盛りつけ：具は寝かせて、すき間なく、料理の形に盛る ---- */
const UPV = V3(0, 1, 0);
const para = (R, H, y0) => (x, z) => y0 + H * Math.max(0, 1 - (x * x + z * z) / (R * R));
function slopeN(yfn, x, z) { if (typeof yfn !== 'function') return UPV.clone(); const e = .05, dx = (yfn(x + e, z) - yfn(x - e, z)) / (2 * e), dz = (yfn(x, z + e) - yfn(x, z - e)) / (2 * e); return V3(-dx, 1, -dz).normalize(); }
// obj is centered at the origin and `dims` big: turn its thinnest side up, longest side = size
function flatPiece(obj, dims, size) {
  const c = new THREE.Group(); c.add(obj);
  const lo = Math.min(...dims), i = dims.indexOf(lo), k = size / Math.max(...dims);
  if (i === 0) c.rotation.z = Math.PI / 2; else if (i === 2) c.rotation.x = Math.PI / 2;
  c.scale.setScalar(k);
  const w = new THREE.Group(); w.add(c); w.userData.h = lo * k; return w;
}
// put a piece on a surface, leaning with its slope; sink = how deep it sits (0 on top, .5 half buried)
function layOn(w, x, z, yfn, sink = .3, tilt = .35) {
  const n = slopeN(yfn, x, z); n.x += rv(tilt); n.z += rv(tilt); n.normalize();
  w.quaternion.setFromUnitVectors(UPV, n).multiply(new THREE.Quaternion().setFromAxisAngle(UPV, Math.random() * 6.28));
  w.position.set(x, yAt(yfn, x, z) + (w.userData.h || .2) * (.5 - sink), z);
  return w;
}
// evenly spread spots over a disc (sunflower), first ones in the middle
function spots(N, R, jit = .1) { const out = []; for (let i = 0; i < N; i++) { const r = R * Math.sqrt((i + .5) / N), a = i * 2.39996 + rv(jit * 4); out.push([Math.cos(a) * r + rv(jit), Math.sin(a) * r + rv(jit)]); } return out; }
function mixHex(names, base, k) {
  const acc = new THREE.Color(0, 0, 0); let w = 0;
  names.forEach(n => { const p = MD[n] && palette(n); if (!p || !p[0]) return; acc.add(new THREE.Color(p[0][0]).multiplyScalar(p[0][1])); w += p[0][1]; });
  const b = new THREE.Color(base); if (w) b.lerp(acc.multiplyScalar(1 / w), k);
  return '#' + b.getHexString();
}
const tintHex = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
// the real model, cut. Odd things are cut big so you can still tell what they were
function modelPieces(n, prep, k, size) {
  const st = prep[n], lv = st ? st.cut : 0;
  if (st && st.mash) { const o = norm(MD[n](), 1.7); o.scale.y = .2; o.position.y = -.12; const w = grp(o); w.userData.h = .3; return [w]; }
  if (WHOLE_OK.has(n)) return Array.from({length:k}, () => { const o = norm(MD[n](), 1); o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o), s = V3(0, 0, 0), c = V3(0, 0, 0); b.getSize(s); b.getCenter(c); o.position.sub(c); return flatPiece(o, [s.x, s.y, s.z], size * .8); });
  const [nx, nz] = lv >= 3 ? [4, 3] : lv === 1 ? [3, 1] : isOdd(n) ? [2, 2] : [3, 2];
  const sm = sliceModel(n, nx, nz, 0);
  return shuffle(sm.children.slice()).slice(0, k).map(p => { sm.remove(p); const c = p.userData.mid; p.position.set(-c[0], -c[1], -c[2]); return flatPiece(p, p.userData.dims, lv >= 3 ? size * .6 : size); });
}
// everyday ingredients get their usual cooked cut
const FORM = {
  '豚バラ肉':['flake', '#c98a62', [.55, .07, .95], 8], '牛肉':['flake', '#7a4030', [.55, .08, .9], 8], 'ベーコン':['flake', '#b5503a', [.32, .06, 1], 7],
  'マグロ':['flake', '#b8323a', [.5, .22, .8], 6], 'サーモン':['flake', '#ee8a5a', [.5, .22, .8], 6], 'サバ':['flake', 'saba', [.85, .28, .55], 4],
  '鶏もも肉':['blob', '#d9a066', .5, 7], 'ひき肉':['blob', '#7a4a30', .17, 30], 'タコ':['blob', '#c2402f', .34, 9], 'イカ':['ring', '#f4ece0', .22, 8],
  'キャベツ':['flake', '#c3e29a', [.5, .04, .45], 14], '玉ねぎ':['arc', '#efe2b5', .3, 12], 'にんじん':['flake', '#ee7a1e', [.13, .08, .5], 12],
  'じゃがいも':['cube', '#e2b862', .36, 8], 'トマト':['blob', '#d33a24', .32, 8], 'なす':['disc', ['#e8d9b0', '#3a1f3d'], .28, 8], '長ねぎ':['ring', '#bcd98a', .11, 14],
  'たまご':['blob', '#f4cf4a', .38, 9], '豆腐':['cube', '#f7f5ec', .4, 7], '納豆':['blob', '#8a4a1e', .1, 30], 'バナナ':['disc', ['#f5e6a8', '#e8c43a'], .25, 8]
};
function formBits(n, m, k) {
  const f = FORM[n], out = [];
  if (n === 'たまご' && m === 'niru') { for (let i = 0; i < Math.min(k, 3); i++) { const w = grp(mesh(sph(.42, 20, 12), M('#fbfaf4', .3), [0, 0, 0], null, [1, .45, 1.25]), mesh(sph(.22, 16, 10), M('#f0a020', .3), [0, .14, 0], null, [1, .35, 1])); w.userData.h = .38; out.push(w); } return out; }
  const [kind, col, s] = f;
  let geos, mat, h;
  if (kind === 'flake') { geos = [rbox(s[0], s[1], s[2], s[1] * .45, 2)]; mat = col === 'saba' ? M('#fff', .35, 0, {map:sabaTex()}) : M(col, .45); h = s[1]; }
  else if (kind === 'blob') { geos = [0, 1, 2].map(i => displace(sph(s * .5, 14, 10), s * .09, 2.5 / s, i * 3.1)); geos.forEach(g => g.scale(1, .72, 1)); mat = M(col, .45); h = s * .72; }
  else if (kind === 'cube') { geos = [rbox(s, s * .8, s, s * .15, 2)]; mat = M(col, .5); h = s * .8; }
  else if (kind === 'ring') { geos = [new THREE.TorusGeometry(s, s * .3, 6, 16).rotateX(Math.PI / 2)]; mat = M(col, .45); h = s * .6; }
  else if (kind === 'arc') { geos = [new THREE.TorusGeometry(s, .045, 5, 10, Math.PI * .9).rotateX(Math.PI / 2)]; mat = M(col, .4); h = .09; }
  else { geos = [cyl(s, s, s * .45, 18)]; mat = [M(col[1], .45), M(col[0], .45), M(col[0], .45)]; h = s * .45; }
  for (let i = 0; i < k; i++) { const w = grp(mesh(geos[i % geos.length], mat)); w.children[0].scale.setScalar(rr(.85, 1.15)); w.userData.h = h; out.push(w); }
  return out;
}
const sizeBit = (w, k) => { w.children[0].scale.multiplyScalar(k); w.userData.h = (w.userData.h || .2) * k; };
// one ingredient → its cooked bits (each ready for layOn)
function dishBits(n, m, prep, k, size = .62) {
  const st = prep[n];
  let out;
  if (FORM[n] && !isOdd(n) && !(st && (st.cut >= 3 || st.mash))) {
    const lv = st ? st.cut : 0, k2 = lv === 1 ? Math.ceil(k * .6) : lv === 2 ? Math.round(k * 1.6) : k;
    out = formBits(n, m, Math.min(k2, Math.round(FORM[n][3] * (lv === 2 ? 1.6 : 1))));
    if (lv) out.forEach(w => { sizeBit(w, lv === 1 ? 1.4 : .65); });   // ざく切りは大きく少なく、こま切れは小さく多く
  } else out = modelPieces(n, prep, isOdd(n) ? Math.min(k, 3) : Math.min(k, 5), isOdd(n) ? 1.35 : size);
  out.forEach(w => { w.userData.n = n; });
  return out;
}
// small bits in the colours of what went in, so the pile reads as one cooked mass
function crumbsOf(names, N, s, R, yfn) {
  const g = new THREE.Group();
  names.forEach(n => { const p = MD[n] && palette(n); if (!p) return; p.slice(0, 2).forEach(([c, w], j) => g.add(chunks(c, Math.max(2, Math.round(N * w / names.length)), s, R, yfn, j ? 'box' : 'blob', .5))); });
  return g;
}
const cherryTomato = (x, z) => grp(mesh(sph(.3, 20, 14), M('#d42a1e', .18), [x, Y + .28, z]), mesh(new THREE.ConeGeometry(.14, .05, 5), M('#3f7d2c', .6), [x, Y + .58, z]));
function mitsuba(x, y, z) { const g = new THREE.Group(), m = M('#4f9a34', .5, 0, {side:THREE.DoubleSide}); for (let i = 0; i < 3; i++) { const a = i * 2.09; g.add(mesh(sph(.2, 12, 8), m, [x + Math.cos(a) * .2, y + .04, z + Math.sin(a) * .2], [0, -a, 0], [1.3, .15, .8])); } g.add(mesh(cyl(.025, .025, .5, 6), M('#9cc46a', .6), [x - .25, y + .02, z + .1], [0, .5, Math.PI / 2])); return g; }
function meltCheese(R, y) { const m = M('#fff', .3, 0, {map:speck('#f5d56a', ['#e9b84a', '#fbe7a0', '#d9973a'], 500, 3)}); const g = grp(mesh(displace(sph(R, 32, 16), R * .08, 2 / R), m, [0, y, 0], [0, rr(0, 6), 0], [1, .1, 1])); return g; }
function sauceTop(g, sauces, m, ty, skip) {
  sauces.forEach(n => {
    if (n === skip) return;
    const col = SAUCE[n][0]; let kind = SAUCE[n][1];
    if (m === 'niru') { if (kind === 'drizzle' || kind === 'glaze' || kind === 'pool') return; if (kind === 'lattice') kind = 'dollop'; }
    if (kind === 'lattice') g.add(lattice(col, 1, ty));
    else if (kind === 'drizzle') g.add(drizzle(col, 1, ty, rr(0, 3)));
    else if (kind === 'dollop') g.add(dollop(col, .3, .5, ty - .12, .45));
    else if (kind === 'sprinkle') g.add(chunks(col, 50, .05, 1.1, ty - .05, 'box', .7));
    else if (m === 'ageru') g.add(smallBowl(col, 1.8, 1.25));
    else g.add(drizzle(col, .9, ty, rr(0, 3), .07, 7));
  });
}
// order: odd things first (they go to the middle / top), the rest mixed
function bitsFor(names, m, prep, N, size) {
  if (!names.length) return [];
  const k = Math.ceil(N / names.length), odd = [], rest = [];
  names.forEach(n => (isOdd(n) ? odd : rest).push(...dishBits(n, m, prep, k, size)));
  return odd.concat(shuffle(rest)).slice(0, Math.max(N, odd.length));
}
