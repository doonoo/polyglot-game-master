/* ===================== The places of the modes: the pictures (3.9) =====================
   Story Mode got its pictures in 3.8; from 3.9 every mode has a place of its own, where something grows with every right
   answer. Same paper-cut family as tale_art.js / tale_places.js and the same frame: 400 × 440 with edges that bleed far
   out, the ground near y 300. The strip on the question card shows the band x -110…510, y 128…306 (WA_BAND), the results
   page shows 0 90 400 350, so whatever changes during a round belongs between y 150 and 300.
   WA.place.<name>(o)  the part that stands still
   WA.<thing>(…)       the part that changes; each origin is where the thing stands or hangs
   Flat shapes only: no outlines, no gradients, no ids (a picture can be on the page more than once). */
const WA = (() => {
  const {e, c, p, l, r, g, n, INK} = TA, {sky, ground, cloud, hills, tree, pine, bush, win, house, awning, stars, bunting, X0, X1, WD} = TP_ART;
  const rep = (k, f) => Array.from({length:k}, (_, i) => f(i)).join("");
  const txt = (x, y, s, size, f, x2) => `<text x="${n(x)}" y="${n(y)}" text-anchor="middle" font-family="'Bricolage Grotesque',system-ui,sans-serif" font-weight="700" font-size="${n(size)}" fill="${f}"${x2 || ""}>${esc(s)}</text>`;
  /* text that has to fit a width: wide scripts count more */
  const fitText = (s, max, w) => { s = String(s); const k = [...s].reduce((a, ch) => a + (/[　-鿿＀-￯]/.test(ch) ? 1.02 : /[mwMW@%]/.test(ch) ? .85 : /[ilj.,:;'! ]/.test(ch) ? .32 : .58), 0); return Math.min(max, w / Math.max(.5, k)); };
  const place = {};

  /* ---------- Practice: Leo's garden. Every lesson of the level is a plant ---------- */
  const petals = (k, rx, ry, d, f, off) => rep(k, i => e(0, -d, rx, ry, f, ` transform="rotate(${n(i * 360 / k + (off || 0))})"`));
  const HEADS = [
    // tulip
    (a, b) => p("M-14 -10 C-17 12 -7 17 0 17 C7 17 17 12 14 -10 L7 -1 L0 -14 L-7 -1Z", a) + p("M-5 1 L0 -14 L5 1 C5 11 3 16 0 17 C-3 16 -5 11 -5 1Z", b),
    // sunflower
    (a, b) => petals(12, 4.6, 9.5, 15, a) + petals(12, 3.6, 8, 12.5, b, 15) + c(0, 0, 10, "#7A4A22") + c(0, 0, 6, "#5D3515"),
    // daisy
    (a, b) => petals(9, 4.8, 9, 11.5, a) + c(0, 0, 6.5, b),
    // poppy
    (a, b) => c(-8, -3, 11.5, a) + c(8, -3, 11.5, a) + c(0, 7, 11.5, b) + c(0, -9, 10, b) + c(0, 0, 5, "#3A2340"),
    // bluebells on a bent stem
    (a, b) => l("M0 22 C0 2 6 -10 17 -12 M0 14 C-2 2 -8 -4 -15 -4 M0 6 C0 -6 -2 -14 -1 -18", "#4E9A57", 2.6) + [[17, -11], [-15, -3], [-1, -17]].map(([x, y]) => g(`translate(${x} ${y})`, p("M-7 0 C-7 -8 7 -8 7 0 L9.500 11 L4.500 8 L0 12 L-4.500 8 L-9.500 11Z", a), c(0, 12, 1.8, b))).join(""),
    // rose
    (a, b) => c(0, 0, 15, a) + p("M-15 2 A15 15 0 0 0 15 2 A17 10 0 0 1 -15 2Z", b) + c(1, -3, 8.5, b) + c(0, -4, 5.5, a) + c(1, -4.5, 2.4, b),
    // lavender
    (a, b) => rep(9, i => e((i % 3 - 1) * 5.5, 16 - Math.floor(i / 3) * 11 - (i % 3 === 1 ? 3 : 0), 5, 6.5, (i + Math.floor(i / 3)) % 2 ? a : b)) + e(0, -20, 4.2, 6.5, a),
    // star lily
    (a, b) => rep(6, i => p("M0 0 C-7 -7 -5 -15 0 -20 C5 -15 7 -7 0 0Z", i % 2 ? a : b, ` transform="rotate(${i * 60})"`)) + c(0, 0, 4, "#FFF3B8")
  ];
  const HUES = [["#EF4452", "#C92F3E"], ["#FFC938", "#F2A71B"], ["#FFFFFF", "#FFC938"], ["#FF6B4A", "#E44A2C"], ["#6C7BEA", "#FFE27A"], ["#FF8FB4", "#E0608C"], ["#A97BE0", "#8458C4"], ["#FF9F3E", "#F27A1E"],
    ["#FFD45C", "#F2A71B"], ["#FF9D5C", "#EF7A2F"], ["#FFD9EA", "#F2A33A"], ["#E0608C", "#BC4470"], ["#4AB6DB", "#FFE27A"], ["#FFE27A", "#F2B93A"], ["#7FB4F2", "#4F86D6"], ["#F06CA0", "#C94680"]];
  const mound = `${e(0, 2, 17, 5.5, "#6E4430")}${e(0, .5, 7, 2.2, "#573422")}`;
  /* k = which plant (the lesson's place in the level), stage 0 bare soil, 1 sprout, 2 bud, 3 in bloom */
  function plant(k, stage){
    const [a, b] = HUES[k % HUES.length], head = HEADS[k % HEADS.length], h = [58, 74, 56, 60, 58, 62, 58, 60][k % 8] + (k * 7) % 9, st = "#4E9A57", lf = "#63B36A";
    if(!stage) return mound;
    if(stage === 1) return mound + l("M0 1 C0 -6 1 -10 0 -15", st, 3.4) + p("M0 -13 C-4 -22 -14 -22 -18 -17 C-14 -10 -6 -9 0 -13Z", lf) + p("M0 -14 C3 -24 13 -26 18 -21 C15 -13 7 -10 0 -14Z", "#7CC67F");
    const y = stage === 2 ? Math.round(h * .66) : h, lean = k % 2 ? 1 : -1;
    const stem = mound + l(`M0 1 Q${lean * 5} ${-y * .5} 0 ${-y + 8}`, st, 3.8) + p(`M${lean * 2} ${n(-y * .3)} C${lean * 10} ${n(-y * .52)} ${lean * 22} ${n(-y * .5)} ${lean * 25} ${n(-y * .4)} C${lean * 18} ${n(-y * .24)} ${lean * 8} ${n(-y * .22)} ${lean * 2} ${n(-y * .3)}Z`, lf) +
      p(`M${lean * 1} ${n(-y * .14)} C${-lean * 8} ${n(-y * .38)} ${-lean * 19} ${n(-y * .36)} ${-lean * 22} ${n(-y * .27)} C${-lean * 15} ${n(-y * .1)} ${-lean * 6} ${n(-y * .07)} ${lean * 1} ${n(-y * .14)}Z`, "#7CC67F");
    if(stage === 2) return stem + g(`translate(0 ${-y})`, p("M0 -13 C9 -6 9 8 0 11 C-9 8 -9 -6 0 -13Z", a === "#FFFFFF" ? "#F4EAF7" : a) + p("M-8 3 C-4 -1 -2 3 0 -2 C2 3 4 -1 8 3 C7 10 3 12 0 12 C-3 12 -7 10 -8 3Z", st));
    return stem + g(`translate(0 ${-y})`, head(a, b));
  }
  place.garden = () => sky("#C4EAF4", "#D9F3EE", "#EFFAE6", 330, 150) + c(330, 122, 34, "#FFD45C") + cloud(210, 88, 1.05, "#fff") + cloud(-150, 120, 1.1, "#fff") + cloud(560, 100, 1.25, "#fff") + hills(232, 34, 210, "#B4E0AC", 30) + hills(252, 18, 150, "#97D194", 110) +
    tree(-190, 262, 1.2, "#57B36B", "#7ACB82") + tree(538, 262, 1.35, "#4FA864", "#74C97E") + tree(618, 262, 1, "#66BC74", "#8AD393") + bush(-128, 264, 1, "#4FA864", "#74C97E") +
    // the glasshouse
    p("M-98 264 V196 Q-98 142 -44 142 Q10 142 10 196 V264Z", "#EAF8F6") + p("M-98 264 V196 Q-98 142 -44 142 Q10 142 10 196 V264Z", "#9FDDE0", ' opacity=".55"') + p("M-90 204 Q-88 162 -56 152 L-78 214Z", "#fff", ' opacity=".6"') +
    e(-74, 250, 16, 18, "#6DBB74") + e(-14, 252, 15, 16, "#58A964") + c(-76, 238, 4, "#FF8A5C") + c(-66, 246, 4, "#FF8A5C") + c(-12, 242, 4, "#FF8A5C") + c(-20, 250, 4, "#FF8A5C") +
    l("M-98 264 V196 Q-98 142 -44 142 Q10 142 10 196 V264 M-98 200 H10 M-44 142 V200 M-71 150 V264 M-17 150 V264", "#FFFFFF", 4.5) + r(-59, 206, 30, 58, 3, "#FFFFFF") + r(-54, 211, 20, 30, 2, "#BFE9EC") + c(-34, 240, 2.4, "#E0A021") +
    // the fence
    r(20, 226, 700, 6, 2, "#F7EBD8") + r(20, 246, 700, 6, 2, "#F7EBD8") + rep(36, i => p(`M${24 + i * 20} 264 V218 L${30 + i * 20} 211 L${36 + i * 20} 218 V264Z`, i % 2 ? "#FFF8EB" : "#FBEFDC")) + r(X0, 226, 224, 6, 2, "#F7EBD8") + r(X0, 246, 224, 6, 2, "#F7EBD8") + rep(11, i => p(`M${-316 + i * 20} 264 V218 L${-310 + i * 20} 211 L${-304 + i * 20} 218 V264Z`, i % 2 ? "#FFF8EB" : "#FBEFDC")) +
    ground(262, "#9A6643") + r(X0, 262, WD, 5, 0, "#AE7852") + [274, 285, 297].map((y, k) => rep(27, i => e(X0 + 12 + i * 40 + (k % 2) * 20, y, 15, 1.7, "#7F5236", ' opacity=".7"'))).join("") +
    ground(309, "#8FD08B") + r(X0, 309, WD, 6, 0, "#A9DDA0") + rep(40, i => l(`M${X0 + 14 + i * 26.6} ${326 + (i * 37) % 60} l-3 -8 m3 8 l1 -10 m-1 10 l5 -7`, "#74BC77", 2.6)) + rep(12, i => c(X0 + 40 + i * 88, 340 + (i * 53) % 70, 3.4, i % 3 ? "#FFFFFF" : "#FFE27A"));
  /* the watering can Leo carries: origin at the handle */
  const can = pour => g(`rotate(${pour ? 28 : 0})`, l("M-9 6 C-22 -8 -14 -22 4 -14", "#3E86C9", 4) + p("M-10 -4 H16 L14 20 H-8Z", "#5AA7E8") + p("M15 6 L34 -8 L37 -4 L16 14Z", "#3E86C9") + e(37, -7, 3.4, 6, "#2F6FAE", ' transform="rotate(38 37 -7)"')) + (pour ? [[42, 10], [48, 20], [39, 24], [52, 31], [44, 36]].map(([x, y]) => p(`M${x} ${y} q4 7 0 10 q-4 -3 0 -10Z`, "#6CC3F2")).join("") : "");

  /* ---------- Survivor: the mountain. Ten ledges to a camp; every camp stands in another zone ---------- */
  const RISE = 8, ledge = i => [-30 + i * 49, 292 - i * RISE];      // low enough for Leo to stand on every one of them inside the strip
  const ZONES = [
    {sky:["#BFE6F7", "#D5F0F4", "#EAF8EC"], far:"#B5D3E8", near:"#94BFD6", cap:"#FFFFFF", rock:"#8B7658", dark:"#74603F", top:"#7CC36E", front:"#6FB463", flag:"#EF4452"},
    {sky:["#FFDDB8", "#FFE9CF", "#FFF4E2"], far:"#F2B98C", near:"#E5A073", cap:"#F7CDA6", rock:"#C27F55", dark:"#A3643F", top:"#E8AE7E", front:"#D3945F", flag:"#5B3FD9"},
    {sky:["#C6DDF5", "#D8E8F9", "#ECF4FD"], far:"#C9D9EE", near:"#AFC6E3", cap:"#FFFFFF", rock:"#8197BC", dark:"#6A80A6", top:"#FFFFFF", front:"#F1F6FC", flag:"#EF4452"},
    {sky:["#29245E", "#352F78", "#463D95"], far:"#4A4391", near:"#3F3880", cap:"#8E84D8", rock:"#5D5497", dark:"#4A427F", top:"#C9C1F4", front:"#7A70B8", flag:"#FFD45C"}
  ];
  place.peak = o => {
    const z = (o && o.zone) % 4 || 0, Z = ZONES[z], mt = (x, y, w, h, f) => p(`M${x - w} ${y} L${x} ${y - h} L${x + w} ${y}Z`, f) + p(`M${n(x - w * .24)} ${n(y - h * .76)} L${x} ${y - h} L${n(x + w * .24)} ${n(y - h * .76)} L${n(x + w * .1)} ${n(y - h * .69)} L${x} ${n(y - h * .75)} L${n(x - w * .11)} ${n(y - h * .67)}Z`, Z.cap);
    const line = rep(11, i => { const [x, y] = ledge(i); return ` L${x - 27} ${y} L${x + 14} ${y}`; });
    return sky(...Z.sky, 90, 150) + (z === 3 ? stars(70) + c(60, 150, 24, "#FFF0C0") + c(70, 143, 21, Z.sky[1]) + p("M-320 96 Q-60 40 220 96 T720 70 L720 104 Q460 70 220 128 T-320 130Z", "#5FD6B5", ' opacity=".28"') : c(40, 146, 30, z === 2 ? "#FFF6D8" : "#FFD45C") + cloud(150, 118, .9, "#fff") + cloud(-170, 150, 1, "#fff") + cloud(330, 96, .8, "#fff")) +
      mt(-140, 310, 150, 150, Z.far) + mt(110, 310, 170, 128, Z.far) + mt(10, 320, 130, 104, Z.near) + mt(330, 310, 210, 196, Z.near) + mt(600, 310, 190, 236, Z.far) +
      (z === 0 ? pine(-150, 298, 1, "#3F8F5C") + pine(-110, 300, .76, "#4FA36B") + pine(-196, 300, .84, "#357D50") : z === 1 ? [[-150, 1], [-100, .7]].map(([x, k]) => g(`translate(${x} 298) scale(${k})`, r(-7, -62, 14, 64, 7, "#6FA35A"), l("M-7 -26 H-20 V-42 M7 -34 H19 V-52", "#6FA35A", 9))).join("") : z === 2 ? pine(-150, 300, 1, "#5E8FA8") + p("M-172 254 L-150 210 L-128 254 Q-150 244 -172 254Z", "#fff") + pine(-104, 300, .72, "#6D9DB5") : pine(-150, 300, 1, "#2E2963") + pine(-106, 300, .74, "#383277")) +
      p(`M${X0} 445 L${X0} 300 L-70 300${line} L560 212 L600 178 L${X1} 118 L${X1} 445Z`, Z.rock) +
      rep(10, i => { const [x, y] = ledge(i); return p(`M${x + 14} ${y} L${x + 22} ${y - RISE} L${x + 30} ${n(y + 20 + (i * 13) % 18)} L${x + 6} ${n(y + 34)}Z`, Z.dark, ' opacity=".55"') + (i % 2 ? p(`M${x - 18} ${n(y + 30)} l16 8 l-7 20 l-15 -9Z`, Z.dark, ' opacity=".35"') : ""); }) +
      l(`M${X0} 300 L-70 300${line} L560 212 L600 178 L${X1} 118`, Z.top, 7) +
      p(`M${X0} 445 L${X0} 344 Q-120 324 60 346 T420 336 T${X1} 350 L${X1} 445Z`, Z.front) + p(`M${X0} 352 L${X0} 344 Q-120 324 60 346 T420 336 T${X1} 350 L${X1} 358 Q560 340 420 344 T60 354 T${X0} 352Z`, Z.top, ' opacity=".8"') +
      rep(9, i => e(X0 + 60 + i * 118, 384 + (i * 41) % 40, 15 + i % 3 * 5, 5, Z.dark, ' opacity=".28"')) + (z === 2 ? rep(46, i => c(X0 + (i * 137.5) % WD, 96 + (i * 61) % 210, 1.6 + i % 3 * .7, "#fff", ' opacity=".9"')) : "");
  };
  /* the camp at the end of the ten ledges: origin = the middle of the tent */
  const camp = (z, lit) => (lit ? c(38, -12, 26, "#FFD45C", ' opacity=".35"') : "") + p("M-34 0 L-4 -44 L28 0Z", "#FF8A3D") + p("M-4 -44 L28 0 H12Z", "#E0671F") + p("M-14 0 L-4 -24 L5 0Z", lit ? "#FFE27A" : "#8A3D12") + l("M-4 -44 V-58", "#7A4B33", 3) + p("M-4 -58 L14 -53 L-4 -47Z", ZONES[(z || 0) % 4].flag) +
    l("M31 -2 L46 -2 M33 1 L44 -6", "#7A4B33", 4) + (lit ? p("M38 -4 C28 -10 32 -20 38 -27 C44 -20 48 -10 38 -4Z", "#FF8A3D") + p("M38 -5 C33 -9 35 -15 38 -19 C41 -15 43 -9 38 -5Z", "#FFE27A") : "");
  /* a flag on a ledge you have reached; the first of a camp is a small one */
  const flag = z => l("M0 0 V-25", "#7A4B33", 2.8) + p("M0 -25 L16 -19.500 L0 -14Z", ZONES[(z || 0) % 4].flag);
  const heart = (x, y, k, f) => g(`translate(${x} ${y}) scale(${k})`, p("M0 6 C-14 -4 -9 -14 -2 -11 L0 -9 L2 -11 C9 -14 14 -4 0 6Z", f || "#EF4452"));

  /* ---------- Number Cruncher: the market stall. Every number you get hangs on the line as a price tag ---------- */
  place.stall = () => sky("#FFE3AE", "#FFEBC4", "#FFF5DD", 200, 170) + house(-300, 300, 100, 176, {f:"#F2A48F", roof:"#A8475F", rows:3, kind:"hip"}) + house(-196, 300, 92, 150, {f:"#A9D6E8", roof:"#3E6FA8", rows:2}) + house(498, 300, 96, 170, {f:"#C6B3EE", roof:"#6C56B8", rows:3, kind:"hip"}) + house(602, 300, 100, 140, {f:"#B6DDA8", roof:"#4E8F4A", rows:2}) +
    r(-70, 128, 540, 182, 0, "#FBE3BD") + r(-70, 128, 540, 60, 0, "#F2D3A2") + r(-60, 234, 520, 7, 1.5, "#B5773F") +
    // jars and boxes on the shelf
    [[96, "#EF4452"], [128, "#FFC938"], [160, "#4CC27A"], [298, "#5B8DEF"], [330, "#FF8FB4"], [362, "#A97BE0"]].map(([x, f]) => r(x, 206, 24, 28, 5, "#FFFFFF", ' opacity=".85"') + r(x + 3, 215, 18, 17, 3, f) + r(x + 2, 201, 20, 7, 2, "#8A5226")).join("") + r(200, 208, 34, 26, 2, "#6FA3D8") + r(200, 216, 34, 5, 0, "#fff") + r(240, 200, 30, 34, 2, "#E5705E") + r(240, 210, 30, 6, 0, "#FFE9D6") +
    r(-74, 128, 10, 182, 2, "#A9652F") + r(464, 128, 10, 182, 2, "#A9652F") + awning(-86, 108, 572, 26, "#E5484D", "#FFF7EC", 26) + r(-90, 96, 580, 14, 4, "#C9343B") +
    ground(306, "#EBCB97") + r(X0, 306, WD, 6, 0, "#D4AE74") + rep(5, row => rep(33, i => e(X0 + i * 32 + (row % 2) * 16, 398 + row * 11, 10, 2.6, "#D4AE74", ' opacity=".6"')));
  /* the counter stands in front of Leo */
  place.stallFront = () => r(-84, 260, 568, 118, 3, "#C98A4E") + rep(7, i => r(-4 + i * 80, 268, 3, 108, 0, "#AD7139")) + r(-92, 252, 584, 11, 4, "#E3AC6E") + r(-84, 262, 568, 5, 0, "#9E6430", ' opacity=".5"') +
    // fruit on the counter, and the till
    c(112, 244, 9, "#EF4452") + c(130, 244, 9, "#D93A48") + c(121, 230, 9, "#F25C68") + c(176, 244, 8.5, "#FFA02E") + c(193, 244, 8.5, "#F28C1A") + c(184.5, 231, 8.5, "#FFB84D") + p("M236 252 C228 236 244 222 262 230 C252 232 246 242 250 252Z", "#FFD23F") + p("M246 252 C240 240 252 228 270 234 C260 238 256 244 260 252Z", "#F2B81F") +
    r(318, 218, 58, 36, 4, "#5B6B9E") + p("M322 218 L330 196 H364 L372 218Z", "#7486BC") + r(333, 200, 28, 12, 2, "#D8F5C8") + rep(6, i => r(326 + i % 3 * 15, 224 + Math.floor(i / 3) * 10, 11, 7, 1.5, "#EAF0FF")) + r(-60, 296, 90, 10, 2, "#FFFFFF", ' opacity="0"') +
    [[-66, "#7BC96F"], [40, "#FF8A5C"], [386, "#EF4452"]].map(([x, f], k) => { let s = ""; for(let i = 0; i < 7; i++) s += c(x + 9 + i * 12, 300 - (i % 2) * 4, 8.5, f); return s + r(x, 302, 92, 34, 2, "#B5773F") + r(x, 316, 92, 3, 0, "#8F5A2A"); }).join("");
  /* a price tag: origin on the line it hangs from; without a number only the peg is there */
  const tag = (s, k) => c(0, 0, 2.6, "#8A5226") + (s == null || s === "" ? "" : g(`rotate(${[-4, 3, -2, 5, -5, 2, 4, -3, 3, -4][(k || 0) % 10]})`, l("M0 0 V9", "#8A5226", 1.6), p("M-21 14 L-13 6 H13 L21 14 V33 Q21 36 18 36 H-18 Q-21 36 -21 33Z", "#FFFDF4"), p("M-21 31 H21 V33 Q21 36 18 36 H-18 Q-21 36 -21 33Z", ["#FFC938", "#7BC96F", "#FF8FB4", "#6FB3E8"][(k || 0) % 4]), c(0, 11, 2, "#D9C8A5"), txt(0, 27.5, s, fitText(s, 14, 37), INK)));
  place.line = (y, sag) => l(`M-68 ${y} Q200 ${y + sag * 2} 468 ${y}`, "#8A5226", 2);
  const lineY = (x, y, sag) => { const q = (x + 68) / 536; return n(y + 4 * sag * q * (1 - q)); };

  /* ---------- Lexicon: the photo wall. Every word you know becomes a photo on the line ---------- */
  place.wall = () => r(X0, -700, WD, 1150, 0, "#2E8C91") + r(X0, 236, WD, 60, 0, "#277C82") + r(X0, 232, WD, 5, 0, "#3FA3A6") +
    // window, plant and shelf
    win(-190, 150, 66, 70, "#BFE9F2", "#F6E7CF") + r(-286, 176, 60, 6, 1, "#F6E7CF") + r(-280, 148, 14, 28, 1, "#EF9A6B") + r(-264, 154, 12, 22, 1, "#FFD45C") + r(-250, 146, 10, 30, 1, "#E8667A") +
    r(520, 190, 130, 7, 1.5, "#F6E7CF") + r(534, 160, 42, 30, 4, "#3A3560") + c(555, 175, 10, "#8FD3E8") + c(555, 175, 5, "#24204A") + r(540, 155, 12, 6, 1.5, "#EF4452") + r(588, 152, 28, 38, 2, "#FFF7EC") + r(592, 156, 20, 24, 1, "#FFB84D") + r(624, 166, 18, 24, 3, "#EF9A6B") + c(633, 156, 11, "#5FBF6A") + c(626, 160, 8, "#7CCB7E") +
    // a round rug on a wooden floor
    ground(296, "#D79C62") + rep(4, i => r(X0, 316 + i * 30, WD, 2.4, 0, "#C0834A")) + rep(14, i => r(X0 + 40 + i * 78 + (i % 2) * 30, 318 + (i % 3) * 30, 2.4, 28, 0, "#C0834A")) + r(X0, 296, WD, 5, 0, "#F6E7CF") + e(200, 414, 214, 30, "#F2C5A8") + e(200, 414, 178, 23, "#EE9F86");
  /* the camera on its legs: origin on the floor */
  const camera = flash => l("M0 -44 L-15 0 M0 -44 L15 0 M0 -44 V-6", "#4A2F5E", 4) + r(-21, -74, 42, 30, 5, "#3A3560") + r(-9, -80, 16, 8, 2, "#3A3560") + c(0, -59, 11, "#8FD3E8") + c(0, -59, 6, "#24204A") + c(3, -62, 2, "#fff") + c(15, -68, 2.6, "#EF4452") + (flash ? c(0, -60, 30, "#FFF9DC", ' opacity=".75"') + rep(8, i => l(`M0 -96 V-108`, "#FFE27A", 4, ` transform="rotate(${i * 45} 0 -60)"`)) : "");
  const TINT = ["#FFE7B0", "#CFEBF7", "#FFD3DC", "#D6F2CF", "#E3D8FA", "#FFDCC2"];
  /* a photo: origin on the line; o = {pic: emoji, k}. An empty place is only a clothes peg */
  const photo = (pic, k) => pic ? g(`rotate(${[-3, 4, -5, 2, 5, -4, 3, -2, 4, -3][(k || 0) % 10]})`, r(-22, 2, 44, 52, 2.5, "#1F6A70", ' opacity=".35" transform="translate(2 3)"'), r(-22, 2, 44, 52, 2.5, "#FFFFFF"), r(-18, 6, 36, 34, 1.5, TINT[(k || 0) % 6]), `<text x="0" y="31" text-anchor="middle" font-size="22">${esc(pic)}</text>`, r(-3, -8, 6, 14, 1.5, "#F2B765")) : r(-3, -8, 6, 14, 1.5, "#F2B765");

  /* ---------- Conjugation Station: the line with its ten stops ---------- */
  place.rails = () => sky("#FFD2BC", "#FFE1CB", "#FFF1DE", 360, 170) + c(360, 176, 40, "#FFB05C") + cloud(80, 136, .9, "#FFF9F2") + cloud(-160, 160, 1, "#FFF9F2") + cloud(560, 130, 1.1, "#FFF9F2") + hills(228, 40, 230, "#C9B7E4", 20) + hills(246, 26, 170, "#A99BD8", 90) + hills(262, 14, 140, "#8CC49A", 30) +
    ground(268, "#A5D48F") + [-262, -206, 560, 640].map(x => tree(x, 276, .8, "#6DB37C", "#8CCB92")).join("") + rep(20, i => c(X0 + 10 + i * 56, 274 + i % 3 * 3, 2.6, i % 2 ? "#FFF3B8" : "#FFB9A0")) +
    r(X0, 284, WD, 26, 0, "#CDB79B") + rep(52, i => r(X0 + 4 + i * 20, 289, 11, 9, 1, "#8A5F42")) + r(X0, 287, WD, 3.4, 0, "#6E6A86") + r(X0, 296, WD, 3.4, 0, "#6E6A86") + ground(310, "#8FC77E") + rep(30, i => l(`M${X0 + 20 + i * 35} ${330 + (i * 41) % 70} l-3 -9 m3 9 l2 -11`, "#74B06A", 2.8));
  /* the station at the end of the line: origin = its left corner on the ground */
  const station = lit => r(0, -92, 118, 92, 2, "#E8795E") + p("M-10 -90 L10 -124 H108 L128 -90Z", "#7C3F5C") + r(44, -146, 30, 40, 2, "#F6E3C6") + p("M38 -144 L59 -164 L80 -144Z", "#7C3F5C") + c(59, -127, 10, "#fff") + l("M59 -127 V-134 M59 -127 L64 -124", INK, 2.2) + [10, 82].map(x => r(x, -66, 24, 34, 11, lit ? "#FFE27A" : "#BFE3EE")).join("") + r(46, -60, 28, 60, 13, "#4B3A66") + r(-8, -4, 134, 6, 2, "#F6E3C6");
  /* a stop: a sign on a pole, green once the train has been there */
  const stop = (on, last) => r(-1.8, -40, 3.6, 40, 1, "#6E6A86") + (last ? c(0, -46, 11, on ? "#FFC938" : "#FFFFFF") + p("M0 -54 L2.400 -48.500 L8 -48 L3.800 -44.300 L5 -38.800 L0 -41.700 L-5 -38.800 L-3.800 -44.300 L-8 -48 L-2.400 -48.500Z", on ? "#fff" : "#C9C3D8") : c(0, -45, 9.5, "#FFFFFF") + c(0, -45, 6.5, on ? "#3FB56B" : "#D3CEDF"));
  /* the train, its nose at the origin. head = Leo's face as svg text for the cab */
  const train = head => {
    const wheel = (x, R) => c(x, -R, R, "#3A2F63") + c(x, -R, R * .48, "#FFD45C") + `<path class="wd-spin" d="M${x - R * .8} ${-R} H${x + R * .8} M${x} ${-R * 1.8} V${-R * .2}" stroke="#7A70B8" stroke-width="2.200" fill="none" style="transform-origin:${x}px ${-R}px"/>`;
    return r(-206, -58, 82, 44, 6, "#4AA3DF") + r(-206, -64, 82, 9, 3, "#2F7DB8") + [-198, -172, -146].map(x => r(x, -50, 18, 17, 3, "#EAF6FF")).join("") + r(-126, -20, 14, 5, 1, "#3A2F63") + wheel(-188, 10) + wheel(-142, 10) +
      r(-114, -84, 48, 68, 6, "#E5484D") + r(-120, -92, 60, 10, 4, "#A92F3B") + r(-107, -78, 34, 34, 5, "#FFF1DC") + (head ? `<svg x="-113" y="-87" width="46" height="46" viewBox="0 0 200 200">${head}</svg>` : "") +
      r(-70, -56, 60, 40, 14, "#E5484D") + r(-70, -56, 60, 12, 6, "#F2696C") + r(-28, -84, 13, 30, 2, "#3A2F63") + r(-32, -90, 21, 8, 3, "#3A2F63") + r(-52, -66, 14, 12, 5, "#FFD45C") + c(-9, -38, 6.5, "#FFE27A") + r(-114, -22, 112, 8, 2, "#7A2433") + p("M-6 -16 L8 -2 H-14Z", "#5D5497") + wheel(-92, 14) + wheel(-56, 10) + wheel(-28, 10);
  };

  /* ---------- Tricky Pairs: a wood at dusk. Every right turn lights the next lantern ---------- */
  place.wood = () => sky("#2B2F6B", "#343A80", "#424995", 330, 170) + stars(60) + c(352, 150, 25, "#FFF0C0") + hills(236, 36, 210, "#3A4287", 40) + rep(12, i => pine(X0 + 30 + i * 92, 276, 1.05 + (i * 7) % 4 * .13, i % 2 ? "#2D3470" : "#333B7C")) + ground(266, "#2F4A6E") + hills(270, 6, 90, "#33527A", 20) +
    p(`M${X0} 288 Q-60 280 160 288 T${X1} 284 V312 Q480 306 200 312 T${X0} 312Z`, "#8D7FB0") + p(`M${X0} 291 Q-60 283 160 291 T${X1} 287 V291 Q480 292 200 295 T${X0} 297Z`, "#A395C6") +
    rep(22, i => l(`M${X0 + 14 + i * 48} 282 l-3 -10 m3 10 l1 -13 m-1 13 l6 -9`, "#4B7391", 2.6)) + ground(324, "#294166") + rep(26, i => l(`M${X0 + 14 + i * 42} ${346 + (i * 31) % 60} l-4 -11 m4 11 l1 -14 m-1 14 l7 -10`, "#3E6487", 2.8));
  /* a lantern on its post: origin on the ground */
  const lantern = on => (on ? c(0, -56, 27, "#FFD87A", ' opacity=".32"') + c(0, -56, 16, "#FFE9A6", ' opacity=".55"') : "") + r(-2.2, -46, 4.4, 46, 1, "#1E2250") + p("M-9 -46 H9 L7 -66 H-7Z", on ? "#FFE27A" : "#56609F") + (on ? p("M0 -49 C-5 -53 -3 -58 0 -63 C3 -58 5 -53 0 -49Z", "#FF9F3E") : "") + p("M-11 -66 H11 L0 -76Z", "#1E2250") + r(-10, -47, 20, 3.4, 1, "#1E2250");
  /* the signpost with the two look-alikes: origin on the ground. a points left, b right; hit = "a" | "b" lights that board */
  const signpost = (a, b, hit) => { const W = 92, fs = Math.min(fitText(a, 21, W - 24), fitText(b, 21, W - 24)), board = (y, s, left, on) => (on ? g(`translate(0 ${y})`, p(left ? "M-60 14 L-42 -4 H52 V32 H-42Z" : "M60 14 L42 -4 H-52 V32 H42Z", "#FFD87A", ' opacity=".5"')) : "") + g(`translate(0 ${y})`, p(left ? "M-54 14 L-38 0 H46 V28 H-38Z" : "M54 14 L38 0 H-46 V28 H38Z", on ? "#FFE27A" : "#F2DDB8"), p(left ? "M-38 28 L-54 14 L-52 12 L-37 25 H46 V28Z" : "M38 28 L54 14 L52 12 L37 25 H-46 V28Z", "#B98F5B", ' opacity=".6"'), txt(left ? 4 : -4, 14 + fs * .35, s, fs, INK)); return r(-4, -132, 8, 132, 2, "#7A5638") + r(-10, -4, 20, 6, 3, "#5C3F28") + board(-124, a, true, hit === "a") + board(-88, b, false, hit === "b"); };

  /* ---------- Grammar Gym ---------- */
  place.gym = () => r(X0, -700, WD, 1150, 0, "#CBE2F6") + r(X0, 222, WD, 46, 0, "#F2936B") + r(X0, 218, WD, 5, 0, "#fff") + rep(8, i => win(X0 + 20 + i * 132, 138, 84, 40, "#EFFAFF", "#8FB6D8")) +
    // wall bars, rings, a mirror
    [-120, 540].map(x => r(x, 132, 7, 136, 2, "#B5773F") + r(x + 74, 132, 7, 136, 2, "#B5773F") + rep(9, i => r(x + 4, 142 + i * 14, 72, 5, 2.5, "#E3AC6E"))).join("") + l("M60 60 V186 M96 60 V186", "#8A6A5A", 2.6) + [60, 96].map(x => `<circle cx="${x}" cy="196" r="10" fill="none" stroke="#C98A4E" stroke-width="5"/>`).join("") +
    ground(268, "#E7B06C") + r(X0, 268, WD, 5, 0, "#C98A4E") + rep(4, i => r(X0, 290 + i * 34, WD, 2.4, 0, "#D3995A")) + p("M30 292 H370 L392 322 H8Z", "#5B6FD0") + p("M8 322 H392 V329 H8Z", "#4657AE") + p("M-130 400 Q200 352 530 400 L560 440 H-160Z", "#5B6FD0") +
    // kettlebells and a ball in the corner
    c(-22, 284, 13, "#3A3560") + l("M-30 272 Q-22 256 -14 272", "#3A3560", 5) + c(10, 286, 10, "#EF4452") + l("M4 277 Q10 264 16 277", "#EF4452", 4) + c(478, 270, 24, "#F06CA0") + p("M456 262 Q478 252 500 262 M455 276 Q478 286 501 276", "none", ' stroke="#D94F86" stroke-width="3"');
  /* the bar: origin = its middle. plates = colours from the inside out, taken left, right, left …; hop marks the newest */
  const PLATE = ["#EF4452", "#3E86E0", "#3FB56B", "#FFC938", "#8458C4"];
  const bar = plates => { let s = r(-128, -3, 256, 6, 3, "#8A93AE") + r(-34, -3.6, 68, 7.2, 3, "#6B7492") + r(-62, -7, 6, 14, 2, "#6B7492") + r(56, -7, 6, 14, 2, "#6B7492"); plates.forEach((f, i) => { const k = Math.floor(i / 2), h = 58 - k * 5, side = i % 2 ? 1 : -1, x = side * (69 + k * 10); s += `<g class="wd-plate${i === plates.length - 1 ? " new" : ""}">${r(x - 4.6, -h / 2, 9.2, h, 3.4, f)}${r(x - 4.6, -h / 2, 3, h, 1.5, "#fff", ' opacity=".28"')}</g>`; }); return s; };

  /* Leo holds the bar over his head: arms that reach it, drawn over the cheering Leo (same origin and size as he) */
  const lift = plates => l("M-27 -56 Q-56 -78 -51 -196 M27 -56 Q56 -78 51 -196", "#FFD45C", 14) + g("translate(0 -200) scale(1.5)", bar(plates)) + c(-51, -198, 10, "#F5B935") + c(51, -198, 10, "#F5B935");
  /* the bar on the floor in front of him */
  const hair = plates => g("translate(0 -40) scale(1.5)", bar(plates));

  /* ---------- Sandbox: the beach. A castle in ten parts ---------- */
  place.beach = () => sky("#A9E3F7", "#C2ECF7", "#DDF6F6", 70, 160) + c(70, 146, 32, "#FFD45C") + cloud(230, 134, .9, "#fff") + cloud(-170, 150, 1, "#fff") + cloud(520, 128, 1.1, "#fff") + r(X0, 218, WD, 40, 0, "#35B4CF") + rep(14, i => l(`M${X0 + 20 + i * 76} ${228 + (i % 3) * 8} q10 -6 20 0 t20 0`, "#8EDDE8", 3)) + p(`M${X0} 262 V252 Q-200 244 -60 252 T220 250 T500 252 T${X1} 248 V262Z`, "#FFFFFF") +
    p("M470 224 L486 224 L483 214 H472Z M476 213 V190 L492 208 H476Z", "#fff") + p("M462 224 H496 L489 233 H469Z", "#EF4452") +
    p(`M${X0} 445 V260 Q-200 250 -60 258 T220 256 T500 258 T${X1} 254 V445Z`, "#F6DCA0") + p(`M${X0} 268 V260 Q-200 250 -60 258 T220 256 T500 258 T${X1} 254 V262 Q600 258 500 266 T220 264 T-60 266 T${X0} 268Z`, "#E3C17E") + rep(34, i => e(X0 + 12 + i * 31, 280 + (i * 37) % 130, 7, 1.8, "#E3C17E")) +
    // the umbrella and a towel
    g("translate(-96 296) rotate(-10)", r(-3, -128, 6, 130, 2, "#fff"), p("M-66 -100 C-60 -146 60 -146 66 -100 Q44 -110 22 -100 Q0 -110 -22 -100 Q-44 -110 -66 -100Z", "#EF4452"), p("M-22 -100 C-24 -128 -10 -138 0 -138 C10 -138 24 -128 22 -100 Q0 -110 -22 -100Z", "#fff"), c(0, -139, 4, "#EF4452")) + p("M-60 300 L10 300 L-4 288 H-56Z", "#5B8DEF") + p("M-34 300 H-20 L-24 288 H-36Z", "#fff") +
    g("translate(462 298)", p("M-15 -26 H15 L11 0 H-11Z", "#EF4452"), r(-17, -30, 34, 6, 3, "#C9343B"), l("M-14 -30 Q0 -52 14 -30", "#FFD45C", 3), l("M26 0 L40 -34", "#FFD45C", 4), p("M20 -4 L32 1 L28 12 Q18 12 18 4Z", "#5B8DEF"));
  const SAND = "#EBC57E", SANDD = "#D3A65A", SANDL = "#F7DDA4";
  const tower = (x, w, h, y) => r(x, y - h, w, h, 1, SAND) + r(x + w * .72, y - h, w * .28, h, 0, SANDD, ' opacity=".6"') + rep(3, i => r(x - 3 + i * (w + 6 - w * .24) / 2, y - h - 8, w * .24, 10, 1, SAND)) + r(x - 3, y - h - 1, w + 6, 5, 1, SANDL);
  /* the parts in the order they are built; origin = the middle of the castle on the sand */
  const CASTLE = [
    () => p("M-112 2 Q-96 -20 0 -20 Q96 -20 112 2 Q0 12 -112 2Z", SANDD) + p("M-100 -4 Q-84 -20 0 -20 Q84 -20 100 -4 Q0 4 -100 -4Z", SAND),
    () => tower(-80, 34, 54, -8), () => tower(46, 34, 54, -8), () => r(-50, -44, 100, 38, 1, SAND) + r(-50, -47, 100, 5, 1, SANDL) + rep(5, i => r(-48 + i * 21, -54, 12, 9, 1, SAND)),
    () => p("M-14 -6 V-26 Q0 -42 14 -26 V-6Z", "#8A5A3C") + l("M-7 -6 V-31 M0 -6 V-34 M7 -6 V-31", "#6B4228", 2), () => tower(-22, 44, 92, -44),
    () => r(-68, -44, 8, 14, 4, "#8A5A3C") + r(60, -44, 8, 14, 4, "#8A5A3C") + r(-5, -112, 10, 18, 5, "#8A5A3C"), () => l("M-63 -70 V-96", "#7A4B33", 3) + p("M-63 -96 L-42 -89 L-63 -82Z", "#5B8DEF") + l("M63 -70 V-96", "#7A4B33", 3) + p("M63 -96 L84 -89 L63 -82Z", "#5B8DEF"),
    () => [[-88, 0], [-38, 2], [38, 2], [90, 0]].map(([x, y], i) => p(`M${x} ${y + 5} C${x - 13} ${y + 2} ${x - 10} ${y - 12} ${x} ${y - 11} C${x + 10} ${y - 12} ${x + 13} ${y + 2} ${x} ${y + 5}Z`, i % 2 ? "#FF9DB5" : "#FFF7EC") + l(`M${x} ${y + 4} V${y - 8} M${x} ${y + 4} L${x - 6} ${y - 6} M${x} ${y + 4} L${x + 6} ${y - 6}`, i % 2 ? "#E0728F" : "#E3C9A5", 1.4)).join(""),
    () => l("M0 -144 V-180", "#7A4B33", 3.4) + p("M0 -180 L32 -169 L0 -158Z", "#EF4452") + p("M6 -173 l2 4 4 .4 -3 3 .8 4 -3.800 -2 -3.800 2 .8 -4 -3 -3 4 -.4Z", "#FFD45C")
  ];
  const castle = k => rep(Math.min(10, k), i => `<g class="wd-part${i === k - 1 ? " new" : ""}">${CASTLE[i]()}</g>`);

  /* ---------- Island Hopper: an island that comes to life, one thing for each of its fifteen phrases ---------- */
  const SKIES = [["#A6E4F7", "#C3EEF8", "#E0F8F6", "#2FB3CF", "#FFD45C", "#7CCB74", "#5FB567"], ["#FFC9B0", "#FFDCC4", "#FFEEDA", "#4C9FD0", "#FF9A5C", "#9CC56A", "#7DAE56"], ["#BFE8D8", "#D5F2E3", "#EDFAEC", "#29A9A6", "#FFE27A", "#5FBE8A", "#45A474"], ["#CFC6F2", "#DED7F8", "#F0EBFC", "#5C7FD6", "#FFB9C6", "#86C28E", "#68A878"]];
  place.isle = o => {
    const K = SKIES[((o && o.k) || 0) % SKIES.length];
    return sky(K[0], K[1], K[2], 330, 170) + c(372, 160, 30, K[4]) + cloud(40, 146, .9, "#fff") + cloud(-190, 160, 1.1, "#fff") + cloud(530, 142, 1, "#fff") + r(X0, 236, WD, 210, 0, K[3]) + r(X0, 236, WD, 4, 0, "#fff", ' opacity=".5"') +
      rep(22, i => l(`M${X0 + 10 + i * 49} ${250 + (i * 23) % 50} q8 -5 16 0 t16 0`, "#fff", 2.4, ' opacity=".35"')) +
      p("M-46 306 Q-30 266 52 260 Q200 246 352 260 Q442 266 462 306Z", "#fff", ' opacity=".6"') + p("M-34 306 Q-16 270 56 264 Q200 250 348 264 Q432 270 450 306Z", "#F8E0A8") + p("M-34 306 Q-26 288 -4 278 Q0 296 30 306Z", "#EACB86") +
      p("M4 272 Q40 226 122 232 Q150 178 206 180 Q262 182 280 230 Q366 226 402 272 Q200 258 4 272Z", K[5]) + p("M122 232 Q150 178 206 180 Q190 206 196 262 Q150 262 100 266 Q110 246 122 232Z", K[6], ' opacity=".55"') + p("M280 230 Q366 226 402 272 Q360 266 300 264 Q296 244 280 230Z", K[6], ' opacity=".55"') +
      p(`M-34 306 Q200 286 450 306 L462 330 Q200 350 -46 330Z`, "#F8E0A8") + p("M-46 330 Q200 350 462 330 L470 340 Q200 366 -54 340Z", "#fff", ' opacity=".6"') + rep(20, i => l(`M${X0 + 10 + i * 54} ${372 + (i * 29) % 60} q10 -6 20 0 t20 0`, "#fff", 3, ' opacity=".3"'));
  };
  const palm = (k, f) => l("M0 0 C6 -22 4 -40 -4 -58", "#9A6B43", 6.5) + l("M2 -14 l4 -2 M3 -28 l4 -1 M1 -42 l4 0", "#7D5230", 2) + g("translate(-4 -58)", [[-150, 1], [-105, .92], [-62, .92], [-22, 1], [18, .9], [198, .9]].map(([a, m]) => g(`rotate(${a}) scale(${m})`, p("M0 0 C10 -9 26 -8 34 2 C24 2 12 5 0 0Z", f || "#3FA35C"))).join(""), c(-3, 3, 3.6, "#7D5230"), c(4, 4, 3.6, "#8F6238"));
  const hut = (w, f, roof) => r(-w / 2, -26, w, 26, 1.5, f) + p(`M${-w / 2 - 9} -24 L${-w * .16} -46 H${w * .16} L${w / 2 + 9} -24Z`, roof) + l(`M${-w / 2 - 3} -25 L${-w * .1} -44 M0 -25 V-45 M${w / 2 + 3} -25 L${w * .1} -44`, "#fff", 1.4, ' opacity=".35"') + p("M-6 0 V-13 Q0 -20 6 -13 V0Z", "#5C3F28");
  /* origin of each thing, then its drawing; the order is the order of the phrases */
  const ISLE = [
    [28, 270, () => palm(0)], [104, 262, () => hut(40, "#F2C38A", "#C9803F")], [160, 288, () => l("M-10 0 L10 -5 M-10 -5 L10 0", "#7A4B33", 4) + p("M0 -3 C-10 -9 -6 -19 0 -27 C6 -19 10 -9 0 -3Z", "#FF8A3D") + p("M0 -4 C-5 -8 -3 -13 0 -17 C3 -13 5 -8 0 -4Z", "#FFE27A")],
    [386, 272, () => palm(1, "#4DB56A")], [66, 292, () => rep(4, i => l(`M${-15 + i * 10} 2 V-9`, "#4E9A57", 2) + petals5(-15 + i * 10, -12, ["#FF8FB4", "#FFD45C", "#fff", "#FF9F3E"][i]))], [314, 290, () => l("M0 0 V-40", "#fff", 3) + p("M-24 -32 C-22 -52 22 -52 24 -32 Q12 -37 0 -37 Q-12 -37 -24 -32Z", "#EF4452") + p("M-9 -36 C-9 -48 9 -48 9 -36 Q0 -38 -9 -36Z", "#fff") + p("M10 2 L36 2 L40 -8 L30 -2 H12Z", "#5B8DEF")],
    [222, 187, () => p("M-9 0 L-6 -42 H6 L9 0Z", "#fff") + p("M-8 -12 L-7.200 -23 H7.200 L8 -12Z M-6.600 -33 L-6 -42 H6 L6.600 -33Z", "#EF4452") + r(-7, -52, 14, 10, 1, "#FFE27A") + p("M-10 -52 H10 L0 -61Z", "#EF4452")], [336, 254, () => hut(34, "#FFE2B0", "#E0725A")], [150, 212, () => l("M0 0 V-34", "#7A4B33", 3) + p("M0 -34 Q10 -38 18 -33 T32 -32 V-18 Q24 -16 16 -19 T0 -20Z", "#5B3FD9")],
    [204, 262, () => p("M-9 -56 Q0 -61 9 -56 L12 -4 Q0 4 -12 -4Z", "#8FDDF2") + l("M-4 -52 V-6 M3 -50 V-4", "#fff", 2.4, ' opacity=".9"') + e(0, 0, 21, 6, "#BDEFFA")], [220, 296, () => e(0, -7, 14, 10, "#4E9A57") + p("M-14 -6 A14 10 0 0 1 14 -6Z", "#6DBB74") + c(16, -7, 5, "#8CC873") + c(17.500, -8, 1.2, INK) + e(-9, 1, 4, 2.600, "#8CC873") + e(8, 1, 4, 2.600, "#8CC873")], [270, 292, () => p("M-12 0 C-12 -9 12 -9 12 0 C8 4 -8 4 -12 0Z", "#EF5D4A") + l("M-12 -2 l-7 -5 M12 -2 l7 -5 M-8 2 l-5 5 M8 2 l5 5", "#EF5D4A", 2.600) + c(-20, -9, 4, "#EF5D4A") + c(20, -9, 4, "#EF5D4A") + c(-4, -7, 2.200, "#fff") + c(4, -7, 2.200, "#fff") + c(-4, -7, 1, INK) + c(4, -7, 1, INK)],
    [27, 212, () => g("translate(2 -2) scale(.34)", TA.actor("pico", "happy"))], [150, 236, () => l("M-46 -4 Q0 16 44 -2", "#7A4B33", 1.800) + rep(5, i => { const x = -34 + i * 17, y = [2, 7, 8.500, 7, 3][i]; return c(x, y + 6, 6, ["#FFD45C", "#FF8FB4", "#8FE3C0", "#FFB45C", "#C3B2FF"][i]); })], [200, 262, () => ["#EF4452", "#FF9F3E", "#FFD94F", "#4CC27A", "#3E9BE8", "#7C5CE0"].map((f, i) => `<path d="M${-210 + i * 7} 0 A${210 - i * 7} ${128 - i * 7} 0 0 1 ${210 - i * 7} 0" fill="none" stroke="${f}" stroke-width="7.400" opacity=".9"/>`).join("")]
  ];
  function petals5(x, y, f){ return rep(5, i => c(n(x + Math.cos(i * 1.257) * 3.8), n(y + Math.sin(i * 1.257) * 3.8), 3, f)) + c(x, y, 2.2, "#F2A71B"); }
  /* st = how far each phrase is (0 not met, 1 met, 2 known). The rainbow stands behind everything, so it is drawn first. */
  const isle = (st, fresh) => [14].concat(rep14).map(i => st[i] ? `<g class="wd-thing${st[i] === 1 ? " ghost" : ""}${i === fresh ? " new" : ""}" data-i="${i}" transform="translate(${ISLE[i][0]} ${ISLE[i][1]})"><g class="in">${ISLE[i][2]()}</g></g>` : "").join("");
  const rep14 = Array.from({length:14}, (_, i) => i).sort((a, b) => ISLE[a][1] - ISLE[b][1]);
  /* Leo's boat: origin on the water, under the middle */
  const boat = who => (who || "") + p("M-46 -18 H46 L34 4 H-34Z", "#C9603A") + p("M-46 -18 H46 L43 -12 H-43Z", "#F6E3C6") + l("M20 -18 V-84", "#7A4B33", 4) + p("M24 -82 Q50 -52 46 -26 H24Z", "#fff") + p("M16 -76 L-8 -28 H16Z", "#FFD45C") + l("M-58 6 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0", "#fff", 3, ' opacity=".7"');

  /* ---------- Card Clash: the arena ---------- */
  const HALLS = [["#3A2560", "#4B3178", "#5C3D90", "#7A55B5", "#E8A24C"], ["#173F3F", "#1F5250", "#296663", "#3F8A80", "#F2C14E"], ["#4A1D2E", "#64273A", "#7E3246", "#A5485A", "#FFB05C"]];
  place.arena = o => {
    const K = HALLS[((o && o.k) || 0) % 3], col = x => r(x, 96, 30, 176, 2, K[3]) + r(x + 21, 96, 9, 176, 0, "#000", ' opacity=".14"') + r(x - 7, 88, 44, 12, 2, K[4]) + r(x - 7, 262, 44, 12, 2, K[4]);
    const torch = x => c(x, 158, 30, "#FFB84D", ' opacity=".25"') + r(x - 3, 168, 6, 30, 2, "#2A1B45") + p(`M${x - 9} 170 H${x + 9} L${x + 6} 178 H${x - 6}Z`, "#2A1B45") + p(`M${x} 170 C${x - 13} 160 ${x - 7} 146 ${x} 136 C${x + 7} 146 ${x + 13} 160 ${x} 170Z`, "#FF8A3D") + p(`M${x} 170 C${x - 6} 164 ${x - 4} 156 ${x} 150 C${x + 4} 156 ${x + 6} 164 ${x} 170Z`, "#FFE27A");
    const crowd = (y, f, k) => rep(38, i => c(X0 + 10 + i * 28 + (k % 2) * 14, y + (i * 7) % 5, 13, f) + (i % 3 === k ? p(`M${X0 + 1 + i * 28 + (k % 2) * 14} ${y - 6} l3 -13 l7 8Z M${X0 + 19 + i * 28 + (k % 2) * 14} ${y - 6} l-3 -13 l-7 8Z`, f) : "")) + r(X0, y + 4, WD, 40, 0, f);
    return r(X0, -700, WD, 1150, 0, K[0]) + c(200, 240, 330, K[1]) + c(200, 250, 220, K[2]) + crowd(206, K[1], 0) + crowd(226, K[0], 1) + r(X0, 244, WD, 30, 0, K[3]) + r(X0, 244, WD, 5, 0, K[4]) + rep(27, i => r(X0 + 8 + i * 40, 254, 24, 14, 2, "#000", ' opacity=".13"')) +
      [-290, -150, 520, 660].map(col).join("") + torch(-80) + torch(480) + [-220, 600].map(x => p(`M${x - 16} 96 H${x + 16} V176 L${x} 162 L${x - 16} 176Z`, K[4])).join("") +
      ground(272, "#E3C08C") + r(X0, 272, WD, 5, 0, "#C79F66") + e(200, 304, 236, 26, "#F0D5A6") + e(200, 304, 198, 19, "#E3C08C") + rep(26, i => e(X0 + 20 + i * 41, 330 + (i * 47) % 90, 12, 3, "#C79F66", ' opacity=".5"'));
  };
  /* the three foes: origin between the feet. mood: happy (sure of itself), wow (hit), angry (its turn), sad (beaten), cheer (laughs at a miss) */
  const FOES = [
    // the Typo Imp: small, quick, a pencil behind its back and the wrong letter on its belly
    {h:150, w:130, draw:m => {
      const F = "#C6457F", D = "#9C2F62", up = m === "cheer" || m === "wow";
      return TA.shadow(38) + l("M20 -22 C54 -10 62 -36 50 -52", D, 6) + p("M50 -52 L41 -58 L56 -66 L60 -49Z", D) +
        p("M-22 -70 C-52 -98 -66 -92 -72 -76 C-62 -78 -58 -72 -58 -64 C-50 -70 -44 -64 -44 -56 C-36 -62 -26 -60 -22 -54Z", "#5C3D90") + p("M22 -70 C52 -98 66 -92 72 -76 C62 -78 58 -72 58 -64 C50 -70 44 -64 44 -56 C36 -62 26 -60 22 -54Z", "#5C3D90") +
        e(-13, -5, 14, 7, D) + e(13, -5, 14, 7, D) + p("M-26 -12 C-32 -44 -24 -72 0 -72 C24 -72 32 -44 26 -12 C22 -4 -22 -4 -26 -12Z", F) + e(0, -32, 16, 20, "#F7B7CF") + txt(0, -23, "ǝ", 26, D) +
        TA.arm(-1, up ? "up" : m === "angry" ? "wave" : "hip", 23, -54, .85, 11, F, D) + TA.arm(1, up ? "up" : m === "angry" ? "up" : "hold", 23, -54, .85, 11, F, D) + (m === "angry" ? g("translate(39 -84) rotate(24)", r(-4, -40, 8, 52, 2, "#FFC938"), p("M-4 -40 L0 -52 L4 -40Z", "#F6D9B0"), r(-4, 10, 8, 7, 1.5, "#FF8FA3")) : "") +
        p("M-42 -96 L-66 -112 L-40 -112Z M42 -96 L66 -112 L40 -112Z", F) + p("M-40 -100 L-56 -109 L-39 -108Z M40 -100 L56 -109 L39 -108Z", "#F7B7CF") + p("M-30 -122 C-38 -140 -30 -150 -24 -152 C-24 -142 -18 -136 -14 -130Z M30 -122 C38 -140 30 -150 24 -152 C24 -142 18 -136 14 -130Z", "#F2E3C6") +
        p("M-44 -98 C-46 -124 -24 -134 0 -134 C24 -134 46 -124 44 -98 C42 -76 24 -66 0 -66 C-24 -66 -42 -76 -44 -98Z", F) + e(-17, -100, 12, 14, "#fff") + e(17, -100, 12, 14, "#fff") + TA.eyes(m === "cheer" ? "cheer" : m, 15, -99, 6.5, {brow:m === "sad" || m === "angry" || m === "wow", browCol:D}) + (m === "happy" ? l("M-29 -114 L-8 -107 M29 -114 L8 -107", D, 4.5) : "") +
        (m === "wow" || m === "sad" ? TA.mouth(m, -80, 9) : p("M-17 -84 Q0 -78 17 -84 Q12 -68 0 -68 Q-12 -68 -17 -84Z", "#5A1E3C") + p("M-11 -82 L-7 -75 L-3 -81Z M11 -82 L7 -75 L3 -81Z", "#fff"));
    }},
    // the Grammar Troll: big and slow, with an exclamation mark for a club
    {h:196, w:176, draw:m => {
      const F = "#6FA06A", D = "#4F7D52", up = m === "angry" || m === "cheer";
      const club = g(up ? "translate(66 -112) rotate(28)" : "translate(66 -34) rotate(-14)", p("M-7 14 L-15 -58 Q0 -72 15 -58 L7 14Z", "#F2C14E") + p("M3 14 L6 -65 Q13 -63 15 -58 L7 14Z", "#D79E2C") + c(0, 30, 10, "#F2C14E"));
      return TA.shadow(58) + e(-24, -8, 24, 11, D) + e(24, -8, 24, 11, D) + p("M-52 -16 C-62 -70 -44 -118 0 -118 C44 -118 62 -70 52 -16 C44 -4 -44 -4 -52 -16Z", F) + e(0, -48, 32, 34, "#A9CC97") + p("M-52 -34 Q0 -18 52 -34 L50 -12 Q36 -2 26 -14 Q14 0 0 -13 Q-14 0 -26 -14 Q-36 -2 -50 -12Z", "#8A5A3C") + p("M-52 -34 Q0 -18 52 -34 L51 -26 Q0 -10 -51 -26Z", "#6B4228") + club +
        TA.arm(-1, m === "wow" ? "out" : m === "cheer" ? "up" : "hip", 47, -84, 1.25, 20, F, D) + TA.arm(1, up ? "up" : m === "wow" ? "out" : "down", 47, -84, 1.25, 20, F, D) +
        p("M-52 -138 L-82 -152 L-52 -158Z M52 -138 L82 -152 L52 -158Z", F) + p("M-58 -132 C-60 -168 -32 -184 0 -184 C32 -184 60 -168 58 -132 C56 -106 30 -96 0 -96 C-30 -96 -56 -106 -58 -132Z", F) + p("M-46 -168 C-44 -192 -22 -196 -14 -188 C-8 -200 10 -200 14 -188 C24 -196 44 -190 46 -168 Q24 -182 0 -178 Q-24 -182 -46 -168Z", "#3F6B45") +
        TA.eyes(m === "cheer" ? "cheer" : m, 22, -146, 7.500, {brow:false}) + (m === "sad" ? l("M-38 -160 L-14 -166 M38 -160 L14 -166", "#3F6B45", 7) : m === "wow" ? l("M-38 -168 L-14 -170 M38 -168 L14 -170", "#3F6B45", 7) : l("M-38 -168 L-12 -160 M38 -168 L12 -160", "#3F6B45", 7)) + e(0, -132, 15, 11, D) + c(-6, -129, 2.6, "#2E5236") + c(6, -129, 2.6, "#2E5236") +
        (m === "sad" ? TA.mouth("sad", -114, 14, {w:4}) : m === "wow" ? e(0, -110, 9, 8, "#5A2B3E") : p("M-28 -118 Q0 -108 28 -118 Q20 -100 0 -100 Q-20 -100 -28 -118Z", "#5A2B3E")) + (m === "sad" ? "" : p("M-22 -112 L-16 -126 L-11 -111Z M22 -112 L16 -126 L11 -111Z", "#FFF7E0"));
    }},
    // the Word Wyrm: a dragon with pages for wings
    {h:206, w:210, draw:m => {
      const F = "#7A55C0", D = "#5A3E94", up = m === "angry" || m === "cheer" || m === "wow";
      const wing = s => g(`translate(${s * 34} -92) scale(${s} 1) rotate(${up ? -26 : 0})`, p("M0 0 C16 -44 48 -58 74 -52 L70 -6 C52 -10 36 -2 26 14Z", "#FFF7E6") + l("M18 -20 L62 -38 M22 -10 L66 -26 M26 0 L66 -14", "#C9B9DE", 2.6) + l("M0 0 C16 -44 48 -58 74 -52", D, 6));
      return TA.shadow(60) + l("M34 -20 C84 -4 100 -40 80 -58", F, 13) + p("M80 -58 L66 -66 L88 -82 L96 -58Z", "#FFB84D") + wing(-1) + wing(1) +
        e(-22, -8, 22, 10, D) + e(22, -8, 22, 10, D) + p("M-44 -16 C-54 -62 -38 -108 0 -108 C38 -108 54 -62 44 -16 C36 -4 -36 -4 -44 -16Z", F) + p("M-26 -16 C-32 -56 -22 -92 0 -92 C22 -92 32 -56 26 -16 C20 -8 -20 -8 -26 -16Z", "#FFD9A0") + l("M-24 -74 Q0 -66 24 -74 M-27 -54 Q0 -45 27 -54 M-27 -34 Q0 -25 27 -34", "#EDB876", 3) +
        TA.arm(-1, up ? "out" : "hold", 38, -78, 1, 14, F, D) + TA.arm(1, up ? "out" : "hold", 38, -78, 1, 14, F, D) +
        p("M-34 -166 C-46 -186 -38 -200 -30 -206 C-30 -190 -20 -182 -14 -176Z M34 -166 C46 -186 38 -200 30 -206 C30 -190 20 -182 14 -176Z", "#FFB84D") + p("M-6 -178 L0 -196 L6 -178Z", "#FFB84D") + p("M-46 -138 C-50 -168 -26 -180 0 -180 C26 -180 50 -168 46 -138 C44 -108 24 -96 0 -96 C-24 -96 -44 -108 -46 -138Z", F) +
        p("M-34 -120 C-34 -136 34 -136 34 -120 C34 -102 18 -96 0 -96 C-18 -96 -34 -102 -34 -120Z", "#9B7AD9") + c(-10, -122, 3, D) + c(10, -122, 3, D) + e(-19, -148, 12, 13, "#FFF3B8") + e(19, -148, 12, 13, "#FFF3B8") + TA.eyes(m === "cheer" ? "cheer" : m, 18, -147, 6.800, {brow:false}) + (m === "sad" ? l("M-32 -160 L-10 -166 M32 -160 L10 -166", D, 5.500) : m === "wow" ? "" : l("M-33 -166 L-9 -157 M33 -166 L9 -157", D, 5.500)) +
        (m === "angry" ? p("M-20 -112 Q0 -106 20 -112 Q16 -98 0 -98 Q-16 -98 -20 -112Z", "#5A1E3C") + p("M0 -98 C-14 -86 -10 -70 0 -58 C10 -70 14 -86 0 -98Z", "#FF8A3D") + p("M0 -96 C-7 -88 -5 -78 0 -72 C5 -78 7 -88 0 -96Z", "#FFE27A") : m === "wow" ? e(0, -106, 8, 7, "#5A1E3C") : m === "sad" ? TA.mouth("sad", -108, 13, {w:4}) : p("M-22 -112 Q0 -102 22 -112 Q16 -98 0 -98 Q-16 -98 -22 -112Z", "#5A1E3C") + p("M-15 -109 L-11 -102 L-7 -107Z M15 -109 L11 -102 L7 -107Z", "#fff"));
    }}
  ];
  const foe = (k, mood) => FOES[k % 3].draw(mood || "happy");

  /* ---------- Pattern drills: eight birds on a wire, one for every sentence you can say ---------- */
  const BIRDS = [["#EF6A5A", "#C94B3E"], ["#FFC938", "#E0A021"], ["#5B8DEF", "#3F6CC9"], ["#5FC27A", "#3F9E5C"], ["#A97BE0", "#8458C4"], ["#FF9F4A", "#E07C26"], ["#4FC3D0", "#2F9CAA"], ["#FF8FB4", "#DE6791"]];
  place.wire = () => sky("#BCE6F5", "#D2F0F5", "#EAF9F4", 90, 150) + c(80, 150, 30, "#FFD45C") + cloud(190, 150, .8, "#fff") + cloud(420, 146, 1, "#fff") + cloud(-190, 158, 1, "#fff") + hills(256, 24, 190, "#B6E0B4", 20) + hills(276, 14, 130, "#98D29C", 70) +
    [[-250, 88, 84, "#F2A48F", "#A8475F"], [-150, 70, 62, "#A9D6E8", "#3E6FA8"], [-20, 64, 50, "#FFD98F", "#C96A3B"], [140, 76, 58, "#D3BEF2", "#6C56B8"], [300, 66, 48, "#F7B7A8", "#B84C5A"], [440, 84, 70, "#B6DDA8", "#4E8F4A"], [570, 80, 86, "#9CCBE8", "#3E6FA8"]].map(([x, w, h, f, roof]) => house(x, 312, w, h, {f, roof, cols:2, ww:13, wh:15})).join("") + ground(310, "#8FC77E");
  place.wires = () => r(-82, 176, 8, 140, 2, "#8A6A5A") + r(-104, 188, 52, 6, 2, "#8A6A5A") + r(476, 176, 8, 140, 2, "#8A6A5A") + r(454, 188, 52, 6, 2, "#8A6A5A") + l("M-320 176 Q-200 200 -78 190 Q200 226 480 190 Q600 200 720 176", "#5B4A66", 2.4);
  const wireY = x => { const q = (x + 78) / 558; return n(190 + 72 * q * (1 - q)); };
  /* state: 0 nobody there yet, 1 it has landed (repeated), 2 it sings (recalled) */
  const bird = (k, st) => { const [a, b] = BIRDS[k % 8]; return !st ? "" : p("M-14 -6 L-32 2 L-28 -10 L-13 -14Z", b) + e(0, -13, 16, 13.5, a) + e(3, -8.500, 9, 7.500, "#FFF7E6") + c(9, -24, 10.500, a) + p("M-12 -16 C-6 -24 6 -20 6 -12 C2 -4 -10 -4 -12 -16Z", b) + (st === 2 ? p("M18 -28 L29 -31 L20 -24Z", "#F28C1A") + p("M19 -23 L28 -18 L17 -19Z", "#F28C1A") + l("M8 -27 q3 -3.500 6 0", INK, 2) : p("M18 -26 L29 -22.500 L18 -19.500Z", "#F28C1A") + c(11.500, -26, 2.200, INK) + c(12.200, -26.800, .7, "#fff")) + l("M-3 0 V4 M4 0 V4", "#F28C1A", 2) + (st === 2 ? l("M34 -36 V-48 L41 -50 V-39", INK, 1.800) + e(31.800, -35.500, 3, 2.300, INK) + e(38.800, -38.500, 3, 2.300, INK) : ""); };

  return {place, plant, can, txt, fitText, rep, HEADS, ledge, ZONES, camp, flag, heart, tag, lineY, camera, photo, station, stop, train, lantern, signpost, bar, PLATE, castle, isle, ISLE, boat, foe, FOES, wireY, bird, lift, hair};
})();
const WA_BAND = "-110 128 620 178", WA_FULL = "0 90 400 350";
