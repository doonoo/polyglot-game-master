# Google Play Store publishing checklist

Everything here is ready to paste into Google Play Console. The F-Droid store files in `fastlane/metadata/android/` are left untouched; this file gives plain-text versions of the descriptions (Google Play does not render `<ul>`/`<li>` tags) and answers for Play Console forms.

## 1. Build file (`.aab`)

Every push to `main`, `v*` tag, or manual run of **Actions → Android APK & AAB** builds a signed `PolyglotGameMaster.aab` (when the `PGM_KEYSTORE_*` secrets are set) and uploads it as the **`PolyglotGameMaster-aab`** workflow artifact.

- For a clean version name like `3.9.0` without creating a new tag, run **Android APK & AAB** manually (`Run workflow`).
- For a new version release, push a `v*` tag (for example `v3.9.1`).
- Or download the latest artifact from the command line:
  `gh run download -R doonoo/polyglot-game-master -n PolyglotGameMaster-aab`

## Automatic updates (closed test)

Every `v*` tag also sends its signed bundle to the closed test (track `alpha`), with the release notes from `fastlane/metadata/android/{en-US,es-ES}/changelogs/`. This is the `play` job in `.github/workflows/android.yml`. To send a build without a new version, run **Actions → Android APK & AAB → Run workflow** and tick the Google Play box. Without the key below, the job only leaves a warning. Google may review an update before testers get it.

One-time setup, on a computer:

