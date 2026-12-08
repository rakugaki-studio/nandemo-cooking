/* DISH のつづき：料理を150品に増やした（2026-12-08、「料理150・秘密50くらいにして」）。実在の料理50品（焼く15・煮る15・揚げる12・爆破8） */
const kushi7 = (len = 3.4) => mesh(cyl(.035, .035, len, 8), M('#d8c39a', .7), [0, 0, 0], [0, 0, Math.PI / 2]);   // 串
// 衣などの玉を半分に切った物。faces＝切り口の色を外から順に [色, 大きさ, 横のずれ]
function cutBall7(shell, faces, x, z, s = 1, sy = .85, tilt = .5, ry = 0) {
  const h = grp(mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), shell, [0, 0, 0], null, [1, sy, 1]));
  faces.forEach(([col, k, dx = 0], i) => h.add(mesh(new THREE.CircleGeometry(1, 32), M(col, .6), [dx, .004 + i * .006, 0], [-Math.PI / 2, 0, 0], [k, k, 1])));
  h.scale.setScalar(s); h.rotation.set(tilt, ry, 0); h.position.set(x, Y + s * sy * .9, z); return h;
}
const ball7 = (mat, x, z, s = 1, sy = .85, i = 0) => mesh(displace(sph(1, 28, 20), .05, 4, i), mat, [x, Y + s * sy, z], [0, rr(0, 6), 0], [s, s * sy, s]);
function mug7(out, liq) { return grp(mesh(lathe([[0, 0], [.95, 0], [1.05, .1], [1.1, 1.9], [1.02, 1.92], [.98, .2], [0, .18]], 40), M(out, .3, 0, {side:THREE.DoubleSide})), mesh(new THREE.TorusGeometry(.5, .11, 10, 24, Math.PI * 1.2), M(out, .3), [1.1, 1, 0], [0, 0, -Math.PI * .6]), liquid(liq, 1, 1.7, .2)); }
// 平たい葉（キャベツなど）を散らす
function leaves7(col, n, R, y, s = .6, rough = .5) { const g = new THREE.Group(), m = M(col, rough); for (let i = 0; i < n; i++) { const [x, z] = inDisc(R); g.add(mesh(displace(rbox(s * rr(.8, 1.2), .05, s * rr(.6, 1), .02, 2), .03, 4, i), m, [x, yAt(y, x, z) + rr(0, .1), z], [rr(-.5, .5), rr(0, 6), rr(-.5, .5)])); } return g; }
// しまもようの紙のカップ
function bucket7(stripe) { const st = ctex(256, 64, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#f4efe4' : stripe; c.fillRect(i * w / 16, 0, w / 16 + 1, h); } }); return mesh(lathe([[0, 0], [1.1, 0], [1.15, .05], [1.7, 1.6], [1.63, 1.62], [1.08, .1], [0, .1]], 40), M('#fff', .6, 0, {map:st, side:THREE.DoubleSide})); }
const skillet7 = () => grp(mesh(cyl(2.3, 2.1, .3, 40), M('#2a2622', .35, .5), [0, .15, 0]), mesh(new THREE.TorusGeometry(2.3, .08, 8, 48), M('#2a2622', .35, .5), [0, .3, 0], [Math.PI / 2, 0, 0]), mesh(rbox(2, .14, .3, .06), M('#3a2a1a', .6), [3.1, .25, 0]));
const paper7 = () => mesh(new THREE.PlaneGeometry(2.8, 2.8), M('#f6f3ea', .9, 0, {side:THREE.DoubleSide}), [0, Y + .01, 0], [-Math.PI / 2, 0, .4]);
const steak7 = (pink, crust) => [pink, pink, crust, crust, crust, crust];   // 切り口（±x）だけ中の色
Object.assign(DISH, {
/* ---- 焼く ---- */
'サバの塩焼き': () => { const g = grp(mesh(rbox(4.6, .14, 2.3, .06), M('#f2ede2', .3), [0, .07, 0]));
  const fish = grp(mesh(rbox(2.8, .42, 1.15, .18), M('#fff', .5, 0, {map:sabaTex()}), [0, .21, 0]), chunks('#3a2414', 14, .12, .5, .43, 'blob', .5));
  fish.position.set(-.45, .14, -.05); fish.rotation.y = .08; g.add(fish);
  g.add(mesh(displace(sph(.45, 20, 14), .07, 6), M('#f4f2ea', .7), [1.5, .4, .25], null, [1, .62, 1]), dollop('#3a1e10', .12, 1.5, .64, .25),
    mesh(sph(.3, 12, 8), M('#3f7d2c', .6), [1.6, .2, -.55], [0, .5, 0], [1.2, .12, .7]), at(chunks('#ffffff', 25, .04, .6, .6, 'box', .7), -.45, -.05));
  return g; },
'マグロのステーキ': () => { const sear = M('#6a3a2a', .35), red = M('#b8243a', .45), g = grp(plateG(), pool('#4a2010', 1.3, 0, Y, 0, .15));
  for (let i = 0; i < 4; i++) g.add(mesh(rbox(.48, .52, 1.4, .08), steak7(red, sear), [(i - 1.5) * .52 - .2, Y + .3, -.1], [0, .15, .22]));
  g.add(at(rounds('#f2e2b8', '#c8a060', 8, .13, .03, .6, Y + .62), -.2, -.1), CAB(1.5, .9, .6, 40), lemon(1.5, Y, -1, .4)); return g; },
'ステーキ丼': () => { const sear = M('#5a2d1c', .4), pink = M('#c4545a', .5), g = grp(bowlG(2, 1.6, '#1d1a16', '#7a1a14'), riceG(1.6, .25, 0, 1.2, 0, '#fbfaf4'));
  for (let i = 0; i < 6; i++) g.add(mesh(rbox(.4, .3, 1.5, .06), steak7(pink, sear), [(i - 2.5) * .42, 1.55, 0], [0, .2, .2]));
  g.add(at(rounds('#f2e2b8', '#c8a060', 7, .13, .03, .5, 1.78), .2, -.1), rings('#6aa84a', 10, .08, 1.2, 1.75)); return g; },
'チーズオムレツ': () => grp(plateG(), omelet(-.2, Y + .4, 0), pool('#f5c84a', .55, 1.3, Y + .05, .25, .2), dollop('#f5c84a', .3, 1.2, Y + .35, .2),
  parsley(-1.6, Y, .9), at(chunks('#c0331e', 4, .22, .3, Y + .05, 'blob', .4), 1.3, -1)),
'モダン焼き': () => grp(mesh(cyl(2.4, 2.4, .1, 40), M('#2a2420', .3, .6), [0, .05, 0]), noodles('#c8843a', 1.75, .05, .1, 26, .06),
  mesh(cyl(1.8, 1.85, .38, 40), M('#fff', .7, 0, {map:speck('#d9a05a', ['#9fc76a', '#b8742e', '#e9c27c'], 700, 4)}), [0, .36, 0]),
  mesh(cyl(1.7, 1.7, .05, 40), M('#4a200c', .25), [0, .57, 0]), lattice('#f6eccb', 1.4, .62), chunks('#4c8a35', 30, .05, 1.5, .62, 'box'), chunks('#d9a46a', 14, .09, 1.4, .64, 'box', .8)),
'ジャーマンポテト': () => grp(skillet7(), chunks('#e8c070', 14, .5, 1.5, dome(1.8, .35, .35), 'box', .45), rounds('#e09070', '#8a3a20', 10, .2, .14, 1.5, dome(1.8, .5, .38)),
  shred('#e9d6a0', 26, 1.5, .4, .5, .06), parsley(.3, .7, -.2), chunks('#2a2a2a', 20, .025, 1.5, .8, 'box')),
'ホットドッグ': () => { const bread = M('#fff', .7, 0, {map:speck('#d9a55c', ['#c48a42', '#e9c27c'], 900, 2)}), g = grp(plateG());
  [[-.3, -.25], [.3, .25]].forEach(([dz, r]) => g.add(mesh(rbox(3, .7, .55, .22), bread, [0, Y + .38, dz], [r, 0, 0])));
  const geo = capsule(.28, 2.8); geo.center(); g.add(mesh(geo, M('#b5532e', .35), [0, Y + .7, 0], [0, 0, Math.PI / 2]), drizzle('#c0331e', 1.3, Y + 1, 0, .05, 12)); return g; },
'ハニートースト': () => { const tm = M('#fff', .7, 0, {map:speck('#e0a860', ['#c48a42', '#f0c888'], 900, 2)}), inside = M('#f6e6c0', .8), g = grp(plateG());
  g.add(mesh(rbox(1.9, 1.5, 1.9, .14), [tm, tm, inside, tm, tm, tm], [0, Y + .75, 0], [0, .4, 0]),
    mesh(rbox(.5, .45, .5, .08), tm, [-.35, Y + 1.72, .2], [0, .7, 0]), mesh(rbox(.5, .45, .5, .08), tm, [.35, Y + 1.72, -.25], [0, .2, 0]),
    mesh(rbox(.42, .16, .32, .05), M('#f6df8a', .3), [0, Y + 2.02, 0], [0, .5, 0]), pool('#e8a420', .85, 0, Y + 1.5, 0, .08), drizzle('#e8a420', .8, Y + 1.98, .5, .05, 6), pool('#e8a420', 1.5, 0, Y + .02, 0, .08)); return g; },
'つくね': () => { const g = grp(mesh(rbox(4.4, .12, 2, .05), M('#2a2420', .5), [0, .06, 0])), gl = M('#7a3a14', .18);
  [-.45, .45].forEach((z, k) => { const s = grp(kushi7(3.6)); for (let i = 0; i < 3; i++) s.add(mesh(displace(capsule(.26, .35).center(), .03, 6, i + k * 3), gl, [-1 + i * .78, 0, 0], [0, 0, Math.PI / 2])); s.position.set(-.3, .42, z); s.rotation.y = k ? -.08 : .06; g.add(s); });
  g.add(rings('#6aa84a', 8, .08, .5, .72), smallBowl('#f2a412', 1.7, .55, .45)); return g; },
'チンジャオロース': () => grp(plateG(), pool('#5a2a10', 1.3, 0, Y, 0, .15), shred('#5a2d1c', 55, 1.2, dome(1.3, .55, Y + .05), .9, .09),
  shred('#2a8a2a', 45, 1.2, dome(1.3, .6, Y + .07), .85, .08), shred('#f2e6c0', 25, 1.1, dome(1.3, .6, Y + .08), .7, .07)),
'バターコーン': () => grp(skillet7(), chunks('#f2c23a', 110, .14, 1.55, dome(1.7, .25, .3), 'blob', .3), mesh(rbox(.6, .22, .45, .06), M('#f6df8a', .3), [.1, .62, 0], [0, .4, .05]),
  pool('#f6df8a', .5, .1, .5, 0, .1), at(chunks('#4a200c', 8, .06, .5, .58, 'blob', .2), -.6, .4), parsley(-.7, .5, -.5)),
'ガレット': () => grp(plateG(), mesh(displace(cyl(1.7, 1.75, .18, 40), .03, 6), M('#fff', .6, 0, {map:speck('#d9a04a', ['#b8742e', '#f0c870', '#8a5018'], 1400, 3)}), [0, Y + .09, 0]),
  shred('#e8b04a', 60, 1.6, Y + .17, .7, .06), pool('#f5c84a', 1, 0, Y + .22, 0, .25), chunks('#ffffff', 30, .04, 1.4, Y + .3, 'box', .7), parsley(.9, Y + .3, .6)),
'みたらし団子': () => { const g = grp(mesh(rbox(4.2, .1, 2.2, .04), M('#3a2a22', .5), [0, .05, 0])), dm = M('#f2e6c8', .45), sc = M('#a8642c', .12);
  [-.5, .5].forEach((z, k) => { const s = grp(kushi7(3.4)); for (let i = 0; i < 4; i++) s.add(mesh(sph(.33, 22, 16), dm, [-1 + i * .66, 0, 0]), mesh(new THREE.SphereGeometry(.345, 22, 10, 0, Math.PI * 2, 0, 1.2), sc, [-1 + i * .66, 0, 0])); s.position.set(-.1, .45, z); s.rotation.y = k ? -.06 : .05; g.add(s); });
  g.add(pool('#a8642c', .5, 1.5, .1, .6, .1)); return g; },
'ホイコーロー': () => grp(plateG(), pool('#8a4a1e', 1.35, 0, Y, 0, .2), leaves7('#9fc76a', 16, 1.2, dome(1.3, .45, Y + .05), .75),
  at(slices('#c98a62', 5, .5, 1.1, .07, Y + .45, .38), -.2, .1), at(slices('#c98a62', 4, .5, 1.1, .07, Y + .4, .38), .5, -.6), chunks('#6aa84a', 10, .12, 1.1, dome(1.3, .55, Y + .05), 'box', .5)),
'ラムチョップ': () => { const g = grp(plateG(2.6, '#2a2622')), crust = M('#6a3a22', .35), bone = M('#f2ead8', .4);
  [[-.5, -.2, .4], [.3, .3, -.3], [.9, -.5, .9]].forEach(([x, z, r], i) => { const c = grp(mesh(displace(sph(.6, 20, 14), .05, 4, i), crust, [0, .2, 0], null, [1.2, .45, .9]), mesh(cyl(.08, .09, 1.3, 10), bone, [.95, .3, 0], [0, 0, Math.PI / 2 - .25])); c.position.set(x, Y, z); c.rotation.y = r; g.add(c); });
  g.add(at(rounds('#f2e2b8', '#c8a060', 6, .13, .03, .5, Y + .5), .2, 0), parsley(-1.5, Y, .9), chunks('#ffffff', 25, .04, 1.2, Y + .5, 'box', .7), lemon(-1.6, Y, -.6, .4)); return g; },
/* ---- 煮る ---- */
'けんちん汁': () => grp(bowlG(1.8, 1.3, '#5a1a14', '#3a120e'), liquid('#c8a060', bowlR(1.8, 1.3, 1), 1, .12, .85),
  chunks('#f2eee0', 7, .35, 1, 1, 'box', .5), chunks('#ee7a1e', 7, .25, 1, 1.02, 'box', .5), chunks('#f7f0e0', 6, .32, 1, 1.02, 'blob', .6), rings('#6aa84a', 8, .08, 1, 1.06)),
'イカ大根': () => { const g = grp(bowlG(2, 1, '#3a2a22', '#e9dcc4'), liquid('#8a5424', bowlR(2, 1, .65), .65, .15)), dk = M('#c89a5a', .45);
  [[-.6, -.3], [.55, -.45], [0, .55], [-.75, .6], [.8, .5]].forEach(([x, z]) => g.add(mesh(cyl(.5, .5, .5, 28), dk, [x, .85, z], [rr(-.15, .15), 0, rr(-.15, .15)])));
  g.add(rings('#e8a080', 8, .3, 1.1, 1.15), at(shred('#6aa84a', 10, .3, 1.15, .5, .06), 0, -.1)); return g; },
'ボロネーゼ': () => grp(plateG(), noodles('#efd690', 1.25, .5, Y + .02, 30, .055), chunks('#8a3a1e', 40, .14, .85, dome(1, .7, Y + .2), 'blob', .45),
  pool('#a8321e', .8, 0, Y + .6, 0, .25), chunks('#fbf6e6', 30, .04, .7, Y + .85, 'box', .7), parsley(.1, Y + .75, .1)),
'ハヤシライス': () => grp(plateG(2.8, '#f2ede2'), riceG(1.1, .55, -.9, Y, -.2), pool('#6a1e10', 1.55, .5, Y, .15, .2), at(slices('#7a3a24', 4, .45, 1, .06, Y + .12, .4), .7, .1),
  at(shred('#e9cf8a', 18, .9, Y + .12, .5, .07), .5, .15), at(drizzle('#fbf8f0', .5, Y + .2, .4, .03, 5), .6, .2), parsley(-.9, Y + .55, -.2)),
'コーンポタージュ': () => { const b = grp(bowlG(1.4, .9, '#f6f3ea', '#f6f3ea'), liquid('#f2d27a', bowlR(1.4, .9, .7), .7, .3), chunks('#d9a04a', 6, .14, .6, .73, 'box', .7), chunks('#f2c23a', 10, .08, .7, .72, 'blob', .3), parsley(0, .7, 0));
  b.position.y = .15; return grp(plateG(2.2, '#f2ede2'), b); },
'ちゃんぽん': () => grp(bowlG(2.1, 1.5, '#e9e3d6', '#f2ede2'), liquid('#f2e6cc', bowlR(2.1, 1.5, 1.15), 1.15, .25), noodles('#f2e2a8', 1.35, .2, 1.1, 22, .065),
  leaves7('#b8d88a', 12, 1, 1.32, .55), rings('#f6efe6', 7, .28, 1.05, 1.38), chunks('#ee7a1e', 8, .18, 1, 1.35, 'box', .5), chunks('#e88a9a', 5, .25, .9, 1.38, 'box', .5)),
'ホットチョコ': () => { const m = mug7('#c8402a', '#4a2414'); m.position.set(-.2, .12, 0);
  return grp(plateG(2, '#f2ede2'), m, dollop('#fbf8f0', .55, -.2, 2, 0), at(drizzle('#3a1e12', .35, 2.25, .3, .035, 5), -.2, 0), at(chunks('#3a1e12', 10, .07, .35, 2.3, 'box', .5), -.2, 0)); },
'りんごのコンポート': () => { const g = grp(bowlG(1.9, .9, '#dfeff2', '#f2ede2'), liquid('#f0b0a0', bowlR(1.9, .9, .6), .6, .05, .85)), fl = M('#f2c8b0', .2);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28, sh = new THREE.Shape(); sh.moveTo(0, 0); sh.absarc(0, 0, .6, -.55, .55, false); sh.lineTo(0, 0);
    const ge = new THREE.ExtrudeGeometry(sh, {depth:.32, bevelEnabled:true, bevelThickness:.04, bevelSize:.04, bevelSegments:2, curveSegments:10}); ge.translate(-.3, 0, -.16);
    g.add(mesh(ge, fl, [Math.cos(a) * .7, .72, Math.sin(a) * .7], [Math.PI / 2, 0, -a])); }
  g.add(mesh(sph(.16, 10, 8), M('#3f8a2c', .6), [0, .85, 0], [0, .5, 0], [1, .15, .6])); return g; },
'キーマカレー': () => grp(plateG(2.8, '#f2ede2'), riceG(1.25, .6, -.2, Y, 0), at(chunks('#7a3e10', 45, .16, .9, dome(1.25, .6, Y + .05), 'blob', .4), -.2, 0),
  mesh(sph(.3, 20, 14), M('#f2a412', .12), [-.2, Y + .72, 0], null, [1, .55, 1]), at(chunks('#e9d6a0', 12, .1, .9, dome(1.25, .62, Y + .06), 'box', .5), -.2, 0), parsley(1.4, Y, .8)),
'すいとん': () => grp(bowlG(1.9, 1.3, '#2a2a2a', '#3a2a22'), liquid('#b8843a', bowlR(1.9, 1.3, 1), 1, .12, .9), chunks('#f2ecdc', 8, .42, 1, 1.02, 'blob', .5),
  chunks('#ee7a1e', 8, .22, 1, 1.04, 'box', .5), rings('#6aa84a', 9, .08, 1, 1.1)),
'シーフードカレー': () => { const g = grp(plateG(2.8, '#f2ede2'), riceG(1.1, .55, -1, Y, -.1), pool('#a8641e', 1.5, .45, Y, .1, .2));
  [[.1, -.5, .3], [.9, .4, -.6]].forEach(([x, z, r]) => { const e = tagI(norm(MD['エビ'](), .9), 'エビ'); e.position.set(x, Y + .12, z); e.rotation.y = r; g.add(e); });
  g.add(at(rings('#f6efe6', 6, .25, .7, Y + .15), .6, .2), parsley(-1, Y + .55, -.1)); return g; },
'ホタテのクリーム煮': () => { const g = grp(plateG(2.6, '#f2ede2'), pool('#f6efdc', 1.6, 0, Y, 0, .25)), hs = M('#f2e6d0', .35);
  [[-.6, -.3], [.4, -.6], [.6, .4], [-.3, .6], [0, 0]].forEach(([x, z]) => g.add(mesh(cyl(.35, .37, .32, 24), hs, [x, Y + .2, z], [rr(-.1, .1), 0, rr(-.1, .1)])));
  [[1.2, -.2], [-1.2, .2], [.2, 1.2]].forEach(([x, z]) => g.add(broccoli(x, Y, z)));
  g.add(chunks('#2a2a2a', 20, .025, 1.2, Y + .4, 'box')); return g; },
'湯豆腐': () => { const g = grp(donabe('#3a2a22'), liquid('#eef0e6', 2, .9, .05, .7)), tf = M('#f7f5ec', .5);
  [[-.7, -.4], [.3, -.6], [.6, .4], [-.4, .6], [-.1, -.05]].forEach(([x, z]) => g.add(mesh(rbox(.7, .55, .7, .06), tf, [x, .75, z], [0, rr(0, 1), 0])));
  [[1.2, .1, .6], [-1.2, -.2, 1.8]].forEach(([x, z, r]) => { const s = tagI(norm(MD['しいたけ'](), .7), 'しいたけ'); s.position.set(x, .85, z); s.rotation.y = r; g.add(s); });
  g.add(mesh(rbox(1.2, .05, .4, .02), M('#2a4a2a', .7), [.2, .95, 1.1], [0, .3, 0])); return g; },
'アクアパッツァ': () => { const g = grp(mesh(cyl(2.4, 2.2, .3, 40), M('#d8d8dc', .25, .8), [0, .15, 0]), mesh(new THREE.TorusGeometry(2.4, .07, 8, 48), M('#d8d8dc', .25, .8), [0, .3, 0], [Math.PI / 2, 0, 0]), liquid('#e9d6a0', 2.2, .28, .1, .9)), tm = M('#d8301e', .25);
  for (let i = 0; i < 8; i++) { const [x, z] = inDisc(1.6); const a = tagI(norm(MD['アサリ'](), .75), 'アサリ'); a.position.set(x, .3, z); a.rotation.set(rr(-.3, .3), rr(0, 6), rr(-.3, .3)); g.add(a); }
  for (let i = 0; i < 6; i++) { const [x, z] = inDisc(1.7); g.add(mesh(sph(.22, 16, 12), tm, [x, .45, z])); }
  g.add(rounds('#f2e6c0', '#e9dcb0', 8, .1, .03, 1.5, .34), parsley(.4, .3, -.3), parsley(-.6, .3, .5)); return g; },
'ラタトゥイユ': () => grp(bowlG(2, .8, '#c8642a', '#e9dcc4'), pool('#b8301e', 1.4, 0, .45, 0, .25), rounds('#d9c090', '#3a1e3a', 10, .3, .18, 1.1, .55),
  chunks('#2a8a2a', 10, .28, 1.1, .58, 'box', .4), chunks('#c8301e', 10, .25, 1.1, .6, 'blob', .3), parsley(0, .75, 0)),
/* ---- 揚げる ---- */
'エビマヨ': () => { const g = grp(plateG(), leaves7('#b8d88a', 10, 1.4, Y + .02, .9)), mayo = M('#f2c090', .25);
  for (let i = 0; i < 7; i++) { const [x, z] = inDisc(.9); g.add(mesh(displace(capsule(.26, .45).center(), .05, 6, i), mayo, [x, Y + .35 + rr(0, .2), z], [rr(-.4, .4), rr(0, 6), Math.PI / 2])); }
  g.add(chunks('#4c8a35', 12, .05, .9, Y + .6, 'box')); return g; },
'サーモンフライ': () => { const cm = crumbMat(), g = grp(plateG(), CAB(-1.1, -.6, .9, 60), lemon(-1.6, Y, .9, .3));
  [[.3, -.5, .3], [.6, .6, -.2]].forEach(([x, z, r]) => { const p = grp(mesh(rbox(1.9, .5, .9, .2), cm, [0, .25, 0]), mesh(new THREE.PlaneGeometry(.7, .32), M('#ee8a5a', .45), [.955, .25, 0], [0, Math.PI / 2, 0])); p.position.set(x, Y, z); p.rotation.y = r; g.add(p); });
  g.add(dollop('#f4ecd0', .35, 1.5, Y + .1, -.9), chunks('#3f7d2c', 6, .05, .2, Y + .3, 'box')); return g; },
'かぼちゃの天ぷら': () => { const tm = tempMat(), skin = M('#2e4a2a', .5), g = grp(plateG(), paper7());
  [[-.5, -.4, .3], [.45, -.1, -.4], [-.1, .65, 1.2]].forEach(([x, z, r]) => { const w = grp(mesh(new THREE.CylinderGeometry(.9, .9, .28, 24, 1, false, 0, Math.PI), tm), mesh(new THREE.PlaneGeometry(1.8, .28), tm, [0, 0, 0], [0, -Math.PI / 2, 0]),
    mesh(new THREE.TorusGeometry(.9, .06, 6, 24, Math.PI), skin, [0, 0, 0], [Math.PI / 2, 0, -Math.PI / 2])); w.position.set(x, Y + .15, z); w.rotation.y = r; g.add(w); });
  g.add(at(chunks('#ffffff', 25, .04, .3, Y + .03, 'box', .7), 1.4, 1)); return g; },
'ポテトチップス': () => { const g = grp(bowlG(2, .9, '#c8302a', '#f2ede2')), ch = M('#f0c860', .35), top = dome(1.6, .9, .45);
  for (let i = 0; i < 40; i++) { const [x, z] = inDisc(1.55); g.add(mesh(displace(cyl(.42, .42, .03, 18), .06, 3, i), ch, [x, yAt(top, x, z) - rr(0, .25), z], [rr(-.9, .9), rr(0, 6), rr(-.9, .9)])); }
  g.add(chunks('#ffffff', 25, .035, 1.2, 1.4, 'box', .7)); return g; },
'オニオンリング': () => { const cm = crumbMat(), g = grp(plateG());
  [[0, 0, .3, 1.15], [0, 0, .62, .95], [.05, .05, .92, .78], [-1.2, .9, .2, .8], [1.3, .6, .25, .9], [.9, -1.2, .2, .75]].forEach(([x, z, y, r], i) => g.add(mesh(displace(new THREE.TorusGeometry(r * .6, .17, 12, 32), .03, 8, i), cm, [x, Y + y - .1, z], [Math.PI / 2 + rr(-.15, .15), 0, rr(0, 6)])));
  g.add(smallBowl('#c41d12', -1.3, -1, .6)); return g; },
'ライスコロッケ': () => { const cm = crumbMat(); return grp(plateG(), pool('#c0331e', 1.2, 0, Y, 0, .25), ball7(cm, -.6, -.4, .55, .95, 1), ball7(cm, .55, -.55, .55, .95, 2),
  cutBall7(cm, [['#c08a4a', 1], ['#e8a070', .88], ['#f5c84a', .4]], .1, .6, .55, .95, .9, .3), parsley(-1.4, Y, .9)); },
'チキンナゲット': () => { const nm = M('#fff', .6, 0, {map:speck('#d9a04e', ['#b8772e', '#e8bd6c'], 900, 2)}), g = grp(plateG(), smallBowl('#c41d12', 1.4, -.9, .7));
  for (let i = 0; i < 6; i++) { const [x, z] = inDisc(.9); g.add(mesh(displace(sph(.42, 20, 14), .08, 3, i), nm, [x - .4, Y + .2 + rr(0, .12), z + .3], [rr(-.2, .2), rr(0, 6), rr(-.2, .2)], [1.2, .45, .9])); } return g; },
'あげもち': () => { const am = M('#fff', .5, 0, {map:speck('#e8b85a', ['#c8842e', '#f6dca0'], 500, 3)}), g = grp(bowlG(1.8, .9, '#2a2420', '#3a2a22')), top = dome(1.4, .5, .5);
  for (let i = 0; i < 16; i++) { const [x, z] = inDisc(1.3); g.add(mesh(displace(rbox(.5, .42, .5, .14), .08, 4, i), am, [x, yAt(top, x, z), z], [rr(-.5, .5), rr(0, 6), rr(-.5, .5)])); }
  g.add(chunks('#ffffff', 25, .035, 1.1, 1.05, 'box', .7)); return g; },
'カレーパン': () => { const cm = crumbMat(), g = grp(plateG(2.6, '#e9dcc4'));
  g.add(mesh(displace(sph(1, 28, 18), .06, 3), cm, [-.5, Y + .42, -.4], [0, .4, 0], [1.25, .5, .85]));
  const half = grp(mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI), cm), mesh(new THREE.CircleGeometry(1, 28), M('#e9cf9a', .8), [0, 0, -.002], [0, Math.PI, 0]), mesh(new THREE.CircleGeometry(.72, 28), M('#7a3e10', .4), [0, 0, -.006], [0, Math.PI, 0]));
  half.scale.set(1.25, .5, .85); half.position.set(.7, Y + .42, .7); half.rotation.y = Math.PI - .3; g.add(half, dollop('#7a3e10', .18, 1.2, Y + .1, 1.4)); return g; },
'あんドーナツ': () => { const dm = M('#fff', .7, 0, {map:speck('#c8843a', ['#f7f1e3', '#f7f1e3', '#a8642c'], 1200, 2)});
  return grp(plateG(2.4, '#e9dcc4'), ball7(dm, -.6, -.4, .6, .9, 1), ball7(dm, .6, -.5, .6, .9, 2), cutBall7(dm, [['#e9c27c', 1], ['#4a1a18', .6]], 0, .6, .6, .9, .9, .2), chunks('#fbf8f0', 30, .04, 1.4, Y + .03, 'box', .8)); },
'ブロッコリーのフリット': () => { const bt = M('#fff', .55, 0, {map:speck('#e8c070', ['#8ab86a', '#c8902e', '#f2d898'], 900, 3)}), g = grp(plateG(), paper7());
  for (let i = 0; i < 7; i++) { const [x, z] = inDisc(1); const f = grp(mesh(cyl(.12, .15, .45, 10), bt, [0, .22, 0])); for (let k = 0; k < 5; k++) { const a = k * 1.26; f.add(mesh(displace(sph(.2, 12, 10), .05, 8, k + i * 5), bt, [Math.cos(a) * .17, .5, Math.sin(a) * .17])); } f.add(mesh(sph(.22, 12, 10), bt, [0, .58, 0])); f.position.set(x, Y, z); f.rotation.set(rr(-.6, .6), rr(0, 6), rr(-.6, .6)); g.add(f); }
  g.add(chunks('#f5d56a', 20, .05, 1.1, Y + .5, 'box', .5), lemon(1.6, Y, -.9, .4)); return g; },
'ホタテフライ': () => { const cm = crumbMat(), g = grp(plateG(), CAB(-1.1, -.6, .9, 60), lemon(-1.6, Y, .9, .3));
  [[.3, -.6], [1, .1], [.2, .5], [-.3, -.05]].forEach(([x, z], i) => g.add(mesh(displace(cyl(.45, .48, .42, 20), .05, 4, i), cm, [x, Y + .22 + (i === 3 ? .25 : 0), z], [rr(-.2, .2) + (i === 3 ? .5 : 0), 0, rr(-.2, .2)])));
  g.add(dollop('#f4ecd0', .3, 1.5, Y + .1, 1)); return g; },
/* ---- 爆破で作る料理 ---- */
'ばくだんおにぎり': () => { const nori = M('#1d2a1c', .55), g = grp(plateG(2.4, '#e9dcc4'));
  g.add(mesh(displace(sph(1, 32, 20), .04, 3), nori, [-.5, Y + .85, -.35], null, [1, .9, 1]));
  const half = grp(mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI), nori), mesh(new THREE.CircleGeometry(.97, 28), M('#fbfaf4', .6), [0, 0, -.002], [0, Math.PI, 0]),
    mesh(new THREE.CircleGeometry(.34, 20), M('#f2c13e', .4), [.2, .15, -.006], [0, Math.PI, 0]), mesh(new THREE.CircleGeometry(.28, 20), M('#e0564a', .4), [-.3, -.2, -.006], [0, Math.PI, 0]));
  half.scale.set(1, .9, 1); half.position.set(.9, Y + .85, .6); half.rotation.y = Math.PI - .35; g.add(half, at(chunks('#e0564a', 4, .2, .2, Y + .1, 'blob', .4), 1.6, -.8)); return g; },
