/* ===================== NES-style soundtrack =====================
   Replaces the simple background loops with an 8-bit sound chip in the style of the NES:
   two pulse channels (12.5 / 25 / 50% duty), a 4-bit stepped triangle for bass and kicks,
   and an LFSR noise channel for drums. All tunes are original compositions written for
   this game, one per mode, plus short victory and game-over jingles.

   Track notation: one bar = 16 tokens (16th notes) separated by spaces.
     lead / harm:  "E5" note, "-" hold the previous note, "." rest
     bass:         "R" root, "O" octave, "5" fifth, "3" third, "7" seventh, "-" hold, "." rest
     arp:          "0".."4" = chord tone (4 = root an octave up), "-" hold, "." rest
     drums:        k kick, s snare, h hat, o open hat, x crash, r rim (combine: "kh")
   ch: one chord per bar, or two separated by a space ("C D" = C then D halfway). */
Object.assign(I18N.en, {track:"Soundtrack", trkAuto:"Auto (by mode)", nowPlaying:"Now playing",
  trk_title:"Polyglot Overture", trk_quest:"Sentence Quest", trk_brawl:"Street Grammar Brawl", trk_island:"Island Hopper Calypso",
  trk_boss:"Boss of the Verbs", trk_rush:"Beat the Clock", trk_dungeon:"Tricky Dungeon", trk_story:"Story Time", trk_arcade:"Word Arcade",
  trk_victory:"Victory!", trk_gameover:"Game Over", trk_cafe:"Paris Café", trk_samba:"Rio Samba", trk_lantern:"Lantern Festival", trk_oasis:"Desert Oasis"});
Object.assign(I18N.es, {track:"Banda sonora", trkAuto:"Automática (según el modo)", nowPlaying:"Sonando",
  trk_title:"Obertura Políglota", trk_quest:"La búsqueda de frases", trk_brawl:"Pelea callejera de gramática", trk_island:"Calipso de las islas",
  trk_boss:"El jefe de los verbos", trk_rush:"Contra el reloj", trk_dungeon:"La mazmorra tramposa", trk_story:"Hora del cuento", trk_arcade:"Arcade de palabras",
  trk_victory:"¡Victoria!", trk_gameover:"Fin del juego", trk_cafe:"Café de París", trk_samba:"Samba de Río", trk_lantern:"Festival de los faroles", trk_oasis:"Oasis del desierto"});

