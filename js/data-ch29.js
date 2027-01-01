/* ==========================================================================
   DramaRead — Chapter 29: 莫雷尔父子公司 (The House of Morrel & Son)
   100% Grounded in the 1846 English Public-Domain Translation (PG #1184)
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];
window.DRAMA_CHAPTERS.push({
  id: "ch29",
  number: 29,
  shortLabel: "第二十九章",
  title: "莫雷尔父子公司",
  enTitle: "The House of Morrel & Son",
  fullTitle: "第二卷 第二十九章：莫雷尔父子公司",
  subtitle: "1829年夏 · 马赛 · 寂寥商行与最后航信",
  summary: "拜访德·博维尔的次日，罗马汤姆森与弗伦奇商行的英国职员叩响日渐萧索的莫雷尔商行。昔日热闹的货栈只剩青年职员埃马纽埃尔与独眼老出纳科克莱斯留守，而五十岁的船东莫雷尔正孤注一掷等待迟归的法老号。",
  deduceSummary: "识破三管齐下的暗中托举：展期、密约与院中密谈",
  endingPlate: "cg_staircase_sinbad_oath",
  endingTitle: "三月之期，阶前立誓",
  endingQuote: "“总有一天，您会收到一封署名为‘水手辛巴德’的信。无论信里的吩咐显得多么离奇古怪，请您务必照做不误。”",
  endingCopy: "法老号沉没、八名船员生还，莫雷尔两代五十九年的清誉悬于一线。神秘英国访客独担全责展期三个月至九月五日上午十一时，阶前嘱托朱莉立誓静候“水手辛巴德”密信，又在庭院单独唤走老舵手佩内隆——三路棋子悄然落定，静待九月五日的钟声。",
  endingHighlights: [
    { label: "到期总债额", value: "287,500法郎（三笔归集）" },
    { label: "法老号噩耗", value: "风浪失事，八名船员全数获救" },
    { label: "展期之约", value: "六月五日延至九月五日上午十一时" },
    { label: "阶前密嘱", value: "“水手辛巴德”来信与院中召见佩内隆" }
  ],
  nextChapterId: "ch30",
  nextChapterPreview: "第三十章《九月五日》即将启幕：三个月期限转瞬将至，十一点钟声敲响前的莫雷尔家迎来生死一刻。",
  sizeLabel: "2.1MB",
  roadmapBadge: "寂寥商行 · 债主登门",
  defaultStage: "bg_morrel_deserted_office",
  deduceUnlockRel: "rel_sinbad_oath",
  cover: "./assets/ch29/bg_morrel_deserted_office.webp",
  castPreview: [
    { name: "莫雷尔", meta: "马赛船东 · 50岁", src: "./assets/ch01/morrel_anxious.webp", border: "#d9a452" },
    { name: "英国访客", meta: "罗马银行机要职员", src: "./assets/ch28/englishman_neutral.webp", border: "#4f7ca8" },
    { name: "朱莉", meta: "莫雷尔之女 · 16–17岁", src: "./assets/ch29/julie_neutral.webp", border: "#d89aa6" },
    { name: "科克莱斯", meta: "独眼老出纳", src: "./assets/ch29/cocles_neutral.webp", border: "#a8987a" }
  ],
  characterOrder: ["morrel", "englishman", "julie", "emmanuel", "cocles", "penelon"],
  emotionSets: {
    morrel: [["neutral", "沉稳"], ["anxious", "焦灼"], ["joy", "欣慰"], ["suspicious", "疑虑"]],
    englishman: [["neutral", "沉静"], ["amused", "微哂"], ["serious", "肃然"]],
    julie: [["neutral", "温婉"], ["tears", "含泪"], ["joy", "明媚"]],
    emmanuel: [["neutral", "守诚"], ["serious", "凝重"], ["joy", "舒展"]],
    cocles: [["neutral", "笃实"], ["grief", "悲戚"], ["joy", "欢欣"]],
    penelon: [["neutral", "憨直"], ["serious", "肃穆"]]
  },
  defaultUnlockedChars: ["morrel", "englishman", "emmanuel", "cocles"],
  defaultUnlockedRels: [],
  defaultUnlockedNotes: [],

  ASSETS: {
    bg_morrel_deserted_office: "./assets/ch29/bg_morrel_deserted_office.webp",
    bg_morrel_study_ledger: "./assets/ch29/bg_morrel_study_ledger.webp",
    bg_pharaon_crew_tidings: "./assets/ch29/bg_pharaon_crew_tidings.webp",
    cg_staircase_sinbad_oath: "./assets/ch29/cg_staircase_sinbad_oath.webp",
    morrel_neutral: "./assets/ch01/morrel_neutral.webp",
    morrel_anxious: "./assets/ch01/morrel_anxious.webp",
    morrel_joy: "./assets/ch01/morrel_joy.webp",
    morrel_suspicious: "./assets/ch01/morrel_suspicious.webp",
    englishman_neutral: "./assets/ch28/englishman_neutral.webp",
    englishman_amused: "./assets/ch28/englishman_amused.webp",
    englishman_serious: "./assets/ch28/englishman_serious.webp",
    julie_neutral: "./assets/ch29/julie_neutral.webp",
    julie_tears: "./assets/ch29/julie_tears.webp",
    julie_joy: "./assets/ch29/julie_joy.webp",
    emmanuel_neutral: "./assets/ch29/emmanuel_neutral.webp",
    emmanuel_serious: "./assets/ch29/emmanuel_serious.webp",
    emmanuel_joy: "./assets/ch29/emmanuel_joy.webp",
    cocles_neutral: "./assets/ch29/cocles_neutral.webp",
    cocles_grief: "./assets/ch29/cocles_grief.webp",
    cocles_joy: "./assets/ch29/cocles_joy.webp",
    penelon_neutral: "./assets/ch29/penelon_neutral.webp",
    penelon_serious: "./assets/ch29/penelon_serious.webp"
  },

  EMOTION_LABELS: {
    neutral: "沉静",
    anxious: "焦灼",
    joy: "欣慰",
    suspicious: "疑虑",
    amused: "微哂",
    serious: "肃然",
    tears: "含泪",
    grief: "悲戚"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白",
      role: "独立故事声优 · 1846原著忠实讲述者",
      tier: "独立旁白",
      age: "无龄",
      entityId: null,
      avatar: null,
      ring: "ring-narrator",
      ringColor: "#d9b77a",
      voiceLabel: "独立旁白",
      gender: "male",
      defaultPitch: 0.94,
      defaultRate: 0.96,
      neuralVoice: "zh-CN-YunyangNeural",
      neuralRate: "-2%",
      neuralPitch: "+0Hz",
      sampleLine: "昔日挤满冷清长廊与空荡账房的众多职员里，如今只剩下两个人。",
      voiceNote: "新闻纪录片沉稳男声，不与任何书中人物共用声线。"
    },
    morrel: {
      name: "皮埃尔·莫雷尔",
      role: "莫雷尔父子公司船东 · 50岁",
      tier: "专属声优",
      age: "50岁",
      entityId: "morrel",
      avatar: "morrel_anxious",
      ring: "ring-morrel",
      ringColor: "#d9a452",
      voiceLabel: "莫雷尔专属声优",
      gender: "male",
      defaultPitch: 0.84,
      defaultRate: 0.95,
      neuralVoice: "zh-CN-YunjianNeural",
      neuralRate: "-5%",
      neuralPitch: "-8Hz",
      sampleLine: "凡是签有莫雷尔父子公司字样的票据，还从未有过一次遭到拒付。",
      voiceNote: "浑厚苍凉的船东男声，承接第一卷既有声线。"
    },
    englishman: {
      name: "英国访客",
      role: "罗马汤姆森与弗伦奇商行机要职员",
      tier: "专属声优",
      age: "30–32岁",
      entityId: "englishman",
      avatar: "englishman_neutral",
      ring: "ring-narrator",
      ringColor: "#4f7ca8",
      voiceLabel: "英国访客专属声优",
      gender: "male",
      defaultPitch: 0.92,
      defaultRate: 0.95,
      neuralVoice: "zh-CN-YunxiNeural",
      neuralRate: "-4%",
      neuralPitch: "-5Hz",
      sampleLine: "我与埃马纽埃尔先生无话可谈，我有要事，必须当面求见莫雷尔先生本人。",
      voiceNote: "低沉克制、礼数严谨的声线，承接第二十八章声线。"
    },
    julie: {
      name: "朱莉·莫雷尔",
      role: "莫雷尔先生爱女 · 16–17岁",
      tier: "专属声优",
      age: "16–17岁",
      entityId: "julie",
      avatar: "julie_neutral",
      ring: "ring-mercedes",
      ringColor: "#d89aa6",
      voiceLabel: "朱莉专属声优",
      gender: "female",
      defaultPitch: 1.08,
      defaultRate: 0.98,
      neuralVoice: "zh-CN-XiaoyiNeural",
      neuralRate: "-2%",
      neuralPitch: "+4Hz",
      sampleLine: "你进去瞧瞧吧，科克莱斯，若父亲在里头，就替这位先生通报一声。",
      voiceNote: "清澈温柔、带着少女忧思与真诚的年轻女声。"
    },
    emmanuel: {
      name: "埃马纽埃尔",
      role: "莫雷尔商行留守青年职员 · 23–24岁",
      tier: "专属声优",
      age: "23–24岁",
      entityId: "emmanuel",
      avatar: "emmanuel_neutral",
      ring: "ring-edmond",
      ringColor: "#6d96ba",
      voiceLabel: "埃马纽埃尔专属声优",
      gender: "male",
      defaultPitch: 1.0,
      defaultRate: 0.98,
      neuralVoice: "zh-CN-YunxiNeural",
      neuralRate: "0%",
      neuralPitch: "+4Hz",
      sampleLine: "先生，请问您找哪位？若是有商务垂询，鄙人愿代东家先听吩咐。",
      voiceNote: "诚挚恳切、不失稳重的年轻男声。"
    },
    cocles: {
      name: "科克莱斯",
      role: "莫雷尔商行独眼老出纳",
      tier: "专属声优",
      age: "约60岁",
      entityId: "cocles",
      avatar: "cocles_neutral",
      ring: "ring-father",
      ringColor: "#a8987a",
      voiceLabel: "科克莱斯专属声优",
      gender: "male",
      defaultPitch: 0.9,
      defaultRate: 0.93,
      neuralVoice: "zh-CN-YunyangNeural",
      neuralRate: "-8%",
      neuralPitch: "-6Hz",
      sampleLine: "莫雷尔先生在房里吧，朱莉小姐？",
      voiceNote: "忠厚笃实、微带苍老质感的账房老者声线。"
    },
    penelon: {
      name: "佩内隆",
      role: "法老号古铜色老舵手",
      tier: "专属声优",
      age: "约52岁",
      entityId: "penelon",
      avatar: "penelon_neutral",
      ring: "ring-morrel",
      ringColor: "#b87a4b",
      voiceLabel: "佩内隆专属声优",
      gender: "male",
      defaultPitch: 0.82,
      defaultRate: 0.96,
      neuralVoice: "zh-CN-YunjianNeural",
      neuralRate: "-3%",
      neuralPitch: "-12Hz",
      sampleLine: "日安，莫雷尔先生！这大海上起风落浪，咱老水手见得多了。",
      voiceNote: "粗犷豪爽、饱经风霜的老水手嗓音。"
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "寂寥商行 · 独眼科克莱斯" },
    { id: 2, label: "第二幕", title: "二楼私室 · 债权对账" },
    { id: 3, label: "第三幕", title: "楼梯急步 · 归帆消息" },
    { id: 4, label: "第四幕", title: "商房决断 · 客主深谈" },
    { id: 5, label: "第五幕", title: "楼梯与庭院 · 临别嘱托" }
  ],

  FACT_MANIFEST: [
    { id: "F29_01", act: 1, mode: "beat", label: "萧条货栈仅余二员留守", detail: "昔日繁荣的莫雷尔货栈人去楼空，只剩二十三四岁倾心朱莉的埃马纽埃尔与独眼老出纳科克莱斯两人坚守。" },
    { id: "F29_02", act: 1, mode: "beat", label: "十四苏盈余与出纳明珠", detail: "科克莱斯精熟乘法表、二十年深信商行永不倒，核出十四苏现金盈余呈交，获莫雷尔赞为“出纳里的明珠”，胜过赏五十埃居。" },
    { id: "F29_03", act: 1, mode: "beat", label: "博凯尔典卖与迟归半月", detail: "莫雷尔暗赴博凯尔集市典卖妻女首饰与部分银器撑过上月底，同航自加尔各答的商船已抵港半月，法老号仍杳无音讯。" },
    { id: "F29_04", act: 1, mode: "beat", label: "次日登门与楼梯遇朱莉", detail: "拜访博维尔次日，罗马汤姆森与弗伦奇机要职员登门，拒与埃马纽埃尔多谈，随科克莱斯上楼时遇十六七岁面色骤白的朱莉。" },
    { id: "F29_05", act: 2, mode: "inspect", label: "五十岁白发船东与债务总账", detail: "十四年间莫雷尔由三十六岁步入五十岁，满头华发、目光游移，正翻检触目惊心的债务账簿；来客称本行本月在法须支三四十万法郎。" },
    { id: "F29_06", act: 2, mode: "document", label: "三笔归集总计二十八万七千五百", detail: "英国人出示博维尔四厘半存息二十万（本下月十五日各付半）、短期票据三万二千五百、帕斯卡尔及怀尔德与特纳月底将近五万五千，共287,500法郎。" },
    { id: "F29_07", act: 2, mode: "document", label: "两代五十九年零拒付信誉", detail: "莫雷尔掌号二十四年多，承先父三十五年基业，从未拒付一张签名票据；坦言商场只有业务往来户、没有朋友。" },
    { id: "F29_08", act: 2, mode: "inspect", label: "吉伦特号进港与二月五日启航", detail: "埃马纽埃尔常守屋顶瞭望亭，报称波尔多商船“吉伦特号”自印度抵港；法老号二月五日离加尔各答，已超期整整一月。" },
    { id: "F29_09", act: 3, mode: "beat", label: "两把钥匙与朱莉泣报沉船", detail: "唯科克莱斯与朱莉握有内室钥匙；朱莉泪奔入室报称法老号已沉、全员获吉伦特号救起，莫雷尔谢主“只打击我一人”，英国人眼角湿润。" },
    { id: "F29_10", act: 3, mode: "beat", label: "七八赤膊水手与暗角隐身", detail: "莫雷尔夫人、埃马纽埃尔与七八名衣衫褴褛水手涌至门前；英国人浑身一震迈出一步旋即克制，悄然退进最昏暗的角落。" },
    { id: "F29_11", act: 3, mode: "beat", label: "老舵手佩内隆与高马尔留帕尔马", detail: "晒成古铜色的老舵手佩内隆搓着破帽吐出烟汁，禀报高马尔船长因病留在帕尔马休养，并自述风暴始末。" },
    { id: "F29_12", act: 3, mode: "beat", label: "风暴纬度与英国人内行插话", detail: "船在布朗角与博哈多尔角间遭黑云狂风，英国人突口指出该纬度应收四道缩帆索卷后桅纵帆且船体太老，令佩内隆与满屋人皆惊。" },
    { id: "F29_13", act: 3, mode: "beat", label: "拔枪督泵与五英尺积水弃船", detail: "颠簸十二小时船底裂口灌水三英尺，高马尔持一对手枪镇守水泵；积水每小时涨两英寸至五英尺时佩内隆强抱不肯离船的船长跃入小艇，甲板轰然炸裂。" },
    { id: "F29_14", act: 3, mode: "inspect", label: "八人断粮三日获吉伦特号搭救", detail: "八名船员在救生艇断水断粮漂流三日，险些抓阄充饥时遇“吉伦特号”打出求救信号，全员生还。" },
    { id: "F29_15", act: 4, mode: "beat", label: "三个月工钱与五十法郎让利", detail: "莫雷尔命科克莱斯按三个月欠薪每人发二百法郎（歉称无法再加二百法郎旧赏）；水手商议仅愿暂领五十法郎、余款日后再算。" },
    { id: "F29_16", act: 4, mode: "beat", label: "光着桅杆硬撑的水手深情", detail: "莫雷尔含泪辞别称无船无钱建船，佩内隆险吞嚼烟，泣言大伙愿不要工钱、像法老号一般光着桅杆陪东家硬撑过去。" },
    { id: "F29_17", act: 4, mode: "beat", label: "朱莉哀求眼神与冷峻一哂", detail: "临出门前朱莉朝角落里的陌生人投去哀婉恳求的一瞥，冷峻英国人竟回以一抹令旁观者意外的微笑。" },
    { id: "F29_18", act: 4, mode: "document", label: "由两月放宽至三月展期", detail: "莫雷尔恳求宽限两个月以保名誉性命；英国人独揽全责，放宽至三个月：自六月五日延至九月五日上午十一点整（挂钟正指十一点）。" },
    { id: "F29_19", act: 4, mode: "document", label: "还钱或见尸身与换签销毁旧单", detail: "莫雷尔低语“届时必如数奉还——否则您见到的便是我的尸身”，轻得连来客也未听清；双方当场换签新单并销毁旧票。" },
    { id: "F29_20", act: 5, mode: "beat", label: "水手辛巴德密约与院中召佩内隆", detail: "楼梯上英国人嘱朱莉日后见“水手辛巴德”来信务必遵办并祝她与埃马纽埃尔结缘，下院见佩内隆手攥两卷百法郎银币遂召其密谈。" }
  ],

  HISTORICAL_NOTES: [
    {
      id: "n29_beaucaire_fair",
      tag: "1829 · 商业金融",
      title: "博凯尔大集市与商号秘密变现",
      body: "博凯尔（Beaucaire）七月与夏季集市曾是地中海西岸最负盛名的商品与贵金属交易中心。十九世纪马赛船东最重“商业信用”——一旦在本地典当妻女珠宝银器，流言数小时便会传遍交易所、导致全部票据提前挤兑，故莫雷尔宁可远赴外埠秘密变现。"
    },
    {
      id: "n29_cape_boyador",
      tag: "19世纪 · 远洋航线",
      title: "布朗角、博哈多尔角与印度航线",
      body: "由加尔各答绕好望角返航马赛的东印度商船，北上西非沿岸时必经布朗角（Cape Blanc）与博哈多尔角（Cape Boyador）海域。此地常现无风闷热骤转西南烈风的“突袭飑线”，老旧木帆船若降帆不及或顺风狂奔（scudding under bare poles），极易龙骨受扭裂口进水。"
    },
    {
      id: "n29_commercial_bills",
      tag: "1829 · 票据法律",
      title: "商业汇票背书转让与“停付破产”",
      body: "法国《商法典》规定，持票人可将未到期汇票背书转让给第三方银行；商号一旦在到期日拒付（protest / suspend payment），不仅面临查封清算，更会被视作丧失商业荣誉的奇耻大辱。莫雷尔两代五十九年从未拒付，正是旧派马赛商人的最高信条。"
    },
    {
      id: "n29_sinbad_name",
      tag: "19世纪 · 文学典故",
      title: "《一千零一夜》与十九世纪东方航海传奇",
      body: "《一千零一夜》自十八世纪初经安托万·加朗译成法文后风靡全欧，“水手辛巴德”（Sinbad the Sailor）象征驾驭惊涛、富可敌国而又行踪莫测的东方航海传奇。英国访客临别留下这一奇特署名，使朱莉在震惊与悬念中立下绝对服从之誓。"
    }
  ],

  ENTITIES: {
    morrel: {
      name: "皮埃尔·莫雷尔",
      en: "Pierre Morrel",
      kind: "char",
      tier: "核心人物",
      meta: "马赛船东 · 50岁",
      portrait: "morrel_anxious",
      aliases: ["莫雷尔", "莫雷尔先生", "皮埃尔·莫雷尔", "船东", "老东家"],
      bioByAct: [
        { minAct: 1, bio: "莫雷尔父子公司船东，年届五十、华发早白。为了守住上月底兑付信誉，悄悄远赴博凯尔集市典卖妻女首饰与银器，眼下唯盼自加尔各答返航的法老号平安进港。", rel: "商行仅剩两名忠仆留守，外债临期，处境岌岌可危。" },
        { minAct: 2, bio: "承先父三十五年基业又苦心经营二十四年多，从未拒付一张签名票据。面对英国访客出示的二十八万七千五百法郎归集债单，仍以君子之风坦承真相。", rel: "直言商场只有业务往来户、没有朋友，唯余法老号最后一搏。" },
        { minAct: 3, bio: "闻听法老号沉没却全员生还，举手谢天“您到底只打击了我一个人”；倾听佩内隆泣述沉船始末，绝无半句责备。", rel: "船毁货沉、破产在即，唯感念八名船员无一丧命。" },
        { minAct: 4, bio: "辞退老水手后向罗马银行访客求得三个月展期（六月五日至九月五日上午十一时），在极低耳语中立下“不能还钱便以死谢誉”的决绝之念。", rel: "赢得三个月喘息之机，旧单焚毁，新票改签至九月五日。" }
      ]
    },
    englishman: {
      name: "英国访客",
      en: "Agent of Thomson & French",
      kind: "char",
      tier: "核心人物",
      meta: "罗马汤姆森与弗伦奇商行机要职员",
      portrait: "englishman_neutral",
      aliases: ["英国人", "英国访客", "来客", "机要职员", "陌生人"],
      bioByAct: [
        { minAct: 1, bio: "自称罗马汤姆森与弗伦奇商行机要职员，在拜访德·博维尔的次日登门莫雷尔商行，坚称须面见船东本人，楼梯上偶遇朱莉仍神色沉静。", rel: "手持大额转让债权，来意深不可测。" },
        { minAct: 2, bio: "一口气亮出二十八万七千五百法郎三笔归集票据，言辞犀利直逼底线，眼神却在冷峻审视中隐含奇异关切。", rel: "成为莫雷尔最先到期且数额最巨的债主。" },
        { minAct: 3, bio: "听闻莫雷尔感恩船员生还时眼角湿润；见法老号赤膊水手涌至门前浑身一震退入暗角，却脱口点破高马尔收帆不足与船龄老旧，尽显深厚航海功底。", rel: "隐于书房暗处旁观主仆深情，身份愈发扑朔迷离。" },
        { minAct: 4, bio: "回以朱莉意外微笑，独断专行将两个月请求放宽为三个月展期，约定九月五日上午十一点整亲临收款。", rel: "莫雷尔绝境中的唯一转机。" },
        { minAct: 5, bio: "阶前嘱咐朱莉静候“水手辛巴德”密信并祝福她与埃马纽埃尔结缘，旋即在院中单独叫走了手攥银币的老舵手佩内隆。", rel: "三路暗线已然落子，行踪隐入马赛阳光之下。" }
      ]
    },
    julie: {
      name: "朱莉·莫雷尔",
      en: "Julie Morrel",
      kind: "char",
      tier: "主要人物",
      meta: "莫雷尔之女 · 16–17岁",
      portrait: "julie_neutral",
      aliases: ["朱莉", "朱莉小姐"],
      bioByAct: [
        { minAct: 1, bio: "十六七岁的秀美少女，深爱父亲、体察家境艰难，在楼梯上迎面遇上陌生英国访客时神色骤白。", rel: "留守青年职员埃马纽埃尔倾心于她，共同分担家中忧患。" },
        { minAct: 3, bio: "与老出纳科克莱斯是全宅唯二持有父亲内室钥匙的人；强忍泪水敲开书房门，哽咽报知法老号沉没、全员获吉伦特号救起的消息。", rel: "紧紧依偎在父亲肩头，共承沉船噩耗。" },
        { minAct: 4, bio: "随母亲退场时，朝角落里的英国访客投去哀婉恳求的一瞥，换来对方冷峻面庞上罕见的一抹微笑。", rel: "在绝望中捕捉到一线奇异的微光。" },
        { minAct: 5, bio: "在楼梯上专程等候英国访客，庄严立誓必遵日后“水手辛巴德”来信行事；听闻对方祝福自己与埃马纽埃尔，双颊绯红如玫瑰。", rel: "握住改变全家命运的神秘誓言。" }
      ]
    },
    emmanuel: {
      name: "埃马纽埃尔",
      en: "Emmanuel",
      kind: "char",
      tier: "主要人物",
      meta: "留守青年职员 · 23–24岁",
      portrait: "emmanuel_neutral",
      aliases: ["埃马纽埃尔", "埃马纽埃尔先生"],
      bioByAct: [
        { minAct: 1, bio: "二十三四岁的青年职员，倾心朱莉小姐。众伙计纷纷弃船离去之际，他婉拒朋友劝阻执意留守，每逢生面孔登门便替东家提心吊胆。", rel: "执意留守寂寥账房，替东家分担眼前忧患。" },
        { minAct: 2, bio: "常登莫雷尔宅屋顶的瞭望亭远眺海面，只盼头一个替东家报回法老号平安进港的好消息。", rel: "刚从屋顶报知波尔多商船吉伦特号进港。" },
        { minAct: 3, bio: "领着莫雷尔夫人与获救水手来到书房门前，立于屋子正中宛如东家与船员间的纽带。", rel: "陪伴莫雷尔一家共担法老号覆没噩耗。" },
        { minAct: 5, bio: "在莫雷尔商行最艰难的岁月里始终不离不弃，获英国访客临别深情祝福。", rel: "英国访客祝愿上天将他赐给朱莉作夫婿。" }
      ]
    },
    cocles: {
      name: "科克莱斯",
      en: "Cocles",
      kind: "char",
      tier: "主要人物",
      meta: "独眼老出纳 · 兼充仆役",
      portrait: "cocles_neutral",
      aliases: ["科克莱斯", "独眼龙", "独眼老出纳"],
      bioByAct: [
        { minAct: 1, bio: "老资历独眼出纳，绰号“科克莱斯”早已取代本名。既升作出纳又兼任仆役，精熟乘法表，二十年深信莫雷尔商行绝不可能停止付款。", rel: "因核出十四苏现金盈余获莫雷尔赞为“出纳里的明珠”，视此誉胜过五十埃居。" },
        { minAct: 4, bio: "领老水手下楼结算工钱，面对商行惨变仍一丝不苟遵奉船东指令。", rel: "忠守空荡账房的最后支柱。" }
      ]
    },
    penelon: {
      name: "佩内隆",
      en: "Penelon",
      kind: "char",
      tier: "主要人物",
      meta: "法老号古铜色老舵手",
      portrait: "penelon_neutral",
      aliases: ["佩内隆", "老舵手"],
      bioByAct: [
        { minAct: 3, bio: "被热带烈日晒成古铜色的法老号老舵手，嗜好嚼烟。布朗角风暴中临危不乱，强抱不肯离船的高马尔船长跃入救生艇，带领伙伴漂流三日终获救。", rel: "见英国访客寥寥数语道破操船与船龄，顿生敬畏。" },
        { minAct: 4, bio: "代表水手愿只领五十法郎甚至不要工钱，誓言像法老号一般“光着桅杆”陪东家度过难关。", rel: "满怀赤诚随科克莱斯下楼结算工钱。" },
        { minAct: 5, bio: "在院中左右手各攥着一卷一百法郎银币踌躇难决，不忍收下老东家的钱。", rel: "在庭院中被英国访客单独唤去密谈。" }
      ]
    },
    mme_morrel: {
      name: "莫雷尔夫人",
      en: "Madame Morrel",
      kind: "char",
      tier: "次要人物",
      meta: "莫雷尔之妻",
      badge: "夫",
      aliases: ["莫雷尔夫人"],
      bioByAct: [
        { minAct: 1, bio: "莫雷尔的贤淑妻子；此前丈夫为渡过月底难关，悄悄将她与女儿的首饰带往博凯尔集市变卖。", rel: "与儿女共同支撑风雨飘摇的家园。" },
        { minAct: 3, bio: "听闻法老号覆没后痛哭着步入书房，在丈夫身旁坐下紧紧握住他的手。", rel: "陪伴丈夫强撑着听完法老号遇难始末。" },
        { minAct: 4, bio: "见水手们退去后，遵丈夫之意携朱莉默默离开书房。", rel: "与朱莉默契退场，留下莫雷尔独自面对债权人。" }
      ]
    },
    gaumard: {
      name: "高马尔船长",
      en: "Captain Gaumard",
      kind: "char",
      tier: "提及人物",
      meta: "法老号船长",
      badge: "船",
      aliases: ["高马尔", "高马尔船长"],
      bioByAct: [
        { minAct: 3, bio: "法老号现任船长。西非风暴中果断降帆并持一对手枪镇守水泵，临沉不肯独自离船，被佩内隆强行抛入救生艇，现因病暂留帕尔马休养。", rel: "获英国访客脱口称赞“干得好”。" }
      ]
    },
    boville: {
      name: "德·博维尔",
      en: "M. de Boville",
      kind: "char",
      tier: "跨章人物",
      meta: "监狱总督察 · 原债权人",
      badge: "督",
      aliases: ["德·博维尔", "博维尔", "博维尔先生"],
      bioByAct: [
        { minAct: 1, bio: "约五年前将二十万法郎存入莫雷尔商行，约定本月十五日与下月十五日各付一半；前一日已将该笔债权全额转让给汤姆森与弗伦奇商行。", rel: "其二十万法郎债权此刻正握在英国访客手中。" }
      ]
    },
    pharaon: {
      name: "法老号",
      en: "The Pharaon",
      kind: "lore",
      tier: "核心商船",
      meta: "莫雷尔商行最后希望",
      badge: "船",
      aliases: ["法老号"],
      bioByAct: [
        { minAct: 1, bio: "莫雷尔商行仅存的远洋商船，自加尔各答返航马赛，同日启航的另一艘船已抵港半月，它却仍杳无音讯。", rel: "系着莫雷尔商行最后的商业命脉。" },
        { minAct: 2, bio: "二月五日自加尔各答起锚，原定一月前即应抵马赛港，延误之久令老船东心焦如焚。", rel: "系着莫雷尔商行能否偿还二十八万七千五百法郎的最后一线生机。" },
        { minAct: 3, bio: "在布朗角与博哈多尔角间遭猛烈风暴袭击，颠簸十二小时裂口进水五英尺，八名船员弃船逃生瞬间甲板如排炮炸裂，打着旋沉入大西洋。", rel: "船毁货沉，幸得全员八人无一丧命。" }
      ]
    },
    gironde: {
      name: "吉伦特号",
      en: "La Gironde",
      kind: "lore",
      tier: "关键商船",
      meta: "波尔多印度航线商船",
      badge: "舟",
      aliases: ["吉伦特号"],
      bioByAct: [
        { minAct: 2, bio: "来自波尔多、同样自印度返航的商船，于当日驶入马赛港。", rel: "曾令屋顶瞭望亭的埃马纽埃尔空欢喜一场。" },
        { minAct: 3, bio: "在海上发现漂流断粮三日的法老号救生艇求救信号，转舵救起全部八名船员并护送返回马赛。", rel: "既是船员救星，亦是噩耗的报信者。" }
      ]
    },
    thomson_french: {
      name: "汤姆森与弗伦奇商行",
      en: "Thomson & French",
      kind: "lore",
      tier: "关键机构",
      meta: "罗马知名银行商号",
      badge: "行",
      aliases: ["汤姆森与弗伦奇", "汤姆森与弗伦奇商行"],
      bioByAct: [
        { minAct: 1, bio: "设于罗马的著名银行商号，与莫雷尔商行素有往来；此刻其机要职员正登门求见莫雷尔本人。", rel: "手握转让债权登门，来意未明。" },
        { minAct: 2, bio: "本月在法国有三四十万法郎款项需支用，收齐了二十八万七千五百法郎带莫雷尔签字的到期票据。", rel: "成为莫雷尔商行最先到期的大债主。" },
        { minAct: 4, bio: "由机要职员独担全责，破例销毁旧单并将全部票据展期三个月。", rel: "约定九月五日上午十一点整亲临收款。" }
      ]
    }
  },

  STAGE_ANCHORS: {
    bg_morrel_deserted_office: {
      chars: {
        emmanuel: { x: 15, y: 60, w: 14, h: 16, label: "埃马纽埃尔 · 留守账房", aliases: ["埃马纽埃尔", "年轻人"] },
        cocles: { x: 42, y: 78, w: 22, h: 36, label: "科克莱斯 · 独眼老出纳", aliases: ["科克莱斯", "出纳", "独眼"] },
        englishman: { x: 68, y: 78, w: 24, h: 38, label: "英国访客 · 罗马银行职员", aliases: ["英国人", "访客", "陌生人", "来客"] },
        julie: { x: 82, y: 47, w: 18, h: 34, label: "朱莉 · 楼梯偶遇", aliases: ["朱莉", "小姐", "少女"] }
      },
      props: [
        { id: "empty_desks", x: 18, y: 76, w: 26, h: 24, label: "空荡账桌与旧账簿", keywords: ["空荡", "账房", "货栈", "十四苏", "乘法表", "萧索"] },
        { id: "brass_key", x: 48, y: 84, w: 10, h: 12, label: "二楼内室铜钥匙", keywords: ["钥匙", "二楼", "前厅", "两道门"] },
        { id: "courtyard_arch", x: 48, y: 58, w: 22, h: 26, label: "冷清中庭拱门", keywords: ["院子", "博凯尔", "加尔各答", "法老号"] }
      ]
    },
    bg_morrel_study_ledger: {
      chars: {
        morrel: { x: 27, y: 54, w: 32, h: 36, label: "莫雷尔 · 五十岁白发船东", aliases: ["莫雷尔", "船东"] },
        englishman: { x: 74, y: 60, w: 36, h: 52, label: "英国访客 · 罗马银行职员", aliases: ["英国人", "访客", "陌生人", "债主"] }
      },
      props: [
        { id: "liability_ledger", x: 22, y: 72, w: 26, h: 16, label: "债务总账簿", keywords: ["账簿", "明细", "五十岁", "五十九年", "拒付"] },
        { id: "assigned_bills", x: 50, y: 68, w: 28, h: 14, label: "书案商行票据", keywords: ["票据", "二十万", "三万二千五百", "五万五千", "二十八万", "展期", "换签", "销毁"] },
        { id: "brass_clock", x: 67, y: 26, w: 14, h: 20, label: "书房壁炉挂钟", keywords: ["十一点", "挂钟", "六月五日", "九月五日", "三个月", "两个月"] },
        { id: "harbor_telescope", x: 48, y: 46, w: 16, h: 16, label: "海港黄铜望远镜", keywords: ["瞭望亭", "吉伦特号", "法老号", "进港", "二月五日", "加尔各答"] }
      ]
    },
    bg_pharaon_crew_tidings: {
      chars: {
        julie: { x: 18, y: 61, w: 20, h: 32, label: "朱莉 · 莫雷尔之女", aliases: ["朱莉", "女儿"] },
        morrel: { x: 34, y: 70, w: 26, h: 36, label: "莫雷尔 · 书房船东", aliases: ["莫雷尔", "父亲", "船东"] },
        mme_morrel: { x: 48, y: 73, w: 22, h: 34, label: "莫雷尔夫人 · 紧握夫手", aliases: ["莫雷尔夫人", "夫人", "妻子"] },
        englishman: { x: 54, y: 48, w: 12, h: 22, label: "英国访客 · 书房暗角", aliases: ["英国人", "访客", "角落", "陌生人"] },
        penelon: { x: 70, y: 65, w: 24, h: 56, label: "佩内隆 · 老舵手", aliases: ["佩内隆", "老水手", "舵手"] },
        emmanuel: { x: 94, y: 54, w: 12, h: 36, label: "埃马纽埃尔 · 照料水手", aliases: ["埃马纽埃尔"] }
      },
      props: [
        { id: "ship_models", x: 21, y: 29, w: 16, h: 26, label: "商船模型架", keywords: ["法老号", "沉没", "高马尔", "帕尔马", "缩帆", "桅杆"] },
        { id: "worn_hat", x: 66, y: 62, w: 14, h: 12, label: "破烂旧水手帽", keywords: ["破帽", "嚼烟", "手枪", "水泵", "救生艇", "三日", "工钱", "五十法郎", "二百法郎"] },
        { id: "crew_doorway", x: 84, y: 55, w: 16, h: 30, label: "门前归来船员", keywords: ["水手", "八个人", "赤膊", "吉伦特号", "船员"] }
      ]
    },
    cg_staircase_sinbad_oath: {
      chars: {
        englishman: { x: 24, y: 54, w: 22, h: 54, label: "英国访客 · 楼梯临别", aliases: ["英国人", "访客", "陌生人", "辛巴德"] },
        julie: { x: 39, y: 58, w: 22, h: 52, label: "朱莉 · 阶前候客", aliases: ["朱莉", "小姐"] },
        penelon: { x: 78, y: 75, w: 16, h: 26, label: "佩内隆 · 庭院伫立", aliases: ["佩内隆", "老舵手", "朋友"] }
      },
      props: [
        { id: "wooden_baluster", x: 48, y: 82, w: 26, h: 26, label: "二楼木栏杆", keywords: ["楼梯", "扶手", "来信", "辛巴德", "起誓", "埃马纽埃尔"] },
        { id: "coin_rouleaux", x: 77, y: 78, w: 14, h: 12, label: "手中银币卷", keywords: ["院中", "银币", "一百法郎", "两卷", "密谈"] }
      ]
    }
  },

  RELATION_GRAPH: {
    viewBox: "0 0 360 220",
    nodes: [
      {
        id: "morrel", x: 180, y: 44, r: 23, fill: "#281e12", stroke: "#d9a452", strokeWidth: 2.2, dash: "",
        name: "莫雷尔", nameSize: 10.5, nameColor: "#f3d49b", sub: "50岁·静候归帆", subSize: 8.2, subColor: "#c9aa70", subOffset: 10,
        states: [
          { whenRel: "rel_sinbad_oath", stroke: "#d9a452", sub: "三月喘息·死志藏心" },
          { whenRel: "rel_three_months", stroke: "#d9a452", sub: "延至九月五日十一时" },
          { whenRel: "rel_pharaon_lost", stroke: "#c46858", sub: "船沉人安·濒临破产" },
          { whenRel: "rel_bills_287k", stroke: "#d9a452", sub: "债压眉梢·独守清誉" }
        ]
      },
      {
        id: "englishman", x: 300, y: 92, r: 22, fill: "#162131", stroke: "#5c89b8", strokeWidth: 2.0, dash: "",
        name: "英国访客", nameSize: 10, nameColor: "#b8d7f5", sub: "罗马银行机要", subSize: 8.0, subColor: "#89aed4", subOffset: 10,
        states: [
          { whenRel: "rel_sinbad_oath", stroke: "#cfa962", sub: "辛巴德密约·召佩内隆" },
          { whenRel: "rel_three_months", stroke: "#cfa962", sub: "独揽宽限三个月" },
          { whenRel: "rel_pharaon_lost", stroke: "#5c89b8", sub: "精熟帆索·暗角动容" }
        ]
      },
      {
        id: "julie", x: 64, y: 92, r: 20, fill: "#241920", stroke: "#d89aa6", strokeWidth: 1.9, dash: "",
        name: "朱莉", nameSize: 10, nameColor: "#f2cbd4", sub: "16岁·忧家孝女", subSize: 8.0, subColor: "#cca0aa", subOffset: 10,
        states: [
          { whenRel: "rel_sinbad_oath", stroke: "#cfa962", sub: "阶前起誓·静候密信" },
          { whenRel: "rel_pharaon_lost", stroke: "#d89aa6", sub: "泣报沉船·依偎父肩" }
        ]
      },
      {
        id: "emmanuel", x: 88, y: 180, r: 19, fill: "#17202b", stroke: "#6d96ba", strokeWidth: 1.7, dash: "",
        name: "埃马纽埃尔", nameSize: 9.2, nameColor: "#bfd9f2", sub: "24岁·痴守账房", subSize: 7.8, subColor: "#8eaac7", subOffset: 10,
        states: [
          { whenRel: "rel_sinbad_oath", stroke: "#cfa962", sub: "获祝福良缘" },
          { whenRel: "rel_pharaon_lost", stroke: "#6d96ba", sub: "安抚船员·分担家难" }
        ]
      },
      {
        id: "penelon", x: 274, y: 180, r: 19, fill: "#241a13", stroke: "#b87a4b", strokeWidth: 1.7, dash: "4 2",
        name: "佩内隆", nameSize: 9.8, nameColor: "#ebc29e", sub: "远航未归", subSize: 7.8, subColor: "#c29978", subOffset: 10,
        states: [
          { whenRel: "rel_sinbad_oath", stroke: "#cfa962", dash: "", sub: "院中攥币·受召密谈" },
          { whenRel: "rel_crew_farewell", stroke: "#b87a4b", dash: "", sub: "愿免薪光桅硬撑" },
          { whenRel: "rel_pharaon_lost", stroke: "#b87a4b", dash: "", sub: "获救归来·泣述沉船" }
        ]
      }
    ],
    edges: [
      {
        from: "morrel", to: "englishman", stroke: "#5c89b8", strokeWidth: 1.9, dash: "4 3",
        pill: { x: 244, y: 58, w: 102, fill: "#15181d", stroke: "#5c89b8", strokeOpacity: 0.65, textColor: "#b8d7f5", fontSize: 8.8, label: "罗马银行访客" },
        states: [
          { whenRel: "rel_three_months", stroke: "#cfa962", strokeWidth: 2.2, dash: "", pill: { stroke: "#cfa962", textColor: "#f5d790", label: "宽限至九月五日十一时" } },
          { whenRel: "rel_pharaon_lost", stroke: "#c46858", dash: "4 3", pill: { stroke: "#c46858", textColor: "#f2b8ad", label: "最后希望破灭" } },
          { whenRel: "rel_bills_287k", stroke: "#5c89b8", dash: "4 3", pill: { stroke: "#5c89b8", textColor: "#b8d7f5", label: "287,500法郎债权" } }
        ]
      },
      {
        from: "englishman", to: "julie", stroke: "#6a7482", strokeWidth: 1.6, dash: "4 3",
        pill: { x: 180, y: 104, w: 98, fill: "#15181d", stroke: "#6a7482", strokeOpacity: 0.55, textColor: "#c5ccd6", fontSize: 8.8, label: "商行门庭内外" },
        states: [
          { whenRel: "rel_sinbad_oath", stroke: "#cfa962", strokeWidth: 2.2, dash: "", pill: { stroke: "#cfa962", textColor: "#f5d790", label: "辛巴德来信之誓" } },
          { whenRel: "rel_three_months", stroke: "#d89aa6", dash: "", pill: { stroke: "#d89aa6", textColor: "#f2cbd4", label: "哀求一瞥换来微笑" } },
          { whenChar: "julie", stroke: "#6a7482", dash: "4 3", pill: { stroke: "#6a7482", textColor: "#c5ccd6", label: "楼梯一面之缘" } }
        ]
      },
      {
        from: "julie", to: "emmanuel", stroke: "#d89aa6", strokeWidth: 1.7, dash: "",
        pill: { x: 64, y: 140, w: 72, fill: "#15181d", stroke: "#d89aa6", strokeOpacity: 0.65, textColor: "#f2cbd4", fontSize: 8.6, label: "患难深情" },
        states: [
          { whenRel: "rel_sinbad_oath", stroke: "#cfa962", pill: { stroke: "#cfa962", textColor: "#f5d790", label: "上天赐缘之祝" } }
        ]
      },
      {
        from: "morrel", to: "penelon", stroke: "#7a6652", strokeWidth: 1.6, dash: "4 3",
        pill: { x: 222, y: 136, w: 86, fill: "#15181d", stroke: "#7a6652", strokeOpacity: 0.55, textColor: "#cbb69e", fontSize: 8.6, label: "翘首盼航信" },
        states: [
          { whenRel: "rel_crew_farewell", stroke: "#d9a452", dash: "", pill: { stroke: "#d9a452", textColor: "#f3d49b", label: "主仆泣别·光桅硬撑" } },
          { whenRel: "rel_pharaon_lost", stroke: "#b87a4b", dash: "", pill: { stroke: "#b87a4b", textColor: "#ebc29e", label: "风暴失船·全员生还" } }
        ]
      },
      {
        from: "englishman", to: "penelon", stroke: "#5c6d82", strokeWidth: 1.6, dash: "4 3",
        pill: { x: 300, y: 140, w: 82, fill: "#15181d", stroke: "#5c6d82", strokeOpacity: 0.55, textColor: "#b4c5d8", fontSize: 8.6, label: "素昧平生" },
        states: [
          { whenRel: "rel_sinbad_oath", stroke: "#cfa962", strokeWidth: 2.1, dash: "", pill: { stroke: "#cfa962", textColor: "#f5d790", label: "院中唤去密谈" } },
          { whenRel: "rel_pharaon_lost", stroke: "#5c89b8", dash: "4 3", pill: { stroke: "#5c89b8", textColor: "#b8d7f5", label: "一言道破帆索船龄" } }
        ]
      }
    ]
  },

  SOURCE_SECTIONS: [
    {
      act: 1,
      title: "第一幕：寂寥商行 · 独眼科克莱斯",
      cn: "昔日繁荣的莫雷尔货栈如今只剩二十三四岁的埃马纽埃尔与独眼老出纳科克莱斯两人留守。科克莱斯核出十四苏盈余获赞“出纳里的明珠”；莫雷尔则暗赴博凯尔集市典卖妻女首饰银器撑过月底，唯盼迟归半月的法老号。拜访博维尔次日，汤姆森与弗伦奇机要职员登门，楼梯上遇见十六七岁的朱莉后进入莫雷尔内室。",
      en: "Out of all the numerous clerks that used to fill the deserted corridor and the empty office, but two remained. One was a young man of three or four-and-twenty, who was in love with M. Morrel's daughter... the other was an old one-eyed cashier, called \"Cocles\"... Such was the state of affairs when, the day after his interview with M. de Boville, the confidential clerk of the house of Thomson & French of Rome, presented himself at M. Morrel's."
    },
    {
      act: 2,
      title: "第二幕：二楼私室 · 债权对账",
      cn: "年届五十、白发苍苍的莫雷尔合上债务账簿。英国访客先后亮出博维尔转让的二十万法郎、三万二千五百短期票据与帕斯卡尔、怀尔德与特纳近五万五千法郎，共二十八万七千五百法郎。莫雷尔坚守两代五十九年零拒付的荣誉，却悲叹“在商场上没有朋友，只有业务往来户”；此时屋顶瞭望亭报称自印度进港的船是波尔多的“吉伦特号”，并非二月五日离开加尔各答的“法老号”。",
      en: "\"No, I have for the end of the month these bills which have been assigned to us by the house of Pascal, and the house of Wild & Turner of Marseilles, amounting to nearly 55,000 francs; in all, 287,500 francs.\" ... \"In business, sir,\" said he, \"one has no friends, only correspondents.\" ... \"The _Pharaon_ left Calcutta the 5th of February; she ought to have been here a month ago.\""
    },
    {
      act: 3,
      title: "第三幕：楼梯急步 · 归帆消息",
      cn: "楼梯上传来急促脚步与呜咽，唯科克莱斯与朱莉握有钥匙。朱莉含泪报知法老号已沉、全员获吉伦特号救起，莫雷尔举手谢主只打击自己一人，英国人眼角湿润并在见到水手瞬间退入昏暗角落。古铜色老舵手佩内隆详述布朗角与博哈多尔角风暴、高马尔船长持一对手枪镇守水泵与弃船始末，英国人一句“收四道缩帆索、船年纪太老”惊动满座。",
      en: "\"Thanks, my God,\" said he, \"at least thou strikest but me alone.\" A tear moistened the eye of the phlegmatic Englishman. ... \"That was not enough for those latitudes,\" said the Englishman; \"I should have taken four reefs in the topsails and furled the spanker.\" ... \"The vessel was very old to risk that,\" said the Englishman."
    },
    {
      act: 4,
      title: "第四幕：商房决断 · 客主深谈",
      cn: "莫雷尔坚持结清三个月工钱每人二百法郎，老水手们却只愿领五十法郎甚至不要工钱、陪东家“光着桅杆硬撑”。送走众人后，冷峻的英国人回以朱莉意外微笑，并将莫雷尔所求的两个月宽限主动延至三个月：自六月五日延至九月五日上午十一点整。莫雷尔低语“否则您见到的便是我的尸身”，双方换签新单并销毁旧票。",
      en: "\"Well, renew these bills up to the 5th of September; and on the 5th of September at eleven o'clock (the hand of the clock pointed to eleven), I shall come to receive the money.\" \"I shall expect you,\" returned Morrel; \"and I will pay you—or I shall be dead.\" These last words were uttered in so low a tone that the stranger could not hear them."
    },
    {
      act: 5,
      title: "第五幕：楼梯与庭院 · 临别嘱托",
      cn: "楼梯上，专程等候的朱莉听见英国访客低声嘱托：总有一天她会收到署名为“水手辛巴德”的来信，无论多么离奇都务必照办；朱莉郑重起誓，又因对方祝福她与埃马纽埃尔结为连理而满面绯红。步入庭院，英国人见佩内隆左右手各攥着一卷一百法郎银币犹豫不决，遂将老舵手唤到一旁密谈。",
      en: "\"Mademoiselle,\" said the stranger, \"one day you will receive a letter signed 'Sinbad the Sailor.' Do exactly what the letter bids you, however strange it may appear.\" ... In the court he found Penelon, who, with a rouleau of a hundred francs in either hand, seemed unable to make up his mind to retain them. \"Come with me, my friend,\" said the Englishman; \"I wish to speak to you.\""
    }
  ],

  SCRIPT: [
    // ==================== ACT 1 ====================
    {
      id: "c29_01",
      type: "BEAT",
      act: 1,
      stage: "bg_morrel_deserted_office",
      location: "马赛 · 莫雷尔货栈与账房",
      pov: "账房视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 0,
      text: "昔日熙攘繁荣的莫雷尔货栈如今冷清寂寥，众多职员散尽，只剩两人执意留守。",
      covers: ["F29_01"]
    },
    {
      id: "c29_02",
      type: "BEAT",
      act: 1,
      stage: "bg_morrel_deserted_office",
      location: "马赛 · 莫雷尔货栈与账房",
      pov: "账房视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 0,
      text: "一位是二十三四岁倾心朱莉的埃马纽埃尔，另一位是兼任仆役的独眼老出纳科克莱斯。",
      covers: ["F29_01"]
    },
    {
      id: "c29_03",
      type: "BEAT",
      act: 1,
      stage: "bg_morrel_deserted_office",
      location: "马赛 · 莫雷尔货栈与账房",
      pov: "账房视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 0,
      text: "科克莱斯精熟乘法表，二十年深信商行永不倒；上月核出十四苏盈余，获赞“出纳里的明珠”。",
      covers: ["F29_02"]
    },
    {
      id: "c29_04",
      type: "BEAT",
      act: 1,
      stage: "bg_morrel_deserted_office",
      location: "马赛 · 莫雷尔货栈与账房",
      pov: "账房视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 0,
      text: "他喜不自胜，胜过赏五十埃居；却不知莫雷尔已暗赴博凯尔集市典卖妻女首饰与银器撑过月底。",
      covers: ["F29_02", "F29_03"],
      unlockNote: "n29_beaucaire_fair"
    },
    {
      id: "c29_05",
      type: "BEAT",
      act: 1,
      stage: "bg_morrel_deserted_office",
      location: "马赛 · 莫雷尔货栈与账房",
      pov: "账房视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 0,
      text: "同日自加尔各答启航的商船已抵港半月，法老号仍音讯全无；就在访博维尔次日，英国访客登门了。",
      covers: ["F29_03", "F29_04"]
    },
    {
      id: "c29_06",
      type: "BEAT",
      act: 1,
      stage: "bg_morrel_deserted_office",
      location: "马赛 · 莫雷尔货栈与账房",
      pov: "账房视点",
      speaker: "emmanuel",
      emotion: "serious",
      sourceIdx: 0,
      text: "先生，请问您找哪位？若是有商务垂询，鄙人埃马纽埃尔愿代东家先听吩咐。",
      covers: ["F29_04"],
      subtext: {
        label: "代东家挡客",
        text: "每一张生面孔都可能是焦躁的新债主；只要能替莫雷尔先生挡去半分难堪，我绝不肯轻易放行。"
      }
    },
    {
      id: "c29_07",
      type: "BEAT",
      act: 1,
      stage: "bg_morrel_deserted_office",
      location: "马赛 · 莫雷尔货栈与账房",
      pov: "账房视点",
      speaker: "englishman",
      emotion: "neutral",
      sourceIdx: 0,
      text: "我与埃马纽埃尔先生无话可谈，我有要事，必须当面求见莫雷尔先生本人。",
      covers: ["F29_04"]
    },
    {
      id: "c29_08",
      type: "BEAT",
      act: 1,
      stage: "bg_morrel_deserted_office",
      location: "马赛 · 商行楼梯间",
      pov: "账房视点",
      speaker: "cocles",
      emotion: "neutral",
      sourceIdx: 0,
      text: "客官这边请。莫雷尔先生在房里吧，朱莉小姐？",
      covers: ["F29_04"]
    },
    {
      id: "c29_09",
      type: "BEAT",
      act: 1,
      stage: "bg_morrel_deserted_office",
      location: "马赛 · 商行楼梯间",
      pov: "账房视点",
      speaker: "julie",
      emotion: "neutral",
      sourceIdx: 0,
      text: "在的，我想是在房里。你进去瞧瞧吧，科克莱斯，若父亲在里头，就替这位先生通报一声。",
      covers: ["F29_04"],
      unlockChars: ["julie"]
    },
    {
      id: "c29_10",
      type: "BEAT",
      act: 1,
      stage: "bg_morrel_deserted_office",
      location: "马赛 · 商行楼梯间",
      pov: "账房视点",
      speaker: "englishman",
      emotion: "neutral",
      sourceIdx: 0,
      text: "不必通报姓名了，小姐。只消禀报：罗马汤姆森与弗伦奇商行的机要职员求见。",
      covers: ["F29_04"]
    },
    {
      id: "c29_11",
      type: "BEAT",
      act: 1,
      stage: "bg_morrel_deserted_office",
      location: "马赛 · 商行二楼转角",
      pov: "账房视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 0,
      text: "十六七岁的朱莉脸色骤白，快步下楼走进账房；科克莱斯持钥匙开了两道门，引客人步入内室。",
      covers: ["F29_04"]
    },

    // ==================== ACT 2 ====================
    {
      id: "c29_12",
      type: "BEAT",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 1,
      text: "十四年沧桑令莫雷尔由三十六岁步入五十岁，华发皆白、目光游移，正翻检触目惊心的债务账簿。",
      covers: ["F29_05"]
    },
    {
      id: "c29_13",
      type: "BEAT",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "englishman",
      emotion: "neutral",
      sourceIdx: 1,
      text: "本行本月在法国有三四十万法郎须支用，素知贵号守信，故收齐带您签名的票据前来提示兑付。",
      covers: ["F29_05"],
      unlockNote: "n29_commercial_bills"
    },
    {
      id: "c29_14",
      type: "BEAT",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "englishman",
      emotion: "serious",
      sourceIdx: 1,
      text: "这里有监狱督察德·博维尔转让的二十万法郎债权——按四厘半年息存了近五年，本下月十五日各付半。",
      covers: ["F29_06"],
      callback: {
        fromLabel: "第二十八章 · 第二幕",
        title: "前日买下的二十万法郎债权",
        quote: "这二十万法郎原定本月十五日兑付一半，下月十五日兑付另一半。",
        note: "英国访客前一日刚在诺艾耶街十五号以十足现钞从监狱督察德·博维尔手中接过这笔女儿嫁妆债权，次日便端上了莫雷尔的书案。"
      }
    },
    {
      id: "c29_15",
      type: "BEAT",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "englishman",
      emotion: "serious",
      sourceIdx: 1,
      text: "另有短期票据三万二千五百，及帕斯卡尔、怀尔德与特纳月底近五万五千，共计二十八万七千五百法郎。",
      covers: ["F29_06"],
      unlockRel: "rel_bills_287k"
    },
    {
      id: "c29_16",
      type: "BEAT",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "morrel",
      emotion: "anxious",
      sourceIdx: 1,
      text: "二十八万七千五百法郎……我都认账。",
      covers: ["F29_06"]
    },
    {
      id: "c29_17",
      type: "BEAT",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "englishman",
      emotion: "serious",
      sourceIdx: 1,
      text: "我不瞒您，马赛城里如今盛传您已无力清偿债务。请以君子之言相告：您还能如期兑付吗？",
      covers: ["F29_07"]
    },
    {
      id: "c29_18",
      type: "BEAT",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "morrel",
      emotion: "anxious",
      sourceIdx: 1,
      text: "先父执掌三十五年，我接掌二十四年多，凡签有莫雷尔父子公司字样的票据，从未有过一次拒付！",
      covers: ["F29_07"]
    },
    {
      id: "c29_19",
      type: "ECHO_CHOICE",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 1,
      text: "对方逼问得近乎残酷；面对握有二十八万余债权的陌生大债主，莫雷尔该作何应答？",
      choice: {
        eyebrow: "命运回响 · 商誉抉择",
        title: "在濒临停付的悬崖边，是否坦白底牌？",
        desc: "谎言或许能换得片刻喘息，但莫雷尔父子公司两代人立足马赛的根本，唯有坦诚与信誉。",
        options: [
          {
            label: "以君子之诚和盘托出",
            sub: "坦言成败全系于法老号归航，否则只怕被迫停付。",
            isCanon: true,
            traits: { candor: 2, mercy: 1 },
            covers: ["F29_07"]
          },
          {
            label: "强撑门面，托词自有周转之策",
            sub: "暂隐博凯尔变卖实情，试探能否用往日信誉稳住来客。",
            isCanon: false,
            traits: { guile: 2 },
            echoBeats: [
              {
                speaker: "morrel",
                emotion: "suspicious",
                text: "马赛谣言岂可尽信？本号根基深厚，尚有几位老友商行可资融通周转。"
              },
              {
                speaker: "englishman",
                emotion: "amused",
                text: "若是融通无碍，德·博维尔、帕斯卡尔与怀尔德等商号又何必急着将二十八万余票据脱手？"
              },
              {
                speaker: "narrator",
                emotion: "neutral",
                text: "回响消散：一语道破虚实，莫雷尔羞愧垂首，终究无法违心欺人。"
              }
            ]
          }
        ]
      }
    },
    {
      id: "c29_20",
      type: "BEAT",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "morrel",
      emotion: "anxious",
      sourceIdx: 1,
      text: "若法老号平安归港，我就付得起；可若这最后的指望落空，只怕我将被迫宣告停付。",
      covers: ["F29_07"],
      callback: {
        fromLabel: "第二十七章 · 第三幕",
        title: "加尔桥客栈听闻的破产绝境",
        quote: "如今他全部指望就系在当年可怜的唐泰斯掌管过的那艘‘法老号’身上——那船正载着一批胭脂虫与靛蓝从东印度返航。倘若这艘船也像其余几艘一样沉没，他就彻底完了。",
        note: "卡德鲁斯在加尔桥客栈里叹息过的莫雷尔商行绝境，此刻正由白发船东本人一字一句亲口印证。"
      }
    },
    {
      id: "c29_21",
      type: "BEAT",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "morrel",
      emotion: "anxious",
      sourceIdx: 1,
      text: "在商场上，先生，人是没有朋友的，只有业务往来户。法老号若沉，我便彻底破产了！",
      covers: ["F29_07"]
    },
    {
      id: "c29_22",
      type: "BEAT",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "englishman",
      emotion: "neutral",
      sourceIdx: 1,
      text: "我来时正瞧见一艘商船进港——莫非那也不是您的船，倒可能带回法老号的消息？",
      covers: ["F29_08"]
    },
    {
      id: "c29_23",
      type: "BEAT",
      act: 2,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "书房对谈",
      speaker: "morrel",
      emotion: "anxious",
      sourceIdx: 1,
      text: "屋顶瞭望亭的年轻人已报过：那是波尔多的吉伦特号。法老号二月五日离加尔各答，早该在一个月前到了。",
      covers: ["F29_08"]
    },

    // ==================== ACT 3 ====================
    {
      id: "c29_24",
      type: "BEAT",
      act: 3,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 2,
      text: "骤然间楼梯传来慌乱脚步与压抑呜咽；锁孔轻响，莫雷尔颤声喃喃：只有科克莱斯和朱莉有那把钥匙。",
      covers: ["F29_09"]
    },
    {
      id: "c29_25",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "julie",
      emotion: "tears",
      sourceIdx: 2,
      text: "啊，父亲！请原谅女儿带来噩耗——鼓起勇气啊！",
      covers: ["F29_09"]
    },
    {
      id: "c29_26",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "morrel",
      emotion: "anxious",
      sourceIdx: 2,
      text: "这么说，法老号已经沉了？那船员们呢？",
      covers: ["F29_09"]
    },
    {
      id: "c29_27",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "julie",
      emotion: "tears",
      sourceIdx: 2,
      text: "都得救了，是被刚刚进港的吉伦特号救起来的！",
      covers: ["F29_09"]
    },
    {
      id: "c29_28",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "morrel",
      emotion: "joy",
      sourceIdx: 2,
      text: "感谢主啊，您到底只打击了我一个人！都进来吧，我料想你们都在门外候着呢。",
      covers: ["F29_09"]
    },
    {
      id: "c29_29",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 2,
      text: "一向沉静的英国人眼角也湿润了。莫雷尔夫人、埃马纽埃尔与七八名赤膊水手涌至门前。",
      covers: ["F29_09", "F29_10"]
    },
    {
      id: "c29_30",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 2,
      text: "一见这群法老号水手，英国人浑身一震、本能向前迈出一步，随即强自克制，悄然退入最昏暗的角落。",
      covers: ["F29_10"],
      subtext: {
        label: "暗角敛身",
        text: "这几张饱经海风的粗犷面孔竟令素来沉静如石的银行职员失态一震——他仿佛绝不愿让这批老水手看清自己的正脸。"
      }
    },
    {
      id: "c29_31",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "emmanuel",
      emotion: "serious",
      sourceIdx: 2,
      text: "佩内隆，上前来，把经过原原本本说一遍。",
      covers: ["F29_11"]
    },
    {
      id: "c29_32",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "penelon",
      emotion: "neutral",
      sourceIdx: 2,
      text: "日安，莫雷尔先生！高马尔船长病倒留在帕尔马养病，过不了几天就会生龙活虎回来。",
      covers: ["F29_11"],
      unlockChars: ["penelon"]
    },
    {
      id: "c29_33",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "penelon",
      emotion: "serious",
      sourceIdx: 2,
      text: "我们在布朗角与博哈多尔角间遇上黑云风暴，船长喊收两道缩帆索、降下顶帆，可风扑得太猛！",
      covers: ["F29_12"],
      unlockNote: "n29_cape_boyador"
    },
    {
      id: "c29_34",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "englishman",
      emotion: "serious",
      sourceIdx: 2,
      text: "在那片纬度，这远远不够；换作是我，中帆得收四道缩帆索，再把后桅纵帆也卷起来。",
      covers: ["F29_12"],
      callback: {
        fromLabel: "第一章 · 第一幕",
        title: "十四年前驾驭法老号的内行",
        quote: "即便真出了什么变故，也绝不是船身本身出了差错，因为大船进港时处处显露出驾驭精熟的模样——船锚已经吊起备妥，船首斜桁的支索已然松开",
        note: "这位自称罗马银行职员的英国访客，竟对西非纬度收帆法度与法老号的老旧船龄了如指掌，令老舵手佩内隆大为震惊。"
      }
    },
    {
      id: "c29_35",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "penelon",
      emotion: "neutral",
      sourceIdx: 2,
      text: "我们做得更彻底，先生——拨舵顺风逃命，卸净中帆光着桅杆狂奔！",
      covers: ["F29_12"]
    },
    {
      id: "c29_36",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "englishman",
      emotion: "serious",
      sourceIdx: 2,
      text: "那船年纪太老了，禁不起这么冒险。",
      covers: ["F29_12"]
    },
    {
      id: "c29_37",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "penelon",
      emotion: "serious",
      sourceIdx: 2,
      text: "正是这话要了她的命！颠簸十二小时后底舱裂口灌水三英尺，抽了四小时大伙快绝望，船长提双枪督泵！",
      covers: ["F29_13"]
    },
    {
      id: "c29_38",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "englishman",
      emotion: "amused",
      sourceIdx: 2,
      text: "干得好！",
      covers: ["F29_13"]
    },
    {
      id: "c29_39",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "penelon",
      emotion: "serious",
      sourceIdx: 2,
      text: "水仍涨到五英尺，船长死活不肯弃船，我一把抱起他扔进小艇才跃身——甲板立时如排炮炸裂！",
      covers: ["F29_13"]
    },
    {
      id: "c29_40",
      type: "BEAT",
      act: 3,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "噩耗视点",
      speaker: "penelon",
      emotion: "neutral",
      sourceIdx: 2,
      text: "我们八个人在海上断粮断水漂了三天，险些抓阄充饥，幸亏吉伦特号瞧见信号救起大伙！",
      covers: ["F29_14"],
      unlockRel: "rel_pharaon_lost"
    },

    // ==================== ACT 4 ====================
    {
      id: "c29_41",
      type: "BEAT",
      act: 4,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "船东视点",
      speaker: "morrel",
      emotion: "anxious",
      sourceIdx: 3,
      text: "一切都是天命。科克莱斯，按三月工钱每人发二百法郎——钱已非我所有，恕不能再加二百赏钱。",
      covers: ["F29_15"]
    },
    {
      id: "c29_42",
      type: "BEAT",
      act: 4,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "船东视点",
      speaker: "penelon",
      emotion: "serious",
      sourceIdx: 3,
      text: "大伙儿一致说，眼下每人领五十法郎就够用，剩下的工钱我们等着就是。",
      covers: ["F29_15"]
    },
    {
      id: "c29_43",
      type: "BEAT",
      act: 4,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "船东视点",
      speaker: "morrel",
      emotion: "anxious",
      sourceIdx: 3,
      text: "拿着吧，我的朋友们！我再没有船、也没有钱造船了，若能找着别家东家，你们完全自由了。",
      covers: ["F29_16"]
    },
    {
      id: "c29_44",
      type: "BEAT",
      act: 4,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "船东视点",
      speaker: "penelon",
      emotion: "serious",
      sourceIdx: 3,
      text: "没有钱？那您就别开工钱嘛！我们也能像法老号那样，光着桅杆硬撑过去！",
      covers: ["F29_16"],
      unlockRel: "rel_crew_farewell"
    },
    {
      id: "c29_45",
      type: "ECHO_CHOICE",
      act: 4,
      stage: "bg_pharaon_crew_tidings",
      location: "莫雷尔二楼私室",
      pov: "船东视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 3,
      text: "八名赤膊老水手宁愿免薪共渡难关；心碎的莫雷尔几乎落泪，该如何回应这份厚谊？",
      choice: {
        eyebrow: "命运回响 · 主仆情义",
        title: "是否接受水手免薪留守的请求？",
        desc: "在一切资财早已属于债主的绝境里，不拖累忠仆，是旧派船东最后的体面。",
        options: [
          {
            label: "强忍热泪，命埃马纽埃尔照章发足二百法郎",
            sub: "不肯亏欠水手半文，也不忍让老伙计陪自己一同沉船。",
            isCanon: true,
            traits: { mercy: 2, candor: 1 },
            covers: ["F29_16"]
          },
          {
            label: "留住老班底，赊账等来年东山再起",
            sub: "动容之下允诺他们暂领五十法郎留守旧港待命。",
            isCanon: false,
            traits: { iron: 1, mercy: 1 },
            echoBeats: [
              {
                speaker: "morrel",
                emotion: "joy",
                text: "好兄弟，既然你们不弃，我就暂留你们的名册，等我熬过这关再造新船！"
              },
              {
                speaker: "narrator",
                emotion: "neutral",
                text: "话出口却瞥见桌角那叠二十八万七千五百法郎的到期票据，莫雷尔骤然心冷——他连明日都未必能撑过。"
              },
              {
                speaker: "morrel",
                emotion: "anxious",
                text: "不行，我怎能拿空话耽误你们一家老小的生计……埃马纽埃尔，还是按二百法郎全数发给他们！"
              }
            ]
          }
        ]
      }
    },
    {
      id: "c29_46",
      type: "BEAT",
      act: 4,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "船东视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 3,
      text: "水手与家眷退场时，朱莉朝角落里的陌生人投去哀婉恳求的一瞥，冷峻英国人竟回以意外一哂。",
      covers: ["F29_17"]
    },
    {
      id: "c29_47",
      type: "BEAT",
      act: 4,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "船东视点",
      speaker: "englishman",
      emotion: "neutral",
      sourceIdx: 3,
      text: "我看出来了，一场绝非您咎由自取的惨祸压垮了您，这反倒更坚定我想为您效劳的心意。您要宽限多久？",
      covers: ["F29_18"],
      callback: {
        fromLabel: "第二十八章 · 第五幕",
        title: "买债之举的真正去向",
        quote: "“我要的东西全都找齐了；现在轮到我履行诺言了。请您给我写一张简单的债权转让书，在上面注明现款已收讫，我这就把钱点给您。”",
        note: "前日豪掷二十万现钞买下高风险债权看似反常，直至此刻主动向穷途末路的莫雷尔展期宽限，方才显出其中深意。"
      }
    },
    {
      id: "c29_48",
      type: "BEAT",
      act: 4,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "船东视点",
      speaker: "morrel",
      emotion: "anxious",
      sourceIdx: 3,
      text: "宽限一阵就能保住我的名誉与性命。若蒙垂怜——两个月，可好？",
      covers: ["F29_18"]
    },
    {
      id: "c29_49",
      type: "BEAT",
      act: 4,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "船东视点",
      speaker: "englishman",
      emotion: "amused",
      sourceIdx: 3,
      text: "我给您三个月，责任由我一人担承。今天是六月五日——把票据展期到九月五日上午十一点整！",
      covers: ["F29_18"],
      unlockRel: "rel_three_months"
    },
    {
      id: "c29_50",
      type: "BEAT",
      act: 4,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "船东视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 3,
      text: "墙上的挂钟指针恰好指着十一点。莫雷尔低声立誓，轻得连面前的英国人也未曾听清。",
      covers: ["F29_18", "F29_19"]
    },
    {
      id: "c29_51",
      type: "BEAT",
      act: 4,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室",
      pov: "船东视点",
      speaker: "morrel",
      emotion: "anxious",
      sourceIdx: 3,
      text: "我会恭候您的，届时必如数奉还——否则您见到的便是我的尸身。",
      covers: ["F29_19"],
      subtext: {
        label: "死志藏心",
        text: "若连三个月都无力保住莫雷尔父子公司五十九年的清白签名，绝不苟活于破产的耻辱之中。"
      }
    },
    {
      id: "c29_52",
      type: "INSPECT",
      act: 4,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室 · 展期定约",
      pov: "船东视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 3,
      text: "旧单尽数销毁，新票签押落墨。请细查书房内四处决定莫雷尔家命运的关键物证：",
      hotspots: [
        {
          id: "hs29_ledger",
          x: 22,
          y: 72,
          tag: "债务明细",
          title: "摊开的债务总账",
          body: "记录着莫雷尔父子公司两代五十九年的清白账目，如今却只剩一列列无从弥补的赤字与到期单据。",
          quote: "凡是签有‘莫雷尔父子公司’字样的票据，还从未有过一次遭到拒付。",
          covers: ["F29_05", "F29_07"],
          unlockClue: "莫雷尔两代五十九年零拒付信誉与濒危债务总账"
        },
        {
          id: "hs29_bills",
          x: 50,
          y: 68,
          tag: "三笔归集",
          title: "二十八万七千五百法郎展期票据",
          body: "英国访客将德·博维尔二十万、短期三万二千五百及帕斯卡尔等近五万五千全部收归一手，又慷慨销毁旧单、统一换签展期三月。",
          quote: "票据当场换签一新，旧单尽数销毁，这位穷途末路的船主总算赢来了三个月筹措资金的喘息之机。",
          covers: ["F29_06", "F29_19"],
          unlockClue: "287,500法郎三笔归集票据统一展期三个月"
        },
        {
          id: "hs29_clock",
          x: 67,
          y: 26,
          tag: "生死时限",
          title: "指向十一点整的挂钟",
          body: "六月五日上午十一点，钟针恰好落定；英国访客定下九月五日上午十一点整之约，也成了莫雷尔暗自立下的生死大限。",
          quote: "到了九月五日上午十一点整（墙上的挂钟指针恰好指着十一点），我会亲自前来收款。",
          covers: ["F29_18", "F29_19"],
          unlockClue: "六月五日至九月五日上午十一时整的生死期限"
        },
        {
          id: "hs29_telescope",
          x: 48,
          y: 46,
          tag: "空望归帆",
          title: "望向旧港的黄铜望远镜",
          body: "埃马纽埃尔日日守在屋顶瞭望亭期盼法老号归帆，最终望来的却是载着八名遇险船员返港的波尔多商船吉伦特号。",
          quote: "‘法老号’是二月五日离开加尔各答的；她本该在一个月前就到了。",
          covers: ["F29_08", "F29_14"],
          unlockClue: "法老号失事沉没与吉伦特号救回全员八人"
        }
      ]
    },
    {
      id: "c29_53",
      type: "DOCUMENT_INSPECT",
      act: 4,
      stage: "bg_morrel_study_ledger",
      location: "莫雷尔二楼私室 · 展期契据",
      pov: "船东视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 3,
      text: "请逐条核检这份签押于一八二九年六月五日上午十一时的《展期票据总清单》：",
      document: {
        eyebrow: "证物亲检 · 1829年6月5日 · 马赛莫雷尔商行",
        title: "《莫雷尔父子公司展期票据总清单》",
        subtitle: "点选清单中带暗红虚线标记的四处关键条款，核实三笔债权归集与九月五日之约",
        envelope: "罗马汤姆森与弗伦奇商行 · 机要职员亲办",
        waxSeal: "延",
        dateLine: "马赛 · 莫雷尔父子公司内室 · 1829年6月5日上午11时正",
        salutation: "兹由罗马汤姆森与弗伦奇商行机要职员与马赛莫雷尔父子公司立据换签如下：",
        handwritingStyle: "ledger",
        doneButtonLabel: "收起票据清单，送客下楼",
        paragraphs: [
          ["第一项：由监狱督察德·博维尔先生转让本行之债权本金 ", { markId: "m29_1", text: "二十万法郎整（年息四厘半，原定本月十五日与下月十五日各兑一半）" }, "。"],
          ["第二项：由各原持票人背书转让本行之莫雷尔亲签短期票据 ", { markId: "m29_2", text: "三万二千五百法郎整，连同帕斯卡尔商行及怀尔德与特纳商行月底到期票据近五万五千法郎，三项合共二十八万七千五百法郎" }, "。"],
          ["展期特约：本行机要职员独担全责，同意销毁旧单，", { markId: "m29_3", text: "将上述全数票据统一展期三个月——自今日六月五日起，延至一八二九年九月五日上午十一时正亲临收兑" }, "。"],
          ["立据人签押：皮埃尔·莫雷尔（谨以两代五十九年商誉担保，", { markId: "m29_4", text: "届期必如数奉还全部本息，决不令莫雷尔父子公司签名蒙羞" }, "）。"]
        ],
        enExcerpt: "\"Well, renew these bills up to the 5th of September; and on the 5th of September at eleven o'clock (the hand of the clock pointed to eleven), I shall come to receive the money.\" — \"I shall expect you,\" returned Morrel; \"and I will pay you—or I shall be dead.\"",
        marks: [
          {
            id: "m29_1",
            tag: "大额首债",
            label: "德·博维尔二十万法郎债权",
            body: "正是前一日英国访客在诺艾耶街十五号以十足现钞买下的大额债权，原本只需十日便会引爆莫雷尔商行挤兑。",
            quote: "“是监狱督察德·博维尔先生转让给本行的二十万法郎债权。您自然承认欠他这笔钱吧？”",
            covers: ["F29_06"]
          },
          {
            id: "m29_2",
            tag: "债权归集",
            label: "二十八万七千五百法郎全额收拢",
            body: "英国访客将马赛多家商号手中即将到期的莫雷尔票据尽数买拢在手，使自己一跃成为能决定商行生死的首要债主。",
            quote: "合计将近五万五千法郎；总计二十八万七千五百法郎。",
            covers: ["F29_06"]
          },
          {
            id: "m29_3",
            tag: "破格宽限",
            label: "由两个月主动放宽至三个月",
            body: "莫雷尔本仅敢恳求两个月宽限，英国访客却力排商行常规、独揽责任给予整整三个月，并把钟面指向的十一点定为精确兑付时刻。",
            quote: "“哦，一切责任由我一人担承。今天是六月五日。”",
            covers: ["F29_18"]
          },
          {
            id: "m29_4",
            tag: "无声死志",
            label: "签名背后的生死赌注",
            body: "纸面写的是五十九年商誉担保，耳语吐露的却是“否则您见到的便是我的尸身”——九月五日上午十一点将成为倒计时的终点。",
            quote: "“届时我必如数奉还——否则您见到的便是我的尸身。”",
            covers: ["F29_07", "F29_19"]
          }
        ]
      }
    },

    // ==================== ACT 5 ====================
    {
      id: "c29_54",
      type: "BEAT",
      act: 5,
      stage: "cg_staircase_sinbad_oath",
      location: "马赛 · 莫雷尔宅楼梯与庭院",
      pov: "临别视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 4,
      text: "英国人淡然收下千恩万谢，在楼梯上遇见佯作下楼、实则专程候他的朱莉。",
      covers: ["F29_20"]
    },
    {
      id: "c29_55",
      type: "BEAT",
      act: 5,
      stage: "cg_staircase_sinbad_oath",
      location: "马赛 · 莫雷尔宅楼梯与庭院",
      pov: "临别视点",
      speaker: "englishman",
      emotion: "serious",
      sourceIdx: 4,
      text: "小姐，总有一天您会收到一封署名为“水手辛巴德”的信。无论吩咐多离奇，请务必照做不误。",
      covers: ["F29_20"],
      unlockNote: "n29_sinbad_name"
    },
    {
      id: "c29_56",
      type: "BEAT",
      act: 5,
      stage: "cg_staircase_sinbad_oath",
      location: "马赛 · 莫雷尔宅楼梯与庭院",
      pov: "临别视点",
      speaker: "julie",
      emotion: "joy",
      sourceIdx: 4,
      text: "是的，先生！我向您起誓，我一定照办！",
      covers: ["F29_20"]
    },
    {
      id: "c29_57",
      type: "BEAT",
      act: 5,
      stage: "cg_staircase_sinbad_oath",
      location: "马赛 · 莫雷尔宅楼梯与庭院",
      pov: "临别视点",
      speaker: "englishman",
      emotion: "amused",
      sourceIdx: 4,
      text: "永别了，小姐。愿您永葆纯善，我深信上天必会降福于您，把埃马纽埃尔赐给您作夫婿。",
      covers: ["F29_20"],
      unlockRel: "rel_sinbad_oath"
    },
    {
      id: "c29_58",
      type: "BEAT",
      act: 5,
      stage: "cg_staircase_sinbad_oath",
      location: "马赛 · 莫雷尔宅庭院",
      pov: "临别视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 4,
      text: "朱莉双颊绯红如玫瑰，斜倚扶手。步入庭院，英国人见佩内隆左右手各攥着一卷一百法郎银币踌躇难决。",
      covers: ["F29_20"]
    },
    {
      id: "c29_59",
      type: "BEAT",
      act: 5,
      stage: "cg_staircase_sinbad_oath",
      location: "马赛 · 莫雷尔宅庭院",
      pov: "临别视点",
      speaker: "englishman",
      emotion: "neutral",
      sourceIdx: 4,
      text: "跟我来，我的朋友，我有话要同你谈。",
      covers: ["F29_20"],
      subtext: {
        label: "院中密召",
        text: "展期三个月、嘱托朱莉候信、再单独唤走法老号老舵手佩内隆——这位神秘英国访客在离开马赛前，已在暗中布下三步深棋。"
      }
    },
    {
      id: "c29_60",
      type: "DEDUCE",
      act: 5,
      stage: "cg_staircase_sinbad_oath",
      location: "第二十九章 · 暗流推理",
      pov: "临别视点",
      speaker: "narrator",
      emotion: "neutral",
      sourceIdx: 4,
      text: "请将本章四条反常举动分别连向对应人物，拼出英国访客临行前的三路暗线：",
      deduce: {
        mode: "link",
        eyebrow: "第二十九章 · 暗流连线推理",
        title: "谁在暗中布下护佑莫雷尔商行的三路棋？",
        desc: "点选左侧线索卡，再点选右侧对应人物，将本章四处耐人寻味的伏笔逐一配对。",
        clues: [
          "见赤膊水手浑身一震退入暗角，却脱口指出“收四道缩帆索”与“船年纪太老”",
          "两代五十九年从未拒付，暗自立下九月五日十一时“不还钱便见尸身”的决意",
          "临别在楼梯上郑重起誓，日后必无条件遵从“水手辛巴德”的离奇来信",
          "左右手各攥一卷一百法郎银币踌躇不决，被英国访客单独唤去院中密谈"
        ],
        linkPairs: [
          {
            id: "lp29_1",
            tag: "线索一 · 航海内行",
            clueTitle: "精熟帆索与法老号船龄",
            clueDesc: "见水手一震退入暗角，脱口点破该纬度应收四道缩帆索且旧船经不起冒险。",
            suspectName: "英国访客",
            suspectRole: "罗马银行机要职员",
            avatarKey: "englishman_serious",
            wrongHint: "想一想，是谁在书房角落里骤然发声指点高马尔船长操船？"
          },
          {
            id: "lp29_2",
            tag: "线索二 · 五十九年清誉",
            clueTitle: "九月五日十一时的无声死志",
            clueDesc: "面对287,500法郎重债获宽限三月，却在极低耳语中立下以死护誉之誓。",
            suspectName: "皮埃尔·莫雷尔",
            suspectRole: "莫雷尔父子公司船东",
            avatarKey: "morrel_anxious",
            wrongHint: "那是两代五十九年从未拒付一张票据的老船东。"
          },
          {
            id: "lp29_3",
            tag: "线索三 · 阶前密约",
            clueTitle: "“水手辛巴德”来信之誓",
            clueDesc: "哀求眼神换来冷峻陌生人罕见一哂，随后在楼梯上许下绝对服从密信的誓言。",
            suspectName: "朱莉·莫雷尔",
            suspectRole: "莫雷尔爱女 · 16–17岁",
            avatarKey: "julie_joy",
            wrongHint: "再回看第五幕楼梯间，英国访客把“水手辛巴德”的密嘱托付给了谁？"
          },
          {
            id: "lp29_4",
            tag: "线索四 · 庭院召见",
            clueTitle: "手攥两卷银币的忠厚老舵手",
            clueDesc: "愿免薪陪东家“光着桅杆硬撑”，下楼到院中后被英国访客亲口叫走密谈。",
            suspectName: "佩内隆",
            suspectRole: "法老号老舵手",
            avatarKey: "penelon_serious",
            wrongHint: "想想在庭院里攥着两卷一百法郎银币不肯收下、被叫去谈话的老水手。"
          }
        ],
        suspectOrder: [2, 0, 3, 1],
        successFeedback: "丝丝入扣！先归集287,500法郎债单展期三个月至九月五日上午十一时，再嘱托朱莉静候“水手辛巴德”来信，最后在院中唤走法老号老舵手佩内隆——三路棋子已然落定，静待九月五日钟声响起。",
        options: [
          {
            label: "英国访客以展期稳住债局，以辛巴德密信托付朱莉，再以院中密谈启用佩内隆",
            correct: true,
            feedback: "完全准确！三条暗线严密指向三个月后的九月五日上午十一点整。"
          },
          {
            label: "英国访客只是为了多赚三个月高额利息，顺路雇佣佩内隆去罗马当车夫",
            correct: false,
            feedback: "原著里英国访客独揽全责放宽期限，更熟知法老号船龄与帆索，绝非寻常放贷客。"
          },
          {
            label: "英国访客打算在九月五日查封莫雷尔货栈，提前拉拢朱莉和佩内隆作证",
            correct: false,
            feedback: "他听闻船员生还时眼角湿润、对朱莉微笑祝福，举动全在暗中相助。"
          }
        ],
        unlockRel: "rel_sinbad_oath"
      }
    }
  ],

  QA_PRESETS: [
    {
      q: "昔日繁荣的莫雷尔商行如今还剩哪些人留守？",
      keywords: ["莫雷尔商行", "留守", "埃马纽埃尔", "科克莱斯", "职员"],
      a: "昔日挤满长廊与货栈的众多职员已散尽，如今只剩两人：二十三四岁倾心朱莉的青年职员埃马纽埃尔，以及兼任仆役、精熟乘法表的独眼老出纳科克莱斯。"
    },
    {
      q: "为什么莫雷尔称科克莱斯是“出纳里的明珠”？",
      keywords: ["科克莱斯", "明珠", "十四苏", "五十埃居", "乘法表"],
      a: "科克莱斯二十年见证商行分毫不差兑付票据，上月在现金里核出多出十四个苏，傍晚便如数呈交莫雷尔；莫雷尔称赞他为“出纳里的明珠”，令他比获赏五十个埃居还开心。"
    },
    {
      q: "莫雷尔是如何撑过上月底的到期付款的？",
      keywords: ["博凯尔", "集市", "首饰", "银器", "上月底"],
      a: "他唯恐本地典当引发挤兑流言，便暗自远赴博凯尔集市典卖了妻子和女儿的首饰以及部分银器，勉强渡过上月底，但如今家底已彻底枯竭。"
    },
    {
      q: "罗马汤姆森与弗伦奇商行的英国访客何时登门？",
      keywords: ["汤姆森", "弗伦奇", "博维尔", "登门", "英国访客"],
      a: "就在拜访监狱督察德·博维尔的次日，他登门莫雷尔商行，拒绝与埃马纽埃尔多谈，随科克莱斯上楼时遇见朱莉，随即进入莫雷尔二楼私室。"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c29_01": "./assets/ch29/audio/c29_01.m4a",
    "c29_02": "./assets/ch29/audio/c29_02.m4a",
    "c29_03": "./assets/ch29/audio/c29_03.m4a",
    "c29_04": "./assets/ch29/audio/c29_04.m4a",
    "c29_05": "./assets/ch29/audio/c29_05.m4a",
    "c29_06": "./assets/ch29/audio/c29_06.m4a",
    "c29_07": "./assets/ch29/audio/c29_07.m4a",
    "c29_08": "./assets/ch29/audio/c29_08.m4a",
    "c29_09": "./assets/ch29/audio/c29_09.m4a",
    "c29_10": "./assets/ch29/audio/c29_10.m4a",
    "c29_11": "./assets/ch29/audio/c29_11.m4a",
    "c29_12": "./assets/ch29/audio/c29_12.m4a",
    "c29_13": "./assets/ch29/audio/c29_13.m4a",
    "c29_14": "./assets/ch29/audio/c29_14.m4a",
    "c29_15": "./assets/ch29/audio/c29_15.m4a",
    "c29_16": "./assets/ch29/audio/c29_16.m4a",
    "c29_17": "./assets/ch29/audio/c29_17.m4a",
    "c29_18": "./assets/ch29/audio/c29_18.m4a",
    "c29_19": "./assets/ch29/audio/c29_19.m4a",
    "c29_19__e1_0": "./assets/ch29/audio/c29_19__e1_0.m4a",
    "c29_19__e1_1": "./assets/ch29/audio/c29_19__e1_1.m4a",
    "c29_19__e1_2": "./assets/ch29/audio/c29_19__e1_2.m4a",
    "c29_20": "./assets/ch29/audio/c29_20.m4a",
    "c29_21": "./assets/ch29/audio/c29_21.m4a",
    "c29_22": "./assets/ch29/audio/c29_22.m4a",
    "c29_23": "./assets/ch29/audio/c29_23.m4a",
    "c29_24": "./assets/ch29/audio/c29_24.m4a",
    "c29_25": "./assets/ch29/audio/c29_25.m4a",
    "c29_26": "./assets/ch29/audio/c29_26.m4a",
    "c29_27": "./assets/ch29/audio/c29_27.m4a",
    "c29_28": "./assets/ch29/audio/c29_28.m4a",
    "c29_29": "./assets/ch29/audio/c29_29.m4a",
    "c29_30": "./assets/ch29/audio/c29_30.m4a",
    "c29_31": "./assets/ch29/audio/c29_31.m4a",
    "c29_32": "./assets/ch29/audio/c29_32.m4a",
    "c29_33": "./assets/ch29/audio/c29_33.m4a",
    "c29_34": "./assets/ch29/audio/c29_34.m4a",
    "c29_35": "./assets/ch29/audio/c29_35.m4a",
    "c29_36": "./assets/ch29/audio/c29_36.m4a",
    "c29_37": "./assets/ch29/audio/c29_37.m4a",
    "c29_38": "./assets/ch29/audio/c29_38.m4a",
    "c29_39": "./assets/ch29/audio/c29_39.m4a",
    "c29_40": "./assets/ch29/audio/c29_40.m4a",
    "c29_41": "./assets/ch29/audio/c29_41.m4a",
    "c29_42": "./assets/ch29/audio/c29_42.m4a",
    "c29_43": "./assets/ch29/audio/c29_43.m4a",
    "c29_44": "./assets/ch29/audio/c29_44.m4a",
    "c29_45": "./assets/ch29/audio/c29_45.m4a",
    "c29_45__e1_0": "./assets/ch29/audio/c29_45__e1_0.m4a",
    "c29_45__e1_1": "./assets/ch29/audio/c29_45__e1_1.m4a",
    "c29_45__e1_2": "./assets/ch29/audio/c29_45__e1_2.m4a",
    "c29_46": "./assets/ch29/audio/c29_46.m4a",
    "c29_47": "./assets/ch29/audio/c29_47.m4a",
    "c29_48": "./assets/ch29/audio/c29_48.m4a",
    "c29_49": "./assets/ch29/audio/c29_49.m4a",
    "c29_50": "./assets/ch29/audio/c29_50.m4a",
    "c29_51": "./assets/ch29/audio/c29_51.m4a",
    "c29_53": "./assets/ch29/audio/c29_53.m4a",
    "c29_54": "./assets/ch29/audio/c29_54.m4a",
    "c29_55": "./assets/ch29/audio/c29_55.m4a",
    "c29_56": "./assets/ch29/audio/c29_56.m4a",
    "c29_57": "./assets/ch29/audio/c29_57.m4a",
    "c29_58": "./assets/ch29/audio/c29_58.m4a",
    "c29_59": "./assets/ch29/audio/c29_59.m4a",
    "c29_60": "./assets/ch29/audio/c29_60.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END
});
