Object.assign(DISH, {
/* ---- ひみつのレシピ（4回目） ---- */
'UFOたこ焼き': () => { const g = grp(mesh(rbox(3.8, .12, 2.5, .05), M('#e9d9b4', .85), [0, .06, 0])), ball = M('#b8743a', .6), sauce = M('#3e1d0c', .2);
  const tako = (x, y, z, i) => grp(mesh(displace(sph(.4, 24, 16), .03, 5, i), ball, [x, y, z]), mesh(new THREE.SphereGeometry(.415, 24, 10, 0, Math.PI * 2, 0, 1), sauce, [x, y, z]));
  for (let i = 0; i < 8; i++) if (i !== 2) g.add(tako((i % 4 - 1.5) * .85, .5, (Math.floor(i / 4) - .5) * .9, i));
  g.add(drizzle('#f6eccb', 1.6, .92, .15, .05, 10), chunks('#4c8a35', 30, .05, 1.6, .9, 'box'));
  // UFOが1個さらっていく：光の柱と、浮いたたこ焼き
  g.add(tako(.425, 1.55, -.45, 9), mesh(cyl(.3, .75, 1.7, 28, true), basic('#fff2b0', .22, true), [.425, 1.35, -.45]), oddProp('UFO', 1.5, [.425, 2.15, -.45], [0, .3, 0])); return g; },
'恐竜の目玉焼き': () => { const shell = M('#fff', .5, 0, {map:speck('#cfe0ae', ['#6e9a4f', '#8aa860'], 200, 7), side:THREE.DoubleSide});
  const egg = tagI(grp(pool('#fbfaf4', 2.2, 0, Y + .02, 0, .25), mesh(sph(.75, 32, 20), M('#f29012', .12), [.2, Y + .2, -.1], null, [1, .5, 1]),
    mesh(new THREE.SphereGeometry(.6, 16, 8, 0, 1.8, 0, 1.2), shell, [2.35, Y + .6, 1.3], [2.5, .5, 0]), mesh(new THREE.SphereGeometry(.5, 16, 8, 0, 1.6, 0, 1.1), shell, [-2.4, Y + .5, -1.3], [2.4, 2, 0])), '恐竜のたまご');
  return grp(plateG(3, '#2a2622'), egg, at(slices('#b5503a', 3, .45, 1.6, .07, Y + .16, .45), -1.1, 1), chunks('#ffffff', 25, .04, 1.5, Y + .3, 'box', .7)); },
'トイレットペーパーのクレープ': () => { const paper = M('#fff', .9, 0, {map:speck('#f6f0dc', ['#e2b66a', '#c98a45', '#efe6cc'], 500, 5), side:THREE.DoubleSide}), ban = [M('#e8d27a', .5), M('#f6eab0', .5), M('#f6eab0', .5)];
  // 巻いたまま焼いた紙：ロールから1枚ほどいて、クリームとバナナをのせた
  const g = grp(plateG(), oddProp('トイレットペーパー', 1.1, [-1.2, Y, -1.1], [0, .3, 0]), tagI(mesh(new THREE.PlaneGeometry(1.2, 2.7), paper, [.2, Y + .03, .3], [-Math.PI / 2, 0, .5]), 'トイレットペーパー'));
  for (let i = 1; i < 4; i++) { const s = i * .65 - 1.25; g.add(mesh(new THREE.BoxGeometry(1.1, .005, .02), M('#c8c2b0', .8), [.2 - .479 * s, Y + .04, .3 - .878 * s], [0, .5, 0])); }   // ミシン目
  [[.15, 1], [.45, .8], [.7, .2], [.95, .9]].forEach(([s, k], i) => { const x = .2 + .479 * s + (k - .6) * .5, z = .3 + .878 * s - (k - .6) * .3; g.add(i % 2 ? mesh(cyl(.24, .24, .1, 20), ban, [x, Y + .1, z]) : mesh(displace(sph(.3, 16, 12), .05, 6, i), M('#fbf7ee', .5), [x, Y + .18, z], null, [1, .7, 1])); });
  return g; },
'長靴ラーメン': () => { const boot = oddProp('長靴', 2.6, [0, Y, 0], [0, .5, 0]), g = grp(plateG(2.6, '#2a2622'), boot), nd = M('#e9c46a', .4);
  const tp = ringTop(boot);
  if (tp) {
    g.add(mesh(cyl(.42, .42, .04, 24), M('#a8642c', .2), [tp.x, tp.y - .04, tp.z]));
    g.add(at(noodles('#e9c46a', .38, .35, tp.y - .03, 14, .045), tp.x, tp.z));   // 口に盛った麺
    for (let i = 0; i < 4; i++) { const a = i * 1.6 + rr(-.2, .2), dx = Math.cos(a), dz = Math.sin(a);
      g.add(mesh(tube([[tp.x + dx * .2, tp.y + .1, tp.z + dz * .2], [tp.x + dx * .45, tp.y + .05, tp.z + dz * .45], [tp.x + dx * .52, tp.y - .3, tp.z + dz * .52], [tp.x + dx * .6 + dz * .1, tp.y - .55, tp.z + dz * .6 - dx * .1]], () => .045, 20, 5), nd)); }   // ふちから垂れる麺
    g.add(mesh(cyl(.17, .17, .06, 20), [M('#f4f0e8', .5), M('#f4f0e8', .5), M('#f4f0e8', .5)], [tp.x + .1, tp.y + .05, tp.z - .1], [.3, 0, .2]), mesh(rbox(.5, .45, .02, .01), M('#1d2a1c', .6), [tp.x - .2, tp.y + .15, tp.z + .15], [-.2, .5, 0]));
  }
  g.add(at(rings('#6aa84a', 8, .08, .5, Y + .05), 1.5, 1)); return g; },
'溶岩チョコフォンデュ': () => { const te = ctex(256, 256, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ff6a1a'; c.lineJoin = 'round'; for (let i = 0; i < 12; i++) { let x = rnd() * w, y = rnd() * h; c.lineWidth = 1.5 + rnd() * 3; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 7; k++) { x += (rnd() - .5) * 46; y += (rnd() - .5) * 46; c.lineTo(x, y); } c.stroke(); } });
  const rock = tagI(mesh(displace(lathe([[0, 0], [.9, 0], [1.25, .5], [1.25, 1.1], [1.05, 1.15], [.95, .6], [0, .45]], 32), .1, 3), M('#2a2220', .9, 0, {emissive:'#ffffff', emissiveMap:te, emissiveIntensity:1.2, side:THREE.DoubleSide}), [0, Y, 0]), '溶岩');
  const g = grp(plateG(2.8, '#3a3632'), rock, mesh(cyl(1, 1, .05, 32), M('#2e140a', .3, 0, {emissive:'#ff4a00', emissiveIntensity:.06}), [0, Y + 1, 0]));
  for (let i = 0; i < 5; i++) { const [x, z] = inDisc(.7); g.add(mesh(sph(rr(.06, .1), 10, 8), M('#5a2a14', .1), [x, Y + 1.04, z], null, [1, .5, 1])); }   // 煮え立つ泡
  [[1.8, .5], [1.4, 1.4], [-1.7, .8], [-1.3, -1.3], [1.5, -1.3]].forEach(([x, z], i) => { const s = tagI(norm(MD['いちご'](), .55), 'いちご'); s.position.set(x, Y, z); s.rotation.y = i; g.add(s); });
  const st = tagI(norm(MD['いちご'](), .5), 'いちご'); st.position.set(.5, Y + 1.15, 0); st.rotation.z = .4;
  g.add(st, mesh(cyl(.025, .025, 1.6, 6), M('#d8c39a', .7), [.8, Y + 1.85, 0], [0, 0, .5])); return g; },
'呪いの丑の刻そば': () => { const g = grp(bowlG(2, 1.4, '#1d1a16', '#2a1a14'), liquid('#3a2010', bowlR(2, 1.4, 1.05), 1.05, .15), noodles('#6a5a48', 1.3, .2, 1.02, 22, .05),
    oddProp('呪いのわら人形', 1.5, [.35, .95, -.25], [0, -.3, .15]), rings('#6aa84a', 10, .08, 1.2, 1.12), mesh(rbox(.8, .03, .8, .01), M('#1d2a1c', .6), [-.9, 1.15, .6], [-.2, .5, .1]));
  for (let i = 0; i < 4; i++) g.add(mesh(sph(.3 + i * .06, 14, 10), basic('#8a7aa8', .16), [-.4 + i * .3, 1.6 + i * .45, -.3 - i * .1]));   // 立ちのぼる黒い気配
  return g; },
'勇者のフィッシュ＆チップス': () => { const steel = M('#d8dde2', .15, .9), gold = M('#d4a83a', .3, .8), bt = M('#fff', .55, 0, {map:speck('#e2b060', ['#c8842e', '#f2d08a'], 800, 3)});
  const news = ctex(256, 256, (c, w, h) => { c.fillStyle = '#ece6d6'; c.fillRect(0, 0, w, h); c.fillStyle = '#9a948a'; for (let y = 20; y < h; y += 14) for (let x = 12; x < w - 20; x += 84) c.fillRect(x, y, 70 - rnd() * 20, 5); c.fillStyle = '#5a564e'; c.fillRect(12, 4, 150, 10); });
  const g = grp(mesh(rbox(4.4, .12, 3.2, .04), M('#6a4a2a', .7), [0, .06, 0]), mesh(new THREE.PlaneGeometry(3.4, 2.6), M('#fff', .9, 0, {map:news, side:THREE.DoubleSide}), [0, .13, 0], [-Math.PI / 2, 0, .15]));
  const fish = (x, z, r, i) => { const geo = capsule(.42, 1.4); geo.center(); return mesh(displace(geo, .06, 4, i), bt, [x, .5, z], [Math.PI / 2, 0, r], [1, 1, .7]); };
  g.add(fish(-.5, -.3, .25, 1), fish(.15, .45, -.15, 2), mesh(new THREE.CircleGeometry(.36, 24), M('#ee8a5a', .45), [.95, .5, .37], [0, Math.PI / 2 - .15, 0], [1, .7, 1]));   // 切り口はサーモン
  const fm = M('#e8b04a', .6); for (let i = 0; i < 16; i++) { const [x, z] = inDisc(.6); g.add(mesh(rbox(.14, .14, .95, .03), fm, [x + 1.1, .22 + (i % 4) * .12, z - .7], [rr(-.2, .2), rr(0, 3), rr(-.2, .2)])); }
  // 魚に突き立てた伝説の剣
  const sword = tagI(grp(mesh(rbox(.3, 2.4, .07, .03), steel, [0, 1.2, 0]), mesh(new THREE.ConeGeometry(.15, .35, 4), steel, [0, -.17, 0], [Math.PI, 0, 0], [1, 1, .25]), mesh(rbox(1, .14, .14, .05), gold, [0, 2.45, 0]),
    mesh(cyl(.08, .08, .8, 12), M('#5a3020', .7), [0, 2.9, 0]), mesh(sph(.13, 14, 10), gold, [0, 3.35, 0]), mesh(sph(.08, 12, 8), M('#2a6ae0', .1, .2, {emissive:'#2a6ae0', emissiveIntensity:.5}), [0, 2.45, .08])), '伝説の剣');
  sword.scale.setScalar(.62); sword.position.set(-.5, .45, -.3); sword.rotation.set(0, .3, .18); g.add(sword, lemon(-1.6, .13, .9, .3)); return g; },
'メテオアイス': () => { const glass = M('#dfeff2', .05, 0, {transparent:true, opacity:.35, side:THREE.DoubleSide}), van = M('#f6efdc', .6), ch = M('#4a2414', .5);
  const g = grp(mesh(lathe([[0, 0], [.7, 0], [.25, .1], [.2, .5], [1.5, .8], [1.6, 1.4], [1.55, 1.4]], 40), glass),
    mesh(displace(sph(.7, 24, 16), .06, 4), van, [-.5, 1.25, .25]), mesh(displace(sph(.65, 24, 16), .06, 4, 2), ch, [.5, 1.2, .35]),
    oddProp('隕石', 1.1, [0, 1.7, -.05], [.3, .5, .2]));
  for (let i = 0; i < 3; i++) g.add(mesh(sph(.25 + i * .08, 12, 8), basic('#9a948a', .3), [-.3 - i * .35, 2.4 + i * .4, -.8 - i * .3]));   // 落ちてきた煙
  for (let i = 0; i < 10; i++) { const a = rr(0, 6.3), d = rr(1.8, 2.6); g.add(mesh(displace(sph(rr(.08, .16), 10, 8), .02, 9, i), i % 2 ? van : ch, [Math.cos(a) * d, .06, Math.sin(a) * d], null, [1, .5, 1])); }   // 飛び散ったアイス
  return g; },
});
