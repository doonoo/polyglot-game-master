# UX review after Reddit feedback (December 2026, v2.33)

## The feedback (two readers, paraphrased)
1. The interface felt distracting and unfocused (animations, chests, coins); they stopped within a minute.
2. The app felt like it taught *about* the language rather than helping them acquire it.
3. They didn't know where to begin or how it worked, and suggested reading about second-language acquisition (SLA) and educational games.

Two people are a signal, not proof. Nothing here says grammar practice is ineffective; the research below says the opposite for explicit instruction. The changes target the parts both readers hit in the first minute: where to start, and how much competes for attention.

## What the first minute looked like (2.32, phone 411×913)
- The menu was ~3,400 px tall on a phone (measured at 411 px wide, 100% text; about 3.7 screens). The only START button sat ~3,190 px down, at the very bottom, under the hero, level card, coins, daily chest, streak tiles, six shortcut buttons, daily quests, 11 mode cards, languages, level, clock, answer mode and players.
- The first-run sheet helped (pick a course → Start with Practice), but "Show me the menu" dropped people into that long page.
- The first exercise was random from 13 games. In the captured run it was **Spot the Mistake**: judging planted errors in a language the player had seen for ten seconds.
- On the first turn the lesson card filled the phone screen; the only visible control was "I don't know", with no hint that the question was further down.
- A "Now playing" tag sat over content on every screen; the daily chest pulsed; coins were on the level card.

## What changed (smallest useful steps)
| Change | Where | Notes |
|---|---|---|
| One Start / Continue card right under the title | `#goCard` (focus.js) | Names what it starts ("Practice · Spanish · A1"). New players see "Start your first lesson · about 5 minutes". Mid-run it reads Continue and resumes. The old Continue button folds into it; START at the bottom still works. |
| Focus mode | 🧘 chip in the menu top bar, switch on the first-run sheet, row in the in-game 🎛️ panel | Stops motion and music; hides coins, chest, daily quests, now-playing tag, confetti, streak glow; drops XP / combo / loot / badge toasts and the chapter / level-up banners during play. Rewards are still counted, so switching back loses nothing. Leaving Focus restores the player's own Animations choice and turns music back on only if Focus turned it off. |
| More options fold | `#optMore` | Clock, Answer mode and Players sit in one folded box with a summary line ("🕊️ Off · ⌨️ Type answers · 👤 1 player"), so nothing changed is hidden. Open state is remembered. |
| Guided first exercise | first three Practice turns of a brand-new player | Meaning Match (see the sentence, pick its meaning) → Quick Pick (see the meaning, pick the sentence) → Classic Mine (write it). A one-line coach above each question; on turn 1 a note above the rule says the question comes after the rule and words, with a **Go to my question ↓** button that scrolls to it and focuses the first option (on a phone the A1 rule + 6 word cards fill the screen). Ends with "That's how every lesson works…". Players who had already answered are never shown it. Not in two-player games. |
| Coins explained | Leo's Den | "Coins and stickers are only for fun … They never lock or unlock lessons", with a pointer to Focus mode. |

Measured in Chrome at 411×913 (Playwright): the Start card's top is at 492 px (first screen) vs START at 3,192 px before. No console errors; no horizontal overflow at 150% display size.

### Before / after (phone, 411×913)
| | |
|---|---|
| Welcome sheet (left 2.32, right 2.33: Focus switch added) | ![](ux-2026-12/1-welcome.jpg) |
| Menu, first screen | ![](ux-2026-12/2-menu.jpg) |
| First turn: 2.32 (random game, here Order Up, question below the fold) · 2.33 note + jump button · after the jump (Step 1 of 3, Meaning Match) | ![](ux-2026-12/3-first-turn.jpg) |
| Focus mode: menu (no coins, chest, quests, now-playing tag, music off) and first turn | ![](ux-2026-12/4-focus.jpg) |
| More options open · menu at 150% display size | ![](ux-2026-12/5-options-large.jpg) |

## Exercise audit: grammar ↔ meaning ↔ conversation
Measured on the built app.

**Course content** (lessons by type `k`):
| Course | Lessons | Grammar | Topic | Communication | Sentence items |
|---|---|---|---|---|---|
| es | 112 | 16 | 80 | 16 | 2,109 |
| en | 110 | 16 | 78 | 16 | 2,025 |
| fr / pt / zh / ar | 48 each | 21 | 26 | 1 | ~425 |

So Practice is mostly topic lessons, not grammar lectures. The "teaches *about* the language" impression more likely comes from **how** turns are framed than from the syllabus.

**Practice rotation (13 games)**:
- Meaning-first (5): Classic Mine, Reverse Mine, Quick Pick, Meaning Match, Meaning Check.
- Form in a sentence (2): Cloze Combat, Gap Fill.
- Re-ordering (2): Syntax Scramble, Order Up.
- Judging planted errors (3): Error Hunter, Right or Wrong, Spot the Mistake.
- Word pairs (1): Match Madness (only after a lesson was met).

**What already connects form to meaning**
- Every answer card shows the meaning of the answer (2.29), and Right or Wrong / Spot the Mistake show each option's meaning (2.10.2).
- Grammar tips appear only when the lesson's bold term is in the answer, so the "why" is tied to the sentence just produced.
- Dialogues (mode 12) and Island Hopper put sentences into situations.

