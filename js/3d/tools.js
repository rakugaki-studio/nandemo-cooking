/* 3Dの調理道具・大きさをそろえる norm()・食材の実体 inst() */
/* tools */
const TOOL = {
  yaku: () => grp(mesh(lathe([[0, 0], [1.6, 0], [1.78, .06], [2.05, .5], [2, .52], [1.74, .14], [0, .1]], 64), M('#262626', .42, .55, {side:THREE.DoubleSide})), mesh(rbox(2.6, .22, .36, .1), M('#1a1a1a', .6), [3.2, .45, 0], [0, 0, .12]), mesh(cyl(.07, .07, .3, 10), M('#999', .3, 1), [2.05, .4, 0], [0, 0, Math.PI / 2])),
  niru: () => grp(mesh(lathe([[0, 0], [1.45, 0], [1.5, .05], [1.5, 1.5], [1.56, 1.56], [1.47, 1.58], [1.44, .08], [0, .08]], 64), M('#cdd1d5', .25, 1, {side:THREE.DoubleSide})), mesh(cyl(1.43, 1.43, .04, 48), M('#c4883a', .15), [0, .9, 0]), mesh(rbox(.6, .12, .5, .05), M('#cdd1d5', .25, 1), [1.78, 1.3, 0]), mesh(rbox(.6, .12, .5, .05), M('#cdd1d5', .25, 1), [-1.78, 1.3, 0])),
  ageru: () => { const g = grp(mesh(lathe([[0, 0], [1.45, 0], [1.5, .05], [1.55, 1.5], [1.6, 1.56], [1.5, 1.58], [1.45, .08], [0, .08]], 64), M('#2b2b2b', .5, .6, {side:THREE.DoubleSide})), mesh(cyl(1.47, 1.47, .04, 48), M('#d9a72e', .04), [0, 1, 0]), mesh(rbox(.7, .14, .5, .05), M('#2b2b2b', .5, .6), [1.85, 1.3, 0]), mesh(rbox(.7, .14, .5, .05), M('#2b2b2b', .5, .6), [-1.85, 1.3, 0])); const mb = M('#fff3c4', .1, 0, {transparent:true, opacity:.7}); for (let i = 0; i < 14; i++) g.add(mesh(sph(.06 + rnd() * .06, 10, 8), mb, [(rnd() - .5) * 2.2, 1.03, (rnd() - .5) * 2.2])); return g; },
  baku: () => { const g = grp(mesh(lathe([[0, 0], [1.9, 0], [2.1, .25], [2.05, .27], [1.85, .06], [0, .05]], 64), M('#bcc2c7', .3, 1, {side:THREE.DoubleSide}))); for (let i = 0; i < 4; i++) { const d = norm(MD['ダイナマイト'](), 1.5); const a = i / 4 * 6.28 + .8; d.position.set(Math.cos(a) * 2.6, 0, Math.sin(a) * 2.6); d.rotation.y = -a; g.add(d); } return g; }
};
const VSLOT = {yaku:[[-.75, .12, .35], [.75, .12, .35], [0, .12, -.6]], niru:[[-.6, .5, .3], [.6, .5, .3], [0, .5, -.5]], ageru:[[-.6, .55, .3], [.6, .55, .3], [0, .55, -.5]], baku:[[-.8, .07, .3], [.8, .07, .3], [0, .07, -.6]]};

function norm(g, size) {
  const wrap = new THREE.Group(); wrap.add(g);
  g.updateMatrixWorld(true);
  let b = new THREE.Box3().setFromObject(g); const s = new THREE.Vector3(); b.getSize(s);
  g.scale.multiplyScalar(size / Math.max(s.x, s.y, s.z));
  g.updateMatrixWorld(true);
  b = new THREE.Box3().setFromObject(g); const c = new THREE.Vector3(); b.getCenter(c);
  g.position.sub(new THREE.Vector3(c.x, b.min.y, c.z));
  return wrap;
}
const INST = {};
function inst(n) { if (!INST[n]) { const w = norm(MD[n](), 2); w.userData.name = n; INST[n] = w; } return INST[n]; }
const TOOLS = {};
function tool(k) { if (!TOOLS[k]) TOOLS[k] = TOOL[k](); return TOOLS[k]; }
