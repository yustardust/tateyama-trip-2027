(()=>{
/* ================= 印度找碴：畫圖工具（全部用程式畫，不用圖片） ================= */
const SPW = 360, SPH = 232, TAU = Math.PI * 2;
let G = null, O = null;
const hid = n => !!(O.h && O.h[n]);
const col = (n, d) => (O.k && O.k[n]) || d;
function E(x, y, rx, ry, c, r = 0) { G.fillStyle = c; G.beginPath(); G.ellipse(x, y, Math.abs(rx), Math.abs(ry), r, 0, TAU); G.fill(); }
function C(x, y, r, c) { E(x, y, r, r, c); }
function R(x, y, w, h, c, rad) { G.fillStyle = c; G.beginPath(); if (rad) G.roundRect(x, y, w, h, rad); else G.rect(x, y, w, h); G.fill(); }
function P(p, c) { G.fillStyle = c; G.beginPath(); G.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) G.lineTo(p[i], p[i + 1]); G.closePath(); G.fill(); }
function L(p, c, w = 1) { G.strokeStyle = c; G.lineWidth = w; G.lineCap = 'round'; G.lineJoin = 'round'; G.beginPath(); G.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) G.lineTo(p[i], p[i + 1]); G.stroke(); }
function F(fn, c) { G.fillStyle = c; G.beginPath(); fn(G); G.fill(); }
function S(fn, c, w) { G.strokeStyle = c; G.lineWidth = w; G.lineCap = 'round'; G.lineJoin = 'round'; G.beginPath(); fn(G); G.stroke(); }
// 圓頂拱門（左下角 x,y）
function arch(x, y, w, h, c) { F(g => { g.moveTo(x, y); g.lineTo(x, y - h + w / 2); g.arc(x + w / 2, y - h + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w, y); g.closePath(); }, c); }
// 蒙兀兒尖拱
function parch(x, y, w, h, c) { F(g => { g.moveTo(x, y); g.lineTo(x, y - h * .62); g.quadraticCurveTo(x, y - h * .93, x + w / 2, y - h); g.quadraticCurveTo(x + w, y - h * .93, x + w, y - h * .62); g.lineTo(x + w, y); g.closePath(); }, c); }
// 洋蔥頂
function dome(cx, by, w, h, c) { F(g => { g.moveTo(cx - w / 2, by); g.bezierCurveTo(cx - w * .66, by - h * .55, cx - w * .2, by - h * .8, cx, by - h); g.bezierCurveTo(cx + w * .2, by - h * .8, cx + w * .66, by - h * .55, cx + w / 2, by); g.closePath(); }, c); }
// 小涼亭（chhatri）
function chhatri(cx, by, w, c, dc) { R(cx - w / 2, by - 2, w, 2, c); R(cx - w / 2 + 1, by - w * .7, 2, w * .7, c); R(cx + w / 2 - 3, by - w * .7, 2, w * .7, c); R(cx - w / 2 - 2, by - w * .7 - 2.5, w + 4, 2.5, c); dome(cx, by - w * .7 - 2.5, w * .9, w * .62, dc || c); R(cx - .5, by - w * 1.38, 1, 3, '#C9A85A'); }
function star4(x, y, r, c) { P([x, y - r, x + r * .3, y - r * .3, x + r, y, x + r * .3, y + r * .3, x, y + r, x - r * .3, y + r * .3, x - r, y, x - r * .3, y - r * .3], c); }
function marigold(x, y, r, c) { C(x, y, r, c || '#F7A21B'); C(x - r * .3, y - r * .3, r * .45, 'rgba(255,255,255,.28)'); }

const SP = {};
/* ---------- 天空 ---------- */
SP.sun = o => { const c = col('sun', '#FFD45E'); C(0, 0, 15, c); if (!hid('rays')) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; L([Math.cos(a) * 20, Math.sin(a) * 20, Math.cos(a) * 26, Math.sin(a) * 26], c, 2.5); } };
SP.sunset = o => { C(0, 0, 34, 'rgba(255,170,110,.25)'); C(0, 0, 24, col('sun', '#FF9A5C')); };
SP.moon = o => { C(0, 0, 18, 'rgba(255,244,200,.18)'); C(0, 0, 12, col('moon', '#FFF4C8')); [[-4, -3, 2.6], [4, 3, 1.9], [3, -6, 1.4]].forEach(([x, y, r], i) => { if (!hid('cr' + i)) C(x, y, r, '#EFE2A8'); }); };
SP.stars = o => (o.p || []).forEach(([x, y, r = 3], i) => { if (!hid('s' + i)) star4(x, y, r, col('s' + i, '#FFF3B0')); });
SP.cloud = o => { const c = col('cloud', '#FFFFFF'); E(0, 0, 18, 8, c); E(13, -4, 12, 9, c); E(-12, 1, 10, 6, c); if (o.big) { E(24, 1, 10, 6, c); E(-2, -8, 10, 8, c); } };
SP.birds = o => (o.p || []).forEach(([x, y], i) => { if (!hid('b' + i)) S(g => { g.moveTo(x - 6, y - 2); g.quadraticCurveTo(x - 3, y - 4, x, y + 1); g.quadraticCurveTo(x + 3, y - 4, x + 6, y - 2); }, col('b' + i, '#5B5550'), 1.6); });
SP.kite = o => {
  S(g => { g.moveTo(0, 16); g.quadraticCurveTo(o.sx * .4 || 10, (o.sy || 90) * .6, o.sx || 20, o.sy || 90); }, '#8A7A6A', .8);
  P([0, -16, 13, 0, 0, 16, -13, 0], col('kite', '#E8507A'));
  if (!hid('half')) P([0, -16, 13, 0, 0, 0], col('half', '#F7B32B'));
  L([0, -16, 0, 16], 'rgba(255,255,255,.8)', 1); L([-13, 0, 13, 0], 'rgba(255,255,255,.8)', 1);
  if (!hid('tail')) [[-3, 23], [4, 31], [-2, 39]].forEach(([x, y]) => P([x - 4, y - 3, x + 4, y + 3, x + 4, y - 3, x - 4, y + 3], col('tail', '#2FA39A')));
};
SP.balloons = o => { const cs = o.cs || ['#E8507A', '#F2C230', '#2FA39A']; [[0, 0], [13, -6], [-12, -4]].forEach(([x, y], i) => { if (hid('b' + i)) return; L([x, y + 10, 0, 34], '#8A7A6A', .7); E(x, y, 8, 10, col('b' + i, cs[i])); C(x - 3, y - 4, 2.2, 'rgba(255,255,255,.5)'); P([x - 2, y + 10, x + 2, y + 10, x, y + 12], col('b' + i, cs[i])); }); };
SP.firework = o => { const c = col('c', o.c || '#FFD45E'), n = o.n || 12; for (let i = 0; i < n; i++) { const a = i * TAU / n; L([Math.cos(a) * 6, Math.sin(a) * 6, Math.cos(a) * 17, Math.sin(a) * 17], c, 1.8); C(Math.cos(a) * 21, Math.sin(a) * 21, 1.8, c); } C(0, 0, 2.5, '#FFF8E0'); };
SP.puff = o => { const c = col('c', o.c || '#E8507A'); G.globalAlpha = .88; [[0, 0, 12], [11, -5, 9], [-11, -3, 9], [4, -12, 8], [-5, 6, 7], [12, 6, 6]].forEach(([x, y, r]) => C(x, y, r, c)); G.globalAlpha = 1; [[16, -14], [-17, -11], [20, 2]].forEach(([x, y]) => C(x, y, 2, c)); };

/* ---------- 地面上的大東西 ---------- */
SP.hill = o => { const w = o.w || 200, h = o.ht || 70; F(g => { g.moveTo(-w / 2, 0); g.bezierCurveTo(-w * .3, -h, w * .25, -h * 1.05, w / 2, 0); g.closePath(); }, col('hill', o.c || '#C9B27A')); if (!hid('path')) L([-w * .28, -2, -w * .1, -h * .3, -w * .2, -h * .5, 0, -h * .75], col('path', '#E9D6A8'), 3); };
SP.dunes = o => { F(g => { g.moveTo(-200, 0); g.quadraticCurveTo(-120, -38, -40, -6); g.quadraticCurveTo(40, -44, 120, -8); g.quadraticCurveTo(170, -26, 200, -14); g.lineTo(200, 4); g.lineTo(-200, 4); g.closePath(); }, col('d', '#E8C27E')); };
SP.pool = o => { const w = o.w || 60, t = o.t || 18, h = o.ht || 60; P([-t / 2, -h, t / 2, -h, w / 2, 0, -w / 2, 0], col('edge', '#E9E2D2')); P([-t / 2 + 3, -h + 2, t / 2 - 3, -h + 2, w / 2 - 6, -2, -w / 2 + 6, -2], col('water', '#8CCFE0')); for (let i = 1; i < 4; i++) { const y = -h + i * h / 4, ww = (t + (w - t) * i / 4) / 2 - 8; L([-ww * .6, y, ww * .6, y], 'rgba(255,255,255,.55)', 1); }
  (o.j || []).forEach((y, i) => { if (!hid('j' + i)) { const ww = (t + (w - t) * (1 + y / h)) / 2 * 0; L([ww, y, ww, y - 9], '#E8F7FB', 1.6); C(ww, y - 10, 2, '#E8F7FB'); } }); };
SP.ghat = o => { const w = o.w || 360; for (let i = 0; i < 5; i++) R(-w / 2, -i * 7 - 7, w, 7, i % 2 ? '#D8C4A2' : '#E4D2B2'); (o.p || []).forEach(([x], i) => { if (!hid('u' + i)) { R(x - 1, -60, 2, 26, '#8A6A4A'); F(g => { g.moveTo(x - 16, -52); g.quadraticCurveTo(x, -66, x + 16, -52); g.closePath(); }, col('u' + i, ['#E8507A', '#F2C230', '#2FA39A', '#F28C28'][i % 4])); } }); };
SP.wall = o => { const w = o.w || 360, h = o.ht || 40, c = col('wall', o.c || '#D98F6A'); R(-w / 2, -h, w, h, c); R(-w / 2, -h, w, 4, 'rgba(0,0,0,.08)'); for (let x = -w / 2; x < w / 2; x += 14) R(x + 2, -h - 6, 8, 6, c); (o.a || []).forEach((x, i) => { if (!hid('a' + i)) arch(x - 6, -6, 12, h - 14, col('a' + i, 'rgba(90,40,30,.35)')); }); };
SP.platform = o => { const w = o.w || 360; R(-w / 2, -14, w, 14, '#CFC6B8'); R(-w / 2, -14, w, 3, col('edge', '#F2C230')); R(-w / 2, 0, w, 6, '#8A7F72'); };
SP.road = o => { R(-200, -6, 400, 26, '#BDB3A6'); for (let x = -180; x < 200; x += 30) R(x, 4, 14, 2.5, '#fff'); };

/* ---------- 樹木花草 ---------- */
SP.tree = o => {
  const t = o.t || 'round';
  if (t === 'round') { R(-4, -34, 8, 34, '#8A5A3C'); const c = col('leaf', '#5DAF6A'); [[-15, -42, 15], [14, -44, 16], [0, -58, 18], [-3, -40, 14]].forEach(([x, y, r]) => C(x, y, r, c)); C(-6, -62, 7, 'rgba(255,255,255,.16)');
    if (o.fruit) [[-12, -46], [10, -40], [5, -62], [16, -52]].forEach(([x, y], i) => { if (!hid('f' + i)) { C(x, y, 3.6, col('f' + i, o.fruit)); C(x - 1, y - 1.2, 1, 'rgba(255,255,255,.5)'); } }); }
  else if (t === 'palm') { S(g => { g.moveTo(0, 0); g.quadraticCurveTo(-4, -40, 8, -72); }, '#A07850', 6); for (let i = 0; i < 6; i++) L([-2 + i * .4, -12 - i * 11, 3 + i * .5, -12 - i * 11], '#8A6440', 1); const c = col('leaf', '#4E9F5E');
    [[-30, -62], [-24, -80], [-4, -90], [22, -88], [34, -68], [26, -58]].forEach(([x, y]) => S(g => { g.moveTo(8, -72); g.quadraticCurveTo((8 + x) / 2, (y - 72) / 2 - 10, x, y); }, c, 5));
    [[4, -68], [11, -67]].forEach(([x, y], i) => { if (!hid('c' + i)) C(x, y, 3.2, '#7A5A3A'); }); }
  else if (t === 'cypress') { R(-1.5, -4, 3, 4, '#7A5A3A'); E(0, -34, 9, 32, col('leaf', '#3F8A5A')); E(-3, -44, 3, 14, 'rgba(255,255,255,.12)'); }
  else if (t === 'bush') { const c = col('leaf', '#6CB66E'); E(0, -11, 16, 11, c); E(-10, -7, 10, 7, c); E(10, -7, 10, 7, c); [[-8, -12], [3, -17], [10, -9], [-2, -6]].forEach(([x, y], i) => { if (!hid('fl' + i)) C(x, y, 2.6, col('fl' + i, o.fl || '#E8507A')); }); }
  else if (t === 'tea') { const c = col('leaf', '#3F9A5A'); for (let i = 0; i < 5; i++) E(-40 + i * 20, -8, 13, 9, c); for (let i = 0; i < 5; i++) C(-44 + i * 20, -12, 2, 'rgba(255,255,255,.2)'); }
};
SP.grass = o => { const c = col('g', '#7FBF5E'); (o.p || [[0, 0]]).forEach(([x, y]) => { L([x - 3, y, x - 5, y - 7], c, 1.5); L([x, y, x, y - 9], c, 1.5); L([x + 3, y, x + 5, y - 7], c, 1.5); }); };
SP.pot = o => { P([-7, -10, 7, -10, 5, 0, -5, 0], col('pot', '#C8653B')); R(-8, -12, 16, 3, col('pot', '#C8653B')); if (!hid('plant')) { C(-3, -14, 4, '#4BAF7A'); C(3, -14, 4, '#4BAF7A'); C(0, -18, 4, '#5DBF7E'); if (!hid('fl')) C(0, -19, 2.8, col('fl', '#F7A21B')); } };