1. In [Google Cloud](https://console.cloud.google.com/projectcreate), create a project (any name). With it selected, open the [Google Play Android Developer API](https://console.cloud.google.com/apis/library/androidpublisher.googleapis.com) and choose **Enable**.
2. Open [Service accounts](https://console.cloud.google.com/iam-admin/serviceaccounts) and choose **Create service account**. Name it `play-upload`, give it no roles, and copy its email address.
3. Open that account, then **Keys → Add key → Create new key → JSON**. A `.json` file downloads. It is a password: never commit, send or share it.
4. In [Play Console](https://play.google.com/console), open **Users and permissions → Invite new users** and paste the email address. Under **App permissions**, add PolyMaster and tick only **Release apps to testing tracks** (plus **View app information**, if it isn't ticked already). Send the invite.
5. On GitHub, open the [new secret page](https://github.com/doonoo/polyglot-game-master/settings/secrets/actions/new). Name: `PLAY_SERVICE_ACCOUNT_JSON`. Secret: the whole text of the `.json` file, from `{` to `}`. Save it, then delete the file.

If the upload fails:

- **"Only releases with status draft may be created on draft app"**: Google hasn't published the first closed-test release yet. Wait for that, then use **Re-run failed jobs**.
- **"The caller does not have permission"**: check step 4. New permissions can take a while to work.
- **"Version code … has already been used"**: that build is already on Google Play.

## 2. Privacy policy URL

Published via GitHub Pages from `docs/privacy.html`:

`https://doonoo.github.io/polyglot-game-master/privacy.html`

## 3. Store graphics

- **App icon (512×512):** `fastlane/metadata/android/en-US/images/icon.png`
- **Feature graphic (1024×500):**
  - English: `fastlane/metadata/android/en-US/images/featureGraphic.png`
  - Spanish: `fastlane/metadata/android/es-ES/images/featureGraphic.png`
  - Regenerate after mascot changes: `node tools/feature-graphic.js`
- **Phone screenshots:** `fastlane/metadata/android/en-US/images/phoneScreenshots/1.png`–`8.png` (and `es-ES`)

## 4. Play Console declarations

- **App access:** All functionality is available without special access (no login required).
- **Ads:** No, the app does not contain ads.
- **In-app purchases:** None (Leo's Shop uses play coins earned in-game only, no real money).
- **Data safety:**
  - Does your app collect or share any of the required user data types? **No.**
  - Note: progress is stored locally on the device only; optional dictation hands off directly to the device's built-in speech recognizer.
- **Permissions declared in the bundle:**
  - `INTERNET`: Capacitor WebView default / optional OS speech recognition.
  - `RECORD_AUDIO` (from `@capacitor-community/speech-recognition`): optional dictation button (`🎤`) only.
  - `POST_NOTIFICATIONS` / reminder alarms (from `@capacitor/local-notifications`): optional local study reminders only.
- **Category:** Education (or Educational game).
- **Target audience:** Review carefully before selecting under-13; selecting children under 13 activates Google Play's Families Policy review (including stricter review of microphone permissions).

## 5. Store listing text (English — `en-US`)

**App name** (10/30 chars):
```text
PolyMaster
```

**Short description** (72/80 chars):
```text
Learn Spanish, English, French, Portuguese, Chinese or Arabic with games
```

**Full description** (plain text for Google Play):
```text
PolyMaster teaches languages through short games. Everything is built in: no account, no ads, no tracking, and no internet needed.

SIX LANGUAGES
• Spanish for English speakers, and English for Spanish, French, Portuguese, Chinese, and Arabic speakers (levels A1 to B2).
• French, Portuguese (Brazil), Mandarin Chinese, and Arabic taught through English (levels A1 to B2). Mandarin shows pinyin and Arabic shows transliteration, and you can type either in plain letters.

LEARN STEP BY STEP
• Story Mode teaches the course as one long illustrated story. Help Leo the lion bring words and colors back to a silent town: 20 chapters, A1 to B2, in every language.
• Each level covers grammar, everyday topics, and real communication following CEFR levels.
• Mistakes show a word-by-word comparison and a grammar tip. Other right answers count too, and small typos are forgiven.
• Bilingual stories with comprehension questions. Tap the speaker icon to hear any sentence.

GAME MODES
• Every mode has a place of its own: water a garden, run a market stall, drive a train, light lanterns in the woods, climb a mountain. Play in short rounds with stars and pick up right where you left off.
• Practice: pure practice in a fresh order every run. Translate, unscramble, fill the gap, spot the mistake, and 20+ mini-games. Move up level by level or stay on the one you pick.
• Dialogues: real-life conversations (a café, a hotel, the doctor, a job interview, and more). Answer each line to keep the talk going.
• Survivor: three hearts, no hints, strict grading, and boss battles on the way up.
• Grammar Gym: a workout picked for you (weak spots first, then the next grammar points and a review) with mastery marks.
• Card Clash: build sentences from a hand of word cards to beat three foes.
• Number Cruncher, Lexicon Onslaught (vocabulary), Island Hopper, Conjugation Station (Measure Words in Mandarin), Tricky Pairs, Pattern Drills, and Sandbox, where you set every rule yourself.
• Type your answers, speak them with optional dictation, or switch to multiple choice. Add a timer or Time Attack.
• Two players on one phone in every mode.

STAY MOTIVATED
• Daily XP goal, streaks with freezes, a weekly league against offline rivals, daily quests, trophies, and optional practice reminders.
• Leo's Shop: right answers earn coins for outfits, animated worlds, and songs. Play coins only — no real money.
• Fix my mistakes: review exactly what you got wrong.
• Original offline soundtrack from lo-fi and jazz to salsa and 8-bit. Choose which songs play.
• Focus mode turns off music, motion, and reward pop-ups.

Progress is stored only on your device. A backup code lets you move it to another phone or to the web version. Display size can be set from 70% to 150%.
```

## 6. Store listing text (Spanish — `es-ES`)

**App name** (10/30 chars):
```text
PolyMaster
```

**Short description** (66/80 chars):
```text
Aprende español, inglés, francés, portugués, chino o árabe jugando
```

**Full description** (plain text for Google Play):
```text
PolyMaster enseña idiomas con juegos cortos. Todo viene incluido: sin cuenta, sin anuncios, sin rastreo y sin necesidad de internet.

SEIS IDIOMAS
• Inglés para quienes hablan español, francés, portugués, chino o árabe, y español para angloparlantes (niveles A1 a B2).
• Francés, portugués (Brasil), chino mandarín y árabe enseñados en inglés (niveles A1 a B2). El chino muestra pinyin y el árabe transliteración, y puedes escribir cualquiera de los dos con letras normales.

APRENDE PASO A PASO
• El Modo historia enseña el curso como una larga historia ilustrada. Ayuda a Leo el león a devolver las palabras y los colores a un pueblo que se quedó en silencio: 20 capítulos, de A1 a B2, en todos los idiomas.
• Cada nivel cubre gramática, temas cotidianos y comunicación real, como lo describe el MCER.
• Los errores muestran una comparación palabra por palabra y un consejo de gramática. Otras respuestas correctas también cuentan, y se perdonan los errores de tecleo pequeños.
• Historias bilingües con preguntas de comprensión. Toca el altavoz para oír cualquier frase.

MODOS DE JUEGO
• Cada modo tiene su propio lugar: riega un jardín, atiende un puesto del mercado, conduce un tren, enciende faroles en el bosque, sube una montaña. Juega rondas cortas con estrellas y sigue donde lo dejaste.
• Práctica: práctica pura en un orden distinto cada vez. Traduce, ordena, completa el hueco, encuentra el error y más de 20 minijuegos. Sube de nivel en nivel o quédate en el que elijas.
• Diálogos: conversaciones de la vida real (una cafetería, un hotel, el médico, una entrevista de trabajo…). Responde cada frase para seguir la charla.
• Supervivencia: tres corazones, sin pistas, corrección estricta y batallas contra jefes durante la subida.
• Gimnasio de gramática: un entrenamiento elegido para ti (primero tus puntos débiles, luego los siguientes y un repaso), con marcas de dominio.
• Duelo de cartas: arma frases con una mano de cartas de palabras para vencer a tres rivales.
• Números, Avalancha de vocabulario, Salto de islas, Estación de verbos (clasificadores en chino), Palabras trampa, Patrones y Sandbox, donde tú pones todas las reglas.
• Escribe tus respuestas, díctalas con el micrófono opcional o cambia a opción múltiple. Añade un reloj o Contrarreloj.
• Dos jugadores en un mismo teléfono, en todos los modos.

MANTÉN LA MOTIVACIÓN
• Meta diaria de XP, rachas con protectores, una liga semanal contra rivales sin conexión, misiones diarias, trofeos y recordatorios opcionales para practicar.
• La tienda de Leo: tus aciertos dan monedas para ropa, mundos animados y canciones. Solo monedas del juego, sin dinero real.
• Corrige mis errores: repasa exactamente lo que fallaste.
• Banda sonora original sin conexión, de lo-fi y jazz a salsa y 8 bits. Elige qué canciones suenan.
• El modo Concentración apaga la música, el movimiento y los avisos de premios.

Tu progreso se guarda solo en tu dispositivo. Un código de copia de seguridad te permite pasarlo a otro teléfono o a la versión web. El tamaño de pantalla se puede ajustar del 70 % al 150 %.
```
