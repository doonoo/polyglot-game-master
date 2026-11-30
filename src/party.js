/* ===================== Picture Party (2.23): a picture-word arcade for kids =====================
   Emmanuel: "make it so fun even a child could play… very fun but very educational."
   No reading in your own language needed: every word is a picture, said aloud and written in the
   course language. Nine worlds (party_data.js); a visit = 10 steps:
     Meet the words (6 new ones, tap to hear) → Balloon Pop 🎈 (pop the balloon showing the word) →
     Feed Leo 🦁 (give Leo what he asks for) → Memory Flip 🃏 (match word cards to pictures) →
     Name It 🏷️ (picture → pick the word). Missed words come back later in the visit.
   No hearts and no game over: a visit always ends with 1–3 ⭐ (first-try answers), 🪙 for Leo's Den,
   and the next world unlocks. Stars per course and world in profile.pp.s["code|world"], how often each
   word was played in profile.pp.seen["code|emoji"] (the least-played words come first next time).
   Its own page #ppPage (showOnly hides it), its own tune ("party"). Off for two players: one child, one tablet. */
Object.assign(I18N.en, {
  pp_name:"Picture Party", pp_tag:"Pop, feed and match your first words — great for kids!", pp_new:"NEW",
  pp_pick:"Pick a world!", pp_course:"Words in:", pp_locked:"Get a ⭐ in the world before to open it",
  pp_meet:"Meet the words!", pp_meetNote:"Tap a picture to hear it.", pp_play:"Let's play! ▶",
  pp_pop:"Pop the balloon!", pp_feed:"Leo wants…", pp_flip:"Find the pairs!", pp_name2:"What is it?",
  pp_done:"World cleared!", pp_again:"Play again", pp_next:"Next world ▶", pp_map:"World map", pp_words:"Words you played",
  pp_coins:"+{n} 🪙", pp_escaped:"It flew away!", pp_back:"Back",
  pp_yay:"Yay!|Great!|Super!|Wow!|You got it!|Awesome!", pp_oops:"Oops!|Try again!|Almost!|Not that one!",
  pp_yum:"Yum!|Delicious!|Thank you!|More!", pp_yuck:"No, no!|Not that!|Hmm, no!"
});
Object.assign(I18N.es, {
  pp_name:"Fiesta de imágenes", pp_tag:"Explota, alimenta y empareja tus primeras palabras: ¡ideal para niños!", pp_new:"NUEVO",
  pp_pick:"¡Elige un mundo!", pp_course:"Palabras en:", pp_locked:"Consigue una ⭐ en el mundo anterior para abrirlo",
  pp_meet:"¡Conoce las palabras!", pp_meetNote:"Toca una imagen para oírla.", pp_play:"¡A jugar! ▶",
  pp_pop:"¡Explota el globo!", pp_feed:"Leo quiere…", pp_flip:"¡Encuentra las parejas!", pp_name2:"¿Qué es?",
  pp_done:"¡Mundo superado!", pp_again:"Otra vez", pp_next:"Siguiente mundo ▶", pp_map:"Mapa", pp_words:"Palabras que jugaste",
  pp_coins:"+{n} 🪙", pp_escaped:"¡Se escapó!", pp_back:"Volver",
  pp_yay:"¡Sí!|¡Genial!|¡Súper!|¡Guau!|¡Muy bien!|¡Increíble!", pp_oops:"¡Uy!|¡Otra vez!|¡Casi!|¡Ese no!",
  pp_yum:"¡Ñam!|¡Qué rico!|¡Gracias!|¡Más!", pp_yuck:"¡No, no!|¡Eso no!|¡Mmm, no!"
});
if(typeof I18N.en.trk_title === "string"){ I18N.en.trk_party = "Picture Party"; I18N.es.trk_party = "Fiesta de imágenes"; }

/* a bouncy tune of its own (notation at the top of chiptune.js) */
CHIP_TRACKS.party = {bpm:138, lead:.25, loop:["A","B","A","B2"], sec:{
  A:{ch:["C","F","G","C"],
     lead:["C5 - E5 - G5 - E5 - C6 - - - G5 - - -", "A5 - - - F5 - A5 - C6 - A5 - F5 - - -", "G5 - B5 - D6 - B5 - G5 - F5 - D5 - - -", "E5 - G5 - C5 - - - C5 - - - . . . ."],
     arp:"0 . 2 . 4 . 2 . 0 . 2 . 4 . 2 .", bass:"R . O . 5 . O . R . O . 5 . O .", drum:["k . h . s . h k k . h . s . h h"]},
  B:{ch:["Am","F","C G","C"],
     lead:["E6 - - - C6 - A5 - E5 - A5 - C6 - - -", "F5 - A5 - C6 - - - A5 - F5 - C5 - - -", "E5 - G5 - C6 - - - D6 - - - B5 - - -", "C6 - - - G5 - E5 - C5 - - - . . . ."],
     arp:"0 . 2 . 4 . 2 . 0 . 2 . 4 . 2 .", bass:"R . O . 5 . O . R . O . 5 . O .", drum:["k . h . s . h k k . h . s . h h", "k . h . s . h . k . s . s s s s"]},
  B2:{ch:["F","G","Em Am","G C"],
     lead:["A5 - C6 - A5 - F5 - C5 - F5 - A5 - - -", "B5 - D6 - B5 - G5 - D5 - G5 - B5 - - -", "G5 - E5 - B4 - E5 - A5 - E5 - C5 - - -", "D5 - G5 - B5 - D6 - C6 - - - - - - -"],
     arp:"0 . 2 . 4 . 2 . 0 . 2 . 4 . 2 .", bass:"R . O . 5 . O . R . O . 5 . O .", drum:["k . h . s . h k k . h . s . h h", "k . h . s . h . k s k s s s x ."]}}};
if(typeof CHIP_JUKEBOX !== "undefined" && !CHIP_JUKEBOX.includes("party")) CHIP_JUKEBOX.push("party");