/* ---------- 動物 ---------- */
SP.cow = o => {
  const b = col('body', '#F7F3EC'), sp = col('spot', '#8B5E3C');
  E(2, 0, 34, 4, 'rgba(0,0,0,.12)');
  [-21, -13, 13, 21].forEach(x => { R(x - 2.5, -17, 5, 17, b); R(x - 2.5, -3, 5, 3, '#5B4636'); });
  E(0, -28, 30, 15, b); E(-18, -38, 8, 6, b);
  S(g => { g.moveTo(29, -30); g.quadraticCurveTo(37, -22, 33, -10); }, b, 2); E(33, -9, 2.5, 3.5, sp);
  [[-10, -32, 6, 4], [5, -30, 5, 4], [18, -22, 4, 3]].forEach(([x, y, a, c2], i) => { if (!hid('s' + i)) E(x, y, a, c2, col('s' + i, sp), .3); });
  if (o.cloth && !hid('cloth')) { F(g => { g.moveTo(-14, -42); g.lineTo(14, -42); g.lineTo(16, -24); g.lineTo(-16, -24); g.closePath(); }, col('cloth', o.cloth)); for (let x = -14; x <= 14; x += 5) C(x, -23, 1.4, '#F5B82E'); }
  E(-33, -40, 11, 13, b, -.2); E(-37, -30, 8, 5, '#F2C6BC', -.2);
  C(-37, -43, 1.6, '#2B2420'); C(-28, -44, 1.6, '#2B2420');
  S(g => { g.moveTo(-36, -51); g.quadraticCurveTo(-43, -56, -41, -62); g.moveTo(-26, -52); g.quadraticCurveTo(-19, -57, -21, -63); }, col('horn', '#D9C3A0'), 3);
  E(-44, -46, 5, 2.5, b, .5); E(-22, -47, 5, 2.5, b, -.5);
  if (!hid('garland')) for (let i = 0; i < 7; i++) { const a = .4 + i * .32; marigold(-24 + Math.cos(a) * 7, -36 + Math.sin(a) * 9, 2.6, col('garland', '#F7A21B')); }
  if (!hid('bell')) { L([-27, -30, -27, -25], '#8A6A4A', 1); C(-27, -23, 3, col('bell', '#E3B23C')); }
};
SP.camel = o => {
  const b = col('body', '#C8924A');
  E(0, 0, 30, 4, 'rgba(0,0,0,.12)');
  [-16, -9, 12, 19].forEach(x => { R(x - 2, -32, 4.5, 32, b); R(x - 2.5, -3, 5.5, 3, '#8A6440'); });
  E(2, -42, 26, 13, b); E(4, -55, 13, 11, b);
  S(g => { g.moveTo(-18, -44); g.quadraticCurveTo(-30, -48, -32, -66); }, b, 9);
  E(-36, -68, 10, 5.5, b, .15); C(-33, -71, 1.5, '#2B2420'); E(-29, -73, 3, 1.6, b, -.6);
  S(g => { g.moveTo(27, -44); g.quadraticCurveTo(31, -36, 29, -28); }, b, 2);
  if (!hid('blanket')) { F(g => { g.moveTo(-10, -58); g.quadraticCurveTo(4, -70, 18, -58); g.lineTo(20, -40); g.lineTo(-12, -40); g.closePath(); }, col('blanket', '#C2457E')); R(-12, -43, 32, 3, col('trim', '#F5B82E')); }
  if (!hid('tassel')) [-10, -2, 6, 14].forEach(x => { L([x, -40, x, -35], col('tassel', '#F28C28'), 1); C(x, -34, 1.8, col('tassel', '#F28C28')); });
  if (!hid('rope')) L([-41, -68, -30, -64, -24, -50], col('rope', '#E8507A'), 1.4);
};
SP.elephant = o => {
  const b = col('body', '#A49CB0');
  E(4, 0, 38, 5, 'rgba(0,0,0,.12)');
  [-18, -6, 16, 28].forEach(x => { R(x - 5, -26, 10, 26, b, 3); if (!hid('ank')) R(x - 5, -8, 10, 3, col('ank', '#F5B82E')); });
  E(6, -40, 32, 22, b);
  S(g => { g.moveTo(37, -44); g.quadraticCurveTo(43, -36, 40, -26); }, b, 2);
  if (!hid('cloth')) { F(g => { g.moveTo(-10, -58); g.lineTo(24, -58); g.lineTo(26, -30); g.quadraticCurveTo(8, -24, -12, -30); g.closePath(); }, col('cloth', '#C2457E')); R(-12, -33, 38, 3, col('trim', '#F5B82E')); for (let x = -8; x <= 22; x += 6) C(x, -28, 1.6, col('trim', '#F5B82E')); }
  if (o.howdah && !hid('howdah')) { R(-8, -72, 30, 14, '#C9A85A', 2); R(-6, -70, 26, 3, '#8E2347'); F(g => { g.moveTo(-10, -72); g.quadraticCurveTo(7, -96, 24, -72); g.closePath(); }, col('canopy', '#E8507A')); L([-8, -72, -8, -84], '#8A6A4A', 1.4); L([22, -72, 22, -84], '#8A6A4A', 1.4); }
  C(-26, -48, 17, b);
  E(-17, -46, 11, 15, '#B7AFC3');
  S(g => { g.moveTo(-38, -44); g.quadraticCurveTo(-48, -30, -44, -14); g.quadraticCurveTo(-42, -8, -37, -11); }, b, 8);
  if (!hid('tusk')) S(g => { g.moveTo(-34, -36); g.quadraticCurveTo(-42, -32, -44, -38); }, '#FFF8EC', 3);
  C(-30, -52, 1.8, '#2B2420');
  if (!hid('head')) { P([-34, -64, -24, -66, -22, -52, -30, -46, -36, -52], col('head', '#F5B82E')); C(-29, -56, 2.2, col('gem', '#2FA39A')); }
};
SP.monkey = o => {
  const b = col('fur', '#A97A52');
  S(g => { g.moveTo(8, -6); g.quadraticCurveTo(22, -6, 20, -20); g.quadraticCurveTo(19, -26, 14, -24); }, b, 2.4);
  E(0, -13, 9, 12, b); E(0, -9, 5, 6, '#D9B08C');
  C(0, -30, 8.5, b); C(-8, -30, 3, '#E6BFA0'); C(8, -30, 3, '#E6BFA0');
  E(0, -28.5, 6, 5.5, col('face', '#F0C9A8')); C(-2.2, -30, 1.2, '#2B2420'); C(2.2, -30, 1.2, '#2B2420'); L([-1.5, -26, 1.5, -26], '#8A5A3C', .8);
  E(-6, -3, 4, 2.6, b); E(6, -3, 4, 2.6, b);
  if (!hid('banana') && o.banana) { S(g => { g.arc(-9, -18, 6, .3, 1.8); }, col('banana', '#F2D03A'), 3); }
  if (o.baby && !hid('baby')) { C(9, -12, 5, b); C(9, -14, 3.5, '#F0C9A8'); C(8, -14.5, .8, '#2B2420'); C(10, -14.5, .8, '#2B2420'); }
};
SP.peacock = o => {
  const blue = col('body', '#2E5FA8'), tail = col('tail', '#3F9A6A'), eye = col('eye', '#2E8A80');
  if (o.fan) { for (let i = 0; i < 13; i++) { const a = Math.PI + .15 + i * (Math.PI - .3) / 12; L([4, -16, 4 + Math.cos(a) * 40, -16 + Math.sin(a) * 40], tail, 4); }
    F(g => { g.arc(4, -16, 42, Math.PI, TAU); g.closePath(); }, 'rgba(63,154,106,.35)');
    for (let i = 0; i < 9; i++) { const a = Math.PI + .3 + i * (Math.PI - .6) / 8; const x = 4 + Math.cos(a) * 36, y = -16 + Math.sin(a) * 36; if (!hid('e' + i)) { E(x, y, 4, 5, '#F2C230', a); E(x, y, 2.6, 3.2, col('e' + i, eye), a); C(x, y, 1.2, '#1F3F78'); } } }
  else { F(g => { g.moveTo(6, -14); g.quadraticCurveTo(30, -12, 48, -2); g.lineTo(46, 2); g.quadraticCurveTo(26, -4, 4, -8); g.closePath(); }, tail); [[20, -9], [31, -5], [42, -1]].forEach(([x, y], i) => { if (!hid('e' + i)) { E(x, y, 3, 2, '#F2C230'); C(x, y, 1.4, col('e' + i, eye)); } }); }
  L([-1, -8, -2, 0], '#B08A5A', 1.4); L([3, -8, 4, 0], '#B08A5A', 1.4);
  E(0, -16, 8, 10, blue); E(2, -14, 4, 7, 'rgba(46,138,128,.6)');
  S(g => { g.moveTo(-3, -22); g.quadraticCurveTo(-8, -30, -6, -36); }, blue, 4);
  C(-6, -37, 4.3, blue); C(-7.5, -38, 1, '#fff'); P([-10, -37, -14, -36, -10, -35], '#C9A85A');
  if (!hid('crest')) [[-9, -47], [-6, -48], [-3, -47]].forEach(([x, y]) => { L([-6, -41, x, y], blue, .8); C(x, y, 1.4, col('crest', blue)); });
};
SP.dog = o => {
  const fur = col('fur', '#E9B26A');
  E(2, 0, 14, 2.5, 'rgba(0,0,0,.12)');
  S(g => { g.moveTo(12, -8); g.quadraticCurveTo(20, -12, 17, -22); }, fur, 3.4);
  E(4, -12, 11, 11, fur); E(-1, -9, 5, 7, col('chest', '#FFF3E0'));
  E(-3, -2, 3.5, 2.4, fur); E(5, -2, 3.5, 2.4, fur);
  C(-4, -28, 10, fur);
  if (!hid('ear')) { E(-12, -31, 3.5, 6, col('ear', '#B77A3E'), .4); E(3, -32, 3.5, 6, col('ear', '#B77A3E'), -.4); }
  E(-9, -25, 5.5, 4.2, '#FFF3E0'); C(-13.5, -26, 1.8, '#2B2420'); C(-6.5, -30, 1.6, '#2B2420'); C(-1, -30, 1.6, '#2B2420');
  if (!hid('tongue') && o.tongue) E(-9, -20.5, 2, 2.6, '#F28C9A');
  if (!hid('collar')) { S(g => { g.moveTo(-10, -20); g.quadraticCurveTo(-4, -16, 3, -20); }, col('collar', '#2E8A80'), 2.4); C(-4, -16.5, 1.8, '#F2C230'); }
};
SP.pigeons = o => (o.p || []).forEach(([x, y, f], i) => { if (hid('p' + i)) return; const d = f ? -1 : 1, c = col('p' + i, '#8D94A0'); E(x, y, 5, 3.5, c); C(x - 4 * d, y - 3, 2.4, c); C(x - 4.6 * d, y - 3.4, .6, '#2B2420'); P([x - 6.2 * d, y - 3, x - 8 * d, y - 2.6, x - 6.2 * d, y - 2.2], '#E0A050'); E(x + 1 * d, y - 1, 3, 1.8, 'rgba(255,255,255,.25)'); L([x + 4 * d, y, x + 8 * d, y + 1], c, 2); });
SP.parrot = o => { const c = col('body', '#3FAF5A'); L([-10, 0, 10, 0], '#8A5A3C', 2.4); S(g => { g.moveTo(2, -6); g.quadraticCurveTo(8, 4, 6, 12); }, col('tail', '#2E8A50'), 2.6); E(0, -10, 5, 9, c); C(-1, -20, 5, c); C(-3, -21, 1, '#2B2420'); P([-6, -20, -9, -18, -6, -17], col('beak', '#E0503A')); E(2, -10, 3, 6, col('wing', '#2E8A50')); if (!hid('ring')) L([-4, -16, 3, -16], col('ring', '#E8507A'), 1); };
SP.deer = o => {
  const b = col('body', '#C98A4A');
  E(0, 0, 22, 3, 'rgba(0,0,0,.1)');
  [-14, -8, 10, 16].forEach(x => R(x - 1.5, -26, 3, 26, b));
  E(1, -30, 19, 10, b); E(1, -25, 14, 4, '#F2E3CC');
  [[-8, -34], [-1, -36], [6, -33], [12, -36], [3, -29]].forEach(([x, y], i) => { if (!hid('s' + i)) C(x, y, 1.6, col('s' + i, '#FFF6E8')); });
  S(g => { g.moveTo(-14, -34); g.quadraticCurveTo(-19, -40, -20, -46); }, b, 6);
  E(-23, -47, 6, 4.4, b, .2); C(-23, -48, 1, '#2B2420'); C(-28, -46, 1.2, '#2B2420'); E(-18, -52, 2.5, 4.5, b, .5);
  if (!hid('ant')) S(g => { g.moveTo(-21, -51); g.lineTo(-24, -62); g.lineTo(-29, -66); g.moveTo(-24, -62); g.lineTo(-21, -68); g.moveTo(-19, -51); g.lineTo(-15, -60); g.lineTo(-11, -64); }, col('ant', '#8A6A4A'), 1.5);
  E(19, -33, 2.5, 4, '#FFF6E8');
};
SP.tiger = o => {
  const b = col('fur', '#F29A38'), st = col('stripe', '#3A2A20');
  E(2, 0, 32, 4, 'rgba(0,0,0,.12)');
  S(g => { g.moveTo(26, -24); g.quadraticCurveTo(40, -24, 38, -40); }, b, 5); if (!hid('tailtip')) C(38, -41, 3, col('tailtip', '#3A2A20'));
  [-18, -9, 12, 20].forEach(x => R(x - 4, -16, 8, 16, b, 3));
  E(2, -22, 28, 13, b); E(0, -14, 18, 5, '#FFF1DE');
  [[-8, -33], [2, -34], [12, -33], [20, -29], [-14, -30]].forEach(([x, y], i) => { if (!hid('st' + i)) S(g => { g.moveTo(x, y); g.quadraticCurveTo(x + 3, y + 6, x, y + 11); }, st, 2.4); });
  C(-26, -30, 13, b); C(-35, -40, 4, b); C(-17, -41, 4, b); C(-35, -40, 2, '#F2C6BC'); C(-17, -41, 2, '#F2C6BC');
  E(-26, -24, 9, 6, '#FFF1DE'); C(-30, -32, 1.8, '#2B2420'); C(-22, -32, 1.8, '#2B2420'); P([-28, -27, -24, -27, -26, -25], '#E88A8A');
  if (!hid('brow')) { L([-29, -41, -27, -37], st, 1.6); L([-23, -41, -25, -37], st, 1.6); L([-26, -42, -26, -38], st, 1.6); }
  L([-39, -28, -34, -27], st, 1.2); L([-13, -28, -18, -27], st, 1.2);
};

/* ---------- 交通工具 ---------- */
SP.tuktuk = o => {
  E(2, 2, 46, 5, 'rgba(0,0,0,.12)');
  R(-36, -64, 70, 12, col('roof', '#2E7D4F'), [8, 8, 2, 2]);
  F(g => { g.moveTo(-40, -4); g.lineTo(-40, -40); g.quadraticCurveTo(-38, -52, -26, -52); g.lineTo(26, -52); g.quadraticCurveTo(42, -48, 44, -24); g.lineTo(44, -4); g.closePath(); }, col('body', '#F2C230'));
  R(18, -46, 18, 18, '#BFE3F0', [2, 8, 2, 2]); R(-32, -46, 40, 22, '#3B3330', 3);
  if (!hid('stripe')) R(-40, -18, 84, 4, col('stripe', '#E8507A'));
  [-24, 30].forEach((x, i) => { C(x, -2, 8, '#2B2420'); C(x, -2, 3, col('hub' + i, '#C9CED3')); });
  if (!hid('light')) C(42, -22, 3, col('light', '#FFF3B0'));
  if (!hid('flag')) { R(-2, -84, 1.6, 21, '#6F5A48'); P([-.5, -84, 12, -79, -.5, -74], col('flag', '#F28C28')); }
  if (!hid('mirror')) { L([36, -48, 44, -56], '#3B3330', 1.2); E(45, -57, 3, 2, '#C9CED3'); }
};
SP.jeep = o => {
  E(0, 2, 44, 5, 'rgba(0,0,0,.12)');
  const b = col('body', '#2F7FA8');
  if (!hid('spare')) { C(-44, -22, 9, '#2B2420'); C(-44, -22, 4, '#8A8F96'); }
  R(-40, -32, 80, 22, b, 4); R(14, -40, 28, 10, b, [4, 6, 0, 0]);
  R(-40, -14, 80, 4, 'rgba(0,0,0,.15)');
  L([10, -32, 18, -56], '#3B3330', 2); L([10, -56, 18, -56], '#3B3330', 2);
  R(-30, -42, 12, 10, '#5B4636', 2); R(-12, -42, 12, 10, '#5B4636', 2);
  if (!hid('roll')) S(g => { g.moveTo(-36, -32); g.lineTo(-34, -58); g.lineTo(-2, -58); g.lineTo(0, -32); }, '#3B3330', 2.2);
  [-24, 24].forEach(x => { C(x, -6, 10, '#2B2420'); C(x, -6, 4, '#C9CED3'); });
  if (!hid('light')) C(40, -26, 3.2, col('light', '#FFF3B0'));
  if (!hid('flag')) { L([-36, -58, -36, -74], '#6F5A48', 1.4); P([-36, -74, -24, -70, -36, -66], col('flag', '#E8507A')); }
};
SP.boat = o => {
  const w = o.w || 60;
  F(g => { g.moveTo(-w / 2 - 6, -12); g.quadraticCurveTo(0, 6, w / 2 + 6, -12); g.lineTo(w / 2, -12); g.lineTo(-w / 2, -12); g.closePath(); }, col('hull', '#8A5A3C'));
  R(-w / 2 - 6, -14, w + 12, 3, col('rim', '#C2553E'));
  if (!hid('canopy')) { L([-w / 4, -14, -w / 4, -32], '#6F5A48', 1.4); L([w / 4, -14, w / 4, -32], '#6F5A48', 1.4); F(g => { g.moveTo(-w / 4 - 6, -32); g.quadraticCurveTo(0, -42, w / 4 + 6, -32); g.closePath(); }, col('canopy', '#F2C230')); }
  if (!hid('oar')) L([w / 2, -16, w / 2 + 14, 4], '#6F5A48', 2);
  E(0, 2, w * .7, 2, 'rgba(255,255,255,.4)');
};
SP.train = o => {
  const n = o.n || 2, b = col('body', '#2E5FA8');
  // 車頭
  F(g => { g.moveTo(0, -8); g.lineTo(0, -50); g.lineTo(46, -50); g.quadraticCurveTo(62, -48, 64, -30); g.lineTo(64, -8); g.closePath(); }, b);
  R(0, -24, 64, 5, col('stripe', '#F2C230')); R(40, -44, 18, 14, '#BFE3F0', [2, 6, 2, 2]);
  if (!hid('light')) C(61, -16, 3, col('light', '#FFF3B0'));
  if (!hid('horn')) R(20, -56, 8, 6, '#3B3330', 2);
  for (let c = 0; c < n; c++) { const x0 = -(c + 1) * 92; R(x0, -50, 88, 42, b, 3); R(x0, -24, 88, 5, col('stripe', '#F2C230')); R(x0 + 2, -54, 84, 4, '#1F3F78', 2);
    for (let i = 0; i < 4; i++) { if (!hid('w' + c + i)) R(x0 + 8 + i * 20, -44, 14, 12, col('w' + c + i, '#BFE3F0'), 2); }
    [x0 + 14, x0 + 74].forEach(x => { C(x, -6, 5, '#2B2420'); }); L([x0 + 88, -16, x0 + 92, -16], '#3B3330', 2); }
  C(14, -6, 5, '#2B2420'); C(50, -6, 5, '#2B2420');
};
SP.cart = o => { // 手推車＋貨（香蕉、椰子）
  R(-30, -24, 60, 14, col('cart', '#B57A45'), 3); C(-20, -6, 6, '#3F3A36'); C(20, -6, 6, '#3F3A36'); L([30, -18, 44, -8], '#8A5A3C', 2.4);
  (o.g || ['#F2D03A', '#F2D03A', '#7FBF5E', '#F2D03A', '#E8507A']).forEach((c, i) => { if (!hid('g' + i)) E(-22 + i * 11, -28, 6, 5, col('g' + i, c)); });
};

