Object.assign(DISH, {
/* ---- 料理を増やした（2026-12-07 3回目）：まだ使っていなかった食材（なす・バナナ・チョコ・みかん・きゅうり・生クリーム・ごま油・みりん）中心 ---- */
'ハンバーグ': () => grp(plateG(), pool('#4a2010', 1.25, -.1, Y, 0, .2),
  mesh(displace(sph(1, 36, 20), .06, 3), M('#6a3a22', .45), [-.1, Y + .2, 0], [0, .3, 0], [1.3, .3, 1]), pool('#4a2010', .95, -.1, Y + .44, 0, .15),
  friedEgg(-.1, Y + .52, 0, .62), parsley(1.6, Y, -.7), at(chunks('#ee7a1e', 3, .3, .35, Y + .05, 'blob', .35), 1.5, .8), broccoli(1.8, Y, .05)),
'卵焼き': () => { const eg = M('#f2c94a', .35), sw = M('#e0a830', .5), g = grp(mesh(rbox(4, .14, 2.2, .06), M('#2a2420', .5), [0, .07, 0]));
  for (let i = 0; i < 3; i++) { const x = (i - 1) * 1.3, z = .1 - Math.abs(i - 1) * .15; g.add(mesh(rbox(1.15, .72, .5, .18), eg, [x, .5, z], [0, (i - 1) * -.12, 0]), mesh(new THREE.TorusGeometry(.26, .03, 6, 24, 5.5), sw, [x, .5, z + .26], [0, (i - 1) * -.12, 0]), mesh(new THREE.TorusGeometry(.12, .03, 6, 16, 5), sw, [x, .5, z + .26], [0, (i - 1) * -.12, 1])); }   // 切り口のうずを前に向ける
  g.add(dollop('#f4f2ea', .3, 1.3, .25, .85), mesh(sph(.35, 12, 8), M('#3f7d2c', .6), [.85, .2, .85], null, [1, .1, .7])); return g; },
'イカの姿焼き': () => { const sk = M('#d9955a', .35), leg = M('#c9804a', .4), g = grp(mesh(rbox(4.6, .12, 2, .05), M('#e9d9b4', .85), [0, .06, 0]));
  g.add(mesh(displace(sph(1, 32, 16), .03, 3), sk, [-.4, .42, 0], null, [1.7, .3, .62]), mesh(new THREE.ConeGeometry(.7, .9, 24), sk, [-2.05, .42, 0], [0, 0, Math.PI / 2], [.25, 1, 1]));
  for (let i = 0; i < 8; i++) { const z0 = (i - 3.5) * .09, z1 = (i - 3.5) * .2; g.add(mesh(tube([[1.1, .4, z0], [1.5, .3, (z0 + z1) / 2 + rr(-.05, .05)], [2, .22, z1]], t => .07 * (1 - t * .6), 16, 6), leg)); }
  for (let i = 0; i < 4; i++) g.add(mesh(new THREE.BoxGeometry(.05, .02, .8), M('#6a3010', .5), [-1.05 + i * .5, .7, 0], [0, .4, 0]));   // 切れ目の焼き色
  g.add(pool('#5a2a10', .45, -.4, .7, 0, .2), dollop('#f3d36a', .22, -.3, .74, 0)); return g; },
'焼きとうもろこし': () => { const t = ctex(128, 256, (c, w, h) => { c.fillStyle = '#7a6a50'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 12) for (let x = 0; x < w; x += 12) { const r = rnd(); c.fillStyle = r < .22 ? '#5a3a1a' : r < .5 ? '#d8b070' : '#fff'; c.beginPath(); c.ellipse(x + 6 + (y / 12 % 2) * 3, y + 6, 5, 5.5, 0, 0, 7); c.fill(); } });
  const m = M('#e8b23a', .4, 0, {map:t}), g = grp(plateG(2.6, '#2a2420'));
  [[-.2, -.5, .3], [.3, .55, -.2]].forEach(([x, z, r]) => { const c = grp(mesh(cyl(.42, .38, 2.6, 28), m, [0, 0, 0], [0, 0, Math.PI / 2]), mesh(cyl(.1, .1, .7, 10), M('#c8b890', .7), [1.6, 0, 0], [0, 0, Math.PI / 2])); c.position.set(x, Y + .42, z); c.rotation.y = r; g.add(c); });
  g.add(pool('#5a2a10', .45, -1.5, Y, 1.1, .2)); return g; },
'サーモンのムニエル': () => grp(plateG(), pool('#f0d27a', 1.25, -.1, Y, .1, .15),
  mesh(rbox(2, .42, 1.15, .15), M('#ee8a5a', .4), [-.1, Y + .25, .1], [0, .25, 0]),
  mesh(rbox(2.02, .1, 1.17, .05), M('#fff', .6, 0, {map:speck('#d9954a', ['#b8742e', '#e9b86a'], 500, 3)}), [-.1, Y + .47, .1], [0, .25, 0]),
  lemon(1.3, Y, -1, .4), parsley(-.2, Y + .55, .1), broccoli(1.6, Y, .6), broccoli(1.15, Y, 1.15)),
'マルゲリータ': () => { const g = grp(mesh(cyl(2.5, 2.5, .15, 40), M('#a8743a', .7), [0, .075, 0]), mesh(cyl(1.95, 2, .12, 40), M('#e9c27c', .7), [0, .21, 0]),
    mesh(new THREE.TorusGeometry(1.92, .17, 10, 48), M('#fff', .7, 0, {map:speck('#d9a05c', ['#8a4a1a', '#e9c27c'], 300, 4)}), [0, .3, 0], [Math.PI / 2, 0, 0]),
    pool('#c0331e', 1.7, 0, .28, 0, .3));
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28, d = i ? 1.05 : 0; g.add(mesh(displace(sph(.38, 16, 12), .05, 5, i), M('#f7efd6', .35), [Math.cos(a) * d, .34, Math.sin(a) * d], null, [1, .3, 1])); }
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28 + .3; g.add(mesh(sph(.22, 12, 8), M('#2f7a2a', .45), [Math.cos(a) * .6, .43, Math.sin(a) * .6], [0, a, 0], [1, .12, .6])); }
  return g; },