(() => {
  const css = document.createElement("style");
  css.textContent = `
#ppEntry{position:relative;display:flex;align-items:center;gap:14px;width:100%;margin:0 0 18px;padding:14px 16px;border:3px solid #2D1B69;border-radius:22px;cursor:pointer;text-align:start;color:#2D1B69;font:inherit;
  background:linear-gradient(120deg,#FFD45C,#FF8FB1 45%,#8EC9FF);box-shadow:0 6px 0 #2D1B69;overflow:hidden}
#ppEntry:active{transform:translateY(4px);box-shadow:0 2px 0 #2D1B69}
#ppEntry .ppe-ico{display:flex;gap:2px;font-size:2rem;line-height:1;flex:none}
#ppEntry .ppe-ico span{display:inline-block;animation:ppBob 1.6s ease-in-out infinite;animation-delay:calc(var(--i) * -.4s)}
#ppEntry b{display:block;font:800 1.3rem/1.1 "Bricolage Grotesque",sans-serif}
#ppEntry small{display:block;font-weight:700;opacity:.85;margin-top:3px}
#ppEntry .ppe-new{position:absolute;top:8px;right:10px;background:#2D1B69;color:#FFD45C;font-weight:800;font-size:.7rem;padding:3px 8px;border-radius:999px;animation:frPulse 1.8s ease-in-out infinite}
#ppEntry::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.55) 50%,transparent 70%);transform:translateX(-120%);animation:ppShine 3.5s ease-in-out infinite;pointer-events:none}
@keyframes ppShine{0%,60%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
@keyframes ppBob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-6px) rotate(4deg)}}

#ppPage{position:relative;min-height:100vh;min-height:100dvh;padding:10px 12px calc(20px + env(safe-area-inset-bottom,0px));max-width:860px;margin:0 auto;color:#2D1B69}
body.pp-on{background:linear-gradient(180deg,#8EC9FF 0%,#C7E6FF 45%,#FFF1C9 100%) fixed}
body.pp-on #fnBg,body.pp-on #bgfx{display:none}
#ppPage .pp-top{display:flex;align-items:center;gap:10px;margin-bottom:8px}
#ppPage .pp-x{flex:none;width:46px;height:46px;border-radius:50%;border:3px solid #2D1B69;background:#fff;font-size:1.2rem;font-weight:800;color:#2D1B69;cursor:pointer;box-shadow:0 3px 0 #2D1B69}
#ppPage .pp-coin{flex:none;background:#fff;border:3px solid #2D1B69;border-radius:999px;padding:6px 12px;font-weight:800;box-shadow:0 3px 0 #2D1B69}
#ppPage .pp-coin.bump{animation:ppBump .5s ease}
@keyframes ppBump{40%{transform:scale(1.3) rotate(-6deg)}}
#ppPage .pp-track{position:relative;flex:1;height:18px;border-radius:999px;background:rgba(255,255,255,.7);border:3px solid #2D1B69;overflow:visible}
#ppPage .pp-track i{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:repeating-linear-gradient(45deg,#4FD195 0 12px,#3FBF84 12px 24px);transition:width .5s cubic-bezier(.3,1.4,.5,1)}
#ppPage .pp-track .pp-run{position:absolute;top:50%;width:40px;height:40px;transform:translate(-50%,-55%);transition:left .5s cubic-bezier(.3,1.4,.5,1)}
#ppPage .pp-track .pp-run svg{width:100%;height:100%;animation:ppHop .5s ease-in-out infinite alternate}
#ppPage .pp-track .pp-flag{position:absolute;right:-6px;top:50%;transform:translateY(-55%);font-size:1.3rem}
@keyframes ppHop{from{transform:translateY(0)}to{transform:translateY(-5px)}}
#ppPage h2.pp-h{margin:6px 0 10px;text-align:center;font:800 clamp(1.4rem,6vw,2rem)/1.1 "Bricolage Grotesque",sans-serif;color:#2D1B69;text-shadow:0 2px 0 #fff}
#ppPage .pp-note{text-align:center;font-weight:700;margin:-4px 0 10px;opacity:.8}

/* the course chips and the world map */
#ppPage .pp-courses{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 12px}
#ppPage .pp-courses button{border:3px solid #2D1B69;background:#fff;border-radius:999px;padding:5px 11px;font:inherit;font-weight:800;color:#2D1B69;cursor:pointer}
#ppPage .pp-courses button[aria-pressed="true"]{background:#2D1B69;color:#FFD45C}
#ppPage .pp-hello{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 0 4px}
#ppPage .pp-hello svg{width:84px;height:84px;animation:ppBob 2.2s ease-in-out infinite}
#ppPage .pp-worlds{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
#ppPage .pp-world{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 8px 10px;border:3px solid #2D1B69;border-radius:22px;background:var(--c);cursor:pointer;
  font:inherit;color:#2D1B69;box-shadow:0 6px 0 #2D1B69;animation:ppPopIn .45s cubic-bezier(.3,1.6,.5,1) backwards;animation-delay:calc(var(--i) * 60ms)}
#ppPage .pp-world:active{transform:translateY(4px);box-shadow:0 2px 0 #2D1B69}
#ppPage .pp-world .ico{font-size:2.8rem;line-height:1;animation:ppBob 2.4s ease-in-out infinite;animation-delay:calc(var(--i) * -.3s)}
#ppPage .pp-world b{font:800 1.05rem/1.15 "Bricolage Grotesque",sans-serif;text-align:center}
#ppPage .pp-world .st{font-size:1.1rem;letter-spacing:2px}
#ppPage .pp-world .st i{font-style:normal;filter:grayscale(1);opacity:.35}
#ppPage .pp-world[disabled]{background:#D9D6E8;cursor:not-allowed;box-shadow:0 6px 0 #8B86A8;border-color:#8B86A8;color:#6A6585}
#ppPage .pp-world[disabled] .ico{filter:grayscale(1);opacity:.45;animation:none}
#ppPage .pp-world .lock{position:absolute;top:8px;right:10px;font-size:1.2rem}
@keyframes ppPopIn{from{transform:scale(.4);opacity:0}}

/* Leo, the buddy who reacts to everything */
#ppPage .pp-buddy{position:absolute;right:6px;top:66px;width:74px;height:74px;z-index:3;pointer-events:none}
#ppPage .pp-buddy svg{width:100%;height:100%}
#ppPage .pp-buddy.yay svg{animation:ppJump .6s cubic-bezier(.3,1.6,.5,1)}
#ppPage .pp-buddy.no svg{animation:ppNo .5s ease}
@keyframes ppJump{30%{transform:translateY(-22px) rotate(-8deg) scale(1.1)}60%{transform:translateY(0) rotate(6deg)}}
@keyframes ppNo{20%,60%{transform:rotate(-12deg)}40%,80%{transform:rotate(12deg)}}
#ppPage .pp-say{position:absolute;right:70px;top:6px;background:#fff;border:3px solid #2D1B69;border-radius:16px;padding:4px 10px;font-weight:800;white-space:nowrap;animation:ppSay 1.3s ease forwards}
#ppPage .pp-say::after{content:"";position:absolute;right:-10px;top:12px;border:7px solid transparent;border-left-color:#2D1B69}
@keyframes ppSay{0%{transform:scale(0);opacity:0}15%{transform:scale(1.15);opacity:1}25%{transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}

/* the word the game asks for */
#ppPage .pp-prompt{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:4px 84px 10px 0;min-height:64px;padding:8px 12px;background:#fff;border:3px solid #2D1B69;border-radius:20px;box-shadow:0 4px 0 #2D1B69;animation:ppPopIn .4s cubic-bezier(.3,1.6,.5,1)}
#ppPage .pp-prompt .w{font:800 clamp(1.6rem,7vw,2.4rem)/1.1 "Bricolage Grotesque",sans-serif}
#ppPage .pp-prompt .r,#ppPage .pp-r{display:block;font-weight:700;font-size:.9rem;opacity:.7}
#ppPage .pp-hear{flex:none;width:52px;height:52px;border-radius:50%;border:3px solid #2D1B69;background:#FFD45C;font-size:1.5rem;cursor:pointer;box-shadow:0 3px 0 #2D1B69}
#ppPage .pp-hear:active{transform:translateY(3px);box-shadow:none}
#ppPage .pp-lbl{display:block;width:100%;text-align:center;font-weight:800;font-size:.85rem;opacity:.75;margin-bottom:-4px}

/* Balloon Pop */
#ppPage .pp-sky{position:relative;height:min(56vh,470px);border:3px solid #2D1B69;border-radius:24px;overflow:hidden;
  background:radial-gradient(circle at 80% 15%,#FFF6B0 0 34px,transparent 36px),linear-gradient(180deg,#6FB8FF,#BFE3FF 70%,#9BE08C 70.5%,#7BCB6C)}
#ppPage .pp-sky::before{content:"☁️      ☁️";position:absolute;left:-10%;top:12%;font-size:3rem;white-space:pre;opacity:.9;animation:ppCloud 30s linear infinite}
@keyframes ppCloud{to{transform:translateX(60%)}}
#ppPage .pp-bal{position:absolute;left:var(--x);top:100%;width:96px;height:118px;margin-left:-48px;border:0;background:none;padding:0;cursor:pointer;
  animation:ppRise var(--d) linear var(--dl) forwards}
#ppPage .pp-bal .b{position:absolute;left:0;top:0;width:96px;height:106px;border-radius:50% 50% 48% 48%/55% 55% 45% 45%;display:grid;place-items:center;
  background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.75) 0 9px,transparent 10px),var(--c);border:3px solid rgba(45,27,105,.55);animation:ppSway 2.2s ease-in-out infinite alternate;animation-delay:var(--dl)}
#ppPage .pp-bal .b::after{content:"";position:absolute;left:50%;bottom:-9px;margin-left:-7px;border:7px solid transparent;border-top-color:var(--c);border-bottom:0}
#ppPage .pp-bal .e{font-size:2.9rem;line-height:1;filter:drop-shadow(0 2px 0 rgba(255,255,255,.7))}
#ppPage .pp-bal::after{content:"";position:absolute;left:50%;top:108px;width:2px;height:70px;background:rgba(45,27,105,.5)}
#ppPage .pp-bal.pop{animation-play-state:paused}
#ppPage .pp-bal.pop .b{animation:ppBurst .35s ease-out forwards}
#ppPage .pp-bal.pop::after{display:none}
#ppPage .pp-bal.bad .b{animation:ppNo .45s ease;filter:grayscale(.85) brightness(1.1);opacity:.6}
#ppPage .pp-bal.bad{pointer-events:none}
@keyframes ppRise{from{top:100%}to{top:-42%}}
@keyframes ppSway{from{transform:rotate(-6deg) translateX(-6px)}to{transform:rotate(6deg) translateX(6px)}}
@keyframes ppBurst{0%{transform:scale(1)}40%{transform:scale(1.45);opacity:.9}100%{transform:scale(1.9);opacity:0}}
#ppPage .pp-sky.still{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-around;padding:20px 6px 70px;height:auto;min-height:260px}
#ppPage .pp-sky.still .pp-bal{position:relative;left:auto;top:auto;margin:0 0 70px;animation:none}

/* Feed Leo */
#ppPage .pp-feed{display:flex;flex-direction:column;align-items:center;gap:6px}
#ppPage .pp-bigleo{width:min(46vw,210px);height:min(46vw,210px);position:relative}
#ppPage .pp-bigleo svg{width:100%;height:100%}
#ppPage .pp-bigleo.chomp svg{animation:ppChomp .7s ease}
#ppPage .pp-bigleo.no svg{animation:ppNo .5s ease}
@keyframes ppChomp{20%{transform:scale(1.12,.9)}40%{transform:scale(.95,1.08)}60%{transform:scale(1.08,.94)}}
#ppPage .pp-plate{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;padding:14px 18px;border-radius:999px;background:#fff;border:3px solid #2D1B69;box-shadow:0 5px 0 #2D1B69}
#ppPage .pp-item{width:clamp(76px,22vw,100px);height:clamp(76px,22vw,100px);border-radius:50%;border:3px solid #2D1B69;background:#FFF1C9;font-size:clamp(2.4rem,10vw,3.2rem);cursor:pointer;
  box-shadow:0 4px 0 #2D1B69;animation:ppPopIn .4s cubic-bezier(.3,1.6,.5,1) backwards;animation-delay:calc(var(--i) * 90ms);transition:transform .55s cubic-bezier(.5,-.3,.6,1),opacity .55s}
#ppPage .pp-item.fly{transform:translate(var(--tx),var(--ty)) scale(.35) rotate(360deg);opacity:0}
#ppPage .pp-item.nope{animation:ppNo .45s ease;background:#FFD1D1}
#ppPage .pp-item:disabled{cursor:default}

/* Memory Flip */
#ppPage .pp-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;perspective:800px}
#ppPage .pp-card{position:relative;aspect-ratio:3/4;border:0;padding:0;background:none;cursor:pointer;transform-style:preserve-3d;transition:transform .45s cubic-bezier(.3,1.3,.5,1);
  animation:ppPopIn .4s cubic-bezier(.3,1.6,.5,1) backwards;animation-delay:calc(var(--i) * 50ms)}
#ppPage .pp-card.up,#ppPage .pp-card.got{transform:rotateY(180deg)}
#ppPage .pp-card .f,#ppPage .pp-card .k{position:absolute;inset:0;border-radius:16px;border:3px solid #2D1B69;display:grid;place-items:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 4px 0 #2D1B69}
#ppPage .pp-card .k{background:repeating-linear-gradient(45deg,#7C5CFF 0 10px,#9D86FF 10px 20px);font-size:2rem;color:#fff}
#ppPage .pp-card .f{background:#fff;transform:rotateY(180deg);padding:4px;text-align:center;font:800 clamp(.85rem,3.6vw,1.15rem)/1.1 "Bricolage Grotesque",sans-serif;overflow-wrap:anywhere}
#ppPage .pp-card .f.pic{font-size:clamp(2.2rem,10vw,3.2rem)}
#ppPage .pp-card.got .f{background:#C9F5DC;animation:ppGlow .6s ease}
@keyframes ppGlow{50%{box-shadow:0 0 0 8px rgba(79,209,149,.6),0 4px 0 #2D1B69}}

/* Name It + Meet */
#ppPage .pp-pic{display:block;margin:6px auto 12px;font-size:clamp(5rem,26vw,8rem);line-height:1;text-align:center;animation:ppBig 1.8s ease-in-out infinite}
#ppPage .pp-pic.spin{animation:ppSpin .7s cubic-bezier(.3,1.4,.5,1)}
@keyframes ppBig{0%,100%{transform:scale(1) rotate(-3deg)}50%{transform:scale(1.08) rotate(3deg)}}
@keyframes ppSpin{from{transform:rotate(0) scale(.6)}to{transform:rotate(360deg) scale(1)}}
#ppPage .pp-opts{display:grid;gap:10px;max-width:520px;margin:0 auto}
#ppPage .pp-opt{display:flex;align-items:center;justify-content:center;flex-direction:column;min-height:66px;border:3px solid #2D1B69;border-radius:18px;background:#fff;font:800 clamp(1.2rem,5.5vw,1.6rem)/1.1 "Bricolage Grotesque",sans-serif;color:#2D1B69;cursor:pointer;
  box-shadow:0 5px 0 #2D1B69;animation:ppPopIn .4s cubic-bezier(.3,1.6,.5,1) backwards;animation-delay:calc(var(--i) * 80ms)}
#ppPage .pp-opt:active{transform:translateY(4px);box-shadow:0 1px 0 #2D1B69}
#ppPage .pp-opt.ok{background:#4FD195;animation:ppJump .5s ease}
#ppPage .pp-opt.nope{background:#FFD1D1;animation:ppNo .45s ease;opacity:.7}
#ppPage .pp-meet{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-bottom:14px}
#ppPage .pp-mc{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 6px;border:3px solid #2D1B69;border-radius:18px;background:#fff;cursor:pointer;color:#2D1B69;font:inherit;
  box-shadow:0 5px 0 #2D1B69;animation:ppPopIn .45s cubic-bezier(.3,1.6,.5,1) backwards;animation-delay:calc(var(--i) * 120ms)}
#ppPage .pp-mc .e{font-size:3rem;line-height:1.1}
#ppPage .pp-mc b{font:800 1.15rem/1.15 "Bricolage Grotesque",sans-serif;text-align:center}
#ppPage .pp-mc small{opacity:.65;font-weight:700}
#ppPage .pp-mc.talk{animation:ppJump .5s ease}
#ppPage .pp-go{display:block;margin:0 auto;min-width:min(320px,90%);padding:16px 22px;border:3px solid #2D1B69;border-radius:999px;background:#FF8FB1;color:#2D1B69;font:800 1.35rem/1 "Bricolage Grotesque",sans-serif;cursor:pointer;box-shadow:0 6px 0 #2D1B69;animation:ppGoPulse 1.4s ease-in-out infinite}
#ppPage .pp-go:active{transform:translateY(5px);box-shadow:0 1px 0 #2D1B69}
@keyframes ppGoPulse{50%{transform:scale(1.05)}}
#ppPage .pp-go.alt{background:#fff;animation:none}
#ppPage [dir=rtl]{unicode-bidi:isolate}

/* the end of a visit */
#ppPage .pp-done{text-align:center}
#ppPage .pp-done .leo{width:min(52vw,230px);height:min(52vw,230px);margin:0 auto;animation:ppJump 1.2s ease infinite}
#ppPage .pp-done .leo svg{width:100%;height:100%}
#ppPage .pp-stars{display:flex;justify-content:center;gap:10px;font-size:clamp(3rem,15vw,4.4rem);margin:4px 0}
#ppPage .pp-stars span{display:inline-block;animation:ppStar .6s cubic-bezier(.3,1.8,.5,1) backwards;animation-delay:calc(.3s + var(--i) * .45s)}
#ppPage .pp-stars span.off{filter:grayscale(1);opacity:.3}
@keyframes ppStar{from{transform:scale(0) rotate(-180deg)}}
#ppPage .pp-gain{font:800 1.4rem/1 "Bricolage Grotesque",sans-serif;margin:6px 0 12px}
#ppPage .pp-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:6px 0 16px}
#ppPage .pp-chips button{border:2px solid #2D1B69;background:#fff;border-radius:999px;padding:5px 10px;font:inherit;font-weight:700;color:#2D1B69;cursor:pointer}
#ppPage .pp-btns{display:grid;gap:10px;justify-items:center}

/* main game: tap options pop in and react too */
body:not(.noanim) #tiles.mc .tile{animation:ppPopIn .35s cubic-bezier(.3,1.6,.5,1) backwards}
body:not(.noanim) #tiles.mc .tile:nth-child(2){animation-delay:.06s}
body:not(.noanim) #tiles.mc .tile:nth-child(3){animation-delay:.12s}
body:not(.noanim) #tiles.mc .tile:nth-child(4){animation-delay:.18s}
#tiles.mc .tile:active{transform:scale(.96)}

body.noanim #ppPage *,body.noanim #ppEntry *,body.noanim #ppEntry::after{animation:none!important;transition:none!important}
`;
  document.head.appendChild(css);
  const pg = document.createElement("main");
  pg.id = "ppPage"; pg.hidden = true;
  document.body.appendChild(pg);
  // the big colourful door in the menu, right under the title
  const b = document.createElement("button");
  b.id = "ppEntry"; b.type = "button";
  const hero = document.querySelector("#menu .hero");
  if(hero) hero.after(b); else $("menu").prepend(b);
})();

