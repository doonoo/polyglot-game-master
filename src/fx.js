/* ===================== No confetti (2.34) =====================
   The app is aimed at adult learners now: no confetti on right answers, level clears or wins.
   confetti() stays as a no-op so every old call site keeps working, and the canvas is kept hidden. */
function fxStop(){ const c = $("fx"); if(c) c.style.visibility = "hidden"; }
confetti = function(){};
fxStop();
