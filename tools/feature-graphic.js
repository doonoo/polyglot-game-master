/* Renders the 1024x500 store feature graphic (EN + ES) using Leo from src/mascot.js
   and the app's own fonts from www/fonts/.
   Usage: node tools/feature-graphic.js   (needs Chrome/Chromium/Brave and ImageMagick) */
const fs = require("fs"), path = require("path"), os = require("os"), { execFileSync } = require("child_process");

const root = path.join(__dirname, "..");
const lionSVG = new Function(fs.readFileSync(path.join(root, "src", "mascot.js"), "utf8") + ";return lionSVG")();

const browser = [
  process.env.CHROME,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/brave"
].find(p => p && fs.existsSync(p));
if(!browser) throw new Error("No Chromium-based browser found (set CHROME=/path/to/browser)");

const fontsDir = path.join(root, "www", "fonts");
const fontFace = (family, weight, file) => {
  const b64 = fs.readFileSync(path.join(fontsDir, file)).toString("base64");
  return `@font-face{font-family:"${family}";font-weight:${weight};font-style:normal;src:url(data:font/woff2;base64,${b64}) format("woff2")}`;
};

const cssFonts = [
  fontFace("Bricolage Grotesque", 700, "bricolage-grotesque-latin-700-normal.woff2"),
  fontFace("Bricolage Grotesque", 800, "bricolage-grotesque-latin-800-normal.woff2"),
  fontFace("Atkinson Hyperlegible", 400, "atkinson-hyperlegible-latin-400-normal.woff2"),
  fontFace("Atkinson Hyperlegible", 700, "atkinson-hyperlegible-latin-700-normal.woff2")
].join("\n");

const locales = [
  {
    out: "fastlane/metadata/android/en-US/images/featureGraphic.png",
    subtitle: "Learn 6 languages with mini-games",
    meta: "A1–B2  ·  Story Mode  ·  12 Game Modes  ·  Offline"
  },
  {
    out: "fastlane/metadata/android/es-ES/images/featureGraphic.png",
    subtitle: "Aprende 6 idiomas con minijuegos",
    meta: "A1–B2  ·  Modo historia  ·  12 modos  ·  Sin conexión"
  }
];

function pageHtml({ subtitle, meta }){
  const leo = lionSVG("happy").replace("<svg", '<svg width="100%" height="100%"');
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
${cssFonts}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1024px;height:500px;overflow:hidden;background:#3B2DA8}
.banner{
  position:relative; width:1024px; height:500px; overflow:hidden;
  background:linear-gradient(135deg,#6A55F0 0%,#3B2DA8 58%,#24186F 100%);
  color:#fff;
  font-family:"Atkinson Hyperlegible","Noto Sans CJK SC","Noto Sans CJK TC","Noto Sans Arabic",sans-serif;
  -webkit-font-smoothing:antialiased;
}
/* subtle starfield matching the in-app hero, softened behind text */
.stars{
  position:absolute; inset:0;
  background-image:
    radial-gradient(rgba(255,255,255,.36) 1.5px, transparent 2px),
    radial-gradient(rgba(255,255,255,.20) 1.2px, transparent 1.8px);
  background-size:96px 96px, 64px 64px;
  background-position:18px 22px, 52px 46px;
}
/* soft purple glow behind text */
.glow{
  position:absolute; left:-80px; top:-100px; width:560px; height:560px; border-radius:50%;
  background:radial-gradient(circle, rgba(145,126,255,.30) 0%, transparent 70%);
}
/* golden sun disc on the right */
.sun{
  position:absolute; right:-76px; top:50%; transform:translateY(-50%);
  width:460px; height:460px; border-radius:50%;
  background:radial-gradient(circle at 35% 32%, #FFE27A 0%, #F5B935 58%, #E59819 100%);
  box-shadow:0 0 0 20px rgba(255,212,92,.14), 0 22px 54px rgba(20,12,68,.45);
}
.leo{
  position:absolute; right:18px; top:50%; transform:translateY(-50%);
  width:336px; height:336px;
  filter:drop-shadow(0 14px 20px rgba(45,27,105,.24));
}
/* left content safely inside Play Store margins */
.content{
  position:relative; z-index:2;
  width:560px; height:500px;
  padding:64px 0 64px 68px;
  display:flex; flex-direction:column; justify-content:center;
}
.title{
  font-family:"Bricolage Grotesque",sans-serif;
  font-weight:800; font-size:84px; line-height:0.96; letter-spacing:-0.025em;
  color:#FFD45C;
  text-shadow:0 6px 24px rgba(24,14,82,.42);
}
.sub{
  margin-top:16px;
  font-family:"Bricolage Grotesque",sans-serif;
  font-weight:700; font-size:28px; line-height:1.22;
  color:#FFFFFF;
}
.pills{
  margin-top:26px;
  display:flex; flex-wrap:wrap; gap:10px;
  max-width:410px;
}
.pill{
  padding:7px 17px;
  border-radius:999px;
  background:rgba(255,255,255,.15);
  border:1.5px solid rgba(255,255,255,.26);
  font-size:19px; font-weight:700; line-height:1.25;
  color:#FFFDF7;
}
.meta{
  margin-top:26px;
  font-size:18px; font-weight:700; letter-spacing:0.01em;
  color:rgba(255,255,255,.84);
}
</style>
</head>
<body>
  <div class="banner">
    <div class="stars"></div>
    <div class="glow"></div>
    <div class="sun"></div>
    <div class="leo">${leo}</div>
    <div class="content">
      <div class="title">PolyMaster</div>
      <div class="sub">${subtitle}</div>
      <div class="pills">
        <span class="pill">Español</span>
        <span class="pill">English</span>
        <span class="pill">Français</span>
        <span class="pill">Português</span>
        <span class="pill">中文</span>
        <span class="pill" dir="rtl">العربية</span>
      </div>
      <div class="meta">${meta}</div>
    </div>
  </div>
</body>
</html>`;
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pgm-fg-"));
try{
  for(const loc of locales){
    const htmlPath = path.join(tmp, path.basename(path.dirname(path.dirname(loc.out))) + ".html");
    const rawPng = htmlPath.replace(/\.html$/, ".png");
    const outPath = path.join(root, loc.out);
    fs.writeFileSync(htmlPath, pageHtml(loc));
    execFileSync(browser, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1024,500",
      `--screenshot=${rawPng}`,
      `file://${htmlPath}`
    ], { stdio: "pipe" });
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    // Google Play requires 1024x500 with no alpha channel (24-bit PNG or JPEG)
    execFileSync("magick", [rawPng, "-background", "#3B2DA8", "-alpha", "remove", "-alpha", "off", "-extent", "1024x500", "PNG24:" + outPath]);
    console.log("wrote", loc.out);
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