'チョコバナナクレープ': () => { const cr = M('#fff', .6, 0, {map:speck('#f0cf8a', ['#c9822e', '#e2a85a'], 300, 6), side:THREE.DoubleSide});
  const w = grp(mesh(new THREE.CylinderGeometry(1.9, 1.9, .2, 32, 1, false, 0, Math.PI / 2), cr, [0, .1, 0]));
  const p = (r, th) => [r * Math.sin(th), r * Math.cos(th)], ban = [M('#e8d27a', .5), M('#f6eab0', .5), M('#f6eab0', .5)];
  [[.7, .4], [1.1, .95], [1.45, .45], [.95, 1.3], [1.55, 1.15]].forEach(([r, th]) => { const [x, z] = p(r, th); w.add(mesh(cyl(.26, .26, .12, 20), ban, [x, .27, z], [rr(-.2, .2), 0, rr(-.2, .2)])); });
  [[.9, .7], [1.4, .8]].forEach(([r, th]) => { const [x, z] = p(r, th); w.add(mesh(displace(sph(.35, 16, 12), .06, 6), M('#fbf7ee', .5), [x, .38, z], null, [1, .7, 1])); });
  w.add(at(drizzle('#3a1e12', .7, .55, .8, .04, 7), .85, .85));
  w.position.set(-.75, Y, -.6); w.rotation.y = -.15;
  return grp(plateG(), w, at(chunks('#3a1e12', 14, .07, .5, Y + .02, 'box', .5), 1.3, 1)); },
'どら焼き': () => { const side = M('#e9c27c', .6), top = M('#a8642c', .4), an = M('#4a2420', .6), g = grp(plateG(2.4, '#e9dcc4'));
  const disc = (r, h, y, ms) => mesh(cyl(r, r, h, 36), ms, [0, y, 0]);
  const whole = grp(disc(1, .25, .125, [side, top, top]), disc(.92, .14, .32, an), disc(1, .25, .515, [side, top, top]));
  whole.position.set(-.7, Y, -.55); g.add(whole);
  const half = (r, h, y, ms) => mesh(new THREE.CylinderGeometry(r, r, h, 32, 1, false, 0, Math.PI), ms, [0, y, 0]);
  const face = (r, h, y, m) => mesh(new THREE.PlaneGeometry(r * 2, h), m, [-.002, y, 0], [0, -Math.PI / 2, 0]);   // 切り口
  const cut = grp(half(1, .25, .125, [side, top, top]), face(1, .25, .125, side), half(.92, .14, .32, [an, an, an]), face(.92, .14, .32, an), half(1, .25, .515, [side, top, top]), face(1, .25, .515, side));
  cut.position.set(.9, Y, .75); cut.rotation.y = Math.PI / 2 + .3; g.add(cut); return g; },
