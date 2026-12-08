/* 湯気・けむり・粒のパーティクル */
let puffTex, dotTex;
const parts = [];
function spawn(kind, pos, vel, size, life, col0) {
  if (!HAS3D || parts.length > 260) return;
  const add = kind === 'fire' || kind === 'spark';
  const col = col0 || (kind === 'fire' ? '#ff7a1a' : kind === 'spark' ? '#ffd35a' : kind === 'steam' ? '#ffffff' : FALLCOL[kind] || '#77726b');
  const s = new THREE.Sprite(new THREE.SpriteMaterial({map:FALLCOL[kind] && dotTex ? dotTex : puffTex, color:FALLCOL[kind] ? LIN(col) : col, transparent:true, depthWrite:false, blending:add ? THREE.AdditiveBlending : THREE.NormalBlending, opacity:0}));
  s.position.copy(pos); s.scale.set(size, size * (kind === 'fire' ? 1.5 : 1), 1); scene.add(s);
  parts.push({s, vel, life, max:life, size, kind});
}
function updateParts(dt) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.life -= dt;
    if (p.life <= 0) { scene.remove(p.s); p.s.material.dispose(); parts.splice(i, 1); continue; }
    const k = 1 - p.life / p.max;
    p.s.position.addScaledVector(p.vel, dt);
    if (p.kind === 'fire' || p.kind === 'spark') p.vel.multiplyScalar(1 - dt * 1.5);
    const sz = p.size * (1 + k * (p.kind === 'smoke' ? 2.2 : p.kind === 'steam' ? 1.5 : FALLCOL[p.kind] ? 0 : -.5)); p.s.scale.set(sz, sz * (p.kind === 'fire' ? 1.5 : 1), 1);
    const peak = p.kind === 'smoke' ? .55 : p.kind === 'steam' ? .32 : .7;
    p.s.material.opacity = (FALLCOL[p.kind] ? .95 : peak) * Math.min(1, k * 6) * (FALLCOL[p.kind] ? 1 - k * k * k : 1 - k);
    if (p.kind === 'fire') p.s.material.color.setHSL(.08 - k * .07, 1, .55 - k * .25);
  }
}
const rv = (a) => (Math.random() - .5) * a;
