/* ================= main ================= */
let last = performance.now(), sndFrame = 0, manual = false;   // manual：テストが調理の時間を手で進めるとき
/* 軽くするしくみ（2026-12-08）：
   ・動いている物があるときだけ毎フレーム描く。止まっているときは10フレームに1回（タイトルのカメラのゆれは2フレームに1回）
   ・影は物が動いたときだけ描きなおす（カメラだけ動くときや湯気だけのときは前の影のまま）
   ・描く細かさ（pixel ratio）は画面の大きさで決める：画素が約160万までの細かさ（最低1.5・最大2.5）。
     PCは今までどおり1.5、スマホ（390x844・3倍）は2.2くらい（2026-12-08「スマホだと画質が悪すぎる」。前は1.5→重いと1まで下がっていた）。
     重い端末ではフレームの間隔を見て下げるが、細かい画面では1.5より下げない
   ・食材のモデルは、今の棚の分だけ先に作り、残りはひまなフレームに1つずつ作る */
let lastInput = -1e9, idleN = 0, buildQ = [];
const DPR_RAW = devicePixelRatio || 1;
const Q = {dpr:Math.min(DPR_RAW, Math.min(2.5, Math.max(1.5, Math.sqrt(1.6e6 / (innerWidth * innerHeight))))), min:Math.min(DPR_RAW, 1.5), acc:0, n:0};
const poke = () => { lastInput = performance.now(); };
for (const k of ['pointerdown', 'pointerup', 'keydown', 'wheel']) addEventListener(k, poke, {capture:true, passive:true});
addEventListener('pointermove', e => { if (e.buttons) poke(); }, {capture:true, passive:true});
function adaptQuality(raw) {   // 動いている場面のフレーム間隔の平均が 1/42 秒より長ければ、細かさを0.25下げる
  if (raw > .2) return;   // タブの切りかえなどの止まりは数えない
  Q.acc += raw; if (++Q.n < 90) return;
  const avg = Q.acc / Q.n; Q.acc = Q.n = 0;
  if (avg > 1 / 42 && Q.dpr > Q.min) { Q.dpr = Math.max(Q.min, Q.dpr - .25); renderer.setPixelRatio(Q.dpr); renderer.setSize(innerWidth, innerHeight, false); }
}
/* 絵の具の準備（シェーダーの組み立て）を、はじめて切ったときでなくタイトルのひまなときに済ませておく。
   見えていない道具（包丁・おたま等）と切り口の材質もここで組み立てる */
function precompile() {
  if (!HAS3D) return;
  try { const d = new THREE.Mesh(new THREE.BoxGeometry(.01, .01, .01), capMat(new THREE.Color(1, 1, 1))); d.visible = false; scene.add(d); renderer.compile(scene, camera); scene.remove(d); d.geometry.dispose(); } catch (e) { console.error(e); }
}
function frame(now) {
  const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now; T += dt;
  if (!manual) { loopHeat(dt); sndHeat(dt); }
  if (++sndFrame % 20 === 0) placeSnd();
  if (HAS3D) {
    updateTool(dt); updateTweens(dt); updateParts(dt); updateFx(dt); updateCam(dt);
    const moving = tweens.length > 0 || !!toolAnim || S.phase === 'heat' || flashLight.intensity > .02;
    const input = now - lastInput < 700, view = cam.k < 1 || cam.shake > 0 || parts.length > 0;
    const sway = cam.shot === 'title' && S.phase === 'title';
    const fallback = ++idleN >= 10;
    if (moving || input || view || fallback || (sway && sndFrame % 2 === 0)) {
      idleN = 0;
      const heatOnly = S.phase === 'heat' && !tweens.length && !toolAnim;   // 調理中のゆれだけのときは、影は2フレームに1回
      renderer.shadowMap.needsUpdate = (moving || input || fallback) && !(heatOnly && sndFrame % 2);
      renderer.render(scene, camera);
      if (moving || view) adaptQuality(raw);
    }
    if (buildQ.length && !moving && !input) inst(buildQ.shift());
  }
  requestAnimationFrame(frame);
}
addEventListener('resize', () => { placeSnd(); poke(); if (HAS3D) { renderer.setSize(innerWidth, innerHeight, false); setShot(cam.shot, true); } });
WIDE.addEventListener && WIDE.addEventListener('change', () => setShot(cam.shot, true));