const PP_TTS = {es:"es", en:"en-US", fr:"fr", pt:"pt-BR", zh:"zh", ar:"ar"};
const PP_FLAG = {es:"🇪🇸", en:"🇺🇸", fr:"🇫🇷", pt:"🇧🇷", zh:"🇨🇳", ar:"🇸🇦"};
const PP_TARGET = {es:"Spanish", en:"English", fr:"French", pt:"Portuguese", zh:"Mandarin Chinese", ar:"Arabic"};
const PP_BAL = ["#FF6B8B", "#FFD45C", "#6FD3FF", "#9D86FF", "#5EDC9A", "#FF9F5A"];
const PP_STEPS = ["meet", "pop", "pop", "feed", "flip", "name", "pop", "feed", "name", "pop"];
let PP = null, ppTimer = [];
const ppAnim = () => (typeof animOn === "undefined" || animOn) && !(typeof reduceMotion !== "undefined" && reduceMotion) && !window.__PGM_TEST;
const ppLater = (fn, ms) => { const id = setTimeout(fn, window.__PGM_TEST ? 0 : ms); ppTimer.push(id); return id; };
const ppClear = () => { ppTimer.forEach(clearTimeout); ppTimer = []; };
const ppSnd = (n, a) => { try{ Sound[n](a); }catch(e){} };
const ppRnd = a => a[Math.floor(Math.random() * a.length)];
const ppShuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ppLine = k => ppRnd(String(t(k)).split("|"));
const ppUi = () => (typeof UI !== "undefined" && UI && UI.code === "es") ? "es" : "en";

