/* 料理図鑑の画面：料理・ひみつのレシピ・オリジナルの3つのタブ。マスを押すとくわしく見られる */
const BOOK_TABS = [['real', '料理'], ['secret', 'ひみつのレシピ'], ['orig', 'オリジナル']];
const METH_ORDER = ['yaku', 'niru', 'ageru', 'baku'];
const METH_MARK = {yaku:'焼', niru:'煮', ageru:'揚', baku:'爆'};
let bookTab = 'real', bookFrom = 'title';
const escH = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'})[c]);

// 表の料理を調理法ごとに並べて、通し番号をつける
function bookDishes(secret) {
  const list = (secret ? SECRET_DISHES : REAL_DISHES).slice();
  list.sort((a, b) => METH_ORDER.indexOf(a.m) - METH_ORDER.indexOf(b.m) || DISHES.indexOf(a) - DISHES.indexOf(b));
  return list.map((d, i) => ({d, no:i + 1}));
}
function photoBox(key, m, made) {
  const p = made && loadPhoto(key);
  return p ? `<span class="ph"><img src="${p}" alt=""></span>` : `<span class="ph${made ? ' mk' : ''}">${made ? METH_MARK[m] : '？'}</span>`;
}
function renderBook() {
  const c = bookCount();
  $('#bookCnt').textContent = `${c.real + c.secret} / ${DISHES.length}品`;
  $('#btabs').innerHTML = BOOK_TABS.map(([k, l]) => {
    const n = k === 'real' ? `${c.real}/${REAL_DISHES.length}` : k === 'secret' ? `${c.secret}/${SECRET_DISHES.length}` : `${c.orig}`;
    return `<button class="tab${k === 'secret' ? ' odd' : ''}" role="tab" aria-selected="${k === bookTab}" data-t="${k}">${l}<small>${n}</small></button>`;
  }).join('');
  let h = '';
  if (bookTab === 'orig') {
    const ks = Object.keys(book.orig).sort((a, b) => (book.orig[b].last || 0) - (book.orig[a].last || 0));
    if (!ks.length) h = '<p class="bempty">表にない組み合わせで作った料理が、ここに記録されます。</p>';
    else h = `<div class="bgrid">${ks.map(k => { const e = book.orig[k]; return `<button class="bk" data-k="o:${escH(k)}">${photoBox('o:' + k, e.m, true)}<span class="bt">${escH(e.name)}</span><span class="bs">最高 ${e.best}点</span></button>`; }).join('')}</div><p class="bempty">最近作った${ORIG_MAX}品まで記録します。</p>`;
  } else {
    const all = bookDishes(bookTab === 'secret');
    for (const m of METH_ORDER) {
      const g = all.filter(x => x.d.m === m); if (!g.length) continue;
      h += `<h3 class="bh"><span>${METH[m].n}</span><span>${g.filter(x => book.dish[x.d.n]).length} / ${g.length}</span></h3><div class="bgrid">`;
      h += g.map(({d, no}) => {
        const e = book.dish[d.n], key = 'd:' + d.n;
        const hl = book.hint[d.n] || 0;
        return e ? `<button class="bk" data-k="${escH(key)}">${photoBox(key, d.m, true)}<span class="bn">No.${no}</span><span class="bt">${escH(d.n)}</span><span class="bs">${e.best == null ? '記録なし' : `最高 ${e.best}点`}</span></button>`
                 : `<button class="bk no${d.secret ? ' sec' : ''}" data-k="${escH(key)}">${photoBox(key, d.m, false)}<span class="bn">No.${no}</span><span class="bt">${hl >= 2 ? escH(d.n) : '？？？'}</span>${hl ? `<span class="bhint">ヒント ${hl}/2</span>` : ''}</button>`;
      }).join('') + '</div>';
    }
  }
  $('#bookList').innerHTML = h;
  fillPhotos();
}
// 写真のないマスは、本物の料理を組み立てて撮る（1フレームに1枚。撮った写真は保存するので次からは撮らない）
let fillRun = 0;
function fillOnePhoto() {   // 1枚撮る。撮るマスがもうなければ false
  const b = [...document.querySelectorAll('#bookList .bk:not(.no)')].find(x => !x.querySelector('img') && !x.dataset.tried);
  if (!b) return false;
  b.dataset.tried = '1';
  const key = b.dataset.k, p = photoOfRecord(key);
  if (p) { savePhoto(key, p); b.querySelector('.ph').outerHTML = `<span class="ph"><img src="${p}" alt=""></span>`; }
  return true;
}
function fillPhotos() {
  if (!HAS3D) return;
  const run = ++fillRun;
  const step = () => {
    if (run !== fillRun || S.phase !== 'book') return;
    if (!$('#bookDet').hidden || fillOnePhoto()) requestAnimationFrame(step);   // くわしい札を開いているあいだは待つ。撮るマスがなくなったら終わり
  };
  requestAnimationFrame(step);
}
function openBook(from, tab, key) {
  bookFrom = from; if (tab) bookTab = tab;
  renderBook(); go('book'); $('#bookList').scrollTop = 0;
  if (key) showBookEntry(key);
}
function showBookEntry(key) {
  const exact = key.startsWith('d:'), id = key.slice(2), e = bookEntry(key);
  if (e && HAS3D && !loadPhoto(key)) {   // まだ写真がなければ、ここで撮る
    const p = photoOfRecord(key), cell = [...document.querySelectorAll('#bookList .bk')].find(x => x.dataset.k === key);
    if (p) { savePhoto(key, p); if (cell) cell.querySelector('.ph').outerHTML = `<span class="ph"><img src="${p}" alt=""></span>`; }
    if (cell) cell.dataset.tried = '1';
  }
  const d = exact ? DISHES.find(x => x.n === id) : null;
  const m = d ? d.m : e.m, ing = d ? d.ing : e.picks;
  let body;
  if (!e) {   // まだ作っていない料理：ヒントは2段（材料ひとつ → 料理の名前）。見たヒントは覚えておく
    const hl = book.hint[d.n] || 0, hi = hintIng(d);
    const mat = hl ? [escH(hi), '？', '？'].join('・') : '？・？・？';
    body = `${photoBox(key, m, false)}<h2 class="disp">${hl >= 2 ? escH(d.n) : '？？？'}</h2><p class="bnote">まだ作っていない${d.secret ? 'ひみつのレシピ' : '料理'}です。</p>
    <dl class="bdl"><dt>調理法</dt><dd>${METH[m].n}</dd><dt>材料</dt><dd>${mat}${d.secret && !hl ? '（ありえない物を使う）' : ''}</dd></dl>
    ${hl < 2 ? `<button class="btn sub bhintb" id="bookHint" data-k="${escH(key)}">${hl ? 'ヒント2：料理の名前' : 'ヒント1：材料をひとつ'}</button>` : ''}`;
  }
  else body = `${photoBox(key, m, true)}<h2 class="disp">${escH(exact ? d.n : e.name)}</h2>
    ${e.best == null ? '' : `<p class="bbest"><b class="disp">${e.best}</b>点${e.title ? `<span>${escH(e.title)}</span>` : ''}</p>`}
    <dl class="bdl">${exact && e.name && e.name !== d.n ? `<dt>いちばんの出来</dt><dd>${escH(e.name)}</dd>` : ''}
      <dt>調理法</dt><dd>${METH[m].n}</dd><dt>材料</dt><dd>${ing.map(escH).join('・')}</dd>
      ${exact && d.top < 100 ? `<dt>この料理の上限</dt><dd>${d.top}点</dd>` : ''}
      <dt>作った回数</dt><dd>${e.cnt}回</dd>${e.first ? `<dt>はじめて作った日</dt><dd>${e.first}</dd>` : ''}</dl>`;
  $('#bookDet').innerHTML = `<div class="card" role="dialog" aria-modal="true">${body}<button class="btn sub" id="bookClose">とじる</button></div>`;
  $('#bookDet').hidden = false; $('#bookClose').focus();
}
const closeBookEntry = () => { $('#bookDet').hidden = true; };
// ヒントで見せる材料：ひみつのレシピはありえない物、ふつうの料理は調味料でない最初の材料
function hintIng(d) { return d.ing.find(n => d.secret ? isOdd(n) : !SAUCE[n]) || d.ing[0]; }
function bookHint(key) {
  const n = key.slice(2); book.hint[n] = Math.min(2, (book.hint[n] || 0) + 1); saveBook(); sfx('tap');
  const y = $('#bookList').scrollTop; renderBook(); $('#bookList').scrollTop = y; showBookEntry(key);
  const b = $('#bookHint'); (b || $('#bookClose')).focus();
}
$('#btabs').onclick = e => { const b = e.target.closest('.tab'); if (!b) return; bookTab = b.dataset.t; renderBook(); $('#bookList').scrollTop = 0; };
$('#bookList').onclick = e => { const b = e.target.closest('.bk'); if (b) showBookEntry(b.dataset.k); };
$('#bookDet').onclick = e => { if (e.target.id === 'bookHint') bookHint(e.target.dataset.k); else if (e.target === e.currentTarget || e.target.id === 'bookClose') closeBookEntry(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#bookDet').hidden) closeBookEntry(); });
$('#toBook').onclick = () => openBook('title');
$('#bookNew').onclick = () => { const r = S.res; if (r && r.rec) openBook('result', r.rec.key.startsWith('d:') ? (r.mt.d.secret ? 'secret' : 'real') : 'orig', r.rec.key); };
$('#bookBack').onclick = () => { closeBookEntry(); if (bookFrom === 'result' && S.res) go('result'); else { updFound(); go('title'); } };
