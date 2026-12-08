/* ================= heat (調理ミニゲーム) ================= */
let curTool = null;
const GAME = {
  yaku:{title:'フライパンで焼く', meter:'焼き色', how:['フライパンを指で左右にゆすって焼く。下が焼けたら、上にはじいて裏返す', 'こっちの面も焼けたら、上にはじいて裏返す', 'いい色になったら、上にはじいてお皿へ'], lab:['生焼け', 'こんがり', '焦げ'], words:['生焼け！', '焦げた！']},
  niru:{title:'鍋で煮る', meter:'鍋の温度', how:['鍋の中を指でくるくるなぞって、おたまで混ぜる。混ぜないとふきこぼれ、混ぜすぎるとぬるくなる'], lab:['ぬるい', 'ことこと', 'ふきこぼれ'], words:['ぬるい！', 'ふきこぼれ！']},
  ageru:{title:'油で揚げる', meter:'油の温度', meter2:'揚げ色', how:['食材をまとめて指でつまんで油の上へ運び、170℃のときに離す（調味料は揚げない）', 'きつね色になった物から、上にスワイプして引き上げる（いちばん色づいた物が上がる）'], lab:['低温', '170℃', '高温'], lab2:['白っぽい', 'きつね色', '揚げすぎ'], words:['べちゃっ…', '揚げすぎ！']},
  baku:{title:'爆破する', meter:'威力', how:['起爆スイッチを連打して威力をためる。2秒ごとに緑で爆発させよう'], lab:['しける', 'ちょうどいい', '吹っ飛ぶ'], words:['しけった…', 'やりすぎ！']}
};
const ROUND = {niru:2.6, baku:2};
function setHeatUI() {
  const g = GAME[S.m], k = S.taps.length;
  let how = g.how[0], meter = g.meter, lab = g.lab;
  if (S.m === 'yaku') how = g.how[Math.min(k, 2)];
  if (S.m === 'ageru') { const fry = S.stage === 'fry'; how = g.how[fry ? 1 : 0]; meter = fry ? (S.lead >= 0 ? `${fryInfo(S.lead).name}の${g.meter2}` : g.meter2) : g.meter; if (fry) lab = g.lab2; }
  $('#htitle').textContent = g.title;
  const fl = (S.ev || []).find(x => x.st === 'flee');
  if (fl) how = HAS3D ? `逃げる${fl.n}をタップして取り戻そう！` : `「${fl.n}を取り戻す」を押そう！`;
  $('#ginfo').textContent = meter; $('#stop').textContent = how;
  ['#gl0', '#gl1', '#gl2'].forEach((q, i) => { $(q).textContent = lab[i]; });
  $('#left').textContent = S.m !== 'ageru' ? Math.max(0, 3 - k) : S.stage === 'fry' ? S.lifted.filter(x => !x).length : fryN();   // 揚げる＝まだ油の中にある物の数
  $('#tbar').hidden = !ROUND[S.m];
}
function startHeat() {
  evClear(); clearLiquids();
  const isS = n => !!SAUCE[n];
  S.sol = S.picks.map((n, i) => i).filter(i => !isS(S.picks[i])); S.sau = S.picks.map((n, i) => i).filter(i => isS(S.picks[i]));
  Object.assign(S, {fin:[false, false, false], pours:[], batter:[], taps:[], fails:0, frozen:1, busy:false, cooking:false, holding:false, inPot:[false, false, false], stage:'temp', rt:0, acc:[], flipT:-1, drop:0, dir:1, rate:prepFactor(), panX:0, panXs:0, kick:0, stirV:0, ladleA:0, swirl:0, dragging:false, plunge:0, fryPick:{}, fp:[0, 0, 0], fsp:[1, 1, 1], lifted:[false, false, false], lead:-1, evK:-1, liftCD:0, heatT:0, evClock:0, evGap:0, evDl:0, evHold:0, evFast:0, evJit:0, evJa:0, evRev:0, fled:[], evv:{}});
  S.p = {yaku:4, niru:30, ageru:10, baku:0}[S.m];
  evPlan();
  for (const mk of document.querySelectorAll('#gauge .mark, #gauge .fpin')) mk.remove();
  go('heat'); setHeatUI();
  if (S.m === 'baku') sfx('put', {at:.4}); else { sfx('clank', {at:.45}); sfx('ignite', {at:.6}); }
  if (S.m === 'ageru') setShot('heatA');
  if (!HAS3D) return;
  if (curTool) scene.remove(curTool);
  curTool = tool(S.m); scene.add(curTool);
  curTool.position.set(B1[0], 6, B1[2]); curTool.scale.setScalar(1); curTool.rotation.set(0, 0, 0);
  tween(curTool, B1, 1, .5);
  if (S.m === 'niru') curTool.children[1].material.color.copy(LIN('#c4883a'));
  if (S.m === 'ageru') curTool.children[1].material.color.copy(LIN('#d9a72e'));   // 事件で変わった油の色を戻す
  if (S.m === 'ageru') {
    S.cooking = true;
    if (!S.sol.length) fryInfo(0);   // 調味料だけのときは、揚げる物がないので衣のかたまりを1つ揚げる（調味料があっても固形の物があれば、その物だけを揚げる）
  } else {
    S.sol.forEach((i, j) => { const v = VSLOT[S.m][j]; const o = vis(S.picks[i]); o.rotation.set(0, rv(1), 0); tween(o, [B1[0] + v[0], B1[1] + v[1], B1[2] + v[2]], .62, .7, 2.5, .35 + j * .1, () => { S.inPot[i] = true; }); });
    S.cooking = true;
    S.pours = S.sau.map((i, j) => ({i, t:-(1.2 + j * 1.6), col:SAUCE[S.picks[i]][0], done:false}));
  }
  flame.visible = S.m !== 'baku';
}
function potPos(k) { const v = VSLOT[S.m][k % 3]; return [B1[0] + v[0], B1[1] + v[1], B1[2] + v[2]]; }
/* 揚げるは同時：k番（0〜fryN()-1）＝固形の食材 S.sol[k]。調味料は揚げない（瓶のままトレーに残る）。
   調味料だけのときは0番が衣のかたまり。逃げている・逃げられた物の番も衣のかたまり（入れた時点で S.fryPick に決める） */
