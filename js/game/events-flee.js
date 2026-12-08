/* 逃げる事件：約3秒のうちにタップ（3Dなしは「取り戻す」ボタン）で戻る。戻せなければ逃げられる。点数は変えない */
const EV_FLEE = 3, EV_WALK = new Set(['長靴', '恐竜のたまご']);
/* 揚げるは、ほかの物が油の中で揚がっているあいだに取り戻すので、ゆっくり逃げる（2026-12-08、「逃げる食材をより防ぎやすく」）：
   逃げる時間を長く、歩く速さをおそく、さわれる範囲を広く。逃げているあいだは揚がる速さも落とす（heat-loop.js の FRY_FLEE） */
const fleeTime = () => S.m === 'ageru' ? 4.5 : EV_FLEE;
const fleeSpeed = () => S.m === 'ageru' ? 1.1 : 1.7;
const fleeReach = () => S.m === 'ageru' ? 95 : 70;
const fleeing = () => (S.ev || []).some(x => x.st === 'flee');
function evFlee(ev) {
  if (S.m === 'yaku') { S.inPot[ev.i] = false; S.evHold = Math.max(S.evHold, EV_FLEE); }
  if (HAS3D) { const o = vis(ev.n); killTween(o); ev.from = o.position.clone(); const a = Math.random() < .5 ? -1 : 1; ev.dir = V3(a, 0, .6).normalize(); }
  const b = $('#evBack'); b.hidden = HAS3D; b.textContent = `${ev.n}を取り戻す`;
  setHeatUI();
}
function evFleeMove(dt) {   // updEv から：逃げている物を動かす
  for (const ev of S.ev || []) {
    if (ev.st !== 'flee' || !ev.from) continue;
    const o = vis(ev.n), t = ev.t, walk = EV_WALK.has(ev.n);
    const px = o.position.x, pz = o.position.z;
    o.position.copy(ev.from).addScaledVector(ev.dir, t * fleeSpeed());
    // 画面（3Dの見える所）の端まで来たら、そこで足踏み：スマホはカメラが寄っているので、出ていくとタップできない（2026-12-08）
    if (t > .05) { const r = region(), p = screenOf(o.position.clone().add(V3(0, .8, 0))); if (p[0] < r.x + 45 || p[0] > r.x + r.w - 45 || p[1] > r.y + r.h - 40) { o.position.x = px; o.position.z = pz; } }
    o.position.y = ev.from.y + (walk ? Math.abs(Math.sin(t * 10)) * .35 : Math.min(t, 1.2) * 1.5 + Math.sin(t * 4) * .15);
    o.rotation.z = walk ? Math.sin(t * 10) * .15 : Math.sin(t * 3) * .2;
  }
}
function evTap(i) {
  const ev = S.ev && S.ev.find(x => x.i === i && x.st === 'flee');
  if (!ev) return false;
  ev.st = 'done'; ev.fled = false;
  if (S.m === 'yaku') {
    S.evHold = 0;
    if (HAS3D) { const v = VSLOT.yaku[Math.max(0, S.sol.indexOf(i))]; const o = vis(ev.n); o.rotation.z = 0; tween(o, [B1[0] + v[0], B1[1] + v[1], B1[2] + v[2]], .62, .4, 1.5, 0, () => { S.inPot[i] = true; }); }
    else S.inPot[i] = true;
  } else if (HAS3D) { const o = vis(ev.n); o.rotation.z = 0; tween(o, TRAY[i], .7, .4, 1.5); }
  $('#evBack').hidden = true; popText('取り戻した！'); sfx('pop'); setHeatUI();
  return true;
}
function evLost(ev) {
  ev.st = 'done'; ev.fled = true; if (!S.fled.includes(ev.i)) S.fled.push(ev.i);
  if (S.m === 'yaku') S.evHold = 0;
  if (HAS3D) vis(ev.n).visible = false;
  $('#evBack').hidden = true; popText(`${ev.n}に逃げられた…`); sfx('ev', {s:'warp'}); setHeatUI();
}
function evNear(x, y) {   // 3D：画面上で約70px以内にいる、逃げている物
  for (const ev of S.ev || []) {
    if (ev.st !== 'flee') continue;
    const p = screenOf(vis(ev.n).position.clone().add(V3(0, .8, 0)));
    if (Math.hypot(p[0] - x, p[1] - y) < fleeReach()) return ev;
  }
  return null;
}
function evTapAt(x, y) { const ev = evNear(x, y); return ev ? evTap(ev.i) : false; }
/* 結果へ渡す：起きた事件を起きた順に */
const evFired = () => (S.ev || []).filter(x => x.st !== 'wait').sort((a, b) => a.ft - b.ft).map(x => ({n:x.n, w:x.e.w, wf:x.e.wf, fled:x.fled, L:x.e.L, dish:x.e.dish}));
function evServe(r, g) {   // 爆破の皿：drop＝上から落ちてくる、stick＝突き立つ、shell＝殻だけ、intact＝無傷で立つ
  for (const e of r.evs || []) {
    if (!e.dish || e.dish === 'gone') continue;
    let c;
    if (e.dish === 'shell') { c = sliceModel(e.n, 2, 1, .9); c.scale.setScalar(.75); c.position.set(.4, .05, .2); c.rotation.set(0, .5, .35); }
    else { c = inst(e.n).clone(); c.visible = true; }
    if (e.dish === 'drop') { c.scale.setScalar(.8); c.rotation.set(0, .6, 1.4); c.position.set(.3, 9, -.1); tween(c, [.3, .25, -.1], .8, .5, 0, 1.3); }
    if (e.dish === 'stick') { c.scale.setScalar(.95); c.rotation.set(0, .4, -1.35); c.position.set(.2, 1.1, 0); }
    if (e.dish === 'intact') { c.scale.setScalar(.85); c.position.set(0, .05, 0); }
    g.add(c);
  }
}
$('#evBack').onclick = () => { const ev = (S.ev || []).find(x => x.st === 'flee'); if (ev) evTap(ev.i); };
function evEnd() { for (const ev of S.ev || []) if (ev.st === 'flee') evLost(ev); }   // 結果に進むとき、まだ逃げている物は逃げられたことにする
function fryAway(i) { return S.fled.includes(i) || (S.ev || []).some(x => x.i === i && x.st === 'flee'); }
function batterBlob(k, t = k) {   // k＝揚げる番、t＝置き場のトレー（調味料の瓶か、逃げた物の場所）
  const home = [TRAY[t][0], TRAY[t][1], TRAY[t][2] + 1.15];   // 調味料の瓶（TRAY[t]）と重ならないよう手前に
  if (HAS3D && !S.batter[k]) { const b = mesh(displace(sph(.7, 20, 14), .12, 2.5, k), M('#f1e2bc', .7)); const w = new THREE.Group(); w.add(b); b.position.y = .5; w.position.set(home[0], home[1] + .1, home[2]); w.scale.setScalar(.8); scene.add(w); S.batter[k] = w; S.liq.push(w); }
  return {obj:HAS3D ? S.batter[k] : null, name:'天ぷらの衣', home};
}
