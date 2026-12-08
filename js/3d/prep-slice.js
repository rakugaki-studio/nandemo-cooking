/* ================= prep (下ごしらえ) ================= */
const PAL = {}, PREPOBJ = {};
const AVG = new WeakMap();   // 絵の平均の色は1枚につき1回だけ読む（読み出しは遅い）
function avgColor(img) { if (!AVG.has(img)) AVG.set(img, avgColor0(img)); return AVG.get(img).clone(); }
function avgColor0(img) { try { const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('2d', {willReadFrequently:true}); g.drawImage(img, 0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return new THREE.Color(d[0] / 255, d[1] / 255, d[2] / 255); } catch (e) { return new THREE.Color(1, 1, 1); } }
function palette(n) {
  if (PAL[n]) return PAL[n];
  const o = MD[n](); o.updateMatrixWorld(true);
  const acc = {}, s = new THREE.Vector3();
  o.traverse(m => {
    if (!m.isMesh) return;
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    const mt = mats[Math.min(1, mats.length - 1)];
    if (!mt || !mt.color || mt.opacity < .5 || mt.blending === THREE.AdditiveBlending || mt.visible === false) return;
    if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
    m.getWorldScale(s);
    const r = m.geometry.boundingSphere.radius * Math.max(s.x, s.y, s.z);
    const col = mt.color.clone().convertLinearToSRGB();
    if (mt.map && mt.map.image) col.multiply(avgColor(mt.map.image));
    const hex = '#' + col.getHexString();
    acc[hex] = (acc[hex] || 0) + r * r;
  });
  const arr = Object.entries(acc).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const tot = arr.reduce((a, b) => a + b[1], 0) || 1;
  return PAL[n] = arr.map(([c, w]) => [c, w / tot]);
}
/* 切り身（2026-12-08 に作りかえ）：前はクリッピング（描くたびに見えない刃で切る）で、切り身1つずつ材質を複製していたので、
   みじん切りにすると描く回数が数百ふえ、はじめて切るときは絵の具の準備（シェーダーの組み立て）で止まっていた。
   今は形そのものを平面で切った新しい形を作る（clipGeo）。切り口は前と同じく、残った形の裏側を切り口の色で描く（capMat）。 */
function capColor(mat) { const c = mat.color ? mat.color.clone() : new THREE.Color(1, 1, 1); if (mat.map && mat.map.image) c.multiply(avgColor(mat.map.image).convertSRGBToLinear()); return c.lerp(new THREE.Color(1, .97, .9), .3); }
const CAPMAT = {}, NOSHOW = new THREE.MeshBasicMaterial({visible:false});
function capMat(c) { const k = c.getHexString(); return CAPMAT[k] || (CAPMAT[k] = new THREE.MeshBasicMaterial({color:c, side:THREE.BackSide})); }
function clipPoly(poly, pl) {   // 平面の表側（距離 0 以上）だけ残す。頂点は [x,y,z, ほかの属性…] の並び
  const out = [], nx = pl.normal.x, ny = pl.normal.y, nz = pl.normal.z, c = pl.constant;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const da = nx * a[0] + ny * a[1] + nz * a[2] + c, db = nx * b[0] + ny * b[1] + nz * b[2] + c;
    if (da >= 0) out.push(a);
    if ((da >= 0) !== (db >= 0)) { const t = da / (da - db), v = new Float32Array(a.length); for (let k = 0; k < a.length; k++) v[k] = a[k] + (b[k] - a[k]) * t; out.push(v); }
  }
  return out;
}
function clipGeo(ge, planes) {   // 全部残るなら元の形、全部消えるなら null
  if (!planes.length) return ge;
  if (!ge.boundingBox) ge.computeBoundingBox();
  const bb = ge.boundingBox, P = new THREE.Vector3();
  let allIn = true;
  for (const pl of planes) {
    let inN = 0;
    for (let i = 0; i < 8; i++) { P.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z); if (pl.distanceToPoint(P) >= 0) inN++; }
    if (!inN) return null;
    if (inN < 8) allIn = false;
  }
  if (allIn) return ge;
  const src = ge.index ? ge.toNonIndexed() : ge;
  const names = Object.keys(src.attributes).filter(a => !src.attributes[a].isInterleavedBufferAttribute).sort((a, b) => (b === 'position') - (a === 'position'));
  const A = names.map(a => src.attributes[a].array), sz = names.map(a => src.attributes[a].itemSize), W = sz.reduce((a, b) => a + b, 0);
  const cnt = src.attributes.position.count;
  const vert = i => { const v = new Float32Array(W); let o = 0; for (let a = 0; a < A.length; a++) { for (let c = 0; c < sz[a]; c++) v[o + c] = A[a][i * sz[a] + c]; o += sz[a]; } return v; };
  const pos = A[0], acc = [], groups = [];
  const ranges = src.groups.length ? src.groups : [{start:0, count:cnt, materialIndex:0}];
  for (const gr of ranges) {
    const st0 = acc.length;
    for (let t = gr.start; t + 2 < Math.min(cnt, gr.start + gr.count); t += 3) {
      let keep = true, drop = false;
      for (const pl of planes) {
        let inN = 0;
        for (let j = 0; j < 3; j++) { const q = (t + j) * 3; if (pl.normal.x * pos[q] + pl.normal.y * pos[q + 1] + pl.normal.z * pos[q + 2] + pl.constant >= 0) inN++; }
        if (!inN) { drop = true; break; }
        if (inN < 3) keep = false;
      }
      if (drop) continue;
      let poly = [vert(t), vert(t + 1), vert(t + 2)];
      if (!keep) for (const pl of planes) { poly = clipPoly(poly, pl); if (poly.length < 3) break; }
      for (let j = 1; j + 1 < poly.length; j++) acc.push(poly[0], poly[j], poly[j + 1]);
    }
    if (src.groups.length && acc.length > st0) groups.push([st0, acc.length - st0, gr.materialIndex]);
  }
  if (src !== ge) src.dispose();
  if (!acc.length) return null;
  const out = new THREE.BufferGeometry();
  let o = 0;
  names.forEach((nm, a) => {
    const arr = new Float32Array(acc.length * sz[a]);
    for (let i = 0; i < acc.length; i++) for (let c = 0; c < sz[a]; c++) arr[i * sz[a] + c] = acc[i][o + c];
    out.setAttribute(nm, new THREE.BufferAttribute(arr, sz[a])); o += sz[a];
  });
  for (const [s, c, m] of groups) out.addGroup(s, c, m);
  out.computeBoundingSphere();
  return out;
}
const SLICE_BASE = {};   // 切る前の形は食材ごとに1回だけ作る（模様の絵を毎回描かない）。材質は呼ぶたびに複製する（料理で色を変えるため）
function sliceBase(n) {
  if (!SLICE_BASE[n]) { const b = norm(MD[n](), 2); b.updateMatrixWorld(true); SLICE_BASE[n] = b; }
  const b = SLICE_BASE[n].clone(true), mm = new Map(), cl = x => { if (!mm.has(x)) mm.set(x, x.clone()); return mm.get(x); };
  b.traverse(m => { if (m.isMesh) m.material = Array.isArray(m.material) ? m.material.map(cl) : cl(m.material); });
  b.updateMatrixWorld(true); return b;
}
function sliceModel(n, nx, nz, gap) {
  const base = sliceBase(n);
  const box = new THREE.Box3().setFromObject(base);
  let meshes = 0; base.traverse(m => { if (m.isMesh) meshes++; });
  if (meshes * nx * nz > 160) { nx = Math.min(nx, 3); nz = Math.min(nz, 2); }
  const out = new THREE.Group(), W = box.max.x - box.min.x, D = box.max.z - box.min.z;
  for (let ix = 0; ix < nx; ix++) for (let iz = 0; iz < nz; iz++) {
    const x0 = box.min.x + W * ix / nx, x1 = box.min.x + W * (ix + 1) / nx, z0 = box.min.z + D * iz / nz, z1 = box.min.z + D * (iz + 1) / nz;
    const local = [];
    if (ix > 0) local.push(new THREE.Plane(V3(1, 0, 0), -x0));
    if (ix < nx - 1) local.push(new THREE.Plane(V3(-1, 0, 0), x1));
    if (iz > 0) local.push(new THREE.Plane(V3(0, 0, 1), -z0));
    if (iz < nz - 1) local.push(new THREE.Plane(V3(0, 0, -1), z1));
    const piece = base.clone(true); piece.updateMatrixWorld(true);
    const meshesIn = []; piece.traverse(m => { if (m.isMesh) meshesIn.push(m); });
    for (const m of meshesIn) {
      const inv = m.matrixWorld.clone().invert(), orig = m.geometry;
      const ge = clipGeo(orig, local.map(p => p.clone().applyMatrix4(inv)));
      if (!ge) { if (m.children.length) m.material = NOSHOW; else m.parent.remove(m); continue; }   // この切り身には入らない部品
      if (ge === orig) continue;   // 切られていない部品は切り口もいらない
      m.geometry = ge;
      const first = Array.isArray(m.material) ? m.material[Math.min(1, m.material.length - 1)] : m.material;
      if (!first.transparent && first.blending !== THREE.AdditiveBlending) {   // 切り口：同じ形の裏側（兄弟にして、あとでまとめられるようにする）
        const cap = new THREE.Mesh(ge, capMat(capColor(first)));
        cap.position.copy(m.position); cap.quaternion.copy(m.quaternion); cap.scale.copy(m.scale); m.parent.add(cap);
      }
    }
    piece.position.set((ix - (nx - 1) / 2) * gap, 0, (iz - (nz - 1) / 2) * gap);
    piece.userData.ctr = [(x0 + x1) / 2, box.min.y, (z0 + z1) / 2];
    piece.userData.mid = [(x0 + x1) / 2, (box.min.y + box.max.y) / 2, (z0 + z1) / 2]; piece.userData.dims = [x1 - x0, box.max.y - box.min.y, z1 - z0];
    out.add(piece);
  }
  return out;
}
function prepVisual(n, st) {   // 切り身は止まっているので、同じ材質の部品を1つにまとめて描く回数をへらす
  const g = new THREE.Group();
  if (st.mash) { const o = norm(MD[n](), 2); o.scale.set(1.3, .25, 1.3); g.add(o); }
  else g.add(st.cut === 1 ? sliceModel(n, 3, 1, .22) : st.cut === 2 ? sliceModel(n, 3, 2, .26) : sliceModel(n, 4, 3, .3));
  try { mergeDish(g); } catch (e) { console.error(e); }
  return g;
}
function vis(n) {
  const st = S.prep[n];
  if (!st || !HAS3D) return inst(n);
  const key = st.mash ? 'm' : 'c' + st.cut;
  if (!PREPOBJ[n] || PREPOBJ[n].key !== key) { PREPOBJ[n] = {key, obj:prepVisual(n, st)}; PREPOBJ[n].obj.userData.name = n; }
  return PREPOBJ[n].obj;
}
function setPrep(n, st) {
  if (!HAS3D) { if (st) S.prep[n] = st; else delete S.prep[n]; return; }
  const from = vis(n);
  if (st) S.prep[n] = st; else delete S.prep[n];
  const to = vis(n); if (to === from) return;
  to.position.copy(from.position); to.scale.copy(from.scale); to.rotation.copy(from.rotation);
  for (const w of tweens) if (w.obj === from) w.obj = to;
  const had = !!from.parent; scene.remove(from); if (had) scene.add(to);
}
function clearPrep(n) { if (S.prep[n]) setPrep(n, null); }
const prepLevel = st => !st ? 0 : st.mash ? 2 : st.cut;
const prepFactor = () => 1 - .08 * S.picks.reduce((a, n) => a + prepLevel(S.prep[n]), 0) / 3;
