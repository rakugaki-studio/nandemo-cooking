/* ================= 3D: kitchen ================= */
const PLANK = [10.25, 7.6, 4.95, 2.3];
const SHELF_X = -12;
const BOARD = [[-15.2, .32, 1.75], [-12, .32, 1.75], [-8.8, .32, 1.75]];
const TRAY = [[3.3, .12, 1.7], [5.2, .12, 1.7], [4.25, .12, .25]];
const B1 = [9.5, 1.0, -.2];
const PLATE = [-.9, .06, .9];
let slotLabels = [], hitboxes = [], flame, flameLight, flashLight, plate, soot;
function buildKitchen() {
  const tile = ctex(512, 512, (g, w, h) => { g.fillStyle = '#cfc8b9'; g.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) for (let c = -1; c < 5; c++) { const x = c * 128 + (r % 2) * 64, y = r * 64; const l = 93 + rnd() * 3; g.fillStyle = `hsl(42,22%,${l}%)`; g.fillRect(x + 3, y + 3, 122, 58); const gr = g.createLinearGradient(0, y, 0, y + 64); gr.addColorStop(0, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(0,0,0,.04)'); g.fillStyle = gr; g.fillRect(x + 3, y + 3, 122, 58); } }, [60 / 8, 30 / 8]);
  scene.add(mesh(new THREE.PlaneGeometry(60, 34), M('#fff', .25, 0, {map:tile}), [0, 8, -3.6]), mesh(new THREE.PlaneGeometry(60, 40), M('#efebe3', .9), [0, 21, 10], [Math.PI / 2, 0, 0]));
  const paint = M('#e8e2d6', .9);
  scene.add(mesh(new THREE.PlaneGeometry(30, 30), paint, [-20, 6, 8], [0, Math.PI / 2, 0]), mesh(new THREE.PlaneGeometry(30, 30), paint, [20, 6, 8], [0, -Math.PI / 2, 0]));
  scene.add(mesh(new THREE.PlaneGeometry(60, 40), M('#fff', .7, 0, {map:woodTex('#6b4a2e', '#3a2412', [6, 4])}), [0, -9, 10], [-Math.PI / 2, 0, 0]));
  scene.add(mesh(new THREE.BoxGeometry(40, .4, 7.4), M('#fff', .5, 0, {map:woodTex('#c69863', '#7a5232', [4, 1])}), [0, -.2, -.1]));
  scene.add(mesh(new THREE.BoxGeometry(40, 8.6, 6.4), M('#3f4b45', .65), [0, -4.7, -.5]));
  const door = M('#46544d', .55), hand = M('#b9bcbf', .25, 1);
  for (let x = -18; x <= 18; x += 4) { scene.add(mesh(rbox(3.85, 6.2, .2, .06), door, [x, -5.6, 2.8]), mesh(rbox(3.85, 1.8, .2, .06), door, [x, -1.5, 2.8]), mesh(rbox(1.6, .14, .22, .06), hand, [x, -1.4, 2.98]), mesh(rbox(.14, 1.4, .22, .06), hand, [x + 1.4, -4, 2.98])); }
  // window
  const sky = ctex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fcbea'); gr.addColorStop(.75, '#e6f1f6'); gr.addColorStop(1, '#cfe0d0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#7fa37a'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(rnd() * w, h * .9, 18 + rnd() * 30, 0, 7); g.fill(); } });
  const sk = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 7.6), new THREE.MeshBasicMaterial({map:sky})); sk.position.set(0, 7, -3.58); scene.add(sk);
  const wf = M('#f4f1ea', .4);
  scene.add(mesh(new THREE.BoxGeometry(10.4, .4, .5), wf, [0, 10.9, -3.4]), mesh(new THREE.BoxGeometry(.4, 8, .5), wf, [-5, 7, -3.4]), mesh(new THREE.BoxGeometry(.4, 8, .5), wf, [5, 7, -3.4]), mesh(new THREE.BoxGeometry(.2, 7.6, .3), wf, [0, 7, -3.45]), mesh(new THREE.BoxGeometry(10.8, .35, 1.2), wf, [0, 3.05, -3.1]));
  // plant on sill
  const pot = mesh(lathe([[0, 0], [.5, 0], [.65, 1], [.6, 1.05], [0, 1.05]]), M('#b8653b', .8), [3.4, 3.2, -3.1]); scene.add(pot);
  const lf = M('#3f7a3a', .7); for (let i = 0; i < 9; i++) scene.add(mesh(sph(.35 + rnd() * .2, 12, 10), lf, [3.4 + (rnd() - .5) * .9, 4.5 + rnd() * .9, -3.1 + (rnd() - .5) * .5], null, [1, .6, 1]));
  // shelf unit
  const wl = M('#fff', .55, 0, {map:woodTex('#c4945d', '#7a5232', [1, 1], 256, 256, 3)});
  scene.add(mesh(rbox(.35, 13.2, 2.9, .04), wl, [SHELF_X - 6.1, 6.6, -2.15]), mesh(rbox(.35, 13.2, 2.9, .04), wl, [SHELF_X + 6.1, 6.6, -2.15]), mesh(new THREE.BoxGeometry(12.2, 13, .1), M('#a98154', .7), [SHELF_X, 6.6, -3.52]));
  for (const y of PLANK.concat([12.9])) scene.add(mesh(rbox(12.5, .3, 2.9, .03), wl, [SHELF_X, y, -2.15]));
  // labels + hitboxes
  const hm = new THREE.MeshBasicMaterial({visible:false});
  for (let i = 0; i < 16; i++) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 64;
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4;
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(2.55, .64), new THREE.MeshStandardMaterial({map:t, roughness:.8})); lab.userData.canvas = c; lab.visible = false; scene.add(lab); slotLabels.push(lab);
    const hb = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.5, 2.2), hm); hb.visible = true; scene.add(hb); hitboxes.push(hb);
  }
  // board + tray + placemat
  scene.add(mesh(rbox(10, .32, 3.2, .1), M('#fff', .6, 0, {map:woodTex('#dcb98b', '#a07a4d', [1, 1], 256, 256, 2)}), [-12, .16, 1.75]));
  scene.add(mesh(rbox(4.4, .12, 3.2, .1), M('#cfd3d6', .3, 1), [4.25, .06, 1.0]));
  scene.add(mesh(rbox(6.6, .04, 4.6, .02), M('#fff', .9, 0, {map:ctex(128, 128, (g, w, h) => { g.fillStyle = '#d9cfb8'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,100,70,.25)'; for (let i = 0; i < w; i += 4) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [2, 2])}), [PLATE[0], .02, PLATE[2]]));
  plate = mesh(lathe([[0, 0], [.9, 0], [.95, .05], [1, .1], [2.3, .18], [2.6, .32], [2.62, .36], [2.5, .34], [2.2, .24], [1, .18], [0, .16]], 64), M('#f7f5ef', .16), [PLATE[0], PLATE[1], PLATE[2]]);
  plate.visible = false; scene.add(plate);
  soot = new THREE.Mesh(new THREE.CircleGeometry(3.6, 40), basic('#141210', .55));
  soot.rotation.x = -Math.PI / 2; soot.position.set(PLATE[0], .05, PLATE[2]); soot.visible = false; scene.add(soot);
  // stove
  scene.add(mesh(rbox(11, .22, 6.2, .08), M('#151515', .18, .4), [12, .11, -.35]));
  const burner = (x, z, r) => { const ir = M('#141414', .6, .6); scene.add(mesh(cyl(r * .62, r * .68, .25, 32), M('#3a3a3a', .4, .8), [x, .3, z]), mesh(cyl(r * .45, r * .47, .14, 32), M('#1e1e1e', .5, .5), [x, .48, z]), mesh(new THREE.TorusGeometry(r, .07, 8, 40), ir, [x, .95, z], [Math.PI / 2, 0, 0])); for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + .78; scene.add(mesh(new THREE.BoxGeometry(r * .75, .14, .14), ir, [x + Math.cos(a) * r * .68, .92, z + Math.sin(a) * r * .68], [0, -a, 0]), mesh(new THREE.BoxGeometry(.14, .7, .14), ir, [x + Math.cos(a) * r, .6, z + Math.sin(a) * r])); } };
  burner(B1[0], B1[2], 1.7); burner(14.8, -1.8, 1.3);
  for (let i = 0; i < 3; i++) scene.add(mesh(cyl(.32, .34, .28, 24), M('#2a2a2a', .4, .6), [8.5 + i * 3.2, .35, 2.2]), mesh(rbox(.1, .12, .5, .03), M('#ddd', .3, 1), [8.5 + i * 3.2, .52, 2.2]));
  // kettle on back burner
  scene.add(mesh(lathe([[0, 0], [1.05, 0], [1.2, .3], [1.15, 1.1], [.8, 1.6], [.3, 1.75], [0, 1.78]], 48), M('#c5482f', .3, .2), [14.8, 1.0, -1.8]), mesh(tube([[15.7, 1.6, -1.8], [16.4, 2.1, -1.8], [16.8, 2.6, -1.8]], t => .16 - .08 * t, 16, 10), M('#c5482f', .3, .2)), mesh(new THREE.TorusGeometry(.75, .07, 8, 32, Math.PI), M('#1b1b1b', .5), [14.8, 2.75, -1.8]));
  // hood
  scene.add(mesh(rbox(11.5, 2.6, 4.2, .1), M('#c3c7ca', .3, 1), [12, 15.6, -1.5]), mesh(new THREE.BoxGeometry(3.6, 6, 2.6), M('#c3c7ca', .3, 1), [12, 19.5, -2.3]));
  // crock with spoons
  scene.add(mesh(lathe([[0, 0], [.75, 0], [.8, 1.7], [.72, 1.75], [0, 1.75]], 32), M('#e7dfcf', .35), [18.4, 0, -2.3]));
  const wd = M('#b3834f', .6); for (let i = 0; i < 3; i++) { const a = (i - 1) * .25; scene.add(mesh(cyl(.07, .07, 3, 8), wd, [18.4 + Math.sin(a) * .5, 2.3, -2.3], [0, 0, a]), mesh(sph(.28, 16, 12), wd, [18.4 + Math.sin(a) * 1.5, 3.8, -2.3], null, [1, 1.4, .4])); }
  // flame
  flame = new THREE.Group(); flame.position.set(B1[0], .55, B1[2]);
  const fg = new THREE.ConeGeometry(.1, .5, 8, 1, true); fg.translate(0, .25, 0);
  const fm = basic('#2f5fff', .45, true); fm.toneMapped = false;
  for (let k = 0; k < 22; k++) { const a = k / 22 * Math.PI * 2; const f = new THREE.Mesh(fg, fm); f.position.set(Math.cos(a) * .82, 0, Math.sin(a) * .82); f.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); flame.add(f); }
  flame.visible = false; scene.add(flame);
  flameLight = new THREE.PointLight('#6fa0ff', 0, 8, 2); flameLight.position.set(B1[0], .8, B1[2]); scene.add(flameLight);
  flashLight = new THREE.PointLight('#ffb36b', 0, 40, 2); flashLight.position.set(B1[0], 3, B1[2] + 1); scene.add(flashLight);
}
function makeEnv(r) {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.BoxGeometry(30, 16, 30), new THREE.MeshStandardMaterial({color:'#8a8178', side:THREE.BackSide})));
  const box = (w, h, d, x, y, z, c, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial()); m.material.color.set(c).multiplyScalar(i); m.position.set(x, y, z); s.add(m); };
  box(10, .2, 10, 0, 7.8, 0, '#fff6ea', 2.2); box(.2, 6, 8, -14.8, 1, 0, '#dfeeff', 1.3); box(8, 5, .2, 0, 1, 14.8, '#ffffff', .9); box(8, 5, .2, 0, 1, -14.8, '#fff3e0', .7);
  s.add(new THREE.HemisphereLight('#ffffff', '#444444', .5));
  const pm = new THREE.PMREMGenerator(r); const t = pm.fromScene(s, .04).texture; pm.dispose(); return t;
}
function initGL() {
  renderer = new THREE.WebGLRenderer({canvas:$('#gl'), antialias:true, powerPreference:'high-performance'});
  renderer.setPixelRatio(Q.dpr);   // 画面の大きさで決める（main.js の Q）。重い端末では自動で下げる
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;   // PCFSoft より軽い
  renderer.shadowMap.autoUpdate = false;   // 影は物が動いたときだけ描きなおす（main.js の frame）
  scene = new THREE.Scene();
  scene.background = new THREE.Color('#d9d2c5');
  scene.environment = makeEnv(renderer);
  camera = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, .5, 300);
  scene.add(new THREE.HemisphereLight('#fff4e6', '#5a4a3a', .25));
  const sun = new THREE.DirectionalLight('#ffeed6', 1.9);
  sun.position.set(-10, 24, 18); sun.target.position.set(-2, 0, -1);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  const sc = sun.shadow.camera; sc.left = -26; sc.right = 26; sc.top = 22; sc.bottom = -14; sc.near = 1; sc.far = 80;
  sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
  scene.add(sun, sun.target);
  const win = new THREE.PointLight('#dfeeff', .35, 30, 2); win.position.set(0, 7, -1); scene.add(win);
  const before = new Set(scene.children);
  buildKitchen();
  // 調理台より下の戸棚・扉・取っ手は、影を落としても見えないので影の計算から外す（影の描画の数が減る）
  // 天井と横の壁の影は台所の明るさを作っているので、そのまま
  scene.traverse(o => { if (o.isMesh && o.geometry.type !== 'PlaneGeometry' && o.position.y < -.3) o.castShadow = false; });
  mergeKitchen(before);
}
/* 動かない台所の部品（壁・棚板・扉・コンロ等）は、見た目が同じ材質どうしを1つの形にまとめて描く回数をへらす（2026-12-08）。
   さわる・動かす物（皿・すす・炎・棚の札・当たり判定の箱）はまとめない */
function mergeKitchen(before) {
  const keep = new Set([plate, soot, ...slotLabels, ...hitboxes]), kg = new THREE.Group();
  for (const o of scene.children.slice()) if (!before.has(o) && o.isMesh && !keep.has(o) && !o.children.length) kg.add(o);
  scene.add(kg);
  const hex = c => c ? c.getHexString() : '';
  mergeDish(kg, o => { const m = o.material; return [m.type, hex(m.color), hex(m.emissive), m.roughness, m.metalness, m.map ? m.map.uuid : '', m.side, m.transparent, m.opacity, m.toneMapped, m.emissiveIntensity, m.flatShading, m.vertexColors, m.envMapIntensity, o.castShadow, o.receiveShadow].join('|'); });
}
