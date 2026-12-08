/* 調理の毎フレームの進み loopHeat と、炎・ポップ文字などの演出 */
const FRY_SPEED = .8, FRY_FLEE = .45;   // 揚がる速さ（2026-12-08 に2割おそく）と、物が逃げているあいだの速さの倍率
function loopHeat(dt) {
  if (S.phase !== 'heat') return;
  evTick(dt);
  S.stirV *= Math.exp(-2.2 * dt); S.plunge = Math.max(0, S.plunge - dt * 6); S.liftCD = Math.max(0, (S.liftCD || 0) - dt);
  if (S.frozen > 0) S.frozen -= dt;
  else if (S.evHold > 0) {}   // 事件で針が止まっている
  else if (!S.busy && S.taps.length < 3) {
    const k = S.taps.length, rt = S.rate * (S.evFast > 0 ? 1.3 : 1);
    S.heatT += dt;
    if (S.m === 'yaku') { S.p += (16 + 8 * k) * (1 + S.p / 70) * rt * dt; if (S.p >= 100) { record(100); flip(); S.p = 4; S.frozen = .55; } }
    else if (S.m === 'niru') {
      const drift = Math.sin(T * (1.3 + k * .5) + k * 2) * (8 + 5 * k);
      const stir = S.stirV + (S.holding ? 2.8 : 0), sg = S.evRev > 0 ? -1 : 1;   // 逆回転の事件：ひとりでに冷めて、かき混ぜると温まる（手の動きは逆でも、保てる）
      S.p = clamp(S.p + (26 + drift - stir * 9.5) * sg * rt * dt, 0, 100);
      S.rt += dt; S.acc.push(S.p - 50);
      if (S.rt >= ROUND.niru) { const m = S.acc.reduce((a, b) => a + b, 0) / S.acc.length, rms = Math.sqrt(S.acc.reduce((a, b) => a + b * b, 0) / S.acc.length); S.rt = 0; S.acc = []; S.frozen = .6; record(50 + (m < 0 ? -rms : rms)); }
    }
    else if (S.m === 'ageru') {
      if (S.stage === 'temp') { S.p += S.dir * (36 + 10 * k) * rt * dt; if (S.p >= 100) { S.p = 200 - S.p; S.dir = -1; } if (S.p <= 0) { S.p = -S.p; S.dir = 1; } }
      else {   // 3つ同時に揚がる。揚げすぎ（100）になった物はひとりでに上がる
        const sp = (14 + S.drop * .32) * rt * dt * FRY_SPEED * (fleeing() ? FRY_FLEE : 1);
        for (let j = 0; j < 3; j++) if (!S.lifted[j]) S.fp[j] = Math.min(100, S.fp[j] + sp * S.fsp[j]);
        fryLeadUpd();
        for (let j = 0; j < 3; j++) if (!S.lifted[j] && S.fp[j] >= 100) fryDone(j, 100);
      }
    }
    else if (S.m === 'baku') { S.p = Math.max(0, S.p - 24 * dt); S.rt += dt; if (S.rt >= ROUND.baku) { S.rt = 0; const v = S.p; S.p = 0; S.frozen = .7; miniBoom(v); record(v); } }
  }
  $('#needle').style.left = evJ(S.p) + '%';
  if (ROUND[S.m]) $('#tbarI').style.width = Math.max(0, 100 - S.rt / ROUND[S.m] * 100) + '%';
  if (S.m === 'ageru') updFryPins();
}
function popText(t) {
  const p = $('#pop'), r = HAS3D ? region() : {x:0, y:0, w:innerWidth, h:innerHeight};
  p.style.left = (r.x + r.w / 2) + 'px'; p.style.top = (r.y + r.h * .3) + 'px';
  p.textContent = t; p.classList.remove('go'); void p.offsetWidth; p.classList.add('go');
}
function boom() {
  cam.shake = .6; sfx('boom');
  if (!HAS3D) return;
  const c = V3(B1[0], 1.6, B1[2]);
  flashLight.intensity = 30;
  for (let i = 0; i < 60; i++) { const v = V3(rv(2), Math.random() * .9 + .1, rv(2)).normalize().multiplyScalar(5 + Math.random() * 9); spawn('fire', c.clone(), v, .9 + Math.random() * .8, .6 + Math.random() * .5); }
  for (let i = 0; i < 30; i++) spawn('smoke', c.clone().add(V3(rv(2), rv(1), rv(2))), V3(rv(3), 2 + Math.random() * 3, rv(3)), 1.2, 1.6 + Math.random());
}
function tint(o, col, k) {
  const c = LIN(col);
  o.traverse(m => {
    if (!m.isMesh || !m.material || m.material.isMeshBasicMaterial) return;
    if (!m.userData.orig) { m.userData.orig = m.material; m.material = Array.isArray(m.material) ? m.material.map(x => x.clone()) : m.material.clone(); }
    const os = Array.isArray(m.userData.orig) ? m.userData.orig : [m.userData.orig], cs = Array.isArray(m.material) ? m.material : [m.material];
    cs.forEach((x, j) => { if (x.color && os[j] && os[j].color) x.color.copy(os[j].color).lerp(c, k); });
  });
}

