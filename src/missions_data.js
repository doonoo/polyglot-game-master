/* Everyday missions. Either opening is valid. The choice fixes the route for both
   turns. ask[i] calls for reply[i], the third reply is a plausible alternative.
   Notes explain the clue in the learner's language. All displayed choices shuffle. */
const MISSIONS = (() => {
  const note = (en, es) => ({en, es});
  const line = (en, es, fr, pt, zh, zr, ar, an) => ({en, es, fr, pt, zh, zr, ar, an});
  return [
  {
    id:"lost", lv:"A1", icon:"🎒", title:note("Lost and found", "Objetos perdidos"),
    goal:note("Find something you left at the station.", "Encuentra algo que dejaste en la estación."),
    open:line("What did you lose?", "¿Qué perdió?", "Qu'avez-vous perdu ?", "O que você perdeu?", "您丢了什么？", "Nín diū le shénme?", "ماذا فقدت؟", "Mādhā faqadta?"),
    paths:[
      line("My backpack.", "Mi mochila.", "Mon sac à dos.", "Minha mochila.", "我的背包。", "Wǒ de bèibāo.", "حقيبة ظهري.", "Ḥaqībat ẓahrī."),
      line("My umbrella.", "Mi paraguas.", "Mon parapluie.", "Meu guarda-chuva.", "我的雨伞。", "Wǒ de yǔsǎn.", "مظلتي.", "Miẓallatī.")
    ],
    turns:[
      {
        cue:note("You recognize it. Confirm the color.", "Lo reconoces. Confirma el color."),
        ask:[
          line("Is this blue backpack yours?", "¿Es suya esta mochila azul?", "Ce sac à dos bleu est à vous ?", "Esta mochila azul é sua?", "这个蓝色的背包是您的吗？", "Zhège lánsè de bèibāo shì nín de ma?", "هل هذه الحقيبة الزرقاء لك؟", "Hal hādhihi al-ḥaqība az-zarqāʾ lak?"),
          line("Is this red umbrella yours?", "¿Es suyo este paraguas rojo?", "Ce parapluie rouge est à vous ?", "Este guarda-chuva vermelho é seu?", "这把红色的雨伞是您的吗？", "Zhè bǎ hóngsè de yǔsǎn shì nín de ma?", "هل هذه المظلة الحمراء لك؟", "Hal hādhihi al-miẓalla al-ḥamrāʾ lak?")
        ],
        replies:[
          line("Yes, my backpack is blue.", "Sí, mi mochila es azul.", "Oui, mon sac à dos est bleu.", "Sim, minha mochila é azul.", "对，我的背包是蓝色的。", "Duì, wǒ de bèibāo shì lánsè de.", "نعم، حقيبتي زرقاء.", "Naʿam, ḥaqībatī zarqāʾ."),
          line("Yes, my umbrella is red.", "Sí, mi paraguas es rojo.", "Oui, mon parapluie est rouge.", "Sim, meu guarda-chuva é vermelho.", "对，我的雨伞是红色的。", "Duì, wǒ de yǔsǎn shì hóngsè de.", "نعم، مظلتي حمراء.", "Naʿam, miẓallatī ḥamrāʾ."),
          line("No, mine is black.", "No, lo que perdí es de color negro.", "Non, l'objet que j'ai perdu est noir.", "Não, o que eu perdi é preto.", "不，我的是黑色的。", "Bù, wǒ de shì hēisè de.", "لا، ما فقدته أسود.", "Lā, mā faqadtuhu aswad.")
        ],
        clues:[note("The backpack is blue.", "La mochila es azul."), note("The umbrella is red.", "El paraguas es rojo.")]
      },
      {
        cue:note("Say where you'll pick it up.", "Di dónde vas a recogerlo."),
        ask:[
          line("It's on the chair by the door.", "Está en la silla junto a la puerta.", "C'est sur la chaise près de la porte.", "Está na cadeira perto da porta.", "在门边的椅子上。", "Zài mén biān de yǐzi shàng.", "إنها على الكرسي بجانب الباب.", "Innahā ʿalā al-kursī bijānib al-bāb."),
          line("It's on the table by the window.", "Está en la mesa junto a la ventana.", "C'est sur la table près de la fenêtre.", "Está na mesa perto da janela.", "在窗边的桌子上。", "Zài chuāng biān de zhuōzi shàng.", "إنها على الطاولة بجانب النافذة.", "Innahā ʿalā aṭ-ṭāwila bijānib an-nāfidha.")
        ],
        replies:[
          line("On the chair. Thanks!", "En la silla. ¡Gracias!", "Sur la chaise. Merci !", "Na cadeira. Valeu!", "在椅子上。谢谢！", "Zài yǐzi shàng. Xièxie!", "على الكرسي. شكرا!", "ʿAlā al-kursī. Shukran!"),
          line("On the table. Thanks!", "En la mesa. ¡Gracias!", "Sur la table. Merci !", "Na mesa. Valeu!", "在桌子上。谢谢！", "Zài zhuōzi shàng. Xièxie!", "على الطاولة. شكرا!", "ʿAlā aṭ-ṭāwila. Shukran!"),
          line("On the floor. Thanks!", "En el suelo. ¡Gracias!", "Par terre. Merci !", "No chão. Valeu!", "在地上。谢谢！", "Zài dìshang. Xièxie!", "على الأرض. شكرا!", "ʿAlā al-arḍ. Shukran!")
        ],
        clues:[note("Look for the chair by the door.", "Busca la silla junto a la puerta."), note("Look for the table by the window.", "Busca la mesa junto a la ventana.")]
      }
    ],
    ends:[note("You got your backpack back.", "Recuperaste tu mochila."), note("You found your umbrella.", "Encontraste tu paraguas.")]
  },
  {
    id:"picnic", lv:"A1", icon:"🧺", title:note("A picnic for three", "Un pícnic para tres"),
    goal:note("Bring enough for three people and find your friends.", "Lleva suficiente para tres personas y encuentra a tus amigos."),
    open:line("What can you bring?", "¿Qué puedes traer?", "Qu'est-ce que tu peux apporter ?", "O que você pode trazer?", "你能带什么？", "Nǐ néng dài shénme?", "ماذا يمكنك أن تحضر؟", "Mādhā yumkinuka an tuḥḍir?"),
    paths:[
      line("I'll bring water.", "Llevo agua.", "J'apporte de l'eau.", "Vou levar água.", "我带水。", "Wǒ dài shuǐ.", "سأحضر الماء.", "Saʾuḥḍir al-māʾ."),
      line("I'll bring fruit.", "Llevo fruta.", "J'apporte des fruits.", "Vou levar frutas.", "我带水果。", "Wǒ dài shuǐguǒ.", "سأحضر الفاكهة.", "Saʾuḥḍir al-fākiha.")
    ],
    turns:[
      {
        cue:note("Confirm the quantity for the group.", "Confirma la cantidad para el grupo."),
        ask:[
          line("One bottle each, please.", "Una botella por persona, por favor.", "Une bouteille par personne, s'il te plaît.", "Uma garrafa por pessoa, por favor.", "请给每个人带一瓶。", "Qǐng gěi měi ge rén dài yì píng.", "زجاجة لكل شخص من فضلك.", "Zujāja likulli shakhṣ min faḍlik."),
          line("One apple each, please.", "Una manzana por persona, por favor.", "Une pomme par personne, s'il te plaît.", "Uma maçã por pessoa, por favor.", "请给每个人带一个苹果。", "Qǐng gěi měi ge rén dài yí ge píngguǒ.", "تفاحة لكل شخص من فضلك.", "Tuffāḥa likulli shakhṣ min faḍlik.")
        ],
        replies:[
          line("Three bottles, then.", "Entonces, tres botellas.", "Alors, trois bouteilles.", "Então, três garrafas.", "那就三瓶。", "Nà jiù sān píng.", "إذن ثلاث زجاجات.", "Idhan thalāth zujājāt."),
          line("Three apples, then.", "Entonces, tres manzanas.", "Alors, trois pommes.", "Então, três maçãs.", "那就三个苹果。", "Nà jiù sān ge píngguǒ.", "إذن ثلاث تفاحات.", "Idhan thalāth tuffāḥāt."),
          line("Two of each, then.", "Entonces, dos de cada.", "Alors, deux de chaque.", "Então, dois de cada.", "那就每样两个。", "Nà jiù měi yàng liǎng ge.", "إذن اثنان من كل نوع.", "Idhan ithnān min kull nawʿ.")
        ],
        clues:[note("Three people need three bottles.", "Tres personas necesitan tres botellas."), note("Each person gets one apple. There are three people.", "Hay tres personas y cada una quiere una manzana.")]
      },
      {
        cue:note("Check where your friends are waiting.", "Confirma dónde te esperan tus amigos."),
        ask:[
          line("We're at the park entrance.", "Estamos en la entrada del parque.", "On est à l'entrée du parc.", "Estamos na entrada do parque.", "我们在公园门口。", "Wǒmen zài gōngyuán ménkǒu.", "نحن عند مدخل الحديقة.", "Naḥnu ʿinda madkhal al-ḥadīqa."),
          line("We're by the lake.", "Estamos junto al lago.", "On est au bord du lac.", "Estamos perto do lago.", "我们在湖边。", "Wǒmen zài húbiān.", "نحن بجانب البحيرة.", "Naḥnu bijānib al-buḥayra.")
        ],
        replies:[
          line("See you at the entrance!", "¡Nos vemos en la entrada!", "À tout de suite à l'entrée !", "A gente se vê na entrada!", "门口见！", "Ménkǒu jiàn!", "نلتقي عند المدخل!", "Naltaqī ʿinda al-madkhal!"),
          line("See you by the lake!", "¡Nos vemos junto al lago!", "À tout de suite au bord du lac !", "A gente se vê perto do lago!", "湖边见！", "Húbiān jiàn!", "نلتقي بجانب البحيرة!", "Naltaqī bijānib al-buḥayra!"),
          line("See you at the café!", "¡Nos vemos en la cafetería!", "À tout de suite au café !", "A gente se vê no café!", "咖啡馆见！", "Kāfēiguǎn jiàn!", "نلتقي في المقهى!", "Naltaqī fī al-maqhā!")
        ],
        clues:[note("They are waiting where you enter the park.", "Te esperan donde entras al parque."), note("They are waiting by the water.", "Te esperan junto al agua.")]
      }
    ],
    ends:[note("Everyone has water at the park entrance.", "Todos tienen agua en la entrada del parque."), note("You shared the apples by the lake.", "Repartiste las manzanas junto al lago.")]
  },
  {
    id:"museum", lv:"A2", icon:"🏛️", title:note("The way to the museum", "Camino al museo"),
    goal:note("Reach the museum while the main street is closed.", "Llega al museo mientras la calle principal está cerrada."),
    open:line("Would you rather walk or take the bus?", "¿Prefieres ir a pie o en autobús?", "Tu préfères marcher ou prendre le bus ?", "Você prefere ir a pé ou de ônibus?", "你想走路还是坐公交车？", "Nǐ xiǎng zǒulù háishi zuò gōngjiāochē?", "هل تفضل المشي أم ركوب الحافلة؟", "Hal tufaḍḍil al-mashy am rukūb al-ḥāfila?"),
    paths:[
      line("I'd like to walk.", "Me gustaría ir a pie.", "J'aimerais y aller à pied.", "Gostaria de ir a pé.", "我想走路去。", "Wǒ xiǎng zǒulù qù.", "أود أن أذهب سيرا على الأقدام.", "Awaddu an adhhab sayran ʿalā al-aqdām."),
      line("I'll take the bus.", "Voy a tomar el autobús.", "Je vais prendre le bus.", "Vou pegar o ônibus.", "我坐公交车去。", "Wǒ zuò gōngjiāochē qù.", "سأركب الحافلة.", "Saʾarkab al-ḥāfila.")
    ],
    turns:[
      {
        cue:note("Repeat the first step of the directions.", "Repite el primer paso de las indicaciones."),
        ask:[
          line("Turn left just after the bakery.", "Gira a la izquierda justo después de la panadería.", "Tourne à gauche juste après la boulangerie.", "Vire à esquerda logo depois da padaria.", "过了面包店就往左拐。", "Guò le miànbāodiàn jiù wǎng zuǒ guǎi.", "انعطف يسارا بعد المخبز مباشرة.", "Inʿaṭif yasāran baʿda al-makhbaz mubāsharatan."),
          line("Take the number six bus. The number four doesn't stop here today.", "Toma el autobús número seis. El cuatro no para aquí hoy.", "Prends le bus numéro six. Le quatre ne s'arrête pas ici aujourd'hui.", "Pegue o ônibus número seis. O quatro não para aqui hoje.", "坐六路车吧，四路车今天不停这站。", "Zuò liù lù chē ba, sì lù chē jīntiān bù tíng zhè zhàn.", "اركب الحافلة رقم ستة. الحافلة رقم أربعة لا تتوقف هنا اليوم.", "Irkab al-ḥāfila raqm sitta. Al-ḥāfila raqm arbaʿa lā tatawaqqaf hunā al-yawm.")
        ],
        replies:[
          line("I'll turn left after the bakery.", "Giro a la izquierda después de la panadería.", "Je tourne à gauche après la boulangerie.", "Vou virar à esquerda depois da padaria.", "我过了面包店往左拐。", "Wǒ guò le miànbāodiàn wǎng zuǒ guǎi.", "سأنعطف يسارا بعد المخبز.", "Saʾanʿaṭif yasāran baʿda al-makhbaz."),
          line("I'll wait for the number six bus.", "Espero el seis.", "J'attends le six.", "Vou esperar o seis.", "我等六路车。", "Wǒ děng liù lù chē.", "سأنتظر الحافلة رقم ستة.", "Saʾantaẓir al-ḥāfila raqm sitta."),
          line("I'll turn right and take the number four bus.", "Giro a la derecha y tomo el cuatro.", "Je tourne à droite et je prends le quatre.", "Vou virar à direita e pegar o quatro.", "我往右拐，坐四路车。", "Wǒ wǎng yòu guǎi, zuò sì lù chē.", "سأنعطف يمينا وأركب الحافلة رقم أربعة.", "Saʾanʿaṭif yamīnan wa-arkab al-ḥāfila raqm arbaʿa.")
        ],
        clues:[note("Walk past the bakery before turning left.", "Pasa la panadería antes de girar a la izquierda."), note("Only the number six bus stops here today.", "Hoy solo para aquí el seis.")]
      },
      {
        cue:note("Confirm which entrance to use.", "Confirma qué entrada debes usar."),
        ask:[
          line("The entrance on your route is opposite the library.", "La entrada que te queda de camino está frente a la biblioteca.", "L'entrée sur ton chemin est en face de la bibliothèque.", "A entrada no seu caminho fica em frente à biblioteca.", "你顺路能到的入口在图书馆对面。", "Nǐ shùnlù néng dào de rùkǒu zài túshūguǎn duìmiàn.", "المدخل الذي على طريقك مقابل المكتبة.", "Al-madkhal alladhī ʿalā ṭarīqik muqābil al-maktaba."),
          line("Get off at the square and use the side door.", "Bájate en la plaza y entra por la puerta lateral.", "Descends à la place et prends la porte latérale.", "Desça na praça e entre pela porta lateral.", "在广场下车，从侧门进去。", "Zài guǎngchǎng xià chē, cóng cèmén jìnqu.", "انزل عند الساحة وادخل من الباب الجانبي.", "Inzil ʿinda as-sāḥa wa-dkhul min al-bāb al-jānibī.")
        ],
        replies:[
          line("The one across from the library, right?", "La que está frente a la biblioteca, ¿verdad?", "Celle en face de la bibliothèque, c'est ça ?", "A que fica em frente à biblioteca, certo?", "是图书馆对面的那个入口，对吗？", "Shì túshūguǎn duìmiàn de nàge rùkǒu, duì ma?", "المدخل المقابل للمكتبة، صحيح؟", "Al-madkhal al-muqābil lil-maktaba, ṣaḥīḥ?"),
          line("I'll use the side door at the square.", "Entro por la puerta lateral de la plaza.", "Je prendrai la porte latérale sur la place.", "Vou usar a porta lateral na praça.", "我从广场那边的侧门进去。", "Wǒ cóng guǎngchǎng nàbian de cèmén jìnqu.", "سأدخل من الباب الجانبي عند الساحة.", "Saʾadkhul min al-bāb al-jānibī ʿinda as-sāḥa."),
          line("I'll use the main entrance on the closed street.", "Entro por la entrada principal de la calle cerrada.", "Je prendrai l'entrée principale dans la rue fermée.", "Vou usar a entrada principal na rua fechada.", "我从封路那边的正门进去。", "Wǒ cóng fēnglù nàbian de zhèngmén jìnqu.", "سأستخدم المدخل الرئيسي في الشارع المغلق.", "Saʾastakhdim al-madkhal ar-raʾīsī fī ash-shāriʿ al-mughlaq.")
        ],
        clues:[note("The library is across the street from this entrance.", "La biblioteca está al otro lado de la calle, frente a esta entrada."), note("The stop is at the square. Look for a door on the side.", "La parada está en la plaza. Busca la puerta lateral.")]
      }
    ],
    ends:[note("You walked to the museum via the bakery.", "Llegaste al museo a pie pasando por la panadería."), note("The six got you to the side entrance.", "El seis te llevó a la entrada lateral.")]
  },
  {
    id:"rain", lv:"A2", icon:"☔", title:note("A change of plans", "Cambio de planes"),
    goal:note("Make a new plan with a friend when it starts raining.", "Haz un nuevo plan con un amigo cuando empieza a llover."),
    open:line("It's raining. Shall we go somewhere indoors or meet tomorrow?", "Está lloviendo. ¿Vamos a un lugar cubierto o quedamos mañana?", "Il pleut. On se met à l'abri ou on se voit demain ?", "Está chovendo. Vamos a algum lugar coberto ou nos vemos amanhã?", "下雨了。我们去室内还是明天再见？", "Xià yǔ le. Wǒmen qù shìnèi háishi míngtiān zài jiàn?", "إنها تمطر. هل نذهب إلى مكان مغلق أم نلتقي غدا؟", "Innahā tumṭir. Hal nadhhab ilā makān mughlaq am naltaqī ghadan?"),
    paths:[
      line("Let's go somewhere indoors.", "Vamos a un lugar cubierto.", "Allons nous mettre à l'abri.", "Vamos a um lugar coberto.", "我们去室内吧。", "Wǒmen qù shìnèi ba.", "لنذهب إلى مكان مغلق.", "Linadhhab ilā makān mughlaq."),
      line("Tomorrow works better for me.", "Mañana me viene mejor.", "Demain, ça m'arrange mieux.", "Amanhã é melhor para mim.", "明天我更方便。", "Míngtiān wǒ gèng fāngbiàn.", "غدا أنسب لي.", "Ghadan ansab lī.")
    ],
    turns:[
      {
        cue:note("Accept the new time and place.", "Acepta la nueva hora y el nuevo lugar."),
        ask:[
          line("How about the cinema today at five?", "¿Qué tal ir al cine hoy a las cinco?", "On va au cinéma aujourd'hui à cinq heures ?", "Que tal ir ao cinema hoje às cinco?", "今天五点去电影院怎么样？", "Jīntiān wǔ diǎn qù diànyǐngyuàn zěnmeyàng?", "ما رأيك في الذهاب إلى السينما اليوم في الخامسة؟", "Mā raʾyuka fī adh-dhahāb ilā as-sīnimā al-yawm fī al-khāmisa?"),
          line("Shall we meet in the park tomorrow at ten?", "¿Nos vemos mañana en el parque a las diez?", "On se voit demain au parc à dix heures ?", "A gente se encontra amanhã no parque às dez?", "明天十点在公园见，好吗？", "Míngtiān shí diǎn zài gōngyuán jiàn, hǎo ma?", "هل نلتقي غدا في الحديقة في العاشرة؟", "Hal naltaqī ghadan fī al-ḥadīqa fī al-ʿāshira?")
        ],
        replies:[
          line("Great, see you at the cinema at five.", "Perfecto, nos vemos en el cine a las cinco.", "Parfait, à cinq heures au cinéma.", "Ótimo, até as cinco no cinema.", "好，五点电影院见。", "Hǎo, wǔ diǎn diànyǐngyuàn jiàn.", "حسنا، نلتقي في السينما في الخامسة.", "Ḥasanan, naltaqī fī as-sīnimā fī al-khāmisa."),
          line("Great, tomorrow at ten in the park.", "Perfecto, mañana a las diez en el parque.", "Parfait, demain à dix heures au parc.", "Ótimo, amanhã às dez no parque.", "好，明天十点公园见。", "Hǎo, míngtiān shí diǎn gōngyuán jiàn.", "حسنا، غدا في العاشرة في الحديقة.", "Ḥasanan, ghadan fī al-ʿāshira fī al-ḥadīqa."),
          line("See you tomorrow at five at the cinema.", "Nos vemos mañana a las cinco en el cine.", "À demain à cinq heures au cinéma.", "Até amanhã às cinco no cinema.", "明天五点电影院见。", "Míngtiān wǔ diǎn diànyǐngyuàn jiàn.", "نلتقي غدا في الخامسة في السينما.", "Naltaqī ghadan fī al-khāmisa fī as-sīnimā.")
        ],
        clues:[note("The movie is today at five.", "La película es hoy a las cinco."), note("The park visit moves to tomorrow at ten.", "La visita al parque pasa a mañana a las diez.")]
      },
      {
        cue:note("Offer to take care of the missing item.", "Ofrécete a conseguir lo que falta."),
        ask:[
          line("I have the tickets, but we still need snacks.", "Tengo las entradas, pero nos falta algo para picar.", "J'ai les billets, mais il nous manque de quoi grignoter.", "Já tenho os ingressos, mas ainda faltam os lanches.", "我买好票了，还差零食。", "Wǒ mǎi hǎo piào le, hái chà língshí.", "معي التذاكر، لكننا ما زلنا بحاجة إلى وجبات خفيفة.", "Maʿī at-tadhākir, lākinnanā mā zilnā biḥāja ilā wajabāt khafīfa."),
          line("I have the food. Can you bring something to sit on?", "Tengo la comida. ¿Puedes traer algo para sentarnos?", "J'ai de quoi manger. Tu peux apporter de quoi s'asseoir ?", "Já tenho a comida. Pode trazer algo para a gente sentar?", "吃的我准备好了。你能带点东西让我们坐吗？", "Chī de wǒ zhǔnbèi hǎo le. Nǐ néng dài diǎn dōngxi ràng wǒmen zuò ma?", "أحضرت الطعام. هل يمكنك إحضار شيء نجلس عليه؟", "Aḥḍartu aṭ-ṭaʿām. Hal yumkinuka iḥḍār shayʾ najlis ʿalayh?")
        ],
        replies:[
          line("I'll buy some popcorn.", "Voy a comprar palomitas.", "Je vais acheter du pop-corn.", "Vou comprar pipoca.", "我去买爆米花。", "Wǒ qù mǎi bàomǐhuā.", "سأشتري بعض الفشار.", "Saʾashtarī baʿḍ al-fushār."),
          line("I'll bring a blanket.", "Llevaré una manta.", "J'apporterai une couverture.", "Vou levar uma manta.", "我带一条毯子。", "Wǒ dài yì tiáo tǎnzi.", "سأحضر بطانية.", "Saʾuḥḍir baṭṭāniyya."),
          line("I'll buy the tickets.", "Compraré las entradas.", "J'achèterai les billets.", "Vou comprar os ingressos.", "我去买票。", "Wǒ qù mǎi piào.", "سأشتري التذاكر.", "Saʾashtarī at-tadhākir.")
        ],
        clues:[note("Your friend has tickets. Offer a snack.", "Tu amigo ya tiene entradas. Ofrece algo de comer."), note("Food is covered. You need something to sit on.", "Ya hay comida. Hace falta algo para sentarse.")]
      }
    ],
    ends:[note("You sorted out movie night and snacks.", "Organizaste la salida al cine con palomitas."), note("Tomorrow's picnic is back on.", "El pícnic de mañana sigue en pie.")]
  },
  {
    id:"delivery", lv:"B1", icon:"📦", title:note("A missed delivery", "Una entrega pendiente"),
    goal:note("Arrange to get a parcel after missing the courier.", "Organiza la entrega de un paquete que no pudiste recibir."),
    open:line("We missed you yesterday. How would you like to get your parcel?", "Ayer no estaba en casa. ¿Cómo prefiere recibir el paquete?", "Vous étiez absent hier. Comment souhaitez-vous recevoir votre colis ?", "Você não estava em casa ontem. Como prefere receber a encomenda?", "昨天您不在家。您想怎么收包裹？", "Zuótiān nín bú zài jiā. Nín xiǎng zěnme shōu bāoguǒ?", "لم تكن في البيت أمس. كيف تفضل استلام الطرد؟", "Lam takun fī al-bayt ams. Kayfa tufaḍḍil istilām aṭ-ṭard?"),
    paths:[
      line("Could you try delivering it again?", "¿Podrían volver a entregarlo en casa?", "Pourriez-vous repasser chez moi ?", "Poderiam tentar entregar de novo?", "能再送一次吗？", "Néng zài sòng yí cì ma?", "هل يمكنكم توصيله مرة أخرى؟", "Hal yumkinukum tawṣīluhu marra ukhrā?"),
      line("I'd rather pick it up myself.", "Prefiero pasar a recogerlo.", "Je préfère venir le chercher.", "Prefiro ir buscar a encomenda.", "我想自己去取。", "Wǒ xiǎng zìjǐ qù qǔ.", "أفضل أن أستلمه بنفسي.", "Ufaḍḍil an astalimahu binafsī.")
    ],
    turns:[
      {
        cue:note("Choose a time that fits the available hours.", "Elige una hora dentro del horario disponible."),
        ask:[
          line("Tomorrow we can only come between two and five in the afternoon.", "Mañana solo podemos ir entre las dos y las cinco de la tarde.", "Demain, nous pouvons seulement passer entre quatorze et dix-sept heures.", "Amanhã só podemos passar entre as duas e as cinco da tarde.", "明天我们只能在下午两点到五点之间送到。", "Míngtiān wǒmen zhǐ néng zài xiàwǔ liǎng diǎn dào wǔ diǎn zhījiān sòng dào.", "غدا لا يمكننا التوصيل إلا بين الثانية والخامسة بعد الظهر.", "Ghadan lā yumkinunā at-tawṣīl illā bayna ath-thāniya wa-l-khāmisa baʿda aẓ-ẓuhr."),
          line("Tomorrow the pickup desk opens at nine and closes at noon.", "Mañana el punto de recogida abre a las nueve y cierra al mediodía.", "Demain, le point de retrait ouvre à neuf heures et ferme à midi.", "Amanhã o ponto de retirada abre às nove e fecha ao meio-dia.", "明天取件处早上九点开门，中午十二点关门。", "Míngtiān qǔjiànchù zǎoshang jiǔ diǎn kāimén, zhōngwǔ shí'èr diǎn guānmén.", "يفتح مركز الاستلام غدا في التاسعة صباحا ويغلق عند الظهر.", "Yaftaḥ markaz al-istilām ghadan fī at-tāsiʿa ṣabāḥan wa-yughliq ʿinda aẓ-ẓuhr.")
        ],
        replies:[
          line("Tomorrow at four in the afternoon works for me.", "Mañana a las cuatro de la tarde me viene bien.", "Demain à seize heures, ça me convient.", "Amanhã às quatro da tarde dá certo para mim.", "明天下午四点我方便。", "Míngtiān xiàwǔ sì diǎn wǒ fāngbiàn.", "غدا في الرابعة بعد الظهر يناسبني.", "Ghadan fī ar-rābiʿa baʿda aẓ-ẓuhr yunāsibunī."),
          line("How about ten tomorrow morning?", "¿Qué tal mañana a las diez de la mañana?", "Demain à dix heures du matin, ça irait ?", "Que tal amanhã às dez da manhã?", "明天上午十点怎么样？", "Míngtiān shàngwǔ shí diǎn zěnmeyàng?", "ما رأيكم في العاشرة صباح الغد؟", "Mā raʾyukum fī al-ʿāshira ṣabāḥ al-ghad?"),
          line("I'm only free after six in the evening.", "Solo puedo después de las seis de la tarde.", "Je suis seulement libre après dix-huit heures.", "Só posso depois das seis da tarde.", "我晚上六点以后才有空。", "Wǒ wǎnshang liù diǎn yǐhòu cái yǒu kòng.", "لا أتفرغ إلا بعد السادسة مساء.", "Lā atafarragh illā baʿda as-sādisa masāʾan.")
        ],
        clues:[note("The courier can come from 2 to 5 p.m.", "El repartidor puede ir de dos a cinco de la tarde."), note("The desk is only open in the morning.", "El punto de recogida solo abre por la mañana.")]
      },
      {
        cue:note("Confirm exactly what you'll need to do.", "Confirma lo que tendrás que hacer."),
        ask:[
          line("Please sign the receipt when the courier arrives.", "Firme el comprobante cuando llegue el repartidor.", "Signez le reçu à l'arrivée du livreur.", "Assine o comprovante quando o entregador chegar.", "快递员到的时候，请在回执上签字。", "Kuàidìyuán dào de shíhou, qǐng zài huízhí shàng qiānzì.", "يرجى توقيع الإيصال عند وصول المندوب.", "Yurjā tawqīʿ al-īṣāl ʿinda wuṣūl al-mandūb."),
          line("At the desk, please show an original photo ID.", "En el mostrador, presente un documento original con foto.", "Au guichet, présentez l'original d'une pièce d'identité avec photo.", "No balcão, apresente um documento original com foto.", "请在柜台出示带照片的证件原件。", "Qǐng zài guìtái chūshì dài zhàopiàn de zhèngjiàn yuánjiàn.", "عند الشباك، يرجى إبراز وثيقة هوية أصلية تحمل صورتك.", "ʿInda ash-shubbāk, yurjā ibrāz wathīqat huwiyya aṣliyya taḥmil ṣūratak.")
        ],
        replies:[
          line("I'll sign it when the parcel arrives.", "Lo firmaré cuando llegue el paquete.", "Je le signerai à la livraison du colis.", "Vou assinar quando a encomenda chegar.", "包裹到了我就签字。", "Bāoguǒ dào le wǒ jiù qiānzì.", "سأوقعه عندما يصل الطرد.", "Saʾuwaqqiʿuhu ʿindamā yaṣil aṭ-ṭard."),
          line("I'll bring my passport with me.", "Llevaré mi pasaporte.", "J'apporterai mon passeport.", "Vou levar meu passaporte.", "我会带上护照。", "Wǒ huì dài shàng hùzhào.", "سأحضر جواز سفري معي.", "Saʾuḥḍir jawāz safarī maʿī."),
          line("I'll just leave a signed note at the door.", "Solo dejaré una nota firmada en la puerta.", "Je laisserai juste un mot signé sur la porte.", "Vou deixar só um bilhete assinado na porta.", "我只会在门口留张签了名的纸条。", "Wǒ zhǐ huì zài ménkǒu liú zhāng qiān le míng de zhǐtiáo.", "سأترك فقط ورقة موقعة على الباب.", "Saʾatruk faqaṭ waraqa muwaqqaʿa ʿalā al-bāb.")
        ],
        clues:[note("The courier needs your signature on the receipt.", "El repartidor necesita tu firma en el comprobante."), note("A passport is an original document with a photo.", "El pasaporte es un documento original con foto.")]
      }
    ],
    ends:[note("The courier will come tomorrow afternoon. You'll be home to sign for the parcel.", "La entrega será mañana por la tarde. Estarás en casa para firmar."), note("You'll collect the parcel at ten with your passport.", "Recogerás el paquete a las diez con tu pasaporte.")]
  },
  {
    id:"jacket", lv:"B1", icon:"🧥", title:note("The wrong size", "La talla equivocada"),
    goal:note("Return a jacket that's too small and agree on a solution.", "Devuelve una chaqueta que te queda pequeña y acuerda una solución."),
    open:line("The jacket is too small? What would you like to do?", "¿Le queda pequeña la chaqueta? ¿Qué prefiere hacer?", "La veste est trop petite ? Que souhaitez-vous faire ?", "A jaqueta ficou pequena? O que você prefere fazer?", "这件外套小了？您想怎么处理？", "Zhè jiàn wàitào xiǎo le? Nín xiǎng zěnme chǔlǐ?", "السترة صغيرة عليك؟ ماذا تفضل أن تفعل؟", "As-sutra ṣaghīra ʿalayk? Mādhā tufaḍḍil an tafʿal?"),
    paths:[
      line("I'd like to exchange it for a larger size.", "Quisiera cambiarla por una talla más grande.", "Je voudrais l'échanger contre la taille au-dessus.", "Queria trocar por um tamanho maior.", "我想换大一号的。", "Wǒ xiǎng huàn dà yí hào de.", "أود استبدالها بأخرى أكبر مقاسا.", "Awaddu istibdālahā bi-ukhrā akbar maqāsan."),
      line("I'd prefer a refund, please.", "Preferiría que me devolvieran el dinero.", "Je préférerais un remboursement, s'il vous plaît.", "Eu preferia receber o dinheiro de volta.", "我想退货退款。", "Wǒ xiǎng tuìhuò tuìkuǎn.", "أفضل استرداد المبلغ، من فضلك.", "Ufaḍḍil istirdād al-mablagh, min faḍlik.")
    ],
    turns:[
      {
        cue:note("Accept the alternative offered.", "Acepta la alternativa que te ofrecen."),
        ask:[
          line("In the larger size we only have green left. Is that all right?", "De la talla más grande solo queda la verde. ¿Le va bien?", "Dans la taille au-dessus, il ne reste que du vert. Ça vous va ?", "No tamanho maior só sobrou a verde. Pode ser?", "大一号的只剩绿色了，可以吗？", "Dà yí hào de zhǐ shèng lǜsè le, kěyǐ ma?", "لم يبق من المقاس الأكبر إلا اللون الأخضر. هل يناسبك؟", "Lam yabqa min al-maqās al-akbar illā al-lawn al-akhḍar. Hal yunāsibuk?"),
          line("We can't give you cash. Can we put the refund back on your card?", "No podemos darle efectivo. ¿Le devolvemos el importe a su tarjeta?", "Pas de remboursement en espèces. On peut recréditer votre carte ?", "Não podemos devolver em dinheiro. Pode ser um estorno no cartão?", "我们不能退现金，退到您的银行卡里可以吗？", "Wǒmen bù néng tuì xiànjīn, tuì dào nín de yínhángkǎ lǐ kěyǐ ma?", "لا يمكننا رد المبلغ نقدا. هل نعيده إلى بطاقتك؟", "Lā yumkinunā radd al-mablagh naqdan. Hal nuʿīduhu ilā biṭāqatik?")
        ],
        replies:[
          line("Yes, I'll take the green one.", "Sí, me llevo la verde.", "Oui, je prends la verte.", "Sim, vou levar a verde.", "可以，我就要绿色的。", "Kěyǐ, wǒ jiù yào lǜsè de.", "نعم، سآخذ الخضراء.", "Naʿam, saʾākhudh al-khaḍrāʾ."),
          line("Yes, a refund to my card is fine.", "Sí, está bien que me lo devuelvan a la tarjeta.", "Oui, un remboursement sur ma carte me convient.", "Sim, pode fazer o estorno no cartão.", "可以，退到卡里就行。", "Kěyǐ, tuì dào kǎ lǐ jiù xíng.", "نعم، لا مانع من إعادته إلى بطاقتي.", "Naʿam, lā māniʿ min iʿādatihi ilā biṭāqatī."),
          line("I'd rather have store credit instead.", "Preferiría un vale para la tienda.", "Je préférerais un avoir.", "Prefiro um vale para usar na loja.", "我更想要购物券。", "Wǒ gèng xiǎng yào gòuwùquàn.", "أفضل الحصول على قسيمة شراء.", "Ufaḍḍil al-ḥuṣūl ʿalā qasīmat shirāʾ.")
        ],
        clues:[note("Only one color is available in your size.", "Solo queda un color en tu talla."), note("They offered to return the money to your card.", "Te han ofrecido devolver el importe a la tarjeta.")]
      },
      {
        cue:note("Confirm how long you'll need to wait.", "Confirma cuánto tendrás que esperar."),
        ask:[
          line("I'll bring it from the stockroom. It'll take about five minutes.", "Voy a buscarla al almacén. Tardaré unos cinco minutos.", "Je vais la chercher en réserve. J'en ai pour cinq minutes.", "Vou buscar no estoque. Leva uns cinco minutos.", "我去库房拿，大概要五分钟。", "Wǒ qù kùfáng ná, dàgài yào wǔ fēnzhōng.", "سأحضرها من المخزن. سيستغرق الأمر نحو خمس دقائق.", "Saʾuḥḍiruhā min al-makhzan. Sayastaghriq al-amr naḥwa khams daqāʾiq."),
          line("The money should appear in your account within five working days.", "El dinero debería llegar a su cuenta en un máximo de cinco días hábiles.", "La somme devrait arriver sur votre compte sous cinq jours ouvrés.", "O valor deve aparecer na sua conta em até cinco dias úteis.", "款项会在五个工作日内到账。", "Kuǎnxiàng huì zài wǔ ge gōngzuòrì nèi dào zhàng.", "من المفترض أن يصل المبلغ إلى حسابك خلال خمسة أيام عمل.", "Min al-muftaraḍ an yaṣil al-mablagh ilā ḥisābik khilāla khamsat ayyām ʿamal.")
        ],
        replies:[
          line("I can wait here for five minutes.", "Puedo esperar aquí cinco minutos.", "Je peux attendre cinq minutes ici.", "Posso esperar cinco minutos aqui.", "我可以在这儿等五分钟。", "Wǒ kěyǐ zài zhèr děng wǔ fēnzhōng.", "يمكنني الانتظار هنا خمس دقائق.", "Yumkinunī al-intiẓār hunā khams daqāʾiq."),
          line("So it could take up to five working days?", "¿Entonces podría tardar hasta cinco días hábiles?", "Donc ça peut prendre jusqu'à cinq jours ouvrés ?", "Então pode levar até cinco dias úteis?", "也就是说，最多要五个工作日？", "Yě jiù shì shuō, zuìduō yào wǔ ge gōngzuòrì?", "إذن قد يستغرق الأمر خمسة أيام عمل كحد أقصى؟", "Idhan qad yastaghriq al-amr khamsat ayyām ʿamal kaḥadd aqṣā?"),
          line("So it'll be ready in exactly five hours?", "¿Entonces estará listo dentro de cinco horas exactas?", "Donc ce sera prêt dans exactement cinq heures ?", "Então vai ficar pronto em exatamente cinco horas?", "那正好五个小时以后就行了？", "Nà zhènghǎo wǔ ge xiǎoshí yǐhòu jiù xíng le?", "إذن سيكون جاهزا بعد خمس ساعات بالضبط؟", "Idhan sayakūn jāhizan baʿda khams sāʿāt biḍ-ḍabṭ?")
        ],
        clues:[note("The wait is measured in minutes.", "La espera se mide en minutos."), note("The estimate is in working days. It could take less time.", "El plazo se expresa en días hábiles. Podría tardar menos.")]
      }
    ],
    ends:[note("The green jacket fits. You leave wearing it.", "La chaqueta verde te queda bien. Sales con ella puesta."), note("Your refund is on its way. You know when to check.", "El reembolso está en trámite y sabes cuándo revisarlo.")]
  },
  {
    id:"bill", lv:"B2", icon:"🧾", title:note("Something on the bill", "Un error en la cuenta"),
    goal:note("Clear up a restaurant charge politely before you pay.", "Aclara con cortesía un cobro en el restaurante antes de pagar."),
    open:line("You mentioned a discrepancy on the bill. Could you be more specific?", "Me comentó que hay una discrepancia en la cuenta. ¿Podría darme más detalles?", "Vous m'avez signalé une erreur sur l'addition. Pourriez-vous préciser ?", "Você mencionou uma diferença na conta. Poderia explicar melhor?", "您说账单有出入，能具体说说吗？", "Nín shuō zhàngdān yǒu chūrù, néng jùtǐ shuōshuo ma?", "ذكرت أن هناك خطأ في الفاتورة. هل يمكنك توضيح الأمر؟", "Dhakarta anna hunāka khaṭaʾ fī al-fātūra. Hal yumkinuka tawḍīḥ al-amr?"),
    paths:[
      line("Unless I'm mistaken, we've been charged twice for the same dish.", "Si no me equivoco, nos han cobrado dos veces el mismo plato.", "Sauf erreur de ma part, on nous a facturé deux fois le même plat.", "Se não me engano, cobraram duas vezes pelo mesmo prato.", "如果我没弄错，这道菜算了两次。", "Rúguǒ wǒ méi nòngcuò, zhè dào cài suàn le liǎng cì.", "إن لم أكن مخطئا، فقد حُسب ثمن الطبق نفسه مرتين.", "In lam akun mukhṭiʾan, faqad ḥusiba thaman aṭ-ṭabaq nafsihi marratayn."),
      line("I was under the impression that dessert was included in the set menu.", "Tenía entendido que el menú incluía el postre.", "Il me semblait que le dessert était compris dans la formule.", "Pelo que entendi, a sobremesa estava incluída no menu fixo.", "我原以为套餐里包含甜点。", "Wǒ yuán yǐwéi tàocān lǐ bāohán tiándiǎn.", "كنت أظن أن الوجبة تشمل الحلوى.", "Kuntu aẓunn anna al-wajba tashmal al-ḥalwā.")
    ],
    turns:[
      {
        cue:note("You shared a single main course and had the fruit. Explain why the charge may be wrong.", "Compartieron un solo plato principal y tomaron fruta. Explica por qué podría haber un error."),
        ask:[
          line("The kitchen sent out two plates, so we counted two portions.", "De la cocina salieron dos platos, así que contamos dos raciones.", "Deux assiettes sont sorties de cuisine, on a donc compté deux portions.", "Saíram dois pratos da cozinha, por isso contamos duas porções.", "厨房端出了两个盘子，所以我们算了两份。", "Chúfáng duānchū le liǎng ge pánzi, suǒyǐ wǒmen suàn le liǎng fèn.", "خرج من المطبخ طبقان، لذلك حسبنا حصتين.", "Kharaja min al-maṭbakh ṭabaqān, lidhālika ḥasabnā ḥiṣṣatayn."),
          line("Only the fruit is included. There's a supplement for the cake.", "Solo se incluye la fruta. La tarta lleva suplemento.", "Seuls les fruits sont compris. Il y a un supplément pour le gâteau.", "Só a fruta está incluída. O bolo tem um custo extra.", "套餐只含水果，蛋糕要另外收费。", "Tàocān zhǐ hán shuǐguǒ, dàngāo yào lìngwài shōufèi.", "الفاكهة وحدها مشمولة. أما الكعكة فعليها رسوم إضافية.", "Al-fākiha waḥdahā mashmūla. Ammā al-kaʿka faʿalayhā rusūm iḍāfiyya.")
        ],
        replies:[
          line("We asked for one portion to be split between two plates.", "Pedimos que nos repartieran una sola ración en dos platos.", "Nous avions demandé de répartir une seule portion sur deux assiettes.", "Pedimos que dividissem uma única porção em dois pratos.", "我们请人把一份菜分装在两个盘子里。", "Wǒmen qǐng rén bǎ yí fèn cài fēnzhuāng zài liǎng ge pánzi lǐ.", "طلبنا تقسيم حصة واحدة على طبقين.", "Ṭalabnā taqsīm ḥiṣṣa wāḥida ʿalā ṭabaqayn."),
          line("That's precisely why we chose the fruit instead of the cake.", "Precisamente por eso elegimos la fruta en lugar de la tarta.", "C'est justement pour cela que nous avons choisi les fruits plutôt que le gâteau.", "Foi justamente por isso que escolhemos a fruta em vez do bolo.", "正因为这样，我们才选了水果，没选蛋糕。", "Zhèng yīnwèi zhèyàng, wǒmen cái xuǎn le shuǐguǒ, méi xuǎn dàngāo.", "لهذا السبب بالذات اخترنا الفاكهة بدلا من الكعكة.", "Lihādhā as-sabab bidh-dhāt ikhtarnā al-fākiha badalan min al-kaʿka."),
          line("We each ordered a separate main course and a slice of cake.", "Cada uno pidió su propio plato principal y un trozo de tarta.", "Nous avons chacun commandé un plat et une part de gâteau.", "Cada um pediu um prato principal e uma fatia de bolo.", "我们每人点了一份主菜和一块蛋糕。", "Wǒmen měirén diǎn le yí fèn zhǔcài hé yí kuài dàngāo.", "طلب كل منا طبقا رئيسيا وقطعة من الكعك.", "Ṭalaba kull minnā ṭabaqan raʾīsiyyan wa-qiṭʿa min al-kaʿk.")
        ],
        clues:[note("Two plates can hold just one order. Explain the split.", "Una sola ración puede servirse en dos platos."), note("The fruit was part of the price. You didn't order cake.", "La fruta entraba en el precio. No pidieron tarta.")]
      },
      {
        cue:note("Check the precise correction without asking for anything extra.", "Confirma la corrección exacta sin pedir nada más."),
        ask:[
          line("I'll remove the duplicate portion. The original portion still stands.", "Voy a quitar la ración duplicada. La primera se mantiene.", "Je retire la portion en double. La première reste sur l'addition.", "Vou retirar a porção duplicada. A primeira continua na conta.", "我会把多算的那份去掉，原来那份照算。", "Wǒ huì bǎ duō suàn de nà fèn qùdiào, yuánlái nà fèn zhàosuàn.", "سأحذف الحصة المكررة وستبقى الحصة الأولى في الفاتورة.", "Saʾaḥdhif al-ḥiṣṣa al-mukarrara wa-satabqā al-ḥiṣṣa al-ūlā fī al-fātūra."),
          line("I'll take off the dessert supplement and leave the set menu price unchanged.", "Quitaré el suplemento del postre sin cambiar el precio del menú.", "J'enlève le supplément pour le dessert sans modifier le prix de la formule.", "Vou tirar o adicional da sobremesa e manter o preço do menu fixo.", "我会取消甜点的附加费，套餐价格不变。", "Wǒ huì qǔxiāo tiándiǎn de fùjiāfèi, tàocān jiàgé bú biàn.", "سألغي رسوم الحلوى الإضافية دون تغيير سعر الوجبة.", "Saʾulghī rusūm al-ḥalwā al-iḍāfiyya dūna taghyīr siʿr al-wajba.")
        ],
        replies:[
          line("So we'll pay for just one portion, correct?", "Entonces pagamos una sola ración, ¿verdad?", "Nous ne paierons donc qu'une portion, c'est bien ça ?", "Então só vamos pagar por uma porção, certo?", "也就是说，我们只付一份的钱，对吗？", "Yě jiù shì shuō, wǒmen zhǐ fù yí fèn de qián, duì ma?", "إذن سندفع ثمن حصة واحدة فقط، صحيح؟", "Idhan sanadfaʿ thaman ḥiṣṣa wāḥida faqaṭ, ṣaḥīḥ?"),
          line("So the set price covers dessert with no extra charge?", "¿Entonces el precio del menú cubre el postre sin ningún recargo?", "Le prix de la formule comprend donc le dessert sans supplément ?", "Então o preço do menu cobre a sobremesa sem nenhum acréscimo?", "那套餐里的甜点就不用另付钱了，对吧？", "Nà tàocān lǐ de tiándiǎn jiù bú yòng lìng fù qián le, duì ba?", "إذن يشمل سعر الوجبة الحلوى بلا رسوم إضافية؟", "Idhan yashmal siʿr al-wajba al-ḥalwā bilā rusūm iḍāfiyya?"),
          line("Could you waive the entire bill as well?", "¿Podría perdonarnos también el importe total de la cuenta?", "Pourriez-vous aussi nous offrir tout le repas ?", "Poderia também dispensar o pagamento da conta inteira?", "能不能把整单也免了？", "Néng bu néng bǎ zhěng dān yě miǎn le?", "هل يمكنكم أيضا إعفاؤنا من كامل الفاتورة؟", "Hal yumkinukum ayḍan iʿfāʾunā min kāmil al-fātūra?")
        ],
        clues:[note("The second portion is the only item being removed.", "Solo van a quitar la segunda ración."), note("The advertised set price stays the same. The surcharge disappears.", "Se mantiene el precio anunciado del menú y se elimina el recargo.")]
      }
    ],
    ends:[note("The corrected bill shows one portion shared between two people.", "La cuenta corregida muestra una ración compartida entre dos personas."), note("The fruit is included and the extra charge is gone.", "La fruta está incluida y ya no hay recargo.")]
  },
  {
    id:"club", lv:"B2", icon:"📚", title:note("A room for the book club", "Una sala para el club de lectura"),
    goal:note("Find a compromise when the library cancels your book club's Saturday reservation.", "Busca un acuerdo cuando la biblioteca cancela la reserva del sábado para tu club de lectura."),
    open:line("The room is closed for repairs this Saturday. What matters most to your group?", "La sala estará cerrada por obras este sábado. ¿Qué es lo más importante para su grupo?", "La salle sera fermée pour travaux ce samedi. Quelle est la priorité de votre groupe ?", "A sala estará fechada para obras neste sábado. Qual é a prioridade do grupo?", "这周六活动室要维修。你们最在意的是什么？", "Zhè zhōuliù huódòngshì yào wéixiū. Nǐmen zuì zàiyì de shì shénme?", "ستغلق القاعة للصيانة هذا السبت. ما الأهم بالنسبة إلى مجموعتكم؟", "Satughlaq al-qāʿa liṣ-ṣiyāna hādhā as-sabt. Mā al-ahamm bin-nisba ilā majmūʿatikum?"),
    paths:[
      line("We can change venues as long as we keep the date.", "Podemos cambiar de lugar siempre que mantengamos la fecha.", "On peut changer de lieu à condition de garder la même date.", "Podemos mudar de local desde que a data seja mantida.", "只要日期不变，我们可以换地方。", "Zhǐyào rìqī bú biàn, wǒmen kěyǐ huàn dìfang.", "يمكننا تغيير المكان بشرط أن يبقى الموعد كما هو.", "Yumkinunā taghyīr al-makān bisharṭ an yabqā al-mawʿid kamā huwa."),
      line("We'd be willing to postpone if we could keep the same room.", "Estaríamos dispuestos a aplazar la reunión si pudiéramos conservar la misma sala.", "On serait prêts à reporter la réunion si on pouvait garder la même salle.", "Podemos adiar a reunião se der para manter a mesma sala.", "如果还能用原来的活动室，我们愿意延期。", "Rúguǒ hái néng yòng yuánlái de huódòngshì, wǒmen yuànyì yánqī.", "نحن على استعداد للتأجيل إذا أمكننا استخدام القاعة نفسها.", "Naḥnu ʿalā istiʿdād lit-taʾjīl idhā amkananā istikhdām al-qāʿa nafsihā.")
    ],
    turns:[
      {
        cue:note("Accept the offer and acknowledge its condition.", "Acepta la propuesta y reconoce la condición."),
        ask:[
          line("The branch across town is free this Saturday provided you finish by noon.", "La otra sucursal está libre este sábado siempre que terminen antes del mediodía.", "L'autre bibliothèque est libre ce samedi à condition de finir avant midi.", "A outra unidade está livre neste sábado, desde que terminem até o meio-dia.", "只要中午十二点前结束，城另一头的分馆这周六就有空。", "Zhǐyào zhōngwǔ shí'èr diǎn qián jiéshù, chéng lìng yì tóu de fēnguǎn zhè zhōuliù jiù yǒu kòng.", "الفرع الآخر متاح هذا السبت بشرط أن تنتهوا قبل الظهر.", "Al-farʿ al-ākhar mutāḥ hādhā as-sabt bisharṭ an tantahū qabla aẓ-ẓuhr."),
          line("We could reserve this room for the following Saturday, but only in the afternoon.", "Podríamos reservar esta sala para el sábado siguiente, pero solo por la tarde.", "On pourrait réserver cette salle pour le samedi suivant, mais uniquement l'après-midi.", "Podemos reservar esta sala para o sábado seguinte, mas só à tarde.", "可以给你们预留下周六的这间活动室，但只有下午有空。", "Kěyǐ gěi nǐmen yùliú xià zhōuliù de zhè jiān huódòngshì, dàn zhǐ yǒu xiàwǔ yǒu kòng.", "يمكننا حجز هذه القاعة للسبت التالي، ولكن بعد الظهر فقط.", "Yumkinunā ḥajz hādhihi al-qāʿa lis-sabt at-tālī, wa-lākin baʿda aẓ-ẓuhr faqaṭ.")
        ],
        replies:[
          line("We'll meet at the other branch and wrap up by eleven thirty.", "Nos reuniremos en la otra sucursal y terminaremos a las once y media.", "On se retrouvera dans l'autre bibliothèque et on finira à onze heures et demie.", "Vamos nos reunir na outra unidade e terminar às onze e meia.", "我们去分馆，十一点半就结束。", "Wǒmen qù fēnguǎn, shíyī diǎn bàn jiù jiéshù.", "سنجتمع في الفرع الآخر وننتهي في الحادية عشرة والنصف.", "Sanajtamiʿ fī al-farʿ al-ākhar wa-nantahī fī al-ḥādiya ʿashra wa-n-niṣf."),
          line("We'll put it off a week and meet here at three in the afternoon.", "Lo aplazamos una semana y nos reunimos aquí a las tres de la tarde.", "On décale d'une semaine et on se retrouve ici à quinze heures.", "Vamos adiar uma semana e nos reunir aqui às três da tarde.", "那就推迟一周，下午三点在这里见。", "Nà jiù tuīchí yì zhōu, xiàwǔ sān diǎn zài zhèlǐ jiàn.", "سنؤجل اللقاء أسبوعا ونجتمع هنا في الثالثة بعد الظهر.", "Sanuʾajjil al-liqāʾ usbūʿan wa-najtamiʿ hunā fī ath-thālitha baʿda aẓ-ẓuhr."),
          line("Then let's keep our original booking here this Saturday.", "Entonces mantengamos la reserva original aquí este sábado.", "Alors gardons notre réservation initiale ici ce samedi.", "Então vamos manter a reserva original aqui neste sábado.", "那就保留这周六在这里的原定预约吧。", "Nà jiù bǎoliú zhè zhōuliù zài zhèlǐ de yuándìng yùyuē ba.", "فلنحتفظ إذن بحجزنا الأصلي هنا هذا السبت.", "Falnaḥtafiẓ idhan biḥajzinā al-aṣlī hunā hādhā as-sabt.")
        ],
        clues:[note("Keep this Saturday. Change branches and finish before noon.", "Mantén la fecha, cambia de sucursal y termina antes del mediodía."), note("Keep the room. Move the meeting back one week and choose an afternoon time.", "Mantén la sala. Aplaza la reunión una semana y elige una hora por la tarde.")]
      },
      {
        cue:note("Agree to the next step and respect the deadline.", "Acepta el siguiente paso respetando el plazo."),
        ask:[
          line("Unless we have a head count by Thursday evening, we'll release the room.", "Si no recibimos el número de asistentes para el jueves por la tarde, liberaremos la sala.", "Sans le nombre de participants d'ici jeudi soir, on libérera la salle.", "Se não recebermos o número de participantes até quinta à noite, vamos liberar a sala.", "如果周四晚上前没有收到人数，我们就会取消预订。", "Rúguǒ zhōusì wǎnshang qián méiyǒu shōudào rénshù, wǒmen jiù huì qǔxiāo yùdìng.", "سنلغي الحجز ما لم نتلق عدد المشاركين بحلول مساء الخميس.", "Sanulghī al-ḥajz mā lam natalaqqa ʿadad al-mushārikīn biḥulūl masāʾ al-khamīs."),
          line("Please wait for our email on Friday before announcing the new date.", "Por favor, esperen nuestro correo del viernes antes de anunciar la nueva fecha.", "Attendez notre courriel de vendredi avant d'annoncer la nouvelle date.", "Por favor, aguardem nosso e-mail de sexta antes de anunciar a nova data.", "请等到周五收到我们的邮件后再公布新日期。", "Qǐng děng dào zhōuwǔ shōudào wǒmen de yóujiàn hòu zài gōngbù xīn rìqī.", "يرجى انتظار رسالتنا الإلكترونية يوم الجمعة قبل إعلان الموعد الجديد.", "Yurjā intiẓār risālatinā al-iliktrūniyya yawm al-jumʿa qabla iʿlān al-mawʿid al-jadīd.")
        ],
        replies:[
          line("I'll let you know on Wednesday how many people are coming.", "El miércoles les diré cuántas personas van a venir.", "Je vous dirai mercredi combien de personnes viendront.", "Na quarta vou avisar quantas pessoas vão participar.", "我周三告诉您有多少人来。", "Wǒ zhōusān gàosu nín yǒu duōshao rén lái.", "سأبلغكم يوم الأربعاء بعدد الحاضرين.", "Saʾublighukum yawm al-arbiʿāʾ biʿadad al-ḥāḍirīn."),
          line("I'll wait until your confirmation arrives on Friday to tell the group.", "Esperaré a que llegue su confirmación el viernes para avisar al grupo.", "J'attendrai votre confirmation de vendredi pour prévenir le groupe.", "Vou esperar a confirmação de sexta para avisar o grupo.", "等周五收到您的确认邮件，我再通知大家。", "Děng zhōuwǔ shōudào nín de quèrèn yóujiàn, wǒ zài tōngzhī dàjiā.", "سأنتظر وصول تأكيدكم يوم الجمعة ثم أبلغ المجموعة.", "Saʾantaẓir wuṣūl taʾkīdikum yawm al-jumʿa thumma ubligh al-majmūʿa."),
          line("I'll announce it on Wednesday and send the count on Friday.", "Lo anunciaré el miércoles y enviaré la cifra el viernes.", "Je l'annoncerai mercredi et j'enverrai le nombre vendredi.", "Vou anunciar na quarta e enviar o número na sexta.", "我周三公布消息，周五再报人数。", "Wǒ zhōusān gōngbù xiāoxi, zhōuwǔ zài bào rénshù.", "سأعلن الموعد يوم الأربعاء وأرسل العدد يوم الجمعة.", "Saʾuʿlin al-mawʿid yawm al-arbiʿāʾ wa-ursil al-ʿadad yawm al-jumʿa.")
        ],
        clues:[note("They need the attendance figure before Thursday evening.", "Necesitan la cifra de asistentes antes del jueves por la tarde."), note("The group's announcement has to come after the email.", "El aviso al grupo debe esperar hasta que llegue el correo.")]
      }
    ],
    ends:[note("Your club keeps its Saturday meeting at a different library.", "El club mantiene la reunión del sábado en otra biblioteca."), note("You kept your usual room and agreed to wait for confirmation.", "Conservaste la sala habitual y acordaste esperar la confirmación.")]
  }
  ];
})();
