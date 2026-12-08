/* 図鑑の写真：皿を斜め上から撮って、料理がいっぱいに入る正方形の JPEG にする
   本物の画面（#gl）に写真用のカメラで1回描いてすぐ切り取り、もとのカメラで描き直す（同じ処理の中なので画面には出ない） */
const PHOTO_PX = 192;
function snapDish(g) {
  if (!HAS3D || !g) return null;
  const hid = parts.filter(p => p.s.visible);
  try {
    const cv = renderer.domElement, W = cv.width, H = cv.height;
    g.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(g), sp = box.getBoundingSphere(new THREE.Sphere());
    const pc = new THREE.PerspectiveCamera(camera.fov, W / H, .1, 200);
    const half = Math.atan(Math.tan(pc.fov * Math.PI / 360) * Math.min(W, H) / H);   // 画面の短い辺の半分の画角
    pc.position.copy(sp.center).addScaledVector(V3(0, 1.25, 1).normalize(), sp.radius / Math.sin(half));
    pc.lookAt(sp.center); pc.updateMatrixWorld(true);
    // 料理の形（頂点）を画面に写して、写った範囲だけを正方形に切り取る（多い物は間引いて全部で約3万点）
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, total = 0;
    g.traverse(o => { if (o.isMesh && o.geometry.attributes.position) total += o.geometry.attributes.position.count; });
    const stride = Math.max(1, Math.ceil(total / 30000)), v = new THREE.Vector3();
    g.traverse(o => {
      if (!o.isMesh || !o.visible || !o.geometry.attributes.position) return;
      const pos = o.geometry.attributes.position;
      for (let i = 0; i < pos.count; i += stride) {
        v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).project(pc);
        const X = (v.x + 1) / 2 * W, Y = (1 - v.y) / 2 * H;
        if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
      }
    });
    if (!isFinite(x0)) { x0 = 0; x1 = W; y0 = 0; y1 = H; }
    const side = Math.min(W, H, Math.max(x1 - x0, y1 - y0) * 1.04);
    const sx = clamp((x0 + x1) / 2 - side / 2, 0, W - side), sy = clamp((y0 + y1) / 2 - side / 2, 0, H - side);
    hid.forEach(p => { p.s.visible = false; });
    renderer.shadowMap.needsUpdate = true;   // 影はふだん動いたときだけ描きなおすので、写真の前に必ず描く
    renderer.render(scene, pc);
    const c = document.createElement('canvas'); c.width = c.height = PHOTO_PX;
    c.getContext('2d').drawImage(cv, sx, sy, side, side, 0, 0, PHOTO_PX, PHOTO_PX);
    return c.toDataURL('image/jpeg', .8);
  } catch (e) { console.error(e); return null; }
  finally { hid.forEach(p => { p.s.visible = true; }); try { renderer.render(scene, camera); } catch (e) {} }
}

// 写真がない記録（前の版から引きついだ料理・3Dなしで作った料理）は、その材料と調理法で料理を組み立てて撮る
function photoOfRecord(key) {
  if (!HAS3D) return null;
  const e = bookEntry(key); if (!e) return null;
  const d = key.startsWith('d:') ? DISHES.find(x => x.n === key.slice(2)) : null;
  const picks = d ? d.ing : e.picks, m = d ? d.m : e.m;
  if (!picks || !m) return null;
  let g;
  try { g = buildDish({mt:matchDish(picks, m, {}), m, picks:picks.slice(), prep:{}, evs:[], fw:''}); } catch (err) { console.error(err); return null; }
  g.position.set(PLATE[0], PLATE[1], PLATE[2]); scene.add(g);
  const dv = dishObj && dishObj.visible, sv = soot.visible;
  if (dishObj) dishObj.visible = false; soot.visible = m === 'baku';
  const p = snapDish(g);
  scene.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); });
  if (dishObj) dishObj.visible = dv; soot.visible = sv;
  try { renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera); } catch (err) {}
  return p;
}