/* ---------- 攤子、器物 ---------- */
SP.chai = o => {
  if (!hid('awning')) { P([-37, -55, 37, -55, 31, -65, -31, -65], col('awning', '#E8A33D')); for (let i = 0; i < 4; i++) P([-25 + i * 16, -65, -17 + i * 16, -65, -19 + i * 16, -55, -27 + i * 16, -55], '#fff'); }
  R(-31, -55, 3, 28, '#9C6A3C'); R(28, -55, 3, 28, '#9C6A3C');
  R(-35, -29, 70, 22, col('cart', '#B57A45'), 3); R(-35, -29, 70, 3, '#9C6A3C');
  C(-27, -5, 5, '#3F3A36'); C(27, -5, 5, '#3F3A36');
  if (!hid('kettle')) { E(-19, -36, 9, 7, col('kettle', '#C9CED3')); R(-23, -46, 8, 4, col('kettle', '#C9CED3')); L([-11, -38, -5, -44], col('kettle', '#C9CED3'), 2); if (!hid('steam')) S(g => { g.moveTo(-21, -49); g.quadraticCurveTo(-24, -54, -20, -58); }, 'rgba(255,255,255,.85)', 1); }
  [-3, 7, 17].forEach((x, i) => { if (!hid('cup' + i)) { P([x - 3.5, -37, x + 3.5, -37, x + 2.5, -29, x - 2.5, -29], '#FFF8EE'); R(x - 3, -37, 6, 2, col('cup' + i, '#C98A4B')); } });
  if (!hid('sign')) { R(-10, -52, 20, 9, '#FFF3DA', 2); C(-4, -47.5, 2.2, '#C98A4B'); L([0, -48, 6, -48], '#C98A4B', 1.4); }
};
SP.fruit = o => {
  if (!hid('umb')) { L([0, -30, 0, -70], '#6F5A48', 1.6); F(g => { g.moveTo(-34, -66); g.quadraticCurveTo(0, -94, 34, -66); g.closePath(); }, col('umb', '#2FA39A')); for (let i = -3; i <= 3; i++) L([0, -80, i * 11, -66], 'rgba(255,255,255,.5)', 1); }
  R(-32, -30, 64, 22, col('cart', '#B57A45'), 3); C(-22, -6, 6, '#3F3A36'); C(22, -6, 6, '#3F3A36');
  const cs = o.g || ['#F7B32B', '#F7B32B', '#E8507A', '#7FBF5E', '#F7B32B', '#F28C28', '#E8507A'];
  cs.forEach((c, i) => { const x = -26 + (i % 4) * 16 + (i >= 4 ? 8 : 0), y = i >= 4 ? -40 : -33; if (!hid('g' + i)) { E(x, y, 6.5, 5.5, col('g' + i, c)); C(x - 2, y - 2, 1.4, 'rgba(255,255,255,.45)'); } });
  if (!hid('sign')) { R(-12, -24, 24, 9, '#FFF3DA', 2); C(-5, -19.5, 2.6, '#F7B32B'); C(4, -19.5, 2.6, '#F7B32B'); }
};
SP.spice = o => {
  R(-62, -22, 124, 6, col('table', '#9C6A3C')); R(-58, -16, 4, 16, '#8A5A3C'); R(54, -16, 4, 16, '#8A5A3C');
  const cs = o.g || ['#E0503A', '#F2C230', '#F28C28', '#7FBF5E', '#8A4B3A'];
  cs.forEach((c, i) => { const x = -48 + i * 24; P([x - 10, -22, x + 10, -22, x + 8, -40, x - 8, -40], '#D9B98A'); R(x - 9, -42, 18, 3, '#C9A472', 1); if (!hid('g' + i)) F(g => { g.moveTo(x - 8, -41); g.quadraticCurveTo(x, -52, x + 8, -41); g.closePath(); }, col('g' + i, c)); });
  if (!hid('scoop')) { E(-38, -52, 4, 2, '#C9CED3', .3); L([-34, -50, -28, -44], '#C9CED3', 1.6); }
  if (!hid('awning')) { P([-66, -78, 66, -78, 70, -64, -70, -64], col('awning', '#C2457E')); for (let i = 0; i < 8; i++) C(-61 + i * 17.5, -63, 2.2, '#F5B82E'); }
};
SP.cloths = o => { // 曬布／掛地毯
  const n = (o.cs || []).length, w = o.cw || 30, gap = 6, tw = n * (w + gap) - gap;
  L([-tw / 2 - 8, -o.ht || -70, tw / 2 + 8, -o.ht || -70], '#6F5A48', 1.4); R(-tw / 2 - 10, -(o.ht || 70), 3, o.ht || 70, '#8A6A4A'); R(tw / 2 + 7, -(o.ht || 70), 3, o.ht || 70, '#8A6A4A');
  o.cs.forEach((c, i) => { const x = -tw / 2 + i * (w + gap), y = -(o.ht || 70) + 2, h = o.ch || 44; if (hid('c' + i)) return; R(x, y, w, h, col('c' + i, c), 2); R(x + 3, y + 3, w - 6, h - 6, 'rgba(255,255,255,.22)', 2);
    const pc = col('p' + i, o.pc ? o.pc[i] : '#FFF3DA'); if (!hid('p' + i)) { C(x + w / 2, y + h / 2, w * .18, pc); for (let k = 0; k < 4; k++) C(x + w / 2 + Math.cos(k * Math.PI / 2) * w * .3, y + h / 2 + Math.sin(k * Math.PI / 2) * w * .3, 1.8, pc); }
    if (o.fringe) for (let k = 0; k < 5; k++) L([x + 3 + k * (w - 6) / 4, y + h, x + 3 + k * (w - 6) / 4, y + h + 4], '#E9D6A8', 1); });
};
SP.lamp = o => { R(-1.5, -60, 3, 60, '#3B3330'); R(-5, -2, 10, 2, '#3B3330'); S(g => { g.moveTo(0, -58); g.quadraticCurveTo(8, -66, 14, -60); }, '#3B3330', 2); if (!hid('glass')) { P([10, -60, 18, -60, 17, -50, 11, -50], col('glass', '#FFE08A')); if (o.lit) C(14, -54, 10, 'rgba(255,224,138,.3)'); } if (!hid('top')) P([9, -62, 19, -62, 14, -67], '#3B3330'); };
SP.lantern = o => { L([0, -10, 0, 0], '#6F5A48', 1); E(0, 8, 7, 9, col('c', o.c || '#E8507A')); R(-4, -1, 8, 2, '#C9A85A'); R(-4, 16, 8, 2, '#C9A85A'); if (!hid('tassel')) L([0, 18, 0, 24], '#F5B82E', 1.2); if (o.lit) C(0, 8, 13, 'rgba(255,200,120,.28)'); };
SP.bunting = o => { const w = o.w || 200, n = o.n || 10, cs = o.cs || ['#E8507A', '#F2C230', '#2FA39A', '#F28C28', '#5B4FA0']; S(g => { g.moveTo(0, 0); g.quadraticCurveTo(w / 2, 20, w, 0); }, '#8A7A6A', .8);
  for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = w * t, y = 20 * 2 * t * (1 - t) * .5 * 2; if (!hid('b' + i)) P([x - 6, y, x + 6, y, x, y + 11], col('b' + i, cs[i % cs.length])); } };
SP.mflag = o => { R(-1.2, -86, 2.6, 86, '#9A9A9A'); C(0, -87, 2, '#C9A85A'); if (hid('flag')) return; const x = 1.5, y = -86, w = 36, h = 24; R(x, y, w, h / 3, '#FF9933'); R(x, y + h / 3, w, h / 3, '#FFFFFF'); R(x, y + h * 2 / 3, w, h / 3, '#138808'); if (!hid('chakra')) { S(g => { g.arc(x + w / 2, y + h / 2, 3.4, 0, TAU); }, '#000080', 1); C(x + w / 2, y + h / 2, .8, '#000080'); } };
SP.pennant = o => { R(-1, -40, 2, 40, '#6F5A48'); if (!hid('flag')) P([1, -40, 16, -35, 1, -30], col('flag', '#F28C28')); };
SP.bench = o => { R(-24, -14, 48, 4, col('wood', '#B57A45'), 1); if (!hid('back')) { R(-24, -26, 48, 4, col('wood', '#B57A45'), 1); R(-22, -26, 3, 14, '#3B3330'); R(19, -26, 3, 14, '#3B3330'); } R(-22, -10, 3, 10, '#3B3330'); R(19, -10, 3, 10, '#3B3330'); };
SP.rangoli = o => { G.save(); G.scale(1, .45); const pc = col('petal', '#E8507A'), rc = col('ring', '#F7A21B'); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; if (!hid('p' + i)) E(Math.cos(a) * 18, Math.sin(a) * 18, 8, 4.5, col('p' + i, pc), a); } C(0, 0, 12, rc); C(0, 0, 7, col('mid', '#FFF3DA')); if (!hid('dot')) C(0, 0, 3.5, col('dot', '#2E8A80')); G.restore(); };
SP.diyas = o => (o.p || [[0, 0]]).forEach(([x, y], i) => { F(g => { g.moveTo(x - 6, y - 4); g.quadraticCurveTo(x, y + 3, x + 6, y - 4); g.closePath(); }, '#C8653B'); if (!hid('f' + i)) { C(x, y - 8, 6, 'rgba(255,200,90,.3)'); F(g => { g.moveTo(x, y - 12); g.quadraticCurveTo(x + 3, y - 6, x, y - 4); g.quadraticCurveTo(x - 3, y - 6, x, y - 12); }, col('f' + i, '#FFB52E')); } });
SP.fountain = o => { E(0, -6, 30, 7, '#D8CFC0'); E(0, -8, 26, 5, col('water', '#8CCFE0')); R(-3, -22, 6, 14, '#D8CFC0'); E(0, -22, 9, 3, '#D8CFC0'); if (!hid('jet')) { S(g => { g.moveTo(0, -24); g.quadraticCurveTo(-8, -40, -16, -12); g.moveTo(0, -24); g.quadraticCurveTo(8, -40, 16, -12); g.moveTo(0, -24); g.lineTo(0, -38); }, '#DDF3FA', 1.6); } };
SP.pots = o => (o.p || [[0, 0]]).forEach(([x, y, r = 8], i) => { if (hid('p' + i)) return; const c = col('p' + i, o.c || '#B8622E'); E(x, y - r, r, r * .95, c); R(x - r * .45, y - r * 2 - 1, r * .9, 3, c); C(x - r * .35, y - r * 1.2, r * .25, 'rgba(255,255,255,.2)'); if (o.band) R(x - r * .9, y - r * 1.1, r * 1.8, 2, col('band' + i, o.band)); });
SP.cups = o => (o.p || [[0, 0]]).forEach(([x, y], i) => { if (hid('c' + i)) return; P([x - 4, y - 9, x + 4, y - 9, x + 3, y, x - 3, y], col('c' + i, '#B8622E')); E(x, y - 9, 4, 1.4, col('in' + i, '#FFF8EE')); });
SP.tandoor = o => { F(g => { g.moveTo(-22, 0); g.quadraticCurveTo(-26, -30, -14, -38); g.lineTo(14, -38); g.quadraticCurveTo(26, -30, 22, 0); g.closePath(); }, col('oven', '#C8653B')); E(0, -38, 14, 4, '#5B3A2A'); if (!hid('fire')) C(0, -39, 6, 'rgba(255,150,60,.55)'); R(-22, -14, 44, 3, 'rgba(0,0,0,.1)'); (o.naan || [-34, 32]).forEach((x, i) => { if (!hid('n' + i)) { E(x, -24, 8, 11, col('n' + i, '#F6E2B8'), .2); C(x - 2, -27, 1.4, '#C9954E'); C(x + 2, -21, 1.4, '#C9954E'); } }); };
SP.chess = o => { G.save(); G.transform(1, 0, -.35, .5, 0, 0); for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) R(-60 + c * 20, -120 + r * 20, 20, 20, (r + c) % 2 ? '#3B3330' : '#FFF3DA'); G.restore();
  (o.pc || []).forEach(([x, y, w, t], i) => { if (hid('pc' + i)) return; const c = col('pc' + i, w ? '#FFF8EE' : '#2B2420'), e = w ? '#C9B89A' : '#000'; E(x, y, 5, 2, e); P([x - 4, y, x + 4, y, x + 2.5, y - 10, x - 2.5, y - 10], c); if (t === 'k') { C(x, y - 12, 3, c); L([x, y - 15, x, y - 19], c, 1.6); L([x - 2, y - 17, x + 2, y - 17], c, 1.6); } else if (t === 'h') { P([x - 3, y - 10, x + 4, y - 10, x + 4, y - 17, x - 4, y - 14], c); } else C(x, y - 12, 3.4, c); }); };
SP.wickets = o => { for (let i = 0; i < 3; i++) R(-6 + i * 5, -26, 2.2, 26, col('w', '#F2E3C4')); if (!hid('bail')) R(-7, -28, 14, 2, col('bail', '#F2E3C4')); };
SP.bat = o => { G.save(); G.rotate(-.5); R(-3, -36, 6, 24, col('bat', '#E9C98E'), 2); R(-1.2, -46, 2.4, 11, '#5B4636'); G.restore(); if (!hid('ball')) C(16, -3, 3.6, col('ball', '#C2353A')); };
SP.mats = o => (o.cs || ['#E8507A', '#2FA39A', '#F2C230']).forEach((c, i) => { if (hid('m' + i)) return; G.save(); G.translate(i * 46, 0); G.transform(1, 0, -.4, .45, 0, 0); R(-14, -60, 28, 60, col('m' + i, c), 3); R(-14, -60, 28, 6, 'rgba(255,255,255,.3)', 2); G.restore(); });
SP.cannon = o => { if (!hid('balls')) [[-30, -4], [-22, -4], [-26, -11]].forEach(([x, y]) => C(x, y, 4, '#4A4A52')); G.save(); G.rotate(-.18); R(-6, -24, 56, 13, col('barrel', '#6B6E78'), 6); R(46, -26, 6, 17, '#55585F', 2); G.restore(); C(6, -8, 10, '#8A5A3C'); C(6, -8, 3.5, '#5B3A2A'); for (let i = 0; i < 6; i++) L([6, -8, 6 + Math.cos(i * 1.05) * 9, -8 + Math.sin(i * 1.05) * 9], '#5B3A2A', 1.4); };
SP.basket = o => { F(g => { g.moveTo(-14, -16); g.lineTo(14, -16); g.lineTo(10, 0); g.lineTo(-10, 0); g.closePath(); }, col('b', '#C99A5A')); for (let i = 0; i < 3; i++) L([-12 + i, -12 + i * 4, 12 - i, -12 + i * 4], '#A97A3A', 1); if (!hid('leaf')) [[-6, -18], [0, -20], [6, -18]].forEach(([x, y]) => E(x, y, 4, 2.4, col('leaf', '#4E9F5E'))); };
SP.marigoldarch = o => { const w = o.w || 120, h = o.ht || 110; for (let i = 0; i <= 26; i++) { const a = Math.PI + i * Math.PI / 26, x = Math.cos(a) * w / 2, y = -h + 36 + Math.sin(a) * 40; marigold(x, y, 4, (i % 3 === 1) ? col('m1', '#E8507A') : col('m0', '#F7A21B')); }
  for (let y = -h + 36; y < 0; y += 8) { marigold(-w / 2, y, 4, col('m0', '#F7A21B')); marigold(w / 2, y, 4, col('m0', '#F7A21B')); }
  if (!hid('bell')) { L([0, -h - 4, 0, -h + 10], '#8A6A4A', 1); C(0, -h + 13, 4, col('bell', '#E3B23C')); } };
SP.stall = o => { // 一般小攤：棚子＋架上商品
  const w = o.w || 70; if (!hid('awn')) { R(-w / 2 - 4, -66, w + 8, 10, col('awn', '#2FA39A')); for (let x = -w / 2; x < w / 2; x += 12) R(x, -66, 6, 10, 'rgba(255,255,255,.55)'); for (let x = -w / 2; x <= w / 2; x += 12) C(x + 3, -55, 3, col('awn', '#2FA39A')); }
  R(-w / 2, -56, 3, 56, '#8A6A4A'); R(w / 2 - 3, -56, 3, 56, '#8A6A4A'); R(-w / 2, -24, w, 18, col('table', '#B57A45'), 2);
  (o.g || []).forEach(([t, c], i) => { if (hid('g' + i)) return; const x = -w / 2 + 10 + i * ((w - 20) / Math.max(1, o.g.length - 1)), cc = col('g' + i, c);
    if (t === 'pot') { E(x, -30, 6, 6, cc); R(x - 3, -37, 6, 2, cc); } else if (t === 'ring') { S(g => g.arc(x, -32, 5, 0, TAU), cc, 2.4); S(g => g.arc(x, -35, 5, 0, TAU), cc, 2.4); } else if (t === 'ball') { C(x - 4, -28, 4, cc); C(x + 4, -28, 4, cc); C(x, -34, 4, cc); } else if (t === 'jar') { R(x - 5, -38, 10, 14, cc, 3); R(x - 4, -40, 8, 3, '#8A6A4A'); } else if (t === 'cloth') { R(x - 7, -36, 14, 12, cc, 2); L([x - 7, -32, x + 7, -32], 'rgba(255,255,255,.5)', 1); } });
};
SP.memorial = o => { R(-50, -10, 100, 10, '#9A9488'); R(-30, -18, 60, 8, col('stone', '#3B3735')); if (!hid('flame')) { C(0, -24, 6, 'rgba(255,170,70,.35)'); F(g => { g.moveTo(0, -34); g.quadraticCurveTo(5, -24, 0, -19); g.quadraticCurveTo(-5, -24, 0, -34); }, col('flame', '#FFA531')); } (o.fl || [-22, -12, 12, 22]).forEach((x, i) => { if (!hid('fl' + i)) marigold(x, -20, 3.2, col('fl' + i, '#F7A21B')); }); };
SP.mirrorwall = o => { // 鏡宮牆：拱形龕＋鏡片花紋
  R(-180, -232, 360, 232, col('wall', '#F3E6CF'));
  const cols = [-130, -65, 0, 65, 130];
  cols.forEach((x, i) => { parch(x - 26, -30, 52, 150, col('n' + i, '#E2CDA8')); parch(x - 20, -34, 40, 136, '#F8EEDB');
    for (let r = 0; r < 5; r++) for (let c = -1; c <= 1; c++) { const k = `d${i}${r}${c + 1}`; if (hid(k)) continue; const cx = x + c * 11, cy = -60 - r * 20; P([cx, cy - 5, cx + 4, cy, cx, cy + 5, cx - 4, cy], col(k, (r + c) % 2 ? '#9FC9D9' : '#E3B23C')); } });
  R(-180, -30, 360, 30, '#D9C3A0'); for (let x = -170; x < 180; x += 20) C(x, -15, 4, col('band', '#C2457E'));
};
SP.houses = o => { // 一排房子
  const w = o.w || 60, cs = o.cs || ['#E98C86', '#F2C27A', '#8FC9C2', '#E8A3C0', '#C9B6E4', '#F2D07A'];
  (o.n ? [...Array(o.n)].map((_, i) => i) : [0, 1, 2]).forEach(i => { const x = -((o.n || 3) * w) / 2 + i * w, h = (o.hs || [90, 110, 80, 100, 95, 105])[i % 6], c = col('h' + i, cs[i % cs.length]);
    R(x, -h, w, h, c); R(x, -h - 4, w, 4, 'rgba(0,0,0,.08)'); for (let k = 0; k < w; k += 8) R(x + k + 1, -h - 8, 5, 4, c);
    for (let f = 0; f < 2; f++) for (let j = 0; j < 2; j++) { const wx = x + 10 + j * (w - 30), wy = -h + 14 + f * 32, key = `w${i}${f}${j}`; arch(wx, wy + 18, 10, 18, '#FFF3E6'); if (!hid(key)) arch(wx + 1.5, wy + 17, 7, 15, col(key, '#2E8A80')); }
    if (!hid('bal' + i)) { R(x + 6, -h + 56, w - 12, 3, '#FFF3E6'); for (let k = x + 8; k < x + w - 6; k += 5) R(k, -h + 49, 1.4, 7, '#FFF3E6'); }
    if (o.awn && !hid('aw' + i)) { P([x + 4, -30, x + w - 4, -30, x + w, -20, x, -20], col('aw' + i, ['#2FA39A', '#E8507A', '#F2C230', '#5B4FA0'][i % 4])); R(x + 12, -20, w - 24, 20, '#5B4636'); }
    else if (!o.awn) arch(x + w / 2 - 8, 0, 16, 26, col('door' + i, '#7A4A34')); });
};

