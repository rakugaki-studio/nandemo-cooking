/* ---------- tasting ---------- */
const EXPR = ['great', 'good', 'meh', 'bad'];
const REACT = {
  critic:[['こ、これは……！', 'うまい！！', '……天才か'], ['ほう……', 'なかなか'], ['むむ……', '……ふむ'], ['うっ……', 'ぐはっ', '（気絶）']],
  kid:[['うまっ！', 'おいしい！'], ['ん、いける', 'まあまあ'], ['……', 'んー'], ['おえー', 'まずっ', 'ぺっ']],
  alien:[['ピピピピ！', 'ウマイ！'], ['ピ？', 'ホウ'], ['……ピ', 'ムム'], ['ガガッ', 'ブブー']]
};
const spoon = c => `<path d="M6 41L24 23" stroke="#8a9096" stroke-width="4" stroke-linecap="round"/><ellipse cx="29" cy="18" rx="9.5" ry="6.5" transform="rotate(-45 29 18)" fill="#d4d8dc" stroke="#1d1a16" stroke-width="2"/>${c ? `<ellipse cx="29.5" cy="17.5" rx="6.5" ry="4.5" transform="rotate(-45 29.5 17.5)" fill="${c}" stroke="#1d1a16" stroke-width="1.2"/>` : ''}`;
const burstLines = mk => { let s = ''; const n = mk === 0 ? 18 : 9; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + .1, r1 = 52, r2 = mk === 0 ? 66 : 60; if (Math.sin(a) > .35) continue; s += `<path d="M${66 + Math.cos(a) * r1} ${66 + Math.sin(a) * r1}L${66 + Math.cos(a) * r2} ${66 + Math.sin(a) * r2}"/>`; } return `<g stroke="${mk === 0 ? '#e2361f' : '#1d1a16'}" stroke-width="${mk === 0 ? 3.5 : 2.5}" stroke-linecap="round">${s}</g>`; };
let tasteTimers = [];
function biteColor(r) { if (r.m === 'baku' || r.fw === '黒焦げの' || r.fw === '炭化した') return '#2a2420'; try { return HAS3D ? palette(r.picks[0])[0][0] : '#c98a45'; } catch (e) { return '#c98a45'; } }
function startTaste(r) {
  tasteTimers.forEach(clearTimeout); tasteTimers = [];
  const bite = biteColor(r);
  $('#tasters').innerHTML = r.J.map((j, i) => `<div class="taster dim" id="ts${i}"><div class="bub" id="tb${i}"></div><div class="tf" id="tf${i}"><svg class="burst" id="tx${i}" viewBox="0 0 132 132" aria-hidden="true">${burstLines(j.mk)}</svg><span class="face ${j.k}" id="tfc${i}">${faceSvg(j.k)}</span><div class="gloom" id="tg${i}"></div><svg class="spoon" id="tk${i}" viewBox="0 0 44 44" aria-hidden="true">${spoon(bite)}</svg><div class="tmk mk m${j.mk}" id="tm${i}">${MARKS[j.mk]}</div></div><div class="tn">${JUDGES[i][2]}</div></div>`).join('');
  go('taste');
  const later = (ms, fn) => tasteTimers.push(setTimeout(fn, ms));
  const T0 = 500, per = 1900;
  clearBig();
  let at = T0;
  r.J.forEach((j, i) => {
    const b = at, F = e => { $('#tfc' + i).innerHTML = faceSvg(j.k, e); };
    at += per + (j.big ? BIG_MS : 0);
    later(b, () => { document.querySelectorAll('.taster').forEach((t, k) => { t.classList.toggle('on', k === i); t.classList.toggle('dim', k > i); }); F('open'); $('#tk' + i).classList.add('go'); sfx('spoon'); });
    later(b + 450, () => { const sp = $('#tk' + i); sp.innerHTML = spoon(null); sp.classList.add('gone'); F('chew'); sfx('bite'); });
    for (let c = 0; c < 4; c++) later(b + 600 + c * 170, () => { F(c % 2 ? 'chew' : 'idle'); if (c % 2 === 0) sfx('chew'); });
    later(b + 1300, () => {
      F(EXPR[j.mk]); sfx(j.big ? (j.big > 0 ? 'bigup' : 'bigdown') : 'react', {mk:j.mk, k:j.k});
      const bb = $('#tb' + i); bb.textContent = j.big ? pick(BIG_LINES[j.k][j.big > 0 ? 0 : 1]) : pick(REACT[j.k][j.mk]); bb.classList.add('go');
      if (j.big) bigReact(i, j, later);
      $('#tm' + i).classList.add('go');
      if (j.mk <= 1) $('#tx' + i).classList.add('go');
      if (j.mk === 3) { $('#tg' + i).classList.add('go'); $('#tf' + i).classList.add('shake'); }
      if (HAS3D && j.mk === 0) for (let k = 0; k < 10; k++) spawn('steam', V3(PLATE[0] + rv(3), 1, PLATE[2] + rv(2)), V3(rv(.6), 1.6, rv(.6)), .8, 1.2);
    });
  });
  later(at + 600, endTaste);
}
/* 大げさな反応（2026-12-08）：審査員の評価の値が BIG_UP 以上・BIG_DOWN 未満のとき（scoring.js の j.big）。
   顔がカードから飛び出して台所の上で動き、大きな文字と、喜びなら紙ふぶきと集中線、まいったら暗くなって縦線 */
