/* 調理中の指の動き（ゆする・かき混ぜる・つまむ・連打） */
/* gestures */
const GS = {on:false, x0:0, y0:0, x:0, y:0, t0:0, lt:0, ang:null, fired:false, grab:-1};
function screenOf(v) { const p = v.clone().project(camera); return [(p.x + 1) / 2 * innerWidth, (1 - p.y) / 2 * innerHeight]; }
function planeHit(x, y, h) { const nd = new THREE.Vector2(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(nd, camera); const out = new THREE.Vector3(); return ray.ray.intersectPlane(new THREE.Plane(V3(0, 1, 0), -h), out) ? out : null; }
function gDown(e) {
  if (S.phase !== 'heat' || S.busy) return;
  const now = performance.now();
  Object.assign(GS, {on:true, x0:e.clientX, y0:e.clientY, x:e.clientX, y:e.clientY, t0:now, lt:now, ang:null, fired:false, grab:-1});
  if (S.m === 'baku') heatInput(true);
  if (S.m === 'ageru' && S.stage === 'temp' && S.frozen <= 0 && HAS3D) { GS.grab = 0; GS.gp = null; S.dragging = true; popText(fryN() > 1 ? 'まとめてつまんだ！' : 'つまんだ！'); }
}
function gMove(e) {
  if (!GS.on || S.phase !== 'heat') return;
  const now = performance.now(), dt = Math.max(.008, (now - GS.lt) / 1000);
  GS.x = e.clientX; GS.y = e.clientY; GS.lt = now;
  if (S.m === 'yaku') {
    S.panX = clamp((GS.x - GS.x0) / 150, -1, 1) * .7;
    if (!GS.fired && GS.y0 - GS.y > 55 && now - GS.t0 < 600) { GS.fired = true; heatInput(true); }
  }
  if (S.m === 'niru') {
    const c = HAS3D ? screenOf(V3(B1[0], B1[1] + 1, B1[2])) : (r => [r.x + r.w / 2, r.y + r.h / 2])(region());
    const a = Math.atan2(GS.y - c[1], GS.x - c[0]);
    if (GS.ang !== null) { let d = a - GS.ang; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; S.stirV = Math.min(9, S.stirV * .85 + Math.abs(d) / dt * .15); S.ladleA = a; }
    GS.ang = a;
  }
  if (S.m === 'ageru') {
    if (S.dragging && HAS3D) {   // 3つを、油に入れたときと同じ並びで指の下に持つ
      const p = planeHit(GS.x, GS.y, B1[1] + 2);
      if (p) GS.gp = [clamp(p.x, B1[0] - 7, B1[0] + 4), clamp(p.z, B1[2] - 2, B1[2] + 3)];
      if (GS.gp) for (let k = 0; k < fryN(); k++) { const o = fryInfo(k).obj, v = VSLOT.ageru[k]; killTween(o); o.position.set(GS.gp[0] + v[0] * .8, B1[1] + 2, GS.gp[1] + v[2] * .8); o.scale.setScalar(.66); }
    }
    if (S.stage === 'fry' && !GS.fired && GS.y0 - GS.y > 55) { GS.fired = true; heatInput(true); }
  }
}
function gUp() {
  if (!GS.on) return; GS.on = false;
  if (S.m === 'yaku') S.panX = 0;
  if (S.m === 'ageru') {
    if (S.dragging) {
      S.dragging = false; GS.grab = -1;
      if (S.phase !== 'heat' || S.stage !== 'temp' || S.busy) return;
      const d = GS.gp ? Math.hypot(GS.gp[0] - B1[0], GS.gp[1] - B1[2]) : 99;
      if (d < 2.3 && !evTapped) heatInput(true);
      else { for (let k = 0; k < fryN(); k++) { const fi = fryInfo(k); tween(fi.obj, fi.home, .7, .4, .6); } if (!evTapped) popText('油の上で離そう'); }
    } else if (!HAS3D && !GS.fired && Math.hypot(GS.x - GS.x0, GS.y - GS.y0) < 12) heatInput(true);
  }
}
$('#stop').addEventListener('pointerdown', e => { e.preventDefault(); gDown(e); });
$('#gauge').addEventListener('pointerdown', e => { e.preventDefault(); gDown(e); });
addEventListener('pointermove', gMove);
addEventListener('pointerup', gUp);
addEventListener('pointercancel', gUp);
document.addEventListener('keydown', e => { if ((e.code === 'Space' || e.code === 'Enter') && S.phase === 'heat') { e.preventDefault(); if (!e.repeat) heatInput(true); } });
document.addEventListener('keyup', e => { if ((e.code === 'Space' || e.code === 'Enter') && S.phase === 'heat') heatInput(false); });