/* ---------- 建築（底部中間為原點） ---------- */
SP.hawa = o => {
  const pink = col('wall', '#E98C86'), pinkD = '#D06F6A', trim = '#FFF3E6', win = '#8A3B47';
  [[-87, -52, 174, 52, 9, 2], [-71, -78, 142, 26, 7, 1], [-55, -98, 110, 20, 5, 1], [-37, -114, 74, 16, 3, 1]].forEach(([x, y, w, h, n, rows], ti) => {
    R(x, y, w, h, pink); R(x, y, w, 3, pinkD);
    for (let i = 0; i <= n; i++) { const cx = x + 6 + i * (w - 12) / n; if (hid('t' + ti + i)) continue; F(g => g.arc(cx, y, 4.5, Math.PI, 0), col('t' + ti + i, trim)); R(cx - .6, y - 8, 1.2, 4, trim); }
    for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) {
      const cw = (w - 12) / n, wx = x + 6 + i * cw + cw / 2, wy = y + 9 + r * 20, ww = Math.min(9, cw - 5), wh = 11, key = 'w' + ti + r + i;
      if (ti === 0 && r === 1 && i === 4) continue;
      R(wx - ww / 2 - 1.5, wy - 1.5, ww + 3, wh + 3, trim, [ww / 2 + 1.5, ww / 2 + 1.5, 1, 1]);
      if (!hid(key)) R(wx - ww / 2, wy, ww, wh, col(key, o.glow ? '#FFD27A' : win), [ww / 2, ww / 2, 0, 0]);
    }
  });
  arch(-13, 0, 26, 28, trim); arch(-10, 0, 20, 25, col('door', '#7A3440'));
  if (o.flag && !hid('flag')) { R(-.8, -142, 1.6, 26, '#8A6A4A'); P([.8, -142, 14, -137, .8, -132], col('flag', '#F28C28')); }
};
SP.taj = o => {
  const wh = col('marble', '#FBF8F2'), sh = '#EAE2D4', gd = '#C9A85A';
  const minar = (x, sc, i) => { if (hid('m' + i)) return; const w = 8 * sc, h = 112 * sc; P([x - w / 2, 0, x + w / 2, 0, x + w * .38, -h, x - w * .38, -h], wh); [.33, .62, .88].forEach(t => R(x - w * .62, -h * t, w * 1.24, 2.4 * sc, sh)); if (!hid('mt' + i)) { R(x - w * .55, -h - 2, w * 1.1, 2, wh); L([x - w * .4, -h - 2, x - w * .4, -h - 6 * sc], wh, 1); L([x + w * .4, -h - 2, x + w * .4, -h - 6 * sc], wh, 1); dome(x, -h - 6 * sc, w * .95, w * .9, col('mt' + i, wh)); R(x - .4, -h - 6 * sc - w * .9 - 3, .8, 3, gd); } };
  minar(-74, .82, 2); minar(74, .82, 3);
  R(-104, -12, 208, 12, col('plinth', '#EDE6DA')); R(-104, -12, 208, 2, sh);
  R(-56, -74, 112, 62, wh); R(-56, -74, 14, 62, sh); R(42, -74, 14, 62, sh);
  R(-24, -78, 48, 66, wh); R(-22, -78, 44, 3, sh);
  parch(-17, -12, 34, 56, col('iwan', '#E3D9C8')); parch(-11, -12, 22, 26, col('door', '#9C8A74'));
  [[-38, -46], [-38, -16], [30, -46], [30, -16]].forEach(([x, y], i) => { if (!hid('a' + i)) parch(x, y, 9, 22, col('a' + i, '#DCD2C2')); });
  if (!hid('inlay')) { L([-22, -74, 22, -74], col('inlay', '#8C9AA8'), 1); L([-22, -73, -22, -14], col('inlay', '#8C9AA8'), .8); L([22, -73, 22, -14], col('inlay', '#8C9AA8'), .8); }
  [-1, 1].forEach((d, i) => { if (!hid('ch' + i)) chhatri(d * 42, -74, 14, wh, col('ch' + i, wh)); });
  R(-28, -88, 56, 12, wh); R(-28, -88, 56, 2, sh);
  dome(0, -88, 70, 56, col('dome', wh)); F(g => { g.moveTo(-6, -92); g.quadraticCurveTo(-26, -104, -16, -128); g.quadraticCurveTo(-24, -106, -2, -92); g.closePath(); }, 'rgba(255,255,255,.6)');
  if (!hid('fin')) { R(-1, -158, 2, 16, gd); C(0, -146, 2.4, gd); C(0, -152, 1.8, gd); S(g => g.arc(0, -160, 2.6, .2, Math.PI - .2, true), gd, 1); }
  minar(-96, 1, 0); minar(96, 1, 1);
};
SP.gate = o => {
  const st = col('stone', '#E2C9A6'), dk = '#CDB088';
  R(-66, -8, 132, 8, '#D8C3A6');
  R(-50, -110, 100, 102, st); R(-50, -110, 9, 102, dk); R(41, -110, 9, 102, dk);
  arch(-21, -8, 42, 74, col('arch', '#A98E6E'));
  R(-56, -116, 112, 7, dk); R(-50, -86, 100, 3, dk);
  R(-38, -134, 76, 18, st); R(-38, -134, 76, 3, dk);
  if (!hid('txt')) for (let i = 0; i < 5; i++) R(-24 + i * 10, -127, 7, 4, col('txt', '#B89A72'));
  if (!hid('bowl')) { R(-18, -140, 36, 6, st); F(g => { g.moveTo(-14, -140); g.quadraticCurveTo(0, -152, 14, -140); g.closePath(); }, col('bowl', dk)); }
  [-1, 1].forEach((d, i) => { if (!hid('n' + i)) arch(d * 34 - 6, -24, 12, 30, col('n' + i, '#C9AD86')); if (!hid('r' + i)) C(d * 34, -98, 4, col('r' + i, '#C9AD86')); });
};
SP.qutub = o => {
  const red = col('red', '#C8704F'), lt = col('top', '#E7C9A9'), bd = '#A9563A';
  const lev = [[0, 15, 13, 56], [56, 13, 11, 40], [96, 11, 9.5, 30], [126, 9.5, 8, 22], [148, 8, 7, 18]];
  lev.forEach(([y, w0, w1, h], i) => { const c = i < 3 ? red : lt; P([-w0, -y, w0, -y, w1, -y - h, -w1, -y - h], c); for (let k = -2; k <= 2; k++) L([k * w0 * .35, -y, k * w1 * .35, -y - h], 'rgba(0,0,0,.08)', 1.2);
    if (i < 3 && !hid('band' + i)) { R(-w0 * .9, -y - h * .45, w0 * 1.8, 3, col('band' + i, '#E7C9A9')); }
    if (!hid('b' + i)) { E(0, -y - h, w1 + 5, 3, col('b' + i, bd)); for (let k = -2; k <= 2; k++) L([k * (w1 + 4) / 2.5, -y - h, k * (w1 + 4) / 2.5, -y - h + 4], bd, .8); } });
  if (!hid('kiosk')) { R(-5, -172, 10, 6, lt); dome(0, -172, 11, 8, col('kiosk', lt)); }
};
SP.fort = o => {
  const w = o.w || 300, c = col('wall', o.c || '#C2553E'), d = 'rgba(0,0,0,.12)', top = -(o.ht || 56);
  R(-w / 2, top, w, -top, c); R(-w / 2, -10, w, 10, d);
  for (let x = -w / 2; x < w / 2 - 4; x += 12) R(x + 2, top - 6, 7, 6, c);
  if (o.pal) { R(-w * .32, top - 46, w * .64, 46, col('pal', o.palc || '#E8C58A')); for (let i = 0; i < 8; i++) { const k = 'pw' + i; if (!hid(k)) arch(-w * .29 + i * w * .58 / 8 + 3, top - 10, 8, 18, col(k, '#8A5A3C')); } for (let i = 0; i < 8; i++) { const k = 'pu' + i; if (!hid(k)) arch(-w * .29 + i * w * .58 / 8 + 3, top - 30, 8, 12, col(k, '#8A5A3C')); } }
  (o.tw || [-w / 2 + 16, w / 2 - 16]).forEach((x, i) => { R(x - 16, top - 22, 32, 22 - top, c); R(x - 16, top - 22, 32, 4, d); for (let k = -14; k < 14; k += 9) R(x + k, top - 28, 6, 6, c); if (!hid('ch' + i)) chhatri(x, top - 28, 16, col('chc', '#F4E6D0'), col('ch' + i, '#F4E6D0')); });
  R(-30, top - 32, 60, 32 - top, c); R(-30, top - 32, 60, 4, d); arch(-15, 0, 30, 46, col('gate', '#5B2E24')); L([0, -2, 0, -38], 'rgba(255,255,255,.2)', 1);
  if (!hid('inlay')) [[-22, top - 18], [22, top - 18], [-22, top - 2], [22, top - 2]].forEach(([x, y]) => star4(x, y, 5, col('inlay', '#F4E6D0')));
  if (!hid('flag')) { R(-1, top - 66, 2, 34, '#6F5A48'); if (o.india) { R(1, top - 66, 22, 5, '#FF9933'); R(1, top - 61, 22, 5, '#FFF'); R(1, top - 56, 22, 5, '#138808'); C(12, top - 58.5, 1.6, '#000080'); } else P([1, top - 66, 18, top - 60, 1, top - 54], col('flag', '#F28C28')); }
  (o.win || []).forEach((x, i) => { if (!hid('w' + i)) arch(x - 5, top + 30, 10, 18, col('w' + i, 'rgba(60,20,15,.45)')); });
};
SP.jal = o => {
  const c = col('wall', '#E0B06A'), d = '#C99550';
  G.save(); G.globalAlpha = .28; G.scale(1, -.6); R(-70, -58, 140, 58, c); G.restore();
  R(-72, -62, 144, 62, c); R(-72, -62, 144, 4, d); R(-72, -30, 144, 3, d);
  for (let i = 0; i < 9; i++) { const k = 'w' + i; if (!hid(k)) arch(-62 + i * 14.5, -36, 8, 18, col(k, '#7A4A34')); }
  for (let i = 0; i < 9; i++) { const k = 'v' + i; if (!hid(k)) arch(-62 + i * 14.5, -6, 8, 14, col(k, '#7A4A34')); }
  [-60, -20, 20, 60].forEach((x, i) => { if (!hid('ch' + i)) chhatri(x, -62, 18, col('cc', '#F4E2BE'), col('ch' + i, '#F4E2BE')); });
};
SP.tomb = o => {
  const red = col('wall', '#B85A3C'), wh = '#F5EFE6';
  R(-86, -14, 172, 14, '#A84E34');
  R(-72, -64, 144, 50, red); R(-72, -64, 144, 3, 'rgba(0,0,0,.12)');
  [-56, -32, 0, 32, 56].forEach((x, i) => { const w = i === 2 ? 28 : 14, h = i === 2 ? 44 : 30; parch(x - w / 2 - 2, -14, w + 4, h + 4, wh); if (!hid('a' + i)) parch(x - w / 2, -14, w, h, col('a' + i, '#7A3A28')); });
  if (o.min) [-72, -24, 24, 72].forEach((x, i) => { if (hid('m' + i)) return; R(x - 4, -118, 8, 54, wh); R(x - 6, -98, 12, 2, '#DCD2C2'); dome(x, -118, 10, 9, col('m' + i, wh)); });
  else { R(-24, -78, 48, 14, red); dome(0, -78, 54, 46, col('dome', wh)); if (!hid('fin')) { R(-1, -138, 2, 14, '#C9A85A'); C(0, -128, 2, '#C9A85A'); } [-1, 1].forEach((dd, i) => { if (!hid('ch' + i)) chhatri(dd * 52, -64, 16, wh, col('ch' + i, wh)); }); }
};
SP.temple = o => {
  const wh = col('marble', '#F8F6F2'), sh = '#E5E0D6';
  R(-74, -10, 148, 10, '#E2DCD0'); R(-66, -16, 132, 6, '#ECE7DD');
  R(-56, -52, 112, 36, wh); for (let x = -50; x <= 50; x += 12.5) R(x - 2, -50, 4, 34, sh);
  parch(-10, -16, 20, 30, col('door', '#C9A85A'));
  [-1, 1].forEach((d, i) => { if (hid('s' + i)) return; F(g => { g.moveTo(d * 44 - 12, -52); g.quadraticCurveTo(d * 44 - 12, -78, d * 44, -88); g.quadraticCurveTo(d * 44 + 12, -78, d * 44 + 12, -52); g.closePath(); }, wh); C(d * 44, -89, 2.4, '#C9A85A'); });
  F(g => { g.moveTo(-26, -52); g.quadraticCurveTo(-28, -110, 0, -138); g.quadraticCurveTo(28, -110, 26, -52); g.closePath(); }, wh);
  for (let k = -2; k <= 2; k++) L([k * 9, -52, k * 3, -132], sh, 1.2); for (let y = -64; y > -128; y -= 12) L([-24 + (-y - 52) * .12, y, 24 - (-y - 52) * .12, y], sh, 1);
  if (!hid('kal')) { E(0, -140, 6, 3, col('kal', '#C9A85A')); C(0, -145, 3, col('kal', '#C9A85A')); }
  if (!hid('flag')) { L([0, -146, 0, -168], '#8A6A4A', 1.2); P([0, -168, 16, -162, 0, -156], col('flag', '#F28C28')); }
  if (!hid('bell')) { L([-30, -52, -30, -44], '#8A6A4A', .8); F(g => { g.moveTo(-34, -38); g.quadraticCurveTo(-30, -48, -26, -38); g.closePath(); }, col('bell', '#E3B23C')); }
};
SP.akshar = o => {
  const pk = col('stone', '#E7A88C'), dk = '#D08E72';
  R(-120, -16, 240, 16, col('frieze', '#C98A6E')); for (let x = -112; x < 120; x += 16) E(x, -8, 5, 4, 'rgba(255,255,255,.25)');
  R(-96, -64, 192, 48, pk); for (let x = -90; x <= 90; x += 12) R(x - 2, -60, 4, 44, dk);
  R(-24, -84, 48, 20, pk); dome(0, -84, 54, 44, col('d2', pk)); if (!hid('fin')) { R(-1, -140, 2, 14, '#C9A85A'); C(0, -138, 2.2, '#C9A85A'); }
  [-80, -46, 46, 80].forEach((x, i) => { const k = 'd' + (i < 2 ? i : i + 1); R(x - 10, -74, 20, 10, pk); if (!hid(k)) dome(x, -74, 22, 22, col(k, pk)); });
  [-1, 1].forEach((d, i) => { if (!hid('e' + i)) { const x = d * 70; E(x, -26, 8, 6, col('e' + i, '#B07A62')); C(x - d * 8, -29, 4, col('e' + i, '#B07A62')); } });
};
SP.stepwell = o => {
  const c = col('stone', '#D9B88A'), d = '#BC9A6A';
  R(-170, -170, 340, 22, '#E7CFA6'); R(-170, -150, 340, 3, d);
  for (let i = 0; i < 6; i++) { const y = -148 + i * 20, w = 150 - i * 20; P([-w - 10, y, w + 10, y, w, y + 20, -w, y + 20], i % 2 ? c : '#E2C49A');
    const n = Math.round(w / 10); for (let k = -n; k < n; k++) { const key = `v${i}_${k + n}`; if (hid(key)) continue; const x = k * 10 + 5; P([x - 5, y + 17, x, y + 6, x + 5, y + 17], col(key, d)); } }
  R(-30, -28, 60, 28, col('water', '#5FA7A0')); L([-20, -16, 20, -16], 'rgba(255,255,255,.4)', 1);
  for (let i = 0; i < 5; i++) { const k = 'a' + i; if (!hid(k)) arch(-60 + i * 26, -170, 14, 16, col(k, '#8A6A4A')); }
};
SP.jantar = o => {
  const y = col('stone', '#E9C88E'), d = '#C9A267';
  [[-1, 'arc0'], [1, 'arc1']].forEach(([dd, k]) => { F(g => { g.moveTo(dd * 28, 0); g.lineTo(dd * 28, -6); g.quadraticCurveTo(dd * 34, -60, dd * 104, -66); g.lineTo(dd * 104, 0); g.closePath(); }, col(k, y)); R(dd > 0 ? 28 : -104, -6, 76, 6, d);
    for (let i = 1; i < 9; i++) { const t = i / 9, x = (1 - t) * (1 - t) * 28 + 2 * (1 - t) * t * 34 + t * t * 104, yy = (1 - t) * (1 - t) * -6 + 2 * (1 - t) * t * -60 + t * t * -66; L([dd * x, yy, dd * x, yy + 5], d, 1); } });
  P([-34, 0, 22, 0, 22, -142, 14, -142], y); P([14, -142, 22, -142, 22, 0, 8, 0], d);
  if (!hid('stairs')) for (let i = 0; i < 12; i++) { const t = (i + .5) / 12; R(-32 + t * 46 - 1, -t * 140 - 1, 9, 2.4, col('stairs', '#B88E56')); }
  if (!hid('top')) chhatri(18, -142, 14, '#F4E2BE', col('top', '#F4E2BE'));
  if (!hid('bowl')) { F(g => g.arc(132, -12, 14, 0, Math.PI), col('bowl', d)); R(116, -14, 32, 3, y); }
};
SP.albert = o => {
  const c = col('wall', '#EBC79A'), w = '#FFF6E8', d = '#D7A876';
  R(-110, -60, 220, 60, c); R(-110, -60, 220, 3, d);
  for (let i = 0; i < 7; i++) { const x = -96 + i * 32, k = 'a' + i; parch(x - 2, -6, 20, 32, w); if (!hid(k)) parch(x, -6, 16, 28, col(k, '#B97A4A')); }
  R(-36, -96, 72, 36, c); parch(-14, -60, 28, 30, w); if (!hid('win')) parch(-10, -62, 20, 24, col('win', '#5F8FA8'));
  R(-26, -104, 52, 8, w); dome(0, -104, 46, 36, col('dome', w)); if (!hid('fin')) { R(-1, -150, 2, 10, '#C9A85A'); C(0, -141, 2, '#C9A85A'); }
  [-1, 1].forEach((dd, i) => { R(dd * 92 - 12, -86, 24, 26, c); if (!hid('ch' + i)) chhatri(dd * 92, -86, 18, w, col('ch' + i, w)); });
  if (!hid('clock')) { C(0, -78, 6, col('clock', '#FFFDF6')); L([0, -78, 0, -82], '#3B3330', 1); L([0, -78, 3, -78], '#3B3330', 1); }
};
SP.rbh = o => { // 總統府
  const lo = col('base', '#C9805F'), up = col('upper', '#EBD3B0'), dm = col('dome', '#B8704F');
  R(-140, -26, 280, 26, lo); R(-140, -26, 280, 3, 'rgba(0,0,0,.1)');
  R(-120, -66, 240, 40, up); for (let x = -112; x <= 112; x += 14) { if (!hid('c' + Math.round((x + 112) / 14))) R(x - 2.5, -64, 5, 38, col('c' + Math.round((x + 112) / 14), '#F7E8D2')); }
  R(-124, -70, 248, 5, lo);
  R(-34, -90, 68, 20, up); R(-36, -92, 72, 4, lo);
  F(g => { g.moveTo(-32, -92); g.quadraticCurveTo(-32, -130, 0, -134); g.quadraticCurveTo(32, -130, 32, -92); g.closePath(); }, dm);
  if (!hid('flag')) { R(-.8, -162, 1.6, 28, '#8A8A8A'); R(.8, -162, 18, 4, '#FF9933'); R(.8, -158, 18, 4, '#FFF'); R(.8, -154, 18, 4, '#138808'); }
  [-90, -60, 60, 90].forEach((x, i) => { if (!hid('ch' + i)) chhatri(x, -70, 14, '#D9A57E', col('ch' + i, '#D9A57E')); });
};
SP.pgate = o => {
  const wall = col('wall', '#EDB85A'), d = '#D39A3A';
  R(-120, -150, 240, 150, wall); R(-120, -150, 240, 6, d); R(-120, -10, 240, 10, d);
  for (let x = -116; x < 120; x += 14) R(x, -158, 9, 8, wall);
  parch(-38, -10, 76, 112, '#FFF3E0'); parch(-32, -10, 64, 102, col('door', '#2E8AA6'));
  // 孔雀
  if (!hid('pea')) { for (let i = 0; i < 9; i++) { const a = Math.PI + .25 + i * (Math.PI - .5) / 8; L([0, -66, Math.cos(a) * 26, -66 + Math.sin(a) * 26], col('fan', '#3FAF7A'), 3); C(Math.cos(a) * 26, -66 + Math.sin(a) * 26, 3, col('fan', '#3FAF7A')); C(Math.cos(a) * 26, -66 + Math.sin(a) * 26, 1.4, '#1F3F78'); }
    E(0, -60, 6, 9, col('pbody', '#1F5FA8')); C(-2, -72, 4, col('pbody', '#1F5FA8')); }
  [-1, 1].forEach((dd, i) => { if (!hid('n' + i)) { parch(dd * 80 - 14, -30, 28, 64, '#FFF3E0'); parch(dd * 80 - 10, -32, 20, 56, col('n' + i, '#3FAF7A')); } if (!hid('l' + i)) { L([dd * 50, -112, dd * 50, -104], '#6F5A48', 1); E(dd * 50, -98, 5, 7, col('l' + i, '#E8507A')); } });
  if (!hid('bal')) { R(-30, -128, 60, 6, '#FFF3E0'); for (let x = -26; x < 30; x += 6) R(x, -136, 2, 8, '#FFF3E0'); }
};
SP.ruins = o => {
  const s = col('stone', '#C8B49A'), d = '#A8937A';
  R(-110, -16, 220, 16, d); R(-100, -22, 200, 6, s);
  [-80, -48, -16, 16, 48, 80].forEach((x, i) => { if (hid('p' + i)) return; const h = [70, 82, 60, 76, 84, 66][i]; R(x - 7, -22 - h, 14, h, s); R(x - 9, -22 - h - 4, 18, 4, d); for (let y = -30; y > -22 - h + 6; y -= 12) R(x - 6, y, 12, 3, col('cv' + i, d)); });
  R(-96, -106, 68, 6, d); R(28, -110, 70, 6, d);
  if (!hid('top')) { F(g => { g.moveTo(-14, -22); g.quadraticCurveTo(-16, -78, 0, -96); g.quadraticCurveTo(16, -78, 14, -22); g.closePath(); }, col('top', '#B9A486')); for (let y = -36; y > -88; y -= 10) L([-12, y, 12, y], d, 1); }
  (o.panels || [-64, 64]).forEach((x, i) => { if (!hid('c' + i)) { R(x - 8, -52, 16, 18, col('c' + i, '#B9A486'), 2); C(x, -43, 4, d); } });
};

