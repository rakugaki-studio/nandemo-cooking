/* DISH のつづき：2026-12-07 に足した料理・爆破・ひみつのレシピ */
Object.assign(DISH, {
/* ---- 2026-12-07 に足した料理：焼く ---- */
'ハムエッグ': () => grp(plateG(), mesh(cyl(.82, .82, .06, 36), M('#eba3a3', .4), [-.35, Y + .05, -.15], [.04, 0, .03]), mesh(cyl(.82, .82, .06, 36), M('#eba3a3', .4), [.35, Y + .1, .25], [-.05, 0, .05]),
  friedEgg(.15, Y + .16, .05, 1), chunks('#ffffff', 20, .05, .8, Y + .25, 'box', .7), parsley(-1.6, Y, 1), cherryTomato(1.6, -.9)),
'手羽先の塩焼き': () => { const m = M('#c8843e', .35), g = grp(plateG()); [[-.6, -.5, .3], [.6, -.3, -.2], [-.4, .55, -.4], [.7, .7, .5]].forEach(([x, z, r], i) => g.add(wing(x, z, r, m, i))); g.add(chunks('#ffffff', 40, .05, 1.2, Y + .5, 'box', .7), rounds('#f2e2b8', '#c8a060', 6, .14, .04, 1, Y + .55), lemon(1.7, Y, 1.2, .4)); return g; },
'ジンギスカン': () => grp(mesh(lathe([[0, .95], [1.2, .8], [2.2, .38], [2.55, .22], [2.6, .1], [0, .1]], 56), M('#2a2a2a', .5, .6)),
  slices('#8a4a3a', 5, .6, 1.2, .07, .92, .42, M('#8a4a3a', .45)), at(shred('#f4f0e0', 22, .5, .45, .6, .04), 1.75, .3), at(shred('#f4f0e0', 22, .5, .45, .6, .04), -1.75, -.2),
  at(rings('#efe2b5', 6, .22, .45, .45), .2, 1.85), at(rings('#efe2b5', 6, .22, .45, .45), -.3, -1.8), at(shred('#4c9a3c', 10, .4, .5, .5, .06), 1.3, -1.4)),
'焼きもち': () => { const mm = mochiMat(), g = grp(plateG(2.4, '#e9e0cc'), pool('#5a2a10', 1.2, 0, Y, 0, .1)); [[-.6, -.3, .3], [.5, -.4, -.2], [0, .55, .1]].forEach(([x, z, r]) => g.add(mesh(rbox(1, .5, .75, .2), mm, [x, Y + .3, z], [0, r, 0]))); g.add(chunks('#fffaf0', 30, .05, .9, Y + .56, 'box', .7)); return g; },
'焼きおにぎり': () => { const m = M('#fff', .7, 0, {map:speck('#a8642c', ['#7a4424', '#c98a45', '#5a3014'], 700, 3)}); return grp(plateG(), mesh(cyl(.95, .95, .5, 3), m, [-.6, Y + .25, -.2], [0, .3, 0]), mesh(cyl(.95, .95, .5, 3), m, [.7, Y + .25, .2], [0, 1.4, 0]), at(rounds('#f2d64a', '#e8c03a', 3, .3, .08, .3, Y), 1.3, 1.3)); },
'ホットケーキ': () => { const side = M('#e8c890', .6), top = M('#a8642c', .45); const g = grp(plateG()); for (let i = 0; i < 3; i++) g.add(mesh(cyl(1.15, 1.15, .28, 40), [side, top, top], [rr(-.05, .05), Y + .14 + i * .28, rr(-.05, .05)])); g.add(mesh(rbox(.45, .2, .45, .05), M('#f6df8a', .35), [.1, Y + .95, 0], [0, .4, 0]), drizzle('#c87a1e', .8, Y + .88, .3, .05, 6)); return g; },
'フレンチトースト': () => { const m = M('#fff', .6, 0, {map:speck('#e8b85a', ['#c98a45', '#f2d07a', '#b8742e'], 600, 3)}); return grp(plateG(), mesh(rbox(1.6, .38, 1.5, .15), m, [-.35, Y + .2, -.2], [0, .3, 0]), mesh(rbox(1.6, .38, 1.5, .15), m, [.4, Y + .45, .35], [.12, -.3, .05]), chunks('#fbf8f0', 60, .04, 1.2, Y + .7, 'box', .8), at(chunks('#c41d3a', 5, .22, .3, Y + .1, 'blob', .3), 1.5, -1), parsley(-1.5, Y, 1)); },
'ガーリックシュリンプ': () => { const m = M('#fff', .3, 0, {map:baseOf(ctex(128, 128, (c, w, h) => { c.fillStyle = '#ee8a52'; c.fillRect(0, 0, w, h); c.fillStyle = '#f8d8c0'; for (let x = 6; x < w; x += 18) c.fillRect(x, 0, 5, h); }), '#ee8a52')});   /* 殻の節のしま */ return grp(plateG(), pool('#e3b04a', 1.3, .2, Y, .1, .12), friedShrimp(.3, Y, -.5, .4, m), friedShrimp(.5, Y, .2, .2, m), friedShrimp(.1, Y, .9, .6, m), friedShrimp(-.4, Y + .1, .1, .1, m), rounds('#f2e2b8', '#c8a060', 8, .13, .04, 1, Y + .4), parsley(-1.5, Y, -.8), lemon(-1.4, Y, 1.1, .3)); },
'焼きりんご': () => grp(plateG(), pool('#c8781e', 1, 0, Y, 0, .12), mesh(displace(sph(.95, 32, 20), .03, 3), M('#a82a26', .25), [0, Y + .78, 0], null, [1, .82, 1]),
  mesh(cyl(.4, .4, .05, 24), M('#e8c070', .5), [0, Y + 1.56, 0]), mesh(rbox(.3, .15, .3, .04), M('#f6df8a', .35), [0, Y + 1.63, 0], [0, .5, 0]), mesh(cyl(.06, .06, 1.2, 8), M('#7a4a2a', .8), [1.4, Y + .06, .9], [0, .4, Math.PI / 2])),
/* ---- 煮る ---- */
'おしるこ': () => { const mm = mochiMat(); return grp(bowlG(1.8, 1.2, '#5a1a14', '#3a1210'), liquid('#5a2420', bowlR(1.8, 1.2, .9), .9, .3), chunks('#4a1a18', 26, .14, 1.2, .93, 'blob', .4), mesh(rbox(.8, .4, .6, .16), mm, [-.3, 1, -.1], [0, .4, .05]), mesh(rbox(.8, .4, .6, .16), mm, [.4, 1, .35], [0, -.3, -.05])); },
'豚汁': () => grp(bowlG(1.8, 1.4, '#2a1a14', '#7a1a14'), liquid('#b07a3a', bowlR(1.8, 1.4, 1.1), 1.1, .3, .95), at(slices('#d9a890', 3, .5, .9, .05, 1.08, .35, M('#d9a890', .45)), -.4, -.3),
  mesh(new THREE.CylinderGeometry(.42, .42, .14, 20, 1, false, 0, Math.PI / 2), M('#f2eee0', .45), [.5, 1.1, -.3], [0, .5, 0]), mesh(new THREE.CylinderGeometry(.42, .42, .14, 20, 1, false, 0, Math.PI / 2), M('#f2eee0', .45), [.3, 1.1, .5], [0, 2, 0]),
  rounds('#ee7a1e', '#d86a14', 3, .2, .1, .9, 1.08), rings('#5aa040', 8, .09, .9, 1.15)),
'ポトフ': () => { const geo = capsule(.28, 1.1); geo.rotateZ(Math.PI / 2); geo.center(); return grp(bowlG(2.3, 1, '#f2ede2'), liquid('#e8d4a0', bowlR(2.3, 1, .7), .7, .1, .9),
  mesh(geo, M('#c06a3a', .3), [-.5, .85, -.6], [0, .3, 0]), mesh(geo, M('#c06a3a', .3), [.5, .85, -.8], [0, -.2, 0]), mesh(displace(sph(.75, 28, 18), .08, 3), M('#b8d88a', .5), [.6, .85, .5], null, [1, .7, .9]),
  mesh(displace(sph(.5, 20, 14), .04, 3), M('#e9c870', .5), [-.7, .8, .5], null, [1, .75, 1]), mesh(displace(sph(.45, 20, 14), .04, 3, 2), M('#e9c870', .5), [-.05, .8, .05], null, [1, .75, 1]), at(chunks('#ee7a1e', 3, .3, .4, .8, 'box'), .1, 1.1), parsley(.3, .95, -.2)); },
'カニ雑炊': () => grp(donabe(), liquid('#f0e2c0', 2.1, .95, .4), chunks('#fbf8ee', 90, .09, 1.9, .97, 'blob', .5), at(pool('#f2c84a', .6, 0, .98, 0, .3), -.6, .3), at(pool('#f2c84a', .5, 0, .98, 0, .3), .7, -.5),
  at(shred('#e8604a', 12, .5, 1, .5, .07), .4, .6), at(shred('#f6ede4', 10, .5, 1, .5, .07), .5, .7), rings('#6aa84a', 10, .09, 1.2, 1.02)),
'筑前煮': () => { const s1 = tagI(norm(MD['しいたけ'](), .75), 'しいたけ'), s2 = tagI(norm(MD['しいたけ'](), .7), 'しいたけ'); s1.position.set(.7, .55, .4); s2.position.set(-.8, .55, -.3); return grp(bowlG(2.1, 1, '#e9e3d6'), liquid('#8a5222', bowlR(2.1, 1, .55), .55, .1),
  chunks('#b87a4a', 6, .48, 1.1, .6, 'blob', .25), chunks('#e8701e', 6, .38, 1.1, .62, 'box', .3), s1, s2, at(chunks('#4c9a3c', 4, .14, .3, .9, 'box'), 0, .9)); },
'鍋焼きうどん': () => { const tm = tempMat(); return grp(donabe(), noodles('#f6f2e6', 1.6, .12, .72, 18, .11), liquid('#a8743a', 2.1, .98, .1, .8),
  tagI(friedShrimp(-.4, .95, -.5, .4, tm), 'エビ'), pool('#fbfaf4', .7, .7, 1.02, .4, .2), mesh(sph(.28, 20, 14), M('#f2a412', .12), [.75, 1.07, .4], null, [1, .7, 1]),
  rings('#6aa84a', 10, .1, .5, 1.03), mesh(cyl(.4, .4, .1, 24), [M('#f2f0ea', .4), M('#f6f2ec', .4), M('#f6f2ec', .4)], [-.6, 1.03, .8])); },
'いちごジャム': () => { const g = grp(plateG(2.4, '#f2ede2'), mesh(cyl(.8, .8, 1.3, 36, true), M('#dfeff2', .05, 0, {transparent:true, opacity:.35, side:THREE.DoubleSide}), [-.3, Y + .65, -.1]),
  mesh(cyl(.76, .76, 1.05, 36), M('#a8142a', .15), [-.3, Y + .55, -.1]), mesh(cyl(.07, .07, 1.6, 8), M('#c9cdd1', .2, .8), [-.1, Y + 1.3, -.1], [0, 0, -.5]));
  [[1.1, .7], [1.4, -.2], [.6, 1.4]].forEach(([x, z], i) => { const s = tagI(norm(MD['いちご'](), .7), 'いちご'); s.position.set(x, Y, z); s.rotation.y = i * 2; g.add(s); }); return g; },
'牛丼': () => { const m = M('#8a5236', .35), g = grp(bowlG(2, 1.6, '#2a1a14', '#7a1a14'), riceG(1.6, .25, 0, 1.2, 0));
  for (let i = 0; i < 16; i++) { const [x, z] = inDisc(1.05); g.add(mesh(displace(sph(.34, 16, 10), .09, 4, i), m, [x, 1.47 + rr(0, .08), z], [rr(-.2, .2), rr(0, 6), rr(-.2, .2)], [1.4, .1, .9])); }   // 薄切りの牛肉が重なる
  g.add(at(rings('#e8d4a0', 10, .25, 1, 1.55), 0, 0), at(shred('#d6303a', 10, .25, 1.62, .3, .05), .9, .8)); return g; },
/* ---- 揚げる ---- */
'カニクリームコロッケ': () => { const geo = capsule(.38, .6); geo.rotateZ(Math.PI / 2); geo.center(); const g = grp(plateG(), CAB(-1, -.7)); [[.4, -.3, .3], [.6, .55, -.2], [-.3, .9, .5]].forEach(([x, z, r]) => g.add(mesh(geo, crumbMat(), [x, Y + .38, z], [0, r, 0]))); g.add(lemon(-1.5, Y, 1.1, .3), pool('#c0331e', .5, 1.5, Y, -.8, .2)); return g; },
'手羽先の唐揚げ': () => { const g = grp(plateG(), CAB(-1.1, -.8, .9, 60)); [[.3, -.4, .3], [.8, .4, -.2], [-.3, .5, -.5], [.4, 1.2, .8]].forEach(([x, z, r], i) => g.add(wing(x, z, r, crumbMat(), i))); g.add(chunks('#f4efe0', 30, .04, 1, Y + .55, 'blob', .5), lemon(1.7, Y, -1.1, .4)); return g; },
'ハムカツ': () => { const g = grp(plateG(), CAB(-1, -.7)); [[.2, -.2, 0], [.75, .5, .25], [-.1, .9, .5]].forEach(([x, z, t], i) => g.add(mesh(displace(cyl(.8, .8, .2, 32), .03, 4, i), crumbMat(), [x, Y + .12 + t * .4, z], [t * .3, 0, -t * .2]))); g.add(drizzle('#3a1a08', .7, Y + .6, .3, .05, 6), parsley(-1.5, Y, 1)); return g; },
'揚げ餃子': () => { const g = grp(plateG()); const m = M('#fff', .45, 0, {map:speck('#d9a04e', ['#b8742e', '#ecc078', '#9a5a1e'], 700, 3)}); for (let i = 0; i < 6; i++) { const x = (i - 2.5) * .62, z = Math.sin(i) * .15 - .2; g.add(mesh(displace(sph(.55, 24, 16), .03, 4, i), m, [x, Y + .25, z], [0, .3, -.25], [.55, .45, 1.2])); } g.add(smallBowl('#3a1a0a', 1.3, 1.3, .55), parsley(-1.3, Y, 1.2)); return g; },
'ドーナツ': () => { const m = M('#fff', .7, 0, {map:speck('#c98a45', ['#f6f0e0', '#e8c890', '#fbf8ee'], 600, 2)}); return grp(plateG(), mesh(new THREE.TorusGeometry(.58, .27, 18, 32), m, [-.5, Y + .27, -.3], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(.58, .27, 18, 32), m, [.65, Y + .27, -.1], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(.58, .27, 18, 32), m, [.1, Y + .6, .75], [Math.PI / 2 - .35, 0, .2])); },
'春巻き': () => { const geo = capsule(.27, 1.4); geo.rotateZ(Math.PI / 2); geo.center(); const m = M('#fff', .5, 0, {map:speck('#d8a050', ['#b8742e', '#ecc078'], 500, 2)}); const g = grp(plateG(), at(shred('#cfe9a8', 50, .8, Y, .8, .05), -1.3, -.6)); [[.4, -.5, .2], [.4, .1, .1], [.5, .7, .25], [.2, .45, -.6]].forEach(([x, z, r], i) => g.add(mesh(geo, m, [x, Y + .27 + (i === 3 ? .5 : 0), z], [0, r, 0]))); g.add(dollop('#e6b820', .14, -1.4, Y + .05, 1)); return g; },
'チキン南蛮': () => grp(plateG(), CAB(-1.1, -.7), at(slices('#d8a048', 4, .75, 1.4, .26, Y, .55, M('#fff', .3, 0, {map:speck('#d8a048', ['#b8742e', '#e8c070', '#9a5a1e'], 600, 3)})), .4, .2), pool('#f6eccb', .9, .45, Y + .55, .2, .3),
  at(chunks('#f2c13e', 10, .1, .6, Y + .6, 'box'), .45, .2), at(chunks('#5a9a40', 8, .06, .6, Y + .62, 'box'), .45, .2), lemon(-1.5, Y, 1, .3)),
/* ---- 爆破で作る料理（追加） ---- */
'ばくだん焼き': () => { const tray = mesh(lathe([[0, 0], [1.5, 0], [1.9, .5], [1.85, .52], [1.45, .06], [0, .06]], 6), M('#e9d9b4', .85, 0, {side:THREE.DoubleSide}), [0, 0, 0], null, [1.2, 1, .9]);
  return grp(tray, mesh(displace(sph(1.05, 36, 24), .03, 5), M('#b8743a', .6), [0, 1.05, 0]), mesh(new THREE.SphereGeometry(1.07, 36, 12, 0, Math.PI * 2, 0, 1.1), M('#3e1d0c', .2), [0, 1.05, 0]),
    lattice('#f6eccb', .8, 2.05), chunks('#4c8a35', 30, .05, .8, dome(1, .9, 1.25), 'box'), at(shred('#d9a878', 14, .6, 2.05, .35, .02), 0, 0)); },
/* ---- ひみつのレシピ（追加） ---- */
'勇者のシシカバブ': () => { const steel = M('#d8dde2', .15, .9), gold = M('#d4a83a', .3, .8);
  const sword = tagI(grp(mesh(rbox(3.4, .07, .3, .03), steel, [.5, 0, 0]), mesh(new THREE.ConeGeometry(.15, .35, 4), steel, [2.35, 0, 0], [0, 0, -Math.PI / 2], [1, 1, .25]), mesh(rbox(.14, .14, 1, .05), gold, [-1.25, 0, 0]),
    mesh(cyl(.08, .08, .8, 12), M('#5a3020', .7), [-1.7, 0, 0], [0, 0, Math.PI / 2]), mesh(sph(.13, 14, 10), gold, [-2.15, 0, 0]), mesh(sph(.08, 12, 8), M('#2a6ae0', .1, .2, {emissive:'#2a6ae0', emissiveIntensity:.5}), [-1.25, .08, 0])), '伝説の剣');
  sword.position.set(0, Y + .55, .1); sword.rotation.y = .12;
  const g = grp(mesh(rbox(5.6, .25, 2.2, .08), M('#8a5a32', .7), [0, .12, 0]), sword);
  for (let i = 0; i < 6; i++) { const x = -.6 + i * .46; g.add(i % 2 ? mesh(rbox(.38, .1, .45, .04), M('#2a7d24', .3), [x, Y + .55, .1 - x * .12], [0, .12, .2]) : mesh(displace(rbox(.42, .38, .42, .1), .03, 6, i), M('#7a3a24', .4), [x, Y + .55, .1 - x * .12])); }
  return g; },
'宇宙カレー': () => { const ufo = tagI(norm(MD['UFO'](), .95), 'UFO'); ufo.position.set(.8, Y + 1.25, -.7); ufo.rotation.set(.25, .5, .15);   // カレーの上に浮かぶ
  const glow = ['#ffffff', '#9ad0ff', '#ffe08a'].map(c => M(c, .3, 0, {emissive:c, emissiveIntensity:.9}));
  const g = grp(plateG(2.6, '#1c2240'), riceG(1.25, .75, -.85, Y, 0), pool('#3a2a6a', 1.45, .6, Y + .02, .1, .2), ufo);
  for (let i = 0; i < 22; i++) { const [x, z] = inDisc(1.1); g.add(mesh(sph(.05, 8, 6), glow[i % 3], [x + .6, Y + .1, z + .1])); }
  g.add(at(chunks('#e2b45a', 3, .35, .7, Y + .1, 'blob'), .7, .2)); return g; },
});
