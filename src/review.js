/* Phrasebook recall. One extra pass for a miss, then stop. Self-ratings never earn XP. */
Object.assign(I18N.en, {
  rvTitle:"Phrasebook review", rvDue:"Review {n} · {d} due", rvExtra:"Extra practice · Next review {date}",
  rvRecall:"What does this mean?", rvAgain:"Again", rvGot:"Got it", rvRepeat:"Second try",
  rvCount:"Card {n} of {d}", rvBack:"Back to mission", rvBook:"Back to Phrasebook", rvEnd:"Review complete",
  rvFirst:"{n} of {d} recalled on the first try", rvToday:"Review again today", rvDate:"Next review · {date}",
  rvExplain:"Try to remember before you look. Missed cards come back once this round.", rvMore:"Review next set"
});
Object.assign(I18N.es, {
  rvTitle:"Repaso del libro de frases", rvDue:"Repasar {n} · {d} pendientes", rvExtra:"Práctica extra · Próximo repaso el {date}",
  rvRecall:"¿Qué significa?", rvAgain:"Otra vez", rvGot:"La sabía", rvRepeat:"Segundo intento",
  rvCount:"Tarjeta {n} de {d}", rvBack:"Volver a la misión", rvBook:"Volver al libro de frases", rvEnd:"Repaso completado",
  rvFirst:"{n} de {d} al primer intento", rvToday:"Repasar hoy de nuevo", rvDate:"Próximo repaso · {date}",
  rvExplain:"Intenta recordar antes de mirar. Las tarjetas que falles volverán una vez en esta ronda.", rvMore:"Repasar otro grupo"
});

const PhraseReview = (() => {
  const {btn, audio, phrase, language, close} = PracticeRoom;
  const intervals = [1,3,7,14,30,60];
  const date = e => typeof e.due === "string" && /^\d{4}-\d{2}-\d{2}$/.test(e.due) ? e.due : "";
  const ready = (entries, today) => entries.filter(e => typeof e.w === "string" && typeof e.m === "string" &&
    e.w.trim() && e.m.trim() && e.w.trim() !== e.m.trim())
    .sort((a,b) => (date(a) || today).localeCompare(date(b) || today) || b.x - a.x || b.s - a.s);
  function pick(list){
    const today = lgDay(), cards = ready(list,today), due = cards.filter(e => date(e) <= today);
    return {count:due.length, batch:(due.length ? due : cards).slice(0,5)};
  }
  function update(list){
    const {count,batch} = pick(list), button = $("reviewBtn");
    button.hidden = !batch.length;
    if(batch.length) button.textContent = "🧠 " + (count ? t("rvDue",{n:batch.length,d:count}) : t("rvExtra",{date:date(batch[0])}));
  }
  function rate(e, got){
    // A bonus round before a card is due cannot push its next review further away.
    if(got && date(e) > lgDay()) return;
    const box = Number.isInteger(e.box) && e.box >= 0 ? e.box : 0;
    e.box = got ? Math.min(box + 1, intervals.length) : 0;
    e.due = lgDay(got ? intervals[e.box - 1] : 0);
    saveProfile();
  }
  function open(cards, onBack){
    if(!cards.length) return;
    const queue = stShuffle(cards), back = onBack ? {label:"rvBack",go:onBack} : {label:"rvBook",go:close};
    const lang = language(cards[0].l);
    let index = 0, missed = 0;
    const show = (title, context, content, actions) => PracticeRoom.show(title, context, content, actions, back,
      {ico:"🧠", name:t("phrasebook"), color:"#B9AEFF", n:Math.min(index+1, queue.length), d:queue.length});
    function draw(reveal){
      const e = queue[index];
      const step = t("rvCount",{n:index+1,d:queue.length});
      show(t("rvTitle"), lang + " · " + step,
        `<div class="msReview"><small>${esc(t(index >= cards.length ? "rvRepeat" : "rvRecall"))}</small>
        ${phrase(e.l,e.w,e.reading)}${audio(e.l,e.w)}
        ${reveal ? `<div dir="auto" class="msAnswer">${esc(e.m)}</div>` : ""}</div>
        ${reveal ? `<div class="msActions">${btn("miss","rvAgain")}${btn("got","rvGot","primary")}</div>` :
          `<p>${esc(t("rvExplain"))}</p>${btn("reveal","msShow","primary")}`}`,
        {reveal:() => draw(true), miss:() => advance(false), got:() => advance(true)});
    }
    function advance(got){
      const entry = queue[index];
      rate(entry,got);
      if(!got && index < cards.length){ missed++; queue.push(entry); }
      if(++index < queue.length) return draw(false);
      const rest = onBack ? null : pick(bookEntries().filter(e => !cards.includes(e)));
      const more = rest && rest.count > 0;
      const rows = cards.map(e => `<div class="msBubble"><div>${phrase(e.l,e.w,e.reading)}
        <small dir="auto">${esc(e.m)}</small><small>${esc(date(e) <= lgDay() ? t("rvToday") : t("rvDate",{date:date(e)}))}</small></div>${audio(e.l,e.w)}</div>`);
      show(t("rvEnd"), lang, `<p><b>${esc(t("rvFirst",{n:cards.length-missed,d:cards.length}))}</b></p>
        <div class="msStack">${rows.join("")}</div>
        ${more ? btn("more","rvMore","primary") : ""}`,{more:() => open(rest.batch)});
    }
    draw(false);
  }
  $("reviewBtn").addEventListener("click", () => open(pick(bookEntries()).batch));
  return {open,update};
})();