/* ---------- 場景背景 ---------- */
const SKY = { day: ['#BFE3F0', '#FCE6CC'], morning: ['#CFE9F7', '#FFF1DD'], dusk: ['#F4A77E', '#FCE0B5'], night: ['#22305A', '#4E5E92'], inside: ['#F3E6CF', '#F3E6CF'] };
const GROUND = { road: ['#EFD9B5', '#E4C99D'], grass: ['#A8D37A', '#93C267'], sand: ['#EED3A0', '#E2C08A'], plaza: ['#EADFCB', '#DCCDB3'], lake: ['#86C9DA', '#74BBCF'], river: ['#7FB8C9', '#6BA9BC'], dirt: ['#D9BB8E', '#C9A87A'], floor: ['#E9D9BC', '#D9C3A0'] };
function spBg(bg) {
  const s = SKY[bg.sky || 'day'], gd = GROUND[bg.gd || 'road'], hz = bg.hz || 168;
  const gr = G.createLinearGradient(0, 0, 0, hz); gr.addColorStop(0, s[0]); gr.addColorStop(1, s[1]); G.fillStyle = gr; G.fillRect(0, 0, SPW, SPH);
  G.fillStyle = gd[0]; G.fillRect(0, hz, SPW, SPH - hz); G.fillStyle = gd[1]; G.fillRect(0, hz, SPW, 5);
  if (bg.gd === 'lake' || bg.gd === 'river') for (let i = 0; i < 9; i++) { const y = hz + 12 + (i % 4) * 14, x = (i * 53) % 340 + 10; G.fillStyle = 'rgba(255,255,255,.35)'; G.fillRect(x, y, 22, 1.6); }
  if (bg.gd === 'road' && bg.line !== false) { G.strokeStyle = '#fff'; G.lineWidth = 2; G.setLineDash([10, 9]); G.beginPath(); G.moveTo(0, hz + 46); G.lineTo(SPW, hz + 46); G.stroke(); G.setLineDash([]); }
  if (bg.gd === 'plaza') { G.strokeStyle = 'rgba(0,0,0,.06)'; G.lineWidth = 1; for (let y = hz + 14; y < SPH; y += 14) { G.beginPath(); G.moveTo(0, y); G.lineTo(SPW, y); G.stroke(); } }
  if (bg.gd2) { G.fillStyle = GROUND[bg.gd2[0]][0]; G.fillRect(0, bg.gd2[1], SPW, SPH - bg.gd2[1]); G.fillStyle = GROUND[bg.gd2[0]][1]; G.fillRect(0, bg.gd2[1], SPW, 4); }
}
function spProp(g, spec) { const [t, o] = spec; if (!SP[t] || (o.h && o.h['*'])) return; G = g; O = o; g.save(); g.translate(o.x || 0, o.y || 0); const s = o.s || 1; g.scale(s * (o.f ? -1 : 1), s); SP[t](o); g.restore(); }
// 依照差異清單改出另一張圖：['h',道具,部位] 拿掉、['c',道具,部位,顏色] 換色、['s',道具,屬性,值] 改屬性、['f',道具] 翻面、['a',插在第幾個,[類型,設定]] 多畫一個
function spApply(lv, ops) {
  const P2 = lv.P.map(([t, o]) => [t, Object.assign({}, o, { h: Object.assign({}, o.h), k: Object.assign({}, o.k) })]); const adds = [];
  (ops || []).forEach(d => { const [op, i] = d; if (op === 'a') return adds.push(d); const o = P2[i][1]; if (op === 'h') o.h[d[2]] = 1; else if (op === 'c') o.k[d[2]] = d[3]; else if (op === 's') o[d[2]] = d[3]; else if (op === 'f') o.f = !o.f; });
  adds.sort((a, b) => b[1] - a[1]).forEach(([, i, sp]) => P2.splice(i, 0, sp)); return P2;
}
function spRender(g, lv, ops) {
  G = g; spBg(lv.bg); const P2 = spApply(lv, ops);
  P2.filter(([, o]) => !o.lit).forEach(sp => spProp(g, sp));
  if (lv.bg.sky === 'night') { g.fillStyle = 'rgba(20,28,70,.38)'; g.fillRect(0, 0, SPW, SPH); }
  if (lv.bg.sky === 'dusk') { g.fillStyle = 'rgba(255,140,70,.1)'; g.fillRect(0, 0, SPW, SPH); }
  P2.filter(([, o]) => o.lit).forEach(sp => spProp(g, sp));
}