**Gaps**
1. **Few situations.** Every Practice turn is a single, context-free sentence. Dialogues has 8 scenes in total (2 per level, 3 replies each), and it is a separate mode a new player won't find.
2. **Error judging comes early.** Three of 13 games ask the player to spot mistakes. For a beginner, judging whether a sentence they met seconds ago is wrong tests form before they have had much input. (The guide now keeps these out of the first three turns only.)
3. **Little meaning-focused input.** Stories and Dialogues exist but sit outside Practice. Listening rounds were removed in 2.10.1. Nation's "four strands" model argues for roughly equal time on meaning-focused input, meaning-focused output, language-focused learning and fluency; Practice is mostly the third.
4. **No free output.** Every answer is graded against stored patterns. That's right for an offline app, but it means no turn asks "say something true for you".

**Suggested next steps (not done; each needs Emmanuel's yes because they change content or modes)**
- In Practice, hold Error Hunter / Right or Wrong / Spot the Mistake until a lesson has been answered correctly once (a gate in `gamesFor`, like Match Madness's `mmSeen`).
- After each Practice chapter, offer the level's Dialogues scene as the chapter's last step ("now use it in a conversation"), instead of it being a separate mode.
- Add a short context line to Classic Mine prompts where the lesson is a communication lesson (`k:"f"`), e.g. "At a café, you ask for the bill".
- More Dialogues scenes for A1–A2 (they are the cheapest way to add situational practice offline).

## What the research says (and doesn't)
- **Explicit grammar teaching works.** Spada & Tomita's 2010 meta-analysis (41 studies) reported larger effects for explicit than implicit instruction, for simple and complex features, including on spontaneous (free) production. (Publisher page unreachable from here on 2026-12-07; the claim is from the published abstract.) Keeping short rule cards is supported. ([Wiley abstract](https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1467-9922.2010.00562.x); [summary copy](https://www.scribd.com/doc/309585941/spada-et-al-2010-language-learning))
- **Balance matters.** Nation's four strands recommend roughly equal time for meaning-focused input, meaning-focused output, language-focused learning and fluency. ([Nation, *The Four Strands*](https://www.taylorfrancis.com/books/9780203891643/chapters/10.4324/9780203891643-1))
- **Gamification helps a little, unevenly.** Sailer & Homner's 2020 meta-analysis found small positive effects on cognitive (g = .49), motivational (g = .36) and behavioural (g = .25) outcomes, but in the high-rigour studies only the cognitive effect held; heterogeneity was high. ([Educational Psychology Review](https://link.springer.com/article/10.1007/s10648-019-09498-w))
- **Expected tangible rewards can undercut interest; feedback helps.** Deci, Koestner & Ryan (1999, 128 studies) found expected tangible rewards reduced free-choice engagement (d ≈ −0.28 to −0.40), while positive feedback raised it (d = 0.33) and raised self-reported interest (d = 0.31). Tangible rewards were *more* harmful for children than for college students, and verbal praise helped children less. That matters here because the coins exist mainly for kids. These were lab tasks, not a language app; it's a reason to keep coins optional and quiet, not proof they hurt this game's players. Coins are tangible and expected; the answer card's feedback is the kind that helps. This is the strongest reason to make coins optional rather than central. ([Cognitive evaluation theory summary](https://en.wikipedia.org/wiki/Cognitive_evaluation_theory); [original paper](https://pubmed.ncbi.nlm.nih.gov/10589297/))
- **Interesting but irrelevant extras can hurt learning.** A 2020 meta-analysis of 58 studies (>7,500 students) found seductive details lowered learning outcomes, most when they sat next to the material or stayed on screen. Most studies were 6–12 minute sessions and measured only cognitive outcomes. ([ScienceDaily summary](https://www.sciencedaily.com/releases/2020/03/200319103223.htm))

None of these studies tested this app. They justify making the calm path easy, not removing the playful one: kids enjoy the coins and worlds (that's why fun.js exists).

## Needs real learner testing
Run with 5–8 people who have never seen the app, half adults learning Spanish and half Spanish speakers learning English, on their own phones, think-aloud, 10 minutes each.
1. **Can they start?** Time from opening to first answer; do they use the Start card, the first-run sheet or scroll for START? Any hesitation on the first turn?
2. **Does the guide make sense?** Do they understand steps 1–3, and that the question is under the rule? Does Meaning Match → Quick Pick → write feel like a sensible ramp or too easy?
3. **Is Focus mode findable and enough?** Ask "make it calmer" without pointing to it. Do they find 🧘? Does the menu still feel busy with Focus on (level card, 11 mode cards)?
4. **Do coins motivate or distract?** Split testers Focus on / off; compare whether they keep going past 5 minutes and what they say about the chest.
5. **Acquisition vs. "about the language".** After 10 minutes, ask them to use two phrases in a made-up situation. Compare players who did Dialogues vs. Practice only.
6. **Retention.** Same people, one week later: what do they remember, and did they open the app again?
7. **Large text.** Repeat 1–3 on a phone at the largest system text size (Emmanuel's setup).

Things automated tests can't tell us: whether the guide's wording is clear in Spanish, whether "Focus" is the right name (vs. "Calm"), and whether hiding Clock / Answer mode / Players makes anyone miss multiple choice, which some beginners may prefer.
