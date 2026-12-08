/* ================= events（ありえない物の事件） ================= */
/* 予定：焼く・煮る＝調理の経過秒 at（1.2〜4.0秒、前の事件から1.5秒以上あける）、揚げる＝3つ同時に揚げる中で、その物の揚げ色が at（15〜35）に
   なったとき（逃げる事件は引き上げたあと）、爆破＝最後の大爆発のとき。2回目の判定から0.5秒たって残っていれば、0.5秒おきに起こす */
function evPlan() {
  S.ev = []; let last = -9;
  S.picks.forEach((n, i) => {
    if (!isOdd(n) || !EVT[n] || !EVT[n][S.m]) return;
    let at = 0;
    if (S.m === 'ageru') at = 15 + Math.random() * 20;   // 引き上げのねらい目（42〜58）より前に起きるように
    else if (S.m !== 'baku') { at = Math.max(1.2 + Math.random() * 2.8, last + 1.5); last = at; }
    S.ev.push({n, i, m:S.m, e:EVT[n][S.m], at, st:'wait', fled:false, t:0, ft:-1, round:-1});
  });
}
function evTick(dt) {
  if (!S.ev) return;
  S.evClock += dt;
  for (const k of ['evHold', 'evFast', 'evJit', 'evRev']) if (S[k] > 0) S[k] = Math.max(0, S[k] - dt);
  for (const ev of S.ev) if (ev.st !== 'wait') ev.t += dt;
  for (const ev of S.ev) if (ev.st === 'flee' && ev.t >= fleeTime()) evLost(ev);
  if (S.m === 'baku' || !S.ev.length) return;
  if (S.m === 'ageru') {
    if (S.stage !== 'fry' || S.taps.length >= 3) return;
    S.evGap = Math.max(0, S.evGap - dt); if (S.evGap > 0) return;   // 3つ同時に揚がるので、一言が重ならないよう0.6秒あける
    for (const ev of S.ev) {
      const k = S.sol.indexOf(ev.i);
      if (ev.st !== 'wait' || ev.e.flee || k < 0 || S.lifted[k] || S.fp[k] < ev.at) continue;
      S.evK = k; evFire(ev); S.evK = -1; S.evGap = .6; return;
    }
    return;
  }
  if (S.taps.length >= 2) S.evDl += dt;
  S.evGap = Math.max(0, S.evGap - dt);
  if (S.evGap > 0) return;
  const ev = S.ev.find(x => x.st === 'wait'); if (!ev) return;
  const late = S.evDl >= .5 || S.taps.length >= 3;
  if (late || (S.heatT >= ev.at && (!HAS3D || S.inPot[ev.i]))) { evFire(ev); S.evGap = .5; }
}
function evFire(ev, noGauge) {
  if (ev.st !== 'wait') return;
  ev.st = ev.e.flee ? 'flee' : 'on'; ev.t = 0; ev.ft = S.evClock; ev.round = S.taps.length;
  if (ev.e.dish === 'gone') ev.fled = true;
  if (!noGauge) evGauge(ev.e.g); evFx(ev); sfx('ev', {s:ev.e.s}); popText(ev.e.say);
  if (ev.e.flee) evFlee(ev);
}
function evBeforeLift(k) {   // 揚げる：揚げ色が at に届く前に引き上げた物も、事件は起こす（針はもう関係ないので動かさない）
  const ev = S.ev && S.ev.find(x => x.st === 'wait' && !x.e.flee && S.sol.indexOf(x.i) === k);
  if (ev) evFire(ev, true);
}
function evAfterFry(k) {   // 揚げる：引き上げたあとに逃げる事件
  const ev = S.ev && S.ev.find(x => x.st === 'wait' && x.e.flee && S.sol.indexOf(x.i) === k);
  if (ev) evFire(ev);
}
function evBoom() {   // 爆破：大爆発のときに1つめ、残りは0.4秒おき（一言が重ならないように）
  const list = S.ev; if (!list) return;
  list.forEach((ev, j) => j ? setTimeout(() => { if (S.ev === list && S.phase === 'heat') evFire(ev); }, 400 * j) : evFire(ev));
}
function evGauge(g) {
  if (!g) return;
  const fk = S.m === 'ageru' && S.stage === 'fry' && S.fp ? (S.evK >= 0 ? S.evK : S.lead) : -1;   // 揚げる：その物の揚げ色を動かす
  if (fk >= 0) S.p = S.fp[fk];
  evGauge1(g);
  if (fk >= 0) { S.fp[fk] = S.p; fryLeadUpd(); }
}
function evGauge1(g) {
  const [k, v] = g;
  if (k === 'heat') {
    if ((S.m === 'yaku' || S.m === 'ageru') && S.p <= 58) S.p = Math.max(S.p, Math.min(S.p + v, 42));   /* 焼く・揚げる：ねらい目（42〜58）を飛びこさない。入り口で止まり、中なら動かない */
    else if (S.m === 'niru' && S.p <= 58) S.p = Math.max(S.p, Math.min(S.p + v, 58));   /* 煮る：ねらい目の中・下からは、ふちの58までしか上がらない */
    else S.p = Math.min(S.p + v, Math.max(S.p, 92));   /* 事件だけで焦げきらないように92で止める */
  }
  else if (k === 'cool') S.p = S.m === 'niru' && S.p >= 42 ? Math.min(S.p, Math.max(S.p - v, 42)) : Math.max(0, S.p - v);   /* 煮る：ねらい目の中・上からは、ふちの42までしか下がらない */
  else if (k === 'jitter') { S.evJit = 2; S.evJa = v; }
  else if (k === 'fast') S.evFast = 3;
  else if (k === 'stop') S.evHold = Math.max(S.evHold, v);
  else if (k === 'rev') S.evRev = v;
}
const evJ = p => S.evJit > 0 ? clamp(p + (Math.random() * 2 - 1) * S.evJa, 0, 100) : p;
