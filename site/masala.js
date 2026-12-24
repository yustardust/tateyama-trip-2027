(()=>{
/* ================= 和菓子消消樂（第一次玩才下載） ================= */
const MC = 7, MR = 8, CS = 60, MAXT = 6;
const MCOL = ['#F08AA8', '#E8A83A', '#6AA84A', '#7A2E36', '#F4F0E6', '#B07A3E'];
const MNAME = ['櫻餅', '栗子', '抹茶', '羊羹', '大福', '仙貝'];
// ---- 和菓子圖案（原創向量） ----
function ico(g, t, x, y, s, sp) {
  g.save(); g.translate(x, y); g.scale(s / 50, s / 50);
  const E = (x, y, rx, ry, c, r = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, r, 0, 7); g.fill(); };
  if (t === 0) { // 櫻餅：粉紅色的麻糬，下半包著鹽漬櫻葉
    E(0, 4, 18, 14, '#F08AA8'); E(-5, -2, 7, 4, 'rgba(255,255,255,.45)', -.3);
    g.fillStyle = '#5E9A4A'; g.beginPath(); g.moveTo(-20, 6); g.quadraticCurveTo(-6, 24, 20, 8); g.quadraticCurveTo(8, 14, 0, 12); g.quadraticCurveTo(-10, 12, -20, 6); g.fill();
    g.strokeStyle = '#8AC070'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-16, 8); g.quadraticCurveTo(0, 18, 16, 9); g.stroke(); for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 6, 13 + Math.abs(i) * -1); g.lineTo(i * 6 + 3, 10 - Math.abs(i)); g.stroke(); }
    g.fillStyle = '#E8507A'; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 - Math.PI / 2; E(Math.cos(a) * 3, -7 + Math.sin(a) * 3, 2.2, 1.4, '#FFD0DC', a); } E(0, -7, 1.2, 1.2, '#E8507A'); }
  else if (t === 1) { // 栗子：光亮的栗子殼，下面一圈淺色的屁股
    g.fillStyle = '#8A4A1E'; g.beginPath(); g.moveTo(0, -20); g.bezierCurveTo(10, -16, 19, -2, 17, 8); g.bezierCurveTo(15, 18, -15, 18, -17, 8); g.bezierCurveTo(-19, -2, -10, -16, 0, -20); g.fill();
    g.fillStyle = '#B86A2E'; g.beginPath(); g.moveTo(0, -18); g.bezierCurveTo(8, -14, 15, -2, 13, 6); g.lineTo(-13, 6); g.bezierCurveTo(-15, -2, -8, -14, 0, -18); g.fill();
    g.fillStyle = '#E8C47A'; g.beginPath(); g.moveTo(-17, 8); g.bezierCurveTo(-15, 18, 15, 18, 17, 8); g.quadraticCurveTo(0, 4, -17, 8); g.fill(); g.fillStyle = 'rgba(160,110,50,.5)'; for (let i = 0; i < 8; i++) g.fillRect(-12 + i * 3.4, 10 + (i % 2) * 2, 1.2, 1.2);
    E(-6, -9, 3.5, 6, 'rgba(255,255,255,.4)', .4); g.fillStyle = '#5A2E12'; g.beginPath(); g.moveTo(-2, -19); g.lineTo(0, -24); g.lineTo(2, -19); g.fill(); }
  else if (t === 2) { // 抹茶：黑色茶碗裡綠綠的抹茶泡沫，旁邊一支茶筅
    g.fillStyle = '#2E2A2A'; g.beginPath(); g.moveTo(-19, -4); g.quadraticCurveTo(-18, 18, 0, 18); g.quadraticCurveTo(18, 18, 19, -4); g.closePath(); g.fill(); g.fillStyle = '#4A4442'; g.fillRect(-7, 16, 14, 4);
    g.fillStyle = 'rgba(200,190,170,.35)'; g.beginPath(); g.moveTo(-14, 2); g.quadraticCurveTo(-12, 12, -4, 15); g.lineTo(-6, 15); g.quadraticCurveTo(-14, 12, -16, 2); g.fill();
    E(0, -4, 19, 6, '#6AA84A'); E(0, -4, 15, 4.4, '#8CC460'); for (let i = 0; i < 9; i++) E(-10 + (i * 7 % 20), -5 + (i % 3) * 1.3, 1.4, .9, '#C8E89A'); }
  else if (t === 3) { // 羊羹：深紅豆色的長方塊，切面光亮，上面有金箔
    g.fillStyle = '#4E1A20'; g.beginPath(); g.moveTo(-16, -8); g.lineTo(8, -16); g.lineTo(20, -10); g.lineTo(-4, -2); g.closePath(); g.fill();
    g.fillStyle = '#7A2E36'; g.beginPath(); g.moveTo(-16, -8); g.lineTo(-4, -2); g.lineTo(-4, 18); g.lineTo(-16, 12); g.closePath(); g.fill();
    g.fillStyle = '#5E222A'; g.beginPath(); g.moveTo(-4, -2); g.lineTo(20, -10); g.lineTo(20, 10); g.lineTo(-4, 18); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.moveTo(-14, -6); g.lineTo(-6, -2); g.lineTo(-6, 4); g.lineTo(-14, 0); g.closePath(); g.fill();
    g.fillStyle = '#F2C84A'; g.beginPath(); g.moveTo(4, -11); g.lineTo(9, -13); g.lineTo(11, -10); g.lineTo(6, -8); g.closePath(); g.fill(); g.fillRect(12, -12, 2, 1.4); }
  else if (t === 4) { // 大福：白色圓滾滾的麻糬，撒著粉、透出一點紅豆
    E(0, 3, 19, 15, '#E2DCCF'); E(0, 1, 18, 14, '#FBF8F2'); E(4, 5, 7, 4, 'rgba(160,80,90,.22)'); E(-6, -5, 6, 3.5, 'rgba(255,255,255,.9)', -.3);
    g.fillStyle = 'rgba(200,190,170,.6)'; for (let i = 0; i < 12; i++) g.fillRect(-13 + (i * 11 % 26), -8 + (i * 7 % 18), 1.2, 1.2); }
  else if (t === 5) { // 仙貝：烤得焦香的圓仙貝，包一片海苔
    E(0, 0, 19, 19, '#8A5A2A'); E(0, 0, 17, 17, '#C8904E'); g.fillStyle = 'rgba(110,60,20,.4)'; for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 4 + (i * 5 % 12); g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, 1.3, 0, 7); g.fill(); }
    g.fillStyle = '#1E2A22'; g.beginPath(); g.moveTo(-8, -19); g.lineTo(8, -19); g.quadraticCurveTo(10, 0, 8, 19); g.lineTo(-8, 19); g.quadraticCurveTo(-10, 0, -8, -19); g.fill(); g.fillStyle = 'rgba(120,160,120,.25)'; g.fillRect(-6, -16, 2, 30);
    E(-12, -8, 3, 5, 'rgba(255,240,200,.3)', .3); }
  if (sp === 'line') { g.strokeStyle = 'rgba(242,200,74,.95)'; g.lineWidth = 3; for (const yy of [-21, 21]) { g.beginPath(); for (let x = -22; x <= 22; x += 2) g.lineTo(x, yy + Math.sin(x * .5) * 2); g.stroke(); } }
  g.restore();
}
// 和菓子禮盒：黑漆盒子打開，六格裡各放一種
function sbox(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s / 50, s / 50); g.fillStyle = '#1E1A1C'; g.beginPath(); g.roundRect(-22, -20, 44, 40, 5); g.fill(); g.strokeStyle = '#D8A83E'; g.lineWidth = 1.6; g.strokeRect(-19, -17, 38, 34);
  MCOL.forEach((c, i) => { const cx = -12 + (i % 3) * 12, cy = -7 + Math.floor(i / 3) * 14; g.fillStyle = '#3A2A22'; g.fillRect(cx - 5.5, cy - 5.5, 11, 11); g.fillStyle = c; g.beginPath(); g.arc(cx, cy, 4.2, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(cx - 1.4, cy - 1.4, 1.2, 0, 7); g.fill(); }); g.restore(); }
