/* ================= camera ================= */
// n：スマホの縦長（WIDE でない）ときに hw・hh にかける寄り具合（2026-12-08「スマホだと少し遠め」）。縦長は横幅に合わせて引くので遠くなりやすい
const SHOTS = {
  title:{t:[-1, 5.6, -1], d:[0, .3, 1], hw:16.5, hh:8},
  pick:{t:[-12, 6.5, -1], d:[0, .14, 1], hw:6.8, hh:6.9},
  prep:{t:[-12, .9, 1.7], d:[0, 1, 1], hw:5.4, hh:2.9, n:.8},
  method:{t:[7.8, 1.6, 0], d:[-.12, .6, 1], hw:7.6, hh:4, n:.88},
  heat:{t:[B1[0] - .6, 1.6, B1[2] + .3], d:[0, .85, 1], hw:4.4, hh:3, n:.72},
  heatA:{t:[7.2, 1.5, .5], d:[0, .9, 1], hw:5.3, hh:3.1, n:.74},
  result:{t:[PLATE[0], .7, PLATE[2]], d:[0, 1.25, 1], hw:2.55, hh:2.1, n:.88},
  taste:{t:[PLATE[0], .7, PLATE[2]], d:[0, 1.1, 1], hw:2.9, hh:2.2, n:.85}
};
SHOTS.book = SHOTS.title;   // 図鑑を開いているあいだは、うしろにタイトルと同じ台所
const cam = {pos:null, tgt:null, fp:null, ft:null, tp:null, tt:null, k:1, shot:'title', shake:0};
function region() {
  const ih = innerHeight, iw = innerWidth;
  if (WIDE.matches) return {x:480, y:0, w:iw - 480, h:ih};
  const scr = document.querySelector('.scr:not([hidden])');
  const st = scr && scr.querySelector('.stage');
  if (!st) return {x:0, y:0, w:iw, h:ih};
  const b = st.getBoundingClientRect();
  if (b.height < 60 || b.width < 60) return {x:0, y:0, w:iw, h:ih};
  return {x:b.left, y:b.top, w:b.width, h:b.height};
}
function setShot(name, instant) {
  cam.shot = name;
  if (!HAS3D) return;
  const r = region(), iw = innerWidth, ih = innerHeight;
  camera.aspect = iw / ih;
  camera.setViewOffset(iw, ih, iw / 2 - (r.x + r.w / 2), ih / 2 - (r.y + r.h / 2), iw, ih);
  camera.updateProjectionMatrix();
  const sh = SHOTS[name]; if (!sh) return;   // 表にない名前（テストの撮影用）はカメラを動かさない
  const tanV = Math.tan(camera.fov * Math.PI / 360);
  const z = WIDE.matches ? 1 : (sh.n || 1);
  const d = z * Math.max(sh.hh / (tanV * r.h / ih), sh.hw / (tanV * r.w / ih));
  const dir = V3(sh.d[0], sh.d[1], sh.d[2]).normalize();
  cam.tt = V3(sh.t[0], sh.t[1], sh.t[2]); cam.tp = cam.tt.clone().addScaledVector(dir, d);
  if (instant || !cam.pos) { cam.pos = cam.tp.clone(); cam.tgt = cam.tt.clone(); cam.k = 1; }
  else { cam.fp = cam.pos.clone(); cam.ft = cam.tgt.clone(); cam.k = 0; }
}
function updateCam(dt) {
  if (cam.k < 1) { cam.k = Math.min(1, cam.k + dt / 1.1); const e = ease(cam.k); cam.pos.lerpVectors(cam.fp, cam.tp, e); cam.tgt.lerpVectors(cam.ft, cam.tt, e); }
  camera.position.copy(cam.pos);
  if (cam.shot === 'title' && cam.k >= 1) { const a = Math.sin(T * .22) * .1; const off = cam.pos.clone().sub(cam.tgt); off.applyAxisAngle(V3(0, 1, 0), a); camera.position.copy(cam.tgt).add(off); }
  if (cam.shake > 0) { cam.shake = Math.max(0, cam.shake - dt); const a = cam.shake * 1.2; camera.position.add(V3(rv(a), rv(a), rv(a))); }
  camera.lookAt(cam.tgt);
}