const ready = (async () => {
  try { await Promise.race([document.fonts.load(`800 34px ${FONT}`), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
  if (HAS3D) {
    try {
      const t0 = performance.now(); initGL(); const t1 = performance.now();
      puffTex = ctex(64, 64, (g, w, h) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
      dotTex = ctex(32, 32, g => { g.fillStyle = '#fff'; g.beginPath(); g.arc(16, 16, 12, 0, 6.283); g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2.5; g.stroke(); });
      for (const n of ING_BY_CAT[S.cat]) inst(n); const t2 = performance.now();
      buildQ = ALL.filter(n => !INST[n]);   // 残りの食材はひまなフレームに作る
      buildTools();
      showShelf(S.cat);
      setShot('title', true);
      window.__ncBootMs = `gl=${(t1 - t0) | 0} models=${(t2 - t1) | 0} total=${(performance.now() - t0) | 0} at=${performance.now() | 0}`;
      setTimeout(() => { if (!Object.keys(THUMBS).length) makeThumbs(); }, 400);   // 道具の絵はタイトルが出てから
      setTimeout(precompile, 900);
    } catch (e) { console.error(e); HAS3D = false; }
  }
  if (!HAS3D) {
    $('#loadmsg').textContent = 'このブラウザでは3Dが使えないため、文字だけで遊べます';
    $('#fb').hidden = false; $('#pickHint').textContent = '材料を3つタップしてえらぶ';
    document.body.style.background = '#ffcf3a';
  }
  $('#loading').hidden = true;
  placeSnd();
  requestAnimationFrame(frame);
})();

function flush() { for (let n = 0; n < 3; n++) { for (const w of tweens) w.t = w.dur; updateTweens(0); } if (cam.tp) { cam.pos.copy(cam.tp); cam.tgt.copy(cam.tt); cam.k = 1; } }
window.NC = {get book() { return book; }, recordDish, openBook, snapDish, photoOfRecord, fillOnePhoto, PREP_PARTS, DISH, pauseTaste:() => { tasteTimers.forEach(clearTimeout); tasteTimers = []; }, endTaste, flush, renderPrep, setPrep, prepFactor, buildDish, genericDish, cam, getScene:() => scene, getCamera:() => camera, getRenderer:() => renderer,evaluate, matchDish, DISHES, ALL, S, go, renderPick, renderMethod, startHeat, showResult, heatInput, loopHeat, updatePours, togglePick, layoutBoard, ready, setShot, isOdd, EVT, EV_FX, EV_G, EV_SND, setManual:v => { manual = v; }, ev:{plan:evPlan, tick:evTick, fire:evFire, J:evJ, tap:evTap, state:() => S.ev, fx:(n, m) => { const ev = {n, i:S.picks.indexOf(n), m, e:EVT[n][m], at:0, st:'wait', fled:false, t:0, ft:-1, round:-1}; S.ev.push(ev); evFire(ev); }, screen:i => screenOf(vis(S.picks[i]).position.clone().add(V3(0, .8, 0)))}, oil:() => curTool && curTool.children[1] ? '#' + curTool.children[1].material.color.clone().convertLinearToSRGB().getHexString() : '', partsCount:() => parts.length, fryInfo, fryN, fxStep:dt => { updateTweens(dt); updateParts(dt); updateFx(dt); }, vis, B1, snd:{sfx, initBus, ambStart, ambStop, sndHeat, sndPhase, bgmNote, unlock, BGM, get AC() { return AC; }, get BGB() { return BGB; }}};
