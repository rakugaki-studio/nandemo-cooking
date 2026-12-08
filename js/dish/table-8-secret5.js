/* DISH のつづき：ひみつのレシピを50品に増やした（2026-12-08）。足した21品（焼く5・煮る5・揚げる6・爆破5） */
// 溶岩のひび（光の絵）
const lavaTex7 = () => ctex(256, 256, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ff6a1a'; c.lineJoin = 'round'; for (let i = 0; i < 12; i++) { let x = rnd() * w, y = rnd() * h; c.lineWidth = 1.5 + rnd() * 3; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 7; k++) { x += (rnd() - .5) * 46; y += (rnd() - .5) * 46; c.lineTo(x, y); } c.stroke(); } });
const lavaMat7 = (side) => M('#2a2220', .9, 0, Object.assign({emissive:'#ffffff', emissiveMap:lavaTex7(), emissiveIntensity:1.2}, side ? {side:THREE.DoubleSide} : {}));
const pancake7 = () => [M('#e8c27c', .6), M('#a8642c', .45), M('#e8c27c', .6)];   // 横・焼き色の上・下
const coat7 = (o, m) => { o.traverse(x => { if (x.isMesh) x.material = m; }); return o; };   // ありえない物に衣を着せる
const aura7 = (g, x, y, z) => { for (let i = 0; i < 4; i++) g.add(mesh(sph(.3 + i * .06, 14, 10), basic('#8a7aa8', .16), [x + i * .3, y + i * .45, z - i * .1])); };   // 立ちのぼる黒い気配
Object.assign(DISH, {
/* ---- 焼く ---- */
'宝箱のパエリア': () => { const g = grp(mesh(cyl(2, 1.85, .25, 40), M('#2a2622', .35, .6), [0, .125, 0]), mesh(new THREE.TorusGeometry(2, .07, 8, 48), M('#2a2622', .35, .6), [0, .25, 0], [Math.PI / 2, 0, 0]),
    mesh(cyl(1.92, 1.92, .12, 40), M('#fff', .6, 0, {map:speck('#e8b830', ['#f2d070', '#c8901e', '#d84a2a'], 900, 3)}), [0, .3, 0])), gold = M('#e8c040', .25, .9);
  [[.6, -.5, .4], [-.4, .7, 2], [-.8, -.4, 3.6], [.9, .7, 5]].forEach(([x, z, r]) => { const e = tagI(norm(MD['エビ'](), .9), 'エビ'); e.position.set(x, .36, z); e.rotation.y = r; g.add(e); });
  for (let i = 0; i < 10; i++) { const [x, z] = inDisc(.7); g.add(mesh(cyl(.16, .16, .04, 16), gold, [x - .5, .4 + rr(0, .05), z - .5], [rr(-.4, .4), 0, rr(-.4, .4)])); }   // 宝箱からこぼれた金貨
  g.add(oddProp('宝箱', 1.3, [-1.5, .3, -1.3], [0, .7, 0]), lemon(1.4, .4, -.2, .4), lemon(.2, .4, 1.4, 1.6), parsley(.1, .36, .1)); return g; },
'溶岩ハンバーグ': () => grp(mesh(rbox(4.8, .2, 3.8, .08), M('#8a5a32', .7), [0, .1, 0]), tagI(mesh(displace(rbox(4.2, .5, 3.2, .2, 4), .07, 1.5), lavaMat7(), [0, .45, 0]), '溶岩'),
  mesh(displace(sph(1, 36, 20), .06, 3), M('#6a3a22', .45), [-.2, .9, 0], [0, .3, 0], [1.25, .32, 1]), pool('#4a2010', .9, -.2, 1.2, 0, .15), shred('#e9d6a0', 24, .7, 1.27, .5, .06),
  mesh(sph(.35, 16, 12), M('#ff6a1a', .4, 0, {emissive:'#ff4a00', emissiveIntensity:1.2}), [1.5, .72, .9], null, [1, .25, 1]), parsley(1.4, .7, -.9)),
'雪だるまのホットケーキ': () => { const pc = pancake7(), dot = M('#3a1e12', .4), g = grp(plateG(2.8, '#e9eef2'));
  const cake = (x, z, r, y) => mesh(cyl(r, r, .28, 36), pc, [x, y, z]);
  g.add(cake(.45, .25, 1.05, Y + .14), cake(.45, .25, 1.05, Y + .42), cake(-1.1, -.15, .7, Y + .14), cake(-1.1, -.15, .7, Y + .42));   // 雪だるまの形に焼いた
  [[-1.3, -.3], [-.9, -.3], [.45, -.1], [.45, .25], [.45, .6]].forEach(([x, z]) => g.add(mesh(sph(.07, 10, 8), dot, [x, Y + .57, z], null, [1, .5, 1])));
  g.add(mesh(new THREE.ConeGeometry(.07, .3, 10), M('#ee7a1e', .4), [-1.1, Y + .6, .05], [Math.PI / 2, 0, 0]), mesh(rbox(.4, .16, .32, .05), M('#f6df8a', .3), [.6, Y + .64, .4], [0, .5, 0]),
    pool('#e09a1c', .8, .45, Y + .57, .25, .08), oddProp('雪だるま', 1.1, [1.6, Y, -1.2], [0, -.5, 0])); return g; },
'映えパンケーキ': () => { const pc = pancake7(), g = grp(plateG());
  for (let i = 0; i < 4; i++) g.add(mesh(cyl(.95, .95, .3, 36), pc, [-.3, Y + .15 + i * .3, -.1]));
  g.add(dollop('#fbf8f0', .55, -.3, Y + 1.3, -.1), at(drizzle('#c41d3a', .7, Y + 1.28, .3, .03, 6), -.3, -.1));
  [[0, .45], [1.3, .5], [2.6, .5], [3.9, .45], [5.2, .5]].forEach(([a, r]) => { const s = tagI(norm(MD['いちご'](), .42), 'いちご'); s.position.set(-.3 + Math.cos(a) * r, Y + 1.32, -.1 + Math.sin(a) * r); g.add(s); });
  [[1.3, .9], [-1.5, .9], [-1.4, -1.1]].forEach(([x, z]) => { const s = tagI(norm(MD['いちご'](), .45), 'いちご'); s.position.set(x, Y, z); g.add(s); });
  g.add(oddProp('スマホ', 1.3, [1.3, Y + .7, -.8], [-.25, -.8, 0])); return g; },   // スマホで撮っている
'寝坊しない朝ごはん': () => grp(plateG(2.8), friedEgg(-.5, Y, .3), at(slices('#b5503a', 3, .45, 1.7, .07, Y + .02, .5), .9, -.1), parsley(-1.6, Y, -.4),
  at(chunks('#c0331e', 3, .3, .3, Y + .05, 'blob', .3), -1.4, .9), oddProp('目覚まし時計', 1.3, [-.3, Y, -1.4], [0, .3, 0])),
/* ---- 煮る ---- */
'宝箱おでん': () => { const g = grp(donabe('#3a2a22'), liquid('#c8945a', 2, .85, .12, .9)), dk = M('#d8b070', .45), eg = M('#b8844a', .35), gold = M('#e8c040', .25, .9);
  [[-.8, .1], [.35, -.2], [.6, .8]].forEach(([x, z]) => g.add(mesh(cyl(.55, .55, .5, 28), dk, [x, .82, z])));
  [[1.2, -.1], [-.4, .9]].forEach(([x, z]) => g.add(mesh(sph(.38, 20, 14), eg, [x, .9, z], null, [1, 1.25, 1])));
  for (let i = 0; i < 6; i++) { const [x, z] = inDisc(1.5); g.add(mesh(cyl(.18, .18, .04, 16), gold, [x, .88, z], [rr(-.3, .3), 0, rr(-.3, .3)])); }
  g.add(oddProp('宝箱', 1.1, [-.2, .55, -1.2], [.1, .2, 0])); return g; },   // 宝箱ごと煮た
'激辛ダイナマイト麻婆': () => { const g = grp(bowlG(2.1, .9, '#f2ede2', '#f2ede2'), pool('#b8200e', 1.6, 0, .55, 0, .2)), tf = M('#f7f0e0', .5);
  for (let i = 0; i < 12; i++) { const [x, z] = inDisc(1.25); g.add(mesh(rbox(.42, .38, .42, .05), tf, [x, .7, z], [0, rr(0, 1.5), 0])); }
  g.add(chunks('#6a2a14', 30, .1, 1.3, .72, 'blob', .4), rings('#5aa040', 10, .08, 1.2, .82));
  [[.4, -.3, .5], [-.5, .3, -.6]].forEach(([x, z, r]) => g.add(oddProp('ダイナマイト', 1, [x, .7, z], [0, r, .35])));
  for (let i = 0; i < 6; i++) g.add(mesh(sph(.06, 8, 6), basic('#ffd35a', .9, true), [rr(-.6, .6), rr(1.5, 2.1), rr(-.4, .4)]));   // 導火線の火花
  return g; },
'消しゴム白玉のおしるこ': () => { const g = grp(bowlG(1.9, 1.1, '#5a1a14', '#3a120e'), liquid('#4a1a18', bowlR(1.9, 1.1, .8), .8, .3));
  [[-.6, -.3, .3], [.45, -.55, -.4], [.2, .55, 1]].forEach(([x, z, r]) => g.add(tagI(mesh(rbox(.7, .3, .45, .05), M('#f6f6f2', .85), [x, .9, z], [0, r, 0]), '消しゴム')));   // 白玉のかわりの消しゴム
  g.add(oddProp('消しゴム', .9, [-.3, .95, .35], [.2, .5, 0]), mesh(rbox(.8, .3, .7, .1), mochiMat(), [.7, .88, .25], [0, .4, 0]), chunks('#5a2420', 16, .08, 1.1, .84, 'blob', .4)); return g; },
'時間ぴったりゆで卵': () => { const g = grp(plateG(2.6, '#e9dcc4')), cup = M('#f2ede2', .25), shell = M('#f2e6d6', .45);
  [[-.7, .5], [.7, .6]].forEach(([x, z], i) => { g.add(mesh(lathe([[0, 0], [.42, 0], [.3, .3], [.52, .75], [.48, .77], [0, .45]], 32), cup, [x, Y, z]));
    if (i) g.add(mesh(lathe(eggPts(.5, 1.3), 32), shell, [x, Y + .45, z]));
    else g.add(mesh(new THREE.SphereGeometry(.48, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), shell, [x, Y + .95, z], null, [1, 1.2, 1]), mesh(new THREE.CircleGeometry(.47, 24), M('#fbfaf4', .4), [x, Y + .955, z], [-Math.PI / 2, 0, 0]), mesh(new THREE.CircleGeometry(.28, 24), M('#f2a412', .15), [x, Y + .96, z], [-Math.PI / 2, 0, 0])); });   // 半熟
  g.add(oddProp('目覚まし時計', 1.3, [.1, Y, -1.1], [0, .3, 0]), at(chunks('#ffffff', 30, .04, .3, Y + .02, 'box', .7), 1.5, -.2)); return g; },
'恐竜のたまごスープ': () => { const g = grp(bowlG(2.2, 1.4, '#2f4f7a'), liquid('#c89a3a', bowlR(2.2, 1.4, 1.1), 1.1, .1, .85)), egg = M('#f5d54a', .5);
  for (let i = 0; i < 18; i++) { const [x, z] = inDisc(1.4); g.add(tagI(mesh(displace(sph(.3, 16, 10), .1, 5, i), egg, [x, 1.13, z], [0, rr(0, 6), 0], [rr(1.2, 2), .14, rr(.5, .9)]), '恐竜のたまご')); }
  const shell = M('#fff', .5, 0, {map:speck('#b8d08a', ['#4f7a35', '#6e9a4f'], 220, 7), side:THREE.DoubleSide});
  // 割れた殻はスープの上に浮かべる（沈めると透けたスープ越しにガラス玉のように見えた）
  g.add(tagI(mesh(new THREE.SphereGeometry(.6, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), shell, [-.7, 1.5, -.6], [.35, 0, .25], [1, .8, 1]), '恐竜のたまご'),
    tagI(mesh(new THREE.SphereGeometry(.45, 16, 8, 0, 1.8, 0, 1.2), shell, [1, 1.2, -1], [Math.PI, .5, 0]), '恐竜のたまご'), rings('#6aa84a', 12, .08, 1.3, 1.15));
  const oil = M('#e8b030', .1, 0, {transparent:true, opacity:.8}); for (let i = 0; i < 12; i++) { const [x, z] = inDisc(1.4); g.add(mesh(sph(rr(.04, .08), 10, 6), oil, [x, 1.12, z], null, [1, .3, 1])); }
  return g; },
/* ---- 揚げる ---- */
'長靴カツ': () => grp(plateG(2.8), CAB(-1.3, -.8, .9, 60), coat7(oddProp('長靴', 2.3, [.4, Y, 0], [0, .4, 0]), crumbMat()), pool('#3a1a08', .7, .4, Y + .02, .6, .2), lemon(-1.7, Y, .8, .3)),   // 衣を着た長靴
'謎キノコの天ぷら': () => { const tm = tempMat(), g = grp(plateG(), paper7());
  [[-.6, -.3, .3, 1.3], [.6, .1, -.6, 1.1], [-.1, .8, 1.5, 1]].forEach(([x, z, r, s], i) => { const k = oddProp('謎のキノコ', s, [x, Y + .05, z], [0, r, 0]); g.add(i < 2 ? coat7(k, tm) : k); });   // 1本だけ衣を着ていない
  g.add(smallBowl('#c8a060', 1.5, -1, .6), mesh(sph(.13, 10, 8), basic('#c88aff', .5, true), [-.1, Y + 1.2, .8])); return g; },
'UFOリング': () => { const cm = crumbMat(), g = grp(plateG());
  [[0, 0, .3, 1.15], [0, 0, .62, .95], [-1.2, .9, .2, .8], [1.3, .6, .25, .9]].forEach(([x, z, y, r], i) => g.add(mesh(displace(new THREE.TorusGeometry(r * .6, .17, 12, 32), .03, 8, i), cm, [x, Y + y - .1, z], [Math.PI / 2 + rr(-.15, .15), 0, rr(0, 6)])));
  g.add(mesh(cyl(.35, .8, 1.3, 28, true), basic('#bff2ff', .2, true), [0, Y + 1.3, 0]), mesh(displace(new THREE.TorusGeometry(.5, .15, 12, 32), .03, 8, 9), cm, [0, Y + 1.5, 0], [Math.PI / 2 + .3, 0, 0]),
    oddProp('UFO', 1.6, [0, Y + 2.2, 0], [0, .3, 0])); return g; },   // UFOがリングを1つ吸い上げている
'隕石コロッケ': () => { const dk = M('#fff', .85, 0, {map:speck('#6a4a2e', ['#3a2a1a', '#8a6a42', '#2a1a10'], 1800, 2.4)});
  return grp(plateG(2.6, '#2a2622'), CAB(-1.2, -.8, .9, 60), mesh(displace(sph(.75, 24, 18), .15, 2.5, 3), dk, [.6, Y + .5, -.5], null, [1.1, .7, .9]),
    cutBall7(dk, [['#4a3a2a', 1], ['#e9c870', .85], ['#ff8a2a', .35]], -.2, .7, .75, .7, .5, .3), oddProp('隕石', .8, [1.5, Y, .8], [0, .6, 0])); },
'トイレットペーパーの春巻き': () => { const pm = M('#fff', .55, 0, {map:speck('#d49a4a', ['#b8772e', '#e8b870', '#9a5f22'], 900, 3)}), g = grp(plateG(), CAB(-1.2, .9, .8, 50));
  [[-.2, -.5, .2], [.3, .1, -.1], [.1, .75, .3]].forEach(([x, z, r]) => { const geo = capsule(.3, 1.6); geo.center(); g.add(mesh(geo, pm, [x, Y + .3, z], [Math.PI / 2, 0, Math.PI / 2 + r])); });
  g.add(oddProp('トイレットペーパー', 1, [1.5, Y, -1.1], [0, .3, 0]), smallBowl('#4a200c', 1.6, .6, .5)); return g; },
'呪いのフライドチキン': () => { const fm = M('#fff', .6, 0, {map:speck('#a8642c', ['#7a4018', '#d9a04e', '#5a2a10'], 1600, 3)}), bone = M('#f2ead8', .4), g = grp(plateG(2.6, '#1d1a16'));
  [[-.6, -.4, .3], [.5, -.6, -.5], [.6, .5, 1.2], [-.5, .6, 2]].forEach(([x, z, r], i) => { const d = grp(mesh(displace(sph(.55, 20, 14), .12, 3, i), fm, [0, .38, 0], null, [1.4, .75, .95]), mesh(cyl(.08, .09, .7, 10), bone, [.95, .32, 0], [0, 0, Math.PI / 2]), mesh(sph(.12, 10, 8), bone, [1.3, .32, 0])); d.position.set(x, Y, z); d.rotation.y = r; g.add(d); });
  g.add(oddProp('呪いのわら人形', 1.3, [-.1, Y + .5, 0], [.2, -.3, 0])); aura7(g, -.4, Y + 1.6, -.3); return g; },
/* ---- 爆破 ---- */
'溶岩ポップコーン': () => { const g = grp(tagI(mesh(displace(lathe([[0, 0], [1.2, 0], [1.9, .6], [2.1, 1.4], [1.95, 1.45], [1.75, .7], [0, .25]], 36), .1, 3), lavaMat7(true)), '溶岩'));
  const pm = [M('#fbf1d4', .75), M('#f6dd8a', .7), M('#e8a040', .5)], top = dome(1.85, .9, 1.1);
  for (let i = 0; i < 60; i++) { const [x, z] = inDisc(1.75), s = rr(.2, .3); g.add(mesh(displace(sph(s, 14, 10), s * .35, 2.2 / s, i), pm[i % 3], [x, yAt(top, x, z) - rr(0, .3), z], [rr(0, 6), rr(0, 6), rr(0, 6)])); }
  g.add(chunks('#ffffff', 25, .035, 1.4, 2.05, 'box', .7)); return g; },
'めざましポン菓子': () => { const g = grp(plateG(), mesh(new THREE.PlaneGeometry(3.2, 3.2), M('#ece1c6', .9, 0, {side:THREE.DoubleSide}), [0, Y + .01, 0], [-Math.PI / 2, 0, .3]));
  const geo = sph(.1, 10, 8), ms = [M('#f7eed4', .7), M('#ecd29a', .5), M('#f3e2b0', .6)], top = dome(1.2, .9, Y);
  g.add(mesh(sph(1, 32, 16), M('#efdcae', .6), [-.3, Y, .2], null, [1.1, .75, 1.1]));
  for (let i = 0; i < 180; i++) { const [x, z] = inDisc(1.2); g.add(mesh(geo, ms[i % 3], [x - .3, yAt(top, x, z) - rr(0, .12), z + .2], [rr(0, 6), rr(0, 6), 0], [1, .75, 1.7])); }
  g.add(oddProp('目覚まし時計', 1.2, [1.4, Y, -1], [0, -.5, 0])); return g; },
'勇者の花火パフェ': () => { const glass = M('#dfeff2', .05, 0, {transparent:true, opacity:.35, side:THREE.DoubleSide}), van = M('#f6efdc', .6), g = grp(plateG(2, '#2a2622'));
  g.add(mesh(lathe([[0, 0], [.6, 0], [.2, .1], [.15, .6], [.85, 1.2], [1, 2.4], [.95, 2.42]], 40), glass, [0, Y, 0]), mesh(lathe([[0, .8], [.6, 1.1], [.85, 1.6], [.92, 2.2], [0, 2.2]], 32), M('#e88aa0', .4), [0, Y, 0]),
    mesh(displace(sph(.65, 24, 16), .06, 4), van, [-.15, Y + 2.55, 0]), mesh(displace(sph(.55, 24, 16), .06, 4, 3), M('#f2a0b0', .5), [.4, Y + 2.5, .2]));
  [[-.6, .2], [.65, -.3], [.1, .6]].forEach(([x, z], i) => { const s = tagI(norm(MD['いちご'](), .45), 'いちご'); s.position.set(x, Y + 2.45, z); s.rotation.z = i * .3; g.add(s); });
  g.add(oddProp('伝説の剣', 2.2, [.1, Y + 2.3, -.3], [0, .4, .15]), mesh(cyl(.02, .02, 1.2, 6), M('#8a8a8a', .5, .5), [-.5, Y + 3, -.2], [0, 0, .2]));
  for (let i = 0; i < 18; i++) { const a = rr(0, 6.28), e = rr(.2, 1); g.add(mesh(sph(.05, 6, 4), basic(i % 2 ? '#ffd35a' : '#ff8ad0', .95, true), [-.6 + Math.cos(a) * e * .8, Y + 3.6 + Math.sin(a) * e * .6, -.2 + rr(-.3, .3)])); }   // 花火
  return g; },
'サンタのびっくりプレゼント': () => { const g = grp(plateG(2.8, '#2a5a3a')), choc = M('#4a2414', .35), foil = M('#d8a030', .2, .8);
  g.add(oddProp('靴下', 2.2, [-.2, Y, -.2], [0, .3, 0]));
  [[1, .6], [1.4, -.4], [-1.3, .8]].forEach(([x, z]) => { const m = tagI(norm(MD['みかん'](), .7), 'みかん'); m.position.set(x, Y, z); g.add(m); });
  for (let i = 0; i < 7; i++) { const [x, z] = inDisc(1.7); g.add(mesh(rbox(.5, .14, .32, .03), i % 2 ? choc : foil, [x, Y + .07, z], [0, rr(0, 6), 0])); }
  const conf = ['#ff6a6a', '#6ac8ff', '#ffe06a', '#9aff8a'].map(c => M(c, .5)); for (let i = 0; i < 24; i++) { const [x, z] = inDisc(2.1); g.add(mesh(new THREE.BoxGeometry(.12, .01, .06), conf[i % 4], [x, Y + .02, z], [0, rr(0, 6), 0])); }
  return g; },
'バズりポテト': () => { const g = grp(plateG(2.6, '#2a2622')), fl = M('#f2e2b0', .7), sk = M('#c8a070', .7);
  for (let i = 0; i < 14; i++) { const [x, z] = inDisc(1.1); g.add(mesh(displace(sph(.32, 16, 12), .12, 3, i), i % 3 ? fl : sk, [x - .3, Y + .25 + rr(0, .25), z + .2], [rr(0, 6), rr(0, 6), 0], [1.1, .8, 1])); }
  g.add(dollop('#f6df8a', .3, -.3, Y + .65, .2), chunks('#ffffff', 30, .035, 1.1, Y + .6, 'box', .7), parsley(.2, Y + .5, .6), oddProp('スマホ', 1.3, [1.5, Y + .6, -.9], [-.35, -.9, 0])); return g; },   // 爆発の瞬間をスマホが撮った
});