'なすの味噌炒め': () => grp(plateG(), pool('#8a5a2a', 1.4, 0, Y, 0, .2),
  rounds('#c9a870', '#3a1e3a', 14, .32, .22, 1.15, dome(1.3, .5, Y + .05)),
  at(slices('#c98a62', 4, .5, 1, .07, Y + .5, .35), .2, -.2), rings('#6aa84a', 10, .08, 1.1, dome(1.3, .7, Y + .1)), chunks('#ffffff', 25, .04, 1, Y + .62, 'box', .7)),
'鮭のホイル焼き': () => { const foil = M('#d8d8dc', .25, .9, {side:THREE.DoubleSide});
  const s1 = tagI(norm(MD['しいたけ'](), .6), 'しいたけ'); s1.position.set(.95, Y + .15, .35); const s2 = tagI(norm(MD['しいたけ'](), .55), 'しいたけ'); s2.position.set(-.95, Y + .15, .4); s2.rotation.y = 1;
  return grp(plateG(), mesh(displace(lathe([[0, 0], [1.7, 0], [2.1, .35], [2.3, .7], [2.2, .75]], 40), .08, 2.5), foil, [0, Y, 0], null, [1, 1, .75]),
    pool('#e8d090', 1.3, 0, Y + .15, 0, .15), mesh(rbox(1.7, .38, 1, .14), M('#ee8a5a', .4), [0, Y + .35, -.15], [0, .2, 0]), s1, s2, dollop('#f3d36a', .25, 0, Y + .6, -.15), rings('#6aa84a', 8, .08, .8, Y + .58), lemon(1.9, Y + .1, 1.25, .5)); },
'味噌ラーメン': () => grp(bowlG(2.1, 1.5, '#8a2a1a', '#f2ede2'), liquid('#c8863a', bowlR(2.1, 1.5, 1.15), 1.15, .2, .95), noodles('#e9c46a', 1.4, .2, 1.1, 22, .06),
  at(shred('#f4f0e0', 30, .55, 1.35, .6, .045), -.3, -.1), at(chunks('#f2c84a', 14, .1, .35, 1.3, 'blob', .4), .85, .55), mesh(rbox(.3, .2, .3, .05), M('#f6df8a', .35), [-.25, 1.62, -.1], [0, .5, 0]),
  rings('#6aa84a', 10, .08, 1.3, 1.25), mesh(rbox(.9, .7, .03, .02), M('#1d2a1c', .6), [-1.3, 1.35, -.6], [-.3, .7, 0])),
'カレーうどん': () => grp(bowlG(2.1, 1.5, '#2a1a14', '#7a1a14'), liquid('#8a4a14', bowlR(2.1, 1.5, 1.15), 1.15, .3), noodles('#f2ead2', 1.3, .15, 1.12, 14, .11),
  at(shred('#6aa84a', 12, .5, 1.32, .5, .07), .7, -.4), rings('#6aa84a', 6, .1, .5, 1.3), at(slices('#c98a62', 3, .45, .9, .06, 1.25, .35), -.6, .5)),
'たまごスープ': () => { const g = grp(bowlG(1.7, 1.2, '#f2ede2'), liquid('#c89a3a', bowlR(1.7, 1.2, .95), .95, .1, .8)), egg = M('#f5d54a', .5);
  for (let i = 0; i < 16; i++) { const [x, z] = inDisc(1.05); g.add(mesh(displace(sph(.22, 16, 10), .08, 6, i), egg, [x, .98, z], [0, rr(0, 6), 0], [rr(1.2, 2), .14, rr(.5, .9)])); }   // ふわっと広がったたまご
  g.add(rings('#6aa84a', 10, .08, 1, 1.02)); const oil = M('#e8b030', .1, 0, {transparent:true, opacity:.8});
  for (let i = 0; i < 12; i++) { const [x, z] = inDisc(1.1); g.add(mesh(sph(rr(.04, .08), 10, 6), oil, [x, .97, z], null, [1, .3, 1])); } return g; },
'チョコフォンデュ': () => { const ban = [M('#e8d27a', .5), M('#f6eab0', .5), M('#f6eab0', .5)];
  const g = grp(plateG(2.8, '#f2ede2'), mesh(lathe([[0, 0], [.7, 0], [.9, .5], [.95, 1.1], [.9, 1.12], [.85, .55], [0, .1]], 36), M('#3a3a3e', .4, .5, {side:THREE.DoubleSide}), [0, Y, 0]), liquid('#2e140a', .85, Y + 1, .35));
  [[1.7, .3], [1.3, 1.25], [-1.6, .6], [-1.2, -1.2], [.4, 1.8], [1.4, -1.2]].forEach(([x, z], i) => { if (i % 2) { const s = tagI(norm(MD['いちご'](), .5), 'いちご'); s.position.set(x, Y, z); s.rotation.y = i; g.add(s); } else g.add(mesh(cyl(.3, .3, .2, 20), ban, [x, Y + .1, z])); });
  const st = tagI(norm(MD['いちご'](), .5), 'いちご'); st.position.set(.45, Y + 1.15, -.1); st.rotation.z = .4;
  g.add(st, mesh(cyl(.025, .025, 1.6, 6), M('#d8c39a', .7), [.75, Y + 1.85, -.1], [0, 0, .5]), mesh(displace(sph(.26, 14, 10), .03, 6), M('#2e140a', .3), [.42, Y + 1.2, -.1], null, [1, .6, 1])); return g; },