const CHIP_TRACKS = {
  title:{bpm:126, lead:.25, loop:["A","B","A"], sec:{
    A:{ch:["C","G","Am","F G"],
       lead:["C5 - - - G4 - C5 - E5 - - - G5 - - -", "F5 - E5 - D5 - - - B4 - - - G4 - - -", "A4 - C5 - E5 - A5 - - - G5 - E5 - - -", "F5 - - - E5 - D5 - D5 - - - . . . ."],
       arp:"0 1 2 4 2 1 0 1 0 1 2 4 2 1 0 1", bass:"R . R . O . R . R . R . O . R .",
       drum:["k . h . s . h . k . h k s . h .", "k . h . s . h . k . h k s . s s"]},
    B:{ch:["F","G","Em Am","Dm G"],
       lead:["A5 - - - G5 - F5 - C5 - - - F5 - A5 -", "B5 - - - A5 - G5 - D5 - - - G5 - B5 -", "G5 - - - E5 - B4 - C5 - - - E5 - A5 -", "F5 - - - D5 - A4 - B4 - - - D5 - G5 -"],
       arp:"0 2 4 2 0 2 4 2 0 2 4 2 0 2 4 2", bass:"R . . R . . R . R . . R . R O .",
       drum:["k . h . s . h . k . h k s . h .", "k . h . s . h k k . s . s s s s"]}}},

  quest:{bpm:116, lead:.25, loop:["A","A2","B","A2"], sec:{
    A:{ch:["G","Em","C","D"],
       lead:["B4 - D5 - G5 - - - F#5 - G5 - A5 - B5 -", "G5 - - - E5 - - - B4 - - - E5 - - -", "E5 - - - G5 - E5 - C5 - - - D5 - E5 -", "F#5 - - - - - A5 - - - F#5 - D5 - - -"],
       arp:"0 . 2 . 1 . 2 . 0 . 2 . 1 . 4 .", bass:"R . . . 5 . . . R . . . 5 . O .", drum:["k . h . s . h h k . h . s . h ."]},
    A2:{ch:["G","Em","C","D G"],
       lead:["B4 - D5 - G5 - - - F#5 - G5 - A5 - B5 -", "G5 - - - E5 - - - B4 - - - E5 - - -", "E5 - - - G5 - E5 - C5 - - - D5 - E5 -", "D5 - - - F#5 - A5 - G5 - - - - - . ."],
       arp:"0 . 2 . 1 . 2 . 0 . 2 . 1 . 4 .", bass:"R . . . 5 . . . R . . . 5 . O .", drum:["k . h . s . h h k . h . s . h .", "k . h . s . h h k . s . s s s s"]},
    B:{ch:["C","D","Bm Em","Am D"],
       lead:["G5 - - - E5 - G5 - C6 - - - B5 - A5 -", "A5 - - - F#5 - D5 - - - E5 - F#5 - A5 -", "B5 - - - F#5 - D5 - E5 - - - G5 - B5 -", "C6 - - - A5 - E5 - F#5 - - - D5 - . ."],
       arp:"0 1 2 1 0 1 2 1 0 1 2 1 0 1 2 4", bass:"R . R . 5 . R . R . R . 5 . O .", drum:["k . h . s . h h k . h k s . h ."]}}},

  brawl:{bpm:142, lead:.25, harmDuty:.125, loop:["A","A2","B","A2"], sec:{
    A:{ch:["Em","Em","C D","Em"],
       lead:["E5 - - B4 - - E5 - G5 - F#5 - E5 - D5 -", "E5 - - - - - B4 - D5 - E5 - G5 - A5 -", "G5 - - E5 - - C5 - A5 - - F#5 - - D5 -", "E5 - - - - - - - . . B4 - D5 - D#5 -"],
       arp:"0 2 1 2 0 2 1 2 0 2 1 2 0 2 1 2", bass:"R . R O . R O . R . R O . R O R",
       drum:["k . h . s . h . k . k . s . h h"]},
    A2:{ch:["Em","Em","C D","Em"],
       lead:["E5 - - B4 - - E5 - G5 - F#5 - E5 - D5 -", "E5 - - - - - B4 - D5 - E5 - G5 - A5 -", "G5 - - E5 - - C5 - A5 - - F#5 - - D5 -", "E5 - - - B5 - - - E5 - . . . . . ."],
       arp:"0 2 1 2 0 2 1 2 0 2 1 2 0 2 1 2", bass:"R . R O . R O . R . R O . R O R",
       drum:["k . h . s . h . k . k . s . h h", "k . h . s . h . k . k . s . h h", "k . h . s . h . k . k . s . h h", "k . s . s . k . s s . s s s s s"]},
    B:{ch:["Am","Am","C","B7"],
       lead:["A5 - - - G5 - E5 - . E5 G5 - A5 - C6 -", "B5 - A5 - G5 - E5 - - - - - D5 - E5 -", "G5 - - - E5 - G5 - C6 - - - B5 - G5 -", "F#5 - - - D#5 - F#5 - B5 - - - A5 - F#5 -"],
       arp:"0 1 2 1 0 1 2 1 0 1 2 1 0 1 2 3", bass:"R . R . O . R . R . R . 7 . O .",
       drum:["k . h k s . h . k . k . s . h h", "k . h k s . h . k . k . s . s s"]}}},

  island:{bpm:108, lead:.5, leadVol:.07, loop:["A","B"], sec:{
    A:{ch:["F","Bb","C","F"],
       lead:[". . A5 - C6 - A5 - F5 - - G5 - A5 - .", "Bb5 - - - D6 - Bb5 - F5 - - - D5 - F5 -", "E5 - G5 - C6 - - - Bb5 - A5 - G5 - E5 -", "F5 - - - - - - - C5 - D5 - E5 - . ."],
       arp:"0 . 1 2 . 1 0 . 0 . 1 2 . 1 4 .", bass:"R . . 5 . . R . R . . 5 . . O .", drum:["k . h r . h k . k . h r . h k h"]},
    B:{ch:["Dm","Gm","C","F"],
       lead:["D6 - - - A5 - F5 - D5 - - - F5 - A5 -", "Bb5 - - - G5 - D5 - - - Bb4 - D5 - G5 -", "E5 - - - G5 - - - C6 - - - Bb5 - G5 -", "A5 - - - F5 - - - . . . . C5 - E5 -"],
       arp:"0 . 1 2 . 1 0 . 0 . 1 2 . 1 4 .", bass:"R . . 5 . . R . R . . 5 . . O .", drum:["k . h r . h k . k . h r . h k h", "k . h r . h k . k . r r . r k h"]}}},

  boss:{bpm:156, lead:.25, harmDuty:.125, loop:["A","B"], sec:{
    A:{ch:["Dm","Dm","Bb","A"],
       lead:["D5 - D5 - F5 - D5 - A5 - - - G#5 - A5 -", "C6 - Bb5 - A5 - F5 - D5 - - - E5 - F5 -", "D6 - - - Bb5 - F5 - D5 - F5 - Bb5 - D6 -", "C#6 - - - A5 - E5 - C#5 - - - E5 - G5 -"],
       arp:"0 1 2 1 0 1 2 1 0 1 2 1 0 1 2 1", bass:"R . R R O . R R R . R R O . 5 O", drum:["k . h k s . h k k . h k s . s s"]},
    B:{ch:["Gm","A","Dm Bb","A"],
       lead:["G5 - - Bb5 - - D6 - - C6 - Bb5 - A5 - G5", "A5 - - - - - E5 - A5 - C#6 - E6 - - -", "F6 - E6 - D6 - A5 - Bb5 - D6 - F6 - D6 -", "E6 - - - C#6 - - - A5 - - - . . . ."],
       arp:"0 1 2 3 0 1 2 3 0 1 2 3 0 1 2 3", bass:"R . R R O . R R R . R R O . 5 O",
       drum:["k . h k s . h k k . h k s . s s", "k . h k s . h k k . h k s . s s", "k . h k s . h k k . h k s . s s", "k s k s k s s s k s s s s s s s"]}}},

  rush:{bpm:168, lead:.125, leadVol:.08, harmDuty:.25, loop:["A","B"], sec:{
    A:{ch:["Am","G","F","E"],
       lead:["A5 - E5 - A5 - C6 - B5 - A5 - G5 - E5 -", "D5 - G5 - B5 - D6 - C6 - B5 - G5 - D5 -", "C5 - F5 - A5 - C6 - A5 - F5 - C5 - A4 -", "B4 - E5 - G#5 - B5 - E6 - - - . . . ."],
       arp:"0 2 4 2 0 2 4 2 0 2 4 2 0 2 4 2", bass:"R . O . R . O . R . O . R . O .", drum:["k h h h s h h h k h k h s h h h"]},
    B:{ch:["Am","G","F","E"],
       lead:["E6 - - - C6 - - - A5 - - - C6 - E6 -", "D6 - - - B5 - - - G5 - - - B5 - D6 -", "C6 - - - A5 - - - F5 - - - A5 - C6 -", "B5 - G#5 - E5 - G#5 - B5 - D6 - E6 - - -"],
       arp:"0 2 4 2 0 2 4 2 0 2 4 2 0 2 4 2", bass:"R . O . R . O . R . O . R . O .", drum:["k h h h s h h h k h k h s h h h", "k h h h s h h h k h k h s s s s"]}}},

  dungeon:{bpm:104, lead:.5, leadVol:.065, loop:["A","B"], sec:{
    A:{ch:["Cm","Ab","Fm","G7"],
       lead:["C5 - - - Eb5 - - - G5 - - - - - Ab5 -", "G5 - - - Eb5 - - - C5 - - - - - - -", "F5 - - - Ab5 - - - C6 - - - Bb5 - Ab5 -", "G5 - - - - - - - B4 - - - D5 - F5 -"],
       arp:"0 . 1 . 2 . 1 . 0 . 1 . 2 . 4 .", bass:"R . . . . . . . R . . O . . 5 .", drum:["k . . . h . . . s . . . h . . h"]},
    B:{ch:["Cm","Bb","Ab","G"],
       lead:["Eb6 - - - D6 - C6 - G5 - - - - - - -", "F5 - - - Bb5 - - - D6 - - - C6 - Bb5 -", "C6 - - - Ab5 - Eb5 - C5 - - - Eb5 - Ab5 -", "B5 - - - G5 - - - D5 - - - B4 - - -"],
       arp:"0 . 1 . 2 . 1 . 0 . 1 . 2 . 4 .", bass:"R . . . . . . . R . . O . . 5 .", drum:["k . . . h . . . s . . . h . . h", "k . . . h . . . s . . . s . s s"]}}},

  story:{bpm:84, lead:.5, leadVol:.06, arpVol:.035, drumVol:.6, loop:["A","B"], sec:{
    A:{ch:["D","Bm","G","A"],
       lead:["F#5 - - - - - A5 - - - F#5 - E5 - D5 -", "D5 - - - - - - - B4 - - - C#5 - D5 -", "B4 - - - D5 - - - G5 - - - F#5 - E5 -", "E5 - - - - - - - - - - - . . . ."],
       arp:"0 1 2 4 2 1 0 1 0 1 2 4 2 1 0 1", bass:"R . . . . . . . 5 . . . . . . .", drum:["k . . . . . . . s . . . . . h ."]},
    B:{ch:["G","A","F#m Bm","G A"],
       lead:["D6 - - - B5 - - - G5 - - - A5 - B5 -", "C#6 - - - A5 - - - E5 - - - F#5 - G5 -", "A5 - - - F#5 - C#5 - D5 - - - F#5 - B5 -", "B5 - - - G5 - - - A5 - - - - - - -"],
       arp:"0 1 2 4 2 1 0 1 0 1 2 4 2 1 0 1", bass:"R . . . . . . . 5 . . . . . . .", drum:["k . . . . . . . s . . . . . h ."]}}},

  arcade:{bpm:130, lead:.25, loop:["A","B"], sec:{
    A:{ch:["F","Dm","Bb","C"],
       lead:["C5 - F5 - A5 - F5 - C6 - A5 - F5 - A5 -", "D5 - F5 - A5 - D6 - - - C6 - A5 - - -", "Bb4 - D5 - F5 - Bb5 - - - A5 - G5 - F5 -", "E5 - - - G5 - - - C6 - - - . . . ."],
       arp:"0 . 2 . 4 . 2 . 0 . 2 . 4 . 2 .", bass:"R . O . R . O . R . O . 5 . O .", drum:["k . h . s . h . k . h . s . h h"]},
    B:{ch:["Bb","C","Am Dm","Gm C"],
       lead:["D6 - - - Bb5 - - - F5 - - - Bb5 - D6 -", "E6 - - - C6 - - - G5 - - - C6 - E6 -", "C6 - - - A5 - E5 - D6 - - - A5 - F5 -", "G5 - - - Bb5 - D6 - C6 - - - - - - -"],
       arp:"0 . 2 . 4 . 2 . 0 . 2 . 4 . 2 .", bass:"R . O . R . O . R . O . 5 . O .", drum:["k . h . s . h . k . h . s . h h", "k . h . s . h . k . s . s s s s"]}}},

  cafe:{bpm:120, lead:.5, leadVol:.07, loop:["A","B"], sec:{
    A:{ch:["C","Am","Dm G","C"],
       lead:["E5 - - - G5 - E5 - C5 - - - E5 - D5 -", "C5 - - - A4 - C5 - E5 - - - A5 - G5 -", "F5 - - - E5 - D5 - B4 - - - D5 - G5 -", "E5 - - - - - - - C5 - - - . . . ."],
       arp:". . 1 2 . . 1 2 . . 1 2 . . 1 2", bass:"R . . . 5 . . . R . . . 5 . . .", drum:["k . h . s . h . k . h . s . h ."]},
    B:{ch:["F","C","D7","G7"],
       lead:["A5 - - - G5 - F5 - C5 - - - F5 - A5 -", "G5 - - - E5 - C5 - G4 - - - C5 - E5 -", "F#5 - - - D5 - A4 - C5 - - - D5 - F#5 -", "G5 - - - F5 - D5 - B4 - - - D5 - . ."],
       arp:". . 1 2 . . 1 2 . . 1 2 . . 1 2", bass:"R . . . 5 . . . R . . . 5 . . .", drum:["k . h . s . h . k . h . s . h .", "k . h . s . h . k . s . s s s s"]}}},

  samba:{bpm:132, lead:.25, loop:["A","B"], sec:{
    A:{ch:["C","Am","Dm","G"],
       lead:["E5 . G5 - . E5 . C5 - . D5 - E5 . . .", "C5 . E5 - . C5 . A4 - . B4 - C5 . . .", "D5 . F5 - . A5 . F5 - . E5 - D5 . . .", "B4 - - - D5 - G5 - - - F5 - D5 - . ."],
       arp:". 0 . 2 . 1 . 2 . 0 . 2 . 1 . 4", bass:"R . . R . . 5 . R . . R . . 5 .", drum:["k h r h k h r h k h r h k h r r"]},
    B:{ch:["F","G","Em Am","Dm G"],
       lead:["A5 . C6 - . A5 . F5 - . G5 - A5 . . .", "B5 . D6 - . B5 . G5 - . A5 - B5 . . .", "G5 - E5 - B4 - . . A5 - E5 - C5 - . .", "F5 - - - D5 - A4 - B4 - D5 - G5 - - -"],
       arp:". 0 . 2 . 1 . 2 . 0 . 2 . 1 . 4", bass:"R . . R . . 5 . R . . R . . 5 .", drum:["k h r h k h r h k h r h k h r r", "k h r h k h r h k s k s s s s s"]}}},

  lantern:{bpm:100, lead:.5, leadVol:.07, loop:["A","B"], sec:{
    A:{ch:["D","Bm","G","A"],
       lead:["F#5 - A5 - B5 - - - A5 - F#5 - E5 - - -", "D5 - - - E5 - F#5 - B4 - - - A4 - - -", "B4 - D5 - E5 - - - D5 - B4 - A4 - - -", "E5 - - - F#5 - E5 - D5 - - - . . . ."],
       arp:"0 . 2 . 4 . 2 . 0 . 2 . 4 . 2 .", bass:"R . . . . . 5 . R . . . O . . .", drum:["k . . . r . . . k . r . r . . ."]},
    B:{ch:["G","A","F#m Bm","G A"],
       lead:["D6 - - - B5 - A5 - B5 - - - D6 - E6 -", "E6 - - - D6 - B5 - A5 - - - - - - -", "F#5 - A5 - E5 - - - F#5 - D5 - B4 - - -", "D5 - E5 - D5 - B4 - A4 - - - - - . ."],
       arp:"0 . 2 . 4 . 2 . 0 . 2 . 4 . 2 .", bass:"R . . . . . 5 . R . . . O . . .", drum:["k . . . r . . . k . r . r . . .", "k . . . r . . . k . r . r r r r"]}}},

  oasis:{bpm:112, lead:.25, leadVol:.08, loop:["A","B"], sec:{
    A:{ch:["D","D","Gm","D"],
       lead:["D5 - Eb5 - F#5 - - - G5 - F#5 - Eb5 - D5 -", "A5 - - - Bb5 - A5 - G5 - F#5 - Eb5 - D5 -", "G5 - - - Bb5 - A5 - G5 - - - F#5 - G5 -", "F#5 - Eb5 - D5 - - - - - - - . . . ."],
       arp:"0 . . . 2 . . . 0 . . . 2 . . .", bass:"R . . R . . R . R . . . R . . .", drum:["k . r . . r k . k . r . . r r ."]},
    B:{ch:["Cm","D","Gm","D"],
       lead:["C6 - Bb5 - A5 - G5 - Eb5 - - - G5 - C6 -", "A5 - - - F#5 - - - D5 - Eb5 - F#5 - A5 -", "Bb5 - - - A5 - G5 - D5 - - - G5 - Bb5 -", "A5 - G5 - F#5 - Eb5 - D5 - - - . . . ."],
       arp:"0 . . . 2 . . . 0 . . . 2 . . .", bass:"R . . R . . R . R . . . R . . .", drum:["k . r . . r k . k . r . . r r .", "k . r . . r k . k r k r r r r r"]}}},

  victory:{bpm:150, lead:.25, once:true, next:"title", loop:["A"], sec:{
    A:{ch:["C","G","C"],
       lead:["C5 - E5 - G5 - C6 - - - G5 - C6 - - -", "D6 - - - B5 - - - D6 - - - G6 - - -", "E6 - - - - - - - - - - - . . . ."],
       arp:"0 1 2 4 0 1 2 4 0 1 2 4 0 1 2 4", bass:"R . . . 5 . . . R . . . 5 . O .",
       drum:["k . . . s . . . k . . . s . s s", "k . . . s . . . k . s . s s s s", "x . . . . . . . . . . . . . . ."]}}},

  gameover:{bpm:84, lead:.5, once:true, next:"title", loop:["A"], sec:{
    A:{ch:["Am","E","Am"],
       lead:["E5 - - - D#5 - - - D5 - - - C#5 - - -", "C5 - - - B4 - - - G#4 - - - B4 - - -", "A4 - - - - - - - - - - - . . . ."],
       arp:"0 . . . . . . . . . . . . . . .", bass:"R . . . . . . . R . . . . . . .",
       drum:[". . . . . . . . . . . . . . . .", ". . . . . . . . . . . . . . . .", "k . . . . . . . . . . . . . . ."]}}}
};
/* ---------- 2.35: more than 8-bit ----------
   Tracks can name their instruments (inst), swing, a chord pad, reverb and vinyl crackle.
   Each place in the game has a playlist of tracks in different genres (CHIP_POOLS); in Auto the
   next track in the playlist takes over after a track has looped `reps` times (default 2). */
