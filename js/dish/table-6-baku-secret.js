/* DISH のつづき：爆破で作る料理・ひみつのレシピ（はじめの分） */
Object.assign(DISH, {
/* ---- 爆破で作る料理 ---- */
'ポップコーン': () => grp(popBucket(['#fbf1d4', '#fbf1d4', '#f6dd8a'], '#c8302a', .75), dollop('#f3d36a', .28, .3, 2.2, .1)),
'キャラメルポップコーン': () => grp(popBucket(['#d9902a', '#c8781e', '#e8a848'], '#5a3a22', .3)),
'ポン菓子': () => {
  const g = grp(plateG(), mesh(new THREE.PlaneGeometry(3.2, 3.2), M('#ece1c6', .9, 0, {side:THREE.DoubleSide}), [0, Y + .01, 0], [-Math.PI / 2, 0, .3]));
  const geo = sph(.1, 10, 8), ms = [M('#f7eed4', .7), M('#ecd29a', .5), M('#f3e2b0', .6), M('#e2b66a', .35)], top = dome(1.35, 1.05, Y);
  g.add(mesh(sph(1, 32, 16), M('#efdcae', .6), [0, Y, 0], null, [1.25, .85, 1.25]));   // 山の芯（すき間から皿が見えないように）
  for (let i = 0; i < 260; i++) { const [x, z] = inDisc(1.4); g.add(mesh(geo, ms[i % 4], [x, yAt(top, x, z) - rr(0, .12), z], [rr(0, 6), rr(0, 6), 0], [1, .75, 1.7])); }
  return g;
},
'ばくだん丼': () => grp(bowlG(2, 1.6, '#2a1a14', '#7a1a14'), riceG(1.6, .25, 0, 1.2, 0),
  at(chunks('#a8162c', 9, .34, .55, 1.45, 'box', .3), -.75, -.35), at(chunks('#8a4a1e', 28, .14, .55, 1.45, 'blob', .3), .75, -.35),
  at(shred('#1d2a1c', 10, .5, 1.45, .5, .07), 0, .75), mesh(sph(.36, 24, 16), M('#f2a412', .12), [0, 1.62, .2], null, [1, .62, 1]), at(rings('#6aa84a', 8, .08, .45, 1.5), .9, .7)),
/* ---- ひみつのレシピ ---- */
'溶岩焼きステーキ': () => {
  // ひび割れ：同じ線を、色の絵（黒い石＋赤いひび）と光の絵（黒＋オレンジ）の2枚に描く
  const cracks = []; for (let i = 0; i < 14; i++) { let x = rnd() * 256, y = rnd() * 256; const p = [[x, y]]; for (let k = 0; k < 7; k++) { x += (rnd() - .5) * 46; y += (rnd() - .5) * 46; p.push([x, y]); } cracks.push([p, 1.5 + rnd() * 3]); }
  const draw = (bg, col) => ctex(256, 256, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); if (bg !== '#000') for (let i = 0; i < 500; i++) { c.fillStyle = rnd() < .5 ? '#2c2826' : '#121010'; c.fillRect(rnd() * w, rnd() * h, 3, 3); } c.strokeStyle = col; c.lineJoin = 'round'; for (const [p, lw] of cracks) { c.lineWidth = lw; c.beginPath(); c.moveTo(p[0][0], p[0][1]); p.forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); } });
  const t = draw('#1c1a19', '#c8401a'), te = draw('#000', '#ff7a1a');
  const hot = M('#ff6a1a', .4, 0, {emissive:'#ff4a00', emissiveIntensity:1.3});
  const crust = M('#5a2d1c', .4), pink = M('#c4545a', .5), steakCut = () => [pink, pink, crust, crust, crust, crust];   // 切り口（±x）だけ赤い
  const g = grp(mesh(rbox(4.8, .25, 3.8, .08), M('#8a5a32', .7), [0, .12, 0]),
    tagI(mesh(displace(rbox(4.1, .6, 3.1, .25, 4), .06, 1.5), M('#fff', .95, 0, {map:t, emissive:'#ffffff', emissiveMap:te, emissiveIntensity:1.1}), [0, .55, 0]), '溶岩'),
    mesh(rbox(1.7, .45, 1.15, .14), M('#5a2d1c', .4), [-.45, 1.07, -.15], [0, .3, 0]),
    at(grp(mesh(rbox(.42, .45, 1.1, .1), steakCut(), [0, 1.07, 0], [0, 0, .25]), mesh(rbox(.42, .45, 1.1, .1), steakCut(), [.5, 1.05, .05], [0, 0, .25])), .7, .55),
    at(chunks('#ffffff', 30, .06, .9, 1.32, 'box', .7), -.45, -.15));
  for (let i = 0; i < 4; i++) { const a = i / 4 * 6.28 + .4; g.add(mesh(displace(sph(.13, 12, 10), .02, 9, i), hot, [Math.cos(a) * 1.75, .82, Math.sin(a) * 1.3], null, [1, .35, 1])); }   // 石のふちの溶けた所
  return g;
},
'雪見鍋': () => {
  const pot = '#5a3a28', snow = M('#f7f7f2', .9), g = grp(bowlG(2.4, 1.1, pot, '#4a2e20'), liquid('#d9b878', bowlR(2.4, 1.1, .85), .85, .1, .92),
    mesh(rbox(.55, .2, .4, .06), M(pot, .6), [2.55, .95, 0]), mesh(rbox(.55, .2, .4, .06), M(pot, .6), [-2.55, .95, 0]),
    at(slices('#d8a898', 4, .55, 1.15, .06, .86, .4, M('#d8a898', .45)), -1.1, .2), at(slices('#d8a898', 3, .55, 1.15, .06, .86, .4, M('#d8a898', .45)), 1.15, -.3),
    at(chunks('#f4f4ee', 14, .12, .7, .9, 'blob', .9), .9, .9), at(chunks('#f4f4ee', 12, .12, .7, .9, 'blob', .9), -.9, -.9),
    tagI(grp(mesh(displace(sph(.55, 28, 20), .05, 9), snow, [0, 1.3, 0]), mesh(displace(sph(.38, 24, 16), .04, 11, 3), snow, [0, 2.08, 0]),
    mesh(sph(.05, 8, 6), M('#1d1a16', .3), [-.13, 2.16, .33]), mesh(sph(.05, 8, 6), M('#1d1a16', .3), [.13, 2.16, .33]),
    mesh(new THREE.ConeGeometry(.06, .28, 10), M('#ee7a1e', .4), [0, 2.06, .48], [Math.PI / 2, 0, 0])), '雪だるま'),
    leafRing(3, .25, 1.02, '#3f8a2c', .3));
  return g;
},
'恐竜のスコッチエッグ': () => {
  const half = new THREE.SphereGeometry(1, 36, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  const cut = (x, z, ry, tilt) => { const h = grp(mesh(half, crumbMat(), [0, 0, 0], null, [1.35, .85, 1]),
      mesh(new THREE.CircleGeometry(1, 40), M('#c08a4a', .8), [0, .005, 0], [-Math.PI / 2, 0, 0], [1.35, 1, 1]),   // 衣の切り口
      mesh(new THREE.CircleGeometry(1, 40), M('#7a4a2e', .6), [0, .012, 0], [-Math.PI / 2, 0, 0], [1.16, .84, 1]),
      tagI(mesh(new THREE.CircleGeometry(1, 40), M('#fbfaf2', .35), [0, .02, 0], [-Math.PI / 2, 0, 0], [.88, .62, 1]), '恐竜のたまご'),
      tagI(mesh(new THREE.CircleGeometry(1, 40), M('#f29012', .2), [.08, .03, 0], [-Math.PI / 2, 0, 0], [.46, .38, 1]), '恐竜のたまご'));
    h.rotation.set(tilt, ry, 0); h.position.set(x, Y + .85, z); return h; };
  const shell = M('#fff', .5, 0, {map:speck('#cfd8a8', ['#6a7a3a', '#8a6a3a', '#4a5a2a'], 260, 5), side:THREE.DoubleSide});   // 恐竜のたまごの殻のかけら
  const bits = grp(); [[1.7, -1.1, .2], [1.95, -.5, 1.4], [1.45, -.55, 2.6]].forEach(([x, z, r]) => bits.add(mesh(new THREE.SphereGeometry(.42, 16, 8, 0, 1.6, 0, 1.1), shell, [x, Y + .05, z], [Math.PI, r, 0]))); tagI(bits, '恐竜のたまご');
  return grp(plateG(), CAB(-1.3, -.9, .9, 60), cut(.2, -.3, .15, .12), cut(.45, 1.1, -.35, .55), bits, lemon(-1.6, Y, 1, .4), dollop('#3a1a08', .3, -.7, Y + .1, .45));
},
'ビッグバン': () => {
  const g = grp(plateG(2.6, '#141a3a'));
  g.add(mesh(sph(.5, 32, 24), M('#ffb040', .3, 0, {emissive:'#ff9a20', emissiveIntensity:1.4}), [0, Y + .55, 0]));
  g.add(mesh(sph(.34, 24, 16), basic('#fff4c0', .9, true), [0, Y + .55, 0]));   // 芯の白い光
  [[.7, .3], [1, .14]].forEach(([r, o]) => { const s = mesh(sph(r, 24, 16), basic('#ffa030', o, true), [0, Y + .55, 0]); s.castShadow = false; g.add(s); });   // まわりの光
  g.add(mesh(new THREE.TorusGeometry(.95, .045, 8, 64), basic('#ffd080', .7, true), [0, Y + .55, 0], [Math.PI / 2 - .25, 0, 0]));
  const cols = ['#ffffff', '#9ad0ff', '#ff9ad0', '#ffe08a'].map(c => M(c, .3, 0, {emissive:c, emissiveIntensity:.9})), dot = sph(1, 8, 6);
  for (let arm = 0; arm < 2; arm++) for (let i = 0; i < 46; i++) { const t = i / 46, a = arm * Math.PI + t * 4.6, r = .7 + t * 1.55; g.add(mesh(dot, cols[i % 4], [Math.cos(a) * r + rr(-.1, .1), Y + .18 + (1 - t) * .15, Math.sin(a) * r + rr(-.1, .1)], null, rr(.04, .1))); }
  const rock = M('#4a403a', .8, .3);
  [[1.3, -.6, .32], [-1.1, .9, .26], [.4, 1.5, .2], [-1.6, -.5, .18]].forEach(([x, z, s], i) => g.add(mesh(displace(sph(s, 16, 12), s * .25, 3 / s, i + 30), rock, [x, Y + s * .8, z])));
  const hot = M('#ff6a1a', .4, 0, {emissive:'#ff4a00', emissiveIntensity:1.3});
  for (let i = 0; i < 6; i++) { const [x, z] = inDisc(1.9); g.add(mesh(displace(sph(.1, 10, 8), .02, 12, i), hot, [x, Y + .12, z])); }
  [[-.9, -1.3, .5], [1.5, .9, -.8]].forEach(([x, z, ry]) => g.add(mesh(cyl(.11, .11, .7, 16), M('#c42a1e', .5), [x, Y + .12, z], [0, ry, Math.PI / 2])));
  return g;
}
});
