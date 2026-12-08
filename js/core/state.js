/* ================= state ================= */
const S = {phase:'title', picks:[], cat:'meat', m:null, taps:[], p:0, dir:1, speed:0, frozen:0, fails:0, busy:false, cooking:false, res:null, prep:{}, prepSel:0};
const $ = s => document.querySelector(s);
const WIDE = matchMedia('(min-width:900px) and (min-aspect-ratio:6/5)');