const pieceDraw = (g, p, x, y, s) => p.s === 'box' ? sbox(g, x, y, s) : ico(g, p.t, x, y, s, p.s);

/* ---- 50 關：主題、盤面形狀、目標、步數 ---- */
const MM_TH = [['幫東茶屋街的茶屋配一盒和菓子', '東茶屋街'], ['金箔屋的金箔點心', '金箔'], ['宮川朝市的點心攤', '宮川朝市'], ['兼六園茶屋的抹茶套餐', '兼六園'], ['白川鄉農家的下午茶', '合掌造'], ['黑部水壩的點心時間', '黑部水壩'], ['富山灣的白蝦仙貝', '白蝦'], ['名古屋車站的伴手禮', '蝦仙貝'], ['上高地河童橋邊的野餐', '上高地'], ['雪之大谷的熱甜酒配點心', '雪之大谷'], ['近江町市場的早餐', '近江町市場'], ['飛驒高山老街散步', '飛驒高山']];
const MM_MASK = [
  null,
  ['.xxxxx.', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', '.xxxxx.'],
  ['xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxx.xxx', 'xxx.xxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx'],
  ['..xxx..', '.xxxxx.', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..'],
  ['xxxxxxx', 'xxxxxxx', '.xxxxx.', 'xxxxxxx', 'xxxxxxx', '.xxxxx.', 'xxxxxxx', 'xxxxxxx'],
  ['xx.x.xx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xx.x.xx'],
  ['xxxxxxx', 'x.xxx.x', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx', 'x.xxx.x', 'xxxxxxx'],
];
function mmRand(seed) { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
const MM_LV = [...Array(50)].map((_, i) => { const n = i + 1, rnd = mmRand(n * 7 + 3), T = n <= 8 ? 5 : 6, k = n <= 6 ? 1 : n <= 22 ? 2 : 3;
  const types = []; while (types.length < k) { const t = Math.floor(rnd() * T); if (!types.includes(t)) types.push(t); }
  const c = k === 1 ? 10 + Math.floor(n * .8) : k === 2 ? 8 + Math.floor(n * .32) : 7 + Math.floor((n - 22) * .3);
  const moves = Math.round(c * (k === 1 ? 1.05 : k === 2 ? 1.2 : 1.35)) + Math.max(2, 8 - Math.floor(n / 7));
  const mask = n <= 7 ? null : MM_MASK[(n - 7) % MM_MASK.length]; const th = MM_TH[i % MM_TH.length];
  return { n, T, goals: types.map(t => [t, c]), moves, mask, name: th[0], topic: th[1] }; });

/* ---- 遊戲狀態 ---- */
const MM = { on: false };
const mmWait = ms => MM.fast ? Promise.resolve() : new Promise(r => setTimeout(r, ms));
const ok = (r, c) => r >= 0 && c >= 0 && r < MR && c < MC && (!MM.L.mask || MM.L.mask[r][c] === 'x');
const rt = () => Math.floor(Math.random() * MM.L.T);
let FX = [], DY = [], BEAM = [], WAVE = [], FLT = [];
function findM() { const B = MM.B, m = new Set(), runs = [];
  for (let r = 0; r < MR; r++) { let c = 0; while (c < MC) { const p = B[r][c], t = p ? p.t : -1; let e = c + 1; while (t >= 0 && e < MC && B[r][e] && B[r][e].t === t) e++; if (t >= 0 && e - c >= 3) { runs.push({ len: e - c, cells: [...Array(e - c)].map((_, i) => [r, c + i]) }); for (let i = c; i < e; i++) m.add(r + ',' + i); } c = e; } }
  for (let c = 0; c < MC; c++) { let r = 0; while (r < MR) { const p = B[r][c], t = p ? p.t : -1; let e = r + 1; while (t >= 0 && e < MR && B[e][c] && B[e][c].t === t) e++; if (t >= 0 && e - r >= 3) { runs.push({ len: e - r, cells: [...Array(e - r)].map((_, i) => [r + i, c]) }); for (let i = r; i < e; i++) m.add(i + ',' + c); } r = e; } }
  return { m, runs }; }
function moves() { const B = MM.B, Lm = []; for (let r = 0; r < MR; r++) for (let c = 0; c < MC; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) { const r2 = r + dr, c2 = c + dc; if (!ok(r, c) || !ok(r2, c2)) continue; const a = B[r][c], b = B[r2][c2]; if (!a || !b) continue;
  if (a.s === 'box' || b.s === 'box') { Lm.push([[r, c], [r2, c2]]); continue; } B[r][c] = b; B[r2][c2] = a; const hit = findM(); B[r][c] = a; B[r2][c2] = b; if (hit.m.size) Lm.push([[r, c], [r2, c2], hit.m]); } return Lm; }
function reshuffle() { for (let k = 0; k < 300; k++) { for (let r = 0; r < MR; r++) for (let c = 0; c < MC; c++) if (MM.B[r][c] && !MM.B[r][c].s) MM.B[r][c].t = rt(); if (!findM().m.size && moves().length) return; } }
function mmBoard() { const B = []; for (let r = 0; r < MR; r++) { B[r] = []; for (let c = 0; c < MC; c++) B[r][c] = ok(r, c) ? { t: 0, y: r, s: null } : null; } MM.B = B;
  for (let r = 0; r < MR; r++) for (let c = 0; c < MC; c++) if (B[r][c]) { let t; do t = rt(); while ((c > 1 && B[r][c - 1] && B[r][c - 2] && B[r][c - 1].t === t && B[r][c - 2].t === t) || (r > 1 && B[r - 1][c] && B[r - 2][c] && B[r - 1][c].t === t && B[r - 2][c].t === t)); B[r][c].t = t; }
  if (!moves().length) reshuffle(); }
function gravity() { const B = MM.B; for (let c = 0; c < MC; c++) { const rows = []; for (let r = 0; r < MR; r++) if (ok(r, c)) rows.push(r); const ps = rows.map(r => B[r][c]).filter(Boolean); const miss = rows.length - ps.length;
  rows.forEach((r, i) => { if (i < miss) B[r][c] = { t: rt(), y: rows[0] - (miss - i) - .2, s: null }; else B[r][c] = ps[i - miss]; }); } }
async function fall() { if (MM.fast) { for (let r = 0; r < MR; r++) for (let c = 0; c < MC; c++) if (MM.B[r][c]) MM.B[r][c].y = r; return; }
  for (let k = 0; k < 9; k++) { for (let r = 0; r < MR; r++) for (let c = 0; c < MC; c++) { const p = MM.B[r][c]; if (p) p.y += (r - p.y) * .45; } draw(); await mmWait(22); }
  for (let r = 0; r < MR; r++) for (let c = 0; c < MC; c++) if (MM.B[r][c]) MM.B[r][c].y = r; draw(); }
function burst(r, c, t) { if (MM.fast) return; const x = c * CS + CS / 2, y = r * CS + CS / 2, col = MCOL[Math.max(0, t)] || '#F2B705';
  for (let i = 0; i < 14; i++) { const a = Math.random() * 6.28, v = 90 + Math.random() * 170; FX.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, life: .6 + Math.random() * .35, age: 0, col, r: 3.5 + Math.random() * 3.5, sq: Math.random() < .5 }); }
  for (let i = 0; i < 3; i++) FX.push({ x: x + (Math.random() - .5) * 34, y: y + (Math.random() - .5) * 34, vx: 0, vy: -24, life: .6, age: 0, col: i ? '#FFE27A' : '#FFFFFF', r: 7 + Math.random() * 4, star: 1 }); }
function kill(r, c) { const p = MM.B[r][c]; if (!p) return; if (!MM.fast) DY.push({ p, x: c * CS + CS / 2, y: r * CS + CS / 2, age: 0 }); burst(r, c, p.t); const gi = MM.got.findIndex(g => g[0] === p.t); if (gi >= 0) MM.got[gi][1]++; MM.B[r][c] = null; }
async function resolve(chain = 0) {
  const { m, runs } = findM(); if (!m.size) return;
  const keep = []; runs.forEach(rn => { if (rn.len >= 5) keep.push([rn.cells[2], 'box', -1]); else if (rn.len === 4) keep.push([rn.cells[1], 'line', MM.B[rn.cells[1][0]][rn.cells[1][1]].t]); });
  const lines = new Set(); let grow = true; while (grow) { grow = false; [...m].forEach(k => { const [r, c] = k.split(',').map(Number), p = MM.B[r][c]; if (p && p.s === 'line' && !lines.has(r)) { lines.add(r); grow = true; if (!MM.fast) BEAM.push({ r, age: 0 }); for (let i = 0; i < MC; i++) if (MM.B[r][i]) m.add(r + ',' + i); } }); }
  const add = 60 * (chain + 1); if (!MM.fast) runs.forEach(rn => { const [r, c] = rn.cells[Math.floor(rn.len / 2)]; FLT.push({ x: c * CS + CS / 2, y: r * CS + CS / 2, t: '+' + rn.len * add, age: 0 }); });
  m.forEach(k => { const [r, c] = k.split(',').map(Number); kill(r, c); });
  keep.forEach(([[r, c], s, t]) => { MM.B[r][c] = { t, y: r, s }; });
  MM.sc += m.size * add; if (!MM.fast) { sfx(lines.size ? 'power' : 'pop'); if (chain) mmPop(['好吃！', '超好吃！', '和菓子職人！'][Math.min(2, chain - 1)]); if (keep.length) setTimeout(() => sfx('sparkle'), 120); }
  hud(); draw(); await mmWait(300); gravity(); await fall(); await resolve(chain + 1);
}
async function ensureMove() { if (moves().length) return; await mmWait(300); mmPop('重新排一下～'); reshuffle(); draw(); }
async function swap(a, b) {
  act(); MM.busy = true; const B = MM.B, [r1, c1] = a, [r2, c2] = b, pa = B[r1][c1], pb = B[r2][c2];
  if (!pa || !pb) { MM.busy = false; return; }
  if (pa.s === 'box' || pb.s === 'box') { const other = pa.s === 'box' ? pb : pa, bx = pa.s === 'box' ? a : b, all = other.s === 'box'; MM.mv--; if (!MM.fast) { WAVE.push({ x: bx[1] * CS + CS / 2, y: bx[0] * CS + CS / 2, age: 0 }); sfx('power'); mmPop('和菓子禮盒全開！'); }
    let n = 0; for (let r = 0; r < MR; r++) for (let c = 0; c < MC; c++) if (B[r][c] && (all || B[r][c].t === other.t)) { kill(r, c); n++; } kill(bx[0], bx[1]); MM.sc += n * 120; hud(); draw(); await mmWait(420);
    gravity(); await fall(); await resolve(1); await ensureMove(); MM.busy = false; MM.lastAct = performance.now(); return endCheck(); }
  B[r1][c1] = pb; B[r2][c2] = pa; pa.y = r2; pb.y = r1; draw(); await mmWait(140);
  if (!findM().m.size) { B[r1][c1] = pa; B[r2][c2] = pb; pa.y = r1; pb.y = r2; draw(); if (!MM.fast) sfx('hit'); MM.busy = false; return; }
  MM.mv--; hud(); await resolve(); await ensureMove(); MM.busy = false; MM.lastAct = performance.now(); endCheck();
}
const goalsDone = () => MM.got.every(([t, n], i) => n >= MM.L.goals[i][1]);
function endCheck() { if (MM.over) return; if (goalsDone()) return mmWin(); if (MM.mv <= 0) return mmFail(); if (MM.mv === 3 && !MM.fast) mnCheer('masala'); }
const mmStars = () => { const f = MM.mv / MM.L.moves; return f >= .3 ? 3 : f >= .1 ? 2 : 1; };

/* ---- 畫面 ---- */
let G = null, lastT = 0;
function star(x, y, r, col) { G.fillStyle = col; G.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .35 : r; G.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } G.fill(); }
function drawBoard() { const g = G, B = MM.B; if (!g) return; g.clearRect(0, 0, MC * CS, MR * CS);
  for (let r = 0; r < MR; r++) for (let c = 0; c < MC; c++) if (ok(r, c)) { g.fillStyle = (r + c) % 2 ? 'rgba(255,248,230,.92)' : 'rgba(255,240,210,.92)'; g.beginPath(); g.roundRect(c * CS + 2, r * CS + 2, CS - 4, CS - 4, 10); g.fill(); }
  if (MM.hint) { const k = (performance.now() - MM.hint.t0) / 1000, gl = .65 + .3 * Math.sin(k * 6); MM.hint.m.slice(0, 2).forEach(([r, c]) => { g.save(); g.globalAlpha = gl; g.fillStyle = '#FFE27A'; g.shadowColor = '#F2B705'; g.shadowBlur = 16; g.beginPath(); g.roundRect(c * CS + 2, r * CS + 2, CS - 4, CS - 4, 10); g.fill(); g.shadowBlur = 0; g.strokeStyle = '#F2B705'; g.lineWidth = 3; g.stroke(); g.restore(); }); }
  for (let r = 0; r < MR; r++) for (let c = 0; c < MC; c++) { const p = B[r][c]; if (!p) continue; let x = c * CS + CS / 2, y = p.y * CS + CS / 2, s = 44; const isSel = MM.sel && MM.sel[0] === r && MM.sel[1] === c;
    if (isSel) { s = 50; g.fillStyle = 'rgba(242,183,5,.35)'; g.beginPath(); g.roundRect(c * CS + 2, r * CS + 2, CS - 4, CS - 4, 10); g.fill(); }
    if (MM.hint) { const i = MM.hint.m.slice(0, 2).findIndex(([a, b]) => a === r && b === c); if (i >= 0) { const o = MM.hint.m[1 - i], k = (performance.now() - MM.hint.t0) / 1000, w = Math.sin(k * 9) * 3.5 * (Math.sin(k * 3) > 0 ? 1 : .3); x += (o[1] - c) * w; y += (o[0] - r) * w; s = 46 + Math.sin(k * 6) * 2; } }
    if (y > -CS) pieceDraw(g, p, x, y, s); } }
function fxDraw(dt) { const g = G; if (!g) return;
  DY = DY.filter(d => (d.age += dt) < .38); DY.forEach(d => { const k = d.age / .38, sc = k < .35 ? 1 + k / .35 * .3 : 1.3 * (1 - (k - .35) / .65);
    g.save(); g.globalAlpha = 1 - Math.max(0, k - .6) / .4; const gl = g.createRadialGradient(d.x, d.y, 4, d.x, d.y, 34 * sc + 2); gl.addColorStop(0, 'rgba(255,255,240,1)'); gl.addColorStop(.6, 'rgba(255,236,170,.8)'); gl.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = gl; g.beginPath(); g.arc(d.x, d.y, 34 * sc + 2, 0, 7); g.fill(); g.restore();
    pieceDraw(g, d.p, d.x, d.y, 44 * Math.max(.01, sc)); });
  BEAM = BEAM.filter(b => (b.age += dt) < .4); BEAM.forEach(b => { const k = b.age / .4, h = CS * (1 - k) * .9, y0 = b.r * CS + CS / 2; g.save(); g.globalAlpha = 1 - k; const gr = g.createLinearGradient(0, y0 - h / 2, 0, y0 + h / 2); gr.addColorStop(0, 'rgba(255,140,40,0)'); gr.addColorStop(.5, 'rgba(255,230,150,1)'); gr.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = gr; g.fillRect(0, y0 - h / 2, MC * CS, Math.max(1, h)); g.restore(); });
  WAVE = WAVE.filter(w => (w.age += dt) < .6); WAVE.forEach(w => { const k = w.age / .6; g.save(); g.globalAlpha = 1 - k; g.strokeStyle = '#FFE08A'; g.lineWidth = 10 * (1 - k) + 2; g.beginPath(); g.arc(w.x, w.y, 20 + k * 260, 0, 7); g.stroke(); g.restore(); });
  FX = FX.filter(f => (f.age += dt) < f.life); FX.forEach(f => { f.x += f.vx * dt; f.y += f.vy * dt; if (!f.star) f.vy += 420 * dt; g.save(); g.globalAlpha = 1 - f.age / f.life;
    if (f.star) star(f.x, f.y, f.r * (1 + f.age * 2), f.col); else if (f.sq) { g.translate(f.x, f.y); g.rotate(f.age * 8); g.fillStyle = f.col; g.fillRect(-f.r, -f.r, f.r * 2, f.r * 2); } else { g.fillStyle = f.col; g.beginPath(); g.arc(f.x, f.y, f.r, 0, 7); g.fill(); } g.restore(); });
  FLT = FLT.filter(f => (f.age += dt) < .8); FLT.forEach(f => { const k = f.age / .8; g.save(); g.globalAlpha = 1 - Math.max(0, k - .5) * 2; g.font = '900 20px sans-serif'; g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = '#fff'; g.strokeText(f.t, f.x, f.y - k * 30); g.fillStyle = '#B8325E'; g.fillText(f.t, f.x, f.y - k * 30); g.restore(); }); }
function draw() { if (MM.fast) return; drawBoard(); fxDraw(0); }
function loop(t) { if (!MM.on) return; const dt = Math.min(.05, (t - (lastT || t)) / 1000); lastT = t; hintTick(t);
  if (FX.length || DY.length || BEAM.length || WAVE.length || FLT.length || MM.busy || MM.hint) { drawBoard(); fxDraw(dt); } requestAnimationFrame(loop); }
// 20 秒沒動作：隨機提示一處可以消的地方
const act = () => { MM.lastAct = performance.now(); if (MM.hint) { MM.hint = null; draw(); } };
function hintTick(now) { if (MM.hint || MM.busy || MM.over || MM.eating || document.hidden || now - MM.lastAct < 20000) return; const Lm = moves(); if (!Lm.length) return; MM.hint = { m: Lm[Math.floor(Math.random() * Lm.length)], t0: now }; }
function mmPop(t) { const p = $('#mmpop'); if (!p) return; p.textContent = t; p.classList.remove('go'); void p.offsetWidth; p.classList.add('go'); }
function goalIco(t) { const c = document.createElement('canvas'); c.width = c.height = 52; ico(c.getContext('2d'), t, 26, 26, 46); return c.toDataURL(); }
function hud() { if (MM.fast) return; const mv = $('#mmmv'); if (!mv) return; mv.textContent = MM.mv; $('#mmsc').textContent = MM.sc.toLocaleString();
  MM.got.forEach(([t, n], i) => { const left = Math.max(0, MM.L.goals[i][1] - n), el = $('#mmg' + i); if (!el) return; el.querySelector('i').textContent = left ? '×' + left : '✓'; el.classList.toggle('ok', !left); });
  const st = mmStars(); document.querySelectorAll('#mmst span').forEach((s, i) => s.classList.toggle('off', i >= st)); }

/* ---- 開始、結束 ---- */
const mmLocal = () => { try { return JSON.parse(localStorage.getItem('dogtrip-masala') || '{}') || {}; } catch (e) { return {}; } };
const mmDone = () => { const l = mmLocal(), s = ((TEAM.st || {}).inv || {}).masala || {}; Object.keys(s).forEach(k => { l[k] = Math.max(l[k] || 0, s[k]); }); return l; };
function mmOpen(n) { if (MM.on) return; MM.on = true; const ov = document.createElement('div'); ov.className = 'spov mmov'; ov.id = 'mmov'; document.body.appendChild(ov); document.body.classList.add('ttlock'); ov.addEventListener('click', mmClick); mmBind(ov); if (n === 'grid') mmGrid(); else mmStart(n); requestAnimationFrame(loop); }
function mmStart(n) {
  const L = MM_LV[n - 1]; if (!L) return mmGrid(); FX = []; DY = []; BEAM = []; WAVE = []; FLT = [];
  Object.assign(MM, { n, L, mv: L.moves, sc: 0, got: L.goals.map(([t]) => [t, 0]), busy: false, over: false, pause: false, sel: null, hint: null, eats: 2, shuf: 1, eatMode: false, eating: false, bought: 0, lastAct: performance.now() }); mmBoard();
  $('#mmov').innerHTML = `<div class="spw">
  <div class="sptop"><button class="spx" data-mm="close" aria-label="離開">✕</button><div class="sptt"><b>和菓子消消樂・第 ${n} 關</b><small>${esc(L.name)}</small></div>${sndBtn('mmsnd')}<div class="mmmv"><small>剩下步數</small><b id="mmmv">${L.moves}</b></div></div>
  <div class="mmgoal"><span>目標</span>${L.goals.map(([t, c], i) => `<div class="mmgi" id="mmg${i}"><img src="${goalIco(t)}" alt="${MNAME[t]}"><i>×${c}</i></div>`).join('')}<div class="mmsc"><span id="mmst"><span>⭐</span><span>⭐</span><span>⭐</span></span>分數 <b id="mmsc">0</b></div></div>
  <div class="mmtray"><canvas id="mmbd"></canvas><div class="mmpop" id="mmpop"></div><div class="mmeata" id="mmeata"></div></div>
  <div class="mmboost"><button data-mm="eat" id="mmeat">狗狗吃掉<small>還能吃 2 次</small></button><button data-mm="shuf" id="mmshuf">洗牌<small>每關 1 次</small></button></div>
  <p class="sptip" id="mmtip">滑動或點兩個相鄰的和菓子交換，連成 3 個就消掉・4 個變「金箔直線」・5 個變「和菓子禮盒」・剩下的步數越多，星星越多</p></div><div class="spdone" id="mmdone" hidden></div>`;
  const cv = $('#mmbd'), dpr = Math.min(3, devicePixelRatio || 1); cv.width = MC * CS * dpr; cv.height = MR * CS * dpr; G = cv.getContext('2d'); G.scale(dpr, dpr);
  hud(); draw(); sndGame(MM, 'masala', () => !MM.over);
}
function mmWin() { MM.over = true; MM.hint = null; if (MM.fast) return; const n = MM.n, st = mmStars(), last = n >= MM_LV.length, loc = mmLocal(); if (!loc[n] || st > loc[n]) { loc[n] = st; try { localStorage.setItem('dogtrip-masala', JSON.stringify(loc)); } catch (e) { } }
  sfx('win');
  setTimeout(async () => { const d = $('#mmdone'); if (!d) return; d.innerHTML = `<div class="spcard"><div class="spstars">${'⭐'.repeat(st)}<span>${'⭐'.repeat(3 - st)}</span></div><h2>和菓子做好了！</h2><small class="spsave" id="mmsave">成績上傳中…</small>${mmFactHTML(MM.L.topic)}
    <div class="spbtns"><button class="spb2" data-mm="again">再玩一次</button>${last ? '<button class="spb1" data-mm="grid">選關</button>' : '<button class="spb1" data-mm="next">下一關 ›</button>'}</div><button class="spb3" data-mm="close">離開</button></div>`; d.hidden = false;
    try { const r = await scoreSubmit({ game: 'masala', level: n, stars: st }); const s = $('#mmsave'); if (s) s.textContent = `${r.first ? '第一次過關' : r.better ? '這關星星變多了' : `這關最多 ${r.best} 顆星`}・獲得 ${r.pts} 積分`; }
    catch (e) { const s = $('#mmsave'); if (s) s.textContent = e.message === 'queued' ? '📶 沒有網路，成績先存在手機裡，有網路時會自動補傳' : '成績沒上傳成功，請再玩一次'; } }, 700);
}
function mmFail() { MM.over = true; MM.hint = null; if (MM.fast) return; sfx('over');
  const left = MM.got.map(([t, n], i) => Math.max(0, MM.L.goals[i][1] - n) ? `${MNAME[t]}還差 ${MM.L.goals[i][1] - n} 個` : '').filter(Boolean).join('、');
  setTimeout(() => { const d = $('#mmdone'); if (!d) return; d.innerHTML = `<div class="spcard"><h2>步數用完了！</h2><p class="spsub">${left}</p>${MM.bought ? '' : `<button class="spb1 mmbuy" data-mm="buy">🪙 30 金幣買 5 步，繼續玩</button>`}${mmFactHTML(MM.L.topic)}
    <div class="spbtns"><button class="spb2" data-mm="close">離開</button><button class="spb1" data-mm="again">再玩一次</button></div></div>`; d.hidden = false; }, 600); }
function mmFactHTML(t) { const Lt = typeof TRIVIA !== 'undefined' ? TRIVIA : [], m = Lt.filter(r => r[0] === t), pool = m.length ? m : Lt; if (!pool.length) return ''; const f = pool[Math.floor(Math.random() * pool.length)], P = (typeof TRIVIA_PH !== 'undefined' && TRIVIA_PH[f[0]]) || null, ph = P ? 'photos/' + P[Math.floor(Math.random() * P.length)] + '.webp' : '';
  if (ph && typeof triviaPhoto === 'function') setTimeout(triviaPhoto, 0); return `<div class="spfact">${ph ? `<img class="trph" data-p="${ph}" alt="" hidden>` : ''}<small>🗻 北陸小知識</small><b>${esc(f[0])}</b>${esc(f[1])}</div>`; }
async function mmBuy(btn) { btn.disabled = true; btn.textContent = '購買中…';
  try { await api('mmbuy', {}); MM.bought = 1; MM.mv += 5; MM.over = false; $('#mmdone').hidden = true; sfx('coin'); hud(); sndGame(MM, 'masala', () => !MM.over); mmPop('多 5 步，加油！'); }
  catch (e) { btn.disabled = false; btn.textContent = '🪙 30 金幣買 5 步，繼續玩'; tToast(ERRMSG[e.message] || '沒買成功，請再試一次'); } }
function mmGrid() { MM.over = true; MM.hint = null; sndStop(); const done = mmDone(); let next = 1; while (next <= MM_LV.length && done[next]) next++; const total = Object.values(done).reduce((a, b) => a + b, 0);
  $('#mmov').innerHTML = `<div class="spw"><div class="sptop"><button class="spx" data-mm="close" aria-label="離開">✕</button><div class="sptt"><b>和菓子消消樂・選關</b><small>已過 ${Object.keys(done).length} 關・⭐ ${total} / ${MM_LV.length * 3}</small></div></div>
  <div class="spgrid">${MM_LV.map((L, i) => { const k = i + 1, s = done[k] || 0, lock = k > next; return `<button class="spcell${lock ? ' lock' : ''}${k === next ? ' nx' : ''}" data-mm="lv" data-l="${k}" ${lock ? 'disabled' : ''}><b>${k}</b><small>${lock ? '🔒' : L.goals.map(([t]) => MNAME[t]).join('・')}</small><span>${lock ? '' : '★'.repeat(s) + '<em>' + '★'.repeat(3 - s) + '</em>'}</span></button>`; }).join('')}</div>
  <p class="sptip">過了前一關才能玩下一關，過關過的都可以重玩</p></div>`; const nx = $('#mmov .spcell.nx'); if (nx) setTimeout(() => nx.scrollIntoView({ block: 'center' }), 50); }
function setEat(on) { MM.eatMode = on; const b = $('#mmeat'); if (b) b.classList.toggle('on', on); const ov = $('#mmov'); if (ov) ov.classList.toggle('eatmode', on); const tp = $('#mmtip'); if (tp) tp.textContent = on ? '點一個和菓子，狗狗會跑過來把它吃掉（再按一次「狗狗吃掉」取消）' : '滑動或點兩個相鄰的和菓子交換，連成 3 個就消掉・4 個變「金箔直線」・5 個變「和菓子禮盒」・剩下的步數越多，星星越多'; }
function mmClick(e) { const b = e.target.closest('[data-mm]'); if (!b) return; const k = b.dataset.mm; sfx('tap'); act();
  if (k === 'close') return mmClose(); if (k === 'grid') return mmGrid(); if (k === 'again') return mmStart(MM.n); if (k === 'next') return mmStart(MM.n + 1); if (k === 'lv') return mmStart(+b.dataset.l); if (k === 'buy') return mmBuy(b);
  if (k === 'eat') { if (MM.busy || MM.over || MM.eats < 1) return; return setEat(!MM.eatMode); }
  if (k === 'shuf') { if (MM.busy || MM.over || MM.shuf < 1) return; MM.shuf = 0; reshuffle(); draw(); sfx('sparkle'); b.querySelector('small').textContent = '已經用過了'; b.disabled = true; } }
// 狗狗吃掉：自己的狗狗跑過來咬三口吃光，再開心地跑走（跟合合樂一樣）
async function eatCell(r, c) {
  const p = MM.B[r][c]; if (!p) return; MM.busy = true; MM.eating = true; MM.eats--; setEat(false); const bm = $('#mmeat'); bm.querySelector('small').textContent = MM.eats ? `還能吃 ${MM.eats} 次` : '吃飽了'; if (!MM.eats) bm.disabled = true;
  const lay = $('#mmeata'), cv = $('#mmbd'), W = cv.clientWidth, cs = W / MC, fx = (c + .5) * cs, fy = (r + .5) * cs, fromL = c < MC / 2, me = mine(), spE = dogSprite(me ? me.dog : 'shiba', 'a'), sz = cs * 1.9, dh = Math.round(sz * spE.h / spE.w);
  const fc = document.createElement('canvas'); fc.width = fc.height = cs * 2; const fg = fc.getContext('2d'); fg.scale(2, 2); pieceDraw(fg, p, cs / 2, cs / 2, cs * .8);
  fc.className = 'mmfood'; fc.style.cssText = `left:${fx}px;top:${fy}px;width:${cs}px;height:${cs}px`; lay.appendChild(fc); const gi = MM.got.findIndex(g => g[0] === p.t); if (gi >= 0) MM.got[gi][1]++; MM.B[r][c] = null; draw(); hud();
  const d = document.createElement('span'); d.className = 'mgdog' + (fromL ? '' : ' r'); d.style.cssText = `--x:${fx + (fromL ? -1 : 1) * sz * .5}px;--y:${fy - dh * .1}px;--sx:${fromL ? -sz : W + sz}px;width:${sz}px;height:${dh}px`; d.innerHTML = `<img src="${spE.cv.toDataURL()}" alt="">`; lay.appendChild(d);
  requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('in'))); sfx('woof');
  for (const n of [1, 2, 3]) { await mmWait(n === 1 ? 420 : 280); d.classList.remove('chomp'); void d.offsetWidth; d.classList.add('chomp'); fc.dataset.b = n; sfx('eat'); try { buzz(12); } catch (e) { }
    for (let i = 0; i < 5; i++) { const k = document.createElement('i'); k.className = 'mmcrumb'; k.style.cssText = `left:${fx}px;top:${fy}px;background:${MCOL[Math.max(0, p.t)]};--dx:${(Math.random() - .5) * 60}px;--dy:${-10 - Math.random() * 30}px`; lay.appendChild(k); setTimeout(() => k.remove(), 650); } }
  await mmWait(170); fc.classList.add('gone'); d.classList.add('happy'); const y = document.createElement('span'); y.className = 'mgyum'; y.style.left = fx + 'px'; y.style.top = (fy - dh * .7) + 'px'; y.textContent = ['好吃！', '嚼嚼嚼～', '吃光光！'][MM.eats % 3]; lay.appendChild(y);
  await mmWait(600); d.classList.add('out'); await mmWait(400); lay.innerHTML = ''; MM.eating = false;
  gravity(); await fall(); await resolve(); await ensureMove(); MM.busy = false; MM.lastAct = performance.now(); endCheck(); }