function fryN() { return Math.max(1, S.sol ? S.sol.length : 0); }   // 油に入れる物の数（1〜3）
function fryInfo(k) {
  const ns = S.sol ? S.sol.length : 0;
  if (k < ns) {
    const i = S.sol[k], away = S.fryPick && S.fryPick[k] !== undefined ? S.fryPick[k] : fryAway(i);
    return away ? batterBlob(k, i) : {obj:HAS3D ? vis(S.picks[i]) : null, name:S.picks[i], home:TRAY[i]};
  }
  return batterBlob(k, S.sau && S.sau[k - ns] !== undefined ? S.sau[k - ns] : k);
}
function fryLeadUpd() {   // いちばん色づいている（まだ油の中の）物が、針と引き上げの相手
  let L = -1;
  for (let k = 0; k < 3; k++) if (!S.lifted[k] && (L < 0 || S.fp[k] > S.fp[L])) L = k;
  S.lead = L; if (L >= 0) S.p = S.fp[L];
}
function fryPinLabel(k) { const n = fryInfo(k).name; return n === '天ぷらの衣' ? '衣' : n.length <= 4 ? n : n.slice(0, 3); }
function updFryPins() {   // 揚げ色の針：油の中の物ひとつずつ（いちばん色づいた物は太く）
  const g = $('#gauge'); let ps = g.querySelectorAll('.fpin');
  if (!(S.m === 'ageru' && S.stage === 'fry' && S.phase === 'heat')) { ps.forEach(p => p.remove()); return; }
  if (!ps.length) { for (let k = 0; k < fryN(); k++) { const d = document.createElement('div'); d.className = 'fpin'; d.innerHTML = `<span>${fryPinLabel(k)}</span>`; g.appendChild(d); } ps = g.querySelectorAll('.fpin'); }
  ps.forEach((d, k) => { d.hidden = S.lifted[k]; d.style.left = S.fp[k] + '%'; d.firstChild.style.transform = `translateX(-${S.fp[k]}%)`; d.classList.toggle('lead', k === S.lead); });
}
function clearLiquids() { if (S.liq) for (const o of S.liq) scene && scene.remove(o); S.liq = []; if (pourStream) pourStream.visible = false; }
let pourStream = null;
function updatePours(dt) {
  if (!S.pours || !S.pours.length || !HAS3D) return;
  if (!pourStream) { pourStream = new THREE.Mesh(cyl(.06, .09, 1, 10), basic('#ffffff')); pourStream.castShadow = false; scene.add(pourStream); }
  pourStream.visible = false;
  for (const p of S.pours) {
    if (p.done) continue;
    p.t += dt; if (p.t < 0) continue;
    const o = vis(S.picks[p.i]), hold = [B1[0] - 1.5, B1[1] + 2.6, B1[2] + .2];
    if (!p.moving) { p.moving = true; tween(o, hold, .7, .4, .4); popText(`${S.picks[p.i]}を入れる`); }
    const a = p.t < .4 ? 0 : p.t < .7 ? (p.t - .4) / .3 * 2.1 : p.t < 1.6 ? 2.1 : Math.max(0, 2.1 - (p.t - 1.6) / .3 * 2.1);
    if (p.t > .4) { killTween(o); o.position.set(hold[0], hold[1], hold[2]); }
    o.rotation.set(0, 0, -a);
    if (p.t > .7 && p.t < 1.6) {
      const h = 1.75, top = V3(o.position.x + Math.sin(a) * h, o.position.y + Math.cos(a) * h, o.position.z), bot = V3(top.x + .1, B1[1] + .25, top.z);
      pourStream.visible = true; pourStream.material.color.copy(LIN(p.col));
      pourStream.position.copy(top).add(bot).multiplyScalar(.5); pourStream.scale.set(1, top.distanceTo(bot), 1);
      if (!p.liq) {
        sfx('pour');
        if (S.m === 'niru') p.liq = 'broth';
        else { const r = S.m === 'baku' ? 1.7 : 1.5; p.liq = mesh(displace(sph(r, 32, 16), r * .08, 1.2, p.i), M(p.col, .12), [B1[0], B1[1] + .16 + S.pours.indexOf(p) * .02, B1[2]], null, [.01, .05, .01]); p.liq.castShadow = false; scene.add(p.liq); S.liq.push(p.liq); }
      }
      const k = (p.t - .7) / .9;
      if (p.liq === 'broth') curTool.children[1].material.color.lerp(LIN(p.col), dt * 2.5);
      else p.liq.scale.set(k * .9 + .1, .05, k * .9 + .1);
    }
    if (p.t >= 1.9) { p.done = true; o.rotation.set(0, 0, 0); tween(o, TRAY[p.i], .7, .5, .8); }
  }
}
function killTween(o) { for (let i = tweens.length - 1; i >= 0; i--) if (tweens[i].obj === o) tweens.splice(i, 1); }
function dropIn(i) { if (!HAS3D) return; const o = fryInfo(i).obj; tween(o, potPos(i), .62, .35, .4, 0, () => { S.fin[i] = true; for (let k = 0; k < 14; k++) spawn('steam', V3(potPos(i)[0] + rv(1), B1[1] + 1.1, potPos(i)[2] + rv(1)), V3(rv(1.5), 1.5, rv(1.5)), .35, .6); }); }
function liftOut(i) { S.fin[i] = false; sfx('lift'); if (!HAS3D) return; const f = fryInfo(i); tween(f.obj, f.home, .7, .6, 1.8); }
function flip() { S.flipT = 0; S.kick = 1; sfx('flip'); }
function miniBoom(p) {
  cam.shake = .15 + p / 400; S.flipT = 0; sfx('mini', {p});
  if (!HAS3D) return;
  const c = V3(B1[0], 1.4, B1[2]); flashLight.intensity = 4 + p / 6;
  for (let i = 0; i < 8 + p / 5; i++) spawn('fire', c.clone(), V3(rv(2), Math.random() + .3, rv(2)).normalize().multiplyScalar(3 + p / 15), .6, .5);
}
function record(p, quiet) {   // quiet＝揚げる物が3つないとき、残りの回を同じ出来で埋める（印と音は出さない）
  p = clamp(Math.round(p * 10) / 10, 0, 100);
  S.taps.push(p);
  const pts = tapPts(p), w = GAME[S.m].words;
  if (!quiet) {
    const mk = document.createElement('div');
    mk.className = 'mark'; mk.style.left = p + '%'; mk.textContent = S.taps.length;
    mk.style.background = pts === 13 ? '#ffd23f' : pts === 8 ? '#fff' : '#9a958a';
    $('#gauge').appendChild(mk);
    sfx(pts === 13 ? 'perfect' : pts === 8 ? 'good' : 'miss');
    popText(pts === 13 ? 'パーフェクト！' : pts === 8 ? 'グッド' : p < 50 ? w[0] : w[1]);
  }
  if (pts === 2) { S.fails++; if (S.fails >= 3) boom(); }
  if (S.taps.length === 3) {
    S.busy = true; S.holding = false;
    if (S.m === 'baku') setTimeout(() => { boom(); evBoom(); }, 450);
    const pend = S.ev ? S.ev.filter(x => x.st === 'wait').length : 0;
    setTimeout(showResult, S.m === 'baku' ? 1500 + (S.ev && S.ev.length ? 1500 : 0) : 1300 + pend * 500);
  }
  setHeatUI();
}
function fryDone(k, lift) {   // k番を引き上げる。点は 入れた油温0.35＋引き上げ0.65（前と同じ）。ほかの物は揚がりつづける
  if (S.lifted[k] || S.taps.length >= 3) return;
  const v = 50 + (S.drop - 50) * .35 + (lift - 50) * .65;
  S.lifted[k] = true; evBeforeLift(k); liftOut(k); fryLeadUpd();
  (S.fv = S.fv || []).push(v); record(v);
  if (S.lead < 0) { const avg = S.fv.reduce((a, b) => a + b, 0) / S.fv.length; while (S.taps.length < 3) record(avg, true); }   // 揚げた物が3つないときは、揚げた物の出来の平均で3回分にする
  evAfterFry(k);
}
function fryAllIn() {   // 揚げる物をまとめて油へ。揚がる速さは物ごとにちがう（どれが先にきつね色になるかは毎回かわる）
  for (let k = 0; k < S.sol.length; k++) S.fryPick[k] = fryAway(S.sol[k]);
  const sp = [1.3, 1, .75], n = fryN();
  for (let j = sp.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); [sp[j], sp[r]] = [sp[r], sp[j]]; }
  Object.assign(S, {drop:S.p, stage:'fry', fp:[0, 0, 0], fsp:sp, lifted:[0, 1, 2].map(k => k >= n), fv:[], frozen:.45, liftCD:0});   // ない番は、はじめから上げたことにする
  fryLeadUpd();
  for (let k = 0; k < n; k++) dropIn(k);
  setHeatUI(); sfx('drop', {d:S.drop}); popText(Math.abs(S.drop - 50) <= 8 ? 'ジュワッ！' : S.drop < 50 ? 'シーン…' : 'バチバチッ！');
}
function heatInput(down) {
  if (S.phase !== 'heat') return;
  S.holding = down && !S.busy;
  if (!down || S.busy || S.frozen > 0 || S.taps.length >= 3) return;
  const i = S.taps.length;
  if (S.m === 'yaku') { record(evJ(S.p)); flip(); S.p = 4; S.frozen = .55; }
  else if (S.m === 'ageru') {
    if (S.stage === 'temp') fryAllIn();
    else if (S.liftCD <= 0 && S.lead >= 0) { S.liftCD = .1; fryDone(S.lead, evJ(S.fp[S.lead])); }
  }
  else if (S.m === 'baku') { S.p = Math.min(100, S.p + 11); S.plunge = 1; sfx('plunge', {p:S.p}); cam.shake = Math.max(cam.shake, .05); }
}
