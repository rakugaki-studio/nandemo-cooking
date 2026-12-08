/* ================= sound（Web Audio で合成。音のファイルは使わない） ================= */
const SKEY = 'nandemo-cooking-sound';
let sndOn = true; try { sndOn = localStorage.getItem(SKEY) !== '0'; } catch (e) {}
let AC = null, MST = null, SEG = null, BGB = null, NOISE = null, amb = null;
function initBus(ctx) {
  AC = ctx; amb = null;
  MST = ctx.createGain(); MST.gain.value = sndOn ? 1 : 0;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 5; comp.attack.value = .003; comp.release.value = .2;
  MST.connect(comp); comp.connect(ctx.destination);
  SEG = ctx.createGain(); SEG.gain.value = .9; SEG.connect(MST);
  BGB = ctx.createGain(); BGB.gain.value = 0; BGB.connect(MST);
  const len = ctx.sampleRate * 2; NOISE = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = NOISE.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
}
function audio() {
  if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { initBus(new C()); } catch (e) { return null; } }
  if (AC.state === 'suspended' && sndOn && !document.hidden && AC.resume) AC.resume().catch(() => {});
  return AC;
}
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
function env(g, t, a, peak, dur) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dur); }
function osc(type, f0, f1, t, dur, vol, out = SEG, a = .005) {
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + a + dur);
  env(g, t, a, vol, dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + a + dur + .05);
}
function noiz(t, dur, vol, ft = 'bandpass', f0 = 1000, f1 = 0, q = 1, out = SEG, a = .003) {
  const s = AC.createBufferSource(); s.buffer = NOISE; s.loop = true;
  const f = AC.createBiquadFilter(); f.type = ft; f.Q.value = q; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + a + dur);
  const g = AC.createGain(); env(g, t, a, vol, dur);
  s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * 1.5); s.stop(t + a + dur + .05);
}
function bell(f, t, vol, dur = .6, out = SEG) { osc('sine', f, 0, t, dur, vol, out, .003); osc('sine', f * 2.76, 0, t, dur * .35, vol * .3, out, .002); osc('sine', f * 5.4, 0, t, dur * .15, vol * .12, out, .002); }
function mari(f, t, vol, out = SEG) { osc('sine', f, 0, t, .3, vol, out, .004); osc('sine', f * 4, 0, t, .05, vol * .35, out, .002); }
function brass(f, t, dur, vol, out = SEG, vib = 0) {   // ラッパ（のこぎり波2本を lowpass で開く）
  const g = AC.createGain(), fl = AC.createBiquadFilter(); fl.type = 'lowpass'; fl.Q.value = 1.5;
  fl.frequency.setValueAtTime(300, t); fl.frequency.exponentialRampToValueAtTime(2600, t + .06); fl.frequency.exponentialRampToValueAtTime(1300, t + .25);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .03); g.gain.linearRampToValueAtTime(vol * .75, t + dur); g.gain.exponentialRampToValueAtTime(.0001, t + dur + .15);
  fl.connect(g); g.connect(out);
  for (const d of [-7, 7]) {
    const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = d;
    if (vib) { const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = 5.5; lg.gain.value = vib; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur + .2); }
    o.connect(fl); o.start(t); o.stop(t + dur + .2);
  }
}
const crackle = (t, vol) => noiz(t, .006 + Math.random() * .012, vol, 'highpass', 2000 + Math.random() * 4000, 0, .7, SEG, .001);
const bubble = (t, p) => { const f = 160 + Math.random() * 240; osc('sine', f, f * (1.8 + Math.random()), t, .05 + Math.random() * .04, .08 + p * .12, SEG, .004); };
function sizzle(t, dur, vol) { noiz(t, dur, vol, 'highpass', 4800, 2600, .7, SEG, .02); for (let i = 0; i < dur * 45; i++) crackle(t + Math.random() * dur * .8, vol * (.3 + Math.random() * .5)); }