const CHIP_MORE = {
  lofi:{bpm:80, swing16:.5, pad:true, padVol:.018, leadVol:.07, arpVol:.03, verb:.28, crackle:.5, drumVol:.8,
    inst:{lead:"epiano", arp:"epiano", bass:"sub", drum:"lofi", pad:"pad"}, loop:["A","B"], sec:{
    A:{ch:["Fmaj7","Em7","Dm7","Cmaj7"],
       lead:["A4 - - - C5 - E5 - - - . . G5 - E5 -", "D5 - - - B4 - G4 - - - . . A4 - B4 -", "C5 - - - A4 - F4 - - - . . E4 - F4 -", "E4 - - - - - - - . . G4 - B4 - C5 -"],
       arp:". . 1 . . 2 . . . . 3 . . 2 . .", bass:"R - - - . . . 5 R - - - . . 5 .",
       drum:["k . h . s . h k . h k . s . h .", "k . h . s . h k . h k . s . h h"]},
    B:{ch:["Bbmaj7","Am7","Gm7","C7"],
       lead:["D5 - - - F5 - A5 - - - G5 - F5 - D5 -", "C5 - - - E5 - G5 - - - . . E5 - C5 -", "Bb4 - - - D5 - F5 - - - E5 - D5 - Bb4 -", "C5 - - - - - E5 - G5 - - - Bb4 - - -"],
       arp:". . 1 . . 2 . . . . 3 . . 2 . .", bass:"R - - - . . . 5 R - - - . . 5 .",
       drum:["k . h . s . h k . h k . s . h .", "k . h . s . h k . h k . s . h h"]}}},

  jazz:{bpm:132, swing8:.9, leadVol:.075, arpVol:.03, verb:.18, inst:{lead:"bell", arp:"epiano", bass:"upright", drum:"brush"}, loop:["A","B"], sec:{
    A:{ch:["Dm7","G7","Cmaj7","A7"],
       lead:["F5 - A5 - C6 - A5 - G5 - F5 - E5 - D5 -", "B4 - D5 - F5 - - - E5 - D5 - B4 - G4 -", "C5 - - - E5 - G5 - B5 - - - A5 - G5 -", "C#5 - E5 - G5 - - - A5 - - - . . . ."],
       arp:". . . . . . 3 - . . . . . . 1 -", bass:"R . . . 3 . . . 5 . . . 7 . . .", drum:["kh . . . sh . h . kh . . . sh . h ."]},
    B:{ch:["Dm7","G7","Em7 A7","Dm7 G7"],
       lead:["A5 - - - F5 - D5 - . . C5 - D5 - F5 -", "G5 - - - F5 - D5 - B4 - - - D5 - . .", "E5 - G5 - B5 - G5 - A5 - G5 - E5 - C#5 -", "D5 - F5 - A5 - F5 - G5 - - - F5 - D5 -"],
       arp:". . . . . . 3 - . . . . . . 1 -",
       bass:["R . . . 3 . . . 5 . . . 7 . . .", "R . . . 3 . . . 5 . . . 7 . . .", "R . . . 5 . . . R . . . 5 . . .", "R . . . 5 . . . R . . . 5 . . ."],
       drum:["kh . . . sh . h . kh . . . sh . h ."]}}},

  bossa:{bpm:124, leadVol:.07, arpVol:.045, verb:.22, inst:{lead:"flute", arp:"pluck", bass:"upright", drum:"perc"}, loop:["A","B"], sec:{
    A:{ch:["Cmaj7","D7","Dm7 G7","Cmaj7"],
       lead:["E5 - - - - - G5 - B5 - - - A5 - G5 -", "F#5 - - - - - E5 - D5 - - - A4 - C5 -", "D5 - F5 - A5 - - - B4 - D5 - F5 - - -", "E5 - - - - - - - . . . . G4 - A4 -"],
       arp:"0 . 1 . 2 1 . 2 . 0 1 . 2 . 1 .", bass:"R . . . . . 5 - R . . . . . 5 -", drum:["k . p . t . p r k . p . t r p ."]},
    B:{ch:["Fmaj7","Fm6","Em7 A7","Dm7 G7"],
       lead:["A5 - - - G5 - F5 - E5 - - - C5 - E5 -", "Ab5 - - - F5 - D5 - C5 - - - - - . .", "G5 - - - E5 - B4 - C#5 - - - E5 - G5 -", "F5 - - - D5 - A4 - B4 - - - D5 - . ."],
       arp:"0 . 1 . 2 1 . 2 . 0 1 . 2 . 1 .", bass:"R . . . . . 5 - R . . . . . 5 -", drum:["k . p . t . p r k . p . t r p ."]}}},

  synthpop:{bpm:116, pad:true, padVol:.02, leadVol:.06, arpVol:.035, verb:.2, inst:{lead:"saw", arp:"pluck", bass:"sub", drum:"house", pad:"pad"}, loop:["A","B"], sec:{
    A:{ch:["Am","F","C","G"],
       lead:["E5 - - - A5 - - - G5 - E5 - C5 - D5 -", "C5 - - - F5 - - - E5 - C5 - A4 - C5 -", "G5 - - - E5 - - - C5 - D5 - E5 - G5 -", "D5 - - - - - B4 - D5 - - - G5 - - -"],
       arp:"0 . 2 . 4 . 2 . 0 . 2 . 4 . 2 .", bass:"R . O . R . O . R . O . R . O .", drum:["k . h . kc . h . k . h . kc . o ."]},
    B:{ch:["F","G","Em","Am"],
       lead:["A5 - - - C6 - - - A5 - G5 - F5 - - -", "G5 - - - B5 - - - D6 - - - B5 - G5 -", "E5 - - - G5 - B5 - - - A5 - G5 - E5 -", "A5 - - - - - - - E5 - - - . . . ."],
       arp:"0 . 2 . 4 . 2 . 0 . 2 . 4 . 2 .", bass:"R . O . R . O . R . O . R . O .",
       drum:["k . h . kc . h . k . h . kc . o .", "k . h . kc . h . k . h . kc . kc kc"]}}},

  synthwave:{bpm:96, pad:true, padVol:.022, leadVol:.06, arpVol:.03, verb:.35, inst:{lead:"saw", arp:"pluck", bass:"pick", drum:"house", pad:"pad"}, loop:["A","B"], sec:{
    A:{ch:["Em","C","G","D"],
       lead:["B4 - - - - - - - E5 - - - G5 - - -", "E5 - - - - - - - C5 - - - - - . .", "D5 - - - - - B4 - - - - - D5 - G5 -", "F#5 - - - - - - - - - - - . . . ."],
       arp:"0 2 4 2 0 2 4 2 0 2 4 2 0 2 4 2", bass:"R . R . R . R . R . R . R . R .", drum:["k . h . s . h . k . h k s . h ."]},
    B:{ch:["C","D","Bm","Em"],
       lead:["G5 - - - - - E5 - - - C5 - - - E5 -", "F#5 - - - - - D5 - - - A4 - - - D5 -", "D5 - - - - - B4 - - - F#5 - - - - -", "E5 - - - - - - - - - - - . . . ."],
       arp:"0 2 4 2 0 2 4 2 0 2 4 2 0 2 4 2", bass:"R . R . R . R . R . R . R . R .",
       drum:["k . h . s . h . k . h k s . h .", "k . h . s . h . k . h k s . s s"]}}},

  house:{bpm:122, leadVol:.06, arpVol:.04, verb:.15, inst:{lead:"organ", arp:"organ", bass:"sub", drum:"house"}, loop:["A","B"], sec:{
    A:{ch:["Am7","Am7","Dm7","Em7"],
       lead:["E5 - . E5 . . G5 - . . A5 - . . . .", "C6 - . B5 . . A5 - . . G5 - E5 - . .", "F5 - . F5 . . A5 - . . C6 - . . . .", "B5 - . A5 . . G5 - . . E5 - - - . ."],
       arp:". . 0 . . . 1 . . . 2 . . . 1 .", bass:". . R . . . R . . . R . . . O .", drum:["k . o . kc . o . k . o . kc . o ."]},
    B:{ch:["Fmaj7","G","Am7","Am7"],
       lead:["A5 - . A5 . . C6 - . . E6 - . . . .", "D6 - . B5 . . G5 - . . D5 - . . . .", "C6 - . . . . A5 - . . E5 - . . G5 -", "A5 - - - - - - - . . . . . . . ."],
       arp:". . 0 . . . 1 . . . 2 . . . 1 .", bass:". . R . . . R . . . R . . . O .",
       drum:["k . o . kc . o . k . o . kc . o .", "k . o . kc . o . k . o . kc c c c"]}}},

  funk:{bpm:104, swing16:.25, leadVol:.07, arpVol:.04, verb:.12, inst:{lead:"epiano", arp:"pluck", bass:"pick", drum:"lofi"}, loop:["A","B"], sec:{
    A:{ch:["Em7","A7","Em7","A7"],
       lead:["B4 - D5 - E5 - . . G5 - E5 - D5 - B4 -", "C#5 - - - E5 - G5 - - - E5 - C#5 - A4 -", "B4 - D5 - E5 - G5 - A5 - G5 - E5 - D5 -", "E5 - - - - - - - . . . . . . . ."],
       arp:". . 1 . . 3 . . . 1 . . 2 . . .", bass:"R . . R . . O . . R . 5 . 7 O .", drum:["k . h . s . h k . k h . s . h h"]},
    B:{ch:["Cmaj7","Bm7","Am7","B7"],
       lead:["E5 - G5 - B5 - - - G5 - E5 - C5 - - -", "D5 - F#5 - A5 - - - F#5 - D5 - B4 - - -", "C5 - E5 - G5 - - - E5 - C5 - A4 - - -", "D#5 - - - F#5 - - - A5 - - - B5 - - -"],
       arp:". . 1 . . 3 . . . 1 . . 2 . . .", bass:"R . . R . . O . . R . 5 . 7 O .", drum:["k . h . s . h k . k h . s . h h"]}}},

  latin:{bpm:104, leadVol:.08, arpVol:.04, verb:.18, inst:{lead:"bell", arp:"pluck", bass:"upright", drum:"perc"}, loop:["A","B"], sec:{
    A:{ch:["Am","Dm","E7","Am"],
       lead:["E5 - - - A5 - - - C6 - B5 - A5 - - -", "F5 - - - A5 - - - D6 - C6 - A5 - - -", "G#5 - - - B5 - - - D6 - - - B5 - G#5 -", "A5 - - - - - E5 - A5 - - - . . . ."],
       arp:"0 . 2 1 . 2 1 . 2 . 1 2 . 1 2 .", bass:". . . 5 . . R - . . . 5 . . R -", drum:["kr p p r p p r t k p r p r p t t"]},
    B:{ch:["Dm","G","C","E7"],
       lead:["D6 - - - C6 - A5 - F5 - - - A5 - - -", "B5 - - - D6 - B5 - G5 - - - D5 - - -", "C6 - - - G5 - E5 - C5 - - - E5 - G5 -", "B5 - - - G#5 - - - E5 - - - . . . ."],
       arp:"0 . 2 1 . 2 1 . 2 . 1 2 . 1 2 .", bass:". . . 5 . . R - . . . 5 . . R -", drum:["kr p p r p p r t k p r p r p t t"]}}},

  noir:{bpm:88, swing8:.8, leadVol:.075, arpVol:.03, verb:.3, inst:{lead:"bell", arp:"epiano", bass:"upright", drum:"brush"}, loop:["A","B"], sec:{
    A:{ch:["Cm7","Fm7","Dm7b5 G7","Cm7"],
       lead:["G5 - - - Eb5 - - - C5 - - - Bb4 - C5 -", "Ab5 - - - F5 - - - Eb5 - - - C5 - - -", "F5 - - - D5 - Ab4 - B4 - - - D5 - F5 -", "Eb5 - - - - - - - . . . . . . . ."],
       arp:". . . . . . 1 - . . . . . . 3 -",
       bass:["R . . . 3 . . . 5 . . . 7 . . .", "R . . . 3 . . . 5 . . . 7 . . .", "R . . . 5 . . . R . . . 5 . . .", "R . . . 3 . . . 5 . . . 7 . . ."],
       drum:["kh . . . sh . h . kh . . . sh . h ."]},
    B:{ch:["Abmaj7","G7","Cm7","G7"],
       lead:["C6 - - - G5 - Eb5 - - - C5 - Eb5 - G5 -", "F5 - - - D5 - B4 - - - G4 - B4 - D5 -", "Eb5 - - - G5 - Bb5 - - - G5 - Eb5 - C5 -", "B4 - - - D5 - F5 - Ab5 - G5 - - - . ."],
       arp:". . . . . . 1 - . . . . . . 3 -", bass:"R . . . 3 . . . 5 . . . 7 . . .", drum:["kh . . . sh . h . kh . . . sh . h ."]}}},

  heroes:{bpm:140, pad:true, padVol:.022, leadVol:.06, arpVol:.03, verb:.3, inst:{lead:"saw", arp:"pluck", bass:"pick", drum:"house", pad:"pad"}, loop:["A"], sec:{
    A:{ch:["Dm","Bb","C","A"],
       lead:["D5 - - - A5 - - - F5 - - - E5 - D5 -", "F5 - - - D6 - - - Bb5 - - - A5 - F5 -", "G5 - - - E5 - - - C6 - - - G5 - E5 -", "A5 - - - C#6 - - - E6 - - - - - . ."],
       arp:"0 1 2 1 0 1 2 1 0 1 2 1 0 1 2 1", bass:"R R . R R . R . R R . R O . R .", drum:["k . h k s . h . k k h . s . s s"]}}}
};
/* 3.7: songs sold in Leo's Shop (store.js). They join the playlists and the song list once bought. */
const CHIP_SHOP = {
  reggae:{bpm:142, leadVol:.07, arpVol:.045, verb:.25, inst:{lead:"organ", arp:"pluck", bass:"sub", drum:"lofi"}, loop:["A","B"], sec:{
    A:{ch:["C","Am","F","G"],
       lead:["G5 - - - - - E5 - G5 - - - . . . .", "A5 - - - G5 - E5 - C5 - - - . . . .", "F5 - - - - - A5 - C6 - - - A5 - F5 -", "G5 - - - D5 - - - B4 - - - . . . ."],
       arp:". . . . 1 . . . . . . . 2 . . .", bass:"R - - . . . R - 3 - - . 5 - - .", drum:["h . . . h . h . ks . . . h . h ."]},
    B:{ch:["F","C","Dm","G"],
       lead:["C6 - - - A5 - - - F5 - - - A5 - - -", "G5 - - - E5 - - - . . C5 - E5 - G5 -", "F5 - - - D5 - - - A5 - - - F5 - D5 -", "D5 - - - - - B4 - G4 - - - . . . ."],
       arp:". . . . 1 . . . . . . . 2 . . .", bass:"R - - . . . R - 3 - - . 5 - - .", drum:["h . . . h . h . ks . . . h . h .", "h . . . h . h . ks . . . s . s s"]}}},

  disco:{bpm:118, pad:true, padVol:.016, leadVol:.055, arpVol:.04, verb:.18, inst:{lead:"saw", arp:"epiano", bass:"pick", drum:"house", pad:"pad"}, loop:["A","B"], sec:{
    A:{ch:["Dm7","G7","Cmaj7","Am7"],
       lead:["A5 - - A5 - - F5 - D5 - F5 - A5 - - -", "B5 - - B5 - - G5 - D5 - F5 - G5 - - -", "E5 - - G5 - - B5 - - - G5 - E5 - - -", "C5 - E5 - G5 - A5 - - - - - . . . ."],
       arp:". . 1 . . 2 . . . . 3 . . 2 . .", bass:"R . O . R . O . R . O . R . O .", drum:["kh . o . kch . o . kh . o . kch . o h"]},
    B:{ch:["Fmaj7","G","Em7","Am7"],
       lead:["C6 - - - A5 - C6 - E6 - - - C6 - A5 -", "B5 - - - G5 - B5 - D6 - - - B5 - G5 -", "G5 - - - E5 - G5 - B5 - - - G5 - E5 -", "A5 - - A5 - - G5 - E5 - - - . . . ."],
       arp:". . 1 . . 2 . . . . 3 . . 2 . .", bass:"R . O . R . O . R . O . 5 . O .", drum:["kh . o . kch . o . kh . o . kch . o h", "kh . o . kch . o . kc . c . kc . c c"]}}},

  hiphop:{bpm:88, swing16:.45, leadVol:.075, arpVol:.035, verb:.16, crackle:.35, inst:{lead:"epiano", arp:"pluck", bass:"sub", drum:"lofi"}, loop:["A","B"], sec:{
    A:{ch:["Am7","Am7","Fmaj7","E7"],
       lead:["E5 - . E5 G5 - . . A5 - G5 - E5 - . .", ". . . . C5 - D5 - E5 - . . D5 - C5 -", "A4 - . A4 C5 - . . E5 - - - C5 - . .", "B4 - - - D5 - . . G#4 - - - . . . ."],
       arp:"0 . . 2 . . 3 . . . 2 . . 1 . .", bass:"R - . . . . . R . . R - . . O .", drum:["k . h . s . h k . k h . s . h h"]},
    B:{ch:["Dm7","Am7","Fmaj7","E7"],
       lead:["F5 - . F5 A5 - . . C6 - A5 - F5 - . .", "E5 - - - G5 - . . E5 - C5 - A4 - . .", "C5 - . C5 E5 - . . A5 - - - E5 - . .", "D5 - . D5 B4 - . . E5 - - - . . . ."],
       arp:"0 . . 2 . . 3 . . . 2 . . 1 . .", bass:"R - . . . . . R . . R - . . O .", drum:["k . h . s . h k . k h . s . h h", "k . h . s . h k . k h . s s h s"]}}},

  afrobeat:{bpm:110, leadVol:.08, arpVol:.045, verb:.16, inst:{lead:"bell", arp:"pluck", bass:"upright", drum:"perc"}, loop:["A","B"], sec:{
    A:{ch:["F","C","Dm","Bb"],
       lead:["C5 . F5 . . A5 . . C6 . A5 . F5 . . .", "E5 . G5 . . C6 . . G5 . E5 . C5 . . .", "D5 . F5 . . A5 . . D6 . A5 . F5 . . .", "Bb5 . . F5 . . D5 . F5 - - - . . . ."],
       arp:"0 . 1 2 . 1 . 2 0 . 1 2 . 4 . 2", bass:"R . . R . . 5 . . . R . 5 . . .", drum:["kp . p t p . kr . p . kp . t p r t"]},
    B:{ch:["Bb","F","Gm","C"],
       lead:["D6 - . Bb5 . . F5 . Bb5 - . D6 . . . .", "C6 - . A5 . . F5 . A5 - . C6 . . . .", "Bb5 - . G5 . . D5 . G5 - . Bb5 . . A5 .", "G5 - - E5 - - C5 - E5 - - - . . . ."],
       arp:"0 . 1 2 . 1 . 2 0 . 1 2 . 4 . 2", bass:"R . . R . . 5 . . . R . 5 . . .", drum:["kp . p t p . kr . p . kp . t p r t"]}}},

  surf:{bpm:164, leadVol:.085, arpVol:.035, verb:.4, inst:{lead:"pluck", arp:"pluck", bass:"pick", drum:"lofi"}, loop:["A","A","B"], sec:{
    A:{ch:["Em","Em","Am","B7"],
       lead:["E5 E5 E5 E5 G5 G5 G5 G5 F#5 F#5 F#5 F#5 E5 E5 E5 E5", "B4 B4 B4 B4 E5 E5 E5 E5 G5 G5 G5 G5 B5 B5 B5 B5", "A5 A5 A5 A5 C6 C6 C6 C6 B5 B5 B5 B5 A5 A5 A5 A5", "F#5 F#5 F#5 F#5 D#5 D#5 D#5 D#5 B4 - - - . . . ."],
       arp:". . . . 1 . . . . . . . 2 . . .", bass:"R . R . 5 . R . R . R . 5 . O .", drum:["k . h . s . h k k . h . s . h ."]},
    B:{ch:["G","D","Am","B7"],
       lead:["B5 - - - D6 - - - B5 - - - G5 - - -", "A5 - - - F#5 - - - D5 - - - F#5 - A5 -", "C6 - - - A5 - - - E5 - - - A5 - C6 -", "B5 - - - A5 - F#5 - D#5 - - - . . . ."],
       arp:". . . . 1 . . . . . . . 2 . . .", bass:"R . R . 5 . R . R . R . 5 . O .", drum:["k . h . s . h k k . h . s . h .", "k . h . s . h k k . s . s s s s"]}}},

  musicbox:{bpm:76, leadVol:.11, arpVol:.06, verb:.4, inst:{lead:"bell", arp:"bell", bass:"sub"}, loop:["A","B"], sec:{
    A:{ch:["C","G","Am","F"],
       lead:["E6 - - - G5 - - - C6 - - - E6 - - -", "D6 - - - B5 - - - G5 - - - - - . .", "C6 - - - E6 - - - A5 - - - C6 - - -", "A5 - - - F5 - - - C6 - - - - - . ."],
       arp:"0 . 2 . 4 . 2 . 1 . 2 . 4 . 2 .", bass:"R - - - - - - . . . . . . . . .", drum:[". . . . . . . . . . . . . . . ."]},
    B:{ch:["F","C","Dm","G"],
       lead:["C6 - - - F6 - E6 - C6 - - - A5 - - -", "G5 - - - E6 - D6 - C6 - - - G5 - - -", "F5 - - - A5 - - - D6 - - - C6 - A5 -", "B5 - - - D6 - - - G5 - - - - - . ."],
       arp:"0 . 2 . 4 . 2 . 1 . 2 . 4 . 2 .", bass:"R - - - - - - . . . . . . . . .", drum:[". . . . . . . . . . . . . . . ."]}}}
};
Object.assign(CHIP_TRACKS, CHIP_MORE, CHIP_SHOP);
/* the world-language tracks and a few others get real instruments instead of the chip */
Object.assign(CHIP_TRACKS.cafe, {inst:{lead:"organ", arp:"pluck", bass:"upright", drum:"brush"}, verb:.2, leadVol:.06});
Object.assign(CHIP_TRACKS.samba, {inst:{lead:"bell", arp:"pluck", bass:"upright", drum:"perc"}, verb:.15, leadVol:.08, arpVol:.045});
Object.assign(CHIP_TRACKS.lantern, {inst:{lead:"flute", arp:"pluck", bass:"upright", drum:"perc"}, verb:.3, leadVol:.07, arpVol:.045});
Object.assign(CHIP_TRACKS.oasis, {inst:{lead:"pluck", arp:"pluck", bass:"upright", drum:"perc"}, verb:.25, leadVol:.09, arpVol:.04});
Object.assign(CHIP_TRACKS.island, {inst:{lead:"bell", arp:"pluck", bass:"upright", drum:"perc"}, verb:.18, leadVol:.08});
Object.assign(CHIP_TRACKS.story, {inst:{lead:"epiano", arp:"epiano", bass:"sub", drum:"lofi"}, verb:.3, leadVol:.07, crackle:.3});

