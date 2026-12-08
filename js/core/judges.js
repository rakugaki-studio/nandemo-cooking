/* ================= judges (2D faces) ================= */
const G = inner => `<g fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
function faceInner(k, e) {
  if (k === 'critic') {
    const skin = e === 'bad' ? '#c9d6b0' : '#f2c9a0';
    let eyes = '<circle cx="26" cy="29.5" r="1.4" fill="#1d1a16"/><circle cx="38" cy="29.5" r="1.4" fill="#1d1a16"/>';
    if (e === 'great') eyes = '<path d="M23.5 30.5q2.5-3 5 0M35.5 30.5q2.5-3 5 0"/>';
    if (e === 'bad') eyes = '<path d="M24.5 28l3 3M27.5 28l-3 3M36.5 28l3 3M39.5 28l-3 3"/>';
    const brow = e === 'great' ? 'M21 19.5l8-3M43 19.5l-8-3' : (e === 'meh' || e === 'bad') ? 'M21 21l8 2M43 21l-8 2' : 'M21 22l8-2M43 22l-8-2';
    const mo = {open:'<ellipse cx="32" cy="44.5" rx="3.6" ry="3" fill="#5a1a14"/>', chew:'<path d="M29 44.5h6"/>', great:'<path d="M26.5 43q5.5 7 11 0z" fill="#5a1a14"/>', good:'<path d="M28 44q4 3 8 0"/>', meh:'<path d="M28 44.5q2-1.5 4 0t4 0"/>', bad:'<path d="M27 45.5l2-2l2 2l2-2l2 2l2-2"/>'}[e] || '';
    const mt = e === 'chew' ? ' transform="translate(0 1)"' : e === 'great' ? ' transform="translate(0 -1.5)"' : '';
    const blush = e === 'great' ? '<ellipse cx="20.5" cy="36" rx="3" ry="1.6" fill="#f08a8a" stroke="none"/><ellipse cx="43.5" cy="36" rx="3" ry="1.6" fill="#f08a8a" stroke="none"/>' : '';
    return `<path d="M12 64q2-14 20-14q18 0 20 14z" fill="#2b2b2b"/><path d="M25 51l7 3l7-3v7l-7-3l-7 3z" fill="#d6332a"/><ellipse cx="32" cy="31" rx="14" ry="16" fill="${skin}"/><path d="M18 27q-2-8 4-11M46 27q2-8-4-11" stroke="#a8a8a8" stroke-width="5"/>${blush}<circle cx="26" cy="29" r="4.5" fill="#fff"/><circle cx="38" cy="29" r="4.5" fill="#fff"/><path d="M30.5 29h3"/><path d="${brow}"/>${eyes}${mo}<path${mt} d="M21 40q5-5 11-1q6-4 11 1q-5 3-11 0q-6 3-11 0z" fill="#8a8a8a"/>`;
  }
  if (k === 'kid') {
    const skin = e === 'bad' ? '#cfdcb4' : '#f5cfa8';
    let eyes = '<circle cx="26" cy="36" r="1.8" fill="#1d1a16"/><circle cx="38" cy="36" r="1.8" fill="#1d1a16"/>';
    if (e === 'great') eyes = '<path d="M23.5 37q2.5-3.5 5 0M35.5 37q2.5-3.5 5 0"/>';
    if (e === 'bad') eyes = '<path d="M23.5 35l5 1.5l-5 1.5M40.5 35l-5 1.5l5 1.5"/>';
    if (e === 'meh') eyes = '<path d="M23.5 36h5M35.5 36h5"/>';
    const mo = {open:'<ellipse cx="32" cy="43.5" rx="3.5" ry="3.2" fill="#5a1a14"/>', chew:'<path d="M28 43q4 2 8 0"/>', great:'<path d="M25.5 41.5q6.5 9 13 0z" fill="#5a1a14"/>', good:'<path d="M27 42.5q5 3.5 10 0"/>', meh:'<path d="M28 44q4-1.5 8 0"/>', bad:'<path d="M27 45q5-4 10 0"/><path d="M30 45q2 4 4 0" fill="#e86a7a"/>'}[e] || '<path d="M27 43h10"/>';
    const blush = e === 'great' ? '<ellipse cx="21.5" cy="41" rx="3" ry="1.6" fill="#f08a8a" stroke="none"/><ellipse cx="42.5" cy="41" rx="3" ry="1.6" fill="#f08a8a" stroke="none"/>' : '';
    return `<path d="M14 64q2-12 18-12q16 0 18 12z" fill="#f4c430"/><circle cx="32" cy="34" r="15" fill="${skin}"/><path d="M17 31q0-15 15-15q15 0 15 15z" fill="#2f8a4a"/><path d="M45 29h12q2 0 1 3l-13 1z" fill="#2f8a4a"/>${eyes}${mo}<g fill="#d98a5a" stroke="none"><circle cx="22" cy="40" r="1"/><circle cx="24" cy="42" r="1"/><circle cx="42" cy="40" r="1"/><circle cx="40" cy="42" r="1"/></g>${blush}`;
  }
  const skin = e === 'bad' ? '#8f9a86' : '#a9c98d';
  const tip = e === 'great' ? '#ffd23f' : '#e2361f';
  let eyes = '<ellipse cx="25" cy="32" rx="6.5" ry="3.6" transform="rotate(25 25 32)" fill="#1d1a16"/><ellipse cx="39" cy="32" rx="6.5" ry="3.6" transform="rotate(-25 39 32)" fill="#1d1a16"/>';
  if (e === 'great') eyes += '<circle cx="23" cy="30.5" r="1.6" fill="#fff" stroke="none"/><circle cx="37" cy="30.5" r="1.6" fill="#fff" stroke="none"/><circle cx="26" cy="33" r=".9" fill="#fff" stroke="none"/><circle cx="40" cy="33" r=".9" fill="#fff" stroke="none"/>';
  if (e === 'bad') eyes = '<path d="M20 31l9 3M44 31l-9 3"/>';
  if (e === 'meh') eyes = '<ellipse cx="25" cy="32" rx="5" ry="1.4" transform="rotate(15 25 32)" fill="#1d1a16"/><ellipse cx="39" cy="32" rx="5" ry="1.4" transform="rotate(-15 39 32)" fill="#1d1a16"/>';
  const mo = {open:'<ellipse cx="32" cy="45" rx="3" ry="3.4" fill="#1d1a16"/>', chew:'<path d="M30 45h4"/>', great:'<ellipse cx="32" cy="45" rx="4" ry="4.4" fill="#1d1a16"/>', good:'<path d="M29 44.5q3 2.5 6 0"/>', meh:'<path d="M29.5 45h5"/>', bad:'<path d="M28 46l2-2l2 2l2-2l2 2"/>'}[e] || '<circle cx="32" cy="45" r="1.6" fill="#1d1a16"/>';
  const ant = e === 'great' ? 'M26 14q-8-4-5-10M38 14q8-4 5-10' : e === 'bad' ? 'M26 14q-6 0-9 4M38 14q6 0 9 4' : 'M26 14l-6-9M38 14l6-9';
  const tips = e === 'great' ? [[21, 4], [43, 4]] : e === 'bad' ? [[17, 18], [47, 18]] : [[20, 5], [44, 5]];
  return `<path d="M20 64q2-10 12-10q10 0 12 10z" fill="#c7c9cc"/><path d="${ant}"/>${tips.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${tip}"/>`).join('')}<path d="M32 12q18 0 18 20q0 16-18 22q-18-6-18-22q0-20 18-20z" fill="${skin}"/>${eyes}${mo}`;
}
const faceSvg = (k, e = 'idle') => `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">${G(faceInner(k, e))}</svg>`;const JUDGES = [['critic','本格派グルメ評論家','本格派<br>グルメ評論家'],['kid','正直すぎる子ども','正直すぎる<br>子ども'],['alien','地球の料理を知らない宇宙人','地球の料理を<br>知らない宇宙人']];
