/* 料理を組み立てて出す buildDish・結果画面 showResult */
function buildDish(r) {
  const mt = r.mt; let g;
  const prep = r.prep || {};
  const vp = r.vpicks ? (r.vpicks.length ? r.vpicks : ['小麦粉']) : r.picks;   // 逃げた物は皿に出さない（全部逃げたら衣だけ）
  const special = (r.evs || []).filter(e => e.dish && e.dish !== 'gone').map(e => e.n);
  const bakuDish = mt.d && mt.d.m === 'baku' && DISH[mt.d.n];   // 爆破で作る料理は、吹き飛ばさずに盛りつける
  if (r.m === 'baku' && !bakuDish) { g = blastDish(vp.filter(x => !special.includes(x)).length ? vp.filter(x => !special.includes(x)) : vp, prep); evServe(r, g); }
  else if (mt.kind === 'exact') { g = DISH[mt.d.n](); applyPrepDish(g, mt.d, vp, prep); if (r.m === 'baku') evServe(r, g); }
  else if ((mt.kind === 'near' || mt.kind === 'near-odd') && DISH[mt.d.n]) { g = DISH[mt.d.n](); applyPrepDish(g, mt.d, vp, prep); if (vp.includes(mt.extra)) addExtra(g, mt.extra, prep, r.m === 'baku' ? 'yaku' : r.m); if (r.m === 'baku') evServe(r, g); }
  else g = genericDish(vp, r.m === 'baku' ? 'yaku' : r.m, prep);
  const kind = r.fw === '炭化した' ? 'char' : r.fw === '黒焦げの' ? 'burnt' : r.fw === '生焼けの' ? 'raw' : null;
  if (kind) treat(g, kind);
  fledTrace(g, r);   // 逃げた物は皿から消して、跡を残す
  return g;
}
/* 軽くする：皿に出す料理は、同じ材質の部品を1つの形にまとめて描く回数を減らす（キャベツの千切り80本が1回になる）。
   切った物（clipping）・すけている物・材質が複数の物・動かしている物・子のある物はそのまま */