/* which course: the menu's, or the nearest one Picture Party has */
function ppCourse(){
  const c = LANG_CODE[setup.target];
  if(c && PP_COL[c] != null) return c;
  return LANG_CODE[setup.native] === "es" ? "en" : "es";
}
function ppP(){
  const p = profile.pp && typeof profile.pp === "object" ? profile.pp : (profile.pp = {});
  p.s = p.s && typeof p.s === "object" ? p.s : {};
  p.seen = p.seen && typeof p.seen === "object" ? p.seen : {};
  return p;
}
const ppStars = (code, wid) => +ppP().s[code + "|" + wid] || 0;
const ppOpen1 = (code, i) => i < 2 || ppStars(code, PP_WORLDS[i - 1].id) > 0;
/* a word in this course: picture, written form, reading (zh / ar), meaning in the player's language */
function ppWord(row, code){
  const mc = code === ppUi() ? (code === "es" ? "en" : "es") : ppUi();
  return {e:row[0], t:row[PP_COL[code]], r:code === "zh" ? row[6] : code === "ar" ? row[8] : "", m:row[PP_COL[mc]], code};
}
const ppWordHtml = (w, cls) => `<span class="${cls || "w"}" lang="${PP_TTS[w.code]}"${w.code === "ar" ? ' dir="rtl"' : ""}>${esc(w.t)}</span>${w.r ? `<span class="pp-r">${esc(w.r)}</span>` : ""}`;
function ppSay(w){ try{ if(Narrator.available()) Narrator.say([{text:w.t, lang:PP_TTS[w.code]}]); }catch(e){} }
function ppBurstAt(el, n){ try{ const c = juCenter(el); juBurst(c.x, c.y, n || 18); }catch(e){} }

