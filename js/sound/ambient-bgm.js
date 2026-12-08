/* 調理中に鳴りつづける音（ジュー・ぐつぐつ・ガスの火・導火線） */
function ambStart() {
  if (!AC || amb) return;
  const t = AC.currentTime;
  const mk = (ft, f, q) => { const s = AC.createBufferSource(); s.buffer = NOISE; s.loop = true; const fl = AC.createBiquadFilter(); fl.type = ft; fl.frequency.value = f; fl.Q.value = q; const g = AC.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(SEG); s.start(t, Math.random() * 1.5); return {s, g}; };
  amb = {hiss:mk('highpass', 3500, .6), rumble:mk('lowpass', 380, .8), hum:mk('bandpass', 220, .7), scrape:mk('bandpass', 1400, 3)};
  const o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = 'square'; o.frequency.value = 180; f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = 0;
  o.connect(f); f.connect(g); g.connect(SEG); o.start(t); amb.whine = {s:o, g};
}
function ambStop() {
  if (!amb) return;
  const a = amb, t = AC.currentTime; amb = null;
  for (const k in a) { a[k].g.gain.setTargetAtTime(0, t, .08); a[k].s.stop(t + .6); }
}
function sndHeat(dt) {
  if (!amb || !sndOn || S.phase !== 'heat') return;
  const t = AC.currentTime, p = clamp(S.p / 100, 0, 1) || 0, m = S.m;
  let hiss = 0, rumble = 0, hum = m === 'baku' ? 0 : .05, scrape = 0, whine = 0, cr = 0, bub = 0;
  if (m === 'yaku') { if (S.cooking) { hiss = .04 + p * .2; cr = 6 + p * 30; } scrape = Math.min(.25, Math.abs(S.panX - S.panXs) * .6); }
  if (m === 'niru') { rumble = .04 + p * .2; bub = 2 + p * 18; hiss = p > .8 ? (p - .8) * 1.1 : 0; scrape = Math.min(.18, S.stirV * .022); }
  if (m === 'ageru') { const fry = S.stage === 'fry'; hiss = fry ? .15 + p * .08 : .02 + p * .05; cr = fry ? 40 : 3 + p * 12; }
  if (m === 'baku') { hiss = .03 + p * .12; whine = S.p > 1 ? .02 + p * .05 : 0; amb.whine.s.frequency.setTargetAtTime(160 + p * 700, t, .05); cr = p * 25; }
  if (S.fails >= 2) { rumble += .2; cr += 25; } else if (S.fails >= 1) rumble += .08;
  const lv = (k, v) => amb[k].g.gain.setTargetAtTime(Number.isFinite(v) ? v : 0, t, .06);
  lv('hiss', hiss); lv('rumble', rumble); lv('hum', hum); lv('scrape', scrape); lv('whine', whine);
  for (let n = cr * dt; n > 0; n--) if (Math.random() < n) crackle(t + Math.random() * dt, .04 + Math.random() * .1);
  for (let n = bub * dt; n > 0; n--) if (Math.random() < n) bubble(t + Math.random() * dt, p);
}
/* BGM：料理番組ふうの軽い曲（8小節をくりかえす。8分音符ずつ） */
const BGM = {
  bpm:132, vol:.32,
  mel:[[72,0,69,72,77,0,76,72],[74,0,69,74,77,0,76,74],[70,0,74,77,79,0,77,74],[76,74,72,0,67,0,0,0],
       [69,72,77,81,79,77,72,0],[78,0,74,69,78,0,81,0],[79,77,76,74,72,70,69,67],[65,0,69,72,77,0,0,0]],
  ch:[[53,57,60],[50,53,57],[50,53,55,58],[52,55,58],[53,57,60],[50,54,57,60],[50,53,55,58],[53,57,60]],
  bass:[41,38,43,36,41,38,43,41]
};
let bgmTimer = null, bgmStep = 0, bgmNext = 0;
function bgmNote(s, t) {
  const bar = s >> 3, i = s & 7, out = BGB, late = bar === 6 && i >= 4;
  const m = BGM.mel[bar][i]; if (m) mari(mtof(m), t, .2, out);
  const ch = late ? [52, 55, 58, 60] : BGM.ch[bar], root = late ? 36 : BGM.bass[bar];
  if (i % 2 === 0) osc('triangle', mtof(i % 4 === 0 ? root : root + 7), 0, t, .2, .32, out, .005);
  else ch.forEach(n => osc('triangle', mtof(n), 0, t, .09, .05, out, .004));
  noiz(t, .03, i % 2 ? .05 : .03, 'highpass', 7000, 0, .7, out, .001);
  if (i === 2 || i === 6) noiz(t, .09, .1, 'bandpass', 1500, 0, 1, out, .002);
  if (i === 0 || i === 4) osc('sine', 130, 50, t, .12, .3, out, .002);
}
function bgmTick() {
  if (!AC || AC.state !== 'running' || !sndOn) { if (AC) bgmNext = AC.currentTime + .1; return; }
  if (bgmNext < AC.currentTime) bgmNext = AC.currentTime + .05;
  const e = 60 / BGM.bpm / 2;
  while (bgmNext < AC.currentTime + .25) { bgmNote(bgmStep, bgmNext + (bgmStep % 2 ? e * .12 : 0)); bgmStep = (bgmStep + 1) % 64; bgmNext += e; }
}
function bgmLevel(v, tc = .4) { if (BGB) BGB.gain.setTargetAtTime(v * BGM.vol, AC.currentTime, tc); }
function sndPhase(ph) {
  if (!AC) return;
  if (ph === 'heat') ambStart(); else ambStop();
  const v = {heat:.25, taste:0, result:0}[ph];
  bgmLevel(v == null ? 1 : v, ph === 'heat' ? .3 : .5);
}
function unlock() {
  const first = !AC;
  if (!audio()) return;
  if (first) { bgmTimer = setInterval(bgmTick, 50); sndPhase(S.phase); }
}
for (const ev of ['pointerdown', 'keydown', 'touchend']) addEventListener(ev, unlock, true);
document.addEventListener('visibilitychange', () => { if (!AC || !AC.resume) return; if (document.hidden) AC.suspend().catch(() => {}); else if (sndOn) AC.resume().catch(() => {}); });
function renderSnd() {
  const b = $('#snd'); b.setAttribute('aria-pressed', sndOn); b.setAttribute('aria-label', sndOn ? '音を消す' : '音を出す');
  b.querySelector('span').textContent = sndOn ? '音あり' : '音なし';
  b.querySelector('.wv').style.display = sndOn ? '' : 'none'; b.querySelector('.x').style.display = sndOn ? 'none' : '';
}
function placeSnd() {
  const b = $('#snd'), r = region();
  b.style.left = Math.max(4, r.x + r.w - b.offsetWidth - 10) + 'px'; b.style.top = Math.max(4, r.y + r.h - b.offsetHeight - 12) + 'px';
}
$('#snd').onclick = () => {
  sndOn = !sndOn; try { localStorage.setItem(SKEY, sndOn ? '1' : '0'); } catch (e) {}
  audio(); if (MST) MST.gain.setTargetAtTime(sndOn ? 1 : 0, AC.currentTime, .05);
  renderSnd();
};
renderSnd();
document.addEventListener('click', e => { const b = e.target.closest('button,a.btn'); if (!b || b.disabled || b.closest('#chips,#fb,#cut,#mash,#meths')) return; sfx('tap'); });
