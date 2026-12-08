/* 事件の見た目 */
/* 見た目の部品。S.evv[番号] = {fx, t, dur, n}。ずれ・大きさは evPose で毎フレーム足し直す */
const FALLCOL = {snow:'#ffffff', coin:'#e8b830', paper:'#f4f1ea', rock:'#5a4a40', spore:'#b48ad8'};
const EV_DUR = 2.6;
let evLight = null;
function evFx(ev) {
  S.evv[ev.i] = {fx:ev.e.fx, t:0, dur:EV_DUR, n:ev.n};
  if (!HAS3D) return;
  for (const [k, v] of ev.e.fx) {
    if (k === 'multiply') evMultiply(ev.n, v);
    if (k === 'crack') evCrack(ev.i, ev.n);
  }
}
function evMultiply(n, v) {   // 小さな複製が上から鍋へ降ってくる（S.liq に入れて clearLiquids で片づく）
  const cnt = Math.round(2 * v) + 1;
  for (let j = 0; j < cnt; j++) {
    const c = inst(n).clone(); c.scale.setScalar(.0001); c.position.set(B1[0] + rv(3), 6, B1[2] + rv(2)); c.visible = true;
    scene.add(c); S.liq.push(c);
    tween(c, [B1[0] + rv(2.2), B1[1] + .45, B1[2] + rv(1.6)], .38, .6, 2, j * .12);
  }
}
function evCrack(i, n) {   // 割れる：本物を隠して、2つに切った物を見せる
  const o = vis(n), g = sliceModel(n, 2, 1, .5);
  g.position.copy(o.position); g.scale.copy(o.scale); g.rotation.copy(o.rotation);
  scene.add(g); S.liq.push(g); o.visible = false; S.evv[i].crackG = g;
}
function evPose(o, off, sc) {
  const u = o.userData;
  if (u.evSet && o.position.equals(u.evSet)) o.position.sub(u.evOff);       // ほかから動かされていなければ、前のずれを外す
  if (u.evSc && Math.abs(o.scale.x - u.evScSet) < 1e-9) o.scale.multiplyScalar(1 / u.evSc);
  o.position.add(off); o.scale.multiplyScalar(sc);
  u.evOff = off.clone(); u.evSet = o.position.clone(); u.evSc = sc; u.evScSet = o.scale.x;
}
function updEv(dt) {
  if (!S.evv || !HAS3D) return;
  evFleeMove(dt);
  let glowI = 0, glowPos = null, glowCol = '#ffd27a';
  for (const i in S.evv) {
    const v = S.evv[i]; v.t += dt;
    const o = vis(v.n), on = v.t < v.dur, env = on ? Math.sin(Math.PI * v.t / v.dur) : 0, rise = Math.min(1, env * 2.5);
    const off = V3(0, 0, 0); let sc = 1;
    if (on) for (const [k, a] of v.fx) {
      if (k === 'float') off.y += env * .8 * a;
      else if (k === 'hop') off.y += Math.abs(Math.sin(v.t * 9)) * .5 * a * rise;
      else if (k === 'shake') { off.x += rv(.12 * a) * rise; off.z += rv(.12 * a) * rise; }
      else if (k === 'swell' || k === 'shrink') sc *= 1 + (a - 1) * rise;
      else if (k === 'glow') { glowI = Math.max(glowI, a * 3 * env); glowPos = o.position; if (Math.random() < dt * 9 * a * rise) spawn('spark', o.position.clone().add(V3(rv(1.2), .5 + Math.random() * .6, rv(1.2))), V3(rv(.6), 1.2, rv(.6)), .45, .6); }
      else if (k === 'smoke') { glowCol = a; if (Math.random() < dt * 10 * rise) spawn('smoke', o.position.clone().add(V3(rv(.8), 1, rv(.8))), V3(rv(.4), 1.4, rv(.4)), .9, 1.8, a); }
      else if (k === 'fall') { for (let r = dt * 24 * rise; r > 0; r--) if (Math.random() < r) spawn(a, V3(B1[0] + rv(4.5), 6.5, B1[2] + rv(3)), V3(rv(.4), a === 'spore' ? -1.2 : -3.5, rv(.4)), a === 'paper' ? .65 : a === 'spore' ? .35 : .45, 2); }
      else if (k === 'liquid' && curTool && curTool.children[1] && (S.m === 'niru' || S.m === 'ageru')) curTool.children[1].material.color.lerp(LIN(a), Math.min(1, dt * 1.5));
    }
    evPose(o, off, sc);
    if (v.crackG) {
      v.crackG.position.copy(o.position); v.crackG.scale.copy(o.scale);
      v.crackG.children.forEach((p, j) => { p.position.x = (j - .5) * (.5 + env * .8); });
      if (!on) { scene.remove(v.crackG); v.crackG = null; o.visible = true; }
    }
  }
  if (evLight) { evLight.intensity = glowI; if (glowPos) { evLight.position.copy(glowPos).add(V3(0, 1.2, 0)); evLight.color.copy(LIN(glowCol)); } }
}
function evClear() {   // 事件の見た目を全部もとに戻す
  if (S.evv && HAS3D) for (const i in S.evv) {
    const v = S.evv[i], o = vis(v.n);
    if (v.crackG) scene.remove(v.crackG);
    evPose(o, V3(0, 0, 0), 1); o.visible = !(S.fled || []).includes(+i);
    delete o.userData.evSet; delete o.userData.evOff; delete o.userData.evSc; delete o.userData.evScSet;
  }
  S.evv = {}; if (evLight) evLight.intensity = 0;
}
