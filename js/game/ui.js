/* ================= UI ================= */
function show(id) { for (const s of document.querySelectorAll('.scr')) s.hidden = s.id !== id; }
function go(phase) {
  S.phase = phase;
  show({title:'sTitle', pick:'sPick', prep:'sPrep', method:'sMethod', heat:'sHeat', taste:'sTaste', result:'sResult', book:'sBook'}[phase]);
  setShot(phase);
  toolHome();
  sndPhase(phase); placeSnd();
}
$('#jrow').innerHTML = JUDGES.map(([k, , br]) => `<div><span class="face ${k}">${faceSvg(k)}</span>${br}</div>`).join('');
function updFound() { const t = foundText(); const f = $('#foundT'); f.textContent = t; f.hidden = !t; }
updFound();
$('#go').onclick = () => { renderPick(); go('pick'); };

function renderTabs() {
  $('#tabs').innerHTML = CATS.map(([k, l]) => {
    const n = S.picks.filter(x => CAT_OF[x] === k).length;
    return `<button class="tab${k === 'odd' ? ' odd' : ''}" role="tab" aria-selected="${k === S.cat}" data-c="${k}">${l}${n ? `<b>${n}</b>` : ''}</button>`;
  }).join('');
}
function renderChips() {
  $('#chips').innerHTML = [0, 1, 2].map(i => { const n = S.picks[i]; return n ? `<button class="chip on" data-r="${n}" aria-label="${n}を外す">${n}</button>` : `<div class="chip">${i + 1}つめ</div>`; }).join('');
  $('#cnt').textContent = `${S.picks.length} / 3`;
  $('#toMethod').disabled = S.picks.length < 3;
  $('#pickHint').textContent = S.picks.length >= 3 ? 'まな板の食材をタップすると棚にもどせます' : '棚の食材をタップするとまな板にのります';
  if (!HAS3D) $('#fb').innerHTML = ING_BY_CAT[S.cat].map(n => `<button class="${S.picks.includes(n) ? 'on' : ''}" data-i="${n}">${n}</button>`).join('');
}
function renderPick() { renderTabs(); renderChips(); showShelf(S.cat); }
function togglePick(n) {
  const i = S.picks.indexOf(n);
  if (i >= 0) { S.picks.splice(i, 1); sendBack(n); sfx('back'); }
  else if (S.picks.length < 3) { S.picks.push(n); sfx('put', {at:HAS3D ? .5 : 0}); }
  else return;
  layoutBoard(); renderTabs(); renderChips();
}
$('#tabs').onclick = e => { const b = e.target.closest('.tab'); if (!b) return; S.cat = b.dataset.c; renderPick(); };
$('#chips').onclick = e => { const b = e.target.closest('.chip.on'); if (b) togglePick(b.dataset.r); };
$('#fb').onclick = e => { const b = e.target.closest('button'); if (b) togglePick(b.dataset.i); };
$('#rand').onclick = () => {
  const r = Math.random(); let np;
  if (r < .2) np = pick(REAL_DISHES).ing.slice();
  else if (r < .65) np = shuffle(ALL.filter(x => !isOdd(x))).slice(0, 2).concat(pick(ALL.filter(isOdd)));
  else np = shuffle(ALL).slice(0, 3);
  np = shuffle(np);
  const old = S.picks.slice(); S.picks = np;
  S.cat = CAT_OF[np[0]];
  for (const n of old) if (!np.includes(n)) sendBack(n);
  renderPick(); layoutBoard();
  sfx('whoosh'); np.forEach((n, i) => sfx('put', {at:.5 + i * .09}));
};
$('#toMethod').onclick = () => { if (S.picks.length < 3) return; S.prepSel = 0; go('prep'); renderPrep(); };
$('#pickToTitle').onclick = () => { updFound(); go('title'); };
$('#backPick2').onclick = () => { renderPick(); go('pick'); };
$('#toStove').onclick = () => {
  if (toolAnim) return;
  if (HAS3D) S.picks.forEach((n, i) => tween(vis(n), TRAY[i], .7, .9, 3, i * .08));
  sfx('whoosh'); renderMethod(); go('method');
};
$('#backPick').onclick = () => { layoutBoard(); go('prep'); renderPrep(); };

let THUMBS = {};
/* 調理法のボタンの道具の絵。前は2つめの WebGL を作っていて起動がとても遅かったので、台所の renderer で小さな的（render target）に描いて読み出す */
function makeThumbs() {
  const W = 320, rt = new THREE.WebGLRenderTarget(W, W);   // 倍の大きさで描いて縮める（ふちのギザギザを消す）
  const out = document.createElement('canvas'); out.width = out.height = 160; const og = out.getContext('2d');
  rt.texture.encoding = THREE.sRGBEncoding;
  const old = new THREE.Color(), oldA = renderer.getClearAlpha(); renderer.getClearColor(old);
  try {
    const s = new THREE.Scene(); s.environment = scene.environment;
    s.add(new THREE.HemisphereLight('#ffffff', '#776655', .7)); const dl = new THREE.DirectionalLight('#ffffff', 1.3); dl.position.set(3, 6, 5); s.add(dl);
    const c = new THREE.PerspectiveCamera(30, 1, .1, 100), px = new Uint8Array(W * W * 4);
    const cv = document.createElement('canvas'); cv.width = cv.height = W; const g = cv.getContext('2d'), img = g.createImageData(W, W);
    renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0);
    for (const k of Object.keys(METH)) {
      const o = tool(k).clone(); s.add(o);
      const b = new THREE.Box3().setFromObject(o), sp = new THREE.Sphere(); b.getBoundingSphere(sp);
      const d = sp.radius / Math.sin(15 * Math.PI / 180) * 1.02;
      c.position.copy(sp.center).add(V3(0, .75, 1).normalize().multiplyScalar(d)); c.lookAt(sp.center);
      renderer.clear(); renderer.render(s, c); renderer.readRenderTargetPixels(rt, 0, 0, W, W, px);
      for (let y = 0; y < W; y++) img.data.set(px.subarray((W - 1 - y) * W * 4, (W - y) * W * 4), y * W * 4);   // 上下を戻す
      g.putImageData(img, 0, 0); og.clearRect(0, 0, 160, 160); og.drawImage(cv, 0, 0, 160, 160); THUMBS[k] = out.toDataURL(); s.remove(o);
    }
  } catch (e) { THUMBS = {}; }
  renderer.setRenderTarget(null); renderer.setClearColor(old, oldA); rt.dispose();
}
function renderMethod() {
  if (HAS3D && !Object.keys(THUMBS).length) makeThumbs();
  $('#meths').innerHTML = Object.entries(METH).map(([k, v]) => `<button class="btn meth${k === 'baku' ? ' boom' : ''}" data-m="${k}">${THUMBS[k] ? `<img src="${THUMBS[k]}" alt="">` : '<span></span>'}<span>${v.n}<small>${v.note}</small></span></button>`).join('');
}
$('#meths').onclick = e => { const b = e.target.closest('.meth'); if (!b) return; S.m = b.dataset.m; startHeat(); };