/* ================= 印度找碴：50 關（每關 8 個可以變的地方，每次挑 5 個） ================= */
const cl = (x, y, s = 1, big) => ['cloud', { x, y, s, big }];
const cyp = (x, y, s = 1, k) => ['tree', { t: 'cypress', x, y, s, k }];
const SPOT_LV = [
  { n: '粉紅城街角', pl: '齋浦爾', t: '風之宮', bg: { sky: 'day', gd: 'road', hz: 168 }, P: [
    ['sun', { x: 318, y: 36 }], cl(150, 30), cl(250, 52, .8), cl(30, 80, .7), ['kite', { x: 70, y: 39, sx: 14, sy: 110 }],
    ['hawa', { x: 205, y: 168 }], ['chai', { x: 219, y: 205 }], ['tuktuk', { x: 62, y: 200 }], ['cow', { x: 310, y: 203 }], ['pot', { x: 118, y: 170 }], ['pigeons', { p: [[150, 194], [162, 197]] }]],
    D: [['c', 4, 'kite', '#2FA39A'], ['c', 5, 'w104', '#2E8A80'], ['h', 7, 'flag'], ['h', 8, 's1'], ['h', 6, 'cup1'], ['h', 9, 'fl'], ['h', 10, 'p1'], ['h', 0, 'rays']] },
  { n: '奶茶攤', pl: '德里', t: '印度奶茶', bg: { sky: 'day', gd: 'road', hz: 170 }, P: [
    ['sun', { x: 40, y: 34 }], cl(200, 28), ['houses', { x: 180, y: 170, n: 5, w: 72, hs: [96, 120, 88, 112, 100] }], ['bunting', { x: 20, y: 40, w: 320, n: 14 }],
    ['chai', { x: 110, y: 208 }], ['tuktuk', { x: 270, y: 210, s: .95 }], ['cow', { x: 34, y: 216, s: .8, f: 1 }], ['dog', { x: 180, y: 212 }], ['pots', { p: [[150, 210, 6], [163, 210, 6]] }]],
    D: [['c', 2, 'w101', '#E8507A'], ['h', 2, 'bal3'], ['c', 3, 'b5', '#2FA39A'], ['h', 4, 'sign'], ['h', 4, 'cup2'], ['c', 5, 'roof', '#2F6FA8'], ['h', 6, 'garland'], ['c', 7, 'collar', '#E8507A']] },
  { n: '印度門的傍晚', pl: '新德里', t: '印度門', bg: { sky: 'dusk', gd: 'grass', hz: 165 }, P: [
    ['sunset', { x: 290, y: 150 }], cl(80, 40), ['birds', { p: [[200, 50], [214, 44], [226, 54], [120, 70]] }], ['gate', { x: 180, y: 168 }],
    ['balloons', { x: 60, y: 150 }], ['dog', { x: 110, y: 214 }], ['tree', { x: 330, y: 200, s: .9 }], ['bench', { x: 250, y: 215 }], ['lamp', { x: 20, y: 214 }], ['kite', { x: 150, y: 40, s: .7, sx: -30, sy: 80 }], ['pigeons', { p: [[196, 214], [208, 218], [220, 213]] }]],
    D: [['h', 3, 'bowl'], ['c', 3, 'n0', '#8FC9C2'], ['h', 3, 'txt'], ['c', 4, 'b1', '#5B4FA0'], ['h', 5, 'collar'], ['h', 8, 'glass'], ['h', 10, 'p2'], ['h', 7, 'back']] },
  { n: '神牛過馬路', pl: '阿格拉', t: '神牛', bg: { sky: 'morning', gd: 'road', hz: 160 }, P: [
    ['sun', { x: 60, y: 40 }], cl(260, 34), ['stall', { x: 80, y: 176, w: 80, g: [['pot', '#C8653B'], ['pot', '#B8622E'], ['ring', '#E8507A'], ['ring', '#2FA39A']] }], ['fruit', { x: 270, y: 178 }],
    ['cow', { x: 90, y: 216, cloth: '#C2457E' }], ['cow', { x: 230, y: 222, f: 1, s: .9 }], ['cow', { x: 326, y: 212, s: .7 }], ['pigeons', { p: [[166, 200], [180, 204]] }], ['kite', { x: 180, y: 40, s: .8, sx: -40, sy: 70 }]],
    D: [['h', 4, 'cloth'], ['h', 5, 's0'], ['c', 5, 'horn', '#C2553E'], ['h', 6, 'garland'], ['c', 3, 'umb', '#E8507A'], ['h', 3, 'g4'], ['c', 2, 'g2', '#F2C230'], ['c', 8, 'half', '#2FA39A']] },
  { n: '泰姬瑪哈陵・清晨', pl: '阿格拉', t: '泰姬瑪哈陵', bg: { sky: 'morning', gd: 'grass', hz: 150 }, P: [
    ['sun', { x: 60, y: 40 }], cl(130, 34), ['birds', { p: [[300, 70], [316, 62], [330, 74]] }], ['taj', { x: 180, y: 156, s: .9 }], ['pool', { x: 180, y: 232, w: 140, t: 20, ht: 76, j: [-56, -28] }],
    cyp(70, 196, 1.1), cyp(290, 196, 1.1), cyp(40, 226, 1.2), cyp(320, 226, 1.2), ['peacock', { x: 110, y: 226, s: .9 }], ['bench', { x: 250, y: 224 }]],
    D: [['h', 3, 'fin'], ['h', 3, 'mt1'], ['c', 3, 'door', '#5F8FA8'], ['h', 3, 'a0'], ['h', 2, 'b1'], ['h', 4, 'j0'], ['h', 9, 'crest'], ['c', 6, 'leaf', '#7FBF5E']] },
  { n: '嘟嘟車大塞車', pl: '德里', t: '嘟嘟車', bg: { sky: 'day', gd: 'road', hz: 150 }, P: [
    ['houses', { x: 180, y: 150, n: 5, w: 72, hs: [80, 96, 70, 90, 84] }], ['tuktuk', { x: 70, y: 196, s: .8 }], ['tuktuk', { x: 190, y: 198, s: .8, k: { body: '#2E7D4F', roof: '#F2C230' } }], ['tuktuk', { x: 300, y: 200, s: .8, f: 1 }],
    ['cow', { x: 140, y: 228, s: .7 }], ['dog', { x: 250, y: 230, s: .8 }], ['birds', { p: [[60, 30], [74, 24]] }], ['sun', { x: 320, y: 26, s: .7 }]],
    D: [['h', 1, 'mirror'], ['c', 2, 'stripe', '#2FA39A'], ['h', 3, 'flag'], ['c', 3, 'body', '#F28C28'], ['h', 0, 'w311'], ['h', 0, 'bal1'], ['h', 4, 's0'], ['c', 5, 'ear', '#3B3330']] },
  { n: '芒果攤', pl: '齋浦爾', t: '芒果', bg: { sky: 'day', gd: 'road', hz: 166 }, P: [
    ['sun', { x: 40, y: 30 }], ['tree', { x: 290, y: 172, s: 1.3, fruit: '#F7B32B' }], ['parrot', { x: 250, y: 96 }], ['parrot', { x: 330, y: 104 }],
    ['fruit', { x: 150, y: 210 }], ['cart', { x: 50, y: 214, s: .9, g: ['#F7B32B', '#F7B32B', '#7FBF5E', '#F7B32B', '#F28C28'] }], ['dog', { x: 250, y: 216 }], ['monkey', { x: 330, y: 214, banana: 1 }]],
    D: [['h', 1, 'f1'], ['c', 1, 'f3', '#7FBF5E'], ['c', 2, 'body', '#7FB8E0'], ['c', 3, 'tail', '#E8507A'], ['c', 4, 'g2', '#F7B32B'], ['h', 4, 'sign'], ['h', 5, 'g3'], ['h', 7, 'banana']] },
  { n: '香料市場', pl: '舊德里', t: '馬薩拉', bg: { sky: 'day', gd: 'road', hz: 170, line: false }, P: [
    ['houses', { x: 180, y: 170, n: 5, w: 72, awn: 1, hs: [100, 110, 96, 116, 104] }], ['spice', { x: 120, y: 210 }],
    ['stall', { x: 270, y: 210, w: 70, g: [['jar', '#E0503A'], ['jar', '#F2C230'], ['jar', '#7FBF5E'], ['jar', '#F28C28']] }], ['dog', { x: 36, y: 216, tongue: 1 }], ['cow', { x: 330, y: 224, s: .7 }],
    ['bunting', { x: 0, y: 40, w: 360, n: 16 }], ['pots', { p: [[200, 216, 6], [213, 216, 6]] }]],
    D: [['c', 1, 'g1', '#7FBF5E'], ['c', 1, 'g4', '#F2C230'], ['c', 1, 'awning', '#2FA39A'], ['c', 2, 'g2', '#5B4FA0'], ['c', 0, 'w401', '#E8507A'], ['h', 3, 'collar'], ['c', 5, 'b7', '#F2C230'], ['h', 6, 'p1']] },
  { n: '沙漠駱駝隊', pl: '拉賈斯坦', t: '普希卡駱駝節', bg: { sky: 'day', gd: 'sand', hz: 150 }, P: [
    ['sun', { x: 300, y: 40 }], ['dunes', { x: 180, y: 160 }], ['camel', { x: 80, y: 208 }], ['camel', { x: 200, y: 214, k: { blanket: '#2FA39A' } }], ['camel', { x: 300, y: 205, f: 1, s: .85, k: { blanket: '#F2C230', trim: '#C2457E' } }],
    ['birds', { p: [[140, 40], [154, 34], [168, 44]] }], ['tree', { t: 'palm', x: 24, y: 180, s: .7 }], ['pennant', { x: 346, y: 192 }]],
    D: [['h', 2, 'tassel'], ['c', 2, 'blanket', '#5B4FA0'], ['h', 3, 'rope'], ['c', 3, 'trim', '#E8507A'], ['h', 4, 'blanket'], ['h', 5, 'b2'], ['c', 6, 'leaf', '#7FBF5E'], ['h', 7, 'flag']] },
  { n: '阿格拉堡', pl: '阿格拉', t: '阿格拉堡', bg: { sky: 'day', gd: 'sand', hz: 175 }, P: [
    ['sun', { x: 50, y: 36 }], cl(300, 34), ['birds', { p: [[150, 40], [165, 48]] }], ['fort', { x: 180, y: 178, w: 330, c: '#C2553E', tw: [-150, -80, 80, 150], win: [-120, -56, 56, 120], ht: 60 }],
    ['tree', { x: 26, y: 215, s: .8 }], ['monkey', { x: 300, y: 214 }], ['pigeons', { p: [[120, 210], [134, 214], [246, 212]] }], ['cart', { x: 90, y: 224, s: .9 }]],
    D: [['h', 3, 'ch1'], ['c', 3, 'flag', '#2FA39A'], ['h', 3, 'inlay'], ['h', 3, 'w2'], ['h', 2, 'b1'], ['s', 5, 'baby', 1], ['h', 6, 'p1'], ['c', 7, 'g2', '#F2D03A']] },
  { n: '古達明納塔', pl: '德里', t: '古達明納塔', bg: { sky: 'day', gd: 'grass', hz: 178 }, P: [
    ['sun', { x: 310, y: 30 }], cl(70, 40, 1, 1), cl(250, 70, .7), ['qutub', { x: 180, y: 182, s: .92 }], ['wall', { x: 180, y: 192, w: 360, ht: 30, a: [-150, -110, -70, 70, 110, 150] }],
    ['tree', { x: 40, y: 200 }], ['tree', { t: 'palm', x: 320, y: 205 }], ['parrot', { x: 280, y: 118 }], ['monkey', { x: 110, y: 205 }], ['monkey', { x: 250, y: 206, banana: 1 }], ['pigeons', { p: [[150, 220], [168, 224]] }]],
    D: [['h', 3, 'b1'], ['c', 3, 'band1', '#F2D07A'], ['h', 3, 'kiosk'], ['h', 4, 'a1'], ['c', 7, 'body', '#7FB8E0'], ['h', 9, 'banana'], ['c', 8, 'face', '#E8A090'], ['h', 6, 'c0']] },
  { n: '水之宮殿', pl: '齋浦爾', t: '水之宮殿', bg: { sky: 'day', gd: 'lake', hz: 150 }, P: [
    ['sun', { x: 300, y: 36 }], ['hill', { x: 80, y: 151, w: 220, ht: 60, c: '#A7B98A', h: { path: 1 } }], ['hill', { x: 280, y: 151, w: 240, ht: 75, c: '#98AE7E', h: { path: 1 } }], cl(170, 40),
    ['birds', { p: [[60, 40], [74, 34], [88, 44]] }], ['jal', { x: 180, y: 180 }], ['boat', { x: 70, y: 212, s: .9 }], ['boat', { x: 300, y: 222, s: .8, k: { canopy: '#E8507A' } }]],
    D: [['h', 5, 'ch2'], ['c', 5, 'w4', '#2E8A80'], ['h', 5, 'v7'], ['h', 6, 'oar'], ['c', 7, 'canopy', '#2FA39A'], ['h', 4, 'b2'], ['h', 0, 'rays'], ['h', 3, '*']] },
  { n: '琥珀堡的大象', pl: '齋浦爾', t: '琥珀堡', bg: { sky: 'day', gd: 'dirt', hz: 172 }, P: [
    ['sun', { x: 40, y: 34 }], cl(300, 40), ['hill', { x: 180, y: 173, w: 420, ht: 90 }], ['fort', { x: 190, y: 118, s: .6, w: 320, c: '#D9A856', pal: 1, palc: '#EFD39A', tw: [-150, 150], ht: 50 }],
    ['elephant', { x: 90, y: 216, howdah: 1 }], ['jeep', { x: 280, y: 216, s: .85 }], ['tree', { t: 'palm', x: 346, y: 200, s: .8 }], ['pigeons', { p: [[175, 214], [188, 218]] }]],
    D: [['c', 4, 'cloth', '#2FA39A'], ['h', 4, 'head'], ['h', 4, 'tusk'], ['c', 5, 'body', '#C2553E'], ['h', 7, 'p1'], ['h', 3, 'pw1'], ['h', 3, 'ch1'], ['h', 1, '*']] },
  { n: '草地上的板球', pl: '德里', t: '板球', bg: { sky: 'day', gd: 'grass', hz: 150 }, P: [
    ['sun', { x: 320, y: 30 }], cl(60, 30), cl(200, 50, .7), ['tree', { x: 50, y: 172, s: .9 }], ['tree', { x: 310, y: 168, s: .8 }],
    ['wickets', { x: 110, y: 206 }], ['bat', { x: 200, y: 214 }], ['dog', { x: 280, y: 214, tongue: 1 }], ['birds', { p: [[120, 40], [134, 34]] }], ['bench', { x: 180, y: 168, s: .7 }], ['kite', { x: 250, y: 60, s: .8, sx: -60, sy: 90, k: { kite: '#5B4FA0' } }], ['pigeons', { p: [[60, 214], [74, 218]] }]],
    D: [['h', 5, 'bail'], ['c', 6, 'ball', '#F2E3C4'], ['c', 6, 'bat', '#C2553E'], ['h', 7, 'ear'], ['c', 7, 'collar', '#E8507A'], ['c', 4, 'leaf', '#4E9F5E'], ['h', 8, 'b0'], ['h', 9, 'back']] },
  { n: '灑紅節', pl: '齋浦爾', t: '灑紅節', bg: { sky: 'day', gd: 'road', hz: 176, line: false }, P: [
    ['houses', { x: 180, y: 176, n: 5, w: 72 }], ['puff', { x: 60, y: 112, c: '#E8507A' }], ['puff', { x: 150, y: 80, c: '#F2C230' }], ['puff', { x: 250, y: 100, c: '#2FA39A' }], ['puff', { x: 320, y: 58, c: '#5B4FA0' }],
    ['bunting', { x: 0, y: 30, w: 360, n: 14 }], ['dog', { x: 100, y: 218, k: { fur: '#F2E3C4' } }], ['pots', { p: [[200, 216, 7], [216, 216, 7], [232, 216, 7]], c: '#E8507A', k: { p1: '#F2C230', p2: '#2FA39A' } }], ['balloons', { x: 300, y: 176 }]],
    D: [['c', 2, 'c', '#F28C28'], ['h', 4, '*'], ['c', 6, 'collar', '#E8507A'], ['h', 7, 'p1'], ['c', 8, 'b2', '#E8507A'], ['c', 5, 'b3', '#E8507A'], ['h', 0, 'w210'], ['h', 0, 'bal4']] },
  { n: '齋浦爾天文台', pl: '齋浦爾', t: '齋浦爾天文台', bg: { sky: 'day', gd: 'plaza', hz: 180 }, P: [
    ['sun', { x: 320, y: 30 }], cl(60, 30), ['jantar', { x: 150, y: 184 }], ['tree', { x: 330, y: 190, s: .8 }], ['pigeons', { p: [[200, 212], [214, 216], [60, 216]] }],
    ['bench', { x: 280, y: 224 }], ['kite', { x: 260, y: 60, s: .7, sx: -20, sy: 60 }], ['dog', { x: 40, y: 224 }]],
    D: [['h', 2, 'stairs'], ['c', 2, 'arc1', '#D98A6A'], ['h', 2, 'top'], ['h', 2, 'bowl'], ['h', 4, 'p1'], ['h', 6, 'tail'], ['h', 5, 'back'], ['c', 7, 'fur', '#8A5A3C']] },
  { n: '城市宮殿孔雀門', pl: '齋浦爾', t: '城市宮殿', bg: { sky: 'day', gd: 'plaza', hz: 190 }, P: [
    cl(50, 20, .7), ['pgate', { x: 180, y: 192 }], ['peacock', { x: 70, y: 226, fan: 1, s: .9 }], ['lamp', { x: 310, y: 224 }], ['pots', { p: [[244, 226, 8], [262, 226, 8]], band: '#F5B82E' }], ['pigeons', { p: [[128, 224], [144, 228]] }]],
    D: [['c', 1, 'door', '#3FAF7A'], ['h', 1, 'n0'], ['c', 1, 'n1', '#E8507A'], ['h', 1, 'l0'], ['h', 1, 'bal'], ['c', 2, 'e3', '#E8507A'], ['h', 4, 'p1'], ['h', 5, 'p0']] },
  { n: '比爾拉神廟', pl: '齋浦爾', t: '比爾拉神廟', bg: { sky: 'dusk', gd: 'grass', hz: 176 }, P: [
    ['sunset', { x: 60, y: 140 }], ['birds', { p: [[260, 50], [274, 44], [288, 56]] }], ['temple', { x: 190, y: 182 }], ['tree', { t: 'bush', x: 70, y: 208, fl: '#E8507A' }], ['tree', { t: 'bush', x: 316, y: 208, fl: '#F2C230' }],
    ['diyas', { p: [[150, 216], [170, 218], [210, 218], [230, 216]], lit: 1 }], ['tree', { t: 'palm', x: 20, y: 200, s: .9 }]],
    D: [['c', 2, 'flag', '#E8507A'], ['h', 2, 'kal'], ['h', 2, 's1'], ['h', 2, 'bell'], ['h', 5, 'f2'], ['c', 3, 'fl1', '#F2C230'], ['h', 4, 'fl3'], ['h', 1, 'b0']] },
  { n: '阿爾伯特博物館', pl: '齋浦爾', t: '阿爾伯特博物館', bg: { sky: 'day', gd: 'plaza', hz: 176 }, P: [
    ['sun', { x: 40, y: 30 }], cl(290, 32), ['albert', { x: 180, y: 180 }], ['fountain', { x: 180, y: 224 }], ['pigeons', { p: [[90, 212], [104, 216], [258, 214], [272, 210]] }], ['lamp', { x: 26, y: 224 }], ['lamp', { x: 334, y: 224, f: 1 }]],
    D: [['h', 2, 'ch1'], ['c', 2, 'win', '#E8507A'], ['h', 2, 'ch0'], ['c', 2, 'a5', '#5F8FA8'], ['h', 3, 'jet'], ['h', 4, 'p3'], ['h', 6, 'glass'], ['h', 2, 'fin']] },
  { n: '城牆上的猴子', pl: '齋浦爾', t: '猴子', bg: { sky: 'day', gd: 'dirt', hz: 150 }, P: [
    ['sun', { x: 300, y: 30 }], cl(70, 30), ['tree', { x: 110, y: 150, s: 1.2 }], ['wall', { x: 180, y: 198, w: 360, ht: 50, c: '#C98A6A', a: [-140, -80, 80, 140] }],
    ['monkey', { x: 60, y: 146 }], ['monkey', { x: 150, y: 146, baby: 1 }], ['monkey', { x: 240, y: 146, banana: 1 }], ['monkey', { x: 320, y: 146, f: 1 }], ['monkey', { x: 180, y: 224 }], ['pigeons', { p: [[90, 222], [270, 224]] }]],
    D: [['h', 3, 'a1'], ['h', 5, 'baby'], ['h', 6, 'banana'], ['f', 7], ['c', 8, 'face', '#E8A090'], ['c', 4, 'fur', '#7A5A3A'], ['h', 9, 'p1'], ['h', 1, '*']] },
  { n: '孔雀花園', pl: '阿格拉', t: '國鳥和國花', bg: { sky: 'morning', gd: 'grass', hz: 150 }, P: [
    ['sun', { x: 60, y: 34 }], ['tree', { x: 300, y: 162, s: 1.1 }], ['tree', { t: 'bush', x: 40, y: 172, fl: '#E8507A' }], ['peacock', { x: 110, y: 216, fan: 1, s: 1.2 }], ['peacock', { x: 250, y: 212 }],
    ['peacock', { x: 320, y: 228, f: 1, s: .8, fan: 1 }], ['birds', { p: [[180, 40], [194, 34]] }], ['grass', { p: [[180, 222], [200, 228], [30, 228]] }], ['parrot', { x: 296, y: 98 }]],
    D: [['c', 3, 'e4', '#E8507A'], ['h', 3, 'crest'], ['h', 4, 'e1'], ['c', 5, 'body', '#3FAF7A'], ['h', 2, 'fl2'], ['c', 8, 'wing', '#5B4FA0'], ['h', 6, 'b1'], ['h', 0, 'rays']] },
  { n: '叢林裡的老虎', pl: '拉賈斯坦', t: '國獸', bg: { sky: 'day', gd: 'grass', hz: 150 }, P: [
    ['sun', { x: 320, y: 30 }], ['tree', { x: 60, y: 172, s: 1.3 }], ['tree', { x: 300, y: 162, s: 1.1 }], ['tree', { t: 'palm', x: 200, y: 162, s: .9 }], ['tiger', { x: 170, y: 216, s: 1.2 }],
    ['deer', { x: 320, y: 222, s: .8, f: 1 }], ['tree', { t: 'bush', x: 50, y: 228 }], ['tree', { t: 'bush', x: 250, y: 232 }], ['parrot', { x: 88, y: 98 }], ['birds', { p: [[150, 40], [164, 34]] }]],
    D: [['h', 4, 'st2'], ['h', 4, 'tailtip'], ['h', 4, 'brow'], ['h', 5, 'ant'], ['h', 6, 'fl1'], ['c', 7, 'fl3', '#F2C230'], ['c', 8, 'body', '#F2C230'], ['h', 3, 'c0']] },
  { n: '阿克巴陵墓', pl: '阿格拉', t: '阿克巴陵墓', bg: { sky: 'day', gd: 'grass', hz: 166 }, P: [
    ['sun', { x: 320, y: 30 }], cl(70, 30), ['tomb', { x: 180, y: 172, min: 1 }], ['deer', { x: 80, y: 214 }], ['deer', { x: 290, y: 218, f: 1, s: .9, h: { ant: 1 } }], ['monkey', { x: 200, y: 216 }],
    ['peacock', { x: 130, y: 222, s: .8 }], cyp(20, 200), cyp(345, 200)],
    D: [['h', 2, 'm1'], ['c', 2, 'a2', '#3F5F7A'], ['h', 3, 'ant'], ['s', 5, 'baby', 1], ['f', 4], ['c', 7, 'leaf', '#6CB66E'], ['h', 6, 'crest'], ['c', 8, 'leaf', '#6CB66E']] },
  { n: '石柱神廟', pl: '阿巴內里', t: '哈爾沙特瑪塔神廟', bg: { sky: 'day', gd: 'dirt', hz: 180 }, P: [
    ['sun', { x: 40, y: 30 }], cl(260, 34), ['ruins', { x: 180, y: 186 }], ['tree', { x: 330, y: 202, s: .8 }], ['monkey', { x: 40, y: 216, baby: 1 }], ['pigeons', { p: [[150, 212], [204, 214]] }], ['birds', { p: [[300, 70], [314, 64]] }]],
    D: [['h', 2, 'p4'], ['h', 2, 'top'], ['h', 2, 'c0'], ['c', 2, 'cv5', '#E7C9A9'], ['h', 4, 'baby'], ['h', 5, 'p1'], ['h', 6, 'b0'], ['c', 3, 'leaf', '#8FBF5E']] },
  { n: '總統府', pl: '新德里', t: '總統府', bg: { sky: 'day', gd: 'grass', hz: 170 }, P: [
    ['sun', { x: 320, y: 30 }], cl(60, 40, 1, 1), ['rbh', { x: 180, y: 178 }], ['road', { x: 180, y: 212 }], ['tree', { x: 30, y: 202, s: .7 }], ['tree', { x: 330, y: 202, s: .7 }],
    ['birds', { p: [[120, 40], [134, 34]] }], ['jeep', { x: 90, y: 226, s: .7 }]],
    D: [['h', 2, 'ch2'], ['h', 2, 'c6'], ['c', 2, 'dome', '#D9A070'], ['h', 2, 'ch3'], ['h', 6, 'b1'], ['h', 7, 'flag'], ['c', 7, 'body', '#3B3330'], ['c', 5, 'leaf', '#4E9F5E']] },
  { n: '阿克薩達姆的黃昏', pl: '德里', t: '阿克薩達姆神廟', bg: { sky: 'dusk', gd: 'plaza', hz: 180 }, P: [
    ['sunset', { x: 300, y: 120 }], ['birds', { p: [[80, 50], [94, 44]] }], ['akshar', { x: 180, y: 184 }], ['fountain', { x: 70, y: 224 }], ['fountain', { x: 290, y: 224 }],
    ['tree', { t: 'bush', x: 180, y: 228, fl: '#F7A21B' }], ['lamp', { x: 20, y: 224, lit: 1 }]],
    D: [['h', 2, 'd0'], ['h', 2, 'd4'], ['c', 2, 'd2', '#EBD7A0'], ['h', 2, 'e1'], ['h', 2, 'e0'], ['h', 4, 'jet'], ['c', 5, 'fl2', '#E8507A'], ['h', 1, 'b1']] },
  { n: '火車站', pl: '德里', t: '印度鐵路', bg: { sky: 'day', gd: 'plaza', hz: 120 }, P: [
    cl(60, 30), ['sun', { x: 320, y: 30, s: .8 }], ['train', { x: 230, y: 178, n: 2 }], ['platform', { x: 180, y: 196 }], ['chai', { x: 90, y: 228, s: .8 }],
    ['dog', { x: 200, y: 226 }], ['bench', { x: 290, y: 228 }], ['pigeons', { p: [[150, 224], [164, 228]] }]],
    D: [['c', 2, 'w02', '#F2C230'], ['h', 2, 'w13'], ['h', 2, 'light'], ['h', 2, 'horn'], ['c', 3, 'edge', '#E8507A'], ['h', 4, 'cup2'], ['c', 5, 'collar', '#F2C230'], ['h', 7, 'p0']] },
  { n: '曬花布', pl: '齋浦爾', t: '木刻印花布', bg: { sky: 'day', gd: 'sand', hz: 180 }, P: [
    ['sun', { x: 320, y: 26 }], cl(60, 30), ['cloths', { x: 180, y: 176, ht: 120, cw: 36, ch: 56, cs: ['#E8507A', '#2FA39A', '#F2C230', '#5B4FA0', '#F28C28', '#3FAF7A', '#C2457E'], pc: ['#FFF3DA', '#FFF3DA', '#8A3B47', '#FFF3DA', '#FFF3DA', '#FFF3DA', '#F5B82E'] }],
    ['basket', { x: 60, y: 222 }], ['basket', { x: 300, y: 224 }], ['dog', { x: 180, y: 224 }], ['pots', { p: [[112, 222, 8], [250, 222, 8]], band: '#F5B82E' }]],
    D: [['c', 2, 'c1', '#8FC9C2'], ['c', 2, 'p3', '#F2C230'], ['h', 2, 'p5'], ['c', 2, 'c6', '#2E5FA8'], ['h', 3, 'leaf'], ['c', 4, 'b', '#8A5A3C'], ['h', 5, 'ear'], ['h', 6, 'p1']] },
  { n: '大象婚禮', pl: '齋浦爾', t: '印度婚禮', bg: { sky: 'dusk', gd: 'grass', hz: 170 }, P: [
    ['sunset', { x: 50, y: 130 }], ['bunting', { x: 0, y: 20, w: 360, n: 16 }], ['marigoldarch', { x: 190, y: 214, w: 130, ht: 120 }], ['elephant', { x: 72, y: 222, s: .9, howdah: 1 }],
    ['lantern', { x: 292, y: 56, c: '#E8507A', lit: 1 }], ['lantern', { x: 332, y: 68, c: '#F2C230', lit: 1 }], ['rangoli', { x: 190, y: 220 }], ['pots', { p: [[270, 222, 8], [288, 222, 8]], band: '#F5B82E' }], ['diyas', { p: [[140, 226], [240, 226]], lit: 1 }]],
    D: [['c', 2, 'm1', '#2FA39A'], ['h', 8, 'f0'], ['c', 3, 'canopy', '#F2C230'], ['h', 3, 'ank'], ['c', 4, 'c', '#2FA39A'], ['c', 6, 'petal', '#F7A21B'], ['h', 7, 'p1'], ['c', 1, 'b10', '#F2C230']] },
  { n: '帕尼普里小攤', pl: '德里', t: '帕尼普里', bg: { sky: 'dusk', gd: 'road', hz: 170 }, P: [
    ['sunset', { x: 300, y: 132 }], ['houses', { x: 180, y: 170, n: 5, w: 72, awn: 1 }], ['stall', { x: 110, y: 212, w: 90, g: [['ball', '#E9C98E'], ['jar', '#7FBF5E'], ['jar', '#C2553E'], ['ball', '#E9C98E']] }],
    ['cups', { p: [[180, 216], [192, 216], [204, 216]] }], ['lamp', { x: 30, y: 216, lit: 1 }], ['tuktuk', { x: 292, y: 216, s: .8 }], ['dog', { x: 232, y: 222, s: .9 }]],
    D: [['c', 2, 'awn', '#E8507A'], ['h', 2, 'g3'], ['c', 2, 'g1', '#F2C230'], ['h', 3, 'c1'], ['h', 4, 'top'], ['c', 5, 'body', '#2FA39A'], ['h', 6, 'ear'], ['h', 1, 'aw3']] },
  { n: '排燈節之夜', pl: '齋浦爾', t: '排燈節', bg: { sky: 'night', gd: 'road', hz: 172, line: false }, P: [
    ['moon', { x: 300, y: 40, lit: 1 }], ['stars', { p: [[40, 30], [80, 52], [140, 24], [200, 44], [250, 20]], lit: 1 }], ['houses', { x: 180, y: 172, n: 5, w: 72 }],
    ['firework', { x: 90, y: 60, c: '#F2C230', lit: 1 }], ['firework', { x: 200, y: 80, c: '#E8507A', n: 10, lit: 1 }], ['lantern', { x: 60, y: 96, c: '#E8507A', lit: 1 }], ['lantern', { x: 300, y: 100, c: '#F2C230', lit: 1 }],
    ['diyas', { p: [[60, 208], [90, 212], [130, 208], [230, 208], [270, 212], [300, 208]], lit: 1 }], ['rangoli', { x: 180, y: 214, s: 1.2, lit: 1 }]],
    D: [['s', 4, 'n', 6], ['c', 3, 'c', '#2FA39A'], ['c', 5, 'c', '#2FA39A'], ['c', 6, 'c', '#E8507A'], ['h', 7, 'f3'], ['c', 8, 'dot', '#E8507A'], ['c', 8, 'p2', '#F2C230'], ['h', 7, 'f0']] },
  { n: '恆河邊的黃昏', pl: '瓦拉納西', t: '恆河', bg: { sky: 'dusk', gd: 'river', hz: 140 }, P: [
    ['sunset', { x: 280, y: 138 }], ['houses', { x: 180, y: 106, n: 6, w: 60, hs: [60, 74, 56, 70, 64, 76] }], ['ghat', { x: 180, y: 141, p: [[-120], [-30], [60], [140]] }], ['boat', { x: 100, y: 192 }],
    ['boat', { x: 250, y: 208, s: .9, k: { canopy: '#E8507A' } }], ['diyas', { p: [[150, 182], [170, 188], [200, 180], [320, 192]], lit: 1 }], ['birds', { p: [[60, 40], [74, 32]] }]],
    D: [['c', 2, 'u1', '#5B4FA0'], ['h', 2, 'u3'], ['h', 3, 'canopy'], ['c', 4, 'hull', '#2E5F7A'], ['h', 5, 'f1'], ['h', 6, 'b0'], ['h', 1, 'w500'], ['h', 1, 'bal4']] },
  { n: '山坡上的茶園', pl: '大吉嶺', t: '印度的茶', bg: { sky: 'morning', gd: 'grass', hz: 110 }, P: [
    ['sun', { x: 300, y: 36 }], ['hill', { x: 100, y: 112, w: 280, ht: 50, c: '#8FBF6E', h: { path: 1 } }], ['hill', { x: 280, y: 112, w: 260, ht: 40, c: '#7FAF5E', h: { path: 1 } }],
    ['tree', { t: 'tea', x: 100, y: 150 }], ['tree', { t: 'tea', x: 260, y: 150 }], ['tree', { t: 'tea', x: 60, y: 188 }], ['tree', { t: 'tea', x: 240, y: 188 }], ['tree', { t: 'tea', x: 300, y: 226 }],
    ['basket', { x: 140, y: 226 }], ['basket', { x: 334, y: 194 }], ['cups', { p: [[40, 226], [52, 226]] }], ['birds', { p: [[150, 40], [164, 34]] }], cl(60, 40)],
    D: [['h', 8, 'leaf'], ['c', 9, 'b', '#8A5A3C'], ['h', 10, 'c1'], ['h', 11, 'b1'], ['h', 0, 'rays'], ['c', 5, 'leaf', '#5DAF6A'], ['h', 12, '*'], ['c', 1, 'hill', '#A7C98A']] },
  { n: '晨光瑜伽', pl: '瑞詩凱詩', t: '瑜伽', bg: { sky: 'morning', gd: 'grass', hz: 160 }, P: [
    ['sunset', { x: 180, y: 160, k: { sun: '#FFC46E' } }], ['birds', { p: [[60, 50], [74, 44], [300, 60]] }], ['tree', { t: 'palm', x: 30, y: 172, s: .9 }], ['tree', { t: 'palm', x: 330, y: 174, s: .9, f: 1 }],
    ['mats', { x: 90, y: 214, cs: ['#E8507A', '#2FA39A', '#F2C230', '#5B4FA0'] }], ['pots', { p: [[300, 214, 7]] }], ['dog', { x: 332, y: 232, s: .8 }], ['cups', { p: [[40, 226], [52, 228]] }]],
    D: [['c', 4, 'm1', '#F28C28'], ['h', 4, 'm3'], ['h', 1, 'b2'], ['h', 2, 'c0'], ['c', 3, 'leaf', '#6CB66E'], ['h', 5, 'p0'], ['h', 6, 'collar'], ['h', 7, 'c0']] },
  { n: '拉西優格飲', pl: '齋浦爾', t: '拉西', bg: { sky: 'day', gd: 'road', hz: 170, line: false }, P: [
    ['houses', { x: 180, y: 170, n: 5, w: 72, hs: [96, 108, 92, 110, 100] }], ['stall', { x: 140, y: 212, w: 110, g: [['pot', '#B8622E'], ['pot', '#B8622E'], ['jar', '#FFF8EE'], ['pot', '#B8622E'], ['jar', '#F2D07A']] }],
    ['cups', { p: [[226, 216], [238, 216], [250, 216], [262, 216]] }], ['cow', { x: 322, y: 228, s: .7, f: 1 }], ['dog', { x: 40, y: 226, s: .9 }], ['sun', { x: 330, y: 26, s: .6 }]],
    D: [['c', 1, 'awn', '#F2C230'], ['h', 1, 'g3'], ['c', 1, 'g4', '#E8A3C0'], ['h', 2, 'c2'], ['c', 2, 'in1', '#E8A3C0'], ['h', 3, 's1'], ['c', 4, 'fur', '#F2E3C4'], ['c', 0, 'w210', '#E8507A']] },
  { n: '烤餅的窯', pl: '德里', t: '烤餅', bg: { sky: 'day', gd: 'dirt', hz: 150 }, P: [
    ['wall', { x: 180, y: 152, w: 360, ht: 60, c: '#D9A27A', a: [-140, -100, 100, 140] }], ['tandoor', { x: 180, y: 216, s: 1.3 }], ['pots', { p: [[60, 216, 10], [84, 216, 8]], band: '#F5B82E' }],
    ['basket', { x: 300, y: 222 }], ['dog', { x: 244, y: 228, s: .8 }], ['lantern', { x: 60, y: 66, c: '#F2C230' }], ['lantern', { x: 300, y: 70, c: '#E8507A' }], ['cups', { p: [[110, 224], [122, 224]] }], ['sun', { x: 180, y: 34, s: .8 }], ['birds', { p: [[110, 40], [124, 34], [250, 44]] }]],
    D: [['h', 1, 'fire'], ['h', 1, 'n1'], ['c', 1, 'n0', '#C9954E'], ['h', 2, 'p1'], ['h', 3, 'leaf'], ['h', 5, '*'], ['c', 6, 'c', '#2FA39A'], ['h', 0, 'a2']] },
  { n: '庭院下棋', pl: '齋浦爾', t: '西洋棋', bg: { sky: 'day', gd: 'plaza', hz: 120 }, P: [
    ['wall', { x: 180, y: 122, w: 360, ht: 50, c: '#E8B85F', a: [-150, -110, 110, 150] }], ['chess', { x: 190, y: 230, pc: [[-10, -40, 1, 'k'], [20, -48, 0, 'k'], [30, -20, 1, 'h'], [60, -34, 0, 'p'], [72, -12, 0, 'h'], [0, -10, 1, 'p'], [45, -6, 1, 'p']] }],
    ['peacock', { x: 60, y: 202, s: .9 }], cyp(330, 162), cyp(24, 152, .9), ['pots', { p: [[100, 172, 8]], band: '#F5B82E' }], ['pigeons', { p: [[300, 212], [314, 216]] }], ['sun', { x: 300, y: 34, s: .8 }], ['birds', { p: [[90, 40], [104, 34]] }]],
    D: [['h', 1, 'pc2'], ['c', 1, 'pc3', '#FFF8EE'], ['h', 1, 'pc6'], ['h', 0, 'a0'], ['h', 2, 'crest'], ['c', 3, 'leaf', '#5DAF6A'], ['h', 5, 'p0'], ['h', 6, 'p1']] },
  { n: '紅堡', pl: '舊德里', t: '紅堡', bg: { sky: 'day', gd: 'grass', hz: 176 }, P: [
    ['sun', { x: 40, y: 30 }], cl(300, 30), ['fort', { x: 180, y: 180, w: 340, c: '#B84A36', tw: [-150, -100, 100, 150], india: 1, ht: 64, win: [-128, -66, 66, 128] }], ['tree', { x: 20, y: 204, s: .7 }],
    ['pigeons', { p: [[120, 214], [134, 218], [250, 214]] }], ['tuktuk', { x: 300, y: 224, s: .6 }], ['birds', { p: [[200, 30], [214, 24]] }]],
    D: [['h', 2, 'ch2'], ['h', 2, 'ch0'], ['h', 2, 'w1'], ['h', 2, 'inlay'], ['c', 5, 'body', '#2E7D4F'], ['h', 4, 'p2'], ['h', 6, 'b1'], ['h', 5, 'flag']] },
  { n: '山頂的大砲', pl: '齋浦爾', t: '齋加爾堡', bg: { sky: 'day', gd: 'dirt', hz: 150 }, P: [
    ['sun', { x: 310, y: 30 }], ['hill', { x: 180, y: 151, w: 420, ht: 70, c: '#BFA270', h: { path: 1 } }], ['fort', { x: 180, y: 112, s: .55, w: 360, c: '#C99A5A', tw: [-170, -60, 60, 170] }],
    ['cannon', { x: 170, y: 212, s: 1.3 }], ['pennant', { x: 40, y: 212 }], ['pigeons', { p: [[270, 214], [284, 218]] }], ['monkey', { x: 320, y: 216 }], ['birds', { p: [[100, 30], [114, 24]] }]],
    D: [['h', 3, 'balls'], ['c', 3, 'barrel', '#8A6A4A'], ['c', 4, 'flag', '#2FA39A'], ['h', 2, 'ch1'], ['h', 2, 'flag'], ['h', 5, 'p0'], ['s', 6, 'banana', 1], ['h', 7, 'b0']] },
  { n: '高架地鐵', pl: '德里', t: '德里地鐵', bg: { sky: 'day', gd: 'grass', hz: 190 }, P: [
    ['sun', { x: 40, y: 30 }], cl(280, 30), ['tree', { x: 60, y: 150 }], ['tree', { x: 300, y: 150, s: 1.1 }], ['wall', { x: 180, y: 198, w: 360, ht: 50, c: '#C9C2B8', a: [-150, -90, -30, 30, 90, 150] }],
    ['train', { x: 250, y: 148, n: 3, k: { body: '#F2F4F6', stripe: '#E8507A' } }], ['birds', { p: [[140, 40], [154, 34]] }], ['dog', { x: 100, y: 224 }], ['tuktuk', { x: 260, y: 230, s: .7 }], ['kite', { x: 330, y: 40, s: .7, sx: -40, sy: 70 }]],
    D: [['c', 5, 'w12', '#E8507A'], ['h', 5, 'w21'], ['h', 5, 'light'], ['h', 4, 'a2'], ['h', 6, 'b0'], ['c', 8, 'body', '#2FA39A'], ['c', 9, 'kite', '#5B4FA0'], ['h', 7, 'ear']] },
  { n: '舊德里巷弄', pl: '舊德里', t: '新德里和舊德里', bg: { sky: 'day', gd: 'road', hz: 150, line: false }, P: [
    ['houses', { x: 180, y: 150, n: 6, w: 60, hs: [100, 120, 92, 112, 104, 96] }], ['bunting', { x: 0, y: 38, w: 360, n: 18 }], ['bunting', { x: 0, y: 62, w: 360, n: 12, cs: ['#F7A21B', '#E8507A'] }],
    ['cart', { x: 80, y: 202 }], ['tuktuk', { x: 240, y: 208, s: .8 }], ['cow', { x: 322, y: 218, s: .7, f: 1 }], ['dog', { x: 150, y: 224, s: .9 }], ['pigeons', { p: [[190, 216], [204, 220], [30, 222]] }]],
    D: [['c', 0, 'w411', '#E8507A'], ['h', 0, 'w011'], ['h', 0, 'bal5'], ['c', 1, 'b9', '#2FA39A'], ['h', 2, 'b5'], ['c', 3, 'g4', '#F7B32B'], ['h', 4, 'stripe'], ['h', 7, 'p2']] },
  { n: '手工地毯店', pl: '阿格拉', t: '手工地毯', bg: { sky: 'day', gd: 'plaza', hz: 170 }, P: [
    ['houses', { x: 180, y: 170, n: 5, w: 72, hs: [110, 124, 104, 118, 112] }], ['cloths', { x: 180, y: 214, ht: 120, cw: 52, ch: 92, fringe: 1, cs: ['#B8325E', '#2E5F7A', '#C2553E', '#1F6F6B', '#8A3B47'], pc: ['#F5B82E', '#F2E3C4', '#F2E3C4', '#F5B82E', '#F2E3C4'] }],
    ['dog', { x: 30, y: 226, s: .8 }], ['pigeons', { p: [[336, 224], [322, 228]] }]],
    D: [['c', 1, 'p0', '#F2E3C4'], ['c', 1, 'c2', '#5B4FA0'], ['h', 1, 'p3'], ['c', 1, 'p4', '#2FA39A'], ['c', 0, 'w101', '#E8507A'], ['h', 0, 'w300'], ['h', 2, 'collar'], ['h', 3, 'p1']] },
  { n: '粉紅城的夜晚', pl: '齋浦爾', t: '粉紅城市齋浦爾', bg: { sky: 'night', gd: 'road', hz: 168 }, P: [
    ['moon', { x: 60, y: 40, lit: 1 }], ['stars', { p: [[120, 20], [160, 40], [280, 24], [320, 50], [30, 84], [220, 16]], lit: 1 }], ['hawa', { x: 205, y: 168, glow: 1 }], ['tuktuk', { x: 62, y: 202 }],
    ['lamp', { x: 140, y: 210, lit: 1 }], ['lamp', { x: 334, y: 210, lit: 1, f: 1 }], ['dog', { x: 290, y: 212 }], ['firework', { x: 300, y: 70, c: '#E8507A', lit: 1 }]],
    D: [['h', 2, 'w003'], ['h', 2, 'w102'], ['c', 2, 'w204', '#8A3B47'], ['c', 0, 'moon', '#FFD27A'], ['h', 3, 'flag'], ['h', 4, 'glass'], ['c', 7, 'c', '#2FA39A'], ['h', 6, 'collar']] },
  { n: '國旗飄揚', pl: '新德里', t: '印度國旗', bg: { sky: 'day', gd: 'grass', hz: 170 }, P: [
    ['sun', { x: 320, y: 30 }], ['gate', { x: 180, y: 174, s: .85 }], ['mflag', { x: 40, y: 216 }], ['mflag', { x: 296, y: 216 }], ['balloons', { x: 110, y: 150, cs: ['#FF9933', '#FFFFFF', '#138808'] }],
    ['balloons', { x: 250, y: 150, cs: ['#FF9933', '#FFFFFF', '#138808'] }], ['kite', { x: 90, y: 40, s: .7, k: { kite: '#FF9933', half: '#138808' } }], ['birds', { p: [[200, 40], [214, 34], [228, 44]] }], ['dog', { x: 200, y: 222 }]],
    D: [['h', 1, 'r1'], ['h', 1, 'bowl'], ['c', 4, 'b0', '#E8507A'], ['h', 5, 'b2'], ['h', 6, 'tail'], ['h', 7, 'b2'], ['c', 8, 'collar', '#FF9933'], ['h', 1, 'n0']] },
  { n: '河對岸的泰姬', pl: '阿格拉', t: '亞穆納河', bg: { sky: 'dusk', gd: 'river', hz: 150 }, P: [
    ['sunset', { x: 300, y: 120 }], ['birds', { p: [[60, 50], [74, 44], [88, 54]] }], ['taj', { x: 180, y: 152, s: .7 }], ['boat', { x: 90, y: 198 }], ['boat', { x: 260, y: 212, s: .9, k: { canopy: '#E8507A' } }],
    ['diyas', { p: [[150, 192], [180, 198], [330, 188]], lit: 1 }], ['tree', { t: 'palm', x: 20, y: 152, s: .7 }], ['tree', { t: 'palm', x: 345, y: 152, s: .7, f: 1 }]],
    D: [['h', 2, 'm0'], ['h', 2, 'fin'], ['h', 2, 'a1'], ['c', 2, 'door', '#C2553E'], ['h', 3, 'canopy'], ['h', 4, 'oar'], ['h', 5, 'f2'], ['h', 1, 'b2']] },
  { n: '沙漠裡的城堡', pl: '拉賈斯坦', t: '拉賈斯坦', bg: { sky: 'dusk', gd: 'sand', hz: 150 }, P: [
    ['sunset', { x: 70, y: 118 }], ['dunes', { x: 180, y: 168 }], ['fort', { x: 200, y: 152, s: .7, w: 320, c: '#D9A856', pal: 1, palc: '#EFD39A' }], ['camel', { x: 80, y: 214 }],
    ['camel', { x: 180, y: 220, s: .9 }], ['camel', { x: 292, y: 216, f: 1, k: { blanket: '#2FA39A' } }], ['tree', { t: 'palm', x: 342, y: 182, s: .7 }], ['birds', { p: [[250, 40], [264, 34]] }]],
    D: [['h', 2, 'pu2'], ['h', 2, 'pw5'], ['h', 2, 'ch0'], ['c', 3, 'trim', '#2FA39A'], ['h', 4, 'tassel'], ['c', 5, 'rope', '#F2C230'], ['c', 6, 'leaf', '#7FBF5E'], ['h', 7, 'b1']] },
  { n: '月亮水井', pl: '阿巴內里', t: '月亮水井', bg: { sky: 'day', gd: 'plaza', hz: 62 }, P: [
    ['sun', { x: 320, y: 24, s: .7 }], ['stepwell', { x: 180, y: 232 }], ['pigeons', { p: [[40, 82], [300, 84]] }], ['monkey', { x: 30, y: 86, s: .7 }]],
    D: [['h', 1, 'v1_5'], ['h', 1, 'v3_2'], ['h', 1, 'v4_9'], ['c', 1, 'v2_10', '#8FC9C2'], ['h', 1, 'a2'], ['c', 1, 'water', '#8CCFE0'], ['h', 2, 'p1'], ['c', 1, 'v5_3', '#C2553E']] },
  { n: '泰姬瑪哈陵・月夜', pl: '阿格拉', t: '泰姬瑪哈陵', bg: { sky: 'night', gd: 'grass', hz: 150 }, P: [
    ['moon', { x: 300, y: 40, lit: 1 }], ['stars', { p: [[40, 30], [90, 20], [140, 46], [220, 24], [250, 60], [340, 84], [20, 90]], lit: 1 }], ['taj', { x: 180, y: 150, s: .95 }], ['pool', { x: 180, y: 232, w: 140, t: 20, ht: 82, j: [-60, -30] }],
    cyp(70, 196, 1.1), cyp(290, 196, 1.1), cyp(40, 226, 1.2), cyp(320, 226, 1.2), ['lamp', { x: 120, y: 222, lit: 1, s: .8 }], ['lamp', { x: 240, y: 222, lit: 1, f: 1, s: .8 }]],
    D: [['h', 2, 'mt0'], ['h', 2, 'ch1'], ['h', 2, 'inlay'], ['h', 2, 'a3'], ['h', 1, 's4'], ['h', 3, 'j1'], ['h', 9, 'glass'], ['f', 8]] },
  { n: '琥珀堡鏡宮', pl: '齋浦爾', t: '琥珀堡鏡宮', bg: { sky: 'inside', gd: 'floor', hz: 202 }, P: [
    ['mirrorwall', { x: 180, y: 202 }], ['diyas', { p: [[60, 224], [120, 228], [240, 228], [300, 224]] }], ['rangoli', { x: 180, y: 222, s: 1.1 }], ['pots', { p: [[20, 228, 8], [340, 228, 8]], band: '#F5B82E' }]],
    D: [['h', 0, 'd021'], ['c', 0, 'd132', '#E8507A'], ['h', 0, 'd240'], ['c', 0, 'd311', '#2FA39A'], ['h', 0, 'd422'], ['c', 0, 'band', '#2FA39A'], ['c', 2, 'dot', '#E8507A'], ['h', 1, 'f2']] },
  { n: '金三角煙火夜', pl: '德里・阿格拉・齋浦爾', t: ['印度門', '泰姬瑪哈陵', '風之宮'], bg: { sky: 'night', gd: 'grass', hz: 176 }, P: [
    ['moon', { x: 330, y: 30, s: .8, lit: 1 }], ['firework', { x: 60, y: 50, c: '#F2C230', lit: 1 }], ['firework', { x: 180, y: 30, c: '#E8507A', lit: 1 }], ['firework', { x: 280, y: 60, c: '#2FA39A', lit: 1 }],
    ['gate', { x: 62, y: 182, s: .6 }], ['taj', { x: 180, y: 182, s: .62 }], ['hawa', { x: 300, y: 182, s: .5, glow: 1 }], ['diyas', { p: [[120, 212], [150, 216], [210, 216], [240, 212]], lit: 1 }],
    ['dog', { x: 40, y: 228, s: .8 }], ['dog', { x: 330, y: 228, s: .8, f: 1, k: { fur: '#F2E3C4' } }], ['stars', { p: [[110, 84], [240, 20], [350, 92]], lit: 1 }]],
    D: [['c', 1, 'c', '#E8507A'], ['h', 5, 'fin'], ['h', 5, 'm1'], ['h', 4, 'bowl'], ['c', 6, 'door', '#2E8A80'], ['h', 7, 'f1'], ['h', 9, 'collar'], ['f', 8]] },
];