'爆弾ハンバーグ': () => { const ch = M('#f5c84a', .25), g = grp(plateG(2.6, '#2a2420'), pool('#4a2010', 1.4, 0, Y, 0, .2),
    mesh(displace(sph(1.1, 36, 24), .06, 3), M('#6a3a22', .45), [0, Y + .55, 0], null, [1, .62, 1]), mesh(displace(sph(.55, 24, 16), .08, 4), ch, [.05, Y + 1.15, .05], null, [1, .5, 1]));
  for (let i = 0; i < 4; i++) { const a = i * 1.6 + .3, c = Math.cos(a), s = Math.sin(a); g.add(mesh(tube([[c * .35, Y + 1.18, s * .35], [c * .7, Y + 1.08, s * .7], [c * .95, Y + .85, s * .95]], t => .1 * (1 - t * .4), 16, 6), ch)); }
  g.add(chunks('#e9d6a0', 10, .1, 1.3, Y + .05, 'box', .5), broccoli(1.7, Y, .3), at(chunks('#ee7a1e', 3, .3, .35, Y + .05, 'blob', .35), 1.5, -.8)); return g; },
'ポップコーンシュリンプ': () => { const cm = crumbMat(), tail = M('#d8401e', .4), g = grp(bucket7('#2a5aa8')), top = dome(1.6, .8, 1.3);
  for (let i = 0; i < 34; i++) { const [x, z] = inDisc(1.55), s = rr(.2, .28); g.add(mesh(displace(sph(s, 14, 10), s * .3, 2.4 / s, i), cm, [x, yAt(top, x, z) - rr(0, .3), z], [rr(0, 6), rr(0, 6), 0], [1.3, .8, .9])); }
  for (let i = 0; i < 6; i++) { const [x, z] = inDisc(1.2); g.add(mesh(new THREE.ConeGeometry(.1, .25, 3), tail, [x, yAt(top, x, z) + .05, z], [rr(-.8, .8), rr(0, 6), rr(-.8, .8)], [1, 1, .4])); }
  for (let i = 0; i < 4; i++) { const a = rr(-.9, .9); g.add(mesh(displace(sph(.24, 14, 10), .07, 9, i + 50), cm, [Math.cos(a) * rr(2.1, 2.6), .2, Math.sin(a) * rr(2.1, 2.6)], null, [1.3, .8, .9])); }
  g.add(smallBowl('#f4ecd0', -2.2, 1.2, .6)); return g; },
