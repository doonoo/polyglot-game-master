/* ===================== The story of Story Mode: season 1, The quiet town (A1) =====================
   One script for all six courses. TALE[level] = five chapters; a chapter = {place, t, sign, beats:[7]};
   a beat = {on, o, c}: who is on stage, the opening (before the rounds) and the closing (after them).
     on: ids left to right. "nia*" has no voice yet and is gray until the closing, "+pico" walks in with its first
         line, "silence:angry" sets a mood. onc replaces it in the closing when the company changes.
   A line = [who, mood, en, es, fr, pt, zh, pinyin, ar, transliteration]; who "you" is the player, "" tells the story.
   The Silence only ever says "…" (tlDots). In every opening one [word] is in brackets, in every column: that is the
   word the player puts back. Each chapter's seven words must differ, because the wrong tiles are the other ones.
   Rules for the text: simple enough for the level, "you" in the singular, nothing that needs the player's gender
   (the Arabic uses the masculine, like the rest of the game), Chinese written without spaces, pinyin by word.
   Seasons 2-4 are in tale_data2.js to tale_data4.js; test50 checks all of it. */
const TALE_WHO = {
  leo:["Leo", "Leo", "Leo", "Leo", "里奥", "ليو"], nia:["Nia", "Nia", "Nia", "Nia", "尼娅", "نيا"], pico:["Pico", "Pico", "Pico", "Pico", "皮可", "بيكو"],
  olga:["Olga", "Olga", "Olga", "Olga", "奥尔加", "أولغا"], tomas:["Tomas", "Tomás", "Tomas", "Tomás", "托马斯", "توماس"],
  silence:["The Silence", "El Silencio", "Le Silence", "O Silêncio", "沉默", "الصمت"], bruno:["Bruno", "Bruno", "Bruno", "Bruno", "布鲁诺", "برونو"],
  mimi:["Mimi", "Mimi", "Mimi", "Mimi", "咪咪", "ميمي"], duck:["Mimi's mother", "La mamá de Mimi", "La maman de Mimi", "A mãe da Mimi", "咪咪的妈妈", "أم ميمي"],
  greta:["Greta", "Greta", "Greta", "Greta", "格蕾塔", "غريتا"], rosa:["Rosa", "Rosa", "Rosa", "Rosa", "罗莎", "روزا"], paco:["Paco", "Paco", "Paco", "Paco", "帕科", "باكو"],
  frog:["The frog", "La rana", "La grenouille", "O sapo", "青蛙", "الضفدع"], fay:["Fay", "Fay", "Fay", "Fay", "菲", "فاي"],
  mayor:["The mayor", "El alcalde", "Le maire", "O prefeito", "市长", "العمدة"], owlet:["Student", "Estudiante", "Élève", "Aluno", "学生", "التلميذ"]
};
const TALE_SEASON = {
  A1:["The quiet town", "El pueblo callado", "La ville muette", "A cidade calada", "安静的小镇", "البلدة الصامتة"],
  A2:["The night train", "El tren nocturno", "Le train de nuit", "O trem noturno", "夜行列车", "قطار الليل"],
  B1:["Voices on the air", "Voces en el aire", "Des voix sur les ondes", "Vozes no ar", "空中的声音", "أصوات على الهواء"],
  B2:["The last page", "La última página", "La dernière page", "A última página", "最后一页", "الصفحة الأخيرة"]
};
const TALE = {A1:[
{place:"cafe", t:["The café with no name", "El café sin nombre", "Le café sans nom", "O café sem nome", "没有名字的咖啡馆", "مقهى بلا اسم"], sign:["Hello!", "¡Hola!", "Bonjour !", "Olá!", "你好！", "أهلًا!"], beats:[
  {on:"leo nia*", o:[
    ["", "", "It's morning. Nobody speaks.", "Es de mañana. Nadie habla.", "C'est le matin. Personne ne parle.", "É de manhã. Ninguém fala.", "早上，没有人说话。", "Zǎoshang, méiyǒu rén shuōhuà.", "الوقت صباح. لا أحد يتكلم.", "al-Waqt ṣabāḥ. Lā aḥad yatakallam."],
    ["leo", "cheer", "Hello! I'm Leo. This is Nia.", "¡Hola! Soy Leo. Ella es Nia.", "Bonjour ! Je suis Leo. Voici Nia.", "Olá! Eu sou o Leo. Esta é a Nia.", "你好！我是里奥。这是尼娅。", "Nǐ hǎo! Wǒ shì Lǐ'ào. Zhè shì Níyà.", "أهلًا! أنا ليو. هذه نيا.", "Ahlan! Anā Liyū. Hādhihi Niyā."],
    ["leo", "sad", "She has no voice. The Silence has it.", "Ella no tiene voz. La tiene el Silencio.", "Elle n'a pas de voix. C'est le Silence qui l'a.", "Ela não tem voz. Quem tem a voz dela é o Silêncio.", "她没有声音。她的声音在沉默那里。", "Tā méiyǒu shēngyīn. Tā de shēngyīn zài Chénmò nàlǐ.", "ليس لديها صوت. صوتها عند الصمت.", "Laysa ladayhā ṣawt. Ṣawtuhā ʿinda aṣ-Ṣamt."],
    ["you", "", "[Hello], Nia!", "¡[Hola], Nia!", "[Bonjour], Nia !", "[Olá], Nia!", "[你好]，尼娅！", "[Nǐ hǎo], Níyà!", "[أهلًا] يا نيا!", "[Ahlan] yā Niyā!"]], c:[
    ["nia", "cheer", "Hello! Hello! I have a voice!", "¡Hola! ¡Hola! ¡Tengo voz!", "Bonjour ! Bonjour ! J'ai une voix !", "Olá! Olá! Eu tenho voz!", "你好！你好！我有声音了！", "Nǐ hǎo! Nǐ hǎo! Wǒ yǒu shēngyīn le!", "أهلًا! أهلًا! عندي صوت!", "Ahlan! Ahlan! ʿIndī ṣawt!"],
    ["nia", "think", "Thank you! But look: the café has no name.", "¡Gracias! Pero mira: el café no tiene nombre.", "Merci ! Mais regarde : le café n'a pas de nom.", "Obrigada! Mas olha: o café não tem nome.", "谢谢！可是你看：咖啡馆没有名字。", "Xièxie! Kěshì nǐ kàn: kāfēiguǎn méiyǒu míngzi.", "شكرًا! لكن انظر: المقهى بلا اسم.", "Shukran! Lākin unẓur: al-maqhā bi-lā ism."]]},
  {on:"leo tomas*", o:[
    ["leo", "happy", "This is Tomas. It's his café.", "Este es Tomás. Es su café.", "Voici Tomas. C'est son café.", "Este é o Tomás. O café é dele.", "这是托马斯。这是他的咖啡馆。", "Zhè shì Tuōmǎsī. Zhè shì tā de kāfēiguǎn.", "هذا توماس. هذا مقهاه.", "Hādhā Tūmās. Hādhā maqhāh."],
    ["leo", "think", "He looks at me. He looks at the cups…", "Me mira. Mira las tazas…", "Il me regarde. Il regarde les tasses…", "Ele olha para mim. Olha para as xícaras…", "他看看我，看看杯子……", "Tā kànkan wǒ, kànkan bēizi…", "ينظر إليّ. ينظر إلى الفناجين…", "Yanẓur ilayya. Yanẓur ilā al-fanājīn…"],
    ["you", "", "A [coffee], please.", "Un [café], por favor.", "Un [café], s'il vous plaît.", "Um [café], por favor.", "请给我一杯[咖啡]。", "Qǐng gěi wǒ yì bēi [kāfēi].", "[قهوة] من فضلك.", "[Qahwa] min faḍlik."]], c:[
    ["tomas", "cheer", "Coffee! That's the word! One moment, I'm in a hurry.", "¡Café! ¡Esa es la palabra! Un momento, tengo prisa.", "Café ! C'est le mot ! Un instant, je suis pressé.", "Café! É essa a palavra! Um momento, estou com pressa.", "咖啡！就是这个词！等一下，我很忙。", "Kāfēi! Jiù shì zhège cí! Děng yíxià, wǒ hěn máng.", "قهوة! هذه هي الكلمة! لحظة، أنا مستعجل.", "Qahwa! Hādhihi hiya al-kalima! Laḥẓa, anā mustaʿjil."],
    ["leo", "wink", "He's a turtle. His moment is one hour.", "Es una tortuga. Su momento es una hora.", "C'est une tortue. Son instant dure une heure.", "Ele é uma tartaruga. O momento dele é uma hora.", "他是乌龟。他的“一下”是一个小时。", "Tā shì wūguī. Tā de “yíxià” shì yí ge xiǎoshí.", "إنه سلحفاة. لحظته ساعة كاملة.", "Innahu sulaḥfāh. Laḥẓatuhu sāʿa kāmila."]]},
  {on:"leo +pico", o:[
    ["leo", "sad", "I'm hungry. What is this?", "Tengo hambre. ¿Qué es esto?", "J'ai faim. Qu'est-ce que c'est ?", "Estou com fome. O que é isto?", "我饿了。这是什么？", "Wǒ è le. Zhè shì shénme?", "أنا جائع. ما هذا؟", "Anā jāʾiʿ. Mā hādhā?"],
    ["pico", "wow", "What is this? What is this?", "¿Qué es esto? ¿Qué es esto?", "Qu'est-ce que c'est ? Qu'est-ce que c'est ?", "O que é isto? O que é isto?", "这是什么？这是什么？", "Zhè shì shénme? Zhè shì shénme?", "ما هذا؟ ما هذا؟", "Mā hādhā? Mā hādhā?"],
    ["you", "", "It's [bread], Pico.", "Es [pan], Pico.", "C'est du [pain], Pico.", "É [pão], Pico.", "这是[面包]，皮可。", "Zhè shì [miànbāo], Píkě.", "هذا [خبز] يا بيكو.", "Hādhā [khubz] yā Bīkū."]], c:[
    ["pico", "cheer", "Bread! Bread! Bread! Bread!", "¡Pan! ¡Pan! ¡Pan! ¡Pan!", "Pain ! Pain ! Pain ! Pain !", "Pão! Pão! Pão! Pão!", "面包！面包！面包！面包！", "Miànbāo! Miànbāo! Miànbāo! Miànbāo!", "خبز! خبز! خبز! خبز!", "Khubz! Khubz! Khubz! Khubz!"],
    ["leo", "wow", "Oh no. He repeats everything.", "Ay, no. Lo repite todo.", "Oh non. Il répète tout.", "Ah, não. Ele repete tudo.", "糟糕，他什么都重复。", "Zāogāo, tā shénme dōu chóngfù.", "يا إلهي، إنه يكرر كل شيء.", "Yā ilāhī, innahu yukarrir kull shayʾ."]]},
  {on:"olga:think leo", o:[
    ["olga", "think", "Good morning. Where are my glasses?", "Buenos días. ¿Dónde están mis gafas?", "Bonjour. Où sont mes lunettes ?", "Bom dia. Onde estão os meus óculos?", "早上好。我的眼镜在哪儿？", "Zǎoshang hǎo. Wǒ de yǎnjìng zài nǎr?", "صباح الخير. أين نظارتي؟", "Ṣabāḥ al-khayr. Ayna naẓẓāratī?"],
    ["leo", "happy", "Olga! I have your big book.", "¡Olga! Yo tengo tu libro grande.", "Olga ! J'ai ton grand livre.", "Olga! Eu estou com o seu livro grande.", "奥尔加！你的大书在我这儿。", "Ào'ěrjiā! Nǐ de dà shū zài wǒ zhèr.", "أولغا! كتابك الكبير معي.", "Ūlghā! Kitābuki al-kabīr maʿī."],
    ["you", "", "Your glasses are on your [head].", "Tus gafas están en tu [cabeza].", "Tes lunettes sont sur ta [tête].", "Os seus óculos estão na sua [cabeça].", "你的眼镜在你[头]上。", "Nǐ de yǎnjìng zài nǐ [tóu] shang.", "نظارتك فوق [رأسك].", "Naẓẓāratuki fawqa [raʾsiki]."]], c:[
    ["olga", "happy", "Ah! Thank you. Look: your words are in my book now.", "¡Ah! Gracias. Mira: ahora tus palabras están en mi libro.", "Ah ! Merci. Regarde : tes mots sont dans mon livre maintenant.", "Ah! Obrigada. Olha: agora as suas palavras estão no meu livro.", "啊！谢谢。你看：你的词现在在我的书里了。", "Ā! Xièxie. Nǐ kàn: nǐ de cí xiànzài zài wǒ de shū li le.", "آه! شكرًا. انظر: كلماتك الآن في كتابي.", "Āh! Shukran. Unẓur: kalimātuka al-ān fī kitābī."],
    ["olga", "wow", "But at night the Silence comes back.", "Pero por la noche vuelve el Silencio.", "Mais la nuit, le Silence revient.", "Mas à noite o Silêncio volta.", "可是晚上，沉默会回来。", "Kěshì wǎnshang, Chénmò huì huílái.", "لكن في الليل يعود الصمت.", "Lākin fī al-layl yaʿūd aṣ-Ṣamt."]]},
  {on:"pico nia +silence", o:[
    ["pico", "wow", "Look! Look! Who is that?", "¡Mira! ¡Mira! ¿Quién es?", "Regarde ! Regarde ! C'est qui ?", "Olha! Olha! Quem é?", "看！看！那是谁？", "Kàn! Kàn! Nà shì shéi?", "انظر! انظر! من هذا؟", "Unẓur! Unẓur! Man hādhā?"],
    ["silence", "wow"],
    ["you", "", "It's a cloud with two [eyes]!", "¡Es una nube con dos [ojos]!", "C'est un nuage avec deux [yeux] !", "É uma nuvem com dois [olhos]!", "是一朵云，有两只[眼睛]！", "Shì yì duǒ yún, yǒu liǎng zhī [yǎnjing]!", "إنها غيمة لها [عينان]!", "Innahā ghayma lahā [ʿaynān]!"]], c:[
    ["nia", "angry", "That is the Silence! It has our words!", "¡Es el Silencio! ¡Tiene nuestras palabras!", "C'est le Silence ! Il a nos mots !", "É o Silêncio! Ele está com as nossas palavras!", "那就是沉默！它有我们的词！", "Nà jiù shì Chénmò! Tā yǒu wǒmen de cí!", "هذا هو الصمت! كلماتنا معه!", "Hādhā huwa aṣ-Ṣamt! Kalimātunā maʿahu!"],
    ["pico", "think", "It's very small. And it has no mouth.", "Es muy pequeño. Y no tiene boca.", "Il est tout petit. Et il n'a pas de bouche.", "É muito pequeno. E não tem boca.", "它很小，也没有嘴。", "Tā hěn xiǎo, yě méiyǒu zuǐ.", "إنه صغير جدًا. وليس له فم.", "Innahu ṣaghīr jiddan. Wa-laysa lahu fam."]]},
  {on:"nia tomas leo", o:[
    ["nia", "happy", "The café needs a name. A short name!", "El café necesita un nombre. ¡Un nombre corto!", "Il faut un nom pour le café. Un nom court !", "O café precisa de um nome. Um nome curto!", "咖啡馆需要一个名字，要短的！", "Kāfēiguǎn xūyào yí ge míngzi, yào duǎn de!", "المقهى يحتاج إلى اسم. اسم قصير!", "al-Maqhā yaḥtāj ilā ism. Ism qaṣīr!"],
    ["leo", "cheer", "The Great Leo Café!", "¡Café El Gran Leo!", "Café du Grand Leo !", "Café O Grande Leo!", "伟大的里奥咖啡馆！", "Wěidà de Lǐ'ào Kāfēiguǎn!", "مقهى ليو العظيم!", "Maqhā Liyū al-ʿaẓīm!"],
    ["you", "", "No. What is our first [word]?", "No. ¿Cuál es nuestra primera [palabra]?", "Non. Quel est notre premier [mot] ?", "Não. Qual é a nossa primeira [palavra]?", "不。我们的第一个[词]是什么？", "Bù. Wǒmen de dì-yī ge [cí] shì shénme?", "لا. ما أول [كلمة] لنا؟", "Lā. Mā awwal [kalima] lanā?"]], c:[
    ["tomas", "cheer", "Hello! Café Hello! I like it.", "¡Hola! ¡Café Hola! Me gusta.", "Bonjour ! Café Bonjour ! Ça me plaît.", "Olá! Café Olá! Gostei.", "你好！你好咖啡馆！我喜欢。", "Nǐ hǎo! Nǐ hǎo Kāfēiguǎn! Wǒ xǐhuan.", "أهلًا! مقهى أهلًا! يعجبني.", "Ahlan! Maqhā Ahlan! Yuʿjibunī."],
    ["leo", "sad", "My name is good too…", "Mi nombre también es bueno…", "Mon nom est bien aussi…", "O meu nome também é bom…", "我的名字也很好啊……", "Wǒ de míngzi yě hěn hǎo a…", "اسمي جميل أيضًا…", "Ismī jamīl ayḍan…"]]},
  {on:"tomas silence:angry", onc:"tomas nia", o:[
    ["", "", "It is night. The Silence is at the door.", "Es de noche. El Silencio está en la puerta.", "Il fait nuit. Le Silence est à la porte.", "É de noite. O Silêncio está na porta.", "晚上了。沉默在门口。", "Wǎnshang le. Chénmò zài ménkǒu.", "حلّ الليل. الصمت عند الباب.", "Ḥalla al-layl. aṣ-Ṣamt ʿinda al-bāb."],
    ["silence", "angry"],
    ["tomas", "wow", "It wants the name of my café!", "¡Quiere el nombre de mi café!", "Il veut le nom de mon café !", "Ele quer o nome do meu café!", "它想要我咖啡馆的名字！", "Tā xiǎng yào wǒ kāfēiguǎn de míngzi!", "إنه يريد اسم مقهاي!", "Innahu yurīd ism maqhāy!"],
    ["you", "", "No! This is a café for [friends]!", "¡No! ¡Este café es para los [amigos]!", "Non ! C'est un café pour les [amis] !", "Não! Este café é para os [amigos]!", "不行！这是[朋友]们的咖啡馆！", "Bùxíng! Zhè shì [péngyou]men de kāfēiguǎn!", "لا! هذا مقهى [الأصدقاء]!", "Lā! Hādhā maqhā [al-aṣdiqāʾ]!"]], c:[
    ["tomas", "cheer", "The Silence is gone! Look at my sign!", "¡El Silencio ya no está! ¡Mira mi cartel!", "Le Silence est parti ! Regarde mon enseigne !", "O Silêncio foi embora! Olha o meu letreiro!", "沉默走了！看我的招牌！", "Chénmò zǒu le! Kàn wǒ de zhāopai!", "ذهب الصمت! انظر إلى لافتتي!", "Dhahaba aṣ-Ṣamt! Unẓur ilā lāfitatī!"],
    ["nia", "think", "Yes… but now it's raining. Gray rain.", "Sí… pero ahora llueve. Lluvia gris.", "Oui… mais maintenant il pleut. Une pluie grise.", "Sim… mas agora está chovendo. Chuva cinza.", "是啊……可是现在下雨了。灰色的雨。", "Shì a… kěshì xiànzài xià yǔ le. Huīsè de yǔ.", "نعم… لكنها تمطر الآن. مطر رمادي.", "Naʿam… lākinnahā tumṭir al-ān. Maṭar ramādī."]]}
]}
]};
