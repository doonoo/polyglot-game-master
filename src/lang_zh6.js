/* ===================== Mandarin: more sentences for the thin lessons (3.2) =====================
   Four more sentences for every lesson that had only six (A1–B1 grammar units, every B2 unit):
   [english, target (words split by spaces), pinyin (one entry per word, first reading), planted mistake].
   Pushed by unit title before langs.js runs. */
(() => {
  const M = {
  "的: possession":[
    ["This is my teacher's car.","这 是 我 老师 的 车","zhè shì wǒ lǎoshī de chē","这 是 我 的 老师 车"],
    ["Whose bag is this?","这 是 谁 的 包","zhè shì shéi de bāo","这 是 的 谁 包"],
    ["My friend's dog is very big.","我 朋友 的 狗 很 大","wǒ péngyou de gǒu hěn dà","我 的 朋友 狗 很 大"],
    ["That is our school.","那 是 我们 的 学校","nà shì wǒmen de xuéxiào","那 是 学校 的 我们"]],
  "很 + adjectives":[
    ["The weather is very hot today.","今天 天气 很 热","jīntiān tiānqì hěn rè","今天 天气 是 热"],
    ["My little brother is tall.","我 弟弟 很 高","wǒ dìdi hěn gāo","我 弟弟 是 高"],
    ["This dish isn't spicy.","这 个 菜 不 辣","zhè ge cài bú là","这 个 菜 不 是 辣"],
    ["This city is very beautiful.","这 个 城市 很 漂亮","zhè ge chéngshì hěn piàoliang","这 个 城市 是 漂亮"]],
  "Question words":[
    ["Who is your teacher?","你 的 老师 是 谁","nǐ de lǎoshī shì shéi","你 的 老师 是 谁 吗"],
    ["What would you like to buy?","你 想 买 什么","nǐ xiǎng mǎi shénme","你 想 买 什么 吗"],
    ["Where do you work?","你 在 哪儿 工作","nǐ zài nǎr gōngzuò","你 工作 在 哪儿"],
    ["When are you coming?","你 什么 时候 来","nǐ shénme shíhou lái","你 来 什么 时候"]],
  "在: where things are":[
    ["The phone is on the bed.","手机 在 床 上","shǒujī zài chuáng shang","手机 是 床 上"],
    ["My mum is at the office.","我 妈妈 在 公司","wǒ māma zài gōngsī","我 妈妈 是 公司"],
    ["The cat is in the box.","猫 在 盒子 里","māo zài hézi li","猫 在 里 盒子"],
    ["We study at school.","我们 在 学校 学习","wǒmen zài xuéxiào xuéxí","我们 学习 在 学校"]],
  "想 and 要: wanting":[
    ["I'd like to drink coffee.","我 想 喝 咖啡","wǒ xiǎng hē kāfēi","我 喝 想 咖啡"],
    ["She wants to buy a new phone.","她 要 买 新 手机|她 想 买 新 手机","tā yào mǎi xīn shǒujī","她 要 买 手机 新"],
    ["I don't want to go.","我 不 想 去","wǒ bù xiǎng qù","我 不 去 想"],
    ["We are going to Beijing next week.","我们 下 个 星期 要 去 北京","wǒmen xià ge xīngqī yào qù Běijīng","我们 要 去 北京 下 个 星期"]],
  "能, 可以 and 会: can":[
    ["Can you speak Chinese?","你 会 说 中文 吗","nǐ huì shuō Zhōngwén ma","你 会 中文 说 吗"],
    ["May I sit here?","我 可以 坐 这儿 吗","wǒ kěyǐ zuò zhèr ma","我 会 坐 这儿 吗"],
    ["I can't come tomorrow.","我 明天 不 能 来","wǒ míngtiān bù néng lái","我 不 能 来 明天"],
    ["My son can play the piano.","我 儿子 会 弹 钢琴","wǒ érzi huì tán gāngqín","我 儿子 弹 钢琴 会"]],
  "正在: in the middle of":[
    ["He is reading a book.","他 在 看 书|他 正在 看 书","tā zài kàn shū","他 看 在 书"],
    ["We are having dinner.","我们 正在 吃 晚饭|我们 在 吃 晚饭","wǒmen zhèngzài chī wǎnfàn","我们 吃 正在 晚饭"],
    ["What are they doing?","他们 在 做 什么|他们 在 干 什么","tāmen zài zuò shénme","他们 做 在 什么"],
    ["She isn't watching TV.","她 没 在 看 电视","tā méi zài kàn diànshì","她 看 没 在 电视"]],
  "Word order: when and where":[
    ["I go to the gym every day.","我 每天 去 健身房","wǒ měitiān qù jiànshēnfáng","我 去 健身房 每天"],
    ["He works in Shanghai.","他 在 上海 工作","tā zài Shànghǎi gōngzuò","他 工作 在 上海"],
    ["We met at the station yesterday.","我们 昨天 在 车站 见面 了|昨天 我们 在 车站 见面 了","wǒmen zuótiān zài chēzhàn jiànmiàn le","我们 在 车站 见面 了 昨天"],
    ["She eats lunch at school at noon.","她 中午 在 学校 吃 午饭","tā zhōngwǔ zài xuéxiào chī wǔfàn","她 在 学校 吃 午饭 中午"]],
  "把: doing something to it":[
    ["Please close the window.","请 把 窗户 关 上","qǐng bǎ chuānghu guān shang","请 把 窗户 关"],
    ["I put the keys on the table.","我 把 钥匙 放 在 桌子 上 了|我 把 钥匙 放 在 桌子 上","wǒ bǎ yàoshi fàng zài zhuōzi shang le","我 放 把 钥匙 在 桌子 上"],
    ["She drank the milk.","她 把 牛奶 喝 了","tā bǎ niúnǎi hē le","她 把 牛奶 喝"],
    ["Don't lose the ticket.","别 把 票 丢 了","bié bǎ piào diū le","别 把 票 丢"]],
  "被: the passive":[
    ["My bike was stolen.","我 的 自行车 被 偷 了","wǒ de zìxíngchē bèi tōu le","我 的 自行车 被 偷"],
    ["The fish was eaten by the cat.","鱼 被 猫 吃 了","yú bèi māo chī le","鱼 被 猫 吃"],
    ["He was criticised by the boss.","他 被 老板 批评 了","tā bèi lǎobǎn pīpíng le","他 被 批评 老板 了"],
    ["The window was broken by the wind.","窗户 被 风 吹 坏 了","chuānghu bèi fēng chuī huài le","窗户 被 吹 坏 了 风"]],
  "Results: 完, 到, 懂":[
    ["I finished eating.","我 吃 完 了","wǒ chī wán le","我 完 吃 了"],
    ["Did you understand this book?","你 看 懂 这 本 书 了 吗|你 看 懂 了 这 本 书 吗","nǐ kàn dǒng zhè běn shū le ma","你 懂 看 这 本 书 了 吗"],
    ["I found my phone.","我 找 到 我 的 手机 了|我 找 到 手机 了","wǒ zhǎo dào wǒ de shǒujī le","我 到 找 我 的 手机 了"],
    ["She has finished writing the letter.","她 写 完 信 了|她 把 信 写 完 了","tā xiě wán xìn le","她 写 信 完 了"]],
  "因为…所以…: because… so…":[
    ["Because I was sick, I didn't go to work.","因为 我 病 了 所以 没 去 上班|因为 我 生病 了 所以 没 去 上班","yīnwèi wǒ bìng le suǒyǐ méi qù shàngbān","所以 我 病 了 因为 没 去 上班"],
    ["Because it was too expensive, I didn't buy it.","因为 太 贵 了 所以 我 没 买","yīnwèi tài guì le suǒyǐ wǒ méi mǎi","因为 太 贵 了 我 所以 没 买"],
    ["Because he is busy, he can't come.","因为 他 很 忙 所以 不 能 来","yīnwèi tā hěn máng suǒyǐ bù néng lái","他 很 忙 因为 所以 不 能 来"],
    ["Because of the traffic jam, we were late.","因为 堵车 所以 我们 迟到 了","yīnwèi dǔchē suǒyǐ wǒmen chídào le","所以 堵车 因为 我们 迟到 了"]],
  "虽然…但是…: although… but…":[
    ["Although it's raining, we're still going.","虽然 下雨 但是 我们 还是 去","suīrán xiàyǔ dànshì wǒmen háishi qù","虽然 下雨 我们 还是 去 但是"],
    ["Although he's young, he is very smart.","虽然 他 很 年轻 但是 很 聪明","suīrán tā hěn niánqīng dànshì hěn cōngming","虽然 他 很 年轻 很 聪明 但是"],
    ["Although maths is hard, I like it.","虽然 数学 很 难 但是 我 很 喜欢","suīrán shùxué hěn nán dànshì wǒ hěn xǐhuan","但是 数学 很 难 虽然 我 很 喜欢"],
    ["Although I'm tired, I don't want to sleep.","虽然 我 很 累 但是 我 不 想 睡觉","suīrán wǒ hěn lèi dànshì wǒ bù xiǎng shuìjiào","虽然 我 很 累 我 但是 不 想 睡觉"]],
  "News and society":[
    ["The president will give a speech tonight.","总统 今天 晚上 会 发表 讲话","zǒngtǒng jīntiān wǎnshang huì fābiǎo jiǎnghuà","总统 会 发表 讲话 今天 晚上"],
    ["Prices rose a lot this year.","今年 物价 涨 了 很 多","jīnnián wùjià zhǎng le hěn duō","物价 涨 了 很 多 今年"],
    ["Apparently the minister is going to resign.","据说 部长 要 辞职 了","jùshuō bùzhǎng yào cízhí le","部长 据说 辞职 要 了"],
    ["Thousands of people took part in the protest.","成千上万 的 人 参加 了 抗议","chéngqiānshàngwàn de rén cānjiā le kàngyì","成千上万 人 的 参加 了 抗议"]],
  "The environment":[
    ["The air is getting worse and worse.","空气 越来越 差","kōngqì yuèláiyuè chà","空气 越来越 很 差"],
    ["We should use less plastic.","我们 应该 少 用 塑料","wǒmen yīnggāi shǎo yòng sùliào","我们 应该 用 少 塑料"],
    ["Don't waste food.","别 浪费 食物|不要 浪费 食物","bié làngfèi shíwù","别 食物 浪费"],
    ["We must protect the forests.","我们 必须 保护 森林","wǒmen bìxū bǎohù sēnlín","我们 保护 必须 森林"]],
  "Careers and interviews":[
    ["I've been studying Chinese for two years.","我 学 中文 学 了 两 年 了|我 学 了 两 年 中文 了","wǒ xué Zhōngwén xué le liǎng nián le","我 两 年 学 了 中文"],
    ["She is applying for a job at a bank.","她 在 申请 银行 的 工作","tā zài shēnqǐng yínháng de gōngzuò","她 在 申请 给 银行 的 工作"],
    ["He has a lot of management experience.","他 很 有 管理 经验","tā hěn yǒu guǎnlǐ jīngyàn","他 有 很 管理 经验"],
    ["The interview went very well.","面试 很 顺利","miànshì hěn shùnlì","面试 是 顺利"]],
  "Health and lifestyle":[
    ["I'm under a lot of stress at work.","我 工作 压力 很 大","wǒ gōngzuò yālì hěn dà","我 工作 压力 很 多"],
    ["He runs every morning.","他 每天 早上 跑步","tā měitiān zǎoshang pǎobù","他 跑步 每天 早上"],
    ["Eating vegetables is important for your health.","吃 蔬菜 对 健康 很 重要","chī shūcài duì jiànkāng hěn zhòngyào","吃 蔬菜 很 重要 对 健康"],
    ["She quit drinking last year.","她 去年 戒酒 了","tā qùnián jièjiǔ le","她 戒酒 了 去年"]],
  "Science and technology":[
    ["The internet makes life more convenient.","互联网 让 生活 更 方便","hùliánwǎng ràng shēnghuó gèng fāngbiàn","互联网 让 生活 更 很 方便"],
    ["This software was developed by a young team.","这 个 软件 是 一 个 年轻 团队 开发 的","zhè ge ruǎnjiàn shì yí gè niánqīng tuánduì kāifā de","这 个 软件 是 一 个 年轻 团队 开发 了"],
    ["Scientists need a lot of data.","科学家 需要 很 多 数据","kēxuéjiā xūyào hěn duō shùjù","科学家 需要 多 数据"],
    ["Robots will make work faster.","机器人 会 让 工作 更 快","jīqìrén huì ràng gōngzuò gèng kuài","机器人 会 让 工作 更 很 快"]],
  "Money and banking":[
    ["Can you lend me fifty yuan?","你 能 借给 我 五十 块 吗|你 可以 借给 我 五十 块 吗","nǐ néng jiègěi wǒ wǔshí kuài ma","你 能 跟 我 借 五十 块 吗"],
    ["I borrowed a book from my friend.","我 跟 朋友 借 了 一 本 书|我 向 朋友 借 了 一 本 书","wǒ gēn péngyou jiè le yì běn shū","我 借给 朋友 了 一 本 书"],
    ["We save money every month.","我们 每 个 月 都 存钱","wǒmen měi ge yuè dōu cúnqián","我们 存钱 每 个 月"],
    ["He spends too much money.","他 花 太 多 钱 了|他 花钱 太 多 了","tā huā tài duō qián le","他 花 太 多 了 钱"]],
  "Culture and the arts":[
    ["The film takes place in Shanghai.","这 部 电影 发生 在 上海|电影 的 故事 发生 在 上海","zhè bù diànyǐng fāshēng zài Shànghǎi","这 部 电影 发生 上海"],
    ["This song was written by a famous singer.","这 首 歌 是 一 位 有名 的 歌手 写 的","zhè shǒu gē shì yí wèi yǒumíng de gēshǒu xiě de","这 首 歌 是 写 一 位 有名 的 歌手 的"],
    ["We went to a concert last night.","我们 昨天 晚上 看 了 一 场 音乐会","wǒmen zuótiān wǎnshang kàn le yì chǎng yīnyuèhuì","我们 昨天 晚上 看 了 一 本 音乐会"],
    ["She won a prize.","她 得 了 一 个 奖|她 获得 了 一 个 奖","tā dé le yí gè jiǎng","她 得 了 一 本 奖"]],
  "连…都: even":[
    ["He can't even cook rice.","他 连 米饭 都 不 会 做","tā lián mǐfàn dōu bú huì zuò","他 连 米饭 不 会 做"],
    ["Even my grandma uses WeChat.","连 我 奶奶 都 用 微信","lián wǒ nǎinai dōu yòng Wēixìn","连 我 奶奶 用 微信"],
    ["I didn't even have breakfast.","我 连 早饭 都 没 吃","wǒ lián zǎofàn dōu méi chī","我 连 早饭 没 吃 都"],
    ["She didn't even look at me.","她 连 看 都 没 看 我","tā lián kàn dōu méi kàn wǒ","她 连 看 没 看 我"]],
  "不但…而且…: not only… but also":[
    ["He can not only sing but also dance.","他 不但 会 唱歌 而且 会 跳舞","tā búdàn huì chànggē érqiě huì tiàowǔ","不但 他 会 唱歌 而且 会 跳舞"],
    ["This hotel is not only cheap but also clean.","这 家 酒店 不但 便宜 而且 干净","zhè jiā jiǔdiàn búdàn piányi érqiě gānjìng","这 家 酒店 不但 便宜 和 干净"],
    ["She speaks not only English but also French.","她 不但 会 说 英语 而且 会 说 法语","tā búdàn huì shuō Yīngyǔ érqiě huì shuō Fǎyǔ","不但 她 会 说 英语 而且 会 说 法语"],
    ["The room is not only big but also bright.","房间 不但 大 而且 很 亮","fángjiān búdàn dà érqiě hěn liàng","房间 不但 大 和 很 亮"]],
  "越…越…: the more… the more":[
    ["The more I eat, the hungrier I get.","我 越 吃 越 饿","wǒ yuè chī yuè è","我 越 吃 越 很 饿"],
    ["The more she looks at it, the more she likes it.","她 越 看 越 喜欢","tā yuè kàn yuè xǐhuan","她 越 看 喜欢 越"],
    ["The more I sleep, the more tired I am.","我 越 睡 越 累","wǒ yuè shuì yuè lèi","我 越 睡 越 很 累"],
    ["The more you practise, the better you get.","你 越 练习 越 好","nǐ yuè liànxí yuè hǎo","你 练习 越 越 好"]],
  "是…的: when, where, how":[
    ["When did you come to China?","你 是 什么 时候 来 中国 的","nǐ shì shénme shíhou lái Zhōngguó de","你 是 什么 时候 来 了 中国 的"],
    ["I came by train.","我 是 坐 火车 来 的","wǒ shì zuò huǒchē lái de","我 是 坐 火车 来 了"],
    ["Where were you born?","你 是 在 哪儿 出生 的","nǐ shì zài nǎr chūshēng de","你 是 在 哪儿 出生 了 的"],
    ["She came with a friend.","她 是 跟 朋友 一起 来 的","tā shì gēn péngyou yìqǐ lái de","她 是 跟 朋友 一起 来 了 的"]]
  };
  WL.zh.units.forEach(u => { if(M[u.t]) u.s.push(...M[u.t]); });
})();
