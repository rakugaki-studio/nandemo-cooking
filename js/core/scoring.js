/* ================= scoring ================= */
const prepWord = st => !st ? '' : st.mash ? 'つぶした' : ['', 'ざく切り', 'こま切れ', 'みじん切り'][st.cut] || '';
function matchDish(picks, m, prep = {}) {
  const pn = x => prepWord(prep[x]) + x;
  const set = new Set(picks);
  const odd = picks.filter(isOdd).length;
  const hits = DISHES.map(d => ({d, n:d.ing.filter(x => set.has(x)).length}));
  // 本物の料理の材料を下ごしらえしていたら名前に出す（いちばん目立つ1つ：つぶした＞みじん切り＞こま切れ＞ざく切り）
  const rank = st => !st ? 0 : st.mash ? 4 : st.cut || 0;
  const pre = d => { const x = d.ing.filter(y => set.has(y) && !SAUCE[y] && rank(prep[y])).sort((a, b) => rank(prep[b]) - rank(prep[a]))[0]; return x ? pn(x) + 'の' : ''; };
  let f;
  if ((f = hits.find(h => h.n === 3 && h.d.m === m))) return {kind:'exact', d:f.d, aff:f.d.top - 40, name:pre(f.d) + f.d.n};
  if (m !== 'baku' && (f = hits.find(h => h.n === 3))) return {kind:'swap', d:f.d, aff:35, name:pre(f.d) + METH[m].pre + f.d.n};
  if (m === 'baku' && (f = hits.find(h => h.n === 3))) return {kind:'blast', d:f.d, aff:10, name:'爆破された' + pre(f.d) + f.d.n};
  for (const wantOdd of [false, true]) {
    // ひみつのレシピは、そのありえない物を1つは入れているときだけ「おしい」にする
    f = hits.find(h => h.n === 2 && h.d.m === m && isOdd(picks.find(x => !h.d.ing.includes(x))) === wantOdd && (!h.d.secret || h.d.ing.some(x => isOdd(x) && set.has(x))));
    if (f) {
      const extra = picks.find(x => !f.d.ing.includes(x));
      const miss = f.d.ing.find(x => !set.has(x));
      return {kind:wantOdd ? 'near-odd' : 'near', d:f.d, aff:wantOdd ? 20 : 30, name:pn(extra) + '入り' + pre(f.d) + f.d.n, extra, miss};
    }
  }
  const [A, B, C] = shuffle(picks).map(pn);
  const w = pick(METH[m].w);
  const tpl = pick([`${A}と${B}と${C}の${w}`, `${A}風${B}の${w}〜${C}を添えて〜`, `${A}入り${B}の${C}包み${w}`]);
  return {kind:'none', aff:m === 'baku' ? 0 : Math.max(0, 15 - odd * 5), name:tpl};
}
const BIG_UP = 95, BIG_DOWN = 15;   // 審査員ごとの評価の値がこれ以上／未満なら大げさに反応する（評論家は点数そのもの）
const tapPts = p => { const d = Math.abs(p - 50); return d <= 8 ? 13 : d <= 20 ? 8 : 2; };
function finishWord(taps, m, mt) {
  if (m === 'baku' && !(mt && mt.d && mt.d.m === 'baku')) return '木っ端みじんの';   // 爆破の料理は、ふつうの火加減と同じ言葉（弱すぎ＝生焼け）
  const ds = taps.map(p => p - 50);
  if (ds.every(d => Math.abs(d) <= 8)) return '完璧な';
  const avg = ds.reduce((a, b) => a + b, 0) / ds.length;
  if (avg < -8) return '生焼けの';
  if (ds.filter(d => Math.abs(d) > 20).length >= 2) return '炭化した';
  if (avg > 8) return '黒焦げの';
  return '';
}
function evaluate(picks, m, taps, prep = {}, evs = []) {
  const mt = matchDish(picks, m, prep);
  const prepped = picks.filter(x => prep[x] && isOdd(x));
  const perfect = taps.every(p => tapPts(p) === 13);
  const skill = taps.reduce((a, p) => a + tapPts(p), 0) + (perfect ? 1 : 0);
  const total = mt.aff + skill;
  const odd = picks.filter(isOdd).length;
  const fw = finishWord(taps, m, mt);
  let name = fw + mt.name;
  // 事件の言葉：逃げられた事件を優先、なければ最初の事件。その物の名前の直前に入れる。26文字を超えるなら入れない
  let ev = evs.find(x => x.fled) || evs[0] || null;
  if (ev) {
    const word = ev.fled ? ev.wf : ev.w, at = name.indexOf(prepWord(prep[ev.n]) + ev.n);
    if (word && at >= 0 && name.length + word.length <= 26) name = name.slice(0, at) + word + name.slice(at);
    else if (ev.fled && name.startsWith(fw) && name.length + ev.n.length + 6 <= 26) name = fw + ev.n + 'に逃げられた' + name.slice(fw.length);   // 料理名に物の名前がないとき（ひみつのレシピなど）
    else ev = null;
  }
  const cats = picks.map(x => CAT_OF[x]);
  let kv = total;
  kv += cats.filter(c => c === 'sweet').length * 12;
  if (picks.includes('ごはん') || picks.includes('もち') || (mt.d && RICE_DISH.includes(mt.d.n) && mt.kind === 'exact')) kv += 12;
  if (m === 'ageru') kv += 12;
  kv -= cats.filter(c => c === 'veg').length * 10;
  if (picks.includes('わさび')) kv -= 25;
  if (picks.includes('サバ')) kv -= 15;
  const av = odd * 25 + (m === 'baku' ? 30 : 0) + (100 - total) * 0.3;
  const vals = {critic:total, kid:kv, alien:av};
  const oddIn = picks.filter(isOdd);
  const J = JUDGES.map(([k, label], ji) => {
    const mk = markOf(vals[k]);
    let line = pick(LINES[k][mk]);
    if (evs.length && Math.random() < .7) line = (evs.find(x => x.fled) || pick(evs)).L[ji];
    else if (k === 'critic' && prepped.length && Math.random() < .45) { const x = pick(prepped); line = `${prepWord(prep[x])}にしても、${x}は${x}だ`; }
    else if (k === 'kid' && prepped.length && Math.random() < .3) line = 'ちいさくしてもだめ';
    else if (oddIn.length && Math.random() < .6) line = ODD_LINES[pick(oddIn)][ji];
    else if (k === 'critic') {
      if (mt.kind === 'exact' && mk === 0 && Math.random() < .5) line = mt.d.secret ? `伝説の${mt.d.n}……実在したのか` : mt.d.m === 'baku' ? `これぞ${mt.d.n}。爆発もまた調理だ` : `これぞ${mt.d.n}。教科書に載せたい`;
      else if (fw === '生焼けの' && Math.random() < .6) line = '中がまだ冷たい。生きている';
      else if ((fw === '黒焦げの' || fw === '炭化した') && Math.random() < .6) line = '炭だ。上質な備長炭だ';
    } else if (k === 'kid') {
      if (mk >= 2 && picks.includes('わさび')) line = 'からい！！';
      else if (mk >= 2 && picks.includes('サバ')) line = 'さかなくさい';
      else if (mk >= 2 && cats.includes('veg') && Math.random() < .6) line = 'やさいはいってる。むり';
      else if (mk <= 1 && cats.includes('sweet') && Math.random() < .5) line = 'あまくてすき';
    } else if (k === 'alien' && mt.kind === 'exact' && Math.random() < .6) line = mt.d.secret ? `${mt.d.n}。故郷ノ 味。泣ケル` : `${mt.d.n}……？ 図鑑ニ 載ッテイル。ツマラナイ`;
    // 大げさな反応（試食の場面）。宇宙人はふつうのよくできた料理でいつも低いので、大げさになるのは喜ぶときだけ
    const big = vals[k] >= BIG_UP ? 1 : vals[k] < BIG_DOWN && k !== 'alien' ? -1 : 0;
    return {k, label, mk, line, big};
  });
  let title;
  if (m === 'baku' && !(mt.d && mt.d.m === 'baku')) title = '爆弾魔シェフ';
  else if (mt.kind === 'exact' && mt.d.secret && skill >= 35) title = '伝説を作った料理人';   // 最高点が低いレシピでも、うまく作れば
  else if (mt.kind === 'exact' && m === 'baku' && skill >= 35) title = '伝説の爆破シェフ';
  else if (odd === 3) title = '異次元の料理人';
  else if (J[2].mk === 0 && J[0].mk !== 0 && J[1].mk !== 0) title = '宇宙で大人気';
  else title = total >= 95 ? '伝説の料理人' : total >= 80 ? '街の名シェフ' : total >= 60 ? '家庭料理の達人' : total >= 40 ? '見習いコック' : total >= 20 ? '台所の迷子' : '台所の破壊神';
  const vpicks = picks.filter(x => !evs.some(e => e.n === x && e.fled));
  return {name, base:mt.name, fw, mt, aff:mt.aff, skill, total, odd, J, title, picks:picks.slice(), ev, evs, vpicks, m, taps:taps.slice(), prep:JSON.parse(JSON.stringify(prep))};
}