/* playlists: one per place in the game (syncMood's moods and the languages' own moods) */
const CHIP_POOLS = {
  title:["lofi", "title", "bossa", "jazz"], quest:["quest", "lofi", "synthpop", "funk", "bossa", "jazz"],
  brawl:["brawl", "synthwave", "house"], island:["island", "bossa", "latin"], boss:["boss", "heroes"],
  rush:["rush", "house", "synthpop"], dungeon:["dungeon", "noir"], story:["story", "lofi"], arcade:["arcade", "funk", "synthpop"],
  cafe:["cafe", "jazz"], samba:["samba", "bossa"], lantern:["lantern", "lofi"], oasis:["oasis", "noir"]
};
/* shop songs sit at the end of these playlists; poolFor leaves out the ones not bought yet */
CHIP_POOLS.title.push("musicbox", "reggae"); CHIP_POOLS.quest.push("reggae", "hiphop", "disco", "afrobeat"); CHIP_POOLS.island.push("reggae", "afrobeat");
CHIP_POOLS.brawl.push("surf"); CHIP_POOLS.rush.push("surf"); CHIP_POOLS.arcade.push("disco", "hiphop"); CHIP_POOLS.story.push("musicbox");
const CHIP_JUKEBOX = ["lofi", "jazz", "bossa", "noir", "funk", "synthpop", "synthwave", "house", "heroes", "latin",
  "cafe", "samba", "lantern", "oasis", "island", "story", "title", "quest", "brawl", "boss", "rush", "dungeon", "arcade"];
