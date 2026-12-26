/* ===================== Story Mode pictures: the cast =====================
   Flat paper-cut SVG in the same family as Leo's head (mascot.js): no outlines, no gradients, no ids, so the
   same picture can sit on the page twice (once gray, once in colour).
   taleActor(id, mood) returns an SVG group whose origin is between the feet, y going up the screen.
   Moods: happy (default), cheer, sad, think, wow, wink, sleep, angry, mute (no mouth: the Silence took the voice).
   TALE_CAST[id] = {h: height, w: width, draw(mood)}; heights are what the balloon and the strip use. */
const TA = (() => {
  const INK = "#2D1B69";
  const e = (cx, cy, rx, ry, f, x) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"${x || ""}/>`;
  const c = (cx, cy, r, f, x) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"${x || ""}/>`;
  const p = (d, f, x) => `<path d="${d}" fill="${f}"${x || ""}/>`;
  const l = (d, col, w, x) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x || ""}/>`;
  const r = (x, y, w, h, rx, f, a) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"${a || ""}/>`;
  const g = (tr, ...k) => `<g transform="${tr}">${k.join("")}</g>`;
  const n = v => Math.round(v * 10) / 10;

  /* both eyes at ±dx; R = size. Ink eyes with a light in them, like Leo's pupils. */
  function eyes(m, dx, y, R, o){
    o = o || {};
    const col = o.ink || INK, w = o.w || Math.max(2.6, R * .62);
    const one = side => {
      const x = side * dx + (o.cx || 0);
      if(m === "cheer" || (m === "wink" && side > 0)) return l(`M${n(x - R * 1.1)} ${n(y + R * .4)} Q${n(x)} ${n(y - R * 1.3)} ${n(x + R * 1.1)} ${n(y + R * .4)}`, col, w);
      if(m === "sleep") return l(`M${n(x - R * 1.1)} ${n(y)} Q${n(x)} ${n(y + R * 1.2)} ${n(x + R * 1.1)} ${n(y)}`, col, w);
      const k = m === "wow" ? 1.2 : 1, lx = m === "think" ? R * .3 : 0, ly = m === "think" ? -R * .45 : m === "sad" ? R * .2 : 0;
      return e(n(x + lx), n(y + ly), n(R * .84 * k), n(R * 1.18 * k), col) + c(n(x + lx + R * .26), n(y + ly - R * .45), n(R * .34 * k), "#fff");
    };
    const b = o.brow === false ? "" : brows(m, dx, y - R * 2.1, R, o.browCol || col, o.cx || 0);
    return one(-1) + one(1) + b;
  }
  function brows(m, dx, y, R, col, cx){
    const w = Math.max(2.4, R * .5), a = R * 1.05;
    const at = side => {
      const x = cx + side * dx, inn = x - side * a, out = x + side * a;
      if(m === "sad") return l(`M${n(inn)} ${n(y - R * .5)} Q${n(x)} ${n(y - R * .1)} ${n(out)} ${n(y + R * .5)}`, col, w);
      if(m === "angry") return l(`M${n(inn)} ${n(y + R * .75)} L${n(out)} ${n(y - R * .35)}`, col, w);
      if(m === "think" && side > 0) return l(`M${n(inn)} ${n(y - R * .1)} Q${n(x)} ${n(y - R * .9)} ${n(out)} ${n(y - R * .2)}`, col, w);
      if(m === "wow") return l(`M${n(inn)} ${n(y - R * .3)} Q${n(x)} ${n(y - R * 1.1)} ${n(out)} ${n(y - R * .3)}`, col, w);
      return "";
    };
    return at(-1) + at(1);
  }
  /* a mouth centred on 0,y; k = half width */
  function mouth(m, y, k, o){
    o = o || {};
    const col = o.ink || INK, w = o.w || 3, cx = o.cx || 0;
    if(m === "mute") return "";
    if(m === "cheer") return p(`M${cx - k} ${y - 1} Q${cx} ${y - 3} ${cx + k} ${y - 1} Q${cx + k * .85} ${n(y + k * 1.35)} ${cx} ${n(y + k * 1.4)} Q${n(cx - k * .85)} ${n(y + k * 1.35)} ${cx - k} ${y - 1}Z`, "#7A2E4E") + e(cx, n(y + k * .98), n(k * .55), n(k * .36), "#FF7A8A");
    if(m === "sad" || m === "angry") return l(`M${n(cx - k * .7)} ${n(y + k * .5)} Q${cx} ${n(y - k * .25)} ${n(cx + k * .7)} ${n(y + k * .5)}`, col, w);
    if(m === "wow") return e(cx, n(y + k * .4), n(k * .42), n(k * .55), "#7A2E4E");
    if(m === "think") return l(`M${n(cx - k * .5)} ${n(y + k * .3)} L${n(cx + k * .6)} ${n(y + k * .05)}`, col, w);
    if(m === "sleep") return e(cx, n(y + k * .3), n(k * .3), n(k * .26), "#7A2E4E");
    return l(`M${n(cx - k * .85)} ${y} Q${cx} ${n(y + k * 1.05)} ${n(cx + k * .85)} ${y}`, col, w);
  }
  const POSE = {cheer:["up", "up"], wow:["out", "out"], think:["down", "chin"], wink:["down", "wave"], angry:["hip", "hip"], sad:["down", "down"]};
  /* an arm from the shoulder (side*x, y); hand = colour of the paw */
  function arm(side, pose, x, y, k, w, col, hand){
    const sx = side * x;
    const E = {down:[side * (x + 9 * k), y + 27 * k, side * (x + 10 * k), y + 10 * k], up:[side * (x + 19 * k), y - 33 * k, side * (x + 19 * k), y - 6 * k], out:[side * (x + 31 * k), y - 5 * k, side * (x + 16 * k), y + 7 * k],
      wave:[side * (x + 24 * k), y - 24 * k, side * (x + 22 * k), y + 4 * k], chin:[side * (x - 11 * k), y - 5 * k, side * (x + 17 * k), y + 24 * k], hip:[side * (x - 3 * k), y + 25 * k, side * (x + 24 * k), y + 14 * k], hold:[side * (x + 13 * k), y + 10 * k, side * (x + 5 * k), y + 20 * k]}[pose] || [];
    return l(`M${n(sx)} ${n(y)} Q${n(E[2])} ${n(E[3])} ${n(E[0])} ${n(E[1])}`, col, w) + c(n(E[0]), n(E[1]), n(w * .62), hand || col);
  }
  const arms = (m, x, y, k, w, col, hand) => { const ps = POSE[m] || ["down", "down"]; return arm(-1, ps[0], x, y, k, w, col, hand) + arm(1, ps[1], x, y, k, w, col, hand); };
  const shadow = w => e(0, 1, w, w * .13, INK, ' opacity=".16"');
  /* the Zs over a sleeper; .tl-z keeps them readable when the character faces left (tale.css) */
  const zzz = (x, y) => `<g class="tl-z">${[[0, 0, 10], [13, -15, 13], [30, -34, 17]].map(([a, b, s]) => { const d = `M${x + a} ${y + b - s} h${s} l${-s} ${s} h${s}`; return `<g>${l(d, INK, 8, ' opacity=".4"')}${l(d, "#fff", 4)}</g>`; }).join("")}</g>`;
  const tear = (x, y) => p(`M${x} ${y} q5 9 0 13 q-5 -4 0 -13Z`, "#7CC8FF");

  /* ---------- the main cast ---------- */
  function leo(m){
    const head = lionSVG(m === "mute" ? "happy" : m, {crown:false}).replace(/^<svg[^>]*>/, '<svg x="-66" y="-196" width="132" height="132" viewBox="0 0 200 200">');
    return shadow(48) + l("M26 -22 C58 -16 62 -48 50 -62", "#F5B935", 9) + e(49, -66, 11, 13, "#DC7A12", ' transform="rotate(-18 49 -66)"') +
      e(-17, -6, 17, 9, "#F5B935") + e(17, -6, 17, 9, "#F5B935") +
      p("M-31 -12 C-37 -48 -28 -84 0 -84 C28 -84 37 -48 31 -12 C28 -3 -28 -3 -31 -12Z", "#FFD45C") + e(0, -32, 19, 24, "#FFF4D6") +
      arms(m, 27, -56, 1, 14, "#FFD45C", "#F5B935") + head +
      p("M-27 -74 Q0 -58 27 -74 Q20 -60 7 -59 L0 -42 L-7 -59 Q-20 -60 -27 -74Z", "#5B3FD9") + p("M-7 -59 L0 -42 L7 -59 Q0 -62 -7 -59Z", "#4326B8") + (m === "sleep" ? zzz(50, -174) : "");
  }
  /* rabbits: Nia, and her grandmother Rosa */
  function rabbit(m, o){
    const F = o.fur, D = o.furD;
    return shadow(40) +
      g("rotate(-9 -17 -118)", e(-17, -150, 11.5, 36, F), e(-17, -147, 5.6, 25, "#FFB9BE")) +
      (o.old || m === "sad" || m === "sleep"
        ? p("M10 -120 C12 -148 20 -166 34 -166 C52 -166 58 -146 56 -122 C55 -110 42 -110 42 -122 C42 -138 38 -146 34 -146 C28 -146 28 -132 28 -118Z", F) + l("M35 -156 C46 -156 49 -142 49 -124", "#FFB9BE", 6)
        : g("rotate(12 17 -118)", e(17, -150, 11.5, 36, F), e(17, -147, 5.6, 25, "#FFB9BE"))) +
      e(-15, -6, 17, 8, F) + e(15, -6, 17, 8, F) + e(-15, -3.5, 9, 3.4, D) + e(15, -3.5, 9, 3.4, D) +
      p("M-28 -13 C-34 -42 -26 -72 0 -72 C26 -72 34 -42 28 -13 C24 -5 -24 -5 -28 -13Z", o.coat) + p("M-3 -70 L3 -70 L4 -8 L-4 -8Z", o.coatD) + (o.old ? "" : c(8, -44, 2.6, "#FFD45C") + c(8, -30, 2.6, "#FFD45C")) +
      arms(m, 24, -54, .94, 12.5, o.coat, F) +
      p("M-44 -100 C-46 -128 -24 -138 0 -138 C24 -138 46 -128 44 -100 C43 -76 24 -66 0 -66 C-24 -66 -43 -76 -44 -100Z", F) + p("M-40 -86 C-34 -72 -18 -66 0 -66 C18 -66 34 -72 40 -86 C30 -78 16 -75 0 -75 C-16 -75 -30 -78 -40 -86Z", D) +
      e(-27, -89, 7.5, 4.8, "#FF9D9D", ' opacity=".75"') + e(27, -89, 7.5, 4.8, "#FF9D9D", ' opacity=".75"') +
      eyes(m === "mute" ? "sad" : m, 16, -102, 7) +
      (m === "cheer" ? mouth(m, -86, 8) + r(-4, -87, 8, 5.5, 1.6, "#fff") : m === "mute" ? "" : m === "happy" || m === "wink" ? l("M-7 -85 Q-3.5 -80 0 -85 Q3.5 -80 7 -85", INK, 2.6) + r(-3, -83, 6, 5, 1.4, "#fff") : mouth(m, -84, 7, {w:2.6})) +
      p("M-5 -93 Q0 -95.5 5 -93 Q3.5 -87.5 0 -87 Q-3.5 -87.5 -5 -93Z", "#E8667A") + (m === "sad" ? tear(24, -94) : "") + o.extra(m);
  }
  const nia = m => rabbit(m, {fur:"#FFF9F0", furD:"#E9DCCB", coat:"#2F74E0", coatD:"#235DBB", extra:() =>
    p("M-30 -72 Q0 -60 30 -72 Q33 -62 26 -58 Q0 -49 -26 -58 Q-33 -62 -30 -72Z", "#EF4452") + p("M-20 -60 L-7 -57 L-10 -34 L-24 -38Z", "#D12D3D") +
    l("M20 -58 L-26 -26", "#8A5226", 4.5) + r(-45, -32, 31, 25, 5, "#A9652F") + p("M-45 -28 Q-45 -32 -40 -32 L-19 -32 Q-14 -32 -14 -28 L-29.500 -17Z", "#C47A3C") + r(-38, -39, 17, 9, 1.5, "#fff") + c(-29.5, -17.5, 2.4, "#FFD45C") +
    p("M-31 -127 C-30 -147 -14 -150 0 -150 C14 -150 30 -147 31 -127 Q0 -139 -31 -127Z", "#2F74E0") + p("M-34 -125 Q0 -142 34 -125 Q33 -119 27 -120 Q0 -130 -27 -120 Q-33 -119 -34 -125Z", "#1D4C9E") + c(0, -139, 4.6, "#FFD45C")});
  const rosa = m => rabbit(m, {old:true, fur:"#CDC4DA", furD:"#B0A5C2", coat:"#D9628F", coatD:"#BC4775", extra:() =>
    p("M-33 -76 Q0 -60 33 -76 L40 -40 Q20 -48 0 -46 Q-20 -48 -40 -40Z", "#FFD9A8") + l("M-36 -44 L-38 -36 M-24 -48 L-25 -39 M-12 -49 L-12 -40 M12 -49 L12 -40 M24 -48 L25 -39 M36 -44 L38 -36", "#FFD9A8", 3) +
    c(0, -60, 5, "#EF4452") + c(-16, -102, 13, "none", ' stroke="#E0A021" stroke-width="3"') + c(16, -102, 13, "none", ' stroke="#E0A021" stroke-width="3"') + l("M-3 -103 Q0 -106 3 -103", "#E0A021", 3) +
    c(0, -147, 13, "#F3EFF8") + p("M-34 -124 C-30 -142 -14 -146 0 -146 C14 -146 30 -142 34 -124 Q18 -134 0 -126 Q-18 -134 -34 -124Z", "#F3EFF8")});
  function pico(m){
    const open = m === "cheer" || m === "wow", up = m === "cheer", flap = up ? 68 : m === "wow" ? 34 : 0;
    return shadow(26) + g("rotate(-62 14 -22)", p("M6 -26 L20 -26 L19 10 Q12 16 7 10Z", "#2BA6D9")) + g("rotate(-46 14 -20)", p("M6 -28 L20 -28 L17 6 Q12 12 7 6Z", "#EF4452")) +
      l("M-9 -10 L-10 -1 M9 -10 L10 -1", "#F08A24", 4) + l("M-16 -1 L-4 -1 M4 -1 L16 -1", "#F08A24", 4) +
      p("M-27 -44 C-29 -78 -20 -96 0 -96 C20 -96 29 -78 27 -44 C26 -20 14 -8 0 -8 C-14 -8 -26 -20 -27 -44Z", "#35B863") + p("M-16 -38 C-16 -54 16 -54 16 -38 C16 -22 8 -13 0 -13 C-8 -13 -16 -22 -16 -38Z", "#FFE27A") +
      g(`rotate(${flap} -23 -52)`, p("M-23 -56 C-37 -48 -39 -28 -30 -14 C-24 -20 -20 -34 -20 -50Z", "#1F9A4D"), p("M-35 -28 C-35 -20 -32 -16 -30 -14 C-27 -17 -24 -23 -23 -29Z", "#2BA6D9")) +
      g(`rotate(${-flap} 23 -52)`, p("M23 -56 C37 -48 39 -28 30 -14 C24 -20 20 -34 20 -50Z", "#1F9A4D"), p("M35 -28 C35 -20 32 -16 30 -14 C27 -17 24 -23 23 -29Z", "#2BA6D9")) +
      p("M-3 -92 C-14 -106 -14 -114 -10 -120 C-4 -114 0 -106 2 -94Z", "#EF4452") + p("M0 -92 C-2 -108 4 -118 11 -121 C13 -112 9 -102 6 -93Z", "#FFB938") +
      c(-12, -73, 12.5, "#fff") + c(12, -73, 12.5, "#fff") + eyes(m === "mute" ? "sad" : m, 10.5, -73, 6, {w:3.2, browCol:"#1F7A3F"}) +
      (open ? p("M-7 -58 Q0 -56 7 -58 Q6 -44 0 -43 Q-6 -44 -7 -58Z", "#7A2E4E") + p("M-6 -50 Q0 -46 6 -50 Q5 -41 0 -41 Q-5 -41 -6 -50Z", "#F08A24") : p("M-6 -56 Q0 -50 6 -56 Q5 -48 0 -47 Q-5 -48 -6 -56Z", "#DE7412")) +
      p("M-11 -62 Q0 -76 11 -62 Q9 -55 0 -50 Q-9 -55 -11 -62Z", "#FFA02E") + c(-3.5, -63, 1.2, "#B45A0C") + c(3.5, -63, 1.2, "#B45A0C");
  }
  function olga(m){
    const lost = m === "think" || m === "sad", gl = lost ? -128 : -96;
    const glasses = l("M-6 " + (gl - 1) + " Q0 " + (gl - 6) + " 6 " + (gl - 1), "#E0A021", 4) + c(-22, gl, 17.5, lost ? "none" : "#fff", ` fill-opacity="${lost ? 0 : .12}" stroke="#E0A021" stroke-width="4.500"`) + c(22, gl, 17.5, lost ? "none" : "#fff", ` fill-opacity="${lost ? 0 : .12}" stroke="#E0A021" stroke-width="4.500"`);
    const wing = (side, up) => up ? p(`M${side * 38} -62 C${side * 60} -84 ${side * 72} -104 ${side * 66} -122 C${side * 50} -114 ${side * 38} -92 ${side * 32} -72Z`, "#6F4A6B") : p(`M${side * 38} -76 C${side * 56} -56 ${side * 54} -24 ${side * 38} -10 C${side * 32} -28 ${side * 30} -52 ${side * 32} -72Z`, "#6F4A6B");
    const up = m === "cheer" || m === "wow";
    return shadow(40) + l("M-14 -6 L-14 -1 M14 -6 L14 -1", "#F2A33A", 5) + l("M-22 -1 L-6 -1 M6 -1 L22 -1", "#F2A33A", 5) +
      p("M-46 -60 C-48 -100 -46 -126 -44 -146 C-34 -142 -26 -138 -20 -133 C-8 -137 8 -137 20 -133 C26 -138 34 -142 44 -146 C46 -126 48 -100 46 -60 C45 -22 24 -5 0 -5 C-24 -5 -45 -22 -46 -60Z", "#8E6389") +
      p("M-30 -46 C-30 -66 30 -66 30 -46 C30 -22 16 -10 0 -10 C-16 -10 -30 -22 -30 -46Z", "#F6E3C6") + l("M-18 -44 q6 6 12 0 M-6 -44 q6 6 12 0 M6 -44 q6 6 12 0 M-12 -32 q6 6 12 0 M0 -32 q6 6 12 0 M-6 -21 q6 6 12 0", "#D8B48A", 3) +
      wing(-1, up) + wing(1, up) + p("M-42 -74 Q0 -52 42 -74 Q46 -62 38 -56 Q0 -38 -38 -56 Q-46 -62 -42 -74Z", "#1D9A94") + p("M-8 -57 L8 -57 L4 -47 L8 -34 L0 -39 L-8 -34 L-4 -47Z", "#157A75") +
      c(-21, -96, 24, "#F6E3C6") + c(21, -96, 24, "#F6E3C6") + c(-22, -96, 14.5, "#fff") + c(22, -96, 14.5, "#fff") + eyes(m === "mute" ? "sad" : m, 20.500, -96, 8.4, {brow:false}) +
      p("M-8 -86 Q0 -92 8 -86 Q7 -74 0 -69 Q-7 -74 -8 -86Z", "#F2A33A") + (m === "cheer" || m === "wow" ? p("M-6 -76 Q0 -71 6 -76 Q5 -66 0 -65 Q-5 -66 -6 -76Z", "#7A2E4E") : "") + glasses;
  }
  function tomas(m){
    const tray = m !== "cheer" && m !== "wow" && m !== "think";
    return shadow(54) + e(0, -62, 60, 55, "#A8602A") + p("M-58 -50 A60 55 0 0 0 58 -50 A58 40 0 0 1 -58 -50Z", "#8A4A1C") +
      l("M-34 -106 L-48 -84 L-40 -58 M34 -106 L48 -84 L40 -58 M-48 -84 L-60 -80 M48 -84 L60 -80", "#C9803F", 5) +
      e(-24, -7, 17, 9, "#6FA85B") + e(24, -7, 17, 9, "#6FA85B") +
      p("M-36 -14 C-42 -52 -30 -86 0 -86 C30 -86 42 -52 36 -14 C30 -5 -30 -5 -36 -14Z", "#F2DFAE") + p("M-26 -66 L26 -66 L31 -14 Q0 -3 -31 -14Z", "#FFFFFF") + p("M-29 -34 L29 -34 L31 -14 Q0 -3 -31 -14Z", "#E9EEF6") + l("M-26 -66 L-22 -82 M26 -66 L22 -82", "#FFFFFF", 5) +
      p("M-8 -56 L8 -56 L6 -45 Q0 -41 -6 -45Z", "#B8542B") + l("M8 -54 q6 1 0 7", "#B8542B", 2.6) + l("M-3 -61 q3 -3 0 -6 M4 -61 q3 -3 0 -6", "#C9B9A8", 2) +
      arm(-1, m === "cheer" ? "up" : m === "wow" ? "out" : "down", 33, -62, .9, 13, "#7FB96A", "#6FA85B") + (tray
        ? l("M33 -62 Q58 -52 60 -68", "#7FB96A", 13) + e(62, -76, 23, 4.500, "#8A8FA8") + e(62, -77.500, 23, 4, "#C7CBDC") + p("M52 -94 L70 -94 L67 -80 Q61 -77 55 -80Z", "#fff") + l("M70 -91 q8 1 -1 8", "#fff", 3) + e(61, -94, 9, 2.6, "#6B3F1D") + l("M58 -100 q4 -4 0 -9 M65 -100 q4 -4 0 -9", "#fff", 2.4, ' opacity=".8"')
        : arm(1, m === "cheer" ? "up" : m === "wow" ? "out" : "chin", 33, -62, .9, 13, "#7FB96A", "#6FA85B")) +
      p("M-14 -92 L14 -92 L17 -74 Q0 -66 -17 -74Z", "#7FB96A") + p("M-34 -116 C-35 -142 -20 -152 0 -152 C20 -152 35 -142 34 -116 C33 -94 20 -84 0 -84 C-20 -84 -33 -94 -34 -116Z", "#8CC873") +
      e(-23, -107, 6.500, 4, "#FF9D7E", ' opacity=".6"') + e(23, -107, 6.500, 4, "#FF9D7E", ' opacity=".6"') +
      eyes(m === "mute" ? "sad" : m, 13, -121, 6.4, {brow:false}) + (m === "sad" || m === "mute" ? l("M-21 -133 L-8 -138 M21 -133 L8 -138", "#fff", 5) : m === "angry" ? l("M-21 -139 L-8 -133 M21 -139 L8 -133", "#fff", 5) : l("M-21 -136 Q-14 -141 -7 -136 M21 -136 Q14 -141 7 -136", "#fff", 5)) +
      (m === "cheer" || m === "wow" ? e(0, -95, 7, 6, "#7A2E4E") : "") + p("M0 -108 C-9 -112 -20 -108 -31 -98 C-28 -92 -20 -92 -14 -96 C-9 -93 -3 -95 0 -100 C3 -95 9 -93 14 -96 C20 -92 28 -92 31 -98 C20 -108 9 -112 0 -108Z", "#FFFFFF") + e(0, -110, 5, 3.4, "#6FA85B") +
      p("M-13 -78 L0 -72 L-13 -65Z M13 -78 L0 -72 L13 -65Z", "#EF4452") + c(0, -72, 3.4, "#D12D3D");
  }
  /* the Silence: a cloud with eyes and no mouth. "smile" gives it one, once, at the very end. */
  function silence(m){
    const A = "#A7A0C6", B = "#8D85B3", L = "#C2BCDB", low = m === "sad" || m === "shy";
    const lx = m === "shy" ? -6 : m === "think" ? 4 : 0, ly = m === "shy" ? 5 : m === "sad" ? 4 : m === "think" ? -5 : 0;
    const eye = side => {
      const x = side * 25;
      if(m === "cheer" || m === "smile") return l(`M${x - 13} -72 Q${x} -92 ${x + 13} -72`, "#3A2F63", 6);
      const lid = m === "angry" ? p(`M${side * 46} -101 L${side * 4} -101 L${side * 4} -79 L${side * 46} -95Z`, A) + l(`M${side * 43} -95 L${side * 9} -82`, "#3A2F63", 5.500) : low ? p(`M${x - 18} -104 L${x + 18} -104 L${x + 18} -${side < 0 ? 92 : 84} L${x - 18} -${side < 0 ? 84 : 92}Z`, A) : "";
      return e(x, -78, 15.5, m === "wow" ? 21 : 19, "#fff") + e(x + lx, -76 + ly, m === "wow" ? 6 : 8, m === "wow" ? 7.500 : 10, "#3A2F63") + c(x + lx + 3, -80 + ly, 2.8, "#fff") + lid;
    };
    return e(0, 1, 52, 6, INK, ' opacity=".12"') + g("translate(0 -14)",
      `<g fill="${B}">${[[-62, -30, 21], [-34, -18, 22], [-2, -14, 23], [32, -18, 22], [62, -30, 20]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}"/>`).join("")}</g>` +
      `<g fill="${A}">${[[-66, -48, 25], [-46, -78, 30], [-8, -98, 36], [36, -84, 32], [64, -52, 26], [0, -52, 52], [-30, -44, 34], [34, -44, 34]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}"/>`).join("")}</g>` +
      c(-26, -112, 9, L) + c(-9, -118, 5, L) + c(-60, -68, 6, L) + eye(-1) + eye(1) +
      (m === "cheer" || m === "smile" ? e(-46, -56, 9, 5.500, "#F2A7C0", ' opacity=".8"') + e(46, -56, 9, 5.500, "#F2A7C0", ' opacity=".8"') : "") +
      (m === "smile" ? p("M-15 -56 Q0 -60 15 -56 Q12 -38 0 -37 Q-12 -38 -15 -56Z", "#5A2B55") + e(0, -43, 8, 4.500, "#FF7A8A") : "") + (m === "sad" ? tear(38, -62) : "") +
      c(-80, -14, 7, B, ' opacity=".6"') + c(82, -10, 5, B, ' opacity=".5"') + c(-54, -1, 4.500, B, ' opacity=".5"'));
  }

  /* ---------- guests: one body, many animals ----------
     o = {fur, dark, belly, ears:"round|cat|fox|long|tuft|none|frog", face:"muzzle|cat|beak|duck|frog|snout", k (size), coat, coatD, extra(m), feet} */
  function critter(m, o){
    const F = o.fur, D = o.dark, B = o.belly || "#FFF4D6", em = m === "mute" ? "sad" : m, ink = o.ink || INK;
    const ears = {
      round:() => c(-32, -130, 15, F) + c(32, -130, 15, F) + c(-32, -130, 8, o.inner || D) + c(32, -130, 8, o.inner || D),
      cat:() => p("M-42 -112 L-40 -152 L-12 -134Z M42 -112 L40 -152 L12 -134Z", F) + p("M-36 -122 L-35 -143 L-20 -133Z M36 -122 L35 -143 L20 -133Z", o.inner || "#FFB9BE"),
      fox:() => p("M-44 -110 L-46 -160 L-8 -134Z M44 -110 L46 -160 L8 -134Z", F) + p("M-39 -132 L-44 -156 L-25 -143Z M39 -132 L44 -156 L25 -143Z", D),
      tuft:() => p("M-4 -134 Q-10 -150 -2 -152 Q2 -146 1 -140 Q6 -152 12 -148 Q10 -138 6 -133Z", F),
      frog:() => c(-24, -134, 16, F) + c(24, -134, 16, F) + c(-24, -135, 11, "#fff") + c(24, -135, 11, "#fff"),
      none:() => ""
    }[o.ears || "none"]();
    const face = {
      muzzle:() => e(0, -84, 19, 14, B) + p("M-7 -92 Q0 -96 7 -92 Q5 -85 0 -84.500 Q-5 -85 -7 -92Z", ink) + mouth(m, -80, 8, {w:2.8, ink}),
      cat:() => e(-8, -86, 10, 7.500, B) + e(8, -86, 10, 7.500, B) + p("M-5 -94 Q0 -96 5 -94 Q3.500 -89 0 -88.500 Q-3.500 -89 -5 -94Z", "#E8667A") + (m === "cheer" || m === "wow" ? mouth(m, -84, 7) : m === "mute" ? "" : l("M-7 -85 Q-3.500 -80 0 -85 Q3.500 -80 7 -85", ink, 2.6)) + l("M-24 -88 L-42 -91 M-24 -83 L-41 -81 M24 -88 L42 -91 M24 -83 L41 -81", ink, 1.6, ' opacity=".35"'),
      fox:() => p("M-42 -98 Q-20 -92 0 -78 Q20 -92 42 -98 Q38 -70 0 -66 Q-38 -70 -42 -98Z", B) + e(0, -82, 6, 4.600, ink) + (m === "mute" ? "" : mouth(m, -76, 6, {w:2.6})),
      duck:() => (m === "cheer" || m === "wow" ? p("M-12 -86 Q0 -84 12 -86 Q10 -68 0 -67 Q-10 -68 -12 -86Z", "#C85A12") : "") + p("M-17 -88 Q0 -99 17 -88 Q15 -78 0 -77 Q-15 -78 -17 -88Z", "#FF9F2E") + c(-4, -90, 1.3, "#B45A0C") + c(4, -90, 1.3, "#B45A0C"),
      beak:() => (m === "cheer" || m === "wow" ? p("M-8 -84 Q0 -82 8 -84 Q6 -70 0 -69 Q-6 -70 -8 -84Z", "#C85A12") : "") + p("M-10 -90 Q0 -97 10 -90 Q7 -80 0 -76 Q-7 -80 -10 -90Z", "#FFA02E"),
      frog:() => m === "mute" ? "" : m === "cheer" || m === "wow" ? mouth("cheer", -92, 20) : l("M-24 -92 Q0 " + (m === "sad" ? -100 : -76) + " 24 -92", ink, 3.2) + c(-4, -100, 1.500, D) + c(4, -100, 1.500, D),
      snout:() => e(0, -88, 17, 12, o.snout || D) + e(-6, -88, 3, 4.200, ink, ' opacity=".7"') + e(6, -88, 3, 4.200, ink, ' opacity=".7"') + mouth(m, -72, 8, {w:2.8})
    }[o.face || "muzzle"]();
    const ey = o.ears === "frog" ? eyes(em, 24, -134, 6.400, {brow:false}) : eyes(em, o.eyeX || 17, o.eyeY || -104, o.eyeR || 6.600, {browCol:o.browCol || ink});
    const body = g(`scale(${o.k || 1})`, (o.back || ""), e(-16, -6, 16, 8, o.feet || D), e(16, -6, 16, 8, o.feet || D),
      p("M-32 -13 C-38 -46 -29 -80 0 -80 C29 -80 38 -46 32 -13 C28 -4 -28 -4 -32 -13Z", o.coat || F), o.coat ? "" : e(0, -34, 20, 25, B), o.front || "",
      arms(m, 28, -58, o.arm || 1, o.armW || 13.500, o.coat || F, o.hand || F),
      ears, p("M-46 -100 C-48 -128 -26 -140 0 -140 C26 -140 48 -128 46 -100 C45 -74 26 -64 0 -64 C-26 -64 -45 -74 -46 -100Z", F), o.mask || "",
      e(-31, -89, 7, 4.500, "#FF8E7A", ' opacity=".5"'), e(31, -89, 7, 4.500, "#FF8E7A", ' opacity=".5"'), ey, face, em === "sad" && m === "sad" ? tear(27, -96) : "", o.extra ? o.extra(m) : "");
    return shadow(44 * (o.k || 1)) + body;
  }
  const bow = (x, y, k, a, b) => g(`translate(${x} ${y}) scale(${k})`, p("M0 0 L-14 -9 Q-17 0 -14 9Z M0 0 L14 -9 Q17 0 14 9Z", a), c(0, 0, 4.500, b));
  const GUESTS = {
    bruno:{fur:"#A66A3C", dark:"#83502A", belly:"#F0D3AC", ears:"round", face:"muzzle", k:1.18, inner:"#D99A6C",
      front:p("M-25 -62 L25 -62 L31 -13 Q0 -2 -31 -13Z", "#2E9E6B") + l("M-25 -62 L-19 -78 M25 -62 L19 -78", "#2E9E6B", 5) + r(-13, -42, 26, 17, 4, "#24835A"), extra:() => p("M-34 -128 Q0 -150 34 -128 L30 -121 Q0 -136 -30 -121Z", "#F4C64E") + p("M-22 -133 Q0 -164 22 -133 Q0 -142 -22 -133Z", "#F4C64E")},
    mimi:{fur:"#FFE066", dark:"#F2A33A", belly:"#FFF3B8", ears:"tuft", face:"duck", k:.6, eyeR:7.500, eyeX:19, eyeY:-108, armW:11, extra:() => bow(26, -136, 1, "#FF7AA8", "#E0527F")},
    duck:{fur:"#FFFDF4", dark:"#F2A33A", belly:"#FFFFFF", ears:"tuft", face:"duck", k:1.05, extra:() => p("M-44 -124 Q0 -150 44 -124 Q0 -134 -44 -124Z", "#4AA3DF") + p("M-26 -129 Q-22 -154 0 -154 Q22 -154 26 -129 Q0 -138 -26 -129Z", "#6BBBEE") + c(20, -138, 6, "#FF7AA8") + p("M-30 -72 Q0 -58 30 -72 Q28 -60 0 -52 Q-28 -60 -30 -72Z", "#6BBBEE")},
    greta:{fur:"#8FA3BF", dark:"#6F83A3", belly:"#EEF3FA", ears:"cat", face:"cat", k:1.05, coat:"#23305E", hand:"#EEF3FA",
      back:l("M28 -18 C62 -14 64 -52 48 -64", "#8FA3BF", 9), front:c(0, -52, 2.800, "#FFD45C") + c(0, -39, 2.800, "#FFD45C") + c(0, -26, 2.800, "#FFD45C"), extra:() => p("M-32 -130 Q0 -146 32 -130 L30 -150 Q0 -162 -30 -150Z", "#23305E") + p("M-34 -128 Q0 -145 34 -128 Q32 -121 26 -123 Q0 -134 -26 -123 Q-32 -121 -34 -128Z", "#FFD45C") + p("M-10 -74 L0 -66 L10 -74 L7 -58 L-7 -58Z", "#EF4452")},
    paco:{fur:"#2B2F4A", dark:"#F2A33A", belly:"#FFFFFF", ears:"none", face:"beak", k:.98, coat:"#C93545", hand:"#2B2F4A", feet:"#F2A33A",
      mask:p("M-36 -98 C-36 -120 -18 -122 0 -108 C18 -122 36 -120 36 -98 C36 -78 20 -69 0 -69 C-20 -69 -36 -78 -36 -98Z", "#fff"), front:c(-10, -52, 2.600, "#FFD45C") + c(10, -52, 2.600, "#FFD45C") + c(-10, -38, 2.600, "#FFD45C") + c(10, -38, 2.600, "#FFD45C") + l("M-29 -20 L29 -20", "#FFD45C", 3.500), extra:() => p("M-20 -136 L-18 -156 Q0 -164 18 -156 L20 -136 Q0 -144 -20 -136Z", "#C93545") + l("M-19 -139 Q0 -147 19 -139", "#FFD45C", 4) + bow(0, -68, .7, "#fff", "#E4E7F2")},
    frog:{fur:"#5CC15A", dark:"#3E9E47", belly:"#E6F6B8", ears:"frog", face:"frog", k:.78, extra:() => p("M-20 -72 Q0 -60 20 -72 L14 -58 L0 -64 L-14 -58Z", "#EF4452")},
    fay:{fur:"#F0803C", dark:"#4A2A35", belly:"#FFF6EA", ears:"fox", face:"fox", k:1.06, coat:"#3D7E8C", hand:"#4A2A35", feet:"#4A2A35",
      back:p("M22 -16 C54 -8 76 -34 66 -70 C58 -60 44 -52 34 -40Z", "#F0803C") + p("M66 -70 C72 -56 68 -44 60 -38 C56 -46 58 -58 66 -70Z", "#FFF6EA"), front:p("M-9 -78 L9 -78 L4 -34 L-4 -34Z", "#FFF6EA") + p("M-3.500 -70 L3.500 -70 L5 -44 L0 -38 L-5 -44Z", "#F4C64E"), extra:() => g("rotate(-24 40 -118)", r(26, -121, 30, 5, 1.500, "#F4C64E"), p("M56 -121 L63 -118.500 L56 -116Z", "#F6D9B0"), r(23, -121, 5, 5, 1.500, "#FF8FA3"))},
    mayor:{fur:"#C9A0C8", dark:"#A77CA8", belly:"#F0DDF0", ears:"round", face:"snout", k:1.2, coat:"#3B3F63", snout:"#E2BFE2", inner:"#E2BFE2", eyeY:-110,
      front:p("M-11 -79 L11 -79 L3 -40 L-3 -40Z", "#fff") + l("M-27 -62 L24 -24", "#EF4452", 8) + c(14, -31, 6.500, "#FFD45C"), extra:() => r(-20, -168, 40, 30, 4, "#3B3F63") + r(-31, -141, 62, 7, 3.500, "#3B3F63") + r(-20, -149, 40, 7, 0, "#EF4452")},
    owlet:{fur:"#C9A37A", dark:"#A57D55", belly:"#FBEBD0", ears:"cat", inner:"#E3C39C", face:"beak", k:.62, eyeR:8, eyeX:18, mask:c(-18, -104, 17, "#FBEBD0") + c(18, -104, 17, "#FBEBD0"), front:bow(0, -62, .9, "#2F74E0", "#235DBB")}
  };
  const DRAW = {leo, nia, rosa, pico, olga, tomas, silence};
  const H = {leo:190, nia:186, rosa:168, pico:121, olga:148, tomas:154, silence:150, bruno:186, mimi:92, duck:162, greta:166, paco:160, frog:118, fay:168, mayor:200, owlet:94};
  const W = {leo:128, nia:100, rosa:104, pico:78, olga:108, tomas:134, silence:184, bruno:116, mimi:62, duck:100, greta:104, paco:96, frog:80, fay:112, mayor:118, owlet:62};
  return {e, c, p, l, r, g, n, INK, bow, eyes, mouth, arm, shadow, cast:Object.keys(H), H, W,
    actor:(id, mood) => DRAW[id] ? DRAW[id](mood || "happy") : GUESTS[id] ? critter(mood || "happy", GUESTS[id]) : ""};
})();