function updateFx(dt) {
  if (!HAS3D) return;
  flashLight.intensity *= Math.exp(-dt * 6);
  const heat = S.phase === 'heat';
  ladle.visible = heat && S.m === 'niru'; plunger.visible = heat && S.m === 'baku';
  if (heat) {
    const h = S.m === 'niru' ? S.p / 100 : S.m === 'yaku' ? .7 : S.m === 'ageru' ? .6 : 0;
    flame.scale.set(1 + h * .3, .35 + h * 1.9 + Math.sin(T * 40) * .06, 1 + h * .3);
    const hot = clamp((h * 100 - 55) / 45, 0, 1);
    flame.children[0].material.color.setRGB(.24 + hot * .76, .48 + hot * .06, 1 - hot * .85);
    flameLight.intensity = S.m === 'baku' ? 0 : .6 + h * 3; flameLight.color.setRGB(.4 + hot * .6, .6, 1 - hot * .7);
    const top = V3(B1[0], B1[1] + 1, B1[2]);
    const toolFree = curTool && !tweens.some(w => w.obj === curTool);
    S.panXs += (S.panX - S.panXs) * Math.min(1, dt * 12); S.kick = Math.max(0, S.kick - dt * 3);
    if (S.m === 'yaku' && toolFree) { curTool.position.set(B1[0] + S.panXs, B1[1] + S.kick * .5, B1[2]); curTool.rotation.set(0, 0, -S.panXs * .15 + S.kick * .3); }
    if (S.m === 'niru') {
      if (!GS.on) S.ladleA += S.stirV * dt;
      S.swirl += S.stirV * dt * .35;
      ladle.position.set(B1[0] + Math.cos(S.ladleA) * .85, B1[1] + 1.05, B1[2] + Math.sin(S.ladleA) * .85); ladle.rotation.set(0, -S.ladleA, 0);
    }
    if (S.m === 'baku') { plunger.children[1].position.y = 1.55 - S.plunge * .55; }
    if (S.cooking) {
      const amp = .015 + h * .04 + S.fails * .02;
      let fy = 0, fr = 0;
      if (S.flipT >= 0) { S.flipT += dt; const k = Math.min(1, S.flipT / .5); fy = Math.sin(Math.PI * k) * 1.6; fr = k * Math.PI * 2; if (k >= 1) S.flipT = -1; }
      const occ = S.m === 'ageru' ? [0, 1, 2].filter(k => S.fin[k]).map(k => ({o:fryInfo(k).obj, slot:k, k})) : S.sol.map((i, j) => ({o:vis(S.picks[i]), slot:j, i})).filter(x => S.inPot[x.i]);
      occ.forEach(({o, slot, k}) => {
        const i = k; let v = VSLOT[S.m][slot % 3];
        if (S.m === 'niru') { const ca = Math.cos(S.swirl), sa = Math.sin(S.swirl); v = [v[0] * ca - v[2] * sa, v[1], v[0] * sa + v[2] * ca]; }
        const px = S.m === 'yaku' ? S.panXs : 0;
        o.position.set(B1[0] + v[0] + px + rv(amp), B1[1] + v[1] + Math.abs(rv(amp * 2)) + fy + (S.m === 'yaku' ? S.kick * .5 : 0), B1[2] + v[2] + rv(amp));
        if (S.m === 'yaku' || S.m === 'baku') o.rotation.x = fr;
        if (S.m === 'yaku') tint(o, '#5a3214', clamp((S.p - 10) / 90, 0, 1) * .75);
        if (S.m === 'ageru' && S.stage === 'fry' && !S.lifted[i]) { const q = S.fp[i]; tint(o, q <= 60 ? '#c8862e' : '#3a2210', q <= 60 ? q / 60 * .85 : .55 + .35 * (q - 60) / 40); }
      });
    }
    updatePours(dt);
    if (S.m === 'yaku' && S.p > 72 && Math.random() < dt * (S.p - 60) / 6) spawn('smoke', top.clone().add(V3(rv(2), 0, rv(2))), V3(rv(.5), 1.6, rv(.5)), .8, 2);
    if (S.m === 'yaku' && Math.abs(S.panX - S.panXs) > .05 && Math.random() < dt * 20) spawn('steam', top.clone().add(V3(rv(2) + S.panXs, -.4, rv(2))), V3(rv(.5), 1, rv(.5)), .3, .5);
    if (S.m === 'niru') {
      if (Math.random() < dt * Math.max(0, S.p - 20) / 5) spawn('steam', V3(B1[0] + rv(2.4), B1[1] + .95, B1[2] + rv(2.4)), V3(0, .6 + S.p / 80, 0), .25 + S.p / 400, .7);
      if (S.p > 80 && Math.random() < dt * 25) { const a = Math.random() * 6.28; spawn('steam', V3(B1[0] + Math.cos(a) * 1.5, B1[1] + 1.55, B1[2] + Math.sin(a) * 1.5), V3(Math.cos(a) * .8, -.3, Math.sin(a) * .8), .7, 1); }
    }
    if (S.m === 'ageru') {
      const inOil = [0, 1, 2].filter(k => S.fin[k]), fry = S.stage === 'fry' && inOil.length, rate = fry ? 18 * inOil.length : S.p / 10;
      if (Math.random() < dt * rate) { const c = fry ? potPos(inOil[Math.floor(Math.random() * inOil.length)]) : [B1[0] + rv(2), 0, B1[2] + rv(2)]; spawn('steam', V3(c[0] + rv(1), B1[1] + 1.05, c[2] + rv(1)), V3(rv(.4), .5, rv(.4)), .2, .5); }
    }
    if (S.m === 'baku' && Math.random() < dt * (5 + S.p / 2)) { const a = Math.random() * 6.28; spawn('spark', V3(B1[0] + Math.cos(a) * 2.6, 2.3, B1[2] + Math.sin(a) * 2.6), V3(rv(3), 2 + Math.random() * 2, rv(3)), .2 + S.p / 250, .5); }
    if (S.fails >= 1 && Math.random() < dt * 9 * S.fails) spawn('smoke', top.clone().add(V3(rv(2.4), 0, rv(2.4))), V3(rv(.8), 2 + Math.random(), rv(.8)), 1, 2.4);
    if (S.fails >= 2 && Math.random() < dt * 30) spawn('fire', top.clone().add(V3(rv(3), 0, rv(3))), V3(rv(.6), 3 + Math.random() * 2, rv(.6)), .9, .7);
  } else {
    flame.visible = false; flameLight.intensity = 0;
  }
  updEv(dt);
  if (S.phase === 'result' && S.res) {
    const c = V3(PLATE[0], .9, PLATE[2]);
    if (S.res.fw === '完璧な' && Math.random() < dt * 6) spawn('steam', c.clone().add(V3(rv(2.4), 0, rv(1.6))), V3(rv(.2), .9, rv(.2)), .7, 2.4);
    if ((S.res.fw === '黒焦げの' || S.res.fw === '炭化した' || S.res.m === 'baku') && Math.random() < dt * 5) spawn('smoke', c.clone().add(V3(rv(2.4), 0, rv(1.6))), V3(rv(.3), 1.1, rv(.3)), .7, 2.6);
  }
}
