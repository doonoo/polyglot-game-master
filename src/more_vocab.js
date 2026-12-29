/* ===================== More words for B1 and B2 (3.9.2) =====================
   Emmanuel: "just add more content for b1 b2". Things you can point at, because most B1 / B2 vocab is abstract and
   Odd One Out had little to work with. One table for every course; vocab only, no lessons or sentences.
   A topic = [level, id, emoji, names {en, es, fr, pt, zh, ar}, rows]. A row = en ; es ; fr ; pt ; zh~pinyin ; ar~reading,
   with | between alternatives. Spanish / English go into VOCAB here, langmodes.js and ennative.js add the other
   languages (a word their course already teaches is left out there). Names also need the labels in src/ui/*.json. */
const MORE_VOCAB = [
["B1", "mv_animals", "🐘", {en:"Farm and zoo animals", es:"Animales de granja y zoológico", fr:"Animaux de la ferme et du zoo", pt:"Animais da fazenda e do zoológico", zh:"农场和动物园的动物", ar:"حيوانات المزرعة وحديقة الحيوان"}, `
lion;el león;le lion;o leão;狮子~shīzi;أسد~asad
monkey;el mono|el chango;le singe;o macaco;猴子~hóuzi;قرد~qird
snake;la serpiente|la culebra;le serpent;a cobra|a serpente;蛇~shé;ثعبان|أفعى~thuʿbān
rabbit;el conejo;le lapin;o coelho;兔子~tùzi;أرنب~arnab
sheep;la oveja;le mouton;a ovelha;绵羊~miányáng;خروف~kharūf
pig;el cerdo|el chancho|el puerco;le cochon;o porco;猪~zhū;خنزير~khinzīr
duck;el pato;le canard;o pato;鸭子~yāzi;بطة~baṭṭa
elephant;el elefante;l'éléphant;o elefante;大象~dàxiàng;فيل~fīl`],
["B1", "mv_market", "🍋", {en:"At the market", es:"En el mercado", fr:"Au marché", pt:"Na feira", zh:"在菜市场", ar:"في سوق الخضار"}, `
mushroom;el champiñón|la seta|el hongo;le champignon;o cogumelo;蘑菇~mógu;فطر~fuṭr
lettuce;la lechuga;la laitue|la salade;a alface;生菜~shēngcài;خس~khass
cucumber;el pepino;le concombre;o pepino;黄瓜~huángguā;خيار~khiyār
lemon;el limón;le citron;o limão;柠檬~níngméng;ليمون~laymūn
peach;el melocotón|el durazno;la pêche;o pêssego;桃子~táozi;خوخ|دراق~khawkh
pear;la pera;la poire;a pera;梨~lí;كمثرى|إجاص~kummathrā
shrimp|prawn;el camarón|la gamba;la crevette;o camarão;虾~xiā;روبيان|جمبري~rūbyān
corn|maize;el maíz;le maïs;o milho;玉米~yùmǐ;ذرة~dhura`],
["B1", "mv_tools", "🔨", {en:"Tools", es:"Herramientas", fr:"Outils", pt:"Ferramentas", zh:"工具", ar:"الأدوات"}, `
hammer;el martillo;le marteau;o martelo;锤子~chuízi;مطرقة~miṭraqa
nail;el clavo;le clou;o prego;钉子~dīngzi;مسمار~mismār
screwdriver;el destornillador|el desarmador;le tournevis;a chave de fenda;螺丝刀~luósīdāo;مفك~mifakk
screw;el tornillo;la vis;o parafuso;螺丝~luósī;برغي~burghī
drill;el taladro;la perceuse;a furadeira;电钻~diànzuàn;مثقاب~mithqāb
saw;la sierra|el serrucho;la scie;a serra|o serrote;锯子~jùzi;منشار~minshār
shovel;la pala;la pelle;a pá;铲子~chǎnzi;مجرفة~mijrafa
axe|ax;el hacha;la hache;o machado;斧头|斧子~fǔtóu;فأس~faʾs`],
["B1", "mv_music", "🎺", {en:"Musical instruments", es:"Instrumentos musicales", fr:"Instruments de musique", pt:"Instrumentos musicais", zh:"乐器", ar:"الآلات الموسيقية"}, `
piano;el piano;le piano;o piano;钢琴~gāngqín;بيانو~biyānū
violin;el violín;le violon;o violino;小提琴~xiǎotíqín;كمان~kamān
drum;el tambor;le tambour;o tambor;鼓~gǔ;طبل~ṭabl
flute;la flauta;la flûte;a flauta;长笛~chángdí;ناي~nāy
trumpet;la trompeta;la trompette;o trompete;小号~xiǎohào;بوق~būq
harp;el arpa;la harpe;a harpa;竖琴~shùqín;قيثارة~qīthāra
accordion;el acordeón;l'accordéon;o acordeão|a sanfona;手风琴~shǒufēngqín;أكورديون~akūrdiyūn
saxophone;el saxofón;le saxophone;o saxofone;萨克斯~sàkèsī;ساكسفون~sāksafūn`],
["B1", "mv_furniture", "🛋️", {en:"Furniture and appliances", es:"Muebles y electrodomésticos", fr:"Meubles et électroménager", pt:"Móveis e eletrodomésticos", zh:"家具和电器", ar:"الأثاث والأجهزة المنزلية"}, `
sofa|couch;el sofá;le canapé;o sofá;沙发~shāfā;أريكة|كنبة~arīka
armchair;el sillón;le fauteuil;a poltrona;扶手椅~fúshǒuyǐ;كرسي بذراعين~kursī bi-dhirāʿayn
carpet|rug;la alfombra;le tapis;o tapete;地毯~dìtǎn;سجادة~sajjāda
curtain;la cortina;le rideau;a cortina;窗帘~chuānglián;ستارة~sitāra
shelf;el estante|la repisa;l'étagère;a prateleira;架子~jiàzi;رف~raff
drawer;el cajón;le tiroir;a gaveta;抽屉~chōuti;درج~durj
refrigerator|fridge;el refrigerador|la nevera|el frigorífico|la heladera;le réfrigérateur|le frigo;a geladeira;冰箱~bīngxiāng;ثلاجة~thallāja
microwave;el microondas;le micro-ondes;o micro-ondas;微波炉~wēibōlú;ميكروويف~maykrūwayf`],
["B2", "mv_materials", "🧶", {en:"Materials", es:"Materiales", fr:"Matériaux", pt:"Materiais", zh:"材料", ar:"المواد"}, `
wood;la madera;le bois;a madeira;木头~mùtou;خشب~khashab
iron;el hierro;le fer;o ferro;铁~tiě;حديد~ḥadīd
gold;el oro;l'or;o ouro;金子|黄金~jīnzi;ذهب~dhahab
silver;la plata;l'argent;a prata;银子~yínzi;فضة~fiḍḍa
wool;la lana;la laine;a lã;羊毛~yángmáo;صوف~ṣūf
leather;el cuero;le cuir;o couro;皮革~pígé;جلد طبيعي~jild ṭabīʿī
cotton;el algodón;le coton;o algodão;棉花~miánhua;قطن~quṭn
plastic;el plástico;le plastique;o plástico;塑料~sùliào;بلاستيك~blāstīk`],
["B2", "mv_organs", "🫀", {en:"Inside the body", es:"Dentro del cuerpo", fr:"À l'intérieur du corps", pt:"Dentro do corpo", zh:"身体内部", ar:"داخل الجسم"}, `
heart;el corazón;le cœur;o coração;心脏~xīnzàng;قلب~qalb
lung;el pulmón;le poumon;o pulmão;肺~fèi;رئة~riʾa
liver;el hígado;le foie;o fígado;肝脏~gānzàng;كبد~kabid
kidney;el riñón;le rein;o rim;肾脏~shènzàng;كلية~kulya
brain;el cerebro;le cerveau;o cérebro;大脑~dànǎo;دماغ~dimāgh
skin;la piel;la peau;a pele;皮肤~pífū;بشرة~bashara
bone;el hueso;l'os;o osso;骨头~gǔtou;عظم~ʿaẓm
muscle;el músculo;le muscle;o músculo;肌肉~jīròu;عضلة~ʿaḍala`],
["B2", "mv_trades", "👷", {en:"Skilled jobs", es:"Profesiones y oficios", fr:"Métiers qualifiés", pt:"Profissões especializadas", zh:"专业职业", ar:"مهن متخصصة"}, `
carpenter;el carpintero|la carpintera;le menuisier|la menuisière|le charpentier|la charpentière;o carpinteiro|a carpinteira;木匠~mùjiang;نجار~najjār
plumber;el plomero|la plomera|el fontanero|la fontanera;le plombier|la plombière;o encanador|a encanadora;水管工~shuǐguǎngōng;سباك~sabbāk
electrician;el electricista|la electricista;l'électricien|l'électricienne;o eletricista|a eletricista;电工~diàngōng;كهربائي~kahrabāʾī
accountant;el contador|la contadora|el contable|la contable;le comptable|la comptable;o contador|a contadora;会计~kuàijì;محاسب~muḥāsib
architect;el arquitecto|la arquitecta;l'architecte;o arquiteto|a arquiteta;建筑师~jiànzhùshī;مهندس معماري~muhandis miʿmārī
hairdresser;el peluquero|la peluquera;le coiffeur|la coiffeuse;o cabeleireiro|a cabeleireira;理发师~lǐfàshī;حلاق~ḥallāq
surgeon;el cirujano|la cirujana;le chirurgien|la chirurgienne;o cirurgião|a cirurgiã;外科医生~wàikē yīshēng;جراح~jarrāḥ
translator;el traductor|la traductora;le traducteur|la traductrice;o tradutor|a tradutora;翻译~fānyì;مترجم~mutarjim`],
["B2", "mv_wild", "🐋", {en:"Wild animals", es:"Animales salvajes", fr:"Animaux sauvages", pt:"Animais selvagens", zh:"野生动物", ar:"الحيوانات البرية"}, `
shark;el tiburón;le requin;o tubarão;鲨鱼~shāyú;قرش~qirsh
whale;la ballena;la baleine;a baleia;鲸鱼~jīngyú;حوت~ḥūt
dolphin;el delfín;le dauphin;o golfinho;海豚~hǎitún;دلفين~dulfīn
octopus;el pulpo;la pieuvre|le poulpe;o polvo;章鱼~zhāngyú;أخطبوط~ukhṭubūṭ
eagle;el águila;l'aigle;a águia;老鹰~lǎoyīng;نسر|عقاب~nasr
owl;el búho|la lechuza;le hibou|la chouette;a coruja;猫头鹰~māotóuyīng;بومة~būma
wolf;el lobo;le loup;o lobo;狼~láng;ذئب~dhiʾb
bear;el oso;l'ours;o urso;熊~xióng;دب~dubb`],
["B2", "mv_land", "🏞️", {en:"Landscapes", es:"Paisajes", fr:"Paysages", pt:"Paisagens", zh:"自然景观", ar:"المناظر الطبيعية"}, `
island;la isla;l'île;a ilha;岛~dǎo;جزيرة~jazīra
lake;el lago;le lac;o lago;湖~hú;بحيرة~buḥayra
valley;el valle;la vallée;o vale;山谷~shāngǔ;وادي~wādī
cave;la cueva;la grotte;a caverna|a gruta;山洞~shāndòng;كهف~kahf
waterfall;la cascada|la catarata;la cascade|la chute d'eau;a cachoeira|a cascata;瀑布~pùbù;شلال~shallāl
hill;la colina|el cerro;la colline;a colina|o morro;小山~xiǎoshān;تل~tall
swamp;el pantano;le marécage|le marais;o pântano;沼泽~zhǎozé;مستنقع~mustanqaʿ
cliff;el acantilado;la falaise;o penhasco|a falésia;悬崖~xuányá;جرف~jurf`]
].map(([lv, cat, ico, names, rows]) => ({lv, cat, ico, names, rows:rows.trim().split("\n").map(r => {
  const [en, es, fr, pt, zh, ar] = r.split(";"), rd = s => s.split("~");
  return {en, es, fr:[fr], pt:[pt], zh:rd(zh), ar:rd(ar)};
})}));
for(const T of MORE_VOCAB){
  CATS[T.cat] = T.names;
  VOCAB[T.lv][T.cat] = T.rows.map(r => [r.es, r.en]);
}
/* The words of a level for a course that has units; has(target, meaning) = the course teaches it already */
function moreVocab(code, has){
  const out = [];
  for(const T of MORE_VOCAB) for(const r of T.rows){
    const [t, rom] = r[code]; if(has(first(t), first(r.en))) continue;
    out.push({en:r.en, cat:T.cat, lv:T.lv, [code]:rom ? `${t}|${rom}` : t});
  }
  return out;
}
