/* ================= 3D: shelf, tweens, particles ================= */
const tweens = [];
function tween(obj, to, scale, dur = .6, arc = 0, delay = 0, done) {
  for (let i = tweens.length - 1; i >= 0; i--) if (tweens[i].obj === obj) tweens.splice(i, 1);
  tweens.push({obj, fp:obj.position.clone(), tp:new THREE.Vector3(to[0], to[1], to[2]), fs:obj.scale.x, ts:scale, t:-delay, dur, arc, done});
}
function updateTweens(dt) {
  for (let i = tweens.length - 1; i >= 0; i--) {
    const w = tweens[i]; w.t += dt; if (w.t < 0) continue;
    const k = Math.min(1, w.t / w.dur), e = ease(k);
    w.obj.position.lerpVectors(w.fp, w.tp, e); w.obj.position.y += Math.sin(Math.PI * k) * w.arc;
    w.obj.scale.setScalar(Math.max(.0001, w.fs + (w.ts - w.fs) * e));
    if (k >= 1) { tweens.splice(i, 1); if (w.done) w.done(); }
  }
}
function slotPos(i, n) {
  const rows = Math.ceil(n / 4), start = Math.floor((4 - rows) / 2);
  const r = Math.floor(i / 4), inRow = Math.min(4, n - r * 4), c = i % 4;
  return {x:SHELF_X + (c - (inRow - 1) / 2) * 3, y:PLANK[start + r] + .15, plank:PLANK[start + r]};
}
let shelfShown = [];
function drawLabel(lab, text) {
  const c = lab.userData.canvas, g = c.getContext('2d');
  g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, 256, 64); g.strokeStyle = '#8a6d45'; g.lineWidth = 4; g.strokeRect(2, 2, 252, 60);
  fitText(g, text, 128, 34, 232, 34, '#1d1a16');
  lab.material.map.needsUpdate = true;
}
function showShelf(cat) {
  if (!HAS3D) return;
  const list = ING_BY_CAT[cat];
  for (const n of shelfShown) if (!list.includes(n) && !S.picks.includes(n)) { const o = inst(n); tween(o, [o.position.x, o.position.y, o.position.z], .0001, .25, 0, 0, () => { if (!S.picks.includes(n) && CAT_OF[n] !== S.cat) scene.remove(o); }); }
  shelfShown = list.slice();
  slotLabels.forEach((l, i) => { l.visible = false; hitboxes[i].userData.name = null; hitboxes[i].position.set(0, -50, 0); });
  list.forEach((n, i) => {
    const sp = slotPos(i, list.length);
    const lab = slotLabels[i]; lab.visible = true; lab.position.set(sp.x, sp.plank - .03, -.67); drawLabel(lab, n);
    hitboxes[i].position.set(sp.x, sp.y + 1.1, -1.6); hitboxes[i].userData.name = n;
    if (S.picks.includes(n)) return;
    const o = inst(n); o.rotation.set(0, 0, 0);
    if (!o.parent) { scene.add(o); o.position.set(sp.x, sp.y, -2.1); o.scale.setScalar(.0001); }
    tween(o, [sp.x, sp.y, -2.1], 1, .35, 0, i * .03);
  });
}
function shelfSpot(n) { const list = ING_BY_CAT[CAT_OF[n]]; const sp = slotPos(list.indexOf(n), list.length); return [sp.x, sp.y, -2.1]; }
function layoutBoard() {
  if (!HAS3D) return;
  S.picks.forEach((n, i) => { const o = vis(n); if (!o.parent) { scene.add(o); o.position.set(BOARD[i][0], BOARD[i][1] + 2, BOARD[i][2]); o.scale.setScalar(.0001); } o.rotation.set(0, 0, 0); tween(o, BOARD[i], .95, .55, 1.6); });
}
function sendBack(n) {
  clearPrep(n);
  if (!HAS3D) return;
  const o = inst(n);
  if (CAT_OF[n] === S.cat) tween(o, shelfSpot(n), 1, .5, 1.4);
  else tween(o, [o.position.x, o.position.y, o.position.z], .0001, .3, 0, 0, () => scene.remove(o));
}