Object.assign(I18N.en, {trkAuto:"Auto (a mix that fits each mode)", trk_lofi:"Rainy Window (lo-fi)", trk_jazz:"Corner Café (jazz)",
  trk_bossa:"Copacabana Breeze (bossa nova)", trk_noir:"Midnight Detective (noir jazz)", trk_funk:"Word Groove (funk)",
  trk_synthpop:"Neon Drive (synth-pop)", trk_synthwave:"Sunset Grid (synthwave)", trk_house:"Night Train (house)",
  trk_heroes:"Heroes Rise (epic)", trk_latin:"Plaza Fiesta (salsa)",
  trk_title:"Polyglot Overture (8-bit)", trk_quest:"Sentence Quest (8-bit)", trk_brawl:"Street Grammar Brawl (8-bit)", trk_boss:"Boss of the Verbs (8-bit)",
  trk_rush:"Beat the Clock (8-bit)", trk_dungeon:"Tricky Dungeon (8-bit)", trk_arcade:"Word Arcade (8-bit)"});
Object.assign(I18N.es, {trkAuto:"Automática (una mezcla para cada modo)", trk_lofi:"Ventana con lluvia (lo-fi)", trk_jazz:"Café de la esquina (jazz)",
  trk_bossa:"Brisa de Copacabana (bossa nova)", trk_noir:"Detective de medianoche (jazz noir)", trk_funk:"Ritmo de palabras (funk)",
  trk_synthpop:"Neón en la carretera (synth-pop)", trk_synthwave:"Rejilla al atardecer (synthwave)", trk_house:"Tren nocturno (house)",
  trk_heroes:"Surgen los héroes (épica)", trk_latin:"Fiesta en la plaza (salsa)",
  trk_title:"Obertura Políglota (8 bits)", trk_quest:"La búsqueda de frases (8 bits)", trk_brawl:"Pelea callejera de gramática (8 bits)", trk_boss:"El jefe de los verbos (8 bits)",
  trk_rush:"Contra el reloj (8 bits)", trk_dungeon:"La mazmorra tramposa (8 bits)", trk_arcade:"Arcade de palabras (8 bits)"});