const BIG_MS = 1300;
const BIG_LINES = {
  critic:[['こ、これはーーっ！！', '箸が止まらんっ！！'], ['（ばたーん）', 'ぐふっ……無念']],
  kid:[['おかわりーー！！', 'まいにちこれがいい！'], ['ママーーー！！', 'もうかえるっ！！']],
  alien:[['母星ニ 報告スル！！', 'ピピピピピピ！！'], []]
};
const CONF_COL = ['#e2361f', '#ffcf3a', '#fff6dc', '#3f7a3a', '#2f6fd0', '#f08a3c'];
function clearBig() { const fx = $('#bigFx'); if (fx) fx.innerHTML = ''; document.querySelectorAll('.tf.fallen').forEach(t => t.classList.remove('fallen')); }
function bigReact(i, j, later) {
  const fx = $('#bigFx'), up = j.big > 0, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const st = $('#sTaste .stage').getBoundingClientRect(), face = $('#tfc' + i), src = face.getBoundingClientRect();
  const el = (cls, css) => { const d = document.createElement('div'); d.className = cls; for (const k in css || {}) d.style.setProperty(k.replace(/[A-Z]/g, c => '-' + c.toLowerCase()), css[k]); fx.appendChild(d); return d; };
  const cx = st.left + st.width / 2, cy = st.top + st.height * .5;
  // 集中線（喜び）か、暗さと縦線（まいった）
  el(up ? 'bigrays' : 'biggloom', {left:0, top:0, width:'100%', height:'100%', '--cx':cx + 'px', '--cy':cy + 'px'});
  const ban = el('bigban ' + (up ? 'up' : 'down'), {left:cx + 'px', top:(st.top + st.height * .2) + 'px'});
  ban.textContent = $('#tb' + i).textContent;
  if (up && !reduce) for (let k = 0; k < 40; k++) {
    const c = el('conf', {left:(st.left + Math.random() * st.width) + 'px', top:(st.top - 20) + 'px', background:CONF_COL[k % CONF_COL.length], width:(6 + Math.random() * 6) + 'px'});
    const dx = (Math.random() - .5) * 120, dy = st.height * (.7 + Math.random() * .4), rot = (Math.random() - .5) * 1440;
    c.animate([{transform:'translate(0,0) rotate(0)'}, {transform:`translate(${dx}px,${dy}px) rotate(${rot}deg)`, opacity:.9}], {duration:1400 + Math.random() * 900, delay:Math.random() * 400, easing:'cubic-bezier(.3,.1,.6,1)', fill:'forwards'});
  }
  // 顔の分身が飛び出す（カードの顔はそのあいだ隠す）
  const f = el('bigface ' + j.k + (up ? ' up' : ' down'), {left:src.left + 'px', top:src.top + 'px', width:src.width + 'px', height:src.height + 'px'});
  f.innerHTML = faceSvg(j.k, up ? 'great' : 'bad');
  face.style.visibility = 'hidden';
  const X = cx - src.left - src.width / 2, Y = cy - src.top - src.height / 2, S = 2.4;
  const at = (x, y, s, r = 0, o = 1, more = {}) => Object.assign({transform:`translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`, opacity:o}, more);
  const go = {   // 審査員ごとの動き
    critic:up ? [at(0, 0, 1), at(X, Y, S, 0, 1, {offset:.25}), at(X, Y - 25, S * 1.05, -4, 1, {offset:.6}), at(X, Y - st.height * .7, S * .7, 6, 0)]   // 天にのぼる
              : [at(0, 0, 1), at(X, Y, S, 0, 1, {offset:.3}), at(X, Y, S, -10, 1, {offset:.45}), at(X, Y + 40, S, 90, 1, {offset:.7}), at(X, Y + 40, S, 90, 0)],   // ばたーん
    kid:up ? [at(0, 0, 1), at(X, Y, S, 0, 1, {offset:.2}), at(X, Y - 70, S, -8, 1, {offset:.35}), at(X, Y, S, 0, 1, {offset:.5}), at(X, Y - 70, S, 8, 1, {offset:.65}), at(X, Y, S, 0, 1, {offset:.8}), at(0, 0, 1)]   // とびはねる
           : [at(0, 0, 1), at(X, Y, S, 0, 1, {offset:.25}), at(X - 10, Y, S, -6, 1, {offset:.4}), at(X + 10, Y, S, 6, 1, {offset:.5}), at(X - st.width, Y + 10, S, -15, 1)],   // 走って逃げる
    alien:[at(0, 0, 1), at(X, Y, S, 0, 1, {offset:.25}), at(X, Y, S, 360, 1, {offset:.55}), at(X + st.width * .7, Y - st.height * .8, S * .5, 1080, 0)]   // 回って空へ（宇宙人は喜ぶときだけ）
  }[j.k];
  const dur = 1100 + BIG_MS;
  if (reduce) f.animate([at(X, Y, S, 0, 0), at(X, Y, S, 0, 1, {offset:.2}), at(X, Y, S, 0, 1, {offset:.8}), at(X, Y, S, 0, 0)], {duration:dur, fill:'forwards'});
  else f.animate(go, {duration:dur, easing:'ease-in-out', fill:'forwards'});
  if (HAS3D) {
    if (up) { flashLight.intensity = 18; for (let k = 0; k < 14; k++) spawn('spark', V3(PLATE[0] + rv(3), 1.2, PLATE[2] + rv(2)), V3(rv(3), 3 + Math.random() * 3, rv(3)), .25, .9); }
    else cam.shake = .35;
  }
  later(dur + 150, () => {
    fx.innerHTML = ''; face.style.visibility = '';
    if (!up && j.k === 'critic') face.parentNode.classList.add('fallen');   // 評論家は倒れたまま
  });
}
function endTaste() {
  tasteTimers.forEach(clearTimeout); tasteTimers = []; clearBig();
  document.querySelectorAll('#tasters .face').forEach(f => { f.style.visibility = ''; });
  if (S.phase !== 'taste' || !S.res) return;
  const r = S.res;
  go('result');
  sfx('drum'); sfx('fanfare', {s:r.total, at:.75});
  setTimeout(() => { if (S.phase === 'result') bgmLevel(1, 1); }, 3200);
  const st = $('#stamp'); st.classList.remove('go'); void st.offsetWidth; st.classList.add('go');
  const sc = $('#score'); const t0 = performance.now();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count = t => { const k = reduce ? 1 : clamp((t - t0) / 700, 0, 1); sc.textContent = Math.round(r.total * k); if (k < 1) requestAnimationFrame(count); };
  requestAnimationFrame(count);
  setTimeout(() => { sc.textContent = r.total; }, 800);
}
$('#skipTaste').onclick = endTaste;
function clearTable() {   // 皿・道具・事件を片づけて、材料をもとの姿にもどす
  if (HAS3D) {
    plate.visible = false; soot.visible = false; evClear(); clearLiquids();
    if (dishObj) { const d = dishObj; dishObj = null; tween(d, [d.position.x, d.position.y, d.position.z], .0001, .3, 0, 0, () => dropDish(d)); }
    if (curTool) { const t = curTool; tween(t, [t.position.x, 6, t.position.z], 1, .5, 0, 0, () => scene.remove(t)); curTool = null; }
    for (const n of S.picks) { const o = vis(n); untreat(o); o.rotation.set(0, 0, 0); o.visible = true; }
  }
  S.res = null; S.ev = []; S.fled = []; S.evHold = 0; $('#evBack').hidden = true;
}
$('#again').onclick = () => { clearTable(); renderPick(); layoutBoard(); go('pick'); };
$('#resToTitle').onclick = () => { clearTable(); layoutBoard(); updFound(); go('title'); };