function mergeDish(g, keyOf) {   // keyOf：まとめる組の決め方（なければ同じ材質どうし）
  g.updateMatrixWorld(true);
  const inv = g.matrixWorld.clone().invert(), moving = new Set(tweens.map(w => w.obj)), groups = new Map();
  const OK_ATTR = a => a === 'position' || a === 'normal' || a === 'uv';
  g.traverse(o => {
    if (!o.isMesh || !o.visible || o.children.length || Array.isArray(o.material)) return;
    const m = o.material, ge = o.geometry;
    if (m.transparent || (m.clippingPlanes && m.clippingPlanes.length) || !ge.attributes.position || !ge.attributes.normal || Object.keys(ge.attributes).some(a => !OK_ATTR(a)) || Object.keys(ge.morphAttributes || {}).length) return;
    for (let p = o; p && p !== g; p = p.parent) if (moving.has(p) || !p.visible) return;
    const key = keyOf ? keyOf(o) : m;
    if (!groups.has(key)) groups.set(key, []); groups.get(key).push(o);
  });
  for (const list of groups.values()) {
    if (list.length < 2) continue;
    const m = list[0].material;
    const uv = list.every(o => o.geometry.attributes.uv), parts = [];
    for (const o of list) {
      const mx = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld);
      if (mx.determinant() <= 0) continue;   // 裏返しの物（負の大きさ）は面の向きが変わるのでまとめない
      const ge = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); ge.applyMatrix4(mx); parts.push([o, ge]);
    }
    if (parts.length < 2) { parts.forEach(([, ge]) => ge.dispose()); continue; }
    let n = 0; for (const [, ge] of parts) n += ge.attributes.position.count;
    const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = uv ? new Float32Array(n * 2) : null; let k = 0;
    for (const [o, ge] of parts) { P.set(ge.attributes.position.array, k * 3); N.set(ge.attributes.normal.array, k * 3); if (U) U.set(ge.attributes.uv.array, k * 2); k += ge.attributes.position.count; ge.dispose(); o.parent.remove(o); }
    const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(P, 3)); out.setAttribute('normal', new THREE.BufferAttribute(N, 3)); if (U) out.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    out.computeBoundingSphere();
    const mm = new THREE.Mesh(out, m); mm.castShadow = parts.some(([o]) => o.castShadow); mm.receiveShadow = parts.some(([o]) => o.receiveShadow); g.add(mm);
  }
  return g;
}
function dropDish(d) { if (!d) return; scene.remove(d); d.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }   // 形のデータも捨てる（何回も作るとたまっていくので）
let dishObj = null;
function serveDish(r) {
  if (!HAS3D) return;
  S.cooking = false; evClear();
  if (dishObj) { dropDish(dishObj); dishObj = null; }
  soot.visible = r.m === 'baku';
  r.picks.forEach((n, i) => tween(vis(n), [PLATE[0], 3.4, PLATE[2]], .0001, .7, 1.6, i * .08));
  clearLiquids(); S.pours = [];
  let g; try { g = buildDish(r); } catch (e) { console.error(e); g = genericDish(r.vpicks && r.vpicks.length ? r.vpicks : r.picks, r.m === 'baku' ? 'yaku' : r.m, r.prep || {}); }
  try { mergeDish(g); } catch (e) { console.error(e); }
  g.position.set(PLATE[0], PLATE[1], PLATE[2]); g.rotation.y = rr(-.15, .15); g.scale.setScalar(.0001); scene.add(g); dishObj = g;
  tween(g, [PLATE[0], PLATE[1], PLATE[2]], 1, .45, 0, .75, () => {
    // 図鑑の写真：最高点を更新したとき（まだ写真がない料理も）、湯気を出す前に撮る
    if (r.rec && g === dishObj && (r.rec.best || !loadPhoto(r.rec.key))) { const p = snapDish(g); if (p) savePhoto(r.rec.key, p); }
    for (let i = 0; i < 16; i++) spawn(r.m === 'baku' ? 'smoke' : 'steam', V3(PLATE[0] + rv(3.5), 1, PLATE[2] + rv(2.5)), V3(rv(.6), 1.5, rv(.6)), 1, 1.4); });
}
function showResult() {
  evEnd();
  const r = evaluate(S.picks, S.m, S.taps, S.prep, evFired()); S.res = r;
  r.rec = recordDish(r);
  const bn = $('#bookNew'); bn.hidden = !r.rec.best; bn.textContent = r.rec.isNew ? '図鑑に記録' : '図鑑の最高点を更新';
  const nm = $('#dname'); nm.textContent = r.name;
  const L = r.name.length;
  nm.style.fontSize = (L <= 8 ? 32 : L <= 13 ? 27 : L <= 20 ? 22 : L <= 26 ? 18 : 16) + 'px';
  $('#brk').textContent = `相性 ${r.aff} ＋ 腕前 ${r.skill}`;
  $('#stamp').textContent = r.title;
  $('#judges').innerHTML = r.J.map(j => `<li><span class="face ${j.k}">${faceSvg(j.k, EXPR[j.mk])}</span><div><div class="jn">${j.label}</div><p class="jc">${j.line}</p></div><span class="mk m${j.mk}" aria-label="評価">${MARKS[j.mk]}</span></li>`).join('');
  const url = GAME_URL || (/^https?:/.test(location.protocol) ? location.href.split('#')[0] : '');
  const text = `『${r.name}』を作った！${r.total}点 称号：${r.title} #なんでもクッキング`;
  $('#share').href = 'https://x.com/intent/post?text=' + encodeURIComponent(text) + (url ? '&url=' + encodeURIComponent(url) : '');
  updFound();
  serveDish(r); sfx('serve', {at:HAS3D ? 1.1 : .1});
  startTaste(r);
}
