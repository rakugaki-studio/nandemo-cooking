/* ================= 3D: setup ================= */
let HAS3D = /no3d/.test(location.hash) ? false : (() => { try { if (typeof THREE === 'undefined') return false; const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
let seed = 11;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = k => k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
let renderer, scene, camera, T = 0;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function ctex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', {willReadFrequently:true}); draw(g, w, h);   // 手元の絵として持つ：切り口の色を読むとき（avgColor）に GPU から読み戻さずにすむ
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
function fitText(g, text, x, y, maxW, size, color, weight = 800) {
  let s = size; g.font = `${weight} ${s}px ${FONT}`;
  while (g.measureText(text).width > maxW && s > 10) { s -= 2; g.font = `${weight} ${s}px ${FONT}`; }
  g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x, y);
}
const speck = (base, cols, n = 400, rmax = 3, size = 256) => baseOf(ctex(size, size, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.beginPath(); g.arc(rnd() * w, rnd() * h, .5 + rnd() * rmax, 0, 7); g.fill(); }
}), base);
function baseOf(t, hex) { t.ncBase = hex.toLowerCase(); return t; }   // 模様の地の色。料理の部品を色で見分けるのに使う（PREP_PARTS）
const band = (text, bg, fg, deco) => ctex(512, 128, (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  if (deco === 'lattice') { g.strokeStyle = 'rgba(200,35,28,.5)'; g.lineWidth = 3; for (let x = -128; x < w; x += 22) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 128, h); g.moveTo(x + 128, 0); g.lineTo(x, h); g.stroke(); } g.fillStyle = bg; g.fillRect(150, 30, 212, 68); }
  if (deco === 'hex') { g.strokeStyle = 'rgba(200,140,30,.5)'; g.lineWidth = 2; for (let y = 0; y < h; y += 18) for (let x = (y / 18 % 2) * 10; x < w; x += 20) { g.beginPath(); g.arc(x, y, 8, 0, 7); g.stroke(); } g.fillStyle = bg; g.fillRect(160, 30, 192, 68); }
  g.fillStyle = fg; g.fillRect(0, 6, w, 6); g.fillRect(0, h - 12, w, 6);
  fitText(g, text, w / 2, h / 2 + 2, 180, 56, fg);
});
const LIN = c => new THREE.Color(c).convertSRGBToLinear();
function M(color, rough = .6, metal = 0, more) { const m = new THREE.MeshStandardMaterial(Object.assign({color, roughness:rough, metalness:metal}, more || {})); m.color.convertSRGBToLinear(); if (more && more.emissive) m.emissive.convertSRGBToLinear(); m.userData.hex = more && more.map && more.map.ncBase || (typeof color === 'string' ? color.toLowerCase() : ''); return m; }
function mesh(geo, m, p, r, s) {
  const o = new THREE.Mesh(geo, m);
  if (p) o.position.set(p[0], p[1], p[2]);
  if (r) o.rotation.set(r[0], r[1], r[2]);
  if (s !== undefined && s !== null) { if (typeof s === 'number') o.scale.setScalar(s); else o.scale.set(s[0], s[1], s[2]); }
  o.castShadow = true; o.receiveShadow = true; return o;
}
function grp(...kids) { const g = new THREE.Group(); for (const k of kids) g.add(k); return g; }
const sph = (r = 1, w = 32, h = 24) => new THREE.SphereGeometry(r, w, h);
const cyl = (rt, rb, h, s = 32, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
const lathe = (pts, s = 48) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), s);
function rbox(w, h, d, r, s = 3) {
  const g = new THREE.BoxGeometry(w, h, d, s * 2, s * 2, s * 2);
  const p = g.attributes.position, v = new THREE.Vector3(), c = new THREE.Vector3();
  const hw = w / 2 - r, hh = h / 2 - r, hd = d / 2 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    c.set(clamp(v.x, -hw, hw), clamp(v.y, -hh, hh), clamp(v.z, -hd, hd));
    v.sub(c); if (v.lengthSq() > 0) v.setLength(r); v.add(c);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals(); return g;
}
function tube(pts, rf, seg = 48, rs = 12) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
  const geo = new THREE.TubeGeometry(curve, seg, 1, rs, false);
  const pos = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const P = curve.getPointAt(i / seg), r = rf(i / seg);
    for (let j = 0; j <= rs; j++) { const k = i * (rs + 1) + j; v.fromBufferAttribute(pos, k).sub(P).multiplyScalar(r).add(P); pos.setXYZ(k, v.x, v.y, v.z); }
  }
  geo.computeVertexNormals(); return geo;
}
const nz = (x, y, z) => Math.sin(x * 1.3 + y * .7) * Math.cos(y * 1.1 - z * 1.7) + Math.sin(z * 1.9 + x * .5) * .6 + Math.sin((x + y + z) * 2.3) * .3;
function displace(geo, amp, f, off = 0) {
  geo.computeVertexNormals();
  const p = geo.attributes.position, n = geo.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const d = amp * nz(x * f + off, y * f - off, z * f + off * .5);
    p.setXYZ(i, x + n.getX(i) * d, y + n.getY(i) * d, z + n.getZ(i) * d);
  }
  geo.computeVertexNormals(); return geo;
}
const eggPts = (r, h, n = 22) => { const a = []; for (let i = 0; i <= n; i++) { const t = i / n; a.push([i === 0 || i === n ? 0 : r * Math.pow(Math.sin(Math.PI * t), .85) * (1 - .22 * t), t * h]); } return a; };
const capsule = (r, L, n = 10) => { const a = []; for (let i = 0; i <= n; i++) { const t = -Math.PI / 2 + i / n * Math.PI / 2; a.push([r * Math.cos(t), r + r * Math.sin(t)]); } for (let i = 0; i <= n; i++) { const t = i / n * Math.PI / 2; a.push([r * Math.cos(t), r + L + r * Math.sin(t)]); } a[0][0] = 0; a[a.length - 1][0] = 0; return lathe(a, 32); };
const basic = (color, opacity = 1, add = false) => { const m = new THREE.MeshBasicMaterial({color, transparent:opacity < 1 || add, opacity, depthWrite:!add && opacity >= 1, blending:add ? THREE.AdditiveBlending : THREE.NormalBlending}); m.color.convertSRGBToLinear(); return m; };
function leafRing(n, r, y, color, len = .42) { const g = new THREE.Group(); const m = M(color, .6); for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; g.add(mesh(sph(1, 12, 8), m, [Math.cos(a) * r, y, Math.sin(a) * r], [0, -a, -.25], [len, .05, .12])); } return g; }