'ばくだんコロッケ': () => { const cm = crumbMat();
  return grp(plateG(), CAB(-1.2, -.7, .9, 60), cutBall7(cm, [['#c08a4a', 1], ['#e9c870', .9], ['#fbfaf4', .55], ['#f2a412', .25]], .3, .2, 1.05, .9, .55, .25), dollop('#3a1a08', .3, -1.2, Y + .1, .9)); },
'シュークリーム': () => { const pm = M('#fff', .75, 0, {map:speck('#e0a860', ['#c8843a', '#f2cc8a'], 600, 4)}), cr = M('#fbf6e6', .45), g = grp(plateG(2.4, '#e9dcc4'));
  [[-.6, -.4, 0], [.7, -.3, 1], [0, .7, 2]].forEach(([x, z, i]) => g.add(mesh(displace(new THREE.SphereGeometry(.75, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), .08, 4, i), pm, [x, Y + .45, z], null, [1, .6, 1]),
    mesh(displace(sph(.62, 20, 14), .08, 5, i + 3), cr, [x, Y + .5, z], null, [1, .45, 1]), mesh(displace(new THREE.SphereGeometry(.72, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), .1, 4, i + 6), pm, [x + .05, Y + .72, z], [rr(-.25, .25), 0, rr(-.25, .25)], [1, .6, 1])));
  g.add(chunks('#ffffff', 40, .03, 1.4, Y + 1.15, 'box', .8)); return g; },