function mmBind(ov) { let down = null;
  ov.addEventListener('pointerdown', e => { const cv = e.target.closest('#mmbd'); if (!cv) return; act(); if (MM.busy || MM.over) return; const rc = cv.getBoundingClientRect(), c = Math.floor((e.clientX - rc.left) / rc.width * MC), r = Math.floor((e.clientY - rc.top) / rc.height * MR); if (!ok(r, c)) return;
    if (MM.eatMode) return eatCell(r, c);
    down = [r, c, e.clientX, e.clientY];
    if (MM.sel && Math.abs(MM.sel[0] - r) + Math.abs(MM.sel[1] - c) === 1) { const s = MM.sel; MM.sel = null; down = null; return swap(s, [r, c]); }
    MM.sel = [r, c]; sfx('tap'); draw(); });
  ov.addEventListener('pointermove', e => { if (!down || MM.busy) return; const dx = e.clientX - down[2], dy = e.clientY - down[3]; if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return; const [r, c] = down; down = null; const t = Math.abs(dx) > Math.abs(dy) ? [r, c + Math.sign(dx)] : [r + Math.sign(dy), c]; if (!ok(t[0], t[1])) return; MM.sel = null; swap([r, c], t); });
  ov.addEventListener('pointerup', () => { down = null; }); }