/* ================= 印度找碴：遊戲畫面 ================= */
const SPT = { on: false };
const spSave = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
const spLastAll = () => { try { return JSON.parse(localStorage.getItem('dogtrip-spotlast') || '{}') || {}; } catch (e) { return {}; } };
const spShuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const spTime = n => n <= 15 ? 90 : n <= 35 ? 100 : 120;
// 每關 8 個可以變的地方挑 5 個；重玩時，上次沒出現的 3 個一定出現，再從上次的 5 個留 2 個
function spPick(n) {
  const all = [0, 1, 2, 3, 4, 5, 6, 7], L = spLastAll(), last = L[n]; let sel;
  if (Array.isArray(last) && last.length === 5) sel = all.filter(i => !last.includes(i)).concat(spShuf(last.slice()).slice(0, 2));
  else sel = spShuf(all.slice()).slice(0, 5);
  L[n] = sel; spSave('dogtrip-spotlast', L); return sel.sort((a, b) => a - b);
}
// 算出每個不一樣的地方在畫面上的範圍（拿原圖跟只改一處的圖逐點比對）
function spBoxes(lv, sel) {
  const mk = () => { const c = document.createElement('canvas'); c.width = SPW; c.height = SPH; return c.getContext('2d', { willReadFrequently: true }); };
  const g0 = mk(); spRender(g0, lv, []); const A = g0.getImageData(0, 0, SPW, SPH).data, g1 = mk();
  return sel.map(k => { g1.clearRect(0, 0, SPW, SPH); spRender(g1, lv, [lv.D[k]]); const B = g1.getImageData(0, 0, SPW, SPH).data; let x0 = SPW, y0 = SPH, x1 = 0, y1 = 0;
    for (let i = 0; i < A.length; i += 4) if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 40) { const p = i >> 2, x = p % SPW, y = (p / SPW) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < x0) { x0 = x1 = SPW / 2; y0 = y1 = SPH / 2; }
    return { k, x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0 + 1, h: y1 - y0 + 1 }; });
}
function spOpen(n) {
  if (SPT.on) return; SPT.on = true;
  const ov = document.createElement('div'); ov.className = 'spov'; ov.id = 'spov';
  document.body.appendChild(ov); document.body.classList.add('ttlock');
  ov.addEventListener('click', spClick);
  if (n === 'grid') spGrid(); else spStart(n);
}
function spStart(n) {
  const lv = SPOT_LV[n - 1]; if (!lv) return spGrid();
  clearInterval(SPT.tk); Object.assign(SPT, { n, lv, sel: spPick(n), found: new Set(), left: spTime(n), T: spTime(n), hints: 3, over: false, pause: false, miss: 0, lastIn: Date.now(), t0: Date.now() });
  SPT.box = spBoxes(lv, SPT.sel); SPT.ops = SPT.sel.map(k => lv.D[k]);
  const ov = $('#spov'); ov.innerHTML = `<div class="spw">
  <div class="sptop"><button class="spx" data-sp="close" aria-label="離開">✕</button><div class="sptt"><b>印度找碴・第 ${n} 關</b><small>${esc(lv.pl)}・${esc(lv.n)}</small></div>${sndBtn('spsnd')}<span class="spclk" id="spclk"></span></div>
  <div class="spbar"><i id="spbar"></i></div>
  <div class="spfound"><span>找出 5 個不一樣</span><div class="sppaws" id="sppaws">${'<span>🐾</span>'.repeat(5)}</div></div>
  <div class="sppic" data-sp="pic" id="spA"><canvas></canvas><span class="splab">原圖</span></div>
  <div class="sppic" data-sp="pic" id="spB"><canvas></canvas><span class="splab">找不同</span></div>
  <div class="sptools"><button class="sphint" data-sp="hint">💡 提示 <small id="sphn">×3</small></button><button class="spgridb" data-sp="grid">選關</button></div>
  <p class="sptip">兩張圖點哪一張都可以，點錯會扣 5 秒</p></div><div class="spdone" id="spdone" hidden></div>`;
  ov.scrollTop = 0; spPaint(); spUpd();
  sndGame(SPT, 'spot', () => !SPT.over);
  SPT.tk = setInterval(() => { if (SPT.over || SPT.pause || document.hidden) return; SPT.left = Math.max(0, SPT.left - 1); spUpd(); if (!SPT.left) spFail();
    if (Date.now() - SPT.lastIn > 25000 && !SPT.idle) { SPT.idle = 1; mnCheer('spot', true); } }, 1000);
}
function spPaint() {
  const dpr = Math.min(3, devicePixelRatio || 1);
  [['#spA', []], ['#spB', SPT.ops]].forEach(([id, ops]) => { const host = $(id); if (!host) return; const c = host.querySelector('canvas'), w = host.clientWidth || 340;
    c.width = Math.round(w * dpr); c.height = Math.round(w * SPH / SPW * dpr); const g = c.getContext('2d'); g.setTransform(c.width / SPW, 0, 0, c.width / SPW, 0, 0); spRender(g, SPT.lv, ops); });
}
function spUpd() { const c = $('#spclk'), b = $('#spbar'); if (c) c.textContent = Math.floor(SPT.left / 60) + ':' + String(SPT.left % 60).padStart(2, '0'); if (b) { b.style.width = SPT.left / SPT.T * 100 + '%'; b.classList.toggle('low', SPT.left <= 15); }
  document.querySelectorAll('#sppaws span').forEach((s, i) => s.classList.toggle('on', i < SPT.found.size)); }