const Chip = (() => {
  const NOTE = {C:0, D:2, E:4, F:5, G:7, A:9, B:11};
  const acc = s => s === "#" ? 1 : s === "b" ? -1 : 0;
  function midi(tok){
    const m = /^([A-G])([#b]?)(\d)$/.exec(tok);
    if(!m) throw new Error("bad note " + tok);
    return 12 * (+m[3] + 1) + NOTE[m[1]] + acc(m[2]);
  }
  const QUAL = {"":[0,4,7], m:[0,3,7], "7":[0,4,7,10], m7:[0,3,7,10], maj7:[0,4,7,11], dim:[0,3,6], sus4:[0,5,7], aug:[0,4,8],
    "6":[0,4,7,9], m6:[0,3,7,9], m7b5:[0,3,6,10]};
  function chord(name){
    const m = /^([A-G])([#b]?)(.*)$/.exec(name);
    if(!m || !QUAL[m[3]]) throw new Error("bad chord " + name);
    return {root:(NOTE[m[1]] + acc(m[2]) + 12) % 12, iv:QUAL[m[3]]};
  }
  const bars = s => s.trim().split(/\s+/);
  const pick = (v, i) => Array.isArray(v) ? v[i % v.length] : v;

  /* Turn a track into one list of events per step for a whole pass of the loop */
  function compile(id){
    const tr = CHIP_TRACKS[id], steps = [];
    let lead = [], arp = [], bass = [], drum = [];
    const pads = [];
    for(const sn of tr.loop){
      const sec = tr.sec[sn];
      sec.ch.forEach((chs, b) => {
        const cs = chs.split(" ").map(chord);
        const lt = bars(sec.lead[b]), at = bars(pick(sec.arp, b)), bt = bars(pick(sec.bass, b)), dt = bars(pick(sec.drum, b));
        for(const arr of [lt, at, bt, dt]) if(arr.length !== 16) throw new Error(`${id}/${sn} bar ${b + 1}: ${arr.length} steps`);
        cs.forEach((c, k) => {
          const ab = c.root >= 7 ? 48 : 60;
          pads.push({at:lead.length + k * (16 / cs.length), len:16 / cs.length, ms:c.iv.map(i => ab + 12 + c.root + i)});
        });
        for(let s = 0; s < 16; s++){
          const c = cs[cs.length > 1 && s >= 8 ? 1 : 0];
          lead.push(lt[s]);
          // arpeggio register around C4, bass around C3
          const tones = c.iv.map(i => i + c.root), ab = c.root >= 7 ? 48 : 60, bb = c.root >= 5 ? 36 : 48;
          const a = at[s];
          arp.push(/^\d$/.test(a) ? String(ab + (+a < tones.length && +a < 4 ? tones[+a] : tones[0] + 12)) : a);
          const k = bt[s], off = {R:0, O:12, "5":7, "3":c.iv[1], "7":c.iv[3] !== undefined ? c.iv[3] : 10}[k];
          bass.push(off !== undefined ? String(bb + c.root + off) : k);
          drum.push(dt[s]);
        }
      });
    }
    const L = lead.length;
    for(let i = 0; i < L; i++) steps.push([]);
    // melodic channels: count how long each note is held
    const melodic = (toks, chn, isNum) => {
      for(let i = 0; i < L; i++){
        const tk = toks[i]; if(tk === "." || tk === "-") continue;
        let len = 1; while(i + len < L && toks[i + len] === "-") len++;
        steps[i].push({ch:chn, m:isNum ? +tk : midi(tk), len});
      }
    };
    melodic(lead, "lead", false); melodic(arp, "arp", true); melodic(bass, "bass", true);
    drum.forEach((d, i) => { if(d !== ".") for(const c of d) steps[i].push({ch:"drum", d:c}); });
    if(tr.pad) for(const p of pads) steps[p.at].push({ch:"pad", ms:p.ms, len:p.len});
    return {id, tr, steps, L, sd:60 / tr.bpm / 4};
  }

  let ctx = null, master = null, duckG = null, bus = null, verbG = null, crackG = null, waves = {}, noiseBuf = null, built = {};
  let on = true, vol = 0.3, timer = null, cur = null, pos = 0, next = 0, wanted = "title", fixed = "auto", moodPend = false, loops = 0;
  let picker = null, pv = null;   // 3.7: jukebox.js narrows every playlist to the player's songs; pv = song being previewed
  const rot = {};
  try{
    on = localStorage.getItem("pgm-music") !== "off";       // 3.0: music is on by default again, at a soft volume
    const v = parseFloat(localStorage.getItem("pgm-music-vol")); if(!isNaN(v)) vol = v;
    fixed = localStorage.getItem("pgm-track") || "auto";
  }catch(e){}
  if(fixed !== "auto" && !CHIP_TRACKS[fixed]) fixed = "auto";
  const mf = m => 440 * Math.pow(2, (m - 69) / 12);

  function ensure(){
    if(ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return false;
    try{ ctx = new AC(); }catch(e){ return false; }
    master = ctx.createGain(); master.gain.value = vol * 0.32;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 11000;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.2;
    duckG = ctx.createGain();
    master.connect(lp).connect(comp).connect(duckG).connect(ctx.destination);
    // every instrument plays into the bus; the bus feeds the master and a reverb send
    bus = ctx.createGain(); bus.connect(master);
    verbG = ctx.createGain(); verbG.gain.value = 0;
    try{
      const conv = ctx.createConvolver(), len = Math.floor(ctx.sampleRate * 2.2), ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for(let c = 0; c < 2; c++){ const d = ir.getChannelData(c); for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      conv.buffer = ir; bus.connect(verbG).connect(conv).connect(master);
    }catch(e){}
    // pulse waves with NES duty cycles
    const N = 48;
    for(const d of [.125, .25, .5]){
      const re = new Float32Array(N + 1), im = new Float32Array(N + 1);
      for(let n = 1; n <= N; n++) re[n] = 2 / (n * Math.PI) * Math.sin(n * Math.PI * d);
      waves[d] = ctx.createPeriodicWave(re, im);
    }
    // the NES triangle is 32 steps of a 4-bit counter: slightly buzzy, unmistakable
    { const M = 1024, seq = [], re = new Float32Array(N + 1), im = new Float32Array(N + 1);
      for(let i = 15; i >= 0; i--) seq.push(i); for(let i = 0; i < 16; i++) seq.push(i);
      const x = new Float32Array(M); for(let k = 0; k < M; k++) x[k] = seq[Math.floor(k * 32 / M)] / 7.5 - 1;
      for(let n = 1; n <= N; n++){ let a = 0, b = 0; for(let k = 0; k < M; k++){ a += x[k] * Math.cos(2 * Math.PI * n * k / M); b += x[k] * Math.sin(2 * Math.PI * n * k / M); } re[n] = 2 * a / M; im[n] = 2 * b / M; }
      waves.tri = ctx.createPeriodicWave(re, im); }
    // 15-bit LFSR noise, like the real chip
    { const len = ctx.sampleRate; noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate); const d = noiseBuf.getChannelData(0); let r = 1;
      for(let i = 0; i < len; i++){ const fb = (r ^ (r >> 1)) & 1; r = (r >> 1) | (fb << 14); d[i] = (r & 1) ? -0.8 : 0.8; } }
    // vinyl crackle for the lo-fi tracks: quiet hiss with random pops, looped
    try{
      const len = ctx.sampleRate * 3, cb = ctx.createBuffer(1, len, ctx.sampleRate), d = cb.getChannelData(0);
      for(let i = 0; i < len; i++){ d[i] = (Math.random() * 2 - 1) * 0.02; if(Math.random() < 0.00035) d[i] += (Math.random() < .5 ? -1 : 1) * (0.3 + Math.random() * 0.5); }
      const s = ctx.createBufferSource(); s.buffer = cb; s.loop = true;
      const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2600; f.Q.value = .5;
      crackG = ctx.createGain(); crackG.gain.value = 0;
      s.connect(f).connect(crackG).connect(master); s.start();
    }catch(e){}
    return true;
  }
  function build(id){ return built[id] || (built[id] = compile(id)); }

  function osc(wave, f, t){ const o = ctx.createOscillator(); o.setPeriodicWave(wave); o.frequency.setValueAtTime(f, t); return o; }
  function plain(type, f, t){ const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); return o; }
  function pulse(m, t, dur, duty, v, vib){
    const o = osc(waves[duty], mf(m), t), g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + 0.006);
    g.gain.linearRampToValueAtTime(v * 0.62, t + Math.min(0.18, dur * 0.6));     // NES-style decay to a held level
    g.gain.setValueAtTime(v * 0.62, t + Math.max(0.02, dur - 0.03));
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    if(vib && dur > 0.32) vibrato(o, t, dur, 18, 0.3);
    o.connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.02);
  }
  function vibrato(o, t, dur, depth, delay){
    const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 5.6;
    lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(depth, t + delay);
    l.connect(lg).connect(o.detune); l.start(t); l.stop(t + dur + 0.05);
  }
  /* an envelope gain: attack, decay to a sustain level, release at the end of the note */
  function env(t, dur, v, a, d, s, r){
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + a);
    g.gain.setTargetAtTime(v * s, t + a, d);
    g.gain.setValueAtTime(v * s, t + Math.max(a + 0.01, dur));
    g.gain.setTargetAtTime(0.0001, t + Math.max(a + 0.01, dur), r);
    g.connect(bus);
    return g;
  }
  /* the instruments beyond the chip */
  function voice(kind, m, t, dur, v, tr){
    const f = mf(m), end = t + dur + 0.6;
    if(kind === "epiano"){                       // FM electric piano: a sine bell that mellows as it rings
      const g = env(t, dur, v, 0.005, 0.5, 0.35, 0.25);
      const c = plain("sine", f, t), mo = plain("sine", f, t), mg = ctx.createGain();
      mg.gain.setValueAtTime(f * 1.4, t); mg.gain.setTargetAtTime(f * 0.15, t, 0.25);
      mo.connect(mg).connect(c.frequency); c.connect(g);
      const h = plain("sine", f * 2, t), hg = ctx.createGain(); hg.gain.setValueAtTime(v * 0.25, t); hg.gain.setTargetAtTime(0.0001, t, 0.15);
      h.connect(hg).connect(bus);
      for(const o of [c, mo, h]){ o.start(t); o.stop(end); }
    }
    else if(kind === "bell"){                    // vibes / marimba: two sine partials, quick fall
      const g = env(t, Math.min(dur, 0.12), v, 0.004, 0.35, 0.5, 0.45);
      const a = plain("sine", f, t), b = plain("sine", f * 4, t), bg = ctx.createGain();
      bg.gain.setValueAtTime(0.25, t); bg.gain.setTargetAtTime(0.0001, t, 0.06);
      a.connect(g); b.connect(bg).connect(g);
      const trem = ctx.createOscillator(), tg = ctx.createGain(); trem.frequency.value = 5; tg.gain.value = v * 0.15;
      trem.connect(tg).connect(g.gain);
      for(const o of [a, b, trem]){ o.start(t); o.stop(end + 0.4); }
    }
    else if(kind === "saw" || kind === "pad"){   // synth lead or a soft pad: two detuned saws through a filter
      const isPad = kind === "pad";
      const g = isPad ? env(t, dur, v, 0.35, 0.6, 0.8, 0.5) : env(t, dur, v, 0.012, 0.25, 0.7, 0.12);
      const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.Q.value = isPad ? 0.4 : 2;
      if(isPad) fl.frequency.value = 1300;
      else { fl.frequency.setValueAtTime(4200, t); fl.frequency.setTargetAtTime(1600, t, 0.18); }
      fl.connect(g);
      for(const dt of [-8, 8]){ const o = plain("sawtooth", f, t); o.detune.value = dt; o.connect(fl); if(!isPad && dur > 0.3) vibrato(o, t, dur, 12, 0.25); o.start(t); o.stop(t + dur + 1.2); }
    }
    else if(kind === "pluck"){                   // guitar / guzheng / oud: a saw whose brightness dies away fast
      const g = env(t, Math.min(dur, 0.05), v, 0.003, 0.4, 0.4, 0.5);
      const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.Q.value = 1.2;
      fl.frequency.setValueAtTime(Math.min(9000, f * 9), t); fl.frequency.setTargetAtTime(f * 1.6, t, 0.09);
      const o = plain("sawtooth", f, t); o.connect(fl).connect(g); o.start(t); o.stop(t + 1.6);
    }
    else if(kind === "flute"){                   // breathy flute: sine with a touch of triangle and late vibrato
      const g = env(t, dur, v, 0.06, 0.3, 0.85, 0.1);
      const a = plain("sine", f, t), b = plain("triangle", f * 2, t), bg = ctx.createGain(); bg.gain.value = 0.12;
      a.connect(g); b.connect(bg).connect(g);
      if(dur > 0.3){ vibrato(a, t, dur, 14, 0.25); vibrato(b, t, dur, 14, 0.25); }
      const nz = ctx.createBufferSource(), nf = ctx.createBiquadFilter(), ng = ctx.createGain();
      nz.buffer = noiseBuf; nf.type = "bandpass"; nf.frequency.value = f * 2; nf.Q.value = 2; ng.gain.setValueAtTime(v * 0.25, t); ng.gain.setTargetAtTime(0.0001, t, 0.08);
      nz.connect(nf).connect(ng).connect(bus); nz.start(t, Math.random() * 0.5); nz.stop(t + 0.3);
      for(const o of [a, b]){ o.start(t); o.stop(t + dur + 0.6); }
    }
    else if(kind === "organ"){                   // accordion / house organ: square + saw, a little tremolo
      const g = env(t, dur, v, 0.02, 0.2, 0.75, 0.06);
      const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = 2600; fl.connect(g);
      const a = plain("square", f, t), b = plain("sawtooth", f * 2, t), bg = ctx.createGain(); bg.gain.value = 0.35; b.detune.value = 9;
      a.connect(fl); b.connect(bg).connect(fl);
      const trem = ctx.createOscillator(), tg = ctx.createGain(); trem.frequency.value = 6; tg.gain.value = v * 0.12; trem.connect(tg).connect(g.gain);
      for(const o of [a, b, trem]){ o.start(t); o.stop(t + dur + 0.4); }
    }
    else pulse(m, t, dur, tr.lead || .25, v, true);
  }
  function bassVoice(kind, m, t, dur){
    const f = mf(m);
    if(kind === "sub"){ const g = env(t, dur, .3, 0.006, 0.3, 0.8, 0.05), o = plain("sine", f, t), h = plain("triangle", f * 2, t), hg = ctx.createGain(); hg.gain.value = .15; o.connect(g); h.connect(hg).connect(g); o.start(t); h.start(t); o.stop(t + dur + 0.3); h.stop(t + dur + 0.3); }
    else if(kind === "pick"){ const g = env(t, dur, .28, 0.004, 0.25, 0.55, 0.05), fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.setValueAtTime(1800, t); fl.frequency.setTargetAtTime(420, t, 0.08); const o = plain("sawtooth", f, t); o.connect(fl).connect(g); o.start(t); o.stop(t + dur + 0.3); }
    else if(kind === "upright"){ const g = env(t, Math.min(dur, 0.08), .34, 0.004, 0.35, 0.45, 0.25), o = plain("sine", f, t), h = plain("triangle", f, t), hg = ctx.createGain(); hg.gain.value = .5; o.connect(g); h.connect(hg).connect(g); o.start(t); h.start(t); o.stop(t + 1.2); h.stop(t + 1.2); }
    else tri(m, t, dur, .26);
  }
  function tri(m, t, dur, v){
    const o = osc(waves.tri, mf(m), t), g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.004);
    g.gain.setValueAtTime(v, t + Math.max(0.01, dur - 0.012)); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(t, dur, v, rate, hp){
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = noiseBuf; s.playbackRate.value = rate;
    let n = s; if(hp){ const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = hp; s.connect(f); n = f; }
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    n.connect(g).connect(bus); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  }
  /* filtered noise hit (type: lowpass / highpass / bandpass), soft white noise rather than the chip's LFSR */
  let soft = null;
  function hiss(t, dur, v, type, freq, q, a){
    if(!soft){ const len = ctx.sampleRate; soft = ctx.createBuffer(1, len, ctx.sampleRate); const d = soft.getChannelData(0); for(let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; }
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = soft;
    f.type = type; f.frequency.value = freq; if(q) f.Q.value = q;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (a || 0.002)); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f).connect(g).connect(bus); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }
  function thump(t, f0, f1, dur, v){
    const o = plain("sine", f0, t), g = ctx.createGain();
    o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.6);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.02);
  }
  function drum(d, t, k){
    if(d === "k"){
      const o = osc(waves.tri, 160, t), g = ctx.createGain();
      o.frequency.exponentialRampToValueAtTime(42, t + 0.11);
      g.gain.setValueAtTime(0.5 * k, t); g.gain.linearRampToValueAtTime(0.0001, t + 0.13);
      o.connect(g).connect(bus); o.start(t); o.stop(t + 0.15);
      noise(t, 0.02, 0.12 * k, 0.25, 0);
    }
    else if(d === "s"){ noise(t, 0.14, 0.24 * k, 0.45, 0); const o = osc(waves.tri, 220, t), g = ctx.createGain(); o.frequency.exponentialRampToValueAtTime(120, t + 0.06); g.gain.setValueAtTime(0.18 * k, t); g.gain.linearRampToValueAtTime(0.0001, t + 0.07); o.connect(g).connect(bus); o.start(t); o.stop(t + 0.09); }
    else if(d === "h") noise(t, 0.035, 0.09 * k, 1, 5000);
    else if(d === "o") noise(t, 0.16, 0.08 * k, 1, 4000);
    else if(d === "x") noise(t, 0.9, 0.16 * k, 0.8, 1500);
    else if(d === "r") pulse(96, t, 0.03, .5, 0.05 * k, false);
  }
  /* drum kits: lo-fi, house, jazz brushes and hand percussion */
  function kit(name, d, t, k){
    if(name === "lofi"){
      if(d === "k") thump(t, 120, 46, 0.28, 0.6 * k);
      else if(d === "s"){ hiss(t, 0.2, 0.16 * k, "bandpass", 1700, 0.8); thump(t, 200, 150, 0.08, 0.08 * k); }
      else if(d === "h") hiss(t, 0.04, 0.045 * k, "highpass", 7000);
      else if(d === "o") hiss(t, 0.22, 0.04 * k, "highpass", 6000);
      else if(d === "r") thump(t, 1700, 1500, 0.025, 0.06 * k);
      else if(d === "x") hiss(t, 1.0, 0.08 * k, "highpass", 3000);
    }
    else if(name === "house"){
      if(d === "k"){ thump(t, 150, 42, 0.32, 0.75 * k); hiss(t, 0.012, 0.08 * k, "highpass", 3000); }
      else if(d === "c" || d === "s"){ for(const dt of [0, 0.011, 0.022]) hiss(t + dt, 0.03, 0.12 * k, "bandpass", 1200, 1.2); hiss(t + 0.03, 0.18, 0.09 * k, "bandpass", 1300, 1); }
      else if(d === "h") hiss(t, 0.035, 0.05 * k, "highpass", 9000);
      else if(d === "o") hiss(t, 0.24, 0.045 * k, "highpass", 7500);
      else if(d === "x") hiss(t, 1.1, 0.09 * k, "highpass", 2500);
    }
    else if(name === "brush"){
      if(d === "k") thump(t, 90, 50, 0.22, 0.35 * k);
      else if(d === "s") hiss(t, 0.28, 0.07 * k, "bandpass", 3200, 0.6, 0.03);
      else if(d === "h"){ hiss(t, 0.45, 0.035 * k, "highpass", 5500); thump(t, 3400, 3300, 0.06, 0.01 * k); }
      else if(d === "r") thump(t, 1500, 1400, 0.03, 0.05 * k);
    }
    else if(name === "perc"){
      if(d === "k") thump(t, 100, 52, 0.22, 0.4 * k);
      else if(d === "t") thump(t, 230, 190, 0.2, 0.22 * k);
      else if(d === "r") thump(t, 2400, 2350, 0.05, 0.07 * k);
      else if(d === "p" || d === "h") hiss(t, 0.06, 0.04 * k, "highpass", 8000, 0, 0.015);
      else if(d === "s") hiss(t, 0.12, 0.09 * k, "bandpass", 2000, 1);
    }
    else drum(d, t, k);
  }

  function playStep(i, t){
    const tr = cur.tr, sd = cur.sd, I = tr.inst || {};
    for(const e of cur.steps[i]){
      if(e.ch === "lead"){ if(I.lead) voice(I.lead, e.m, t, e.len * sd * 0.94, tr.leadVol || .085, tr); else pulse(e.m, t, e.len * sd * 0.94, tr.lead || .25, tr.leadVol || .085, true); }
      else if(e.ch === "arp"){ if(I.arp) voice(I.arp, e.m, t, Math.min(e.len * sd, 0.4) * 0.9, tr.arpVol || .04, tr); else pulse(e.m, t, Math.min(e.len * sd, 0.4) * 0.9, tr.harmDuty || .125, tr.arpVol || .04, false); }
      else if(e.ch === "bass") bassVoice(I.bass, e.m, t, e.len * sd * 0.92);
      else if(e.ch === "pad") for(const m of e.ms) voice(I.pad || "pad", m, t, e.len * sd, tr.padVol || .02, tr);
      else if(I.drum) kit(I.drum, e.d, t, tr.drumVol || 1);
      else drum(e.d, t, tr.drumVol || 1);
    }
  }
  function beat(t, big){
    const ms = Math.max(0, (t - ctx.currentTime) * 1000);
    setTimeout(() => { if(!document.hidden) document.dispatchEvent(new CustomEvent("pgm-beat", {detail:{big}})); }, ms);
  }
  /* playlists: what the place in the game asks for, and which of its tracks plays now */
  function poolFor(m){
    let p = (CHIP_POOLS[m] || [m]).filter(id => CHIP_TRACKS[id]);
    try{ if(m === "quest" && typeof setup !== "undefined" && setup.target === "es") p = p.concat("latin"); }catch(e){}
    if(picker && CHIP_POOLS[m]) try{ p = picker(m, p); }catch(e){}
    return p.length ? p : [m];
  }
  function trackFor(m){
    const p = poolFor(m);
    if(cur && cur.id && p.includes(cur.id)) return cur.id;
    return p[(rot[m] || 0) % p.length];
  }
  function schedule(){
    if(!cur) return;
    while(next < ctx.currentTime + 0.12){
      if(pos >= cur.L){
        if(pv){ pos = 0; continue; }
        if(cur.tr.once){ play(fixed !== "auto" ? fixed : trackFor(cur.tr.next), true); continue; }
        pos = 0; loops++;
        // in Auto, move on to the next track of the playlist after a few loops
        const p = poolFor(wanted);
        if(fixed === "auto" && p.length > 1 && p.includes(cur.id) && loops >= (cur.tr.reps || 2)){
          rot[wanted] = (p.indexOf(cur.id) + 1) % p.length;
          play(p[rot[wanted]]); continue;
        }
      }
      const tr = cur.tr;
      let tt = next;
      if(tr.swing8 && pos % 4 === 2) tt += tr.swing8 * 0.667 * cur.sd;
      else if(tr.swing16 && pos % 2 === 1) tt += tr.swing16 * 0.33 * cur.sd;
      playStep(pos, tt);
      if(pos % 4 === 0) beat(next, pos % 16 === 0);
      next += cur.sd; pos++;
    }
  }
  function announce(id){
    if(window.__PGM_TEST) return;
    document.dispatchEvent(new CustomEvent("pgm-track", {detail:{id, name:t("trk_" + id)}}));
  }
  function setFx(tr){
    if(!ctx) return;
    const now = ctx.currentTime;
    if(verbG) verbG.gain.setTargetAtTime(tr.verb || 0, now, 0.3);
    if(crackG) crackG.gain.setTargetAtTime((tr.crackle || 0) * 0.5, now, 0.3);
  }
  function play(id, quiet){
    if(!CHIP_TRACKS[id]) return;
    if(!ctx){ cur = {id}; return; }
    cur = build(id); pos = 0; loops = 0;
    next = Math.max(next, ctx.currentTime + 0.06);
    if(timer) setFx(cur.tr);
    if(!quiet && timer) announce(id);
  }
  function start(){
    if(!on || !ensure()) return;
    if(ctx.state === "suspended") ctx.resume();
    if(timer) return;
    const first = !cur || !cur.steps;
    cur = build(fixed !== "auto" ? fixed : (cur && cur.id && CHIP_TRACKS[cur.id] && poolFor(wanted).includes(cur.id) ? cur.id : trackFor(wanted)));
    if(first){ pos = 0; loops = 0; }
    next = ctx.currentTime + 0.08;
    setFx(cur.tr);
    timer = setInterval(schedule, 25);
    claim();
    announce(cur.id);
  }
  /* 3.7: hear a song from the song list or the shop without changing any setting (works with the music off) */
  function preview(id){
    if(!CHIP_TRACKS[id] || !ensure()) return false;
    if(ctx.state === "suspended") ctx.resume();
    pv = id; cur = build(id); pos = 0; loops = 0;
    next = Math.max(next, ctx.currentTime + 0.06);
    setFx(cur.tr);
    if(!timer){ timer = setInterval(schedule, 25); claim(); }
    return true;
  }
  function previewEnd(){
    if(!pv) return;
    pv = null;
    const id = fixed !== "auto" ? fixed : trackFor(wanted);
    if(!on){ stop(); cur = {id}; return; }
    if(cur.id !== id) play(id, true);
  }
  function refresh(){
    if(pv || fixed !== "auto") return;
    const id = trackFor(wanted); if(!cur || cur.id !== id) play(id);
  }
  function stop(){ if(timer){ clearInterval(timer); timer = null; } if(crackG && ctx) crackG.gain.setTargetAtTime(0, ctx.currentTime, 0.05); }
  /* Only one copy of the game may play music. On Android an old WebView can stay alive after the app
     is reopened (2.33.1: Emmanuel heard the soundtrack twice, like an echo), and a browser can have two
     tabs open. Whichever copy starts its music tells the others, and they go quiet until tapped again. */
  const ME = Math.random().toString(36).slice(2) + Date.now().toString(36);
  let bc = null;
  function quiet(){ stop(); try{ if(ctx && ctx.state === "running") ctx.suspend(); }catch(e){} }
  function claim(){
    try{ localStorage.setItem("pgm-music-owner", ME + ":" + Date.now()); }catch(e){}
    try{ if(bc) bc.postMessage({own:ME}); }catch(e){}
  }
  try{ bc = new BroadcastChannel("pgm-music"); bc.onmessage = e => { if(e.data && e.data.own && e.data.own !== ME) quiet(); }; }catch(e){}
  window.addEventListener("storage", e => { if(e.key === "pgm-music-owner" && e.newValue && e.newValue.split(":")[0] !== ME) quiet(); });
  window.addEventListener("pagehide", quiet);
  document.addEventListener("visibilitychange", () => { if(!ctx) return; if(document.hidden) ctx.suspend(); else if((on || pv) && timer){ ctx.resume(); next = Math.max(next, ctx.currentTime + 0.05); claim(); } });

  return {
    start, stop, compile, isOn: () => on, getVol: () => vol, current: () => cur && cur.id, fixed: () => fixed, poolFor,
    preview, previewEnd, refresh, previewing: () => pv, setPicker(f){ picker = f; },
    toggle(){ on = !on; pv = null; try{ localStorage.setItem("pgm-music", on ? "on" : "off"); }catch(e){} if(on) start(); else stop(); return on; },
    setVol(v){ vol = v; try{ localStorage.setItem("pgm-music-vol", String(v)); }catch(e){} if(master) master.gain.setTargetAtTime(v * 0.32, ctx.currentTime, 0.05); },
    /* syncMood's wrappers can set two moods in one go (the generic one, then the language's own tune),
       so settle on the last one and only switch when the playlist changes */
    setMood(m){
      if(!CHIP_POOLS[m] && !CHIP_TRACKS[m]) return;
      wanted = m;
      if(pv || fixed !== "auto" || moodPend) return;
      moodPend = true;
      Promise.resolve().then(() => { moodPend = false; if(!pv && fixed === "auto"){ const id = trackFor(wanted); if(!cur || cur.id !== id) play(id); } });
    },
    setFixed(id){
      fixed = CHIP_TRACKS[id] ? id : "auto"; pv = null;
      try{ localStorage.setItem("pgm-track", fixed); }catch(e){}
      play(fixed !== "auto" ? fixed : trackFor(wanted));
    },
    duck(d){ if(ctx && duckG) duckG.gain.setTargetAtTime(d ? 0.25 : 1, ctx.currentTime, 0.15); }
  };
})();

