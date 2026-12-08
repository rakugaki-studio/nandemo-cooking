Object.assign(DISH, {
/* ---- ひみつのレシピ その2：ありえない物は本物のモデル（oddProp）を使う ---- */
'長靴グラタン': () => { const dish = mesh(lathe([[0, 0], [1.6, 0], [1.9, .55], [1.8, .57], [1.5, .1], [0, .1]], 48), M('#f4efe4', .2, 0, {side:THREE.DoubleSide}), null, null, [1.25, 1, .9]);
  const top = M('#fff', .4, 0, {map:speck('#f0c860', ['#c9822e', '#a8642a', '#f6dc8a'], 500, 6)}), mac = M('#ecd590', .4), mg = cyl(.08, .08, .28, 10);
  const boot = oddProp('長靴', 2.1, [-.45, .4, -.1], [0, .6, .5]), g = grp(dish, mesh(displace(sph(1, 32, 16), .05, 2), top, [0, .42, 0], null, [2, .14, 1.4]), boot);
  for (let i = 0; i < 12; i++) { const [x, z] = inDisc(1.4); g.add(mesh(mg, mac, [x * 1.3, .55, z], [rr(0, 3), rr(0, 3), Math.PI / 2])); }
  const tp = ringTop(boot); if (tp) g.add(mesh(displace(sph(.5, 20, 14), .08, 4), top, [tp.x, tp.y + .05, tp.z], null, [1, .55, 1]));   // 長靴の口からあふれるチーズ
  return g; },
'スマホットサンド': () => { const ph = oddProp('スマホ', 2, [.15, Y + .36, 1.45], [-Math.PI / 2, 0, 0]);
  return grp(plateG(), toast(0, Y, 0, 0), ph, toast(0, Y + .42, 0, .05), pool('#f5c84a', 1.05, 0, Y + .36, 0, .3), dollop('#f5c84a', .3, -.9, Y + .5, .7), dollop('#f5c84a', .25, .95, Y + .45, -.6), parsley(-1.7, Y, -1)); },
'目覚ましトースト': () => grp(plateG(), toast(0, Y, 0, .2), oddProp('目覚まし時計', 1.3, [-.1, Y + .66, .5], [-Math.PI / 2, 0, .3]), mesh(rbox(.45, .14, .45, .05), M('#f6df8a', .3), [.7, Y + .4, -.55], [0, .4, 0]), pool('#f6df8a', .5, .65, Y + .33, -.5, .2), parsley(1.6, Y, 1)),
'呪いのわら焼き': () => { const inner = M('#c0303a', .45), crust = M('#4a2018', .5), g = grp(mesh(rbox(5, .25, 3, .08), M('#6a4a2a', .7), [0, .12, .3]), oddProp('呪いのわら人形', 1.9, [-1.2, .25, -.6], [0, .3, 0]));
  for (let i = 0; i < 5; i++) { const s = grp(mesh(rbox(.46, .2, 1.26, .05), inner, [0, .02, 0]), mesh(rbox(.52, .2, 1.32, .06), crust, [0, -.03, 0])); s.position.set(.1 + i * .42, .38 + i * .02, .5 + i * .05); s.rotation.set(0, -.15, .25); g.add(s); }   // 切り口が赤く、ふちが黒く焼けたたたき
  g.add(chunks('#ffffff', 30, .05, .9, .78, 'box', .7), at(rings('#6aa84a', 8, .08, .4, .3), 1.6, 1.4)); return g; },
'隕石の石焼きビビンバ': () => grp(bowlG(1.9, 1.3, '#3a3634', '#2a2624'), riceG(1.5, .25, 0, .95, 0), at(shred('#f4f0e0', 22, .55, 1.15, .55, .04), -.7, -.45),
  at(shred('#f4f0e0', 18, .5, 1.15, .55, .04), .75, .5), at(shred('#e0782a', 20, .5, 1.17, .55, .04), -.75, .55), at(shred('#3f7a2a', 16, .45, 1.17, .5, .05), .8, -.55),
  at(chunks('#7a4228', 7, .22, .4, 1.2, 'blob'), 0, .95), oddProp('隕石', 1.5, [.1, 1, -.2]), dollop('#c41d12', .25, -.2, 1.3, .9), chunks('#2a2a2a', 20, .03, 1.2, 1.2, 'box')),
'空飛ぶお好み焼き': () => grp(plateG(), mesh(displace(sph(1.7, 40, 20), .06, 2), M('#c98a45', .7), [0, Y + .05, 0], null, [1, .17, 1]), pool('#4a2410', 1.45, 0, Y + .3, 0, .15), lattice('#f6eccb', 1.15, Y + .4),
  chunks('#9fc76a', 14, .14, 1.55, Y + .28, 'box'), oddProp('UFO', 1.4, [0, Y + .42, 0], [0, .4, 0])),
'謎キノコ鍋': () => { const s1 = tagI(norm(MD['しいたけ'](), .7), 'しいたけ'); s1.position.set(1, .9, .6); return grp(donabe(), liquid('#c9a060', 2.1, .9, .15), at(chunks('#f7f5ec', 5, .45, .6, .95, 'box', .5), -.9, .6), s1,
  oddProp('謎のキノコ', 1.6, [-.15, .75, -.3]), at(chunks('#4c9a3c', 6, .12, .5, 1, 'box'), .9, -.8)); },
'サンタの靴下シチュー': () => { const g = grp(bowlG(2, 1.4, '#8a5a3a'), liquid('#f3ece0', bowlR(2, 1.4, 1.05), 1.05, .35), oddProp('靴下', 1.7, [1.2, .7, -.5], [0, -.6, .7]), chunks('#e9c870', 4, .4, 1, 1, 'blob'));
  [[-.6, -.3], [-.2, .6], [.5, .5], [-.8, .5]].forEach(([x, z]) => g.add(broccoli(x, 1.02, z))); return g; },
'トイレットペーパーの紙鍋': () => { const paper = M('#fff', .95, 0, {map:speck('#f6f5f0', ['#e9e7df'], 1500, 1.2), side:THREE.DoubleSide});
  const pot = tagI(mesh(lathe([[0, 0], [1.3, 0], [1.9, .85], [1.95, .9]], 4), paper, [0, .95, 0], [0, Math.PI / 4, 0]), 'トイレットペーパー');
  const ring = mesh(new THREE.TorusGeometry(1.25, .07, 8, 32), M('#2a2a2a', .5, .6), [0, .95, 0], [Math.PI / 2, 0, 0]);
  const g = grp(mesh(cyl(1.3, 1.5, .9, 32), M('#3a3a3a', .5, .5), [0, .45, 0]), ring, pot, liquid('#d9b878', 1.2, 1.6, .15, .9),
    at(slices('#d9a890', 3, .5, .9, .05, 1.6, .35, M('#d9a890', .45)), -.5, -.2), at(chunks('#b8d88a', 6, .35, .5, 1.62, 'box', .5), .55, .35), oddProp('トイレットペーパー', 1, [1.9, 0, 1.3], [0, .4, 0]));
  return g; },
'恐竜と鶏の親子丼': () => { const shell = M('#fff', .5, 0, {map:speck('#cfd8a8', ['#6a7a3a', '#8a6a3a', '#4a5a2a'], 260, 5), side:THREE.DoubleSide});
  const dino = tagI(grp(mesh(sph(.5, 24, 16), M('#f29012', .12), [.1, 1.62, .1], null, [1, .55, 1]), mesh(new THREE.SphereGeometry(.55, 16, 8, 0, 1.8, 0, 1.2), shell, [-1.2, 1.7, -.6], [2.6, .4, 0]), mesh(new THREE.SphereGeometry(.45, 16, 8, 0, 1.6, 0, 1.1), shell, [1.25, 1.6, .7], [2.4, 2, 0])), '恐竜のたまご');
  return grp(bowlG(2, 1.6, '#2a1a14', '#7a1a14'), riceG(1.6, .25, 0, 1.2, 0), pool('#eaa62a', 1.5, 0, 1.48, 0, .35), chunks('#d9a066', 7, .42, 1.1, 1.52, 'blob'), dino, at(chunks('#4c9a3c', 5, .16, .3, 1.7, 'box'), -.6, .6)); },
'消しゴムの天ぷら': () => { const tm = tempMat(), g = grp(plateG(2.6, '#2b2b2b'), mesh(new THREE.PlaneGeometry(3, 3), M('#f6f3ea', .9, 0, {side:THREE.DoubleSide}), [0, Y + .01, 0], [-Math.PI / 2, 0, .4]));
  [[-.5, -.4, .3], [.5, -.2, -.2], [0, .5, .6]].forEach(([x, z, r]) => g.add(tagI(mesh(displace(rbox(1.3, .45, .65, .12), .05, 4), tm, [x, Y + .3, z], [0, r, 0]), '消しゴム')));
  g.add(oddProp('消しゴム', 1, [.9, Y + .55, .7], [0, -.6, .1]), at(chunks('#ffffff', 40, .05, .3, Y + .02, 'box', .7), 1.7, -1.1), smallBowl('#6a3a14', -1.7, 1.2)); return g; },
'くつしたドッグ': () => { const geo = capsule(.42, 1.5); geo.center(); const g = grp(plateG());
  [[-.5, .2, .4], [.6, -.3, .75]].forEach(([x, z, th]) => { const dx = -Math.sin(th), dz = Math.cos(th); g.add(mesh(geo, crumbMat(), [x, Y + .42, z], [Math.PI / 2, 0, th]), mesh(cyl(.05, .05, 1.6, 8), M('#e9d6a8', .7), [x + dx * 1.9, Y + .42, z + dz * 1.9], [Math.PI / 2, 0, th])); });
  g.add(oddProp('靴下', 1.2, [-.75, Y + .55, -.9], [.3, .4, -.8]), mesh(new THREE.CircleGeometry(.25, 24), M('#b04e2b', .4), [1.15, Y + .43, -1.12], [0, .75, 0]), drizzle('#c41d12', 1, Y + .9, .4, .06, 7)); return g; },
'海賊のお宝丼': () => { const gold = M('#c9981d', .3, 1), coin = cyl(.17, .17, .04, 20), g = grp(bowlG(1.8, 1.4, '#1d1a16', '#7a1a14'), riceG(1.45, .25, 0, 1.05, 0),
    at(shred('#e8604a', 14, .5, 1.3, .55, .08), -.4, -.3), at(shred('#f6ede4', 10, .5, 1.3, .55, .08), -.3, -.2), oddProp('宝箱', 1.3, [2.3, 0, -1.7], [0, -.6, 0]));
  for (let i = 0; i < 14; i++) { const [x, z] = inDisc(1.1); g.add(mesh(coin, gold, [x, 1.32 + rr(0, .1), z], [rr(-.4, .4), 0, rr(-.4, .4)])); }
  for (let i = 0; i < 6; i++) g.add(mesh(coin, gold, [rr(-2.4, 2.4), .02, rr(1.6, 2.2)], [0, 0, 0])); return g; },
'本物のばくだんおにぎり': () => { const fuse = tagI(grp(mesh(tube([[0, 0, 0], [.1, .35, .05], [.3, .6, 0]], () => .05, 16, 6), M('#e8d8a0', .7)), mesh(sph(.12, 12, 8), basic('#ffb040', .95, true), [.3, .62, 0]), mesh(sph(.22, 12, 8), basic('#ff7a1a', .4, true), [.3, .62, 0])), 'ダイナマイト');
  fuse.position.set(0, Y + 2, 0);
  return grp(plateG(), mesh(displace(sph(1.05, 40, 24), .03, 6), M('#fbfaf4', .55), [0, Y + 1, 0]), mesh(new THREE.SphereGeometry(1.08, 40, 20, 0, Math.PI * 2, 1.05, 2.1), M('#1d2a1c', .6, 0, {side:THREE.DoubleSide}), [0, Y + 1, 0]), fuse, oddProp('ダイナマイト', .9, [1.7, Y, .9], [0, .6, 0]), chunks('#ffffff', 20, .05, .6, Y + 2.02, 'box', .7)); },
'雪だるまのかき氷': () => { const glass = M('#dfeff2', .05, 0, {transparent:true, opacity:.4, side:THREE.DoubleSide});
  const ice = tagI(grp(mesh(displace(sph(1.25, 36, 20), .08, 3), M('#fff', .9, 0, {map:speck('#f7f9fc', ['#e3e9f1', '#ffffff'], 600, 2)}), [0, 1.35, 0], null, [1, .85, 1]), oddProp('雪だるま', 1, [0, 2.2, 0])), '雪だるま');
  const g = grp(mesh(lathe([[0, 0], [.7, 0], [.25, .1], [.2, .6], [1.5, .9], [1.55, 1.3], [1.5, 1.3]], 40), glass), ice, mesh(displace(sph(.95, 28, 14), .1, 2.5), M('#d01a3a', .15, 0, {transparent:true, opacity:.9}), [.1, 2.15, .15], null, [1.05, .3, 1.05]));   // 上からかけたいちごシロップ
  [[1.6, .8], [1.9, -.2], [-1.7, .9]].forEach(([x, z], i) => { const s = tagI(norm(MD['いちご'](), .65), 'いちご'); s.position.set(x, 0, z); s.rotation.y = i; g.add(s); }); return g; },
});
