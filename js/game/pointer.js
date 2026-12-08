/* ================= pointer on 3D ================= */
const ray = typeof THREE !== 'undefined' ? new THREE.Raycaster() : null;
let downAt = null, evTapped = false;
$('#gl').addEventListener('pointerdown', e => {
  downAt = {x:e.clientX, y:e.clientY, t:performance.now()};
  if (S.phase === 'heat') { evTapped = false; if (!(HAS3D && evNear(e.clientX, e.clientY))) gDown(e); }   // 逃げている物へのタップは調理の操作にしない
});
$('#gl').addEventListener('pointerup', e => {
  if (S.phase === 'heat') { if (downAt && HAS3D && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) <= 12) evTapped = evTapAt(e.clientX, e.clientY); downAt = null; return; }
  if (!downAt || (S.phase !== 'pick' && S.phase !== 'prep') || !HAS3D) return;
  const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y); downAt = null;
  if (moved > 12) return;
  const nd = new THREE.Vector2(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(nd, camera);
  const picked = S.picks.map(vis);
  if (S.phase === 'prep') { const hp = ray.intersectObjects(picked, true)[0]; if (hp && !toolAnim) { let o = hp.object; while (o && !o.userData.name) o = o.parent; const i = o ? S.picks.indexOf(o.userData.name) : -1; if (i >= 0) { S.prepSel = i; renderPrep(); } } return; }
  const h1 = ray.intersectObjects(picked, true)[0];
  if (h1) { let o = h1.object; while (o && !o.userData.name) o = o.parent; if (o) { togglePick(o.userData.name); return; } }
  const h2 = ray.intersectObjects(hitboxes, false).find(h => h.object.userData.name);
  if (h2 && !S.picks.includes(h2.object.userData.name)) togglePick(h2.object.userData.name);
});