/* Swap the old loops out: everything already talks to Music, so it now drives the chip */
Object.assign(Music, {start:Chip.start, isOn:Chip.isOn, getVol:Chip.getVol, toggle:Chip.toggle, setVol:Chip.setVol, setMood:Chip.setMood, duck:Chip.duck});

/* Which tune fits where */
syncMood = function(){
  let m = "title";
  const vis = id => { const el = $(id); return el && !el.hidden; };
  if(vis("over") && S) m = S.status === "gameover" ? "gameover" : "victory";
  else if(vis("storyPage") || vis("storiesPage")) m = "story";
  else if(vis("practiceRoom")) m = "quest";
  else if(S && vis("game")){
    if(S.current && S.current.plan && S.current.plan.boss) m = "boss";
    else if(S.clock === "attack") m = "rush";
    else if(S.mode === 3) m = "brawl";
    else if(S.mode === 6) m = "island";
    else if(S.mode === 4 || S.mode === 5) m = "arcade";
    else if(S.mode === 7 || S.mode === 8) m = "dungeon";
    else m = "quest";
  }
  Music.setMood(m);
};
showOnly = wrap("showOnly", "chiptune", showOnly, orig => function(id){ const r = orig.apply(this, arguments); try{ syncMood(); }catch(e){} return r; });