'わたあめ': () => { const g = grp(plateG(2.2, '#f2ede2'), mesh(cyl(.05, .05, 3, 8), M('#e9dcc4', .7), [0, Y + 1.5, 0])), pk = M('#f6b8c8', .95), og = M('#f8cc90', .95);
  for (let i = 0; i < 26; i++) { const a = rr(0, 6.28), e = rr(-1, 1), r = rr(.5, .95), q = Math.sqrt(1 - e * e); g.add(mesh(displace(sph(rr(.35, .55), 14, 10), .08, 4, i), i % 3 ? pk : og, [Math.cos(a) * r * q, Y + 2.4 + e * .8, Math.sin(a) * r * q])); }
  const s = tagI(norm(MD['いちご'](), .5), 'いちご'); s.position.set(1.2, Y, .6); const mk = tagI(norm(MD['みかん'](), .55), 'みかん'); mk.position.set(-1.1, Y, .7); g.add(s, mk); return g; },
'ポップコーンチキン': () => { const cm = crumbMat(), pc = M('#fbf1d4', .75), g = grp(bucket7('#c8302a')), top = dome(1.6, .8, 1.3);
  for (let i = 0; i < 40; i++) { const [x, z] = inDisc(1.55), s = rr(.2, .28), ck = i % 3 !== 0; g.add(mesh(displace(sph(s, 14, 10), s * (ck ? .25 : .4), 2.2 / s, i), ck ? cm : pc, [x, yAt(top, x, z) - rr(0, .3), z], [rr(0, 6), rr(0, 6), 0])); }
  g.add(chunks('#ffffff', 25, .035, 1.4, 2.05, 'box', .7)); return g; },
