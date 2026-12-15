/* ===================== Arabic: more sentences for the thin lessons (3.2) =====================
   Four more sentences (Modern Standard Arabic) for every lesson that had only six (A1–B1 grammar units,
   every B2 unit): [english, target, transliteration (one entry per word, first reading), planted mistake].
   Pushed by unit title before langs.js runs. */
(() => {
  const M = {
  "The article ال":[
    ["The coffee is hot.","القهوة ساخنة","al-qahwa sākhina","قهوة ساخنة"],
    ["The boy is in the garden.","الولد في الحديقة","al-walad fī al-ḥadīqa","ولد في الحديقة"],
    ["the sun and the moon","الشمس والقمر","ash-shams wa-al-qamar","الشمس وقمر"],
    ["The door is open.","الباب مفتوح","al-bāb maftūḥ","باب مفتوح"]],
  "Masculine and feminine":[
    ["a big house","بيت كبير","bayt kabīr","بيت كبيرة"],
    ["This is my mother.","هذه أمي","hādhihi ummī","هذا أمي"],
    ["The car is new.","السيارة جديدة","as-sayyāra jadīda","السيارة جديد"],
    ["She is a doctor.","هي طبيبة","hiya ṭabība","هي طبيب"]],
  "Possessive endings":[
    ["my brother","أخي","akhī","الأخي"],
    ["Our city is beautiful.","مدينتنا جميلة","madīnatunā jamīla","مدينةنا جميلة"],
    ["His car is black.","سيارته سوداء","sayyāratuhu sawdāʾ","سيارةه سوداء"],
    ["Her daughter is a student.","ابنتها طالبة","ibnatuhā ṭāliba","ابنةها طالبة"]],
  "Question words":[
    ["Where is the airport?","أين المطار","ayna al-maṭār","المطار أين"],
    ["What is that?","ما ذلك","mā dhālik","ماذا ذلك"],
    ["When does the lesson start?","متى يبدأ الدرس","matā yabdaʾ ad-dars","يبدأ الدرس متى"],
    ["How many children do you have?","كم ولدا عندك|كم طفلا عندك","kam waladan ʿindak","كم أولاد عندك"]],
  "Negation: لا, ليس, لم":[
    ["I don't know the answer.","لا أعرف الجواب","lā aʿrif al-jawāb","ليس أعرف الجواب"],
    ["She isn't at home.","هي ليست في البيت|ليست في البيت","hiya laysat fī al-bayt","هي لا في البيت"],
    ["We didn't go yesterday.","لم نذهب أمس","lam nadhhab ams","لم ذهبنا أمس"],
    ["He doesn't drink coffee.","لا يشرب القهوة|هو لا يشرب القهوة","lā yashrab al-qahwa","ليس يشرب القهوة"]],
  "The future: سـ and سوف":[
    ["I will travel tomorrow.","سأسافر غدا|سوف أسافر غدا","sa-usāfir ghadan","سوف سافرت غدا"],
    ["We will eat at the restaurant.","سنأكل في المطعم|سوف نأكل في المطعم","sa-naʾkul fī al-maṭʿam","سوف أكلنا في المطعم"],
    ["She will write to you.","ستكتب لك|سوف تكتب لك","sa-taktub lak","سوف كتبت لك"],
    ["They will come next week.","سيأتون الأسبوع القادم|سوف يأتون الأسبوع القادم","sa-yaʾtūn al-usbūʿ al-qādim","سوف أتوا الأسبوع القادم"]],
  "Noun and adjective":[
    ["the old city","المدينة القديمة","al-madīna al-qadīma","المدينة قديمة"],
    ["a red car","سيارة حمراء","sayyāra ḥamrāʾ","حمراء سيارة"],
    ["the new student","الطالب الجديد","aṭ-ṭālib al-jadīd","الطالب جديد"],
    ["a beautiful garden","حديقة جميلة","ḥadīqa jamīla","حديقة جميل"]],
  "Plurals: ـون and ـات":[
    ["The engineers are here.","المهندسون هنا","al-muhandisūn hunā","المهندسين هنا"],
    ["the female students","الطالبات","aṭ-ṭālibāt","الطالبون"],
    ["The trains are fast.","القطارات سريعة","al-qiṭārāt sarīʿa","القطارات سريعات"],
    ["The nurses (women) are busy.","الممرضات مشغولات","al-mumarriḍāt mashghūlāt","الممرضون مشغولات"]],
  "كان: was":[
    ["The film was long.","كان الفيلم طويلا","kāna al-film ṭawīlan","كانت الفيلم طويلا"],
    ["We were students.","كنا طلابا","kunnā ṭullāban","كان نحن طلابا"],
    ["She used to play tennis.","كانت تلعب التنس","kānat talʿab at-tanis","كانت يلعب التنس"],
    ["The house was empty.","كان البيت فارغا","kāna al-bayt fārighan","كان البيت فارغ"]],
  "الذي and التي: who / which":[
    ["the woman who lives here","المرأة التي تسكن هنا","al-marʾa allatī taskun hunā","المرأة الذي تسكن هنا"],
    ["the letter that I wrote","الرسالة التي كتبتها","ar-risāla allatī katabtuhā","الرسالة الذي كتبتها"],
    ["a man who works in a bank","رجل يعمل في بنك","rajul yaʿmal fī bank","رجل الذي يعمل في بنك"],
    ["The teacher who helped me is kind.","المدرس الذي ساعدني لطيف","al-mudarris alladhī sāʿadanī laṭīf","المدرس التي ساعدني لطيف"]],
  "The dual: two of something":[
    ["two cars","سيارتان","sayyāratān","اثنان سيارات"],
    ["I have two sisters.","عندي أختان","ʿindī ukhtān","عندي اثنتان أخوات"],
    ["after two days","بعد يومين","baʿd yawmayn","بعد يومان"],
    ["I read two books.","قرأت كتابين","qaraʾtu kitābayn","قرأت كتابان"]],
  "لن: will not":[
    ["I won't forget.","لن أنسى","lan ansā","سوف لن أنسى"],
    ["She won't come today.","لن تأتي اليوم","lan taʾtī al-yawm","لن أتت اليوم"],
    ["They won't win.","لن يفوزوا","lan yafūzū","لن يفوزون"],
    ["We won't wait.","لن ننتظر","lan nantaẓir","لن انتظرنا"]],
  "يجب أن: must":[
    ["You must drink water.","يجب أن تشرب الماء","yajib an tashrab al-māʾ","يجب تشرب الماء"],
    ["We must go back now.","يجب أن نرجع الآن","yajib an narjiʿ al-ān","يجب أن رجعنا الآن"],
    ["The students must study.","يجب أن يدرس الطلاب","yajib an yadrus aṭ-ṭullāb","يجب يدرس الطلاب"],
    ["They must work hard.","يجب أن يعملوا بجد","yajib an yaʿmalū bi-jidd","يجب أن يعملون بجد"]],
  "News and society":[
    ["The president announced a new law.","أعلن الرئيس قانونا جديدا","aʿlana ar-raʾīs qānūnan jadīdan","أعلنت الرئيس قانونا جديدا"],
    ["It seems that prices will rise.","يبدو أن الأسعار سترتفع","yabdū anna al-asʿār sa-tartafiʿ","يبدو أن الأسعار سوف ارتفعت"],
    ["Most citizens voted.","صوت معظم المواطنين","ṣawwata muʿẓam al-muwāṭinīn","صوت معظم المواطنون"],
    ["The government held a meeting.","عقدت الحكومة اجتماعا","ʿaqadat al-ḥukūma ijtimāʿan","عقد الحكومة اجتماعا"]],
  "The environment":[
    ["We must reduce pollution.","يجب أن نقلل التلوث|علينا أن نقلل التلوث","yajib an nuqallil at-talawwuth","يجب نقلل التلوث"],
    ["The summer has become hotter.","الصيف أصبح أكثر حرارة","aṣ-ṣayf aṣbaḥa akthar ḥarāra","الصيف أصبح أكثر حار"],
    ["Recycling protects nature.","إعادة التدوير تحمي الطبيعة","iʿādat at-tadwīr taḥmī aṭ-ṭabīʿa","إعادة التدوير يحمي الطبيعة"],
    ["The rivers are polluted.","الأنهار ملوثة","al-anhār mulawwatha","الأنهار ملوثون"]],
  "Careers and interviews":[
    ["I have been studying Arabic for two years.","أدرس العربية منذ سنتين","adrus al-ʿarabiyya mundhu sanatayn","أدرس العربية منذ اثنين سنوات"],
    ["She applied for the job.","تقدمت للوظيفة","taqaddamat lil-waẓīfa","تقدمت الوظيفة"],
    ["He resigned from the company.","استقال من الشركة","istaqāla min ash-sharika","استقال الشركة"],
    ["I have five years of experience.","عندي خبرة خمس سنوات|لدي خبرة خمس سنوات","ʿindī khibrat khams sanawāt","عندي خبرة خمسة سنوات"]],
  "Health and lifestyle":[
    ["He stopped drinking coffee.","توقف عن شرب القهوة","tawaqqafa ʿan shurb al-qahwa","توقف شرب القهوة"],
    ["I feel cold.","أشعر بالبرد","ashʿur bil-bard","أشعر البرد"],
    ["She takes care of her health.","تهتم بصحتها","tahtamm bi-ṣiḥḥatihā","تهتم صحتها"],
    ["Walking is good for the heart.","المشي مفيد للقلب","al-mashy mufīd lil-qalb","المشي مفيدة للقلب"]],
  "Science and technology":[
    ["This program allows translation.","يسمح هذا البرنامج بالترجمة","yasmaḥ hādhā al-barnāmaj bit-tarjama","يسمح هذا البرنامج الترجمة"],
    ["A new medicine was discovered.","تم اكتشاف دواء جديد","tamma iktishāf dawāʾ jadīd","تم الاكتشاف دواء جديد"],
    ["The scientists published the results.","نشر العلماء النتائج","nashara al-ʿulamāʾ an-natāʾij","نشروا العلماء النتائج"],
    ["Computers have become faster.","الحواسيب أصبحت أسرع","al-ḥawāsīb aṣbaḥat asraʿ","الحواسيب أصبحت أكثر سريع"]],
  "Money and banking":[
    ["I borrowed money from the bank.","اقترضت مالا من البنك","iqtaraḍtu mālan min al-bank","اقترضت مالا إلى البنك"],
    ["Can you lend me ten dollars?","هل يمكنك أن تقرضني عشرة دولارات","hal yumkinuk an tuqriḍanī ʿasharat dūlārāt","هل يمكنك أن تقرضني عشرة دولار"],
    ["I save part of my salary.","أدخر جزءا من راتبي","addakhir juzʾan min rātibī","أدخر جزء من راتبي"],
    ["We spent fifteen dollars.","أنفقنا خمسة عشر دولارا","anfaqnā khamsata ʿashar dūlāran","أنفقنا خمسة عشر دولارات"]],
  "Culture and the arts":[
    ["I liked the film.","أعجبني الفيلم","aʿjabanī al-film","أعجبتني الفيلم"],
    ["I liked the song.","أعجبتني الأغنية","aʿjabatnī al-ughniya","أعجبني الأغنية"],
    ["The novel takes place in Cairo.","تدور أحداث الرواية في القاهرة","tadūr aḥdāth ar-riwāya fī al-qāhira","تدور أحداث الرواية القاهرة"],
    ["The team won the cup.","فاز الفريق بالكأس","fāza al-farīq bil-kaʾs","فاز الفريق الكأس"]],
  "لو and إذا: if":[
    ["If you come, we will go together.","إذا جئت فسنذهب معا|إذا جئت سنذهب معا","idhā jiʾta fa-sanadhhab maʿan","لو جئت سنذهب معا"],
    ["If I were rich, I would travel.","لو كنت غنيا لسافرت","law kuntu ghaniyyan la-sāfartu","إذا كنت غنيا لسافرت"],
    ["If it rains, I will stay at home.","إذا أمطرت فسأبقى في البيت|إذا أمطرت سأبقى في البيت","idhā amṭarat fa-sa-abqā fī al-bayt","إذا ستمطر سأبقى في البيت"],
    ["If you had studied, you would have passed.","لو درست لنجحت","law darasta la-najaḥta","لو درست ستنجح"]],
  "ما زال: still":[
    ["She is still asleep.","ما زالت نائمة|لا تزال نائمة","mā zālat nāʾima","ما زال نائمة"],
    ["I'm still waiting.","ما زلت أنتظر|لا أزال أنتظر","mā ziltu antaẓir","ما زال أنتظر"],
    ["We are still friends.","ما زلنا أصدقاء|لا نزال أصدقاء","mā zilnā aṣdiqāʾ","ما زال نحن أصدقاء"],
    ["The shop is still closed.","ما زال المحل مغلقا|لا يزال المحل مغلقا","mā zāla al-maḥall mughlaqan","ما زالت المحل مغلقا"]],
  "The passive with تم":[
    ["The road was closed.","تم إغلاق الطريق","tamma ighlāq aṭ-ṭarīq","تم الإغلاق الطريق"],
    ["The report was published.","تم نشر التقرير","tamma nashr at-taqrīr","تم النشر التقرير"],
    ["The car was repaired.","تم إصلاح السيارة","tamma iṣlāḥ as-sayyāra","تم الإصلاح السيارة"],
    ["The results were announced.","تم إعلان النتائج","tamma iʿlān an-natāʾij","تم الإعلان النتائج"]],
  "إن and its sisters":[
    ["I'm hungry because I didn't eat.","أنا جائع لأنني لم آكل","anā jāʾiʿ li-annanī lam ākul","أنا جائع لأن لم آكل"],
    ["He wants to help, but he is tired.","يريد أن يساعد لكنه متعب","yurīd an yusāʿid lākinnahu mutʿab","يريد أن يساعد لكنها متعب"],
    ["I think that the film is long.","أظن أن الفيلم طويل","aẓunn anna al-film ṭawīl","أظن أن الفيلم طويلة"],
    ["She is absent because she is sick.","هي غائبة لأنها مريضة","hiya ghāʾiba li-annahā marīḍa","هي غائبة لأن مريضة"]]
  };
  WL.ar.units.forEach(u => { if(M[u.t]) u.s.push(...M[u.t]); });
})();
