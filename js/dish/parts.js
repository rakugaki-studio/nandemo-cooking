/* ================= cooked dishes ================= */
let CRUMB = null, TEMPURA = null, CRUMB_M = null;
const crumbMat = () => CRUMB_M || (CRUMB_M = M('#fff', .85, 0, {map:CRUMB || (CRUMB = speck('#b8772e', ['#d9a04e', '#9a5f22', '#e8bd6c', '#8a5018'], 2200, 2.4))}));
const tempMat = () => M('#fff', .7, 0, {map:TEMPURA || (TEMPURA = speck('#f1d68f', ['#fbe7b0', '#e2bd6a', '#fff3cf'], 1600, 3))});
const rr = (a, b) => a + Math.random() * (b - a);
const Y = .22;
const yAt = (y, x, z) => typeof y === 'function' ? y(x, z) : y;
const dome = (R, h, y0) => (x, z) => y0 + h * Math.sqrt(Math.max(0, 1 - (x * x + z * z) / (R * R)));
function inDisc(R) { const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * R; return [Math.cos(a) * d, Math.sin(a) * d]; }
const at = (o, x, z, y = 0) => { o.position.x += x; o.position.z += z; o.position.y += y; return o; };
function plateG(r = 2.6, col = '#f7f5ef') { const k = r / 2.6; return mesh(lathe([[0, 0], [.9 * k, 0], [.95 * k, .05], [k, .1], [2.3 * k, .18], [2.6 * k, .32], [2.62 * k, .36], [2.5 * k, .34], [2.2 * k, .24], [k, .18], [0, .16]], 64), M(col, .16)); }
function bowlR(r, h, y) { const p = [[0, .3], [r * .5, .32], [r * .86, h * .5], [r - .1, h]]; for (let i = 0; i < 3; i++) if (y <= p[i + 1][1]) { const t = clamp((y - p[i][1]) / (p[i + 1][1] - p[i][1]), 0, 1); return p[i][0] + t * (p[i + 1][0] - p[i][0]); } return r - .1; }
function bowlG(r = 2, h = 1.5, out = '#2f4f7a', inn = '#f2ede2') { return grp(mesh(lathe([[0, 0], [.55, 0], [.6, .12], [.68, .16], [r * .9, h * .55], [r, h], [r - .05, h + .04], [r - .1, h]], 64), M(out, .22, 0, {side:THREE.DoubleSide})), mesh(lathe([[0, .3], [r * .5, .32], [r * .86, h * .5], [r - .1, h]], 64), M(inn, .2, 0, {side:THREE.DoubleSide}))); }
function liquid(col, R, y, rough = .12, op = 1) { const o = mesh(cyl(R, R, .03, 48), M(col, rough, 0, op < 1 ? {transparent:true, opacity:op} : {}), [0, y, 0]); o.castShadow = false; return o; }
function pool(col, r, x, y, z, rough = .15) { return mesh(displace(sph(r, 32, 16), r * .1, 1.6 / r, rnd() * 9), M(col, rough), [x, y, z], null, [1, .07, 1]); }
function chunks(col, n, s, R, y, shape = 'box', rough = .6, mat) { const g = new THREE.Group(); const m = mat || M(col, rough); for (let i = 0; i < n; i++) { const [x, z] = inDisc(R); const geo = shape === 'box' ? rbox(s * rr(.8, 1.2), s * rr(.6, .9), s * rr(.8, 1.2), s * .15, 2) : displace(sph(s * .55, 16, 12), s * .1, 2.5 / s, i); g.add(mesh(geo, m, [x, yAt(y, x, z) + rr(0, s * .2), z], [rr(-.4, .4), rr(0, 6), rr(-.4, .4)])); } return g; }
function slices(col, n, w, l, t, y, spread = .45, mat) { const g = new THREE.Group(); const m = mat || M(col, .45); for (let i = 0; i < n; i++) g.add(mesh(rbox(w, t, l, t * .45, 2), m, [(i - (n - 1) / 2) * spread, y + t / 2 + i * t * .5, rr(-.1, .1)], [rr(-.1, .1), rr(-.3, .3), .22])); return g; }
function rounds(col, edge, n, r, t, R, y) { const g = new THREE.Group(); const ms = [M(edge, .5), M(col, .5), M(col, .5)]; for (let i = 0; i < n; i++) { const [x, z] = inDisc(R); g.add(mesh(cyl(r, r, t, 20), ms, [x, yAt(y, x, z) + t / 2 + rr(0, .08), z], [rr(-.3, .3), 0, rr(-.3, .3)])); } return g; }
function shred(col, n, R, y, len = .8, th = .05) { const g = new THREE.Group(); const m = M(col, .6); const geo = new THREE.BoxGeometry(th, th, len); for (let i = 0; i < n; i++) { const [x, z] = inDisc(R); const d = Math.hypot(x, z) / R; g.add(mesh(geo, m, [x, yAt(y, x, z) + rr(0, .45) * (1 - d * d) + th, z], [rr(-.3, .3), rr(0, 6), 0])); } return g; }
function rings(col, n, r, R, y) { const g = new THREE.Group(); const m = M(col, .5); const geo = new THREE.TorusGeometry(r, r * .3, 6, 14); for (let i = 0; i < n; i++) { const [x, z] = inDisc(R); g.add(mesh(geo, m, [x, yAt(y, x, z) + r * .3, z], [Math.PI / 2 + rr(-.3, .3), 0, rr(-.3, .3)])); } return g; }
function riceG(r, h, x, y, z, col = '#fbfaf4') { return mesh(displace(new THREE.SphereGeometry(r, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), .03, 14), M(col, .55), [x, y, z], null, [1, h / r, 1]); }
function noodles(col, R, h, y, n = 26, th = .05) { const g = new THREE.Group(); const m = M(col, .4); for (let i = 0; i < n; i++) { const pts = []; for (let k = 0; k < 6; k++) { const [x, z] = inDisc(R); const d = Math.hypot(x, z) / R; pts.push([x, y + th + rr(0, h * (1 - d * d)), z]); } g.add(mesh(tube(pts, () => th, 50, 5), m)); } return g; }
function drizzle(col, R, y, rotY = 0, w = .06, n = 9) { const pts = []; for (let i = 0; i <= n; i++) { const t = i / n; pts.push([(t - .5) * 2 * R, y, (i % 2 ? .5 : -.5) * R]); } const o = mesh(tube(pts, () => w, n * 8, 6), M(col, .2)); o.rotation.y = rotY; return o; }
const lattice = (col, R, y) => grp(drizzle(col, R, y, .5, .045), drizzle(col, R, y + .02, -1.07, .045));
function dollop(col, s, x, y, z) { return mesh(displace(sph(s, 20, 14), s * .15, 2 / s), M(col, .3), [x, y, z], null, [1, .6, 1]); }
function lemon(x, y, z, ry = 0) { return mesh(new THREE.CylinderGeometry(.5, .5, .3, 20, 1, false, 0, Math.PI), [M('#f2d64a', .4), M('#f7ecb0', .5), M('#f7ecb0', .5)], [x, y, z], [0, ry, Math.PI / 2]); }
function parsley(x, y, z) { const g = new THREE.Group(); const m = M('#3f7d2c', .7); for (let i = 0; i < 7; i++) g.add(mesh(sph(.13, 10, 8), m, [x + rr(-.18, .18), y + .1 + rr(0, .15), z + rr(-.18, .18)])); return g; }
function friedEgg(x, y, z, s = 1) { return grp(pool('#fbfaf4', .95 * s, x, y, z, .25), mesh(sph(.32 * s, 24, 16), M('#f2a412', .15), [x + .1, y + .05, z], null, [1, .55, 1])); }
let TOASTT = null;
function toast(x, y, z, ry = 0) { return mesh(rbox(2.1, .32, 2, .12), M('#fff', .85, 0, {map:TOASTT || (TOASTT = speck('#d9a55c', ['#c48a42', '#e9c27c'], 900, 2))}), [x, y + .16, z], [0, ry, 0]); }
function omelet(x, y, z) { return mesh(displace(sph(1, 40, 24), .025, 2), M('#f2c13e', .3), [x, y, z], null, [1.55, .55, .95]); }
function karaage(x, y, z, s = .55) { return mesh(displace(displace(sph(s, 24, 18), s * .2, 1.6 / s, rnd() * 9), s * .05, 6 / s), crumbMat(), [x, y + s * .6, z], [rr(0, 3), rr(0, 3), 0]); }
function cutlet(x, y, z, ry = 0) { const g = new THREE.Group(); const m = crumbMat(), im = M('#f3e3cf', .6); for (let i = 0; i < 5; i++) { g.add(mesh(rbox(.48, .42, 1.6, .1, 2), m, [(i - 2) * .53, .21, 0], [0, 0, (i - 2) * .05])); g.add(mesh(new THREE.PlaneGeometry(.3, 1.4), im, [(i - 2) * .53 + .245, .21, 0], [0, Math.PI / 2, 0])); } g.position.set(x, y, z); g.rotation.y = ry; return g; }
function friedShrimp(x, y, z, ry = 0, mat) { const g = grp(mesh(tube([[-1, .25, 0], [-.3, .33, 0], [.4, .3, 0], [.9, .34, 0]], t => .28 * (1 - t * .55) + .04, 30, 12), mat || crumbMat()), mesh(sph(.28, 16, 12), mat || crumbMat(), [-1, .25, 0]), mesh(new THREE.ConeGeometry(.2, .45, 3), M('#d8401e', .4), [1.12, .36, 0], [0, 0, -Math.PI / 2], [1, 1, .4])); g.position.set(x, y, z); g.rotation.y = ry; return g; }
function skewer(x, y, z, ry) { const g = grp(mesh(cyl(.035, .035, 3.6, 8), M('#d8c39a', .7), [0, .4, 0], [0, 0, Math.PI / 2])); for (let i = 0; i < 4; i++) { const px = -1.15 + i * .75; g.add(i % 2 ? mesh(cyl(.22, .22, .55, 16), [M('#c9c48a', .5), M('#d7e0b0', .5), M('#d7e0b0', .5)], [px, .4, 0], [0, 0, Math.PI / 2]) : mesh(displace(sph(.32, 16, 12), .05, 4, i), M('#7a3a14', .18), [px, .4, 0], null, [1.1, .9, 1])); } g.position.set(x, y, z); g.rotation.y = ry; return g; }
function smallBowl(col, x, z, r = .7) { const g = grp(bowlG(r, r * .65, '#f2ede2'), liquid(col, bowlR(r, r * .65, r * .45), r * .45, .12)); g.position.set(x, 0, z); return g; }
const CAB = (x, z, R = 1, n = 80) => at(shred('#cfe9a8', n, R, Y, .9, .05), x, z);
const sabaTex = () => baseOf(ctex(128, 128, (g, w, h) => { g.fillStyle = '#7f949f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#26363e'; g.lineWidth = 3; for (let y = 6; y < h; y += 14) { g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x * .2 + y) * 4); g.stroke(); } }), '#7f949f');
const tagI = (o, n) => { o.traverse(m => { if (m.isMesh) m.userData.ing = n; }); return o; };   // この部品は食材 n（色で見分けられない所に使う）
// しまもようのカップに山盛りのポップコーン。cols＝粒の色3つ、stripe＝しまの色、rough＝つや（キャラメルはつやつや）
function popBucket(cols, stripe, rough) {
  const st = ctex(256, 64, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#f4efe4' : stripe; c.fillRect(i * w / 16, 0, w / 16 + 1, h); } });
  const g = grp(mesh(lathe([[0, 0], [1.25, 0], [1.3, .05], [1.95, 1.5], [1.88, 1.52], [1.22, .1], [0, .1]], 48), M('#fff', .5, 0, {map:st, side:THREE.DoubleSide})));
  const pm = cols.map(c => M(c, rough)), top = dome(1.85, 1, 1.25);
  for (let i = 0; i < 72; i++) { const [x, z] = inDisc(1.8), s = rr(.2, .3); g.add(mesh(displace(sph(s, 14, 10), s * .35, 2.2 / s, i), pm[i % 3], [x, yAt(top, x, z) - rr(0, .3), z], [rr(0, 6), rr(0, 6), rr(0, 6)])); }
  for (let i = 0; i < 6; i++) { const a = rr(-.9, .9); g.add(mesh(displace(sph(.25, 14, 10), .09, 8, i + 80), pm[i % 3], [Math.cos(a) * rr(2.3, 2.9), .2, Math.sin(a) * rr(2.3, 2.9)])); }
  for (let i = 0; i < 5; i++) { const [x, z] = inDisc(1.1); g.add(mesh(sph(.08, 10, 8), M('#d9902a', .35), [x, yAt(top, x, z) + .08, z], null, [1, .7, 1])); }
  return g;
}
// ありえない物の本物のモデルを置く（下ごしらえの印 tagI つき）
function oddProp(n, size, p, r) { const o = tagI(norm(MD[n](), size), n); o.position.set(p[0], p[1], p[2]); if (r) o.rotation.set(r[0], r[1], r[2]); return o; }
// 長靴の口（ふちの輪）の位置
function ringTop(o) { o.updateMatrixWorld(true); let tp = null; o.traverse(m => { if (m.isMesh && m.geometry.type === 'TorusGeometry') tp = m.getWorldPosition(V3(0, 0, 0)); }); return tp; }
function broccoli(x, y, z) { const g = grp(mesh(cyl(.07, .09, .3, 8), M('#8ab86a', .6), [0, .1, 0])); const m = M('#3f8a2c', .7); for (let i = 0; i < 6; i++) { const a = i * 1.05; g.add(mesh(sph(.13, 10, 8), m, [Math.cos(a) * .12, .3 + (i % 2) * .05, Math.sin(a) * .12])); } g.position.set(x, y, z); return g; }
// 手羽先1本（mat＝焼き色 or 衣）
function wing(x, z, ry, mat, i = 0) { const g = grp(mesh(displace(sph(.5, 20, 14), .06, 4, i), mat, [0, .25, 0], null, [1.5, .55, .9]), mesh(displace(sph(.3, 16, 12), .04, 5, i + 3), mat, [.78, .2, .18], null, [1.15, .6, .8])); g.position.set(x, Y, z); g.rotation.y = ry; return g; }
// 焼き目のついたもち
const mochiMat = () => M('#fff', .6, 0, {map:speck('#efe3c8', ['#c98a45', '#d9a55c', '#e8cc98'], 300, 4)});
const donabe = (col = '#3a2a22') => grp(mesh(lathe([[0, 0], [1.5, 0], [2.2, .5], [2.35, 1.15], [2.25, 1.17], [2.1, .55], [1.4, .12], [0, .12]], 56), M(col, .55, 0, {side:THREE.DoubleSide})), mesh(rbox(.5, .2, .4, .06), M(col, .55), [2.5, 1, 0]), mesh(rbox(.5, .2, .4, .06), M(col, .55), [-2.5, 1, 0]));
