/* 調味料 SAUCE と、火を通した食材の切り身 */
const SAUCE = {'しょうゆ':['#4a200c', 'glaze', '#8a5424'], '味噌':['#a8692e', 'pool', '#b07a3a'], 'マヨネーズ':['#f6eccb', 'lattice', '#efe4c4'], 'ケチャップ':['#c41d12', 'drizzle', '#c0402a'], 'カレールー':['#7a3e10', 'pool', '#7a3e10'], 'わさび':['#8cbf54', 'dollop', '#9bc26a'], '牛乳':['#f4efe4', 'pool', '#f3ece0'], 'チョコ':['#3f1d10', 'drizzle', '#4a2414'], 'はちみつ':['#e09a1c', 'glaze', '#d99a2a'], '塩':['#ffffff', 'sprinkle', '#d6b277'], '砂糖':['#fffaf0', 'sprinkle', '#d9b277'], 'ソース':['#2a1208', 'drizzle', '#5a2a14'], 'ごま油':['#c98a2a', 'glaze', '#d9a24a'], 'みりん':['#e0b860', 'glaze', '#d9b277'], '生クリーム':['#fbf8f0', 'dollop', '#f6f0e2'], '小麦粉':['#f7f3ea', 'sprinkle', '#efe6d0']};
function piece(n, m) {
  const P = {
    '豚バラ肉': () => slices('#c98a62', 3, .6, 1.3, .1, 0, .4),
    '鶏もも肉': () => chunks('#d9a066', 3, .7, .5, 0, 'blob'),
    '牛肉': () => slices('#6e3a26', 3, .6, 1.3, .12, 0, .4),
    'ひき肉': () => chunks('#7a4a30', 16, .2, .6, 0, 'blob'),
    'ベーコン': () => slices('#b5503a', 3, .45, 1.5, .07, 0, .4),
    'マグロ': () => slices('#b8323a', 3, .55, 1.2, .25, 0, .45),
    'サーモン': () => slices('#ee8a5a', 3, .55, 1.2, .25, 0, .45),
    'イカ': () => rings('#f4ece0', 5, .3, .5, 0),
    'タコ': () => chunks('#c2402f', 5, .45, .5, 0, 'blob'),
    'サバ': () => { const st = M('#fff', .35, 0, {map:sabaTex()}); return grp(mesh(rbox(1.4, .4, .9, .15), st, [0, .2, 0], [0, .3, 0])); },
    'キャベツ': () => shred('#c3e29a', 40, .7, 0, .8, .06),
    '玉ねぎ': () => shred('#efe2b5', 18, .6, 0, .7, .08),
    'にんじん': () => rounds('#ee7a1e', '#d86a14', 6, .25, .12, .5, 0),
    'じゃがいも': () => chunks('#e2b862', 4, .55, .45, 0, 'blob'),
    'トマト': () => chunks('#d33a24', 4, .5, .45, 0, 'blob'),
    'なす': () => rounds('#e8d9b0', '#3a1f3d', 5, .3, .14, .5, 0),
    '長ねぎ': () => rings('#6aa84a', 10, .11, .5, 0),
    'ごはん': () => riceG(.9, .6, 0, 0, 0),
    '食パン': () => toast(0, 0, 0, .3),
    '中華麺': () => noodles('#e6c255', .9, .5, 0, 18, .05),
    'パスタ': () => noodles('#ecd590', .9, .5, 0, 18, .05),
    'もち': () => mesh(displace(sph(.7, 24, 16), .08, 2), M('#f6f4ec', .6), [0, .15, 0], null, [1.2, .35, 1]),
    'たまご': () => m === 'niru' ? grp(mesh(sph(.45), M('#fbfaf4', .3), [0, .2, 0], null, [1, .5, 1.3]), mesh(sph(.22), M('#f0a020', .3), [0, .4, 0], null, [1, .3, 1])) : friedEgg(0, .02, 0, .8),
    'チーズ': () => mesh(displace(sph(.8, 32, 16), .12, 2), M('#fff', .35, 0, {map:speck('#f5d56a', ['#e9b84a', '#fbe7a0'], 400, 3)}), [0, .1, 0], null, [1, .12, 1]),
    '豆腐': () => chunks('#f7f5ec', 4, .45, .4, 0, 'box', .45),
    '納豆': () => chunks('#8a4a1e', 18, .14, .45, 0, 'blob', .3),
    'バナナ': () => rounds('#f5e6a8', '#e8c43a', 6, .24, .12, .5, 0)
  };
  return P[n] ? grp(P[n]()) : null;
}
const WHOLE_OK = new Set(['エビ', 'ソーセージ', 'しいたけ', 'いちご', 'うずらの卵', 'アサリ', 'ホタテ', '明太子']);
function cookedPiece(n, m, prep = {}) {
  let g;
  if (prep[n]) g = prepVisual(n, prep[n]);
  else { const p = piece(n, m); if (p) return p; g = new THREE.Group(); if (WHOLE_OK.has(n)) { g.add(norm(MD[n](), 1.5)); return g; } g.add(sliceModel(n, 3, m === 'niru' ? 2 : 1, .14)); }
  g.scale.setScalar(.72); return g;
}
function topOf(o) { o.updateMatrixWorld(true); return new THREE.Box3().setFromObject(o).max.y; }
const STAPLE_BASE = {'ごはん':'rice', '中華麺':'noodle', 'パスタ':'noodle', 'うどん':'udon', 'そば':'noodle', '食パン':'toast', 'もち':'mochi'};
function dishPiecesOf(n, prep = {}) {
  const st = prep[n];
  if (st && st.mash) { const o = norm(MD[n](), 2); o.scale.set(1.3, .25, 1.3); const w = new THREE.Group(); w.add(o); w.scale.setScalar(.6); return [w]; }
  if (WHOLE_OK.has(n)) return [0, 1].map(() => { const w = new THREE.Group(); w.add(norm(MD[n](), .95)); return w; });
  const lv = st ? st.cut : 0;
  const [nx, nz] = lv >= 3 ? [4, 3] : lv === 1 ? [3, 1] : [3, 2];
  const sm = sliceModel(n, nx, nz, 0);
  return sm.children.slice().map(p => { sm.remove(p); const c = p.userData.ctr; p.position.set(-c[0], -c[1], -c[2]); const w = new THREE.Group(); w.add(p); w.scale.setScalar(lv >= 3 ? .66 : lv === 1 ? .5 : .56); return w; });
}
function glaze(o, col, k, rough = .28) { const c = LIN(col); o.traverse(m => { if (!m.isMesh || !m.material || m.material.isMeshBasicMaterial) return; (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => { if (x.color) x.color.lerp(c, k); x.roughness = Math.min(x.roughness, rough); }); }); }