'アサリのバター蒸し': () => { const g = grp(bowlG(2.2, .8, '#2a2622', '#3a3632'), liquid('#e9cf8a', bowlR(2.2, .8, .55), .55, .1));
  for (let i = 0; i < 7; i++) { const [x, z] = inDisc(1.25); const a = tagI(norm(MD['アサリ'](), .85), 'アサリ'); a.position.set(x, .55, z); a.rotation.set(rr(-.3, .3), rr(0, 6), rr(-.3, .3)); g.add(a); }
  g.add(rounds('#f2e6c0', '#e9dcb0', 8, .1, .03, 1.2, .62), dollop('#f3d36a', .3, .1, .75, .1), parsley(-.5, .62, .6), parsley(.7, .62, -.4)); return g; },
'きのこクリームパスタ': () => grp(plateG(), pool('#f6efdc', 1.5, 0, Y, 0, .2), noodles('#f2e6c4', 1.2, .55, Y + .05, 30, .055),
  chunks('#7a4a2a', 10, .3, 1, dome(1.2, .6, Y + .1), 'blob', .45), chunks('#3f7d2c', 20, .05, 1, dome(1.2, .65, Y + .15), 'box'), chunks('#2a2a2a', 20, .025, 1, dome(1.2, .66, Y + .15), 'box')),
'カスタードプリン': () => grp(plateG(2.4), pool('#7a3a12', 1.1, 0, Y, 0, .1),
  mesh(lathe([[0, 0], [.95, 0], [.75, 1.1], [0, 1.1]], 40), M('#f2cf6a', .35), [0, Y + .02, 0]), mesh(cyl(.75, .77, .1, 40), M('#7a3a12', .15), [0, Y + 1.1, 0]),
  dollop('#fbf7ee', .3, 0, Y + 1.22, 0), mesh(sph(.13, 12, 8), M('#c41d3a', .3), [0, Y + 1.42, 0])),
'ビーフシチュー': () => grp(bowlG(2.1, 1.1, '#f2ede2'), liquid('#3a140a', bowlR(2.1, 1.1, .8), .8, .35), chunks('#4a2414', 6, .55, 1, .8, 'blob', .5), chunks('#e9cf8a', 5, .45, 1.1, .78, 'blob', .5),
  rounds('#ee7a1e', '#d86a14', 4, .2, .12, 1.1, .88), drizzle('#fbf7ee', .7, 1.02, .4, .04, 6), parsley(.2, .95, -.3)),
'メンチカツ': () => { const cm = crumbMat(), g = grp(plateG(), CAB(-1.1, -.6, .9, 60), lemon(-1.6, Y, .9, .3));
  g.add(mesh(displace(sph(.8, 28, 18), .06, 4), cm, [.3, Y + .32, -.5], [0, .3, 0], [1.2, .5, .95]), at(drizzle('#3a1a08', .6, Y + .62, .3, .05, 6), .3, -.5));
  const half = grp(mesh(new THREE.SphereGeometry(.8, 28, 14, 0, Math.PI), cm), mesh(new THREE.CircleGeometry(.8, 28), M('#c08a4a', .8), [0, 0, -.002], [0, Math.PI, 0]), mesh(new THREE.CircleGeometry(.68, 28), M('#7a4a30', .6), [0, 0, -.006], [0, Math.PI, 0]));   // 切った1つ：切り口はひき肉
  half.scale.set(1.2, .5, .95); half.position.set(.6, Y + .3, .75); half.rotation.y = Math.PI - .2; g.add(half); return g; },
'なすの揚げびたし': () => { const g = grp(bowlG(2, 1, '#e9e3d6', '#f2ede2'), liquid('#7a4a1a', bowlR(2, 1, .7), .7, .1, .9)), skin = M('#3a1e3a', .15), fl = M('#b89a5a', .5);
  [[-.6, -.3, .3], [.5, -.4, -.4], [0, .5, 1.2], [.8, .4, .6], [-.7, .6, -.8]].forEach(([x, z, r]) => g.add(mesh(rbox(.95, .4, .55, .12), [fl, fl, skin, fl, fl, fl], [x, .82, z], [0, r, 0])));
  g.add(dollop('#f4f2ea', .3, 0, 1.08, -.05), dollop('#e9c46a', .1, .1, 1.25, 0), rings('#6aa84a', 8, .09, .9, 1.06)); return g; },