/* ---------- the menu door and the world map ---------- */
function ppEntry(){
  const b = $("ppEntry"); if(!b) return;
  b.hidden = typeof TP !== "undefined" && TP.on;
  b.innerHTML = `<span class="ppe-ico" aria-hidden="true">${["🎈", "🦁", "🍎"].map((e, i) => `<span style="--i:${i}">${e}</span>`).join("")}</span><span><b>${esc(t("pp_name"))}</b><small>${esc(t("pp_tag"))}</small></span>` +
    (Object.keys(ppP().s).length ? "" : `<span class="ppe-new">${esc(t("pp_new"))}</span>`);
}
function ppShow(){
  ppClear();
  showOnly("ppPage");
  $("ppPage").hidden = false;
  document.body.classList.add("pp-on");
  try{ syncMood(); }catch(e){}
  window.scrollTo(0, 0);
}
function ppOpen(){ try{ Sound.unlock(); }catch(e){} ppSnd("start"); PP = null; ppShow(); ppMap(); }
function ppClose(){
  ppClear(); PP = null;
  try{ Narrator.stop(); }catch(e){}
  $("ppPage").hidden = true; document.body.classList.remove("pp-on");
  showMenu(); renderMenu();
}
function ppMap(){
  const code = ppCourse(), lion = typeof lionSVG === "function" ? lionSVG("happy", {}) : "🦁";
  $("ppPage").innerHTML = `<div class="pp-top"><button class="pp-x" data-pp="close" aria-label="${esc(t("pp_back"))}">✕</button><h2 class="pp-h" style="flex:1;margin:0">🎈 ${esc(t("pp_name"))}</h2><span class="pp-coin" id="ppCoin">🪙 ${ppCoins()}</span></div>
    <div class="pp-hello">${lion}<h2 class="pp-h">${esc(t("pp_pick"))}</h2></div>
    <div class="pp-courses" role="group" aria-label="${esc(t("pp_course"))}"><span style="font-weight:800;align-self:center">${esc(t("pp_course"))}</span>${Object.keys(PP_FLAG).map(c => `<button data-ppc="${c}" aria-pressed="${c === code}">${PP_FLAG[c]} ${esc(langLabel(PP_TARGET[c]))}</button>`).join("")}</div>
    <div class="pp-worlds">${PP_WORLDS.map((w, i) => {
      const open = ppOpen1(code, i), s = ppStars(code, w.id);
      return `<button class="pp-world" data-ppw="${i}" style="--c:${w.col};--i:${i}" ${open ? "" : `disabled title="${esc(t("pp_locked"))}"`}>${open ? "" : '<span class="lock">🔒</span>'}<span class="ico">${w.ico}</span><b>${esc(w.n[ppUi()])}</b><span class="st">${[0, 1, 2].map(k => k < s ? "⭐" : "<i>⭐</i>").join("")}</span></button>`;
    }).join("")}</div>`;
}
const ppCoins = () => (typeof fnP === "function" ? fnP().coins : 0);
function ppSetCourse(c){
  const s = $("targetSel"), v = PP_TARGET[c];
  if(!s || ![...s.options].some(o => o.value === v)) return;
  s.value = v; s.dispatchEvent(new Event("change", {bubbles:true}));
  ppSnd("select"); ppMap();
}