'パチパチチョコ': () => { const ch = M('#3f1d10', .3), g = grp(mesh(rbox(4, .1, 2.6, .04), M('#e9dcc4', .85), [0, .05, 0]));
  const cols = ['#ff6a8a', '#6ac8ff', '#ffe06a', '#9aff8a'].map(c => M(c, .2, 0, {emissive:c, emissiveIntensity:.3}));
  [[-1, -.4, .3, 1.3], [.6, -.6, -.2, 1.1], [.1, .6, .9, 1.2], [1.3, .5, 1.6, .8], [-1.2, .7, -.6, .7]].forEach(([x, z, r, s]) => {
    const sh = new THREE.Shape(); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + rr(-.3, .3), d = s * rr(.35, .55); if (k) sh.lineTo(Math.cos(a) * d, Math.sin(a) * d); else sh.moveTo(Math.cos(a) * d, Math.sin(a) * d); }
    g.add(mesh(new THREE.ExtrudeGeometry(sh, {depth:.14, bevelEnabled:true, bevelThickness:.02, bevelSize:.02, bevelSegments:1}), ch, [x, .12, z], [-Math.PI / 2, 0, r]));
    for (let k = 0; k < 8; k++) { const [dx, dz] = inDisc(s * .3); g.add(mesh(rbox(.07, .05, .07, .015, 1), cols[k % 4], [x + dx, .3, z + dz], [rr(0, 3), rr(0, 3), 0])); } });
  for (let k = 0; k < 14; k++) { const [x, z] = inDisc(1.8); g.add(mesh(rbox(.07, .05, .07, .015, 1), cols[k % 4], [x, .13, z], [rr(0, 3), rr(0, 3), 0])); }
  return g; },
});
