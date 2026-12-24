/* ===================== Story Mode pictures: the places =====================
   One picture per chapter, drawn as flat paper layers in a 400 × 440 frame whose edges bleed far outside it
   (x −320…720, y −700…440), so one drawing fills a phone, a wide screen and the thin strip on the question card
   (talePlace is always shown with overflow visible inside a clipped box). The ground is near y 300; the cast
   stands in front of it around y 415. Keep the eye-catcher between y 60 and 210, where nobody covers it.
   o.word = the word on the place's sign, in the course's language; o.g = the gray copy, where signs are blank
   and the weather is the Silence's. */
const TP_ART = (() => {
  const {e, c, p, l, r, g, n} = TA;
  const X0 = -320, X1 = 720, WD = 1040;
  const sky = (a, b, d, cx, cy) => r(X0, -700, WD, 1150, 0, a) + (b ? c(cx == null ? 200 : cx, cy || 250, 330, b) : "") + (d ? c(cx == null ? 200 : cx, cy || 250, 215, d) : "");
  const ground = (y, f) => r(X0, y, WD, 445 - y, 0, f);
  const cloud = (x, y, k, f) => g(`translate(${x} ${y}) scale(${k})`, c(-26, -8, 16, f), c(-4, -18, 22, f), c(22, -10, 17, f), r(-44, -12, 86, 20, 10, f));
  /* rolling hills: bumps across the whole width */
  function hills(y, a, w, f, off){
    let d = `M${X0} 445 L${X0} ${y}`;
    for(let x = X0 + (off || 0) - w; x < X1 + w; x += w) d += ` Q${x + w / 2} ${y - a * (1 + .35 * Math.sin(x))} ${x + w} ${y}`;
    return p(d + ` L${X1} 445Z`, f);
  }
  const tree = (x, y, k, a, b) => g(`translate(${x} ${y}) scale(${k})`, r(-5, -44, 10, 46, 3, "#8A5A3A"), c(0, -74, 32, a), c(-20, -56, 20, a), c(21, -55, 19, a), c(-8, -84, 15, b), c(12, -66, 8, b));
  const pine = (x, y, k, a) => g(`translate(${x} ${y}) scale(${k})`, r(-4, -14, 8, 16, 2, "#7A4B33"), p("M0 -110 L22 -66 L-22 -66Z M0 -84 L29 -38 L-29 -38Z M0 -56 L35 -10 L-35 -10Z", a));
  const bush = (x, y, k, a, b) => g(`translate(${x} ${y}) scale(${k})`, c(-20, -12, 16, a), c(2, -20, 21, a), c(24, -11, 15, a), r(-36, -12, 76, 13, 6, a), c(-2, -25, 9, b || a));
  const lamp = (x, y, k, lit) => g(`translate(${x} ${y}) scale(${k})`, lit ? c(0, -112, 30, "#FFE9A6", ' opacity=".45"') : "", r(-3, -100, 6, 100, 2, "#3C3A5E"), r(-10, -5, 20, 6, 3, "#3C3A5E"), p("M-11 -122 L11 -122 L8 -100 L-8 -100Z", lit ? "#FFE27A" : "#F6F1DC"), p("M-14 -122 L14 -122 L0 -134Z", "#3C3A5E"));
  /* a window with bars; f = the glass */
  const win = (x, y, w, h, f, fr) => r(x - 3, y - 3, w + 6, h + 6, 3, fr || "#fff") + r(x, y, w, h, 1.5, f || "#9ADCF2") + p(`M${x} ${y + h * .55} L${x + w * .6} ${y} L${x + w * .85} ${y} L${x} ${y + h * .8}Z`, "#fff", ' opacity=".35"') + r(x + w / 2 - 1.2, y, 2.4, h, 0, fr || "#fff") + r(x, y + h / 2 - 1.2, w, 2.4, 0, fr || "#fff") + r(x - 5, y + h + 2, w + 10, 4.500, 1.5, fr || "#fff");
  /* a house: x = left, y = the ground, roof "gable" | "flat" | "hip" | "steep" */
  function house(x, y, w, h, o){
    const t = y - h, R = o.roof || "#C94F4F", ov = 7;
    let s = "";
    if(o.kind === "flat") s += r(x - 4, t - 10, w + 8, 14, 2, R);
    else if(o.kind === "hip") s += p(`M${x - ov} ${t + 1} L${x + w * .2} ${t - 34} L${x + w * .8} ${t - 34} L${x + w + ov} ${t + 1}Z`, R);
    else { const k = o.kind === "steep" ? w * .85 : w * .5; s += (o.chim ? r(x + w * .68, t - k * .8, 12, k * .7, 1, o.chim) : "") + p(`M${x - ov} ${t + 1} L${x + w / 2} ${n(t - k)} L${x + w + ov} ${t + 1}Z`, R) + p(`M${x + w / 2} ${n(t - k)} L${x + w + ov} ${t + 1} L${x + w - 8} ${t + 1} L${x + w / 2} ${n(t - k + 14)}Z`, "#000", ' opacity=".1"'); }
    s += r(x, t, w, h, 0, o.f) + r(x + w - w * .13, t, w * .13, h, 0, "#000", ' opacity=".07"');
    const cols = o.cols == null ? 2 : o.cols, rows = o.rows == null ? 1 : o.rows, ww = o.ww || 18, wh = o.wh || 24, gapX = cols ? (w - cols * ww) / (cols + 1) : 0;
    for(let i = 0; i < rows; i++) for(let k = 0; k < cols; k++) s += win(n(x + gapX + k * (ww + gapX)), n(t + 14 + i * (wh + 18)), ww, wh, o.glass, o.fr);
    if(o.door) s += p(`M${x + w * (o.dx || .5) - 11} ${y} V${y - 30} Q${x + w * (o.dx || .5)} ${y - 44} ${x + w * (o.dx || .5) + 11} ${y - 30} V${y}Z`, o.door) + c(x + w * (o.dx || .5) + 6, y - 17, 1.8, "#FFE27A");
    return s;
  }
  /* a striped awning with a scalloped edge */
  function awning(x, y, w, h, a, b, k){
    const s = w / k; let o = "";
    for(let i = 0; i < k; i++){ const q = x + i * s; o += p(`M${n(q)} ${y} H${n(q + s)} V${y + h} A${n(s / 2)} ${n(s * .42)} 0 0 1 ${n(q)} ${y + h}Z`, i % 2 ? b : a); }
    return o + r(x - 3, y - 4, w + 6, 6, 2, a);
  }
  /* a sign: blank on the gray copy, the word in the course's language on the coloured one */
  function sign(x, y, w, h, o, f, ink, k){
    const s = String(o.word || ""), wide = /[　-鿿]/.test(s) ? 1.05 : .58, fs = Math.min(h * (k || .62), (w - 14) / Math.max(1, [...s].length * wide));
    return r(x - w / 2, y - h / 2, w, h, Math.min(8, h * .22), f) + (o.g || !s ? "" : `<text x="${x}" y="${n(y + fs * .35)}" text-anchor="middle" font-family="'Bricolage Grotesque',system-ui,sans-serif" font-weight="700" font-size="${n(fs)}" fill="${ink}">${esc(s)}</text>`);
  }
  const stars = (k, f) => { let s = ""; for(let i = 0; i < k; i++){ const x = X0 + (i * 137.5) % WD, y = -420 + (i * 89.3) % 590; s += c(n(x), n(y), i % 4 ? 1.5 : 2.4, f || "#FFF6D8", ` opacity="${i % 3 ? .75 : 1}"`); } return s; };
  const bunting = (x0, y0, x1, y1, sag, cols) => { let s = l(`M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}`, "#7A6A8E", 1.6); const k = Math.round(Math.abs(x1 - x0) / 20); for(let i = 1; i < k; i++){ const t = i / k, x = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * (x0 + x1) / 2 + t * t * x1, y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * ((y0 + y1) / 2 + sag * 2) + t * t * y1; s += p(`M${n(x - 7)} ${n(y)} H${n(x + 7)} L${n(x)} ${n(y + 14)}Z`, cols[i % cols.length]); } return s; };
  const rain = k => { let s = ""; for(let i = 0; i < k; i++){ const x = X0 + (i * 61.8) % WD, y = -200 + (i * 97.3) % 560; s += l(`M${n(x)} ${n(y)} l-5 17`, "#7F93A8", 2.2, ' opacity=".55"'); } return s; };
  const crate = (x, y, w, h, f, k) => { let s = ""; const m = Math.floor(w / 10); for(let i = 0; i < m; i++) s += c(n(x + 6 + i * ((w - 12) / Math.max(1, m - 1))), y - h - 1 - (i % 2) * 3, 6.5, f) ; if(k) for(let i = 0; i < m - 1; i++) s += c(n(x + 11 + i * ((w - 12) / Math.max(1, m - 1))), y - h - 9, 6, f); return s + r(x, y - h, w, h, 2, "#C48A4E") + r(x, y - h / 2 - 1.2, w, 2.4, 0, "#9E6A36"); };
  const cobbles = (y, f) => { let s = ""; for(let row = 0; row < 5; row++) for(let i = 0; i < 33; i++){ const x = X0 + i * 32 + (row % 2) * 16; s += e(n(x), n(y + row * row * 5 + row * 9), 9 + row, 2.2 + row * .5, f, ' opacity=".55"'); } return s; };
  const PL = {};

  /* ---------- A1 The quiet town ---------- */
  PL.cafe = o => sky("#BDE8F2", "#D3F1F3", "#EAF8EE", 330, 120) + c(330, 95, 34, "#FFD45C") + cloud(60, 60, 1, "#fff") + cloud(500, 40, 1.2, "#fff") + cloud(-110, 110, 1.1, "#fff") +
    hills(250, 40, 150, "#9BD6A5") + house(-170, 300, 86, 150, {f:"#F7C65B", roof:"#C96A3B", rows:2, door:"#8E4B2B"}) + house(-76, 300, 78, 120, {f:"#9FD3E8", roof:"#4C78B8", chim:"#C96A3B", door:"#2F5C9E"}) + tree(6, 300, .95, "#57B36B", "#7ACB82") +
    house(326, 300, 84, 142, {f:"#C6B3EE", roof:"#6C56B8", rows:2, door:"#5B3FD9"}) + house(418, 300, 96, 110, {f:"#FFD9C2", roof:"#D9705A", chim:"#9E5B4A", door:"#B8542B"}) + house(520, 300, 90, 150, {f:"#A9DDBB", roof:"#3E8F6A", rows:2}) +
    r(50, 116, 262, 184, 4, "#FF8A73") + r(50, 116, 262, 12, 3, "#E56C57") + r(42, 104, 278, 14, 4, "#FFE9D6") + win(72, 134, 26, 26, "#FFF0C2") + win(264, 134, 26, 26, "#FFF0C2") + sign(181, 150, 128, 40, o, "#FFF7E6", "#C2462F") +
    awning(62, 184, 238, 22, "#1FA39B", "#FFFFFF", 12) + r(72, 212, 92, 62, 3, "#FFF7E6") + r(77, 217, 82, 52, 2, "#FFE7A8") + e(98, 262, 13, 5, "#C98A4B") + e(122, 262, 13, 5, "#E0A35E") + e(143, 262, 9, 5, "#C98A4B") + r(77, 264, 82, 5, 0, "#B5773F") +
    p("M206 300 V226 Q206 214 218 214 H246 Q258 214 258 226 V300Z", "#1B7F79") + r(214, 224, 36, 36, 4, "#BFECE8") + c(250, 270, 3, "#FFD45C") + r(268, 214, 32, 40, 2, "#3B3F63") + (o.g ? "" : l("M274 224 h20 M274 232 h14 M274 240 h18", "#fff", 2)) +
    ground(300, "#F2D7AE") + r(X0, 300, WD, 7, 0, "#DDBB8B") + cobbles(322, "#DDBB8B") + e(30, 352, 34, 8, "#FFFFFF") + r(27, 352, 6, 34, 0, "#8A8FA8") + e(30, 388, 17, 4, "#8A8FA8") + e(372, 356, 34, 8, "#FFFFFF") + r(369, 356, 6, 34, 0, "#8A8FA8") + e(372, 392, 17, 4, "#8A8FA8");
  PL.rain = o => sky(o.g ? "#9FB0C2" : "#8FD6F5", o.g ? "#AAB9C9" : "#A9E1F7", o.g ? "#B7C4D2" : "#C6EDF9", 200, 200) +
    (o.g ? cloud(40, 40, 2.1, "#7E8DA0") + cloud(330, 20, 2.4, "#8796A8") + cloud(-120, 30, 2, "#8796A8") + cloud(540, 60, 2, "#7E8DA0")
      : ["#EF4452", "#FF9F3E", "#FFD94F", "#4CC27A", "#3E9BE8", "#7C5CE0"].map((f, i) => `<path d="M${-30 + i * 13} 300 A${230 - i * 13} ${230 - i * 13} 0 0 1 ${430 - i * 13} 300" fill="none" stroke="${f}" stroke-width="13.500"/>`).join("") + cloud(-30, 120, 1.5, "#fff") + cloud(450, 110, 1.6, "#fff") + c(-140, 30, 32, "#FFD45C")) +
    hills(268, 26, 170, "#86CFA0", 40) + house(-186, 300, 92, 134, {f:"#F6B0A2", roof:"#B84C5A", rows:2, door:"#8E3142"}) + house(-84, 300, 84, 112, {f:"#FFE08A", roof:"#D98A2B", chim:"#A9652F", door:"#B8542B"}) +
    house(12, 300, 92, 148, {f:"#7FC8E8", roof:"#2F74A8", rows:2, door:"#1D4C7E"}) + house(116, 300, 74, 116, {f:"#FFFFFF", roof:"#E8667A", kind:"steep", door:"#5B3FD9", cols:2, ww:15}) + house(202, 300, 96, 132, {f:"#A8DDA0", roof:"#3E8F55", rows:2, kind:"hip", door:"#2A6B3E"}) +
    house(310, 300, 82, 150, {f:"#D3B8F2", roof:"#7A55C0", chim:"#5A3E94", rows:2, door:"#4A2D85"}) + house(404, 300, 90, 112, {f:"#FFC59A", roof:"#C9603A", door:"#8E4B2B"}) + house(504, 300, 92, 140, {f:"#8FD8C8", roof:"#2B8C82", rows:2}) +
    r(X0, 296, WD, 12, 0, "#E9EEF4") + ground(308, "#8C97AC") + r(X0, 308, WD, 4, 0, "#7683A0") + [[40, 350, 60], [210, 338, 40], [330, 366, 66], [130, 402, 80], [470, 350, 50], [-90, 372, 60]].map(q => e(q[0], q[1], q[2], q[2] * .16, o.g ? "#A9B4C8" : "#9CDDF6") + e(q[0] - q[2] * .2, q[1] - 2, q[2] * .45, q[2] * .05, "#fff", ' opacity=".5"')).join("") +
    r(356, 262, 26, 40, 3, "#E5484D") + r(353, 256, 32, 10, 5, "#C9343B") + r(361, 272, 16, 3, 1, "#fff") + (o.g ? rain(90) : "");
  PL.market = o => sky("#FFE7B0", "#FFEFC8", "#FFF7E0", 90, 160) + c(80, 70, 38, "#FFB84D") + cloud(290, 52, 1.1, "#fff") + cloud(-90, 80, 1.1, "#fff") + cloud(520, 70, 1.2, "#fff") +
    house(-190, 296, 90, 170, {f:"#E9A5B5", roof:"#A8475F", rows:3, kind:"hip"}) + house(-92, 296, 100, 140, {f:"#F2C078", roof:"#A8602A", rows:2}) + house(20, 296, 92, 168, {f:"#9CCBE8", roof:"#3E6FA8", rows:3, kind:"hip"}) + house(120, 296, 110, 142, {f:"#F7E3B8", roof:"#C96A3B", rows:2, cols:3, ww:16}) + house(240, 296, 86, 176, {f:"#B6DDA8", roof:"#4E8F4A", rows:3, kind:"steep"}) + house(334, 296, 104, 138, {f:"#D9C4F0", roof:"#6C56B8", rows:2}) + house(448, 296, 120, 160, {f:"#FFC2A0", roof:"#B8542B", rows:3, cols:3, kind:"hip"}) +
    bunting(-200, 90, 120, 110, 22, ["#EF4452", "#FFD45C", "#2BB7D4", "#5B3FD9"]) + bunting(120, 110, 420, 96, 24, ["#4CC27A", "#FF8A3D", "#EF4452", "#2BB7D4"]) + bunting(420, 96, 610, 108, 14, ["#FFD45C", "#5B3FD9", "#EF4452"]) + ground(292, "#EBCB97") + cobbles(330, "#D4AE74") +
    [[-150, "#EF4452", "#4CC27A", "#7BC950"], [12, "#2F9E6B", "#EF4452", "#FF9F2E"], [250, "#E98A15", "#8E44AD", "#F4D03F"], [400, "#3A6FD8", "#FF7A5C", "#9BD65A"]].map((q, i) => { const x = q[0], w = 136; return r(x + 4, 196, 6, 118, 1, "#8A5A3A") + r(x + w - 10, 196, 6, 118, 1, "#8A5A3A") + r(x, 272, w, 44, 3, "#A8703C") + r(x, 272, w, 6, 2, "#8A5A2C") + crate(x + 6, 274, 38, 14, q[2], 1) + crate(x + 49, 274, 38, 14, q[3], 1) + crate(x + 92, 274, 38, 14, i % 2 ? "#FFD45C" : "#F6F0E0", 1) + awning(x - 6, 176, w + 12, 24, q[1], "#fff", 8); }).join("") +
    sign(200, 158, 116, 34, o, "#5A3A22", "#FFE9B8") + r(148, 172, 4, 20, 0, "#5A3A22") + r(248, 172, 4, 20, 0, "#5A3A22") + r(180, 300, 44, 4, 1, "#8A5A2C") + crate(160, 330, 40, 18, "#FF8A3D", 1) + crate(206, 332, 40, 18, "#7BC950", 1);
  PL.cross = o => sky("#A9DDF7", "#C2E8F9", "#DDF4F8", 120, 150) + c(110, 86, 32, "#FFD45C") + cloud(260, 60, 1.2, "#fff") + cloud(-80, 50, 1.3, "#fff") + cloud(480, 90, 1.4, "#fff") +
    hills(230, 60, 210, "#A6DBA0", 60) + hills(258, 44, 180, "#7CC47F") + pine(-150, 262, .7, "#3D8F62") + pine(-120, 268, .9, "#4BA271") + pine(470, 262, .8, "#3D8F62") + pine(506, 268, 1, "#4BA271") + tree(320, 268, .8, "#5DB56B", "#86D08A") + house(30, 262, 40, 34, {f:"#FFE9C9", roof:"#D9583F", cols:1, ww:10, wh:10}) + house(84, 258, 34, 28, {f:"#fff", roof:"#3E6FA8", cols:1, ww:9, wh:9}) +
    ground(284, "#8FD07F") + p("M150 284 C170 284 176 300 130 330 C80 362 20 380 -40 445 H440 C420 380 330 350 262 326 C220 310 240 292 236 284Z", "#F4DDB2") + p("M196 330 L204 330 L206 350 L194 350Z M190 366 L208 366 L212 396 L186 396Z", "#fff", ' opacity=".8"') +
    p("M-320 292 C-280 290 -240 300 -200 296 C-120 288 -60 300 -10 292 C20 288 50 296 70 292 L78 306 C40 312 10 304 -30 310 C-90 318 -140 306 -200 314 C-240 318 -280 306 -320 310Z", "#55BDE6") + p("M400 294 C460 288 540 300 600 290 C640 288 680 296 720 292 V310 C680 314 640 306 600 310 C540 318 470 304 404 310Z", "#55BDE6") +
    r(196, 120, 9, 190, 2, "#8A5A3A") + e(200, 310, 18, 5, "#6FB562") +
    [[1, 140, "#FFD45C"], [-1, 168, "#FF8A73"], [1, 196, "#7FD0EC"]].map((q, i) => { const d = q[0], y = q[1]; return p(`M${200 - d * 10} ${y - 12} H${200 + d * 72} L${200 + d * 88} ${y} L${200 + d * 72} ${y + 12} H${200 - d * 10}Z`, q[2]) + (o.g ? "" : i === 0 && o.word ? sign(200 + d * 32, y, 82, 22, o, q[2], "#4A3418", .7) : l(`M${200 + d * 8} ${y} h${d * 44}`, "#4A3418", 4, ' opacity=".75"')); }).join("") +
    bush(26, 330, 1, "#5DB56B", "#86D08A") + bush(370, 326, 1.1, "#5DB56B", "#86D08A") + [[60, 372], [340, 396], [310, 350], [96, 412], [-60, 360], [460, 380]].map((q, i) => c(q[0], q[1], 4, i % 2 ? "#FF7AA8" : "#fff") + c(q[0], q[1], 1.6, "#FFD45C")).join("");
  PL.clock = o => sky("#5C49B4", "#8A5FC4", "#E07FA8", 200, 330) + c(200, 330, 130, "#FFB27A") + stars(46) + c(340, 60, 22, "#FFF1C4") + c(331, 54, 20, "#5C49B4") + cloud(60, 120, 1.1, "#B58AD9") + cloud(480, 130, 1.4, "#B58AD9") + cloud(-110, 110, 1.3, "#A67BD0") +
    house(-180, 300, 90, 120, {f:"#5A4A9C", roof:"#3A2F73", glass:"#FFD97A", fr:"#7867BC", rows:2}) + house(-84, 300, 80, 92, {f:"#6B58B0", roof:"#43367F", glass:"#FFD97A", fr:"#8A78CC"}) + house(4, 300, 84, 126, {f:"#7A5FB8", roof:"#4A3A8C", glass:"#FFD97A", fr:"#9A84D6", rows:2}) + house(312, 300, 88, 112, {f:"#6B58B0", roof:"#43367F", glass:"#FFD97A", fr:"#8A78CC", rows:2}) + house(410, 300, 84, 138, {f:"#7A5FB8", roof:"#4A3A8C", glass:"#FFD97A", fr:"#9A84D6", rows:2}) + house(504, 300, 92, 100, {f:"#5A4A9C", roof:"#3A2F73", glass:"#FFD97A", fr:"#7867BC"}) +
    p("M130 92 L200 6 L270 92Z", "#C9434F") + p("M200 6 L270 92 H246 L200 32Z", "#A52F3E") + c(200, 2, 7, "#FFD45C") + r(140, 90, 120, 214, 3, "#F7D9A8") + r(236, 90, 24, 214, 0, "#E2BB82") + r(130, 86, 140, 12, 3, "#FFF0D2") + r(130, 200, 140, 9, 3, "#FFF0D2") +
    c(200, 149, 46, "#C98A3C") + c(200, 149, 40, "#FFFDF4") + (o.g ? "" : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i * Math.PI / 6; return c(n(200 + Math.sin(a) * 32), n(149 - Math.cos(a) * 32), i % 3 ? 1.8 : 3.2, "#5B3FD9"); }).join("") + l("M200 149 L200 124", "#2D1B69", 4.500) + l("M200 149 L219 158", "#2D1B69", 5.500)) + c(200, 149, 4.500, "#EF4452") +
    r(178, 216, 44, 34, 17, "#6B4A2E") + p("M189 246 C189 226 211 226 211 246Z", "#FFD45C") + c(200, 248, 3.600, "#C98A3C") + p("M178 304 V276 Q200 254 222 276 V304Z", "#8E4B2B") + c(213, 288, 2.4, "#FFD45C") +
    ground(300, "#7E62B4") + r(X0, 300, WD, 6, 0, "#9A80CC") + cobbles(324, "#6A50A0") + lamp(66, 340, 1, 1) + lamp(334, 340, 1, 1);
  return {PL, sky, ground, cloud, hills, tree, pine, bush, lamp, win, house, awning, sign, stars, bunting, rain, crate, cobbles, X0, X1, WD};
})();
/* the picture of a place as SVG content (no <svg> tag) */
const talePlace = (id, o) => (TP_ART.PL[id] || TP_ART.PL.cafe)(o || {});