/* Settings: pick a tune, or let the game choose */
(() => {
  const row = document.createElement("label");
  row.className = "srow";
  row.innerHTML = `<span>🎼 <span data-i18n="track">${esc(t("track"))}</span></span><select id="trackSel" class="tracksel"></select>`;
  const sfx = $("sfxChk").closest(".srow");
  $("settingsPanel").insertBefore(row, sfx);
  const fill = () => {
    $("trackSel").innerHTML = `<option value="auto">${esc(t("trkAuto"))}</option>` + CHIP_JUKEBOX.map(id => `<option value="${id}">♪ ${esc(t("trk_" + id))}</option>`).join("");
    $("trackSel").value = Chip.fixed();
  };
  fill();
  window.addEventListener("pgm-songs", fill);   // jukebox.js / store.js: the list or the choice changed
  $("trackSel").addEventListener("change", () => { Chip.setFixed($("trackSel").value); if(Music.isOn()) Music.start(); });
  applyI18n = wrap("applyI18n", "chiptune", applyI18n, orig => function(){ const r = orig.apply(this, arguments); fill(); return r; });
})();
if(window.__PGM_TEST) window.__chip = {Chip, CHIP_TRACKS, CHIP_SHOP, CHIP_POOLS, CHIP_JUKEBOX};