/* ---------- a visit ---------- */
function ppStart(i){
  const code = ppCourse(), W = PP_WORLDS[i]; if(!W || !ppOpen1(code, i)) return;
  const p = ppP(), all = W.w.map(r => ppWord(r, code));
  const focus = ppShuffle(all).sort((a, b) => (+p.seen[code + "|" + a.e] || 0) - (+p.seen[code + "|" + b.e] || 0)).slice(0, 6);
  PP = {code, wi:i, all, focus, step:0, ok:0, tot:0, coins:0, queue:ppShuffle(focus), redo:[], miss:false, done:false, n:0};
  ppSnd("start");
  ppRender();
}
// the next word to ask: missed words come back first (but not twice in a row), then every focus word in turn
function ppNextWord(){
  const last = PP.lastW;
  const r = PP.redo.findIndex(w => w !== last);
  if(r >= 0 && PP.n % 2 === 1) return (PP.lastW = PP.redo.splice(r, 1)[0]);
  if(!PP.queue.length) PP.queue = ppShuffle(PP.focus);
  let k = PP.queue.findIndex(w => w !== last); if(k < 0) k = 0;
  return (PP.lastW = PP.queue.splice(k, 1)[0]);
}
const ppDecoys = (w, n) => ppShuffle(PP.all.filter(x => x.e !== w.e)).slice(0, n);
function ppHead(){
  const steps = PP_STEPS.length, pc = Math.round(PP.step / steps * 100), W = PP_WORLDS[PP.wi];
  return `<div class="pp-top"><button class="pp-x" data-pp="map" aria-label="${esc(t("pp_map"))}">✕</button>
    <div class="pp-track" aria-hidden="true"><i style="width:${pc}%"></i><span class="pp-run" style="left:${pc}%">${typeof lionSVG === "function" ? lionSVG("happy", {}) : "🦁"}</span><span class="pp-flag">${W.ico}</span></div>
    <span class="pp-coin" id="ppCoin">🪙 ${ppCoins()}</span></div>`;
}
const ppBuddyHtml = () => `<div class="pp-buddy" id="ppBuddy" aria-hidden="true">${typeof lionSVG === "function" ? lionSVG("happy", {}) : ""}</div>`;
function ppBuddy(mood, line){
  const b = $("ppBuddy"); if(!b) return;
  b.innerHTML = (typeof lionSVG === "function" ? lionSVG(mood, {}) : "") + (line ? `<span class="pp-say">${esc(line)}</span>` : "");
  b.classList.remove("yay", "no"); void b.offsetWidth; b.classList.add(mood === "sad" || mood === "think" ? "no" : "yay");
}
function ppRender(){
  ppClear();
  if(!PP) return ppMap();
  if(PP.step >= PP_STEPS.length) return ppFinish();
  PP.miss = false; PP.lock = false;
  const kind = PP_STEPS[PP.step], pg = $("ppPage");
  pg.dataset.step = kind;
  if(kind === "meet") return ppMeet();
  PP.n++;
  if(kind === "flip") return ppFlip();
  const w = ppNextWord(); PP.cur = w;
  if(kind === "pop") ppPop(w);
  else if(kind === "feed") ppFeed(w);
  else ppName(w);
  ppLater(() => ppSay(w), 350);
}
function ppMeet(){
  $("ppPage").innerHTML = ppHead() + `<h2 class="pp-h">${esc(t("pp_meet"))}</h2><p class="pp-note">${esc(t("pp_meetNote"))}</p>
    <div class="pp-meet">${PP.focus.map((w, i) => `<button class="pp-mc" data-ppm="${i}" style="--i:${i}"><span class="e">${w.e}</span><b>${ppWordHtml(w, "")}</b><small>${esc(w.m)}</small></button>`).join("")}</div>
    <button class="pp-go" data-pp="next">${esc(t("pp_play"))}</button>`;
}
function ppPrompt(w, lbl){
  return `<div class="pp-prompt"><span class="pp-lbl">${esc(lbl)}</span><button class="pp-hear" data-pp="hear" aria-label="${esc(t("hear"))}">🔊</button><span>${ppWordHtml(w)}</span></div>`;
}
/* Balloon Pop: the balloons float up; pop the one showing the word */
function ppPop(w){
  const opts = ppShuffle([w].concat(ppDecoys(w, 3))), xs = ppShuffle([14, 38, 62, 86]), dls = ppShuffle([0, .6, 1.2, 1.8]);
  const slow = PP.step < 4 ? 10 : 8;
  $("ppPage").innerHTML = ppHead() + ppBuddyHtml() + ppPrompt(w, t("pp_pop")) +
    `<div class="pp-sky${ppAnim() ? "" : " still"}" id="ppSky">${opts.map((o, i) => `<button class="pp-bal" data-ppk="${esc(o.e)}" aria-label="${esc(o.e)}" style="--x:${xs[i]}%;--c:${PP_BAL[(i + PP.step) % PP_BAL.length]};--d:${slow + Math.random() * 1.5}s;--dl:${dls[i]}s"><span class="b"><span class="e">${o.e}</span></span></button>`).join("")}</div>`;
  // the right balloon floated away: send them all up again (it counts as a miss, no other penalty)
  const right = [...$("ppSky").children].find(b => b.dataset.ppk === w.e);
  if(right) right.addEventListener("animationend", e => {
    if(e.animationName !== "ppRise" || !PP || PP.lock || PP.cur !== w) return;
    PP.miss = true; ppBuddy("think", t("pp_escaped")); ppSnd("wrong");
    if(!PP.redo.includes(w)) PP.redo.push(w);
    ppLater(() => { if(PP && PP.cur === w && !PP.lock){ ppPop(w); ppSay(w); } }, 700);
  });
}
/* Feed Leo: Leo asks for something; tap it and it flies into his mouth */
function ppFeed(w){
  const opts = ppShuffle([w].concat(ppDecoys(w, 2)));
  $("ppPage").innerHTML = ppHead() + `<div class="pp-feed">${ppPrompt(w, t("pp_feed")).replace('class="pp-prompt"', 'class="pp-prompt" style="margin-right:0"')}
    <div class="pp-bigleo" id="ppBig">${typeof lionSVG === "function" ? lionSVG("think", {}) : "🦁"}</div>
    <div class="pp-plate">${opts.map((o, i) => `<button class="pp-item" data-ppk="${esc(o.e)}" style="--i:${i}" aria-label="${esc(o.e)}">${o.e}</button>`).join("")}</div></div>`;
}
/* Name It: a big picture, three words */
function ppName(w){
  const opts = ppShuffle([w].concat(ppDecoys(w, 2)));
  $("ppPage").innerHTML = ppHead() + ppBuddyHtml() + `<h2 class="pp-h" style="margin-right:80px">${esc(t("pp_name2"))}</h2>
    <span class="pp-pic" id="ppPic" aria-hidden="true">${w.e}</span>
    <div class="pp-opts">${opts.map((o, i) => `<button class="pp-opt" data-ppk="${esc(o.e)}" style="--i:${i}">${ppWordHtml(o)}</button>`).join("")}</div>`;
}
/* Memory Flip: four pictures, four words, find the pairs */
function ppFlip(){
  const ws = ppShuffle(PP.focus).slice(0, 4);
  const cards = ppShuffle(ws.flatMap(w => [{w, pic:true}, {w, pic:false}]));
  PP.flip = {ws, up:[], got:0, bad:0};
  $("ppPage").innerHTML = ppHead() + ppBuddyHtml() + `<h2 class="pp-h" style="margin-right:80px">${esc(t("pp_flip"))}</h2>
    <div class="pp-cards" id="ppCards">${cards.map((c, i) => `<button class="pp-card" data-ppf="${esc(c.w.e)}" data-pic="${c.pic ? 1 : 0}" style="--i:${i}" aria-label="?"><span class="k" aria-hidden="true">?</span><span class="f${c.pic ? " pic" : ""}">${c.pic ? c.w.e : ppWordHtml(c.w, "")}</span></button>`).join("")}</div>`;
}

