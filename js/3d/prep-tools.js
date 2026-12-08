/* 下ごしらえ：包丁・すりこぎ・下ごしらえの画面 */
let knife = null, masher = null, toolAnim = null, ladle = {visible:false}, plunger = {visible:false};
function buildTools() {
  const sh = new THREE.Shape(); sh.moveTo(-1.5, 0); sh.lineTo(1.2, 0); sh.quadraticCurveTo(1.7, 0, 1.9, .6); sh.lineTo(-1.5, .75); sh.lineTo(-1.5, 0);
  const bl = new THREE.ExtrudeGeometry(sh, {depth:.04, bevelEnabled:false}); bl.translate(0, 0, -.02);
  knife = grp(mesh(bl, M('#dfe5e9', .14, 1)), mesh(rbox(1.4, .34, .24, .1), M('#1d1d1d', .4), [-2.2, .45, 0]), mesh(cyl(.04, .04, .26, 8), M('#bbb', .2, 1), [-1.8, .45, 0], [Math.PI / 2, 0, 0]));
  masher = grp(mesh(cyl(.55, .6, .55, 24), M('#b3834f', .6), [0, .28, 0]), mesh(cyl(.12, .15, 2.2, 12), M('#8a5a2b', .6), [0, 1.65, 0]));
  knife.visible = masher.visible = false; scene.add(knife, masher);
  const steel = M('#c9cdd1', .2, 1);
  ladle = grp(mesh(new THREE.SphereGeometry(.38, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M('#c9cdd1', .2, 1, {side:THREE.DoubleSide})), mesh(cyl(.05, .05, 2.8, 8), steel, [.55, 1.25, 0], [0, 0, -.45]));
  plunger = grp(mesh(rbox(1.3, .9, 1, .08), M('#8a1a14', .5), [0, .45, 0]), grp(mesh(cyl(.07, .07, 1.2, 10), steel, [0, 0, 0]), mesh(cyl(.09, .09, 1.1, 10), M('#1d1d1d', .5), [0, .6, 0], [0, 0, Math.PI / 2])));
  plunger.children[1].position.set(0, 1.55, 0); plunger.position.set(6.3, 0, 2.2);
  ladle.visible = plunger.visible = false; scene.add(ladle, plunger);
  evLight = new THREE.PointLight('#ffd27a', 0, 14, 2); scene.add(evLight);
}
function toolHome() {
  if (!HAS3D || !knife || toolAnim) return;
  const b = BOARD[S.prepSel] || BOARD[0];
  knife.visible = S.phase === 'prep'; masher.visible = false;
  knife.position.set(b[0], 2.9, b[2] + .1); knife.rotation.set(0, 0, 0);
}
function swing(tool, hitY, onHit) { const b = BOARD[S.prepSel]; knife.visible = tool === knife; tool.visible = true; toolAnim = {tool, t:0, hit:false, hitY, onHit, x:b[0], z:b[2]}; }
function updateTool(dt) {
  if (!toolAnim) return;
  const a = toolAnim; a.t += dt; const k = Math.min(1, a.t / .34), up = 2.9;
  const y = k < .45 ? up + (a.hitY - up) * ease(k / .45) : a.hitY + (up - a.hitY) * ease((k - .45) / .55);
  a.tool.position.set(a.x, y, a.z + .1);
  if (!a.hit && k >= .45) { a.hit = true; a.onHit(); }
  if (k >= 1) { toolAnim = null; masher.visible = false; toolHome(); }
}
function renderPrep() {
  $('#pchips').innerHTML = S.picks.map((n, i) => `<button class="chip" data-i="${i}" aria-pressed="${i === S.prepSel}">${n}<small>${SAUCE[n] ? '調味料' : prepWord(S.prep[n]) || 'まるごと'}</small></button>`).join('');
  const st = S.prep[S.picks[S.prepSel]];
  $('#cut').textContent = st && st.cut >= 3 ? 'もう切れない' : 'トントン切る';
  const sauceSel = !!SAUCE[S.picks[S.prepSel]];
  $('#cut').disabled = sauceSel || !!(st && st.cut >= 3);
  $('#mash').disabled = sauceSel || !!(st && st.mash);
  $('#unprep').disabled = !st;
  const f = prepFactor();
  $('#prepHint').textContent = f < .999 ? `火が通りやすくなった：調理の進む速さ ${Math.round(f * 100)}%` : '細かく切るほど火が通りやすく、調理がゆっくり進んで失敗しにくくなります';
  if (sauceSel) $('#prepHint').textContent = '調味料は切らずに、調理のときに鍋やフライパンへ注ぎます';
  toolHome();
}
$('#pchips').onclick = e => { const b = e.target.closest('.chip'); if (!b || toolAnim) return; S.prepSel = +b.dataset.i; renderPrep(); };
$('#cut').onclick = () => {
  if (toolAnim) return;
  const n = S.picks[S.prepSel], st = S.prep[n] || {cut:0};
  if (st.cut >= 3) return;
  const nx = {cut:(st.mash ? 0 : st.cut) + 1};
  const doIt = () => { sfx('cut'); setPrep(n, nx); popText(prepWord(nx) + '！'); cam.shake = .08; for (let i = 0; i < 6 && HAS3D; i++) spawn('steam', V3(BOARD[S.prepSel][0] + rv(1.5), .8, BOARD[S.prepSel][2] + rv(1)), V3(rv(1), 1, rv(1)), .35, .5); renderPrep(); };
  if (HAS3D && knife) swing(knife, .42, doIt); else doIt();
};
$('#mash').onclick = () => {
  if (toolAnim) return;
  const n = S.picks[S.prepSel];
  const doIt = () => { sfx('mash'); setPrep(n, {cut:0, mash:true}); popText('ぐしゃっ！'); cam.shake = .18; renderPrep(); };
  if (HAS3D && masher) swing(masher, .75, doIt); else doIt();
};
$('#unprep').onclick = () => { if (toolAnim) return; setPrep(S.picks[S.prepSel], null); renderPrep(); };
