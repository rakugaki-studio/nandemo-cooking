/* 料理図鑑の記録：作った料理と、いちばんよくできたときの写真
   book.dish[料理名]＝本物の料理・ひみつのレシピ（表 DISHES にある料理を、材料3つと調理法をそろえて作ったとき）
   book.orig[調理法:材料]＝それ以外のオリジナル料理（同じ材料と調理法なら1つにまとめる。最近作った ORIG_MAX 品まで）
   写真は1枚ずつ localStorage の PKEY＋記録の鍵 に入れる（JPEG の dataURL） */
const BKEY = 'nandemo-cooking-book', PKEY = 'nandemo-cooking-photo:', ORIG_MAX = 60;
let book = {dish:{}, orig:{}, hint:{}};   // hint[料理名]＝まだ作っていない料理で見たヒントの段（1＝材料ひとつ、2＝料理の名前も）
try { const b = JSON.parse(localStorage.getItem(BKEY) || 'null'); if (b && typeof b === 'object') book = {dish:b.dish || {}, orig:b.orig || {}, hint:b.hint || {}}; } catch (e) {}
// 前の版の「見つけた料理」の記録を図鑑にうつす（点数と日付はわからない）
try {
  const old = JSON.parse(localStorage.getItem('nandemo-cooking-found') || '[]');
  if (Array.isArray(old)) for (const n of old) if (DISHES.some(d => d.n === n) && !book.dish[n]) book.dish[n] = {cnt:1, best:null, name:n, first:null};
} catch (e) {}
const saveBook = () => { try { localStorage.setItem(BKEY, JSON.stringify(book)); } catch (e) {} };
const todayText = () => { const d = new Date(); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`; };
const origId = (m, picks) => m + ':' + picks.slice().sort().join('・');
const bookKey = r => r.mt.kind === 'exact' ? 'd:' + r.mt.d.n : 'o:' + origId(r.m, r.picks);
const bookEntry = key => key.startsWith('d:') ? book.dish[key.slice(2)] : book.orig[key.slice(2)];
const savePhoto = (key, url) => { try { localStorage.setItem(PKEY + key, url); } catch (e) {} };
const loadPhoto = key => { try { return localStorage.getItem(PKEY + key); } catch (e) { return null; } };

// できた料理を記録する。isNew＝はじめて作った、best＝その料理の最高点を更新した（はじめても含む）
function recordDish(r) {
  const key = bookKey(r), exact = key.startsWith('d:'), id = key.slice(2), tbl = exact ? book.dish : book.orig;
  let e = tbl[id]; const isNew = !e;
  if (!e) e = tbl[id] = {cnt:0, best:null, name:'', first:todayText()};
  if (!exact) { e.m = r.m; e.picks = r.picks.slice(); }
  e.cnt++; e.last = Date.now();
  if (!e.first) e.first = todayText();
  const best = e.best == null || r.total > e.best;
  if (best) { e.best = r.total; e.name = r.name; e.title = r.title; }
  if (!exact) trimOrig();
  saveBook();
  return {key, isNew, best};
}
function trimOrig() {
  const ks = Object.keys(book.orig); if (ks.length <= ORIG_MAX) return;
  ks.sort((a, b) => (book.orig[a].last || 0) - (book.orig[b].last || 0));
  for (const k of ks.slice(0, ks.length - ORIG_MAX)) { delete book.orig[k]; try { localStorage.removeItem(PKEY + 'o:' + k); } catch (e) {} }
}
const bookCount = () => ({real:REAL_DISHES.filter(d => book.dish[d.n]).length, secret:SECRET_DISHES.filter(d => book.dish[d.n]).length, orig:Object.keys(book.orig).length});
const foundText = () => {
  const c = bookCount(); if (!c.real && !c.secret && !c.orig) return '';
  return `料理図鑑　料理 ${c.real}/${REAL_DISHES.length}` + (c.secret ? `・ひみつ ${c.secret}/${SECRET_DISHES.length}` : '') + (c.orig ? `・オリジナル ${c.orig}` : '');
};