/* ---------- right / wrong ---------- */
function ppCoin(n){
  if(!(n > 0)) return;
  PP.coins += n;
  if(typeof funAdd === "function") funAdd(n);
  const c = $("ppCoin"); if(c){ c.textContent = "🪙 " + ppCoins(); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
}
function ppSeen(w){ const p = ppP(), k = PP.code + "|" + w.e; p.seen[k] = (+p.seen[k] || 0) + 1; }
function ppRight(el, w, leoLine){
  PP.lock = true;
  PP.tot++; if(!PP.miss) PP.ok++;
  ppSeen(w);
  ppSnd("correct"); ppCoin(PP.miss ? 1 : 2);
  ppBurstAt(el, 22);
  try{ const c = juCenter(el); juFloat(c.x, c.y - 20, PP.miss ? "+1 🪙" : "+2 🪙"); }catch(e){}
  ppBuddy("cheer", leoLine || ppLine("pp_yay"));
  ppSay(w);
  PP.step++;
  ppLater(ppRender, 1250);
}
function ppWrong(el, w){
  if(!PP.miss){ PP.miss = true; if(!PP.redo.includes(w)) PP.redo.push(w); }
  ppSnd("wrong");
  ppBuddy("sad", ppLine("pp_oops"));
  if(el){ el.classList.add(el.classList.contains("pp-bal") ? "bad" : "nope"); el.disabled = true; }
}
function ppPick(el){
  if(!PP || PP.lock) return;
  const w = PP.cur, kind = PP_STEPS[PP.step], ok = el.dataset.ppk === w.e;
  if(kind === "pop"){
    if(ok){ el.classList.add("pop"); ppSnd("pick"); ppRight(el, w); }
    else ppWrong(el, w);
    return;
  }
  if(kind === "feed"){
    const big = $("ppBig");
    if(ok){
      try{ const a = el.getBoundingClientRect(), b = big.getBoundingClientRect(); el.style.setProperty("--tx", (b.left + b.width / 2 - a.left - a.width / 2) + "px"); el.style.setProperty("--ty", (b.top + b.height * .62 - a.top - a.height / 2) + "px"); }catch(e){}
      el.classList.add("fly");
      PP.lock = true;
      ppLater(() => {
        if(!PP) return;
        big.innerHTML = typeof lionSVG === "function" ? lionSVG("cheer", {}) : "🦁";
        big.classList.remove("chomp", "no"); void big.offsetWidth; big.classList.add("chomp");
        PP.lock = false; ppRight(big, w, ppLine("pp_yum"));
        big.insertAdjacentHTML("beforeend", `<span class="pp-say" style="right:auto;left:70%;top:0">${esc(ppLine("pp_yum"))}</span>`);
      }, 520);
    } else {
      ppWrong(el, w);
      big.innerHTML = (typeof lionSVG === "function" ? lionSVG("sad", {}) : "🦁") + `<span class="pp-say" style="right:auto;left:70%;top:0">${esc(ppLine("pp_yuck"))}</span>`;
      big.classList.remove("chomp", "no"); void big.offsetWidth; big.classList.add("no");
      ppLater(() => { if(PP && !PP.lock && $("ppBig") === big) big.innerHTML = typeof lionSVG === "function" ? lionSVG("think", {}) : "🦁"; }, 1300);
    }
    return;
  }
  if(ok){ el.classList.add("ok"); const p = $("ppPic"); if(p){ p.classList.remove("spin"); void p.offsetWidth; p.classList.add("spin"); } ppRight(el, w); }
  else ppWrong(el, w);
}
function ppFlipCard(el){
  const F = PP && PP.flip; if(!F || PP.lock || el.classList.contains("up") || el.classList.contains("got")) return;
  el.classList.add("up"); ppSnd("tile");
  if(el.dataset.pic === "0") ppSay(PP.focus.find(w => w.e === el.dataset.ppf));
  F.up.push(el);
  if(F.up.length < 2) return;
  const [a, b] = F.up; F.up = [];
  if(a.dataset.ppf === b.dataset.ppf){
    a.classList.add("got"); b.classList.add("got");
    const w = PP.focus.find(x => x.e === a.dataset.ppf);
    F.got++; ppSnd("match"); ppSeen(w); ppSay(w); ppBurstAt(b, 14); ppCoin(1);
    ppBuddy("cheer", ppLine("pp_yay"));
    if(F.got === F.ws.length){
      PP.lock = true; PP.tot++; if(F.bad <= 4) PP.ok++;
      PP.step++; ppLater(ppRender, 1400);
    }
  } else {
    F.bad++; PP.lock = true;
    ppBuddy("think", ppLine("pp_oops"));
    ppLater(() => { a.classList.remove("up"); b.classList.remove("up"); if(PP) PP.lock = false; }, 900);
  }
}
function ppFinish(){
  const code = PP.code, W = PP_WORLDS[PP.wi], rate = PP.tot ? PP.ok / PP.tot : 1;
  const stars = rate >= .9 ? 3 : rate >= .7 ? 2 : 1, p = ppP(), key = code + "|" + W.id;
  const first = !(+p.s[key] > 0), bonus = 5 * stars + (first ? 10 : 0);
  p.s[key] = Math.max(+p.s[key] || 0, stars);
  ppCoin(bonus);
  try{ saveProfile(); }catch(e){}
  PP.done = true; PP.stars = stars;
  const nx = PP.wi + 1 < PP_WORLDS.length ? PP.wi + 1 : -1;
  $("ppPage").innerHTML = ppHead().replace(/width:\d+%/, "width:100%").replace(/left:\d+%/, "left:100%") + `<div class="pp-done">
    <div class="leo">${typeof lionSVG === "function" ? lionSVG("cheer", {crown:true}) : "🦁"}</div>
    <h2 class="pp-h">${W.ico} ${esc(t("pp_done"))}</h2>
    <div class="pp-stars">${[0, 1, 2].map(i => `<span style="--i:${i}" class="${i < stars ? "" : "off"}">⭐</span>`).join("")}</div>
    <p class="pp-gain">${esc(t("pp_coins", {n:PP.coins}))}</p>
    <p class="pp-note">${esc(t("pp_words"))}</p>
    <div class="pp-chips">${PP.focus.map(w => `<button data-pps="${esc(w.e)}">${w.e} ${ppWordHtml(w, "")}</button>`).join("")}</div>
    <div class="pp-btns">${nx >= 0 ? `<button class="pp-go" data-ppw="${nx}">${esc(t("pp_next"))}</button>` : ""}<button class="pp-go alt" data-ppw="${PP.wi}">${esc(t("pp_again"))}</button><button class="pp-go alt" data-pp="map">${esc(t("pp_map"))}</button></div></div>`;
  ppSnd("stageClear");
  for(let i = 0; i < stars; i++) ppLater(() => ppSnd("star", i), 400 + i * 450);
  if(ppAnim()) ppLater(() => { try{ confetti(120); }catch(e){} }, 300);
}

/* ---------- taps ---------- */
document.addEventListener("click", e => {
  if(e.target.closest("#ppEntry")) return ppOpen();
  const pg = $("ppPage"); if(!pg || pg.hidden || !pg.contains(e.target)) return;
  const a = e.target.closest("[data-pp]");
  if(a){
    const v = a.dataset.pp;
    if(v === "close") return ppClose();
    if(v === "map"){ ppSnd("tap"); PP = null; ppClear(); return ppMap(); }
    if(v === "hear") return PP && PP.cur && ppSay(PP.cur);
    if(v === "next"){ ppSnd("select"); PP.step++; return ppRender(); }
  }
  const c = e.target.closest("[data-ppc]"); if(c) return ppSetCourse(c.dataset.ppc);
  const wb = e.target.closest("[data-ppw]"); if(wb && !wb.disabled) return ppStart(+wb.dataset.ppw);
  const m = e.target.closest("[data-ppm]");
  if(m && PP){ const w = PP.focus[+m.dataset.ppm]; ppSay(w); ppSnd("tile"); m.classList.remove("talk"); void m.offsetWidth; m.classList.add("talk"); return; }
  const s = e.target.closest("[data-pps]"); if(s && PP){ const w = PP.all.find(x => x.e === s.dataset.pps); if(w) ppSay(w); return; }
  const f = e.target.closest("[data-ppf]"); if(f) return ppFlipCard(f);
  const k = e.target.closest("[data-ppk]"); if(k && !k.disabled) return ppPick(k);
});
document.addEventListener("keydown", e => {
  const pg = $("ppPage"); if(!pg || pg.hidden) return;
  if(e.key === "Escape"){ e.preventDefault(); return PP ? (PP = null, ppClear(), ppMap()) : ppClose(); }
  // 1–4 answer like the main game's tap rounds
  const n = +e.key; if(!(n >= 1 && n <= 4) || !PP || PP.lock) return;
  const b = pg.querySelectorAll("[data-ppk]:not(:disabled)")[n - 1]; if(b){ e.preventDefault(); ppPick(b); }
}, true);

/* another screen takes over → the party page hides; its own tune while it shows */
showOnly = wrap("showOnly", "party", showOnly, orig => function(id){
  const pg = $("ppPage");
  if(pg && id !== "ppPage"){ pg.hidden = true; document.body.classList.remove("pp-on"); ppClear(); PP = null; }
  return orig.apply(this, arguments);
});
syncMood = wrap("syncMood", "party", syncMood, orig => function(){
  const pg = $("ppPage");
  if(pg && !pg.hidden){ Music.setMood("party"); return; }
  return orig.apply(this, arguments);
});
renderMenu = wrap("renderMenu", "party", renderMenu, orig => function(){ const r = orig.apply(this, arguments); try{ ppEntry(); }catch(e){} return r; });
ppEntry();

if(window.__PGM_TEST) window.__pp = {get PP(){ return PP; }, PP_WORLDS, tune:CHIP_TRACKS.party, show:id => showOnly(id), PP_STEPS, ppOpen, ppClose, ppStart, ppCourse, ppP, ppWord, ppSetCourse};
