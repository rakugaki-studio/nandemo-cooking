/* ================= result ================= */
function treat(o, kind) {
  o.traverse(m => {
    if (!m.isMesh || !m.material) return;
    if (!m.userData.orig) m.userData.orig = m.material;
    const src = m.material, arr = Array.isArray(src) ? src : [src];
    const out = arr.map(x => {
      if (!x.isMeshStandardMaterial) return x;
      if (kind === 'fry') return crumbMat().clone();
      const c = x.clone();
      if (kind === 'sear') { c.color.lerp(LIN('#7a4a24'), .22); c.roughness = Math.min(c.roughness, .45); }
      if (kind === 'stew') { c.color.lerp(LIN('#b0804a'), .15); c.roughness = .3; }
      if (kind === 'burnt') { c.color.multiplyScalar(.2); c.roughness = 1; c.emissiveIntensity = (c.emissiveIntensity || 0) * .2; }
      if (kind === 'char') { c.color.setRGB(.035, .03, .028); c.map = null; c.roughness = 1; c.emissiveIntensity = 0; }
      if (kind === 'raw') { c.color.lerp(LIN('#f0d8cf'), .45); }
      return c;
    });
    m.material = Array.isArray(src) ? out : out[0];
  });
}
function untreat(o) { o.traverse(m => { if (m.isMesh && m.userData.orig) { m.material = m.userData.orig; delete m.userData.orig; } }); }
