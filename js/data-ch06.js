/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第六章：代理国王检察官
   Compiled losslessly from 1846 public-domain English translation (PG #1184)
   Full v2.9.0 showcase: INSPECT, DOCUMENT_INSPECT, SUBTEXT, CALLBACK, ECHO, DEDUCE
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch06",
  number: 6,
  shortLabel: "第六章",
  title: "代理国王检察官",
  fullTitle: "第一卷 第六章：代理国王检察官",
  cover: "./assets/ch06/bg_puget_banquet.webp",
  sizeLabel: "2.5MB",
  summary: "就在爱德蒙喜宴同一时辰，大林荫道街美杜莎喷泉对面的皮热贵族府邸也正摆开订婚盛筵。二十七岁的代理国王检察官维尔福舌灿莲花、切割曾任帝国参议员的亲父诺瓦蒂埃旧账，更得知国王路易十八亲口垂青“维尔福”名讳；话音未落，仆人低语急报——一封直指爱德蒙·唐泰斯的匿名密报，正将人犯押进他的宅邸。",
  castPreview: [
    { name: "维尔福", meta: "27岁代理检察官", src: "./assets/ch06/villefort_neutral.webp", border: "#5c7ca8" },
    { name: "勒内", meta: "19岁贵族未婚妻", src: "./assets/ch06/renee_neutral.webp", border: "#d69eb8" },
    { name: "圣梅朗侯爵夫人", meta: "50岁保王派贵妇", src: "./assets/ch06/marquise_neutral.webp", border: "#9c5578" },
    { name: "圣梅朗侯爵", meta: "62岁老贵族", src: "./assets/ch06/marquis_neutral.webp", border: "#c9a86a" },
    { name: "萨尔维厄伯爵", meta: "55岁王室侍从官", src: "./assets/ch06/salvieux_neutral.webp", border: "#a0895c" }
  ],
  nextChapterId: "ch07",
  nextChapterPreview: "第七章：审讯（维尔福连夜赶回宅邸提审爱德蒙·唐泰斯，命运的初审即将开庭）",
  endingTitle: "代理国王检察官 · 满心天堂",
  endingQuote: "“倘若你盼着我早日扶正成为国王检察官，就得盼着我碰上几桩凶险棘手的顽疾。”",
  deduceSummary: "看穿维尔福双面野心：切割诺瓦蒂埃、迎合国王垂青、借大案登青云梯",
  endingPlate: "cg_villefort_letter",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第六章《代理国王检察官》全部 20 处原著关键情节：从大林荫道街美杜莎喷泉对面的皮热贵族府邸与圣路易十字祝酒、维尔福评点罗伯斯庇尔与拿破仑两大平等观，到圣梅朗侯爵夫人冷酷揭开“吉伦特派诺瓦蒂埃公民→帝国参议员诺瓦蒂埃伯爵”的家族旧账、维尔福以“枯老树干与新枝”决绝切割、萨尔维厄伯爵透露神圣同盟欲迁拿破仑至圣赫勒拿岛与杜伊勒里宫路易十八亲口赞誉“维尔福”，直至仆人耳语急报、维尔福当众诵读爱德蒙匿名告密信，并怀着满心天堂离席返宅提审。",
  endingHighlights: [
    { label: "已收录关键线索", value: "诺瓦蒂埃旧账 · 圣赫勒拿岛密议 · 路易十八垂青 · 宅邸候审急件" },
    { label: "核心演出与互动", value: "皮热府邸勘查 · 秘书急件亲检 · 潜台词透视 · 跨章伏笔回收" }
  ],
  defaultUnlockedChars: ["villefort", "renee", "marquise", "marquis", "salvieux"],
  defaultUnlockedNotes: ["note_puget_medusa"],
  defaultUnlockedRels: ["rel_royal_feast"],
  characterOrder: ["villefort", "renee", "marquise", "marquis", "salvieux", "noirtier", "louis18", "edmond"],
  emotionSets: {
    villefort: [["neutral","从容"],["charm","温雅"],["stern","凛冽"],["panic","失色"]],
    renee:     [["neutral","明丽"],["tender","柔情"],["alarmed","惊悸"]],
    marquise:  [["neutral","矜持"],["stern","严峻"],["tender","慈爱"]],
    marquis:   [["neutral","庄重"],["joy","欣悦"]],
    salvieux:  [["neutral","圆熟"]]
  },

  ASSETS: {
    bg_puget_banquet:    "./assets/ch06/bg_puget_banquet.webp",
    bg_salon_politics:   "./assets/ch06/bg_salon_politics.webp",
    cg_villefort_letter: "./assets/ch06/cg_villefort_letter.webp",
    villefort_neutral:   "./assets/ch06/villefort_neutral.webp",
    villefort_charm:     "./assets/ch06/villefort_charm.webp",
    villefort_stern:     "./assets/ch06/villefort_stern.webp",
    villefort_panic:     "./assets/ch06/villefort_panic.webp",
    renee_neutral:       "./assets/ch06/renee_neutral.webp",
    renee_tender:        "./assets/ch06/renee_tender.webp",
    renee_alarmed:       "./assets/ch06/renee_alarmed.webp",
    marquise_neutral:    "./assets/ch06/marquise_neutral.webp",
    marquise_stern:      "./assets/ch06/marquise_stern.webp",
    marquise_tender:     "./assets/ch06/marquise_tender.webp",
    marquis_neutral:     "./assets/ch06/marquis_neutral.webp",
    marquis_joy:         "./assets/ch06/marquis_joy.webp",
    salvieux_neutral:    "./assets/ch06/salvieux_neutral.webp"
  },

  FACT_MANIFEST: [
    { id: "F06_01", act: 1, mode: "主线+热点", label: "皮热府邸、美杜莎喷泉与另一场订婚宴", detail: "与爱德蒙婚宴几乎同时，大林荫道街美杜莎喷泉对面由皮热建造的贵族府邸举行另一场订婚宴；满座皆为辞官司法官、投奔孔代亲王的旧军官与憎恨拿破仑的贵族青年。" },
    { id: "F06_02", act: 1, mode: "主线", label: "南方五百年积怨与流放厄尔巴岛的废帝", detail: "南方五百年宗教纷争令党争尤烈；众人视昔日听一亿两千万人以十种语言欢呼、如今治下仅五六千人的厄尔巴岛小王已成废人，高谈莫斯科、莱比锡与约瑟芬离婚，欢庆拿破仑理念溃败。" },
    { id: "F06_03", act: 1, mode: "主线+热点", label: "圣路易十字勋章、哈特韦尔与满桌花束", detail: "胸佩圣路易十字勋章的圣梅朗侯爵起立敬酒路易十八，众人忆起哈特韦尔流亡岁月的和平君王，依英式礼节高举酒杯，贵妇摘下胸前花束撒满餐桌。" },
    { id: "F06_04", act: 1, mode: "主线+热点", label: "“敬爱的路易”与水晶眼眸的勒内圆场", detail: "五十岁眼神严峻的圣梅朗侯爵夫人痛斥革命党贱买封地，誉路易十八为“敬爱的路易”、斥拿破仑为“受诅咒的拿破仑”；见维尔福分神，浅棕秀发水晶明眸的勒内俏皮揽责，侯爵夫人难得流露母爱柔情。" },
    { id: "F06_05", act: 2, mode: "主线", label: "“西方穆罕默德”与平等狂热", detail: "维尔福指出波拿巴党人以狂热替代忠贞，拿破仑堪称“西方的穆罕默德”，被平庸而野心勃勃的追随者奉为领袖、立法者与平等化身。" },
    { id: "F06_06", act: 2, mode: "主线", label: "断头台与纪功柱：两种平等观与克伦威尔", detail: "面对侯爵夫人以罗伯斯庇尔反诘，维尔福将罗伯斯庇尔置于路易十五广场断头台（拉低的平等）、拿破仑置于旺多姆广场纪功柱（抬高的平等），并称热月九日与1814年4月4日为大幸之日，援引克伦威尔佐证篡位者皆有拥趸。" },
    { id: "F06_07", act: 2, mode: "主线", label: "“吉伦特派之子”刺痛与断头台往事", detail: "侯爵夫人尖刻调侃“吉伦特派的儿子难免带点旧酵母”，维尔福顿时面颊涨得通红，申辩父亲未投票处死国王，且恐怖时期险些与侯爵夫人之父死在同一座断头台上。" },
    { id: "F06_08", act: 2, mode: "主线", label: "诺瓦蒂埃旧账首曝：公民变帝国参议员", detail: "侯爵夫人毫不手软揭破双方立场截然相反：圣梅朗家誓死追随流亡亲王，而维尔福之父却火速投效新政权，从吉伦特派“诺瓦蒂埃公民”摇身一变为帝国参议员“诺瓦蒂埃伯爵”。" },
    { id: "F06_09", act: 2, mode: "选择+主线", label: "弃姓切割：诺瓦蒂埃与德·维尔福的枯干新枝", detail: "勒内出言制止翻旧账；维尔福恳求垂下遗忘之幕，宣称早已弃用父姓、断绝其政治信条——父乃波拿巴党“诺瓦蒂埃”，己乃坚定保王党“德·维尔福”，愿革命汁液随枯老树干消亡、请垂青远离母树的新枝。" },
    { id: "F06_10", act: 2, mode: "主线", label: "大赦之手与嫌疑家族的严惩重压", detail: "侯爵拍手欢呼多年大赦终于有望；侯爵夫人伸手示和，却严厉敲打：圣梅朗家曾向国王担保其忠贞，正因他出身嫌疑家族，日后撞上谋逆乱党更须铁面严惩。" },
    { id: "F06_11", act: 3, mode: "主线", label: "厄尔巴岛近患与马赛半薪军官暗潮", detail: "维尔福忧虑拿破仑驻厄尔巴岛离法国太近，马赛城满是领半薪的帝国退伍军官寻衅滋事，致使上流社会频发致命决斗、底层暗杀不断。" },
    { id: "F06_12", act: 3, mode: "主线", label: "神圣同盟密议：迁往两千法里外圣赫勒拿岛", detail: "阿图瓦伯爵侍从官萨尔维厄伯爵透露神圣同盟正筹划将拿破仑迁往赤道另一侧两千法里外的圣赫勒拿岛；侯爵夫人拍手称快，指责将其留在科西嘉、妹夫缪拉治下的那不勒斯与意大利之间实在愚蠢。" },
    { id: "F06_13", act: 3, mode: "主线", label: "1814年条约、昂甘公爵旧案与法律复仇观", detail: "维尔福担忧撕毁1814年条约，萨尔维厄冷讽当年枪决昂甘公爵也没管过条约；侯爵夫人要求严防阴谋，维尔福冷峻回应法律往往事后出动、无力挽回而只能复仇。" },
    { id: "F06_14", act: 4, mode: "主线", label: "萨尔维厄千金戏言与真实法庭惨剧", detail: "萨尔维厄千金娇声求看“好玩的大审判”；维尔福冷酷对比剧院悲剧（演员卸妆回家吃晚饭）与真实法庭（苍白囚犯押回牢房交付刽子手），吓得勒内脸色惨白。" },
    { id: "F06_15", act: 4, mode: "主线", label: "五六次死刑、暗处匕首与雄辩弑父案", detail: "维尔福将公诉比作生死决斗：已对五六名政治密谋者求处死刑，不惧退伍军人短剑，更以凭雄辩之火令被告魂飞魄散为傲；宾客齐声喝彩，并盛赞他上一桩弑父案未等刽子手动手便以辞令判死凶手。" },
    { id: "F06_16", act: 4, mode: "主线", label: "“三千两百万生灵之父”与温柔许诺", detail: "勒内替卷入政治的倒霉人求情；维尔福辩称国王乃三千两百万生灵之父，谋逆即最大规模弑父罪，但随即露出最迷人微笑，柔声许诺今后裁决必与勒内商量。" },
    { id: "F06_17", act: 4, mode: "主线", label: "《武备让位于法袍》、毁灭天使与法庭式陈词", detail: "侯爵夫人斥勒内只管鸽子、哈巴狗与刺绣；维尔福躬身引拉丁古谚“武备须让位于法袍（Cedant arma togæ）”；勒内叹愿他当医生而非毁灭天使，侯爵盼他做本省良医，维尔福顺势发表法庭式演说称父亲已痛改前非并环视效果。" },
    { id: "F06_18", act: 5, mode: "主线+证物", label: "杜伊勒里宫路易十八亲口赞誉“维尔福”", detail: "萨尔维厄转述杜伊勒里宫奇遇：路易十八亲耳听见联姻议论，绝口不提诺瓦蒂埃而特意重音赞许“维尔福”极有见识必成大器（侯爵证实半年前请旨亦如是）；维尔福狂喜誓死报君，侯爵夫人盼撞上乱党，勒内却只盼小偷欠债人，维尔福笑称良医需治凶险大病方能扶正为国王检察官。" },
    { id: "F06_19", act: 6, mode: "主线+证物", label: "仆人耳语急报、当众读匿名信与宅邸候审", detail: "恰如心愿灵验，仆人低语唤走维尔福；他折返满面喜色，自比医神门徒连订婚日也不归自己，称要给刽子手派活儿，当众宣读那封指控爱德蒙·唐泰斯通敌缪拉与巴黎波拿巴党俱乐部的匿名信，并说明检察官外出由秘书拆信急捕，人犯已押在自己宅邸。" },
    { id: "F06_20", act: 6, mode: "选择+主线+推理", label: "勒内求仁、吻手双面戏与“满心天堂”离席", detail: "勒内纠正应称“被告”并合十求在订婚日施恩；维尔福戏言查实则须准他“砍头”吓得勒内战栗，吻侯爵夫人枯瘦之手却深情凝望勒内，嘴上向岳母起誓铁面严惩“小小叛徒”的仁心、眼神却暗许勒内仁慈，最终怀着满心天堂离席返宅。" }
  ],

  ENTITIES: {
    villefort: {
      kind: "char", name: "热拉尔·德·维尔福", en: "Gérard de Villefort",
      tier: "核心人物 · 代理国王检察官", meta: "男 · 27岁 · 马赛代理国王检察官",
      portrait: "villefort_neutral", aliases: ["热拉尔·德·维尔福", "德·维尔福", "维尔福先生", "维尔福", "年轻检察官"],
      bioByAct: [
        { minAct: 1, bio: "二十七岁的马赛代理国王检察官，英俊儒雅、风度翩翩。在大林荫道街皮热贵族府邸举办订婚盛筵，将迎娶圣梅朗侯爵之女勒内，跻身马赛顶级保王派权贵圈。", rel: "风华正茂、正值订婚之喜的年轻司法新星" },
        { minAct: 2, bio: "论起罗伯斯庇尔与拿破仑两种平等观出口成章；被岳母以“吉伦特派之子”戳痛时面颊涨红，随即以“枯老树干与新枝”决绝切割亲父诺瓦蒂埃，换得岳母大赦之手与严惩重压。", rel: "为洗脱父辈旧账而步步审慎的保王新贵" },
        { minAct: 4, bio: "在贵妇千金面前毫不掩饰法庭公诉的冷酷快感——已五六次求处政治犯死刑，以雄辩之火烧垮被告为荣，又借“武备让位于法袍”与法庭式演说赢得满堂喝彩。", rel: "雄辩凛冽、视铁面公诉为荣耀的检察官" },
        { minAct: 5, bio: "听闻路易十八在杜伊勒里宫亲口赞许“维尔福”名讳并绝口不提诺瓦蒂埃，顿时狂喜不已；直言正如良医须治大病，自己正盼一桩凶险要案助其扶正为国王检察官。", rel: "渴望借大案直上青云的野心检察官" },
        { minAct: 6, bio: "恰在此时仆人耳语送来指控爱德蒙·唐泰斯的匿名密报，且人犯已押在他宅邸候审。他对岳母起誓铁面严惩、以眼神暗许未婚妻仁慈，怀着满心天堂离席返宅。", rel: "两面逢源、怀着满心天堂奔赴审讯的检察官" }
      ]
    },
    renee: {
      kind: "char", name: "勒内·德·圣梅朗", en: "Renée de Saint-Méran",
      tier: "主要人物 · 贵族未婚妻", meta: "女 · 19岁 · 圣梅朗侯爵独女",
      portrait: "renee_neutral", aliases: ["勒内·德·圣梅朗", "圣梅朗小姐", "勒内"],
      bioByAct: [
        { minAct: 1, bio: "十九岁的贵族少女，披着一头丰盈的浅棕色秀发，双眸宛若浮动在清澈水晶之中。席间俏皮揽责替分神的未婚夫维尔福解围，温柔明丽、不喜政治纷争。", rel: "水晶明眸、温柔痴情的年轻未婚妻" },
        { minAct: 4, bio: "听维尔福大谈断头台、刽子手与法庭恐惧时脸色惨白，直言讨厌哪怕是“毁灭天使”，只盼未婚夫做个救人的医生，或只审理小偷与穷欠债人。", rel: "心怀慈悲、畏惧铁血政治的善良少女" },
        { minAct: 6, bio: "面对突然降临的匿名告密信，坚持纠正母亲在定罪前只应称“被告”，更合十哀求维尔福看在订婚吉日法外施恩，换得未婚夫一道暗许仁慈的温柔眼神。", rel: "在订婚吉日替陌生被告苦苦求情的善心新娘" }
      ]
    },
    marquise: {
      kind: "char", name: "圣梅朗侯爵夫人", en: "Marquise de Saint-Méran",
      tier: "关键人物 · 铁腕保王贵妇", meta: "女 · 50岁 · 圣梅朗侯爵夫人",
      portrait: "marquise_neutral", aliases: ["圣梅朗侯爵夫人", "圣梅朗夫人", "侯爵夫人"],
      bioByAct: [
        { minAct: 1, bio: "五十岁的显赫贵族夫人，眼神严峻冷酷、举止高贵威严。家族在恐怖时期惨遭迫害与贱买封地，对革命与拿破仑恨之入骨，唯独望向爱女勒内时偶露一丝母爱柔情。", rel: "炽烈仇视帝国、威严矜持的保王派贵妇" },
        { minAct: 2, bio: "当众揭穿维尔福亲父乃吉伦特派兼帝国参议员诺瓦蒂埃，逼出女婿弃姓切割的誓言后才伸手示和，同时沉重敲打：正因出身嫌疑家族，日后遇乱党更须严惩不贷。", rel: "手握王室举荐权、严厉督策准女婿的岳母" },
        { minAct: 6, bio: "听闻波拿巴党匿名密报突至，欢欣催促维尔福即刻履行王室臣仆职责，训斥勒内的仁慈是“病态的多愁善感”，伸出枯瘦之手接受准女婿恭敬吻别。", rel: "铁腕督战、期盼准女婿立下大功的保王贵妇" }
      ]
    },
    marquis: {
      kind: "char", name: "圣梅朗侯爵", en: "Marquis de Saint-Méran",
      tier: "关键人物 · 勋章老贵族", meta: "男 · 62岁 · 曾任孔代亲王麾下军官",
      portrait: "marquis_neutral", aliases: ["圣梅朗侯爵", "圣梅朗先生", "侯爵"],
      bioByAct: [
        { minAct: 1, bio: "六十二岁的温和老贵族，曾追随孔代亲王流亡海外，胸佩象征王室殊荣的圣路易十字勋章。席间起立提议为国王路易十八干杯，又屡屡替年轻人打圆场避开尖锐政治。", rel: "胸佩圣路易十字勋章、温厚圆融的岳父" },
        { minAct: 5, bio: "证实半年前进宫为爱女婚事请旨时，路易十八确曾亲口盛赞维尔福之才；真心期盼女婿成为本省道德与政治的良医。", rel: "为女婿铺平王室前程的忠厚老贵族" }
      ]
    },
    salvieux: {
      kind: "char", name: "萨尔维厄伯爵", en: "Comte de Salvieux",
      tier: "关键人物 · 王室侍从官", meta: "男 · 55岁 · 阿图瓦伯爵侍从官",
      portrait: "salvieux_neutral", aliases: ["萨尔维厄伯爵", "萨尔维厄先生", "萨尔维厄"],
      bioByAct: [
        { minAct: 1, bio: "圣梅朗侯爵多年挚友，现任法国王弟阿图瓦伯爵的侍从官，常出入巴黎杜伊勒里宫，深谙宫廷风向与欧洲秘闻。", rel: "通晓杜伊勒里宫内幕的王室侍从官" },
        { minAct: 3, bio: "席间爆出重大国际秘闻——神圣同盟正筹划将拿破仑从厄尔巴岛迁往赤道另一侧的圣赫勒拿岛，更以当年枪决昂甘公爵冷讽条约束缚。", rel: "披露神圣同盟圣赫勒拿密议的宫廷耳目" },
        { minAct: 5, bio: "向维尔福转述杜伊勒里宫奇遇：路易十八亲耳听闻联姻议论，避讳诺瓦蒂埃而特意重音赞许“维尔福”必成大器，令年轻检察官热血沸腾。", rel: "带来国王亲口垂青喜讯的宫廷信使" }
      ]
    },
    noirtier: {
      kind: "char", name: "诺瓦蒂埃伯爵", en: "Count Noirtier",
      tier: "初现名讳 · 维尔福之父", meta: "昔日吉伦特派公民 · 前帝国参议员",
      portrait: null, badge: "⚜", aliases: ["诺瓦蒂埃伯爵", "诺瓦蒂埃公民", "诺瓦蒂埃"],
      bioByAct: [
        { minAct: 2, bio: "维尔福的生身父亲。法国大革命时期曾是“诺瓦蒂埃公民”（吉伦特派，但未投票处死路易十六，恐怖时期自身亦险上断头台），拿破仑称帝后又出任帝国参议员获封“诺瓦蒂埃伯爵”。维尔福为求仕途，不仅弃用父姓，更公然称其多半仍是波拿巴党人、与己划清界限。", rel: "维尔福竭力切割的革命派兼帝国参议员亲父" }
      ]
    },
    louis18: {
      kind: "char", name: "国王路易十八", en: "King Louis XVIII",
      tier: "波旁复辟君主", meta: "法兰西复辟国王 · 曾流亡英国哈特韦尔",
      portrait: null, badge: "👑", aliases: ["国王路易十八", "国王陛下", "敬爱的路易", "路易十八"],
      bioByAct: [
        { minAct: 1, bio: "波旁王朝复辟后的法兰西国王，此前曾长期流亡英国哈特韦尔。圣梅朗府满座保王贵族依英式礼节高举酒杯，尊称他为“敬爱的路易”。", rel: "马赛保王贵族誓死拥戴的复辟君主" },
        { minAct: 5, bio: "据萨尔维厄伯爵转述，陛下在杜伊勒里宫偶闻联姻议论时，刻意避开“诺瓦蒂埃”而重音赞赏“维尔福”极有见识，这番圣眷彻底点燃了维尔福建功立业的野心。", rel: "以一句垂青点燃维尔福雄心的复辟君主" }
      ]
    },
    edmond: {
      kind: "char", name: "爱德蒙·唐泰斯", en: "Edmond Dantès",
      tier: "核心主角 · 法老号大副", meta: "男 · 19岁 · 法老号大副",
      portrait: null, badge: "⚓", aliases: ["爱德蒙·唐泰斯", "爱德蒙", "唐泰斯"],
      bioByAct: [
        { minAct: 1, bio: "十九岁的法老号大副。几乎就在皮热贵族府邸举杯的同一时辰，拉雷泽尔沃也正举行他的订婚宴——两场同日同城的喜宴，映照出马赛截然割裂的两个阶层。", rel: "同日同城另一场贫民喜宴的新郎" },
        { minAct: 6, bio: "因国王检察官外出、秘书拆阅匿名密报后当机立断下令拘捕，此刻他已被押解至维尔福宅邸静候初审，全然不知自己的性命正被贵族席间戏称为“给刽子手派活儿的大病”。", rel: "已被押入维尔福宅邸、生死悬于一线的被告" }
      ]
    },
    puget_mansion: {
      kind: "lore", name: "皮热贵族府邸与美杜莎喷泉", en: "Puget Mansion & Medusa Fountain",
      tier: "马赛实景地标", meta: "大林荫道街（Rue du Grand Cours）贵族豪宅",
      portrait: null, badge: "🏛", aliases: ["大林荫道街", "美杜莎喷泉", "皮热"],
      bioByAct: [
        { minAct: 1, bio: "位于马赛大林荫道街（Rue du Grand Cours）美杜莎喷泉对面的古典贵族府邸，出自17世纪法国著名雕塑家与建筑师皮埃尔·皮热（Pierre Puget）之手。圣梅朗侯爵一家正是在此为勒内与维尔福大摆订婚盛筵。", rel: "与拉雷泽尔沃形成鲜明对照的贵族盛筵舞台" }
      ]
    },
    cross_saint_louis: {
      kind: "lore", name: "圣路易十字勋章", en: "Cross of Saint Louis",
      tier: "波旁王室军功勋章", meta: "路易十四创设 · 象征效忠波旁王室",
      portrait: null, badge: "🎖", aliases: ["圣路易十字勋章", "哈特韦尔"],
      bioByAct: [
        { minAct: 1, bio: "波旁王朝最高王室军功勋章之一，革命时期被废，1814年路易十八自英国哈特韦尔（Hartwell）流亡归国复辟后重焕荣光。圣梅朗侯爵胸佩此章举杯，象征着旧贵族最正统的保王血统。", rel: "波旁旧贵族引以为傲的王室勋章" }
      ]
    },
    elba_island: {
      kind: "lore", name: "厄尔巴岛与拿破仑", en: "Island of Elba & Napoleon",
      tier: "1815年政局焦点", meta: "地中海流放孤岛 · 五六千住民",
      portrait: null, badge: "🗺", aliases: ["厄尔巴岛", "拿破仑"],
      bioByAct: [
        { minAct: 1, bio: "昔日号令一亿两千万人的法兰西前皇帝拿破仑，1814年退位后被流放至仅五六千人口的厄尔巴岛；皮热府宾客表面视其为废人，暗地却仍将其视为悬顶隐患。", rel: "令马赛保王贵族表面轻蔑、暗地戒备的流放君主与孤岛" },
        { minAct: 3, bio: "维尔福坦言拿破仑在厄尔巴岛离法国太近，始终吊着马赛半薪退伍军官与波拿巴党羽的妄念；席间更传出欧洲列强拟将其远迁的惊人风声。", rel: "1815年春令马赛保王派寝食难安的近海隐患" }
      ]
    },
    st_helena_plot: {
      kind: "lore", name: "圣赫勒拿岛密议与昂甘公爵", en: "Saint Helena Plan & Duc d’Enghien",
      tier: "神圣同盟暗流", meta: "赤道外两千法里绝域 · 1814年条约",
      portrait: null, badge: "⚓", aliases: ["圣赫勒拿岛", "神圣同盟", "昂甘公爵"],
      bioByAct: [
        { minAct: 3, bio: "萨尔维厄伯爵透露神圣同盟正密议将拿破仑从毗邻科西嘉、那不勒斯与意大利的厄尔巴岛，迁往赤道以南两千法里外的圣赫勒拿岛；哪怕违背1814年条约，也如当年拿破仑枪决波旁亲王昂甘公爵一般绝不手软。", rel: "1815年维也纳风云中针对拿破仑的流放密议" }
      ]
    },
    girondins: {
      kind: "lore", name: "吉伦特派", en: "The Girondins",
      tier: "法国大革命党派", meta: "1791—1793 · 温和共和派",
      portrait: null, badge: "⚖", aliases: ["吉伦特派"],
      bioByAct: [
        { minAct: 2, bio: "法国大革命时期的温和共和派政团，在国民公会中与雅各宾山岳派针锋相对，1793年雅各宾恐怖统治开启后惨遭清洗。维尔福生父诺瓦蒂埃曾属吉伦特派，虽未投票处死路易十六且险丧断头台，仍成为马赛旧保王派最深的家世忌讳。", rel: "令维尔福在保王派豪门席间如芒在背的父辈旧印记" }
      ]
    },
    vendome_scaffold: {
      kind: "lore", name: "旺多姆纪功柱与路易十五广场", en: "Place Vendôme & Place Louis Quinze",
      tier: "法国大革命与帝国地标", meta: "断头台（拉低平等）× 纪功柱（抬高平等）",
      portrait: null, badge: "⚖", aliases: ["旺多姆广场", "路易十五广场", "罗伯斯庇尔", "热月九日", "克伦威尔"],
      bioByAct: [
        { minAct: 2, bio: "维尔福以极具才气的辩才区分两位历史人物：罗伯斯庇尔属于路易十五广场断头台（把国王拉低的平等，止于1794年热月九日），拿破仑属于旺多姆广场纪功柱（把平民抬高的平等，止于1814年4月4日退位）。", rel: "维尔福展现惊人雄辩却险些露馅的政治高论" }
      ]
    },
    cedant_arma: {
      kind: "lore", name: "武备须让位于法袍", en: "Cedant arma togæ",
      tier: "西塞罗拉丁名言", meta: "和平复辟年代司法权压倒军权",
      portrait: null, badge: "📜", aliases: ["武备须让位于法袍", "Cedant arma togæ"],
      bioByAct: [
        { minAct: 4, bio: "出自古罗马演说家西塞罗名句“Cedant arma togæ”（意为武力须屈从于文治与法袍）。1815年波旁复辟后帝国军功失势，侯爵夫人借此盛赞检察官法袍已成最高荣耀。", rel: "复辟时代法袍凌驾佩剑的权力宣言" }
      ]
    },
    esculapius: {
      kind: "lore", name: "医神埃斯库拉庇俄斯", en: "Esculapius",
      tier: "古典神话典故", meta: "希腊罗马医神 · 1815年沙龙修辞",
      portrait: null, badge: "⚕", aliases: ["埃斯库拉庇俄斯"],
      bioByAct: [
        { minAct: 6, bio: "希腊罗马神话中的医药之神（Asclepius / Esculapius）。维尔福前脚才以“良医须治凶险顽疾”自比，转眼接到匿名密报急件便得意自嘲如“医神门徒连订婚日都不归自己”——大仲马以辛辣笔触讽刺他把人命大案视作升官进爵的医案。", rel: "维尔福沾沾自喜掩饰残酷野心的古典修辞" }
      ]
    },
    tuileries: {
      kind: "lore", name: "杜伊勒里宫", en: "The Tuileries",
      tier: "法国王宫中枢", meta: "巴黎路易十八驻跸皇宫",
      portrait: null, badge: "🏰", aliases: ["杜伊勒里宫"],
      bioByAct: [
        { minAct: 5, bio: "位于巴黎市中心的法国王宫，1814年复辟后成为国王路易十八的驻跸所在。萨尔维厄伯爵正是在杜伊勒里宫亲耳听见国王盛赞维尔福之名。", rel: "维尔福梦寐以求的最高权力殿堂" }
      ]
    },
    bonapartists: {
      kind: "lore", name: "波拿巴党派", en: "Bonapartists",
      tier: "1815年法国政党", meta: "效忠退位皇帝拿破仑的政治阵营",
      portrait: null, badge: "🦅", aliases: ["波拿巴党人", "波拿巴党"],
      bioByAct: [
        { minAct: 1, bio: "忠于退位皇帝拿破仑的政治阵营，在1815年2月的保王重镇马赛被视为最危险的颠覆势力，领半薪的帝国退伍军官与秘密同情者遍布街头巷尾。", rel: "圣梅朗府满座保王贵族痛恨戒备的政敌" }
      ]
    },
    pharaon_plot: {
      kind: "lore", name: "法老号匿名密报", en: "Pharaon Anonymous Denunciation",
      tier: "关键证物 · 政治死案", meta: "法老号 · 缪拉 · 费拉约港 · 巴黎俱乐部",
      portrait: null, badge: "✉", aliases: ["波拿巴党俱乐部", "法老号", "费拉约港", "缪拉"],
      bioByAct: [
        { minAct: 6, bio: "呈交马赛国王检察官的匿名密报，由外出检察官的秘书拆阅并下令急捕法老号大副爱德蒙·唐泰斯——此刻这封毒信已稳稳落入正盼大案晋升的维尔福手中。", rel: "把爱德蒙推入深渊、却令维尔福欣喜若狂的匿名密报" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral: "从容", charm: "温雅", stern: "凛冽", panic: "失色",
    tender: "柔情", alarmed: "惊悸", joy: "欣悦"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "独立叙事声优 · 1815年马赛", tier: "独立旁白",
      gender: "male", age: "沉稳中低音", ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，以冷峻反讽笔调映照贵族盛筵与阶层割裂"
    },
    villefort: {
      name: "热拉尔·德·维尔福", role: "27岁 · 马赛代理国王检察官", tier: "专属声优",
      gender: "male", age: "清冷儒雅野心男声", ring: "ring-narrator", ringColor: "#5c7ca8", entityId: "villefort",
      defaultPitch: 1.02, defaultRate: 0.96,
      sampleLine: "武备须让位于法袍——若盼我扶正为国王检察官，便须盼我碰上几桩凶险顽疾！",
      voiceNote: "本章新登场核心反派，辞令华丽如法庭演说，温雅笑语中透着冰冷锋芒"
    },
    renee: {
      name: "勒内·德·圣梅朗", role: "19岁 · 圣梅朗侯爵独女", tier: "专属声优",
      gender: "female", age: "清甜柔婉贵族少女音", ring: "ring-mercedes", ringColor: "#d69eb8", entityId: "renee",
      defaultPitch: 1.18, defaultRate: 0.94,
      sampleLine: "哦，维尔福！看在今天是咱们订婚吉日的份上，请您法外施恩吧。",
      voiceNote: "清亮纤柔的贵族少女声线，与梅塞苔丝的刚毅截然不同，满含天真与慈悲"
    },
    marquise: {
      name: "圣梅朗侯爵夫人", role: "50岁 · 铁腕保王贵妇", tier: "专属声优",
      gender: "female", age: "冷峻威严贵妇中低音", ring: "ring-fernand", ringColor: "#9c5578", entityId: "marquise",
      defaultPitch: 0.92, defaultRate: 0.90,
      sampleLine: "正因你出身嫌疑家族，日后撞上谋逆乱党，更须施以最严酷的惩处！",
      voiceNote: "成熟威严、语速沉稳的贵妇声线，字字透出旧贵族的倨傲与凌厉"
    },
    marquis: {
      name: "圣梅朗侯爵", role: "62岁 · 圣路易十字勋章老贵族", tier: "专属声优",
      gender: "male", age: "温厚庄重老贵族男声", ring: "ring-morrel", ringColor: "#c9a86a", entityId: "marquis",
      defaultPitch: 0.82, defaultRate: 0.90,
      sampleLine: "妙极了，维尔福！我苦劝侯爵夫人多年忘却前嫌，今天总算有盼头了。",
      voiceNote: "宽厚老派贵族音色，端庄优雅、常在紧张政治交锋间温和打圆场"
    },
    salvieux: {
      name: "萨尔维厄伯爵", role: "55岁 · 阿图瓦伯爵侍从官", tier: "专属声优",
      gender: "male", age: "圆熟老练宫廷男声", ring: "ring-morrel", ringColor: "#a0895c", entityId: "salvieux",
      defaultPitch: 0.88, defaultRate: 0.94,
      sampleLine: "神圣同盟正打算把拿破仑迁往赤道另一侧两千法里外的圣赫勒拿岛。",
      voiceNote: "世故从容的宫廷侍从官声线，不疾不徐抛出重磅宫廷内幕"
    }
  },

  STAGE_ANCHORS: {
    bg_puget_banquet: {
      chars: {
        marquis:   { x: 19, y: 57, w: 26, h: 38, label: "圣梅朗侯爵", aliases: ["圣梅朗侯爵", "侯爵", "老贵族"] },
        renee:     { x: 38, y: 60, w: 20, h: 24, label: "勒内", aliases: ["勒内", "圣梅朗小姐", "姑娘"] },
        villefort: { x: 54, y: 58, w: 22, h: 24, label: "维尔福", aliases: ["维尔福", "检察官"] },
        marquise:  { x: 76, y: 58, w: 18, h: 22, label: "侯爵夫人", aliases: ["侯爵夫人", "母亲", "妈妈"] },
        salvieux:  { x: 82, y: 78, w: 34, h: 42, label: "萨尔维厄伯爵", aliases: ["萨尔维厄", "侍从官", "军官"] }
      },
      props: [
        { id: "medusa_fountain", x: 84, y: 44, w: 16, h: 16, label: "大林荫道美杜莎喷泉", keywords: ["皮热", "大林荫道", "美杜莎", "喷泉", "订婚宴", "南方", "宗教"] },
        { id: "saint_louis_cross", x: 24, y: 53, w: 12, h: 10, label: "圣路易十字勋章与祝酒", keywords: ["圣路易", "勋章", "路易十八", "哈特韦尔", "干杯", "英式"] },
        { id: "bouquets_table", x: 49, y: 75, w: 34, h: 16, label: "贵妇撒满餐桌的花束", keywords: ["花束", "餐桌", "酒杯", "厄尔巴", "莫斯科", "莱比锡", "约瑟芬"] },
        { id: "chandelier", x: 59, y: 14, w: 24, h: 20, label: "水晶吊灯与盛筵华堂", keywords: ["上流", "孔代", "贵族", "拿破仑", "一亿"] }
      ]
    },
    bg_salon_politics: {
      chars: {
        renee:     { x: 20, y: 74, w: 30, h: 42, label: "勒内", aliases: ["勒内", "圣梅朗小姐", "鸽子", "毁灭天使", "小偷"] },
        villefort: { x: 34, y: 53, w: 28, h: 36, label: "维尔福", aliases: ["维尔福", "诺瓦蒂埃", "新枝", "死刑", "法袍", "良医"] },
        marquise:  { x: 61, y: 59, w: 28, h: 26, label: "侯爵夫人", aliases: ["侯爵夫人", "岳母", "妈妈", "嫌疑家族", "大赦"] },
        salvieux:  { x: 76, y: 78, w: 36, h: 40, label: "萨尔维厄伯爵", aliases: ["萨尔维厄", "圣赫勒拿", "昂甘公爵", "杜伊勒里", "千金"] },
        marquis:   { x: 88, y: 60, w: 22, h: 24, label: "圣梅朗侯爵", aliases: ["圣梅朗侯爵", "侯爵", "半年前"] }
      },
      props: [
        { id: "louis_portrait", x: 68, y: 27, w: 22, h: 20, label: "路易十八王室御像", keywords: ["国王", "路易十八", "陛下", "杜伊勒里", "保王", "弑父", "三千两百万"] },
        { id: "bourbon_crest", x: 37, y: 16, w: 18, h: 12, label: "波旁王室百合纹章", keywords: ["神圣同盟", "条约", "罗伯斯庇尔", "旺多姆", "断头台", "克伦威尔", "吉伦特"] },
        { id: "fireplace_clock", x: 67, y: 45, w: 28, h: 14, label: "壁炉炉火与鎏金座钟", keywords: ["法庭", "剧院", "刽子手", "匕首", "短剑", "医生", "麻疹"] }
      ]
    },
    cg_villefort_letter: {
      chars: {
        renee:     { x: 24, y: 66, w: 34, h: 52, label: "合十求情的勒内", aliases: ["勒内", "圣梅朗小姐", "被告", "叛徒", "凶兆", "仁慈"] },
        villefort: { x: 36, y: 46, w: 28, h: 48, label: "满面喜色的维尔福", aliases: ["维尔福", "检察官", "埃斯库拉庇俄斯", "宅邸", "天堂"] },
        marquise:  { x: 78, y: 58, w: 34, h: 64, label: "伸手督战的侯爵夫人", aliases: ["侯爵夫人", "枯瘦", "臣仆", "多愁善感", "妈妈"] }
      },
      props: [
        { id: "denunciation_letter", x: 46, y: 44, w: 14, h: 10, label: "红蜡火漆匿名密报", keywords: ["密报", "告密信", "爱德蒙", "唐泰斯", "法老号", "缪拉", "费拉约", "波拿巴", "匿名", "秘书"] },
        { id: "servant_carriage", x: 65, y: 42, w: 22, h: 26, label: "提灯仆人与候门马车", keywords: ["仆人", "耳语", "离席", "公务", "马车", "羁押", "砍", "刽子手"] },
        { id: "candelabra", x: 52, y: 48, w: 14, h: 24, label: "烛台明焰", keywords: ["订婚", "吉日", "罪名", "宽恕", "吻"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "皮热府邸盛筵" },
    { id: 2, label: "第二幕", title: "诺瓦蒂埃旧账" },
    { id: 3, label: "第三幕", title: "圣赫勒拿密议" },
    { id: 4, label: "第四幕", title: "法袍与毁灭天使" },
    { id: 5, label: "第五幕", title: "杜伊勒里宫垂青" },
    { id: 6, label: "第六幕", title: "密报临宴天堂心" }
  ],

  SCRIPT: [
    /* ==================== ACT 1: 皮热府邸盛筵与圣路易十字祝酒 ==================== */
    {
      id: "c6_01", act: 1, type: "BEAT", stage: "bg_puget_banquet", cam: "cam-wide",
      location: "1815.2.25 正午 · 大林荫道街皮热府邸", pov: "全知马赛",
      timeCut: {
        label: "1815.2.25 正午 · 同刻异地",
        note: "当拉雷泽尔沃正举杯筹办水手婚宴，大林荫道街皮热府邸正举行贵族订婚盛筵"
      },
      speaker: "narrator", emotion: "neutral", tone: "同日同城，云泥对照",
      text: "就在唐泰斯举行订婚宴的同一时辰，大林荫道街美杜莎喷泉对面的皮热府邸也正大摆喜宴。",
      covers: ["F06_01"], sourceIdx: 0,
      unlockChars: ["edmond"]
    },
    {
      id: "c6_02", act: 1, type: "BEAT", stage: "bg_puget_banquet", cam: "cam-wide",
      location: "1815.2.25 正午 · 皮热贵族宴厅", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "马赛保王精英毕至",
      text: "满座不见水手与布衣，尽是篡位朝辞官的司法官、投奔孔代亲王的旧军官与憎恨拿破仑的贵族青年。",
      covers: ["F06_01"], sourceIdx: 0
    },
    {
      id: "c6_03", act: 1, type: "BEAT", stage: "bg_puget_banquet", cam: "cam-wide",
      location: "1815.2.25 正午 · 皮热贵族宴厅", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "南方五百年党争积怨",
      text: "南方五百年宗教纷争令党争尤烈。众人视仅治五六千人的厄尔巴岛小王已成废人，永绝法国王位。",
      covers: ["F06_02"], sourceIdx: 0
    },
    {
      id: "c6_04", act: 1, type: "BEAT", stage: "bg_puget_banquet", cam: "cam-wide",
      location: "1815.2.25 正午 · 皮热贵族宴厅", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "欢庆帝国理念溃败",
      text: "昔日听一亿两千万人以十种语言欢呼的皇帝沦落如斯；满座高谈莫斯科、莱比锡与约瑟芬离婚案。",
      covers: ["F06_02"], sourceIdx: 0
    },
    {
      id: "c6_05", act: 1, type: "BEAT", stage: "bg_puget_banquet", cam: "cam-wide",
      location: "1815.2.25 正午 · 圣路易十字祝酒", pov: "贵族视角",
      speaker: "marquis", emotion: "joy", tone: "胸佩圣路易十字勋章，庄重起立举杯",
      text: "诸位，请忆起哈特韦尔忍辱流亡、热爱和平的君主——让我们依英式礼节，为国王路易十八干杯！",
      covers: ["F06_03"], sourceIdx: 0,
      unlockChars: ["louis18"],
      unlockNote: "note_saint_louis_hartwell"
    },
    {
      id: "c6_06", act: 1, type: "BEAT", stage: "bg_puget_banquet", cam: "cam-wide",
      location: "1815.2.25 正午 · 满桌花束", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "诗意狂热，花瓣满席",
      text: "圣梅朗侯爵话音未落，满座狂热举杯，贵妇们纷纷摘下胸前花束撒满雪白餐桌。",
      covers: ["F06_03"], sourceIdx: 0
    },
    {
      id: "c6_07", act: 1, type: "INSPECT", stage: "bg_puget_banquet", cam: "cam-wide",
      location: "1815.2.25 正午 · 皮热贵族盛筵勘查", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "定格贵族盛筵，细察四处对照细节",
      text: "同日同城的两场订婚宴，映照出截然割裂的两个世界。请点击画面中四处细节，体味这场保王派豪门盛宴。",
      sourceIdx: 0,
      hotspots: [
        {
          id: "hs_c6_fountain", x: 83, y: 44,
          tag: "美杜莎喷泉", title: "大林荫道街 · 皮热建造的贵族府邸",
          body: "与港口峭壁旁质朴的拉雷泽尔沃酒馆截然不同，这座俯瞰美杜莎喷泉的雕石豪宅出自17世纪大师皮热之手，坐拥马赛最显赫的贵族门第。",
          quote: "“在大林荫道街美杜莎喷泉对面、由皮热建造的一座贵族府邸里，几乎在同一时辰举行着另一场订婚宴。”",
          unlockClue: "皮热贵族府邸同日婚宴",
          covers: ["F06_01"]
        },
        {
          id: "hs_c6_cross", x: 23, y: 52,
          tag: "圣路易勋章", title: "圣路易十字勋章 · 哈特韦尔祝酒",
          body: "六十二岁的圣梅朗侯爵胸佩绯红缎带圣路易十字勋章起立祝酒，唤起全席对国王路易十八流亡英国哈特韦尔岁月的狂热效忠。",
          quote: "“一位胸佩圣路易十字勋章的老贵族站起身，提议为国王路易十八干杯。”",
          unlockClue: "圣路易十字与哈特韦尔祝酒",
          unlockNote: "note_saint_louis_hartwell",
          covers: ["F06_03"]
        },
        {
          id: "hs_c6_bouquets", x: 49, y: 75,
          tag: "满桌花束", title: "英式举杯 · 贵妇摘花撒满餐桌",
          body: "席间洋溢着近乎诗意的保王狂热：绅士们依英式礼节（à l’Anglaise）高举酒杯，贵妇们将胸前花束摘下撒满白色锦缎桌布。",
          quote: "“宾客们依照英式礼节高举酒杯，贵妇们纷纷摘下胸前花束撒满餐桌。”",
          unlockClue: "英式举杯与满桌花束",
          covers: ["F06_03"]
        },
        {
          id: "hs_c6_couple", x: 46, y: 56,
          tag: "另一对新人", title: "维尔福与勒内 · 水晶明眸与冷静野心",
          body: "浅棕秀发、双眸如浮于清澈水晶中的十九岁勒内满心仰慕未婚夫；而二十七岁的维尔福英俊优雅，举手投足已颇具司法官的冷峻气派。",
          quote: "“满座皆为辞官司法官与贵族名流——维尔福与勒内这对年轻未婚夫妻，正静坐于这场保王盛筵中心。”",
          unlockClue: "维尔福与勒内的政治联姻",
          covers: ["F06_04"]
        }
      ]
    },
    {
      id: "c6_08", act: 1, type: "BEAT", stage: "bg_puget_banquet", cam: "cam-wide",
      location: "1815.2.25 正午 · 侯爵夫人发难", pov: "保王视角",
      speaker: "marquise", emotion: "stern", tone: "五十岁贵妇目光凛冽，言辞尖锐",
      text: "恐怖时期贱买我们封地的革命党休想否认：路易十八乃“敬爱的路易”，篡位者乃“受诅咒的拿破仑”！",
      covers: ["F06_04"], sourceIdx: 0
    },
    {
      id: "c6_09", act: 1, type: "BEAT", stage: "bg_puget_banquet", cam: "cam-wide",
      location: "1815.2.25 正午 · 勒内俏皮圆场", pov: "新人视角",
      speaker: "villefort", emotion: "neutral", tone: "骤然回神，优雅欠身致歉",
      text: "请夫人海涵，我实在万分愧疚——老实说，刚才我没留意诸位在谈什么。",
      covers: ["F06_04"], sourceIdx: 0
    },
    {
      id: "c6_10", act: 1, type: "BEAT", stage: "bg_puget_banquet", cam: "cam-wide",
      location: "1815.2.25 正午 · 勒内俏皮圆场", pov: "新人视角",
      speaker: "renee", emotion: "tender", tone: "水晶明眸微转，含笑替未婚夫揽责",
      text: "别介意妈妈，爸爸也说订婚日少谈枯燥政治嘛！全怪我缠着维尔福先生，现在把他交还给您！",
      covers: ["F06_04"], sourceIdx: 0
    },
    {
      id: "c6_11", act: 1, type: "BEAT", stage: "bg_puget_banquet", cam: "cam-wide",
      location: "1815.2.25 正午 · 母爱绿洲", pov: "保王视角",
      speaker: "marquise", emotion: "tender", tone: "严峻面庞掠过一丝罕见母爱柔情",
      text: "没关系，勒内，我原谅你。维尔福，我方才说波拿巴党人绝没有我们这般赤诚、热忱与忠贞。",
      covers: ["F06_04"], sourceIdx: 0
    },

    /* ==================== ACT 2: 两种平等观、诺瓦蒂埃旧账与枯干新枝 ==================== */
    {
      id: "c6_12", act: 2, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 圣梅朗沙龙", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "神态从容，语锋犀利",
      text: "可他们拥有足以替代忠贞的东西——狂热。拿破仑堪称西方的穆罕默德，被追随者奉为平等化身。",
      covers: ["F06_05"], sourceIdx: 1
    },
    {
      id: "c6_13", act: 2, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 两种平等观", pov: "保王视角",
      speaker: "marquise", emotion: "stern", tone: "眉锋骤竖，厉声反诘",
      text: "拿破仑竟是平等象征？那您把罗伯斯庇尔称作什么？别把后者的头衔安在那科西嘉人头上！",
      covers: ["F06_06"], sourceIdx: 1
    },
    {
      id: "c6_14", act: 2, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 两种平等观", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "手势优雅，如法庭雄辩",
      text: "我愿将罗伯斯庇尔安在路易十五广场断头台，把拿破仑安在旺多姆广场纪功柱——一者拉低，一者抬高。",
      covers: ["F06_06"], sourceIdx: 1
    },
    {
      id: "c6_15", act: 2, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 两种平等观", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "微笑补圆，援引旧史",
      text: "当然两人都是暴徒，热月九日与1814年4月4日乃法国大幸！连克伦威尔也照样有党羽辩护嘛。",
      covers: ["F06_06"], sourceIdx: 1
    },
    {
      id: "c6_16", act: 2, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 揭开痛疤", pov: "保王视角",
      speaker: "marquise", emotion: "stern", tone: "冷笑直刺维尔福最大隐痛",
      text: "维尔福，您这话带着多么骇人的革命腔调！不过也难怪，指望吉伦特派的儿子不带旧酵母本就强人所难。",
      covers: ["F06_07"], sourceIdx: 1,
      unlockNote: "note_vendome_thermidor"
    },
    {
      id: "c6_17", act: 2, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 揭开痛疤", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "面颊霎时涨得通红，强压震动申辩",
      text: "家父昔日确系吉伦特派，但并未投票处死国王；恐怖时期他也险些与令尊死在同一座断头台上！",
      covers: ["F06_07"], sourceIdx: 1
    },
    {
      id: "c6_18", act: 2, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 诺瓦蒂埃首现", pov: "保王视角",
      speaker: "marquise", emotion: "stern", tone: "毫不动容，冷酷点出父姓旧账",
      text: "我家誓死追随流亡亲王，令尊却急投新朝——吉伦特派诺瓦蒂埃公民，摇身成了帝国参议员诺瓦蒂埃伯爵！",
      covers: ["F06_08"], sourceIdx: 1,
      unlockChars: ["noirtier"]
    },
    {
      id: "c6_19", act: 2, type: "ECHO_CHOICE", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 血脉与前程的抉择", pov: "新人视角",
      speaker: "renee", emotion: "alarmed", tone: "急忙插言护夫，神情焦切",
      text: "亲爱的妈妈，您明明知道咱们早说定了，往后绝不再提这些扫兴的旧账！",
      covers: ["F06_09"], sourceIdx: 1,
      choice: {
        eyebrow: "命运回响 · 血脉抑或仕途",
        title: "岳母当众抛出“参议员诺瓦蒂埃伯爵”的旧账——维尔福将如何保住豪门婚约与仕途？",
        desc: "在满座保王派显贵注视下，父姓“诺瓦蒂埃”如同悬顶之剑。选择原著正史的决绝弃姓切割，或推演他硬气替亲父辩护的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】公开弃用父姓，自比“枯老树干旁的新枝”彻底切割",
            sub: "划清“诺瓦蒂埃”与“德·维尔福”界限，赢得岳母大赦之手",
            covers: ["F06_09"]
          },
          {
            isCanon: false,
            label: "【命运回响】昂首回护父亲气节，拒绝在席间贬低生父换取婚约",
            sub: "推演假如二十七岁的维尔福不肯折腰切割血脉会发生什么",
            covers: ["F06_09"],
            echoBeats: [
              { speaker: "villefort", emotion: "stern", tone: "敛去笑意，挺直脊背", text: "夫人，无论政见如何分歧，诺瓦蒂埃终究是我生父，恕我无法在宴席上折辱他的名讳！" },
              { speaker: "marquise", emotion: "stern", tone: "脸色铁青，拂袖收回玉手", text: "好个孝子！既然您如此珍视参议员的姓氏，圣梅朗家可高攀不起这门亲事，婚约就此作罢！" },
              { speaker: "narrator", emotion: "neutral", tone: "回响收束回正史", text: "视仕途如命的维尔福绝不会为亲父断送前程——原著正史中，他立刻以华丽冷酷的辞令切割父姓。" }
            ]
          }
        ]
      }
    },
    {
      id: "c6_20", act: 2, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 枯干与新枝", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "辞令恳切而决绝，字字划清界限",
      text: "我早已弃用父姓、屏弃其信条：他多半仍是波拿巴党诺瓦蒂埃，而我乃坚定保王党德·维尔福！",
      covers: ["F06_09"], sourceIdx: 1
    },
    {
      id: "c6_21", act: 2, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 枯干与新枝", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "语带诗意，滴水不漏",
      text: "请让革命汁液随枯老树干枯竭消亡吧，只求夫人垂青远离母树破土而出的这株新枝。",
      subtext: {
        label: "掀开面具 · 利己至上的华丽切割术",
        text: "二十七岁的维尔福深谙保王派门第的心理：既不敢显得冷血弑亲（故补称“无意彻底割断血脉”），又果断用“枯老树干”与“新枝”把亲父祭上保王祭坛，完美换取圣梅朗家的政治庇护。"
      },
      covers: ["F06_09"], sourceIdx: 1
    },
    {
      id: "c6_22", act: 2, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 大赦与重压", pov: "贵族视角",
      speaker: "marquis", emotion: "joy", tone: "拍手称快，喜形于色",
      text: "妙极了，维尔福！我苦劝侯爵夫人多年求她彻底大赦、忘却前嫌，今天总算有盼头了！",
      covers: ["F06_10"], sourceIdx: 1
    },
    {
      id: "c6_23", act: 2, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 大赦与重压", pov: "保王视角",
      speaker: "marquise", emotion: "neutral", tone: "伸出玉手示和，却字字沉重敲打",
      text: "往事可以翻篇。可记住我们曾向国王担保你的忠贞——正因你出身嫌疑家族，遇乱党更须严惩！",
      covers: ["F06_10"], sourceIdx: 1,
      unlockRel: "rel_noirtier_shadow"
    },

    /* ==================== ACT 3: 厄尔巴岛隐患、圣赫勒拿密议与昂甘公爵 ==================== */
    {
      id: "c6_24", act: 3, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 厄尔巴岛近患", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "神色凝重，直言马赛暗潮",
      text: "职务与时局迫使我严厉，风波远未平息——拿破仑在厄尔巴岛离法国太近，始终吊着党羽妄念。",
      covers: ["F06_11"], sourceIdx: 2
    },
    {
      id: "c6_25", act: 3, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 厄尔巴岛近患", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "压低嗓音，陈说马赛隐患",
      text: "马赛城满是领半薪的退伍军官天天寻衅，上流社会致命决斗不断，底层更是暗杀频发。",
      covers: ["F06_11"], sourceIdx: 2
    },
    {
      id: "c6_26", act: 3, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 圣赫勒拿密议", pov: "宫廷视角",
      speaker: "salvieux", emotion: "neutral", tone: "阿图瓦伯爵侍从官扶镜微倾，抛出绝密风声",
      text: "神圣同盟正打算把拿破仑迁离厄尔巴岛——转押去赤道另一侧两千法里外的圣赫勒拿岛。",
      covers: ["F06_12"], sourceIdx: 2
    },
    {
      id: "c6_27", act: 3, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 圣赫勒拿密议", pov: "保王视角",
      speaker: "marquise", emotion: "stern", tone: "冷笑赞成，直指地中海死穴",
      text: "太好了！把他留在出生地科西嘉与妹夫称王的那不勒斯之间、又正对意大利，实在蠢不可及！",
      covers: ["F06_12"], sourceIdx: 2
    },
    {
      id: "c6_28", act: 3, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 条约与昂甘公爵", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "略作法理审慎",
      text: "遗憾的是1814年条约白纸黑字摆在那儿，不撕毁条约便动不了拿破仑。",
      covers: ["F06_13"], sourceIdx: 2
    },
    {
      id: "c6_29", act: 3, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 条约与昂甘公爵", pov: "宫廷视角",
      speaker: "salvieux", emotion: "neutral", tone: "冷冷一笑，旧仇脱口而出",
      text: "总有法子绕过去——当年拿破仑枪决可怜的昂甘公爵时，可没见谁为条约伤过脑筋！",
      covers: ["F06_13"], sourceIdx: 2,
      unlockNote: "note_st_helena_enghien"
    },
    {
      id: "c6_30", act: 3, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 法律只为复仇", pov: "保王视角",
      speaker: "marquise", emotion: "stern", tone: "语调铿锵，寄望维尔福肃清马赛",
      text: "国王要么是真国王，要么不是！马赛肃清余孽全仗您铁腕防患未然，即便祸起也当设法挽回。",
      covers: ["F06_13"], sourceIdx: 2
    },
    {
      id: "c6_31", act: 3, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 法律只为复仇", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "目光幽冷，道出冰冷司法哲学",
      text: "可惜法律的铁腕往往事后才出动；它常常无力挽回既成之祸，唯一能做的只是复仇雪恨。",
      covers: ["F06_13"], sourceIdx: 2
    },

    /* ==================== ACT 4: 法庭惨剧、“武备让位于法袍”与毁灭天使 ==================== */
    {
      id: "c6_32", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 好玩的审判", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "天真贵女戏言，引出铁血本色",
      text: "萨尔维厄伯爵的娇美千金忽娇声央求维尔福办一场轰动大审判，笑说听说法庭可好玩了。",
      covers: ["F06_14"], sourceIdx: 3
    },
    {
      id: "c6_33", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 真实惨剧", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "冷笑对比戏台与刑场",
      text: "剧院落幕后演员回家吃晚饭安睡；法庭上苍白战栗的囚犯被带走后，迎来的却是监牢与刽子手！",
      covers: ["F06_14"], sourceIdx: 3
    },
    {
      id: "c6_34", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 真实惨剧", pov: "新人视角",
      speaker: "renee", emotion: "alarmed", tone: "脸色刹那惨白，惊呼责怪",
      text: "真不像话，维尔福先生！您没瞧见把我们都吓成什么样了吗？您居然还笑！",
      covers: ["F06_14"], sourceIdx: 3
    },
    {
      id: "c6_35", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 决斗与匕首", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "眉眼带笑却寒意森森",
      text: "这本就像决斗——我已五六次对政治密谋者求处死刑，天晓得暗处多少雪亮匕首正盯着我心窝？",
      covers: ["F06_15"], sourceIdx: 3
    },
    {
      id: "c6_36", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 雄辩之火", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "眼露锋芒，毫不掩饰残酷骄傲",
      text: "帝国退伍兵连刺刀都不怕，哪会手软不用短剑？我的骄傲，便是用雄辩之火烧得被告彻底崩盘！",
      covers: ["F06_15"], sourceIdx: 3
    },
    {
      id: "c6_37", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 满座喝彩", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "勒内惊呼，宾客击节狂赞",
      text: "勒内发出压抑惊呼，宾客却齐声喝彩，更盛赞他上一桩弑父案未等刽子手动手便以辞令判死凶手。",
      covers: ["F06_15"], sourceIdx: 3
    },
    {
      id: "c6_38", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 政治犯之辩", pov: "新人视角",
      speaker: "renee", emotion: "alarmed", tone: "鼓起勇气替政治犯轻声辩护",
      text: "弑父凶手固然死不足惜，可那些不过一时卷入政治阴谋的可怜倒霉人，何必赶尽杀绝呢？",
      covers: ["F06_16"], sourceIdx: 3
    },
    {
      id: "c6_39", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 温柔安抚", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "先严词驳斥，旋即绽开最迷人微笑",
      text: "国王乃三千两百万生灵之父，谋逆即最大弑父罪！不过勒内放宽心，今后裁决咱俩事事商量着来。",
      covers: ["F06_16"], sourceIdx: 3
    },
    {
      id: "c6_40", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 武备让位于法袍", pov: "保王视角",
      speaker: "marquise", emotion: "stern", tone: "冷颜训女，盛赞法袍荣光",
      text: "宝贝，管好你的鸽子、哈巴狗与刺绣！如今军界式微，法官长袍才是荣耀徽章，有句拉丁古谚最贴切。",
      covers: ["F06_17"], sourceIdx: 3
    },
    {
      id: "c6_41", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 武备让位于法袍", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "优雅躬身，吟出西塞罗拉丁名言 Cedant arma togæ",
      text: "“武备须让位于法袍。”夫人，您说的正是这句古谚。",
      covers: ["F06_17"], sourceIdx: 3,
      unlockNote: "note_cedant_arma"
    },
    {
      id: "c6_42", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 毁灭天使", pov: "新人视角",
      speaker: "renee", emotion: "tender", tone: "轻叹一声，幽幽仰望未婚夫",
      text: "我总惋惜您没选当医生……您知道吗，我一想到哪怕是“毁灭天使”，心里也禁不住发抖。",
      covers: ["F06_17"], sourceIdx: 3
    },
    {
      id: "c6_43", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 省城良医与旧账再提", pov: "贵族视角",
      speaker: "marquis", emotion: "joy", tone: "见女儿发抖，笑言打圆场",
      text: "孩子，咱们祈祷维尔福先生成为本省道德与政治的良医吧——果真如此，便是不世之功！",
      covers: ["F06_17"], sourceIdx: 3
    },
    {
      id: "c6_44", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 省城良医与旧账再提", pov: "保王视角",
      speaker: "marquise", emotion: "stern", tone: "不知收敛，冷冷补上一刀",
      text: "而且足可将他父亲昔日的行径，彻底一笔勾销。",
      covers: ["F06_17"], sourceIdx: 3
    },
    {
      id: "c6_45", act: 4, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 午后 · 法庭式演说", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "哀婉微笑，环视满座观察雄辩效应",
      text: "家父至少我期盼他已痛改前非，成了比儿子更热忱的保王派——他为旧罪赎过，而我全凭信念。",
      subtext: {
        label: "掀开面具 · 把客厅当法庭的政治表演",
        text: "一番辞令滴水不漏后，维尔福不动声色环视满座观察演说效应，活脱脱像在公开法庭向法官席陈词——连他自己心里都清楚，亲父诺瓦蒂埃绝非真心忏悔的保王派。"
      },
      covers: ["F06_17"], sourceIdx: 3
    },

    /* ==================== ACT 5: 杜伊勒里宫路易十八垂青与“良医盼大病” ==================== */
    {
      id: "c6_46", act: 5, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 杜伊勒里宫奇遇", pov: "宫廷视角",
      speaker: "salvieux", emotion: "neutral", tone: "高声分享来自王宫的重磅喜讯",
      text: "前阵子在杜伊勒里宫，首席侍从官问起吉伦特派之子与孔代军官之女联姻，路易十八竟听见了！",
      covers: ["F06_18"], sourceIdx: 4
    },
    {
      id: "c6_47", act: 5, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 御口重音“维尔福”", pov: "宫廷视角",
      speaker: "salvieux", emotion: "neutral", tone: "刻意放缓语速，突出国王避讳父姓",
      text: "陛下绝口不提诺瓦蒂埃，特意重音赞许“维尔福”极有见识必成大器，极欣慰你们喜结连理！",
      covers: ["F06_18"], sourceIdx: 4,
      unlockRel: "rel_king_favor"
    },
    {
      id: "c6_47b", act: 5, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 侯爵证实", pov: "贵族视角",
      speaker: "marquis", emotion: "joy", tone: "颔首微笑，当众作证",
      text: "千真万确！半年前我进宫为爱女婚事请旨时，国王陛下亲口说的话如出一辙。",
      covers: ["F06_18"], sourceIdx: 4
    },
    {
      id: "c6_48", act: 5, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 圣眷沸腾", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "喜不自胜，经侯爵证实半年前亦然，热血沸腾",
      text: "国王陛下竟肯如此垂青赞誉在下？蒙此隆恩，为了报效陛下，纵然粉身碎骨也在所不辞！",
      covers: ["F06_18"], sourceIdx: 4
    },
    {
      id: "c6_49", act: 5, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 乱党与小偷", pov: "保王视角",
      speaker: "marquise", emotion: "tender", tone: "拍手称赞，眼露炽热期盼",
      text: "这才像话！如今嘛，要是正好有个谋逆党羽撞进你手里，那可真是天降喜事了！",
      covers: ["F06_18"], sourceIdx: 4
    },
    {
      id: "c6_50", act: 5, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 乱党与小偷", pov: "新人视角",
      speaker: "renee", emotion: "tender", tone: "柔声祈愿，盼世间太平",
      text: "妈妈，我倒巴不得您落空——但愿上苍只让些小偷、穷欠债人和可怜骗子落到维尔福先生手里！",
      covers: ["F06_18"], sourceIdx: 4
    },
    {
      id: "c6_51", act: 5, type: "BEAT", stage: "bg_salon_politics", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 良医盼大病", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "朗笑一语道破赤裸仕途野心",
      text: "那岂不等于盼医生只治头疼麻疹和蜂蜇？想看我扶正为国王检察官，就得盼我碰上凶险顽疾！",
      subtext: {
        label: "掀开面具 · 渴望大案垫脚的野心宣言",
        text: "这一句无意间道出了维尔福灵魂最深处的真相：他对“公正”并无热忱，他渴望的是一桩能向路易十八邀功、彻底洗净“诺瓦蒂埃”污点的滔天政治大案。"
      },
      covers: ["F06_18"], sourceIdx: 4
    },

    /* ==================== ACT 6: 匿名密报突至、宅邸候审与“满心天堂”离席 ==================== */
    {
      id: "c6_52", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 仆人耳语急报", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "话音未落，天赐“顽疾”敲门",
      text: "恰似心愿立时灵验，一名仆人伏在维尔福耳畔低语；他托辞离席片刻，折返时满面喜色焕发。",
      covers: ["F06_19"], sourceIdx: 5
    },
    {
      id: "c6_53", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 给刽子手派活儿", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "志得意满，以医神典故打趣",
      text: "瞧，我倒真像医神埃斯库拉庇俄斯的门徒，连订婚日都不归自己——一桩要案正要给刽子手派活儿！",
      covers: ["F06_19"], sourceIdx: 5
    },
    {
      id: "c6_54", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 波拿巴党密谋", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "在勒内惊呼与满座哗然中展开信纸",
      text: "线报若属实，一桩波拿巴党谋逆刚东窗事发——且听我把这封告密信念给诸位听听：",
      covers: ["F06_19"], sourceIdx: 5
    },
    {
      id: "c6_55", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 当众宣读匿名信", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "字正腔圆念出昨日花棚毒信",
      text: "“忠于王座与宗教之友密报：途经那不勒斯与费拉约港的法老号大副爱德蒙·唐泰斯，”",
      covers: ["F06_19"], sourceIdx: 5
    },
    {
      id: "c6_56", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 当众宣读匿名信", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "念出通敌罪名与三处搜证死穴",
      text: "“受缪拉之托送信篡位者，再携信赴巴黎波拿巴党俱乐部；搜其随身、父家或船舱即可获铁证！”",
      callback: {
        fromLabel: "呼应 · 第四章第3幕",
        title: "拉雷泽尔沃花棚左手匿名毒信",
        quote: "“受缪拉之托携信呈送篡位者，并受篡位者之托携信呈送巴黎波拿巴党委员会。”",
        note: "二十四小时前唐格拉尔在花棚以左手写就、费尔南奔城投寄的那封匿名信，此刻一字不差地展开在了正渴望大案立功的维尔福手中。"
      },
      covers: ["F06_19"], sourceIdx: 5
    },
    {
      id: "c6_57", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 秘书先行急捕", pov: "新人视角",
      speaker: "renee", emotion: "alarmed", tone: "黛眉紧蹙，敏锐指出破绽",
      text: "可是这归根结底不过一张匿名涂鸦，抬头写的甚至不是您，而是国王检察官大人呀！",
      covers: ["F06_19"], sourceIdx: 5
    },
    {
      id: "c6_58", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 秘书先行急捕", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "从容解释拘捕经过",
      text: "检察官恰巧外出，秘书奉命拆阅后派人寻我未果，便当机立断下令先行逮捕了被告。",
      callback: {
        fromLabel: "呼应 · 第五章第3幕",
        title: "拉雷泽尔沃喜宴上的三声叩门",
        quote: "“爱德蒙·唐泰斯，我以法律的名义逮捕你！”",
        note: "第五章订婚宴上那场突如其来的武装拘捕，原委此刻揭晓：正是外出的国王检察官秘书拆信见事关重大，寻维尔福未遇便径直签发了拘捕令。"
      },
      covers: ["F06_19"], sourceIdx: 5
    },
    {
      id: "c6_58b", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 罪犯抑或被告", pov: "保王视角",
      speaker: "marquise", emotion: "stern", tone: "迫不及待追问，脱口直呼“罪犯”",
      text: "这么说，那罪犯已经实打实落网在押了？",
      covers: ["F06_19"], sourceIdx: 5
    },
    {
      id: "c6_60", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 罪犯抑或被告", pov: "新人视角",
      speaker: "renee", emotion: "alarmed", tone: "闻听母亲直呼“罪犯”，急忙正名",
      text: "不，妈妈，请说“被告”——在定罪之前，咱们还不能断定他有罪！那个可怜人现在关在哪儿？",
      covers: ["F06_19", "F06_20"], sourceIdx: 5
    },
    {
      id: "c6_61", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 就在我宅邸", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "冷笑笃定，报出押解地点",
      text: "就在我宅邸里！一旦搜出密信，他休想再获自由——除非是在刽子手特别护送下走出牢门！",
      covers: ["F06_19"], sourceIdx: 5,
      unlockRel: "rel_letter_arrived"
    },
    {
      id: "c6_59", act: 6, type: "DOCUMENT_INSPECT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 急件亲检", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "展开秘书急转卷宗，拆解三重仕途筹码",
      text: "烛光映亮秘书急转密报与押解回执。请亲手点查三处关键细节，看清大案如何落入维尔福掌心。",
      covers: ["F06_18", "F06_19"], sourceIdx: 5,
      document: {
        eyebrow: "✉️ 证物亲检 · 1815年2月25日检察署秘书急件",
        title: "马赛国王检察署急转密件（Urgent Dispatch）",
        subtitle: "点击卷宗上带暗红虚线标记的 3 处关键条目，透视这场命运交汇的全部底牌",
        envelope: "急转件 · 呈代理国王检察官维尔福先生亲启（Secretary of the King’s Attorney）",
        dateLine: "马赛 · 1815年2月25日傍晚（检察官外出 · 秘书代行拆封）",
        salutation: "维尔福大人钧鉴：兹附上今晨收到之紧急匿名密报及押解回执：",
        handwritingStyle: "formal-serif",
        waxSeal: "急",
        paragraphs: [
          [
            "因国王检察官大人外出未归，",
            { markId: "m_c6_secretary", text: "卑职奉命拆阅本件匿名密报，事涉法老号大副爱德蒙·唐泰斯通敌波拿巴党，寻大人未果已径行下令拘捕。" }
          ],
          [
            "兹禀明人犯羁押去向：",
            { markId: "m_c6_house", text: "上述被告爱德蒙·唐泰斯业已稳妥押抵维尔福大人宅邸静候初审讯问。" }
          ],
          [
            "附注密报搜证处所：",
            { markId: "m_c6_ambition", text: "密报指明请速派员搜查其随身衣物、父家寓所或‘法老号’船舱，务获其携往巴黎之密信。" }
          ]
        ],
        enExcerpt: "“He is in safe custody,” answered Villefort… “And where is the unfortunate being?” asked Renée. “He is at my house.”",
        marks: [
          {
            id: "m_c6_secretary",
            label: "筹码 ① · 检察官外出，秘书越权急捕",
            tag: "程序巧合",
            body: "原信本寄给马赛国王检察官，偏偏检察官外出、秘书拆信后未寻到赴宴的维尔福，自行下令在拉雷泽尔沃抓人——一连串巧合把这场大案径直推进了维尔福怀里。",
            quote: "“那位大人恰好外出，他的秘书奉命拆阅了来信……当机立断下令先行逮捕了被告。”",
            unlockClue: "秘书代行拆信急捕",
            covers: ["F06_19"]
          },
          {
            id: "m_c6_house",
            label: "筹码 ② · 人犯已直接押抵维尔福宅邸",
            tag: "直入虎口",
            body: "连审讯地点都不在公堂而在维尔福私人宅邸！他一离喜宴便能闭门独审爱德蒙，牢牢握住整场政治大案的第一手生杀权。",
            quote: "“那个可怜人现在关在哪儿？”“就在我宅邸里。”",
            unlockClue: "爱德蒙已押抵维尔福宅邸",
            covers: ["F06_19"]
          },
          {
            id: "m_c6_ambition",
            label: "筹码 ③ · 路易十八圣眷 × 扶正大案",
            tag: "青云阶梯",
            body: "方才萨尔维厄伯爵才转述路易十八盛赞“维尔福必成大器”，转眼天降一桩波拿巴党谋逆案——只要搜出这封寄往巴黎的密信，便正是维尔福借“凶险大病”扶正为国王检察官的天赐良机。",
            quote: "“倘若你盼着我早日扶正成为国王检察官，就得盼着我碰上几桩凶险棘手的顽疾。”",
            unlockClue: "借波拿巴党大案邀功扶正",
            covers: ["F06_18"]
          }
        ],
        doneButtonLabel: "收好急件 · 继续剧情 ▶"
      }
    },
    {
      id: "c6_62", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 岳母催行", pov: "保王视角",
      speaker: "marquise", emotion: "stern", tone: "伸手催促，凛然提醒臣职",
      text: "快走吧我的朋友，切莫贪恋席间耽误公务！您是国王臣仆，哪里召您便该即刻赶往哪里。",
      covers: ["F06_20"], sourceIdx: 5
    },
    {
      id: "c6_63", act: 6, type: "ECHO_CHOICE", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 订婚吉日的哀求", pov: "新人视角",
      speaker: "renee", emotion: "alarmed", tone: "双手合十，满眼凄楚仰望恋人",
      text: "哦，维尔福！看在今天是咱们订婚吉日的份上，请您法外施恩吧！",
      covers: ["F06_20"], sourceIdx: 5,
      choice: {
        eyebrow: "命运回响 · 岳母威严与未婚妻仁心",
        title: "一边是严厉督战的侯爵夫人，一边是合十求恩的勒内——维尔福临行前会如何表态？",
        desc: "两张面孔如何同时讨好？看原著正史里维尔福炉火纯青的双面辞令，或推演他干脆当众站在勒内一边的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】嘴上向岳母起誓铁面严惩，暗中用温柔眼神安抚勒内",
            sub: "两面逢源、各取所需，怀着满心天堂大步奔赴宅邸",
            covers: ["F06_20"]
          },
          {
            isCanon: false,
            label: "【命运回响】当众应允勒内“此案必从轻发落”，顶撞侯爵夫人",
            sub: "推演假如维尔福真的把未婚妻的慈悲置于仕途之上",
            covers: ["F06_20"],
            echoBeats: [
              { speaker: "villefort", emotion: "charm", tone: "紧握勒内双手，温声起誓", text: "放心吧勒内，订婚吉日绝不见血——若无滔天实证，我今晚便亲自放那水手回家完婚！" },
              { speaker: "marquise", emotion: "stern", tone: "骤然色变，重重放下酒杯", text: "维尔福！我方才还提醒你诺瓦蒂埃旧账——莫非你真想让陛下怀疑你在包庇波拿巴党？" },
              { speaker: "narrator", emotion: "neutral", tone: "回响收束回正史", text: "精于权术的维尔福绝不会得罪岳母——原著正史中，他一边戏言“砍头”一边用目光哄住勒内，左右逢源。" }
            ]
          }
        ]
      }
    },
    {
      id: "c6_64", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · “砍”字战栗", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "俯身椅背，温柔话语中冷冷夹着利刃",
      text: "为了博你欢心，我定尽量从宽；可万一罪名属实，那你可真得准我下令砍下他的脑袋！",
      covers: ["F06_20"], sourceIdx: 5,
      unlockRel: "rel_renee_plea"
    },
    {
      id: "c6_64b", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 枯瘦之手与凝望", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "战栗一叹，吻手却凝望佳人",
      text: "勒内闻“砍”字浑身战栗；侯爵夫人嗤笑递出枯瘦之手，维尔福恭敬印吻，眼波却直直望向勒内。",
      covers: ["F06_20"], sourceIdx: 5
    },
    {
      id: "c6_65", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 吻手与凶兆", pov: "新人视角",
      speaker: "renee", emotion: "alarmed", tone: "目睹这一幕，幽幽轻叹",
      text: "订婚吉日伴着这般凶兆，真叫人心酸……",
      covers: ["F06_20"], sourceIdx: 5
    },
    {
      id: "c6_66", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 训女与双面戏", pov: "保王视角",
      speaker: "marquise", emotion: "stern", tone: "怒斥女儿多愁善感",
      text: "真是够了孩子！你那点病态的多愁善感，跟国家大事有什么相干！",
      covers: ["F06_20"], sourceIdx: 5
    },
    {
      id: "c6_67", act: 6, type: "BEAT", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 吻手双面戏", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "嘴上向岳母铿锵起誓，眼神却深情安抚勒内",
      text: "夫人请宽恕这位小小叛徒！为了弥补她忠心不足，我起誓此去定当铁面无私、严惩不贷！",
      subtext: {
        label: "掀开面具 · 嘴许严刑、眼许仁慈的绝顶演技",
        text: "维尔福向来两面通吃：亲吻侯爵夫人枯瘦之手时眼神锁住勒内；嘴上向岳母高呼“铁面严惩”，同时递给未婚妻一道“别怕，看在你份上公正必融以仁慈”的柔情眼波，令双方同时满意。"
      },
      covers: ["F06_20"], sourceIdx: 5
    },
    {
      id: "c6_68", act: 6, type: "DEDUCE", stage: "cg_villefort_letter", cam: "cam-wide",
      location: "第六章终幕 · 满心天堂离席", pov: "读者洞察",
      speaker: "narrator", emotion: "neutral", tone: "换得佳人甜笑，大步奔赴宅邸",
      text: "换得未婚妻一抹欣慰甜笑之后，维尔福怀着满腔天堂般的喜悦，大步离席赶回宅邸。",
      covers: ["F06_20"], sourceIdx: 5,
      deduce: {
        unlockRel: "rel_villefort_paradise",
        eyebrow: "章末洞察推理 · 透视“满心天堂”",
        title: "听闻陌生水手面临断头台，维尔福为何反倒“怀着满腔天堂般的喜悦”大步离席？",
        desc: "串联皮热府邸整晚的政治暗流，看穿这位二十七岁代理国王检察官的真实算盘：",
        clues: ["诺瓦蒂埃嫌疑家族旧账", "路易十八亲口赞誉维尔福", "秘书急转法老号波拿巴党大案"],
        options: [
          {
            correct: false,
            label: "A. 维尔福本性善良，迫不及待赶回家照勒内的请求无罪释放爱德蒙",
            feedback: "不对！维尔福方才才直言“良医须治凶险大病方能扶正为国王检察官”，他看中的是这桩政治大案带来的升迁筹码。"
          },
          {
            correct: true,
            label: "B. 他既背负亲父诺瓦蒂埃的政治阴影，又刚获路易十八亲口垂青，此刻天降波拿巴党谋逆大案，正是他洗刷家世嫌疑、凭铁腕立功扶正为国王检察官的绝佳阶梯",
            feedback: "完全正确！大仲马用“满心天堂”四字写尽命运最残酷的反讽——爱德蒙订婚宴上的灭顶之灾，恰好化作了维尔福订婚宴上通往青云的黄金阶梯。"
          },
          {
            correct: false,
            label: "C. 维尔福与唐格拉尔早有私交，赶回去是替唐格拉尔验收法老号货单",
            feedback: "不对！维尔福与唐格拉尔素不相识，这封匿名信是国王检察官外出时由秘书拆封并径直转交给他的。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_puget_medusa",
      title: "皮埃尔·皮热与马赛大林荫道街贵族宅邸",
      body: "皮埃尔·皮热（Pierre Puget，1620—1694）生于马赛，是法国巴洛克时代最负盛名的雕塑家与建筑师，马赛大林荫道街（Rue du Grand Cours）一带以雕饰华丽的贵族宅邸与美杜莎喷泉闻名。大仲马特意将维尔福的订婚宴安排在此，与拉雷泽尔沃水手酒馆形成强烈的阶层与命运镜像。"
    },
    {
      id: "note_saint_louis_hartwell",
      title: "圣路易十字勋章与英国哈特韦尔流亡岁月",
      body: "圣路易王室军事勋章创设于路易十四时期，1814年波旁复辟后成为老保王派的荣耀徽章。路易十八登基前曾流亡英国白金汉郡的哈特韦尔庄园（Hartwell House）多年，因此马赛贵族以英式举杯礼（à l’Anglaise）向他致敬。"
    },
    {
      id: "note_vendome_thermidor",
      title: "热月九日、1814年4月4日与两座巴黎纪念碑",
      body: "1794年热月九日（7月27日）罗伯斯庇尔倒台并送上路易十五广场（今协和广场）断头台；1814年4月4日拿破仑在枫丹白露首次退位，其铜像曾矗立于旺多姆广场青铜纪功柱顶。维尔福把二者概括为“拉低的平等”与“抬高的平等”，既显才辩，也险些勾起岳母对其吉伦特派家世的忌讳。"
    },
    {
      id: "note_st_helena_enghien",
      title: "神圣同盟圣赫勒拿密议与昂甘公爵旧案",
      body: "1815年初维也纳会议期间，欧洲列强确实密议拿破仑在厄尔巴岛距法太近，拟将其改迁至南大西洋偏远孤岛圣赫勒拿岛。萨尔维厄伯爵提到的昂甘公爵（Duc d’Enghien）则是波旁王室旁支亲王，1804年被拿破仑越境绑架并枪决于文森城堡，是所有复辟保王派心中最深的血仇。"
    },
    {
      id: "note_cedant_arma",
      title: "西塞罗名言“武备须让位于法袍”与1815年文风",
      body: "“Cedant arma togæ”出自古罗马政治家西塞罗诗句，原指罗马元老院文官长袍高于武将铠甲。拿破仑倒台后，帝国军官沦为领半薪的边缘人，而身穿法袍的王室检察官迅速成为新贵，大仲马借侯爵夫人与维尔福的一唱一和精准勾勒出1815年复辟权贵的古典修辞风尚。"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段：皮热府邸盛筵、美杜莎喷泉与圣路易十字祝酒",
      cn: "就在唐泰斯举行订婚宴的几乎同一时刻，大林荫道街美杜莎喷泉对面皮热建造的贵族府邸举行着另一场订婚宴。满座皆为辞官司法官、投奔孔代亲王的旧军官与憎恨拿破仑的贵族青年。众人轻蔑仅治五六千人的厄尔巴岛小王，高谈莫斯科、莱比锡与约瑟芬离婚。胸佩圣路易十字勋章的圣梅朗侯爵起立提议为流亡哈特韦尔归来的路易十八干杯，众人依英式礼节举杯、贵妇摘花撒桌。严峻的圣梅朗侯爵夫人赞“敬爱的路易”斥“受诅咒的拿破仑”，见维尔福分神，水晶明眸的勒内俏皮揽责。",
      en: "In one of the aristocratic mansions built by Puget in the Rue du Grand Cours opposite the Medusa fountain, a second marriage feast was being celebrated, almost at the same hour with the nuptial repast given by Dantès… An old man, decorated with the cross of Saint Louis, now rose and proposed the health of King Louis XVIII. It was the Marquis de Saint-Méran."
    },
    {
      act: 2, title: "第二段：“西方穆罕默德”、诺瓦蒂埃旧账与枯干新枝",
      cn: "维尔福称拿破仑乃“西方的穆罕默德”，又以路易十五广场断头台（罗伯斯庇尔拉低的平等）对照旺多姆广场纪功柱（拿破仑抬高的平等），并称热月九日与1814年4月4日为大幸之日。侯爵夫人尖刻点破他是“吉伦特派之子”，维尔福涨红脸辩称父亲未投弑君票，却被岳母冷酷揭出“吉伦特派诺瓦蒂埃公民→帝国参议员诺瓦蒂埃伯爵”的旧账。勒内急忙制止，维尔福决绝宣称已弃父姓诺瓦蒂埃而自立保王党德·维尔福，以枯干与新枝换得岳母大赦之手与严惩乱党的重压。",
      en: "“Napoleon is the Mahomet of the West…” “While the Citizen Noirtier was a Girondin, the Count Noirtier became a senator.” … “He was—nay, probably may still be—a Bonapartist, and is called Noirtier; I, on the contrary, am a staunch royalist, and style myself de Villefort.”"
    },
    {
      act: 3, title: "第三段：厄尔巴岛隐患、圣赫勒拿岛秘闻与昂甘公爵旧案",
      cn: "维尔福忧虑厄尔巴岛距法太近，马赛遍布半薪退伍军官导致决斗与暗杀频发。阿图瓦伯爵侍从官萨尔维厄伯爵透露神圣同盟欲将拿破仑迁至赤道以南两千法里外的圣赫勒拿岛；侯爵夫人大呼痛快。维尔福提及1814年条约，萨尔维厄以当年枪决昂甘公爵冷讽回击。面对岳母严防密谋的叮嘱，维尔福直言法律往往事后才出动、无力挽回而只能复仇。",
      en: "“You have heard, perhaps,” said the Comte de Salvieux… “that the Holy Alliance purpose removing him from thence?” … “To Saint Helena.” … “There wasn’t any trouble over treaties when it was a question of shooting the poor Duc d’Enghien.”"
    },
    {
      act: 4, title: "第四段：法庭惨剧、“武备让位于法袍”与毁灭天使",
      cn: "萨尔维厄千金求看“好玩的大审判”，维尔福冷酷对比剧院卸妆晚饭与真实法庭押送刽子手，吓得勒内失色；又自豪称已五六次求处政治犯死刑、不惧暗处匕首，乐见雄辩之火烧垮被告，引得满座盛赞其上一桩弑父案。勒内替政治犯求情，维尔福以国王乃三千两百万生灵之父反驳，却微笑许诺事事商量。侯爵夫人喝止女儿，维尔福吟出拉丁古谚“武备须让位于法袍（Cedant arma togæ）”。勒内叹愿他当医生而非毁灭天使，维尔福顺势发表法庭式演说称父亲已痛改前非并暗察席间反应。",
      en: "“I have already recorded sentence of death, five or six times, against the movers of political conspiracies…” “Cedant arma togæ,” said Villefort with a bow… “Do you know I always felt a shudder at the idea of even a destroying angel?”"
    },
    {
      act: 5, title: "第五段：杜伊勒里宫路易十八垂青与“良医盼大病”",
      cn: "萨尔维厄伯爵分享杜伊勒里宫见闻：国王路易十八偶闻联姻议论，绝口不提诺瓦蒂埃而特意重音盛赞“维尔福”极有见识必成大器；圣梅朗侯爵证实半年前请旨亦如是。维尔福喜不自胜誓死报君，侯爵夫人巴不得有谋逆党羽撞进他手里，勒内却只愿他审理小偷与穷欠债人；维尔福笑称那无异于盼医生只治头疼麻疹蜂蜇，想见他扶正为国王检察官，便须盼他碰上凶险顽疾。",
      en: "“Observe that the king did not pronounce the word Noirtier, but, on the contrary, placed considerable emphasis on that of Villefort—‘Villefort,’ said his majesty, ‘is a young man of great judgment and discretion…’” … “If you wish to see me the king’s attorney, you must desire for me some of those violent and dangerous diseases…”"
    },
    {
      act: 6, title: "第六段：匿名密报突至、宅邸候审与“天堂在心”离席",
      cn: "恰似心愿灵验，仆人低语唤走维尔福；他满面喜色折返，自比医神埃斯库拉庇俄斯门徒连订婚日都不归自己，宣称要给刽子手派活儿，并当众读出那封指控法老号大副爱德蒙·唐泰斯的匿名告密信，说明检察官外出由秘书拆信急捕、人犯已押在他宅邸。勒内坚持称“被告”并合十求在订婚吉日施恩；维尔福戏言查实则须准他“砍头”令勒内战栗，吻侯爵夫人枯瘦之手时眼波凝望勒内，口中向岳母起誓铁面严惩、眼神暗许勒内仁慈，最终怀着满心天堂大步离席。",
      en: "“For a very serious matter, which bids fair to make work for the executioner.” … “And where is the unfortunate being?” asked Renée. “He is at my house.” … “I promise you that to make up for her want of loyalty, I will be most inflexibly severe;” then casting an expressive glance at his betrothed… Villefort departed with paradise in his heart."
    }
  ],

  QA_PRESETS: [
    {
      q: "为什么大仲马把维尔福的订婚宴安排在与爱德蒙同一天、同一时辰？",
      keywords: ["同一", "订婚宴", "对照", "皮热", "拉雷泽尔沃"],
      a: "这是《基督山伯爵》最经典的双线蒙太奇！海滨酒馆里是赤诚水手与渔家少女的贫民喜宴，美杜莎喷泉对面是波旁显贵与司法新贵的政治联姻；几乎就在警务专员敲响拉雷泽尔沃房门的同时，皮热府邸的仆人也在维尔福耳畔低语送来那封匿名信——爱德蒙的毁灭，瞬间成了维尔福口中“给刽子手派活儿的良机”。"
    },
    {
      q: "维尔福为什么连亲生父亲的姓氏“诺瓦蒂埃”都要公开弃用？",
      keywords: ["诺瓦蒂埃", "父姓", "切割", "吉伦特", "树干"],
      a: "因为1815年正值波旁王朝复辟，马赛是狂热的保王派大本营。维尔福的父亲既是法国大革命时期的吉伦特派“诺瓦蒂埃公民”，又是拿破仑时期的帝国参议员“诺瓦蒂埃伯爵”。为了迎娶圣梅朗侯爵独女并赢得国王路易十八赏识，维尔福毫不犹豫弃用父姓、自比“远离枯老树干的新枝”，把家族血脉切割成了铺路石。"
    },
    {
      q: "萨尔维厄伯爵提到的“圣赫勒拿岛”与“昂甘公爵”是什么背景？",
      keywords: ["圣赫勒拿", "昂甘公爵", "神圣同盟", "条约"],
      a: "1815年初维也纳会议期间，欧洲列强（神圣同盟）担忧流放在厄尔巴岛的拿破仑离法国太近，密议撕毁1814年条约将其转押去赤道以南两千法里外的南大西洋孤岛圣赫勒拿岛。当维尔福提到条约束缚时，萨尔维厄冷讽拿破仑当年越境绑架并枪决波旁亲王昂甘公爵时也没管过条约——寥寥数语便道尽当时一触即发的政治火药味。"
    },
    {
      q: "为什么维尔福离席时心里充满“天堂般的喜悦”？",
      keywords: ["天堂", "喜悦", "野心", "国王检察官", "大病"],
      a: "因为三大顺风在同一晚齐聚他手中：刚过岳母对父姓旧账的严苛考验，又刚得知路易十八在杜伊勒里宫亲口赞赏“维尔福必成大器”，转眼外出的国王检察官秘书就把一桩波拿巴党谋逆大案连同人犯一并送进了他的私人宅邸！他满脑子想的都是借这桩“凶险顽疾”扶正为国王检察官，丝毫不在意那位陌生水手的死活。"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c6_01": "./assets/ch06/audio/c6_01.m4a",
    "c6_02": "./assets/ch06/audio/c6_02.m4a",
    "c6_03": "./assets/ch06/audio/c6_03.m4a",
    "c6_04": "./assets/ch06/audio/c6_04.m4a",
    "c6_05": "./assets/ch06/audio/c6_05.m4a",
    "c6_06": "./assets/ch06/audio/c6_06.m4a",
    "c6_08": "./assets/ch06/audio/c6_08.m4a",
    "c6_09": "./assets/ch06/audio/c6_09.m4a",
    "c6_10": "./assets/ch06/audio/c6_10.m4a",
    "c6_11": "./assets/ch06/audio/c6_11.m4a",
    "c6_12": "./assets/ch06/audio/c6_12.m4a",
    "c6_13": "./assets/ch06/audio/c6_13.m4a",
    "c6_14": "./assets/ch06/audio/c6_14.m4a",
    "c6_15": "./assets/ch06/audio/c6_15.m4a",
    "c6_16": "./assets/ch06/audio/c6_16.m4a",
    "c6_17": "./assets/ch06/audio/c6_17.m4a",
    "c6_18": "./assets/ch06/audio/c6_18.m4a",
    "c6_19": "./assets/ch06/audio/c6_19.m4a",
    "c6_19__e1_0": "./assets/ch06/audio/c6_19__e1_0.m4a",
    "c6_19__e1_1": "./assets/ch06/audio/c6_19__e1_1.m4a",
    "c6_19__e1_2": "./assets/ch06/audio/c6_19__e1_2.m4a",
    "c6_20": "./assets/ch06/audio/c6_20.m4a",
    "c6_21": "./assets/ch06/audio/c6_21.m4a",
    "c6_22": "./assets/ch06/audio/c6_22.m4a",
    "c6_23": "./assets/ch06/audio/c6_23.m4a",
    "c6_24": "./assets/ch06/audio/c6_24.m4a",
    "c6_25": "./assets/ch06/audio/c6_25.m4a",
    "c6_26": "./assets/ch06/audio/c6_26.m4a",
    "c6_27": "./assets/ch06/audio/c6_27.m4a",
    "c6_28": "./assets/ch06/audio/c6_28.m4a",
    "c6_29": "./assets/ch06/audio/c6_29.m4a",
    "c6_30": "./assets/ch06/audio/c6_30.m4a",
    "c6_31": "./assets/ch06/audio/c6_31.m4a",
    "c6_32": "./assets/ch06/audio/c6_32.m4a",
    "c6_33": "./assets/ch06/audio/c6_33.m4a",
    "c6_34": "./assets/ch06/audio/c6_34.m4a",
    "c6_35": "./assets/ch06/audio/c6_35.m4a",
    "c6_36": "./assets/ch06/audio/c6_36.m4a",
    "c6_37": "./assets/ch06/audio/c6_37.m4a",
    "c6_38": "./assets/ch06/audio/c6_38.m4a",
    "c6_39": "./assets/ch06/audio/c6_39.m4a",
    "c6_40": "./assets/ch06/audio/c6_40.m4a",
    "c6_41": "./assets/ch06/audio/c6_41.m4a",
    "c6_42": "./assets/ch06/audio/c6_42.m4a",
    "c6_43": "./assets/ch06/audio/c6_43.m4a",
    "c6_44": "./assets/ch06/audio/c6_44.m4a",
    "c6_45": "./assets/ch06/audio/c6_45.m4a",
    "c6_46": "./assets/ch06/audio/c6_46.m4a",
    "c6_47": "./assets/ch06/audio/c6_47.m4a",
    "c6_47b": "./assets/ch06/audio/c6_47b.m4a",
    "c6_48": "./assets/ch06/audio/c6_48.m4a",
    "c6_49": "./assets/ch06/audio/c6_49.m4a",
    "c6_50": "./assets/ch06/audio/c6_50.m4a",
    "c6_51": "./assets/ch06/audio/c6_51.m4a",
    "c6_52": "./assets/ch06/audio/c6_52.m4a",
    "c6_53": "./assets/ch06/audio/c6_53.m4a",
    "c6_54": "./assets/ch06/audio/c6_54.m4a",
    "c6_55": "./assets/ch06/audio/c6_55.m4a",
    "c6_56": "./assets/ch06/audio/c6_56.m4a",
    "c6_57": "./assets/ch06/audio/c6_57.m4a",
    "c6_58": "./assets/ch06/audio/c6_58.m4a",
    "c6_58b": "./assets/ch06/audio/c6_58b.m4a",
    "c6_60": "./assets/ch06/audio/c6_60.m4a",
    "c6_61": "./assets/ch06/audio/c6_61.m4a",
    "c6_59": "./assets/ch06/audio/c6_59.m4a",
    "c6_62": "./assets/ch06/audio/c6_62.m4a",
    "c6_63": "./assets/ch06/audio/c6_63.m4a",
    "c6_63__e1_0": "./assets/ch06/audio/c6_63__e1_0.m4a",
    "c6_63__e1_1": "./assets/ch06/audio/c6_63__e1_1.m4a",
    "c6_63__e1_2": "./assets/ch06/audio/c6_63__e1_2.m4a",
    "c6_64": "./assets/ch06/audio/c6_64.m4a",
    "c6_64b": "./assets/ch06/audio/c6_64b.m4a",
    "c6_65": "./assets/ch06/audio/c6_65.m4a",
    "c6_66": "./assets/ch06/audio/c6_66.m4a",
    "c6_67": "./assets/ch06/audio/c6_67.m4a",
    "c6_68": "./assets/ch06/audio/c6_68.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_villefort_paradise",

  RELATION_GRAPH: {
    viewBox: "0 0 440 340",
    nodes: [
      { id: "villefort", x: 220, y: 158, r: 35, fill: "#182233", stroke: "#5c7ca8", strokeWidth: 2.4, name: "维尔福", nameSize: 12.5, nameColor: "#f7f0e2", sub: "27岁代理检察官", subSize: 9.5, subColor: "#9ebce6", subOffset: 12, states: [{ whenRel: "rel_villefort_paradise", stroke: "#ff5f67", sub: "满心天堂赴审", subColor: "#ff9ea3" }, { whenRel: "rel_king_favor", stroke: "#e6b85c", sub: "志在扶正攀升" }] },
      { id: "renee", x: 96, y: 78, r: 32, fill: "#281922", stroke: "#d69eb8", strokeWidth: 2, name: "勒内", nameSize: 12, nameColor: "#f7f0e2", sub: "19岁贵族未婚妻", subSize: 9.5, subColor: "#f0c4d9", subOffset: 12, states: [{ whenRel: "rel_renee_plea", sub: "合十替被告求情" }] },
      { id: "marquise", x: 344, y: 78, r: 33, fill: "#261420", stroke: "#9c5578", strokeWidth: 2.2, name: "侯爵夫人", nameSize: 11.5, nameColor: "#f7f0e2", sub: "铁腕保王岳母", subSize: 9.5, subColor: "#dfa0be", subOffset: 12, states: [{ whenRel: "rel_noirtier_shadow", stroke: "#e05a60", sub: "大赦立约督严刑" }] },
      { id: "noirtier", x: 96, y: 266, r: 32, fill: "#1e1a18", stroke: "#7d7268", strokeWidth: 1.8, dash: "4 3", name: "讳莫家世", nameSize: 11.5, nameColor: "#f4ecdc", sub: "隐而不谈的旧事", subSize: 9.5, subColor: "#b8aea4", subOffset: 12, states: [{ whenRel: "rel_noirtier_shadow", name: "诺瓦蒂埃", stroke: "#d95b5b", dash: "", sub: "帝国参议员生父", subColor: "#f2a4a4" }] },
      { id: "louis18", x: 344, y: 266, r: 32, fill: "#241e12", stroke: "#c9a86a", strokeWidth: 2, name: "路易十八", nameSize: 11.5, nameColor: "#f7f0e2", sub: "波旁复辟君主", subSize: 9.5, subColor: "#ebd08c", subOffset: 12, states: [{ whenRel: "rel_king_favor", stroke: "#f0c869", sub: "御口盛赞维尔福" }] },
      { id: "edmond", x: 220, y: 282, r: 30, fill: "#1e2a38", stroke: "#555d66", strokeWidth: 1.8, dash: "3 3", name: "爱德蒙", nameSize: 11.5, nameColor: "#f7f0e2", sub: "同城另场婚宴", subSize: 9.5, subColor: "#9eb2c7", subOffset: 12, states: [{ whenRel: "rel_villefort_paradise", stroke: "#ff5f67", dash: "", sub: "化作青云垫脚石", subColor: "#ff9ea3" }, { whenRel: "rel_letter_arrived", stroke: "#e6b85c", dash: "", sub: "已押抵维尔福宅邸" }] }
    ],
    edges: [
      {
        from: "villefort", to: "renee", stroke: "#d69eb8", strokeWidth: 2, dash: "",
        pill: { x: 98, y: 116, w: 102, fill: "#21151c", stroke: "#d69eb8", strokeOpacity: 0.7, textColor: "#f0c4d9", fontSize: 10, label: "皮热府订婚佳偶" },
        states: [
          { whenRel: "rel_villefort_paradise", stroke: "#d69eb8", strokeWidth: 2.2, dash: "5 3", pill: { label: "眼神暗许仁慈" } }
        ]
      },
      {
        from: "villefort", to: "marquise", stroke: "#9c5578", strokeWidth: 2, dash: "4 3",
        pill: { x: 244, y: 116, w: 108, fill: "#21121c", stroke: "#9c5578", strokeOpacity: 0.75, textColor: "#dfa0be", fontSize: 10, label: "豪门联姻考验" },
        states: [
          { whenRel: "rel_villefort_paradise", stroke: "#ff5f67", strokeWidth: 2.4, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "吻手起誓严惩" } },
          { whenRel: "rel_noirtier_shadow", stroke: "#e05a60", strokeWidth: 2.2, pill: { stroke: "#e05a60", textColor: "#f4a2a6", label: "嫌疑家族须严刑" } }
        ]
      },
      {
        from: "villefort", to: "noirtier", stroke: "#6e655c", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 46, y: 208, w: 108, fill: "#1b1815", stroke: "#7d7268", strokeOpacity: 0.65, textColor: "#b8aea4", fontSize: 10, label: "避讳提及之旧事" },
        states: [
          { whenRel: "rel_noirtier_shadow", stroke: "#d95b5b", strokeWidth: 2.4, dash: "5 3", pill: { stroke: "#d95b5b", textColor: "#f2a4a4", label: "弃姓切割·枯干新枝" } }
        ]
      },
      {
        from: "villefort", to: "louis18", stroke: "#c9a86a", strokeWidth: 1.8, dash: "4 3",
        pill: { x: 282, y: 208, w: 112, fill: "#211b10", stroke: "#c9a86a", strokeOpacity: 0.7, textColor: "#ebd08c", fontSize: 10, label: "誓效复辟王室" },
        states: [
          { whenRel: "rel_king_favor", stroke: "#f0c869", strokeWidth: 2.5, dash: "", pill: { stroke: "#f0c869", textColor: "#ffe49e", label: "杜伊勒里宫圣眷" } }
        ]
      },
      {
        from: "villefort", to: "edmond", stroke: "#555d66", strokeWidth: 1.6, dash: "2 4",
        pill: { x: 164, y: 224, w: 112, fill: "#151a24", stroke: "#555d66", strokeOpacity: 0.6, textColor: "#8c96a6", fontSize: 10, label: "素昧平生两路人" },
        states: [
          { whenRel: "rel_villefort_paradise", stroke: "#ff5f67", strokeWidth: 2.8, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "天赐顽疾·扶正阶梯" } },
          { whenRel: "rel_letter_arrived", stroke: "#e6b85c", strokeWidth: 2.2, dash: "5 3", pill: { stroke: "#e6b85c", textColor: "#ebd08c", label: "匿名密报直落掌心" } }
        ]
      }
    ]
  }
});