'揚げバナナ': () => { const bt = M('#fff', .55, 0, {map:speck('#e2a64a', ['#c8842e', '#f2c87a'], 700, 3)}), g = grp(plateG());
  [[-.6, -.4, .3], [.6, -.2, -.3], [0, .55, .9]].forEach(([x, z, r], i) => { const geo = capsule(.32, 1.2); geo.center(); g.add(mesh(displace(geo, .04, 6, i), bt, [x, Y + .32, z], [Math.PI / 2, 0, r])); });
  g.add(at(rounds('#f6eab0', '#e8d27a', 4, .26, .1, .35, Y), 1.4, .9), at(drizzle('#e8a420', .9, Y + .7, .2, .045, 8), 0, -.1), mesh(sph(.16, 10, 8), M('#3f8a2c', .6), [1.5, Y + .25, .7], [0, .4, 0], [1, .15, .6])); return g; },
'チュロス': () => { const ch = M('#fff', .6, 0, {map:speck('#c8843a', ['#f7f1e3', '#a8642c', '#f7f1e3'], 700, 2)}), g = grp(plateG(), smallBowl('#3a1e12', 1.55, 1.1, .75));
  [[-.4, -.6, .3], [.2, -.2, -.2], [-.2, .4, .5]].forEach(([x, z, r], i) => g.add(mesh(displace(cyl(.2, .2, 2.6, 8), .015, 8, i), ch, [x, Y + .22 + i * .12, z], [0, r, Math.PI / 2])));
  return g; },
'タコの唐揚げ': () => { const tk = M('#fff', .5, 0, {map:speck('#9a5430', ['#c8843a', '#6a2a1a', '#d9a05a'], 900, 3)}), g = grp(plateG(), CAB(-1.1, -.5, .9, 60), lemon(1.5, Y, -1, .4));
  for (let i = 0; i < 9; i++) { const [x, z] = inDisc(.8); g.add(mesh(displace(displace(sph(.32, 18, 14), .07, 4, i), .02, 12), tk, [x + .4, Y + .3 + rr(0, .25), z + .3], [rr(0, 3), rr(0, 3), 0], [1.3, .8, .9])); }
  return g; },
'みかんの天ぷら': () => { const tm = tempMat(), g = grp(plateG(), mesh(new THREE.PlaneGeometry(2.8, 2.8), M('#f6f3ea', .9, 0, {side:THREE.DoubleSide}), [0, Y + .01, 0], [-Math.PI / 2, 0, .4]));
  g.add(mesh(displace(sph(.62, 24, 18), .06, 5), tm, [-.55, Y + .5, -.35], null, [1, .85, 1]));
  const seg = M('#e07a1a', .5), half = grp(mesh(new THREE.SphereGeometry(.62, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), tm), mesh(new THREE.CircleGeometry(.62, 24), M('#e9c27c', .6), [0, -.002, 0], [Math.PI / 2, 0, 0]),
    mesh(new THREE.CircleGeometry(.52, 24), M('#f29a2a', .3), [0, -.005, 0], [Math.PI / 2, 0, 0]));   // 半分に切った1つ：衣の中にみかんの房
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; half.add(mesh(new THREE.BoxGeometry(.02, .01, .5), seg, [Math.cos(a) * .25, -.008, Math.sin(a) * .25], [0, -a + Math.PI / 2, 0])); }
  half.rotation.x = Math.PI - .6; half.position.set(.6, Y + .5, .55); g.add(half, chunks('#ffffff', 30, .04, 1.2, Y + .05, 'box', .7)); return g; },
'たたききゅうり': () => { const skin = M('#3a7a2a', .35), fl = M('#cfe3a8', .4), g = grp(bowlG(1.9, .9, '#f2ede2'), pool('#d9b040', 1.1, 0, .35, 0, .1));
  for (let i = 0; i < 12; i++) { const [x, z] = inDisc(1.05); g.add(mesh(displace(rbox(.55, .35, .4, .08), .06, 5, i), [skin, fl, skin, fl, fl, fl], [x, .5 + rr(0, .25), z], [rr(-.5, .5), rr(0, 6), rr(-.5, .5)])); }
  g.add(chunks('#f4efe0', 40, .04, 1.1, .82, 'box', .6)); return g; },
});