function spRing(host, b, cls) { const e = document.createElement('i'), d = Math.max(26, Math.max(b.w, b.h) + 12) / SPW * host.clientWidth; e.className = 'spring ' + (cls || ''); e.style.left = b.x / SPW * 100 + '%'; e.style.top = b.y / SPH * 100 + '%'; e.style.setProperty('--d', d + 'px'); host.appendChild(e); return e; }
function spTap(host, ev) {
  if (SPT.over) return; SPT.lastIn = Date.now(); SPT.idle = 0; const rc = host.getBoundingClientRect(), x = (ev.clientX - rc.left) / rc.width * SPW, y = (ev.clientY - rc.top) / rc.height * SPH;
  const hit = SPT.box.findIndex((b, i) => !SPT.found.has(i) && Math.abs(x - b.x) <= Math.max(b.w / 2 + 7, 13) && Math.abs(y - b.y) <= Math.max(b.h / 2 + 7, 13));
  if (hit >= 0) { SPT.found.add(hit); ['#spA', '#spB'].forEach(id => spRing($(id), SPT.box[hit])); sfx('coin'); try { buzz(20); } catch (e) { } spUpd(); if (SPT.found.size === SPT.box.length) setTimeout(spWin, 450); return; }
  const m = document.createElement('i'); m.className = 'spmiss'; m.textContent = '✕'; m.style.left = x / SPW * 100 + '%'; m.style.top = y / SPH * 100 + '%'; host.appendChild(m); setTimeout(() => m.remove(), 700);
  sfx('hit'); SPT.miss++; SPT.left = Math.max(0, SPT.left - 5); spUpd(); if (!SPT.left) spFail(); else if (SPT.miss % 4 === 0) mnCheer('spot');
}
function spHint() { if (SPT.over || !SPT.hints) return; const i = SPT.box.findIndex((b, k) => !SPT.found.has(k)); if (i < 0) return; SPT.hints--; $('#sphn').textContent = '×' + SPT.hints; sfx('sparkle'); const e = spRing($('#spB'), SPT.box[i], 'hint'); setTimeout(() => e.remove(), 2100); }
const spStars = () => SPT.left >= SPT.T * .5 ? 3 : SPT.left >= SPT.T * .25 ? 2 : 1;
// 結束時跳出這關景點的小知識（有行程照片就一起顯示，跟其他小遊戲一樣：手機裡已經有的照片直接用，網路差就只顯示文字）
function spFactHTML(t) { const L = (typeof TRIVIA !== 'undefined' ? TRIVIA : []), ts = [].concat(t || []), m = L.filter(r => ts.includes(r[0])), pool = m.length ? m : L; if (!pool.length) return '';
  const f = pool[Math.floor(Math.random() * pool.length)], P = (typeof TRIVIA_PH !== 'undefined' && TRIVIA_PH[f[0]]) || null, ph = P ? 'photos/' + P[Math.floor(Math.random() * P.length)] + '.webp' : '';
  if (ph && typeof triviaPhoto === 'function') setTimeout(triviaPhoto, 0);
  return `<div class="spfact">${ph ? `<img class="trph" data-p="${ph}" alt="" hidden>` : ''}<small>🇮🇳 ${m.length ? '這關景點的小知識' : '印度小知識'}</small><b>${esc(f[0])}</b>${esc(f[1])}</div>`; }
async function spWin() {
  if (SPT.over) return; SPT.over = true; clearInterval(SPT.tk); sfx('win');
  const n = SPT.n, st = spStars(), last = n >= SPOT_LV.length, loc = spLocalAll(); if (!loc[n] || st > loc[n]) { loc[n] = st; spSave('dogtrip-spot', loc); }
  const d = $('#spdone');
  d.innerHTML = `<div class="spcard"><div class="spstars">${'⭐'.repeat(st)}<span>${'⭐'.repeat(3 - st)}</span></div><h2>過關！</h2><small class="spsave" id="spsave">成績上傳中…</small>
    ${spFactHTML(SPT.lv.t)}
    <div class="spbtns"><button class="spb2" data-sp="again">再玩一次</button>${last ? '<button class="spb1" data-sp="grid">選關</button>' : `<button class="spb1" data-sp="next">下一關 ›</button>`}</div><button class="spb3" data-sp="close">離開</button></div>`;
  d.hidden = false;
  try { const r = await scoreSubmit({ game: 'spot', level: n, stars: st }); const s = $('#spsave'); if (s) s.textContent = `${r.first ? '第一次過關' : r.better ? '這關星星變多了' : `這關最多 ${r.best} 顆星`}・獲得 ${r.pts} 積分`; }
  catch (e) { const s = $('#spsave'); if (s) s.textContent = e.message === 'queued' ? '📶 沒有網路，成績先存在手機裡，有網路時會自動補傳' : '成績沒上傳成功，請再玩一次'; }
}
function spFail() {
  if (SPT.over) return; SPT.over = true; clearInterval(SPT.tk); sfx('over');
  SPT.box.forEach((b, i) => { if (!SPT.found.has(i)) ['#spA', '#spB'].forEach(id => spRing($(id), b, 'show')); }); // 紅色圈圈閃 5 秒，看清楚沒找到的地方再跳結果
  setTimeout(() => { const d = $('#spdone'); if (!d) return; d.innerHTML = `<div class="spcard"><h2>時間到！</h2><p class="spgot">找到 ${SPT.found.size} / 5 個</p><p class="spsub">再玩一次會換別的地方喔</p>${spFactHTML(SPT.lv.t)}
    <div class="spbtns"><button class="spb2" data-sp="close">離開</button><button class="spb1" data-sp="again">再玩一次</button></div></div>`; d.hidden = false; }, 5000);
}
const spLocalAll = () => { try { return JSON.parse(localStorage.getItem('dogtrip-spot') || '{}') || {}; } catch (e) { return {}; } };
function spGrid() {
  clearInterval(SPT.tk); SPT.over = true; sndStop();
  const done = Object.assign({}, spLocalAll(), ((TEAM.st || {}).inv || {}).spot || {}); let next = 1; while (next <= SPOT_LV.length && done[next]) next++;
  const total = Object.values(done).reduce((a, b) => a + b, 0);
  $('#spov').innerHTML = `<div class="spw"><div class="sptop"><button class="spx" data-sp="close" aria-label="離開">✕</button><div class="sptt"><b>印度找碴・選關</b><small>已過 ${Object.keys(done).length} 關・⭐ ${total} / ${SPOT_LV.length * 3}</small></div></div>
  <div class="spgrid">${SPOT_LV.map((lv, i) => { const k = i + 1, s = done[k] || 0, lock = k > next; return `<button class="spcell${lock ? ' lock' : ''}${k === next ? ' nx' : ''}" data-sp="lv" data-l="${k}" ${lock ? 'disabled' : ''}><b>${k}</b><small>${lock ? '🔒' : esc(lv.n)}</small><span>${lock ? '' : '★'.repeat(s) + '<em>' + '★'.repeat(3 - s) + '</em>'}</span></button>`; }).join('')}</div>
  <p class="sptip">過了前一關才能玩下一關，過關過的都可以重玩</p></div>`;
  const nx = $('#spov .spcell.nx'); if (nx) setTimeout(() => nx.scrollIntoView({ block: 'center' }), 50);
}
function spClick(e) {
  const b = e.target.closest('[data-sp]'); if (!b) return; const k = b.dataset.sp;
  if (k === 'pic') return spTap(b, e);
  sfx('tap');
  if (k === 'close') return spClose();
  if (k === 'hint') return spHint();
  if (k === 'grid') return spGrid();
  if (k === 'again') return spStart(SPT.n);
  if (k === 'next') return spStart(SPT.n + 1);
  if (k === 'lv') return spStart(+b.dataset.l);
}
function spClose() { clearInterval(SPT.tk); SPT.on = false; SPT.over = true; sndStop(); const o = $('#spov'); if (o) o.remove(); document.body.classList.remove('ttlock'); teamLoad().then(teamPaint); }
window.addEventListener('resize', () => { if (SPT.on && !SPT.over && $('#spA')) { spPaint(); } });
window.spotOpen = spOpen; window.spotDbg = () => SPT;

})();
