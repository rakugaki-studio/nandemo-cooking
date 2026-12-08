/* 効果音 sfx(名前) */
function sfx(name, o = {}) {
  if (!AC || !sndOn || AC.state === 'closed') return;
  const t = AC.currentTime + (o.at || 0) + .01;
  switch (name) {
    case 'tap': osc('sine', 880, 440, t, .07, .32); break;
    case 'put': osc('triangle', 260, 130, t, .09, .45); noiz(t, .03, .22, 'bandpass', 1800, 0, 2); break;   // 板に置く「コトッ」
    case 'back': osc('sine', 520, 300, t, .08, .2); noiz(t, .05, .08, 'bandpass', 2500, 1200, 1.5); break;
    case 'cut': noiz(t, .018, .45, 'highpass', 3000, 0, .8, SEG, .001); osc('sine', 170, 60, t, .12, .6, SEG, .002); noiz(t, .05, .22, 'bandpass', 900, 0, 3); break;   // 包丁「トン」
    case 'mash': noiz(t, .3, .55, 'lowpass', 1400, 180, 1.2, SEG, .005); osc('sine', 95, 40, t, .22, .5); for (let i = 0; i < 5; i++) noiz(t + .02 + i * .035, .03, .2, 'bandpass', 600 + Math.random() * 800, 0, 4); break;
    case 'whoosh': noiz(t, .4, .45, 'bandpass', 350, 2200, 1.4, SEG, .12); break;
    case 'clank': [523, 1307, 2093, 3140].forEach((f, i) => osc('sine', f, 0, t, .5 - i * .1, .15 / (i * .6 + 1), SEG, .001)); osc('sine', 120, 60, t, .1, .4); break;   // 鍋を五徳に置く
    case 'ignite': for (let i = 0; i < 3; i++) noiz(t + i * .07, .012, .3, 'highpass', 3500, 0, 1, SEG, .001); noiz(t + .2, .5, .3, 'lowpass', 300, 1400, .8, SEG, .03); osc('sine', 70, 50, t + .2, .35, .2, SEG, .02); break;   // カチカチ、ボッ
    case 'flip': noiz(t, .25, .28, 'bandpass', 600, 2400, 1.2, SEG, .05); osc('sine', 150, 70, t + .45, .1, .45); sizzle(t + .45, .8, .25); break;
    case 'pour': for (let i = 0; i < 6; i++) { const tt = t + i * .14 + Math.random() * .03; osc('sine', 260 + Math.random() * 80, 520 + Math.random() * 120, tt, .06, .24, SEG, .003); noiz(tt, .05, .1, 'bandpass', 700, 0, 6); } break;   // トクトク
    case 'drop': {   // 油に入れる。d＝入れたときの油の温度（50がちょうど）
      const d = o.d == null ? 50 : o.d;
      osc('sine', 420, 150, t, .12, .3);
      if (Math.abs(d - 50) <= 8) sizzle(t + .03, 1.6, .6);
      else if (d < 50) sizzle(t + .05, .7, .15);
      else { sizzle(t + .02, 1.2, .7); for (let i = 0; i < 30; i++) crackle(t + Math.random() * .9, .3 + Math.random() * .3); }
      break;
    }
    case 'lift': noiz(t, .2, .35, 'bandpass', 500, 2000, 1.4, SEG, .04); [.3, .48, .62].forEach(d => osc('sine', 1100 + Math.random() * 300, 1900, t + d, .04, .08, SEG, .002)); break;   // 引き上げて、油がぽたぽた
    case 'plunge': noiz(t, .015, .35, 'highpass', 2500, 0, .8, SEG, .001); osc('square', 140, 90, t, .05, .1); osc('sine', 300 + (o.p || 0) * 9, 0, t + .02, .06, .1); break;
    case 'mini': { const v = .25 + (o.p || 0) / 100 * .55; noiz(t, .5 + (o.p || 0) / 200, v, 'lowpass', 2500, 120, .7, SEG, .002); osc('sine', 90, 30, t, .4 + (o.p || 0) / 250, v); break; }
    case 'boom': noiz(t, 2.2, .9, 'lowpass', 4000, 80, .6, SEG, .002); osc('sine', 70, 22, t, 1.4, .9, SEG, .003); noiz(t + .05, 1.2, .3, 'highpass', 3000, 0, .5, SEG, .01); for (let i = 0; i < 40; i++) crackle(t + .1 + Math.random() * 1.6, .1 + Math.random() * .25); break;
    case 'perfect': bell(1047, t, .25); bell(1568, t + .07, .25, .8); bell(2093, t + .14, .12, .6); break;
    case 'good': bell(1047, t, .3, .5); break;
    case 'miss': osc('square', 150, 140, t, .25, .09); osc('triangle', 75, 70, t, .25, .3); break;   // 「ブッ」
    case 'serve': osc('sine', 2637, 0, t, .35, .1, SEG, .001); osc('sine', 3951, 0, t, .2, .06, SEG, .001); [72, 76, 79, 84].forEach((n, i) => mari(mtof(n), t + .15 + i * .06, .2)); break;   // お皿「カチャ」＋じゃーん
    case 'spoon': noiz(t, .18, .35, 'bandpass', 900, 2000, 1.5, SEG, .05); break;
    case 'bite': osc('sine', 2900, 0, t, .08, .15, SEG, .001); noiz(t, .08, .8, 'lowpass', 600, 250, 1, SEG, .005); break;   // 「あむ」
    case 'chew': noiz(t, .07, .6, 'bandpass', 320 + Math.random() * 160, 0, 2.5, SEG, .01); osc('sine', 125, 90, t, .06, .3); break;   // 「もぐ」
    case 'react': {   // 審査員の反応。mk 0＝◎ 1＝○ 2＝△ 3＝×、k＝だれか
      const up = o.k === 'kid' ? 1.26 : 1;
      if (o.k === 'alien') for (let i = 0; i < 3; i++) osc('square', 1200 + Math.random() * 1200, 0, t + i * .06, .04, .05, SEG, .002);   // 「ピピピ」
      const s = t + (o.k === 'alien' ? .2 : 0);
      if (o.mk === 0) { [72, 76, 79, 84].forEach((n, i) => mari(mtof(n) * up, s + i * .07, .28)); bell(2093 * up, s + .3, .14, .7); }
      else if (o.mk === 1) { mari(mtof(79) * up, s, .26); mari(mtof(84) * up, s + .12, .26); }
      else if (o.mk === 2) osc('triangle', 392 * up, 311 * up, s, .5, .28, SEG, .06);   // 「うーん」
      else { brass(233 * up, s, .16, .13); brass(175 * up, s + .22, .45, .13, SEG, 4); }   // 「ぶっぶー」
      break;
    }
    case 'bigup':   // 大げさに喜ぶ：ひゅーっと上がって、ラッパの和音とベル
      noiz(t, .55, .3, 'bandpass', 300, 3200, 1.3, SEG, .25); osc('sine', 300, 1500, t, .5, .12, SEG, .05);
      [60, 64, 67, 72].forEach((n, i) => brass(mtof(n), t + .45 + i * .07, 1 - i * .07, .07));
      [2093, 2637, 3136].forEach((f, i) => bell(f, t + .7 + i * .09, .16, .9)); break;
    case 'bigdown':   // 大げさにまいる：ひゅるるる〜と落ちて、どすん
      osc('sine', 1300, 160, t, .85, .16, SEG, .02); osc('triangle', 1310, 165, t, .85, .06, SEG, .02);
      osc('sine', 85, 32, t + .85, .45, .8, SEG, .002); noiz(t + .85, .45, .55, 'lowpass', 1000, 90, .8, SEG, .003); break;
    case 'drum': for (let i = 0; i < 22; i++) { noiz(t + i * .032, .05, .06 + i / 22 * .16, 'bandpass', 1800, 0, .9, SEG, .002); } osc('sine', 110, 45, t + .72, .35, .6, SEG, .002); noiz(t + .72, 1.1, .28, 'highpass', 5000, 0, .5, SEG, .002); break;   // ドラムロール→ジャン
    case 'ev':   // ありえない物の事件の音
      switch (o.s) {
        case 'ring': for (let i = 0; i < 14; i++) { osc('square', i % 2 ? 1760 : 2093, 0, t + i * .07, .05, .05, SEG, .002); } bell(2093, t, .12, .9); break;
        case 'buzz': for (let i = 0; i < 2; i++) { osc('sawtooth', 120, 0, t + i * .45, .32, .1, SEG, .01); osc('sine', 60, 0, t + i * .45, .32, .3, SEG, .01); } break;
        case 'boom2': for (const d of [0, .3]) { noiz(t + d, .7, .6, 'lowpass', 2500, 100, .7, SEG, .002); osc('sine', 80, 28, t + d, .6, .6); } break;
        case 'pop': osc('sine', 300, 900, t, .1, .35); osc('sine', 600, 1400, t + .12, .08, .2); break;
        case 'hiss': noiz(t, .9, .3, 'highpass', 4000, 0, .7, SEG, .05); for (let i = 0; i < 12; i++) crackle(t + Math.random() * .9, .15); break;
        case 'chime': [1568, 2093, 2637].forEach((f, i) => bell(f, t + i * .1, .18, .9)); break;
        case 'warp': osc('sine', 200, 1600, t, .6, .22, SEG, .03); osc('sine', 300, 2400, t + .05, .55, .1, SEG, .03); break;
        case 'sizzle': sizzle(t, 1, .4); break;
        case 'crack': for (let i = 0; i < 3; i++) noiz(t + i * .07, .03, .5, 'highpass', 2500 + i * 800, 0, .8, SEG, .001); osc('sine', 220, 90, t, .08, .3); break;
        case 'coin': for (let i = 0; i < 3; i++) { bell(1976, t + i * .16, .16, .25); bell(2637, t + i * .16 + .07, .16, .45); } break;
        case 'ghost': osc('triangle', 620, 300, t, 1, .22, SEG, .25); osc('sine', 930, 450, t + .05, .9, .08, SEG, .25); break;
        case 'beep': for (let i = 0; i < 3; i++) osc('square', 1200, 0, t + i * .15, .08, .07, SEG, .003); break;
        case 'shutter': noiz(t, .02, .5, 'bandpass', 3000, 0, 1, SEG, .001); noiz(t + .07, .03, .4, 'bandpass', 2200, 0, 1, SEG, .001); break;
        case 'splash': noiz(t, .35, .45, 'lowpass', 1500, 300, .8, SEG, .005); for (let i = 0; i < 6; i++) bubble(t + .1 + Math.random() * .5, .8); break;
        case 'freeze': [2637, 3136, 3520, 4186].forEach((f, i) => bell(f, t + i * .06, .12, .6)); noiz(t, .6, .1, 'highpass', 6000, 0, .7, SEG, .05); break;
        case 'roar': noiz(t, 1.2, .55, 'lowpass', 600, 200, .8, SEG, .08); osc('sine', 60, 45, t, .9, .35, SEG, .05); break;
      }
      break;
    case 'fanfare': {   // 点数しだい。s＝点数
      const sc = o.s || 0;
      if (sc >= 80) { [[67, 0], [72, .13], [76, .26]].forEach(([n, d]) => brass(mtof(n), t + d, .1, .09)); [72, 76, 79].forEach(n => brass(mtof(n), t + .39, .8, .07)); bell(2093, t + .45, .12, 1); }
      else if (sc >= 40) { [72, 76, 79, 84].forEach((n, i) => mari(mtof(n), t + i * .09, .24)); [60, 64, 67].forEach(n => brass(mtof(n), t + .36, .35, .06)); }
      else [[55, 0, .28, 0], [54, .38, .28, 0], [53, .76, .28, 0], [52, 1.14, .9, 5]].forEach(([n, d, l, v]) => brass(mtof(n), t + d, l, .12, SEG, v));   // しょんぼりトロンボーン
      break;
    }
  }
}
