/* 逃げた物の跡：料理に残っていたその物の部品を外して、その場所から跡を残す
   長靴＝足あとが皿のふちへ、謎のキノコ＝胞子が舞う、恐竜のたまご＝割れた殻と小さな足あと、UFO＝焦げた着陸の輪 */
const flatBlob = (mat, x, z, sx, sz, ry = 0) => mesh(sph(1, 14, 8), mat, [x, 0, z], [0, ry, 0], [sx, .012, sz]);
const bootPrint = mat => grp(flatBlob(mat, 0, .14, .15, .25), flatBlob(mat, 0, -.3, .13, .11), ...[-.04, .08, .2, .32].map(z => mesh(new THREE.BoxGeometry(.24, .03, .025), M('#f7f5ef', .4), [0, .005, z])));
const clawPrint = mat => grp(flatBlob(mat, 0, 0, .09, .08), ...[-.6, 0, .6].map(a => flatBlob(mat, Math.sin(a) * .17, Math.cos(a) * .17, .035, .12, a)));
function fledTrail(g, x, z, yfn, maxR, kind, mat) {
  let dx = x, dz = z, L = Math.hypot(dx, dz); if (L < .3) { dx = .8; dz = .5; L = Math.hypot(dx, dz); } dx /= L; dz /= L;
  const ry = Math.atan2(dx, dz), step = kind === 'boot' ? .5 : .36, side = kind === 'boot' ? .2 : .11;
  for (let i = 1; i < 14; i++) {
    const s = i % 2 ? side : -side, qx = x + dx * step * i - dz * s, qz = z + dz * step * i + dx * s;
    if (Math.hypot(qx, qz) > maxR) break;
    const p = kind === 'boot' ? bootPrint(mat) : clawPrint(mat); p.position.set(qx, yfn(qx, qz) + .012, qz); p.rotation.y = ry; g.add(p);
  }
}
function fledTrace(g, r) {
  const gone = [...new Set((r.evs || []).filter(e => e.fled).map(e => e.n))];
  for (const n of gone) {
    g.updateMatrixWorld(true);
    const hits = []; g.traverse(o => { if (o.isMesh && o.userData.ing === n) hits.push(o); });
    let c = null;
    if (hits.length) { const b = new THREE.Box3(); hits.forEach(o => b.expandByObject(o)); c = g.worldToLocal(b.getCenter(V3(0, 0, 0))); hits.forEach(o => o.parent && o.parent.remove(o)); }
    const size = new THREE.Box3().setFromObject(g).getSize(V3(0, 0, 0)), maxR = Math.max(.8, Math.min(size.x, size.z) / 2 - .3);
    if (!c) { const a = rr(-.8, .8); c = V3(Math.cos(a) * maxR * .35, 0, Math.sin(a) * maxR * .35); }
    const yfn = surfaceOf(g), y0 = yfn(c.x, c.z), tr = new THREE.Group();
    if (n === '長靴') fledTrail(tr, c.x, c.z, yfn, maxR, 'boot', M('#3a2a20', .9));
    else if (n === '恐竜のたまご') {
      const shell = M('#cfe0ae', .6, 0, {side:THREE.DoubleSide}), dot = M('#6e9a4f', .6);
      for (let i = 0; i < 6; i++) { const a = i * 1.05 + rr(-.3, .3), d = rr(.5, .95), x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d, s = rr(.28, .4);
        tr.add(mesh(new THREE.SphereGeometry(s, 12, 6, 0, rr(1.2, 1.8), 0, rr(.9, 1.3)), shell, [x, yfn(x, z) + s * .95 + .03, z], [rr(2.3, 2.8), rr(0, 6), rr(-.3, .3)]));   /* 殻はお椀の形で上向き。球の中心から半径ぶん下にあるので上げる */
        if (i % 2) tr.add(mesh(sph(.05, 8, 6), dot, [x, yfn(x, z) + .04, z], null, [1, .4, 1])); }
      fledTrail(tr, c.x, c.z, yfn, maxR, 'claw', M('#4a3a2a', .9));
    } else if (n === '謎のキノコ') {
      const sp = [M('#b48ad8', .5), M('#f2a6c8', .5), M('#5ec4b8', .5)];
      for (let i = 0; i < 40; i++) { const a = rr(0, 6.3), d = rr(0, .9), x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d, up = i < 14 ? rr(.4, 2.2) : .03;
        tr.add(mesh(sph(up > .1 ? rr(.03, .06) : rr(.025, .045), 8, 6), sp[i % 3], [x, yfn(x, z) + up, z])); }
    } else if (n === 'UFO') {
      const burn = M('#2a2018', .95, 0, {transparent:true, opacity:.8});
      tr.add(mesh(new THREE.TorusGeometry(.62, .07, 8, 40), burn, [c.x, y0 + .02, c.z], [Math.PI / 2, 0, 0], [1, 1, .25]));
      tr.add(mesh(new THREE.CircleGeometry(.6, 40), M('#3a2a1e', .95, 0, {transparent:true, opacity:.35}), [c.x, y0 + .015, c.z], [-Math.PI / 2, 0, 0]));
      for (let i = 0; i < 3; i++) { const a = i * 2.09 + .4, x = c.x + Math.cos(a) * .42, z = c.z + Math.sin(a) * .42; tr.add(mesh(sph(.07, 10, 6), burn, [x, yfn(x, z) + .02, z], null, [1, .25, 1])); }
    }
    g.add(tr);
  }
}