function mmClose() { MM.on = false; MM.over = true; sndStop(); const o = $('#mmov'); if (o) o.remove(); document.body.classList.remove('ttlock'); teamLoad().then(teamPaint); }
window.masalaOpen = mmOpen; window.mmDbg = () => ({ MM, moves, swap });
// 測試用：用電腦自己玩，確認每一關都過得了
window.masalaSim = async (n, tries = 20) => { const wins = []; MM.fast = true; for (let k = 0; k < tries; k++) { const L = MM_LV[n - 1]; Object.assign(MM, { n, L, mv: L.moves, sc: 0, got: L.goals.map(([t]) => [t, 0]), over: false, busy: false }); mmBoard();
    let guard = 0; while (!MM.over && guard++ < 200) { const Lm = moves(); if (!Lm.length) { reshuffle(); continue; } let best = null, bv = -1; Lm.forEach(mv => { const set = mv[2]; let v = Math.random() * .5; if (!set) v += 6; else set.forEach(key => { const [r, c] = key.split(',').map(Number), p = MM.B[r][c]; const gi = MM.got.findIndex(g => g[0] === p.t); if (gi >= 0 && MM.got[gi][1] < L.goals[gi][1]) v += 1; v += .1; }); if (v > bv) { bv = v; best = mv; } });
      await swap(best[0], best[1]); } wins.push(goalsDone() ? MM.mv : -1); } MM.fast = false; return wins; };

})();
