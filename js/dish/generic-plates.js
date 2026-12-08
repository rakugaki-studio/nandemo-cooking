/* でっち上げ料理：焼く・煮る・揚げるの盛りつけ */
/* 焼く：炒め物の山／チャーハン／焼きそば／トースト */
function sautePlate(solids, sauces, prep) {
  const g = grp(plateG());
  const glazeSrc = sauces.find(n => ['glaze', 'pool', 'drizzle'].includes(SAUCE[n][1]));
  const gc = glazeSrc ? SAUCE[glazeSrc][0] : '#6a3414';
  const baseIng = solids.find(n => STAPLE_BASE[n] && !(prep[n] && (prep[n].cut || prep[n].mash)));
  const kind = baseIng && STAPLE_BASE[baseIng];
  const cheese = solids.includes('チーズ') && !(prep['チーズ'] && prep['チーズ'].mash);
  const rest = solids.filter(n => n !== baseIng && !(cheese && n === 'チーズ'));
  const main = new THREE.Group(); g.add(main);
  let R, yfn, N, sink, crumbN;
  if (kind === 'rice') { R = 1.5; main.add(riceG(R, .85, 0, Y, 0, tintHex('#ecd29a', gc, glazeSrc ? .4 : .15))); yfn = dome(R, .85, Y); N = 12; sink = .45; crumbN = 40; }
  else if (kind === 'noodle' || kind === 'udon') { R = 1.5; const nc = {'中華麺':'#e6c255', 'パスタ':'#ecd590', 'そば':'#8c7d6a', 'うどん':'#f6f2e6'}[baseIng]; const nd = noodles(nc, R, .75, Y, 34, kind === 'udon' ? .11 : .055); glaze(nd, gc, .3); main.add(nd); yfn = para(R, .5, Y + .08); N = 12; sink = .35; crumbN = 16; }
  else if (kind === 'toast') { main.add(toast(0, Y, 0, .3)); R = .78; yfn = Y + .34; N = 7; sink = .1; crumbN = 6; }
  else if (kind === 'mochi') { main.add(mesh(displace(sph(1.3, 32, 16), .08, 2), M('#f6f4ec', .5), [0, Y + .05, 0], null, [1, .22, 1])); R = 1; yfn = dome(1.3, .29, Y + .05); N = 9; sink = .2; crumbN = 8; }
  else {
    R = 1.2; main.position.set(.38, 0, .22);
    main.add(pool(gc, R + .14, 0, Y, 0, .1));
    const body = mesh(displace(new THREE.SphereGeometry(R, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2), .05, 3), M('#fff', .4, 0, {map:speck(tintHex(gc, mixHex(rest, gc, .5), .3), [gc, mixHex(rest, gc, .7)], 900, 3)}), [0, Y, 0], null, [1, .5, 1]);
    main.add(body); yfn = dome(R, .6, Y); N = 24; sink = .35; crumbN = 34;
    g.add(at(shred('#cfe9a8', 70, .8, Y, .9, .05), -1.35, -.75), cherryTomato(-1.05, .05), cherryTomato(-1.6, -.2));
  }
  const pile = new THREE.Group(), oddPile = new THREE.Group();
  if (rest.length) {
    pile.add(crumbsOf(rest, crumbN, .13, R * .9, yfn));
    const bits = bitsFor(rest, 'yaku', prep, N, .72), sp = spots(bits.length, R * .78);
    bits.forEach((w, i) => (isOdd(w.userData.n) ? oddPile : pile).add(layOn(w, sp[i][0], sp[i][1], yfn, isOdd(w.userData.n) ? (cheese ? -.4 : .1) : sink)));
  }
  treat(pile, 'sear'); glaze(pile, gc, .25, .22); treat(oddPile, 'sear'); main.add(pile, oddPile);
  if (cheese) main.add(meltCheese(R * .72, yAt(yfn, 0, 0) + .08));
  const top = Math.max(yAt(yfn, 0, 0) + .25, rest.length ? topOf(pile) - .15 : 0);
  sauceTop(main, sauces, 'yaku', Math.min(top, Y + 1.3), glazeSrc && ['glaze', 'pool'].includes(SAUCE[glazeSrc][1]) ? glazeSrc : null);
  main.add(at(rings('#6aa84a', 9, .09, .5, top - .05), 0, 0), chunks('#efe4c8', 24, .045, .7, top - .08, 'blob', .5));
  if (kind === 'rice' || kind === 'noodle' || kind === 'udon') main.add(at(shred('#d6303a', 9, .28, Y + .1, .32, .05), 1.25, .85));
  if (kind === 'toast' || kind === 'mochi') g.add(parsley(-1.5, Y, 1));
  return g;
}
/* 煮る：具の種類ごとに区画を分けて盛る（鍋・ラーメンの盛り方） */
function stewBowl(solids, sauces, prep) {
  const base = 1, g = grp(bowlG(2.3, 1.4, '#3a4a44'));
  const brothCol = sauces.length ? SAUCE[sauces[0]][2] : mixHex(solids, '#c9934a', .15);
  const baseIng = solids.find(n => STAPLE_BASE[n] && !(prep[n] && (prep[n].cut || prep[n].mash)));
  const kind = baseIng && STAPLE_BASE[baseIng];
  const cheese = solids.includes('チーズ') && !(prep['チーズ'] && prep['チーズ'].mash);
  const rest = solids.filter(n => n !== baseIng && !(cheese && n === 'チーズ'));
  if (kind === 'rice') g.add(riceG(1.55, .45, 0, base - .35, 0));
  if (kind === 'noodle' || kind === 'udon') g.add(noodles({'中華麺':'#e6c255', 'パスタ':'#ecd590', 'そば':'#8c7d6a', 'うどん':'#f6f2e6'}[baseIng], 1.5, .32, base - .16, 34, kind === 'udon' ? .11 : .055));
  if (kind === 'toast') g.add(mesh(rbox(1.3, .3, 1.3, .1), M('#fff', .85, 0, {map:speck('#d9a55c', ['#c48a42', '#e9c27c'], 500, 2)}), [.2, base + .05, -.2], [.2, .4, .1]));
  if (kind === 'mochi') g.add(mesh(displace(sph(.7, 24, 16), .06, 2), M('#f6f4ec', .5), [.1, base + .02, .1], null, [1.2, .4, 1]));
  g.add(liquid(brothCol, bowlR(2.3, 1.4, base), base, .14));
  const oil = M('#f4cf6a', .05, 0, {transparent:true, opacity:.5});
  for (let i = 0; i < 16; i++) { const [x, z] = inDisc(1.7), r = rr(.04, .12); g.add(mesh(cyl(r, r, .01, 14), oil, [x, base + .025, z])); }
  const yfn = para(1.7, .1, base), pile = new THREE.Group();
  const nr = rest.length;
  rest.forEach((n, j) => {
    const bits = dishBits(n, 'niru', prep, nr === 1 ? 10 : 7, .6);
    const a = j / nr * 6.28 + .5, cx = nr === 1 ? 0 : Math.cos(a) * .9, cz = nr === 1 ? 0 : Math.sin(a) * .8, sp = spots(bits.length, nr === 1 ? 1.15 : .55);
    bits.forEach((w, i) => pile.add(layOn(w, cx + sp[i][0], cz + sp[i][1], yfn, isOdd(n) ? .25 : .5, .3)));
  });
  if (nr) pile.add(crumbsOf(rest, 14, .12, 1.5, base - .02));
  treat(pile, 'stew'); glaze(pile, brothCol, .22, .3); g.add(pile);
  if (cheese) g.add(meltCheese(.75, base + .03));
  sauceTop(g, sauces, 'niru', base + .15, sauces[0]);
  g.add(rings('#6aa84a', 8, .09, .3, base + .12), mitsuba(.1, base + .22, -.05));
  return g;
}
/* 揚げる：具ごとの揚げ物の形で、紙の上に積む */
const AGE = {'イカ':'ring', '玉ねぎ':'ring', '豚バラ肉':'cut', '牛肉':'cut', 'サバ':'cut', 'マグロ':'cut', 'サーモン':'cut', '鶏もも肉':'kara', 'ひき肉':'kara', 'タコ':'kara', 'たまご':'kara', 'じゃがいも':'stick', 'にんじん':'stick', 'チーズ':'stick', 'なす':'disc', 'バナナ':'disc', 'トマト':'disc', 'キャベツ':'kaki', '納豆':'kaki', '長ねぎ':'kaki', '豆腐':'cube'};
function friedBits(n, prep, k) {
  const st = prep[n], kind = AGE[n];
  if (!kind || isOdd(n) || (st && (st.cut >= 3 || st.mash))) { const ps = modelPieces(n, prep, Math.min(k, isOdd(n) ? 2 : 3), isOdd(n) ? 1.15 : .85); ps.forEach(w => { treat(w, 'fry'); w.children[0].scale.multiplyScalar(1.1); w.userData.h *= 1.1; }); return ps; }
  const inner = FORM[n] ? (FORM[n][1] === 'saba' ? '#c9b8a8' : Array.isArray(FORM[n][1]) ? FORM[n][1][0] : FORM[n][1]) : '#f3e3cf';
  const out = [];
  for (let i = 0; i < k; i++) {
    let w;
    if (kind === 'ring') { w = grp(mesh(new THREE.TorusGeometry(.42, .17, 10, 24).rotateX(Math.PI / 2), crumbMat())); w.userData.h = .34; }
    else if (kind === 'cut') { w = grp(mesh(rbox(.5, .42, 1.4, .1, 2), crumbMat()), mesh(new THREE.PlaneGeometry(.36, .3), M(inner, .6), [0, 0, .705])); w.userData.h = .42; }
    else if (kind === 'kara') { w = grp(mesh(displace(displace(sph(.4, 22, 16), .08, 4, i * 2.3), .02, 15, i), crumbMat(), null, null, [1, .8, 1])); w.userData.h = .64; }
    else if (kind === 'stick') { w = grp(mesh(rbox(.24, .22, 1.1, .08, 2), n === 'じゃがいも' ? M('#e8b84a', .5) : tempMat())); w.userData.h = .22; }
    else if (kind === 'disc') { w = grp(mesh(displace(cyl(.42, .42, .18, 20), .03, 6, i), tempMat()), mesh(cyl(.3, .3, .19, 16), M(inner, .5))); w.userData.h = .19; }
    else if (kind === 'cube') { w = grp(mesh(rbox(.6, .5, .6, .12, 2), M('#fff', .6, 0, {map:speck('#d9a85a', ['#e9c27c', '#c48a42'], 600, 2)}))); w.userData.h = .5; }
    else { w = grp(mesh(displace(sph(.55, 24, 14), .12, 3, i), tempMat(), null, null, [1, .4, 1]), at(shred(inner, 10, .4, .1, .4, .06), 0, 0)); w.userData.h = .45; }
    w.children[0].scale.multiplyScalar(rr(.9, 1.1)); out.push(w);
  }
  const lv = st ? st.cut : 0;
  if (lv === 1) { out.forEach(w => sizeBit(w, 1.3)); return out.slice(0, Math.max(1, Math.ceil(k * .7))); }   // ざく切り：大きいフライが少し
  if (lv === 2) { out.forEach(w => sizeBit(w, .7)); for (let i = 0, L = out.length; i < L; i++) { const c = out[i].clone(); out.push(c); } }   // こま切れ：小さいのがたくさん
  return out;
}
function friedPlate(solids, sauces, prep) {
  const g = grp(plateG(), at(shred('#cfe9a8', 70, .85, Y, .9, .05), -1.25, -1.05), lemon(1.75, Y, -1, .4), mesh(new THREE.PlaneGeometry(2.8, 2.8), M('#f6f3ea', .9, 0, {side:THREE.DoubleSide}), [.2, Y + .015, .3], [-Math.PI / 2, 0, .3]));
  const k = Math.ceil(10 / solids.length), odd = [], rest = [];
  solids.forEach(n => (isOdd(n) ? odd : rest).push(...friedBits(n, prep, k)));
  const bits = odd.slice(0, 4).reverse().concat(shuffle(rest)).slice(0, 10).reverse();   // bottom layer first, odd things on top
  const slots = []; for (let i = 0; i < 6; i++) slots.push([Math.cos(i * 1.05) * .85, Math.sin(i * 1.05) * .75, 0]);
  for (let i = 0; i < 3; i++) slots.push([Math.cos(i * 2.09 + .5) * .38, Math.sin(i * 2.09 + .5) * .34, 1]);
  slots.push([0, 0, 2]);
  const cx = .2, cz = .3, pile = new THREE.Group();
  const lift = [Y + .02, Y + .3, Y + .58];
  bits.forEach((w, i) => { const s = slots[Math.min(i, slots.length - 1)]; pile.add(layOn(w, cx + s[0], cz + s[1], lift[s[2]], 0, s[2] ? .7 : .4)); });
  g.add(pile);
  sauceTop(g, sauces, 'ageru', Math.min(topOf(pile) + .02, Y + 1.4));
  g.add(parsley(-.5, Y + .02, 1.6));
  return g;
}
function genericDish(picks, m, prep = {}) {
  const sauces = picks.filter(n => SAUCE[n]); const solids = picks.filter(n => !SAUCE[n]);
  if (solids.length) return m === 'ageru' ? friedPlate(solids, sauces, prep) : m === 'niru' ? stewBowl(solids, sauces, prep) : sautePlate(solids, sauces, prep);
  const g = new THREE.Group();
  let base = Y;
  const brothCol = sauces.length ? SAUCE[sauces[0]][2] : '#c99a5a';
  if (m === 'niru') { g.add(bowlG(2.3, 1.4, '#3a4a44')); base = 1; }
  else g.add(plateG());
  if (m === 'niru') g.add(liquid(brothCol, bowlR(2.3, 1.4, base), base, .2));
  if (m === 'ageru') { g.add(CAB(-1.2, -1, .9, 60)); for (let i = 0; i < 6; i++) g.add(karaage(rr(-.7, .9), base, rr(-.3, .8), .38)); }
  sauces.forEach((n, i) => { const [col, kind] = SAUCE[n]; if (m === 'niru' && i === 0) return; if (kind === 'lattice') g.add(lattice(col, 1.1, base + .12)); else if (kind === 'sprinkle') g.add(chunks(col, 70, .06, 1.5, base + .04, 'box', .7)); else if (kind === 'dollop') g.add(dollop(col, .45, rr(-.5, .5), base + .1, rr(-.5, .5))); else if (kind === 'drizzle') g.add(drizzle(col, 1.1, base + .1, rr(0, 3))); else g.add(pool(col, (m === 'niru' ? 1.2 : 1.7) - i * .4, rr(-.2, .2), base + .02 + i * .03, rr(-.2, .2), .12)); });
  g.add(parsley(-1.4, base, .9)); return g;
}
