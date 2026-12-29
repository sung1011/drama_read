/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第十章：杜伊勒里宫的国王密室
   基于 1846 年英文公版全译本（Project Gutenberg #1184, Chapter 10: The King's Closet at the Tuileries）
   全章 20 条原子事实 100% 无损覆盖 · 零超前剧透
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch10",
  number: 10,
  shortLabel: "第十章",
  title: "杜伊勒里宫的国王密室",
  fullTitle: "第一卷 第十章：杜伊勒里宫的国王密室",
  cover: "./assets/ch10/bg_tuileries_closet.webp",
  sizeLabel: "2.2MB",
  summary: "1815年3月3日，巴黎杜伊勒里宫拱形高窗密室里，路易十八伏案在从哈特韦尔带回的胡桃木桌上批注格里菲乌斯版贺拉斯诗集，谈笑驳回布拉卡斯公爵关于南方风暴的忧警。警务大臣当德雷男爵入室大谈厄尔巴岛“波拿巴看矿抓痒、海滩打水漂失心疯与准老兵退伍效忠好国王”，却被国王一眼识破其报告落款已是十一天前的二月二十日。待听闻萨尔维厄伯爵从马赛举荐的驿使正是前帝国参议员诺瓦蒂埃之子德·维尔福，路易十八神色一变，一语道破“他为野心会牺牲一切，哪怕亲父”并破例传见满身风尘旅装的维尔福。维尔福隐去亲父与烧毁的密信，谎称审讯马赛暴躁水手获知武装三舰及致巴黎无名党羽口信；路易十八刚泰然安抚许以圣眷，警务大臣当德雷骤然面无人色、浑身剧颤现身门廊几欲晕厥，布拉卡斯一把死死按住了正欲告退的维尔福！",
  castPreview: [
    { name: "路易十八", meta: "法兰西复辟国王", src: "./assets/ch10/louis18_neutral.webp", border: "#3e64a8" },
    { name: "布拉卡斯公爵", meta: "约50岁国王近臣", src: "./assets/ch10/blacas_neutral.webp", border: "#8a4b68" },
    { name: "当德雷男爵", meta: "波旁警务大臣", src: "./assets/ch10/dandre_neutral.webp", border: "#6b737d" },
    { name: "维尔福", meta: "27岁代理检察官", src: "./assets/ch06/villefort_neutral.webp", border: "#5c7ca8" }
  ],
  nextChapterId: "ch11",
  nextChapterPreview: "第十一章《科西嘉食人魔》已解锁：当德雷面无人色、浑身剧颤地禀出拿破仑登陆胡安湾的惊天电报，圣雅克街暗杀线索直逼雄鸡街，而马德里旅馆门铃声后——一个扣紧蓝色大礼服的身影径直推门而入！",
  endingTitle: "第十章终 · 门廊剧颤",
  endingQuote: "“为了满足这份野心，维尔福会牺牲一切，哪怕是他的亲生父亲！”",
  deduceSummary: "看穿王宫笑谈下的盲区：十一天旧报、隐父谎言与门廊剧变",
  endingPlate: "cg_dandre_collapse",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第十章《杜伊勒里宫的国王密室》全部 20 处原著关键情节：从拱形高窗密室与哈特韦尔胡桃木桌、格里菲乌斯版贺拉斯批注与“七头肥瘦母牛”俏皮话，到当德雷男爵手持二月二十日陈旧密报大谈波尔托隆戈内看矿、瘙痒症、海滩掷石五六下如赢马伦哥与奥斯特里茨、以及准两三老兵退伍“效忠好国王”的荒诞对歌；再到路易十八一语戳穿十一天陈报、调侃雄鹰“执拗不放”纹章与三四小时臂板电报，却在听闻萨尔维厄荐举的“德·维尔福”之名时神色骤凝、一眼看透诺瓦蒂埃父子与维尔福“可牺牲亲父”的冷酷野心；最终见证满身风尘的维尔福冲破礼仪官阻拦，在御前撒下“暴躁水手口信、无名巴黎党羽”的天衣无缝大谎——而当国王刚泰然抚慰完，惨白剧颤的当德雷已骤然出现在门廊，命运的惊雷轰然悬停。",
  endingHighlights: [
    { label: "已收录关键线索", value: "二月二十日陈旧警报 · 批注格里菲乌斯贺拉斯 · 可牺牲亲父的野心 · 门廊惨白剧颤" },
    { label: "核心演出与互动", value: "杜伊勒里密室勘查 · 警务部旧报亲检 · 潜台词透视 · 跨章伏笔回收" }
  ],
  defaultStage: "bg_tuileries_closet",
  defaultUnlockedChars: ["louis18", "blacas", "villefort"],
  defaultUnlockedNotes: ["note_tuileries_horace"],
  defaultUnlockedRels: [],
  characterOrder: ["louis18", "blacas", "dandre", "villefort", "salvieux", "noirtier", "breze", "edmond", "renee"],
  emotionSets: {
    louis18:   [["neutral","沉静"],["amused","诙谐"],["shrewd","毒辣"],["serious","凝重"]],
    blacas:    [["neutral","沉稳"],["anxious","忧切"],["shocked","惊愕"]],
    dandre:    [["neutral","自得"],["panic","失色"]],
    villefort: [["neutral","恭谨"],["charm","温雅"],["stern","决断"],["panic","惊悸"]]
  },

  ASSETS: {
    louis18_neutral:    "./assets/ch10/louis18_neutral.webp",
    louis18_amused:     "./assets/ch10/louis18_amused.webp",
    louis18_shrewd:     "./assets/ch10/louis18_shrewd.webp",
    louis18_serious:    "./assets/ch10/louis18_serious.webp",
    blacas_neutral:     "./assets/ch10/blacas_neutral.webp",
    blacas_anxious:     "./assets/ch10/blacas_anxious.webp",
    blacas_shocked:     "./assets/ch10/blacas_shocked.webp",
    dandre_neutral:     "./assets/ch10/dandre_neutral.webp",
    dandre_panic:       "./assets/ch10/dandre_panic.webp",
    villefort_neutral:  "./assets/ch06/villefort_neutral.webp",
    villefort_charm:    "./assets/ch06/villefort_charm.webp",
    villefort_stern:    "./assets/ch06/villefort_stern.webp",
    villefort_panic:    "./assets/ch06/villefort_panic.webp",
    bg_tuileries_closet: "./assets/ch10/bg_tuileries_closet.webp",
    bg_royal_audience:   "./assets/ch10/bg_royal_audience.webp",
    cg_dandre_collapse:  "./assets/ch10/cg_dandre_collapse.webp"
  },

  FACT_MANIFEST: [
    { id: "F10_01", act: 1, mode: "主线+勘查", label: "三倍赏钱赴京、拱形高窗密室与哈特韦尔胡桃木桌", detail: "维尔福凭三倍车马赏钱星夜驰赴巴黎；杜伊勒里宫拱形高窗小密室曾是拿破仑与路易十八最钟爱之所、今为路易·菲利普偏爱，路易十八坐于从哈特韦尔（Hartwell）带回的胡桃木书桌前。" },
    { id: "F10_02", act: 1, mode: "主线+勘查", label: "格里菲乌斯版贺拉斯批注与五十岁灰发公爵布拉卡斯", detail: "路易十八手执鹅毛笔在格里菲乌斯（Gryphius）错讹颇多却备受追捧的贺拉斯诗集页边写批注，漫不经心地听着五十至五十二岁、须发灰白、衣着考究的德·布拉卡斯公爵忧心禀报。" },
    { id: "F10_03", act: 1, mode: "主线+勘查", label: "“七头肥瘦母牛”、南方晴朗笑谈与“对聋子唱歌”", detail: "国王戏问公爵是否梦见七头肥母牛与七头瘦母牛，笑驳“南方天气晴朗得很”；布拉卡斯恳请派亲信暗察朗格多克、普罗旺斯与多菲内三省民情，国王边批注边答“对聋子唱歌（Canimus surdis）”。" },
    { id: "F10_04", act: 1, mode: "主线+勘查", label: "波拿巴图谋之忧、“耽误做学问”与蝇头小楷批注", detail: "布拉卡斯陪笑装懂拉丁文，直言忧虑波拿巴或其党羽孤注一掷；国王怨他大惊小怪耽误做学问，公爵反唇“陛下高枕无忧令臣夜不能寐”；国王用极细蝇头小楷在“当牧人拐走（Pastor quum traheret）”添完批注方肯倾听。" },
    { id: "F10_05", act: 1, mode: "选择+主线", label: "布拉卡斯一念自肥与“奉命监视南方的信赖干员”", detail: "布拉卡斯刹那间动过牺牲维尔福以自肥的念头，略作迟疑后禀称一位“头脑冷静、奉臣之命监视南方”的信赖干员已乘驿车昼夜兼程赶来，警告一场大祸正威胁陛下安危。" },
    { id: "F10_06", act: 2, mode: "主线+勘查", label: "“恶兆临门”、寻昨日警务报告与当德雷男爵入室", detail: "路易十八低吟“恶兆临门（Mala ducis avi domum）”，指使公爵伸手往自己左手边取昨日警务报告；公爵找不着之际，值班侍从官通传警务大臣当德雷男爵步入密室。" },
    { id: "F10_07", act: 2, mode: "主线", label: "揶揄厄尔巴活火山与“战火，可怖的战火”", detail: "路易十八强忍笑意调侃厄尔巴岛是活火山，戏引“战火，可怖的战火（bella, horrida bella）”，命双手恭敬扶椅背的当德雷把“篡位者”近况原原本本讲给公爵听。" },
    { id: "F10_08", act: 2, mode: "主线+勘查+证物", label: "波尔托隆戈内看矿与皮肤病“瘙痒症”抓痒解闷", detail: "当德雷称波拿巴百无聊赖，整天耗在波尔托隆戈内（Porto-Longone）看矿工挖矿；路易十八戏补这位“大英雄、半神半人”正害着折磨人的皮肤病瘙痒症（prurigo），顺便抓痒解闷。" },
    { id: "F10_09", act: 2, mode: "主线+证物", label: "断言彻底发疯：海滩打水漂连跳五六下与西庇阿典故", detail: "当德雷断言波拿巴即将发疯胡言乱语：时而痛哭狂笑，时而在海滩掷石数小时、见燧石连跳五六下打水漂便得意如赢马伦哥或奥斯特里茨；路易十八大笑反称或乃大智若愚，引普鲁塔克《非洲征服者西庇阿传》。" },
    { id: "F10_10", act: 2, mode: "主线+勘查", label: "维尔福防抢功留一手、布拉卡斯陷入深思", detail: "德·布拉卡斯夹在自信君主与一本正经的警务大臣之间陷入沉思——维尔福因防旁人抢功未把全盘秘密和盘托出，却已透露足够令公爵惊惶难安的风声。" },
    { id: "F10_11", act: 3, mode: "主线+证物", label: "维吉尔牧童对歌与“篡位者改邪归正”效忠好国王", detail: "国王与当德雷宛如维吉尔笔下牧童对歌，讲起“篡位者改邪归正”：拿破仑近来检阅部队，当场准许两三个思乡老兵退伍，还嘱咐他们回去“效忠仁慈的好国王”。" },
    { id: "F10_12", act: 3, mode: "主线+证物", label: "反讽恳请亲询来人、戳破二月二十日陈旧报告（今日三月三日）", detail: "布拉卡斯以反讽表态“警务大臣绝不会受骗，错的多半是臣”，恳请陛下亲自垂询来人；路易十八同意接见，并当场瞥见当德雷的报告落款竟是二月二十日——而今日已是三月三日。" },
    { id: "F10_13", act: 3, mode: "主线", label: "调侃“自己编一份”、满桌密报十分钟复命与雄鹰“执拗不放”纹章", detail: "国王打趣若衙门无新报就按惯例“自己编一份”；当德雷称办公桌每日堆满邀功者撞大运的密报，告退称十分钟内复命；路易十八又笑称要改布拉卡斯纹章为利爪攥猎物的展翅雄鹰，铭文“执拗不放（Tenax）”。" },
    { id: "F10_14", act: 3, mode: "主线", label: "贺拉斯雄鹿诗、两百二十法里驿马、臂板电报与萨尔维厄荐信", detail: "国王借“雄鹿躲恶狼、喘着细弱气息奔逃（Molli fugiens anhelitu）”考较猎狼行家布拉卡斯；公爵称信使勉强不到三天疾驰两百二十法里，国王讥不如三四个钟头不喘气的臂板电报；直至听闻荐信来自马赛的王弟侍从官萨尔维厄伯爵且信使名叫“德·维尔福先生”，国王猛然失声。" },
    { id: "F10_15", act: 4, mode: "主线", label: "闻“德·维尔福”骤然不安，点破生父诺瓦蒂埃", detail: "确认来人正是从马赛亲赴巴黎的德·维尔福后，路易十八神色顿时流露不安，斥问公爵为何不早报其名，并脱口道破其父乃是吉伦特派兼前帝国参议员诺瓦蒂埃（“见鬼，pardieu！”）。" },
    { id: "F10_16", act: 4, mode: "主线", label: "帝王毒辣论断“为野心可牺牲亲父”与独吟贺拉斯", detail: "面对布拉卡斯惊问怎敢重用诺瓦蒂埃之子，路易十八毒辣断定“维尔福极富野心，为满足野心会牺牲一切，哪怕是他的亲生父亲”；随即传见在楼下马车候着的维尔福，独留密室低吟“刚正而执着于志向之人（Justum et tenacem propositi virum）”。" },
    { id: "F10_17", act: 4, mode: "主线", label: "满身风尘旅装触犯礼仪官德·布雷泽、凭圣旨入密室", detail: "前厅里维尔福满身风尘、不合宫廷规制的旅装令礼仪官德·布雷泽（M. de Brezé）大惊抗议；布拉卡斯凭国王圣旨扫清障碍将其引进密室，维尔福迎面撞见端坐君王本能驻足，旋即躬身静候垂询。" },
    { id: "F10_18", act: 5, mode: "主线", label: "巧妙开场白、武装三艘船只登陆危机与圣雅克街俱乐部", detail: "维尔福以克制巧妙开场白稳住君心，直言破获直指王座的大密谋：篡位者正武装三艘船只，此刻怕已离开厄尔巴岛，将企图在那不勒斯、托斯卡纳或法国本土登陆；路易十八动容承认近闻波拿巴党俱乐部一直在圣雅克街秘密集会。" },
    { id: "F10_19", act: 5, mode: "选择+主线", label: "隐去亲父与密信：捏造马赛暴躁水手“口信”与推迟婚事效忠", detail: "维尔福谎称情报源自亲审一名暗中监视并拘捕的马赛暴躁波拿巴党水手，称大元帅托其带“口信”给巴黎一名“未能审出姓名”的波拿巴党人准备“归来”，并称人犯已关狱中；更极力渲染自己在订婚大喜之日撇下圣梅朗小姐推迟婚事、星夜赴京效忠。" },
    { id: "F10_20", act: 6, mode: "主线+推理", label: "十个月戒备安抚、皮翁比诺论断与当德雷惨白剧颤现身门廊", detail: "路易十八微笑安抚，称过去十个月已严密监视地中海（登那不勒斯未抵皮翁比诺便遭同盟围剿，托斯卡纳满怀敌意，登法国仅凭一小撮人马必败），许诺王室铭记忠劳；话音未落，警务大臣当德雷突然现身门廊、面无人色浑身剧颤几乎晕厥，布拉卡斯一把抓紧正欲告退的维尔福的手死死按住。" }
  ],

  ENTITIES: {
    louis18: {
      kind: "char", name: "国王路易十八", en: "King Louis XVIII",
      tier: "核心人物 · 法兰西波旁复辟国王", meta: "男 · 波旁王朝复辟君主 · 喜批注贺拉斯",
      portrait: "louis18_neutral", aliases: ["路易十八", "国王陛下", "国王", "陛下"],
      bioByAct: [
        { minAct: 1, bio: "端坐杜伊勒里宫拱形高窗密室、依恋从流亡地哈特韦尔带回的胡桃木书桌的哲人君主。酷爱在格里菲乌斯版贺拉斯诗集页边用蝇头小楷作批注，谈笑风生间屡以拉丁诗句与俏皮话化解近臣忧警。", rel: "在拱窗密室伏案批注贺拉斯、谈笑自若的波旁国王" },
        { minAct: 2, bio: "听警务大臣当德雷大谈波拿巴在厄尔巴岛看矿抓痒、海滩打水漂失心疯时大笑调侃，反引普鲁塔克《西庇阿传》戏称或乃大智若愚，仍对南方警报漫不经心。", rel: "深信天下承平、以古典博学讥讽厄尔巴岛的君主" },
        { minAct: 4, bio: "一听萨尔维厄举荐的驿使竟是前帝国参议员诺瓦蒂埃之子“德·维尔福”，瞬间收起玩笑流露不安，更一针见血断定“维尔福为了野心会牺牲一切，哪怕亲父”，即刻破例召见风尘赴京的年轻司法官。", rel: "笑意背后洞悉人心与权谋的毒辣君王" },
        { minAct: 6, bio: "听完维尔福禀报后仍以过去十个月地中海严密戒备与皮翁比诺同盟态势微笑安抚，许诺王室铭记忠劳——却在下一秒迎面撞见惨白剧颤现身门廊的当德雷。", rel: "泰然安抚之际骤逢门廊惊变的复辟君主" }
      ]
    },
    blacas: {
      kind: "char", name: "德·布拉卡斯公爵", en: "Duc de Blacas",
      tier: "核心人物 · 国王近臣公爵", meta: "男 · 50至52岁 · 灰发考究保王公爵",
      portrait: "blacas_neutral", aliases: ["德·布拉卡斯公爵", "布拉卡斯公爵", "德·布拉卡斯先生", "布拉卡斯", "公爵"],
      bioByAct: [
        { minAct: 1, bio: "五十至五十二岁、须发灰白、气度显贵且衣着极为考究的国王心腹近臣。因察觉南方正在酝酿风暴而夜不能寐；禀报驿使时刹那间动过牺牲维尔福自肥之念，略作迟疑后模糊称之为自己派驻南方的信赖干员。", rel: "忧心南方政局、力劝君主警醒的赤诚保王公爵" },
        { minAct: 3, bio: "夹在自信君主与手捧二月二十日旧报的当德雷之间急得直啃指甲，以反讽恳请陛下亲询疾驰两百二十法里的驿使，并抬出王弟侍从官萨尔维厄的荐信终于叩开御前大门。", rel: "顶着君王调侃、坚持引见马赛驿使的执拗忠臣" },
        { minAct: 4, bio: "听闻陛下即刻传见维尔福后脚步轻快如青年般退去，更在前厅搬出国王圣旨压服礼仪官德·布雷泽的抗议，将满身风尘的维尔福引进密室。", rel: "以圣旨扫清宫廷礼仪障碍的忠诚引见人" },
        { minAct: 6, bio: "见十分钟后折返的警务大臣当德雷骤然面无人色、浑身剧颤地现身门廊，脱口惊呼并一把死死抓住正欲告退的维尔福的手，将其牢牢按留在密室内。", rel: "惊觉大事不妙、一把按住维尔福的敏锐近臣" }
      ]
    },
    dandre: {
      kind: "char", name: "当德雷男爵", en: "Baron Dandré",
      tier: "主要人物 · 法国警务大臣", meta: "男 · 波旁王朝警务大臣（男爵）",
      portrait: "dandre_neutral", aliases: ["当德雷男爵", "当德雷先生", "警务大臣", "当德雷", "男爵"],
      bioByAct: [
        { minAct: 2, bio: "波旁王朝警务大臣。双手恭敬扶住椅背，一本正经地向公爵转述厄尔巴岛情报：声称波拿巴整天在波尔托隆戈内看矿工挖矿、海滩扔石子打水漂如赢马伦哥大捷，不久便会彻底发疯。", rel: "笃信厄尔巴岛太平无事的波旁警务大臣" },
        { minAct: 3, bio: "与国王一唱一和讲起拿破仑放两三老兵退伍“效忠好国王”，却被路易十八当场戳破手中报告竟是十一天前的二月二十日所呈；笑称办公桌堆满撞大运密报后告退，约十分钟内回署复命。", rel: "沉溺十一天陈旧密报、自信十分钟复命的警务高官" },
        { minAct: 6, bio: "离去片刻便折返杜伊勒里宫门廊——方才的从容与讥讽荡然无存，此刻面无人色、浑身剧颤，几乎随时要晕厥过去。", rel: "破门现身、面无人色几欲晕厥的惊变信使" }
      ]
    },
    villefort: {
      kind: "char", name: "热拉尔·德·维尔福", en: "Gérard de Villefort",
      tier: "核心人物 · 代理国王检察官", meta: "男 · 27岁 · 马赛代理国王检察官",
      portrait: "villefort_neutral", aliases: ["热拉尔·德·维尔福", "德·维尔福先生", "德·维尔福", "维尔福"],
      bioByAct: [
        { minAct: 1, bio: "二十七岁的马赛代理国王检察官。正靠着三倍车马赏钱沿通往巴黎的驿道日夜兼程疾驰赴京，以期抢先第一个向路易十八呈报惊天情报。", rel: "凭三倍赏钱星夜奔赴巴黎的27岁年轻司法官" },
        { minAct: 4, bio: "勉强不到三天换马疾驰两百二十法里抵达巴黎，揣着萨尔维厄荐信在楼下布拉卡斯马车中候旨；顶着礼仪官对满身风尘旅装的抗议，奉圣旨破例步入国王密室。", rel: "风尘仆仆直闯杜伊勒里宫御前的野心检察官" },
        { minAct: 5, bio: "面对路易十八侃侃而谈武装三舰登陆危机，却巧妙隐去亲父诺瓦蒂埃与壁炉焚毁的密信，将爱德蒙捏造为“带口信给巴黎无名波拿巴党人的马赛暴躁水手”，并极力渲染自己订婚日撇下未婚妻效忠之诚。", rel: "在御前隐父撒谎、踏着冤者铺就青云路的政客" }
      ]
    },
    salvieux: {
      kind: "char", name: "萨尔维厄伯爵", en: "Comte de Salvieux",
      tier: "宫廷桥梁 · 王弟侍从官", meta: "男 · 55岁 · 阿图瓦伯爵侍从官",
      portrait: null, badge: "✉", aliases: ["萨尔维厄伯爵", "萨尔维厄先生", "萨尔维厄"],
      bioByAct: [
        { minAct: 3, bio: "路易十八之弟（阿图瓦伯爵）的侍从官、圣梅朗侯爵老友。虽未在马赛来信中提及阴谋，却极力向布拉卡斯公爵举荐马赛驿使，恳请引见其面圣。", rel: "自马赛致函布拉卡斯公爵极力举荐来人的王弟侍从官" },
        { minAct: 4, bio: "正是他自马赛写给布拉卡斯公爵的亲笔荐信，引出“德·维尔福”之名，替维尔福叩开了杜伊勒里宫国王密室大门。", rel: "以马赛亲笔荐信为维尔福打通御前通道的王弟侍从官" }
      ]
    },
    noirtier: {
      kind: "char", name: "诺瓦蒂埃", en: "Monsieur Noirtier",
      tier: "隐秘暗线 · 维尔福生父", meta: "男 · 吉伦特派兼前帝国参议员",
      portrait: null, badge: "⚜", aliases: ["诺瓦蒂埃先生", "诺瓦蒂埃"],
      bioByAct: [
        { minAct: 4, bio: "前吉伦特派与帝国参议员、维尔福竭力切割的亲生父亲。路易十八一闻“维尔福”之名立刻点破其父正是诺瓦蒂埃，却反借此断定野心勃勃的儿子会为前程牺牲一切，哪怕亲生父亲。", rel: "令国王瞬间变色却反成维尔福野心背书的传奇生父" },
        { minAct: 5, bio: "明明是厄尔巴岛大元帅密信信封上白纸黑字的真正收信人，却在维尔福御前奏对中被彻底抹去姓名，化作一句“臣未能从水手口中审出那人的姓名”。", rel: "被亲生儿子以“无名党羽”谎言严密掩盖的幕后收信人" }
      ]
    },
    breze: {
      kind: "char", name: "德·布雷泽先生", en: "M. de Brezé",
      tier: "宫廷礼仪官 · 杜伊勒里前厅", meta: "男 · 波旁王宫礼仪官",
      portrait: null, badge: "🎩", aliases: ["德·布雷泽先生", "德·布雷泽", "礼仪官"],
      bioByAct: [
        { minAct: 4, bio: "杜伊勒里宫讲究体统的礼仪官。见维尔福满身风尘旅装、全无宫廷礼服规制便要面圣，大为惊骇并为了本职尊严连连抗议，终究敌不过布拉卡斯公爵抬出的国王圣旨。", rel: "死守宫廷服饰体统却被圣旨压服的前厅礼仪官" }
      ]
    },
    edmond: {
      kind: "char", name: "爱德蒙·唐泰斯", en: "Edmond Dantès",
      tier: "无辜囚徒 · 御前谎言中的“水手”", meta: "男 · 19岁 · 法老号大副（身陷伊夫堡）",
      portrait: null, badge: "⚓", aliases: ["爱德蒙·唐泰斯", "爱德蒙", "唐泰斯", "暴躁水手", "马赛水手"],
      bioByAct: [
        { minAct: 5, bio: "明明只是谨守船长遗命送函、已被密押至伊夫堡地牢的无辜青年，此刻在杜伊勒里宫御前却被维尔福扭曲成“素来怀疑系波拿巴党人、暗中监视许久的马赛暴躁水手”，只剩一句轻飘飘的“已关在狱中”。", rel: "在国王密室里被抹去真名、彻底定性为暴躁密探的冤狱替罪羊" }
      ]
    },
    renee: {
      kind: "char", name: "圣梅朗小姐（勒内）", en: "Mademoiselle de Saint-Méran",
      tier: "豪门联姻 · 维尔福未婚妻", meta: "女 · 19岁 · 圣梅朗侯爵独女",
      portrait: null, badge: "💍", aliases: ["圣梅朗小姐", "勒内·德·圣梅朗", "勒内"],
      bioByAct: [
        { minAct: 5, bio: "波旁最忠贞老臣圣梅朗侯爵的独女、维尔福的未婚妻。御前奏对中，维尔福刻意渲染自己在订婚大喜之日毅然撇下未婚妻推迟婚事赴京效忠，赢得路易十八点头印证这桩显赫婚约。", rel: "被维尔福在御前化作赤诚忠心筹码的贵族未婚妻" }
      ]
    },
    tuileries_palace: {
      kind: "lore", name: "杜伊勒里宫密室与古典典籍", en: "Tuileries Closet & Classical Books",
      tier: "1815年巴黎王宫实景与典故", meta: "拱形高窗 · 哈特韦尔胡桃木桌 · 贺拉斯",
      portrait: null, badge: "🏛", aliases: ["杜伊勒里宫", "拱形高窗", "哈特韦尔", "胡桃木桌", "胡桃木书桌", "格里菲乌斯", "贺拉斯", "维吉尔", "路易·菲利普", "朗格多克", "普罗旺斯", "多菲内", "普鲁塔克", "西庇阿"],
      bioByAct: [
        { minAct: 1, bio: "巴黎杜伊勒里宫（Tuileries）这间带拱形高窗的小密室，历任拿破仑、路易十八与后来路易·菲利普三朝君主所偏爱。路易十八格外依恋从英国流亡地哈特韦尔（Hartwell）带回的胡桃木书桌，常伏案批注16世纪里昂出版商格里菲乌斯（Gryphius）印行的贺拉斯诗集；布拉卡斯忧心酝酿风暴的朗格多克、普罗旺斯与多菲内则是法国南部三大关键行省。", rel: "浓缩波旁复辟朝堂闲适与隐忧的王宫书斋" },
        { minAct: 2, bio: "听闻当德雷把拿破仑海滩扔石子打水漂当成失心疯证据时，博学的路易十八顺手搬出古希腊传记家普鲁塔克（Plutarch）所撰《非洲征服者西庇阿传》，戏称古代大将亦爱掷石入海消遣。", rel: "路易十八引经据典笑谈敌手的古典注脚" }
      ]
    },
    elba_reports: {
      kind: "lore", name: "厄尔巴岛动向与欧洲战局", en: "Elba Intelligence & European Campaigns",
      tier: "1815年地中海情报焦点", meta: "流放孤岛 · 地中海情报与战局",
      portrait: null, badge: "🌊", aliases: ["厄尔巴岛", "波拿巴", "拿破仑", "篡位者", "大元帅", "波尔托隆戈内", "瘙痒症", "马伦哥", "奥斯特里茨", "那不勒斯", "托斯卡纳"],
      bioByAct: [
        { minAct: 1, bio: "退位后被流放至地中海弹丸孤岛厄尔巴岛的拿破仑·波拿巴，在波旁王室口中被贬称为“篡位者”——路易十八深信其已无力翻盘，布拉卡斯却隐隐感到其党羽正在法国南方蠢蠢欲动。", rel: "牵动整座杜伊勒里宫神经的地中海孤岛" },
        { minAct: 2, bio: "警务部情报称波拿巴终日在厄尔巴岛东部波尔托隆戈内（Porto-Longone）看矿工挖矿、路易十八亦打趣其身患皮肤瘙痒症（prurigo）；在海滩打水漂连跳五六下便宛如重温1800年马伦哥（Marengo）与1805年奥斯特里茨（Austerlitz）大捷。", rel: "警务部笔下“百无聊赖将发疯”的厄尔巴岛图景" },
        { minAct: 5, bio: "维尔福在御前抛出截然相反的惊雷情报：篡位者正在武装三艘船只，此刻怕已离开厄尔巴岛，企图在那不勒斯、托斯卡纳海岸抑或法兰西本土海岸登陆。", rel: "令国王密室骤然凝重的三舰登陆密报" }
      ]
    },
    royal_comms: {
      kind: "lore", name: "驿道、臂板电报与地中海防线", en: "Post Roads, Telegraph & Mediterranean Watch",
      tier: "1815年通讯与军事格局", meta: "驿道快马 · 光学电报 · 地中海防线",
      portrait: null, badge: "📡", aliases: ["两百二十法里", "臂板电报", "圣雅克街", "皮翁比诺"],
      bioByAct: [
        { minAct: 3, bio: "从马赛到巴黎约两百二十法里（约880公里），维尔福靠三倍赏钱不到三天疾驰抵京；路易十八却笑称法国早已建有夏普光学臂板电报（telegraph），晴日三四个钟头即可接力传信巴黎。", rel: "1815年驿马飞驰与光学臂板电报的速度对照" },
        { minAct: 5, bio: "圣雅克街（Rue Saint-Jacques）位于巴黎拉丁区，路易十八动容坦言近来已收到风声，称波拿巴党人的秘密俱乐部正在此街频繁集会。", rel: "巴黎城内暗流涌动的波拿巴党集会地" },
        { minAct: 6, bio: "皮翁比诺（Piombino）是意大利托斯卡纳隔海正对厄尔巴岛的滨海要冲；路易十八自信断言，即便拿破仑在那不勒斯登陆，未走到皮翁比诺整个反法同盟就会全军出动。", rel: "路易十八高枕无忧所倚仗的地中海战略防线" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral: "沉静", amused: "诙谐", shrewd: "毒辣", serious: "凝重",
    anxious: "忧切", shocked: "惊骇", panic: "失色", charm: "温雅", stern: "决断"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "独立叙事声优 · 杜伊勒里宫密室", tier: "独立旁白",
      gender: "male", age: "沉稳中低音", ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，以古典宫廷讽刺与悬念笔调勾勒杜伊勒里密室交锋"
    },
    louis18: {
      name: "国王路易十八", role: "波旁复辟国王 · 哲人君主", tier: "专属声优",
      gender: "male", age: "威严博学低沉帝王音", ring: "ring-morrel", ringColor: "#3e64a8", entityId: "louis18",
      defaultPitch: 0.84, defaultRate: 0.90,
      sampleLine: "为了满足这份野心，维尔福会牺牲一切，哪怕是他的亲生父亲！",
      voiceNote: "第十章新登场君主声线，慢条斯理、诙谐博学而骤然冷冽毒辣"
    },
    blacas: {
      name: "德·布拉卡斯公爵", role: "约50岁 · 国王近臣公爵", tier: "专属声优",
      gender: "male", age: "焦虑忠谨贵族男声", ring: "ring-fernand", ringColor: "#8a4b68", entityId: "blacas",
      defaultPitch: 0.88, defaultRate: 0.94,
      sampleLine: "陛下，臣有充分理由相信，南方正在酝酿一场风暴！",
      voiceNote: "第十章新登场老派贵族公爵声线，拘谨礼貌中透出焦急与忠诚"
    },
    dandre: {
      name: "当德雷男爵", role: "法国警务大臣", tier: "专属声优",
      gender: "male", age: "自得刻板官僚男声", ring: "ring-danglars", ringColor: "#6b737d", entityId: "dandre",
      defaultPitch: 0.92, defaultRate: 0.96,
      sampleLine: "我们几乎可以断定，不出多久，这位篡位者就要彻底疯了！",
      voiceNote: "第十章新登场警务大臣声线，前恭谨自得、后在门廊无声崩溃"
    },
    villefort: {
      name: "热拉尔·德·维尔福", role: "27岁 · 马赛代理国王检察官", tier: "专属声优",
      gender: "male", age: "清冷儒雅野心男声", ring: "ring-narrator", ringColor: "#5c7ca8", entityId: "villefort",
      defaultPitch: 1.02, defaultRate: 0.96,
      sampleLine: "篡位者正在武装三艘船只，此刻怕已离开厄尔巴岛！",
      voiceNote: "沿用第六、七、九章固定声线，御前陈情克制得体却字字藏锋撒谎"
    }
  },

  STAGE_ANCHORS: {
    bg_tuileries_closet: {
      chars: {
        louis18: { x: 29, y: 60, w: 36, h: 36, label: "伏案批注贺拉斯的国王路易十八" },
        blacas:  { x: 56, y: 53, w: 26, h: 42, label: "忧心进谏南方风暴的布拉卡斯公爵" },
        dandre:  { x: 78, y: 60, w: 32, h: 56, label: "扶椅自得禀报的警务大臣当德雷" }
      },
      props: [
        { id: "horace_book", x: 40, y: 72, w: 28, h: 12, label: "哈特韦尔胡桃木桌与格里菲乌斯版贺拉斯诗集", keywords: ["贺拉斯", "格里菲乌斯", "批注", "蝇头小楷", "胡桃木", "哈特韦尔", "学问", "牧人", "雄鹿", "西庇阿"] },
        { id: "police_report", x: 16, y: 78, w: 20, h: 12, label: "国王左手边的二月二十日警务密报", keywords: ["警务", "报告", "二月二十日", "三月三日", "矿工", "波尔托隆戈内", "瘙痒", "打水漂", "老兵", "密报"] },
        { id: "arched_window", x: 26, y: 26, w: 34, h: 36, label: "三朝君主钟爱的杜伊勒里宫拱形高窗", keywords: ["拱形高窗", "杜伊勒里", "拿破仑", "路易·菲利普", "南方", "风暴", "晴朗", "电报", "两百二十法里", "萨尔维厄"] },
        { id: "mantel_clock", x: 94, y: 44, w: 12, h: 16, label: "壁炉座钟与“十分钟复命”之约", keywords: ["十分钟", "纹章", "雄鹰", "牧童", "沉思", "维尔福", "干员", "马车"] }
      ]
    },
    bg_royal_audience: {
      chars: {
        louis18:   { x: 30, y: 51, w: 34, h: 36, label: "神色骤凝洞穿人心的路易十八" },
        villefort: { x: 66, y: 63, w: 34, h: 58, label: "风尘旅装御前陈情的维尔福" },
        blacas:    { x: 87, y: 58, w: 22, h: 52, label: "侍立一旁焦切注视的布拉卡斯公爵" }
      },
      props: [
        { id: "horace_walnut", x: 36, y: 63, w: 26, h: 10, label: "半摊的贺拉斯诗集与胡桃木书案", keywords: ["贺拉斯", "刚正", "志向", "诺瓦蒂埃", "亲父", "野心", "圣雅克街"] },
        { id: "salvieux_letter", x: 19, y: 65, w: 16, h: 10, label: "萨尔维厄自马赛寄呈的御前荐信", keywords: ["萨尔维厄", "荐信", "三艘船", "密谋", "口信", "水手", "圣梅朗小姐"] },
        { id: "dusty_boots", x: 69, y: 83, w: 28, h: 18, label: "触犯礼仪官德·布雷泽的满身风尘旅装", keywords: ["风尘", "旅装", "礼仪官", "布雷泽", "圣旨", "快马", "狱中"] },
        { id: "arched_window", x: 42, y: 31, w: 24, h: 38, label: "杜伊勒里宫拱窗晨光", keywords: ["君王", "密室", "厄尔巴岛", "那不勒斯", "托斯卡纳", "法国"] }
      ]
    },
    cg_dandre_collapse: {
      chars: {
        louis18:   { x: 19, y: 53, w: 28, h: 24, label: "微笑安抚之际骤遇惊变的路易十八" },
        villefort: { x: 39, y: 73, w: 42, h: 52, label: "正欲告退却遭死死按住的维尔福" },
        blacas:    { x: 80, y: 73, w: 40, h: 54, label: "惊呼一把攥住维尔福手腕的布拉卡斯" },
        dandre:    { x: 68, y: 49, w: 28, h: 38, label: "门廊中面无人色浑身剧颤的当德雷" }
      },
      props: [
        { id: "fatal_dispatch", x: 55, y: 50, w: 12, h: 12, label: "当德雷颤抖手中紧攥的新急报", keywords: ["急报", "叛乱", "地中海", "皮翁比诺", "同盟", "十个月", "忠劳"] },
        { id: "restraining_hand", x: 61, y: 72, w: 16, h: 12, label: "布拉卡斯死死按住维尔福的紧握之手", keywords: ["按住", "告退", "抓紧", "手", "晕厥", "剧颤"] },
        { id: "closet_doors", x: 66, y: 34, w: 36, h: 42, label: "猛然敞开的杜伊勒里密室门廊", keywords: ["门廊", "当德雷", "回来", "面无人色", "托斯卡纳", "法国"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "拱窗密室 · 批注与风暴" },
    { id: 2, label: "第二幕", title: "当德雷入见 · 掷石打水漂" },
    { id: 3, label: "第三幕", title: "二月二十日旧报 · 维尔福之名" },
    { id: 4, label: "第四幕", title: "诺瓦蒂埃父子 · 风尘破例面圣" },
    { id: 5, label: "第五幕", title: "三舰危机 · 隐父水手大谎" },
    { id: 6, label: "第六幕", title: "泰然安抚 · 门廊惨白剧颤" }
  ],

  SCRIPT: [
    /* ==================== ACT 1: 杜伊勒里宫拱窗密室 · 批注贺拉斯与南方风暴 ==================== */
    {
      id: "c10_01", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 巴黎杜伊勒里宫拱形高窗密室", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "镜头从驰京驿道切入王宫书斋",
      text: "暂撇三倍赏钱赴京的维尔福，步入杜伊勒里宫拱形高窗密室——拿破仑、路易十八与路易·菲利普之斋。",
      covers: ["F10_01"], sourceIdx: 0
    },
    {
      id: "c10_02", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 哈特韦尔胡桃木书桌前", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "哲人君主执笔批注，灰发公爵侍立忧言",
      text: "路易十八坐于哈特韦尔胡桃木桌前，边批注格里菲乌斯版贺拉斯诗集，边漫不经心听五十岁灰发公爵禀报。",
      covers: ["F10_01", "F10_02"], sourceIdx: 0
    },
    {
      id: "c10_03", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 君臣对话开场", pov: "路易十八视角",
      speaker: "louis18", emotion: "neutral", tone: "落笔不辍，懒洋洋搭话",
      text: "您说，先生——",
      covers: ["F10_02"], sourceIdx: 0
    },
    {
      id: "c10_04", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 忧心如焚的近臣", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "anxious", tone: "须发灰白、衣着考究却难掩焦虑",
      text: "臣实在忧心如焚，陛下。",
      covers: ["F10_02"], sourceIdx: 0
    },
    {
      id: "c10_05", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 七头肥瘦母牛俏皮话", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "援引圣经典故，满眼打趣笑意",
      text: "当真？难道您梦见了七头肥母牛和七头瘦母牛？",
      covers: ["F10_03"], sourceIdx: 0
    },
    {
      id: "c10_06", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 南方酝酿风暴", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "anxious", tone: "恭顺捧哏之余，切入真正警讯",
      text: "非也，陛下，荒年有明君不足为惧；可臣有充分理由相信，南方正在酝酿一场风暴！",
      covers: ["F10_03"], sourceIdx: 0
    },
    {
      id: "c10_07", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 俏皮话反讽天气晴朗", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "素爱俏皮话，轻松拨开警报",
      text: "哎呀亲爱的公爵，我看您听信错报了——据我确切所知，那边儿反倒天气晴朗得很呢！",
      covers: ["F10_03"], sourceIdx: 0
    },
    {
      id: "c10_08", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 恳请暗察南方三省", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "anxious", tone: "苦口婆心点出南方三大行省",
      text: "陛下，哪怕只为宽慰忠臣之心，也请派亲信赴朗格多克、普罗旺斯与多菲内查清真实民情吧！",
      covers: ["F10_03"], sourceIdx: 0
    },
    {
      id: "c10_09", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 对聋子唱歌", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "手下仍继续给贺拉斯作批注",
      text: "“对聋子唱歌（Canimus surdis）。”",
      subtext: {
        label: "掀开面具 · 侍臣陪笑装懂的窘境",
        text: "布拉卡斯公爵连忙陪着笑脸，好显得自己听懂了这句拉丁文——实则心里急得发慌，因为国王连笔都没停，压根没把南方警报当回事。"
      },
      covers: ["F10_03"], sourceIdx: 0
    },
    {
      id: "c10_10", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 波拿巴图谋与夜不能寐", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "anxious", tone: "点破波拿巴之名，忧心进言",
      text: "陛下信赖民心或许不错，可臣怕波拿巴或其党羽孤注一掷——您高枕无忧，叫臣夜不能寐呀！",
      covers: ["F10_04"], sourceIdx: 0
    },
    {
      id: "c10_11", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 耽误做学问与牧人妙注", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "笑责打扰学问，举笔示意稍候",
      text: "您大惊小怪耽误我做学问啦！且等片刻，我对“当牧人拐走”刚想到妙注，写完再听您说！",
      covers: ["F10_04"], sourceIdx: 0
    },
    {
      id: "c10_12", act: 1, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 蝇头小楷与公爵一念私心", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "国王落完细楷抬眼倾听，公爵刹那起私念",
      text: "路易十八用极细蝇头小楷添完批注方抬眼倾听；布拉卡斯刹那间动过牺牲维尔福以自肥之念。",
      covers: ["F10_04", "F10_05"], sourceIdx: 0
    },
    {
      id: "c10_13", act: 1, type: "ECHO_CHOICE", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 隐名抢功抑或直报维尔福", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "anxious", tone: "吐出“奉臣之命监视南方”时略微迟疑",
      text: "绝非空穴来风！一位深得臣信赖、奉臣之命监视南方的干员乘驿车赶来报称：大祸正威胁陛下！",
      covers: ["F10_05"], sourceIdx: 0,
      choice: {
        eyebrow: "命运回响 · 宫廷侍臣的刹那私念",
        title: "布拉卡斯心头掠过把功劳揽到自己名下的念头——他会含糊隐下驿使姓名，还是当场直报马赛代理检察官之名？",
        desc: "在杜伊勒里宫，侍臣与外省官员之间同样暗藏争功算计。体味原著正史里的微妙迟疑，或推演当场和盘托出的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】略微迟疑隐下姓名，先称其为“奉臣之命监视南方的信赖干员”",
            sub: "公爵一念私心隐去维尔福真名，国王闻言仍埋首批注贺拉斯，只让他自去桌边找昨日报告",
            covers: ["F10_05"]
          },
          {
            isCanon: false,
            label: "【假如推演】按下私念，当场直报驿使真名并恳请陛下立刻召见",
            sub: "推演布拉卡斯若第一刻便坦诚和盘托出，御书房气氛会如何骤转",
            echoBeats: [
              { speaker: "blacas", emotion: "anxious", text: "不敢欺瞒陛下，此人并非臣的家臣，而是马赛代理检察官亲赴巴黎呈报军国急情！" },
              { speaker: "louis18", emotion: "serious", text: "哦？外省司法官竟抛下职守星夜驰京？且慢——先让我把昨日警务报告找出来对对账。" },
              { speaker: "narrator", emotion: "neutral", text: "——回响收束：正史里公爵到底存了一瞬自肥私心，略作迟疑隐去真名，却未能立刻打动埋首贺拉斯的国王。" }
            ]
          }
        ]
      }
    },

    /* ==================== ACT 2: 警务大臣当德雷入见 · 瘙痒症与海滩打水漂 ==================== */
    {
      id: "c10_14", act: 2, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 恶兆临门与左手边报告", pov: "路易十八视角",
      speaker: "louis18", emotion: "neutral", tone: "头也不抬继续批注，忽闻侍从官通传",
      text: "恶兆临门啊……您往我左边取昨日警务报告——怎么往右瞧？哦，当德雷先生本人正好到了！",
      covers: ["F10_06"], sourceIdx: 1,
      unlockChars: ["dandre"]
    },
    {
      id: "c10_15", act: 2, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 活火山与可怖的战火", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "强忍笑意揶揄厄尔巴岛，引维吉尔诗句",
      text: "进来吧男爵，讲讲波拿巴最新消息！厄尔巴岛可是活火山，只怕“战火，可怖的战火”要喷涌而出啦！",
      covers: ["F10_07"], sourceIdx: 1
    },
    {
      id: "c10_16", act: 2, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 双手扶椅背恭敬禀报", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "国王命其亲述报告，警务大臣恭谨扶椅",
      text: "当德雷双手恭敬扶住椅背，瞥见国王仍埋头批注，随即向公爵称忠仆莫不为厄尔巴岛情报拍手称快。",
      covers: ["F10_07", "F10_08"], sourceIdx: 1
    },
    {
      id: "c10_17", act: 2, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 波尔托隆戈内看矿工", pov: "当德雷视角",
      speaker: "dandre", emotion: "neutral", tone: "语气笃定从容，宛如宣布捷报",
      text: "波拿巴如今百无聊赖到了极点，整天耗在波尔托隆戈内，看他的矿工挖矿。",
      covers: ["F10_08"], sourceIdx: 1
    },
    {
      id: "c10_18", act: 2, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 皮肤病瘙痒症解闷儿", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "戏谑插话，把昔日帝王贬作病汉",
      text: "顺便抓抓痒解闷儿！公爵忘了？那位大英雄、半神半人，正害着折磨得死去活来的皮肤病瘙痒症呢！",
      covers: ["F10_08"], sourceIdx: 1
    },
    {
      id: "c10_19", act: 2, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 断言篡位者即将发疯", pov: "当德雷视角",
      speaker: "dandre", emotion: "neutral", tone: "一本正经抛出惊人医学论断",
      text: "而且亲爱的公爵，我们几乎可以断定，不出多久，这位篡位者就要彻底疯了——疯得胡言乱语！",
      covers: ["F10_09"], sourceIdx: 1
    },
    {
      id: "c10_20", act: 2, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 海滩打水漂如赢马伦哥大捷", pov: "当德雷视角",
      speaker: "dandre", emotion: "neutral", tone: "历数“千真万确的失心疯症状”",
      text: "他时而痛哭狂笑，时而在海滩扔石子数小时；燧石连跳五六下打水漂，便得意如再赢马伦哥或奥斯特里茨！",
      covers: ["F10_09"], sourceIdx: 1
    },
    {
      id: "c10_21", act: 2, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 普鲁塔克与西庇阿传", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "朗声大笑，随口引经据典反打趣",
      text: "抑或是大智若愚呢，男爵！古代伟大统帅就爱往海里扔小石子——请查普鲁塔克《非洲征服者西庇阿传》！",
      covers: ["F10_09"], sourceIdx: 1,
      unlockRel: "rel_dandre_mock"
    },
    {
      id: "c10_22", act: 2, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 维尔福留一手与公爵沉思", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "自信君王与诚恳大臣夹击下，公爵暗自权衡",
      text: "布拉卡斯陷入沉思：维尔福生怕旁人抢功未吐全盘秘密，可透露的那几句却已足够令公爵惊惶难安。",
      covers: ["F10_10"], sourceIdx: 1
    },
    {
      id: "c10_23", act: 2, type: "INSPECT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 杜伊勒里宫国王密室四处细节勘查", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "晴朗书斋内暗流涌动，一桌一窗皆见复辟众生相",
      text: "密室笑声回荡，布拉卡斯却眉头紧锁。请点击画面中四处细节，细察波旁宫廷的闲适表象与隐忧。",
      sourceIdx: 1,
      hotspots: [
        {
          id: "hs_c10_horace", x: 40, y: 72,
          tag: "贺拉斯诗集", title: "格里菲乌斯版 · 蝇头小楷批注",
          body: "路易十八伏案在从英国哈特韦尔带回的胡桃木桌上，以极细蝇头小楷批注格里菲乌斯出版的贺拉斯诗集，甚至为写完一条批注叫停了南方警报。",
          quote: "“室内陷入短暂静默，路易十八用尽可能细小的蝇头小楷，在贺拉斯诗集页边又添上一条批注……”",
          unlockClue: "批注格里菲乌斯贺拉斯",
          covers: ["F10_02", "F10_04"]
        },
        {
          id: "hs_c10_report", x: 16, y: 78,
          tag: "昨日密报", title: "警务大臣报告 · 置国王左手边",
          body: "摆在路易十八左手边的昨日警务报告，把波拿巴描绘成在波尔托隆戈内看矿抓痒、海滩打水漂将发疯的失意流放者。",
          quote: "“我说的是我的左边——对，就在那儿。您会找到警务大臣昨天呈上的报告。”",
          unlockClue: "昨日警务密报",
          covers: ["F10_06", "F10_08"]
        },
        {
          id: "hs_c10_window", x: 26, y: 26,
          tag: "拱形高窗", title: "杜伊勒里密室 · 三朝君主之斋",
          body: "这间带着拱形高窗的小密室曾是拿破仑与路易十八最钟爱的书斋，如今又为路易·菲利普偏爱——窗外阳光明媚，恰映衬君主对南方风暴的掉以轻心。",
          quote: "“穿过杜伊勒里宫（Tuileries）的两三间厅堂，步入那间带着拱形高窗的小密室——它曾是拿破仑与路易十八最钟爱的书斋，如今又为路易·菲利普所偏爱。”",
          unlockClue: "拱窗密室与哈特韦尔胡桃木桌",
          covers: ["F10_01"]
        },
        {
          id: "hs_c10_clock", x: 90, y: 44,
          tag: "宫廷座钟", title: "高枕无忧 · 与夜不能寐的温差",
          body: "国王笑着调侃“南方天气晴朗得很”与“耽误我做学问”，布拉卡斯却因维尔福透露的只言片语坐立难安，深知分秒都在逼近危机。",
          quote: "“而陛下这般高枕无忧，却叫臣夜不能寐呀。”",
          unlockClue: "南方风暴预警",
          covers: ["F10_03", "F10_10"]
        }
      ]
    },

    /* ==================== ACT 3: 二月二十日旧报 · 雄鹰纹章与萨尔维厄荐信 ==================== */
    {
      id: "c10_24", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 篡位者改邪归正", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "得意递话给当德雷，继续拿公爵打趣",
      text: "得了当德雷，布拉卡斯还没被说服呢——那咱们就接着讲讲“篡位者改邪归正”的事吧！",
      covers: ["F10_11"], sourceIdx: 2
    },
    {
      id: "c10_25", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 维吉尔牧童对歌", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "君臣一唱一和，令公爵啼笑皆非",
      text: "布拉卡斯望着宛如维吉尔笔下牧童对歌般一唱一和的国王与当德雷，低声咕哝着“篡位者改邪归正”。",
      covers: ["F10_11"], sourceIdx: 2
    },
    {
      id: "c10_26", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 嘱咐老兵效忠好国王", pov: "当德雷视角",
      speaker: "dandre", emotion: "neutral", tone: "摆出世上最一本正经的神情担保原话",
      text: "拿破仑近来检阅，准许两三个想回法国的老兵退伍，还嘱咐他们回去“效忠仁慈的好国王”！臣担保原话！",
      covers: ["F10_11"], sourceIdx: 2
    },
    {
      id: "c10_27", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 反讽进言恳请亲询", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "anxious", tone: "话藏机锋，执拗恳求陛下亲自问话",
      text: "警务大臣绝不可能受骗，那出错的多半是臣；不过仍恳请陛下赐份殊荣，亲自垂询臣方才所提来人！",
      covers: ["F10_12"], sourceIdx: 2
    },
    {
      id: "c10_28", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 戳破二月二十日陈旧报告", pov: "路易十八视角",
      speaker: "louis18", emotion: "shrewd", tone: "允诺接见，忽低眼瞥见报告落款日期",
      text: "看您面上乐意接见，只别指望我轻信。男爵，可有比二月二十日更新的报告？今天可是三月三日了！",
      covers: ["F10_12"], sourceIdx: 2
    },
    {
      id: "c10_29", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 每时每刻候着新急报", pov: "当德雷视角",
      speaker: "dandre", emotion: "neutral", tone: "尚不觉异样，笃定新报已在路上",
      text: "没有了，陛下，不过臣每时每刻候着新急报；说不定臣刚离开衙门，新报告就已经送到了。",
      covers: ["F10_13"], sourceIdx: 2
    },
    {
      id: "c10_30", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 诙谐笑讥“自己编一份”", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "诙谐大笑，顺口讽刺警务部陈规",
      text: "那您回衙门瞧瞧去！要是没有——那就自己编一份呗，这不正是贵衙门的惯例吗？",
      covers: ["F10_13"], sourceIdx: 2
    },
    {
      id: "c10_31", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 满桌邀功密报与十分钟之约", pov: "当德雷视角",
      speaker: "dandre", emotion: "neutral", tone: "自信满满告退，约好十分钟内复命",
      text: "哪儿用得着编造啊，办公桌每天堆满邀功者撞大运的密报！臣去去就回，十分钟内便复命！",
      subtext: {
        label: "掀开面具 · 官僚体系最致命的盲区",
        text: "当德雷笑着自夸办公桌堆满邀功者撞大运的密报，却丝毫未曾警觉：在三月三日仍靠一份十一天前的旧报去判断厄尔巴岛动静，本身便潜藏着致命盲区。"
      },
      covers: ["F10_13"], sourceIdx: 2
    },
    {
      id: "c10_32", act: 3, type: "DOCUMENT_INSPECT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 警务部厄尔巴岛常例密报亲检", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "胡桃木书案左手边，躺着那份令君主笑谈的警务密报",
      text: "当德雷回署查新报，国王书案左手边仍摊着昨日旧报。请点查三处破绽，看穿警务部的致命盲信。",
      covers: ["F10_08", "F10_09", "F10_11", "F10_12"], sourceIdx: 2,
      document: {
        eyebrow: "✉️ 证物亲检 · 杜伊勒里宫胡桃木书案左手边警务密报",
        title: "警务部呈御览 · 厄尔巴岛近期动向常例报告",
        subtitle: "点击羊皮公文上带暗红虚线标记的 3 处关键表述，拆解波旁朝堂如何错失警讯",
        envelope: "法国警务部大臣当德雷男爵亲呈 · 杜伊勒里宫国王密室御览",
        dateLine: "原报落款：1815年2月20日 · 警务部转呈：1815年3月2日",
        salutation: "陛下圣鉴：臣谨将厄尔巴岛监视网最近呈报详情誊录呈览：",
        handwritingStyle: "formal-serif",
        waxSeal: "警",
        paragraphs: [
          [
            "本件呈报落款日期：",
            { markId: "m_c10_date", text: "1815年2月20日，发自厄尔巴岛常驻监视点，兹经巴黎警务部誊清转呈御前。" }
          ],
          [
            "据报该岛近况令陛下忠仆无不欣慰：",
            { markId: "m_c10_pebbles", text: "波拿巴百无聊赖，终日耗于波尔托隆戈内看矿工挖矿；时而痛哭狂笑，时而在海滩掷石数小时，见燧石连跳五六下打水漂便得意宛如再赢马伦哥或奥斯特里茨，实系将近发疯之确证。" }
          ],
          [
            "尤值一提者乃篡位者之改邪归正：",
            { markId: "m_c10_veterans", text: "近来检阅部队时，有两三名老兵愿返法兰西，其当场准许退伍并谆谆嘱咐回去“效忠仁慈的好国王”，凡此种种足证海疆承平。" }
          ]
        ],
        enExcerpt: "“Baron, have you any report more recent than this, dated the 20th February, and this is the 3rd of March?”",
        marks: [
          {
            id: "m_c10_date",
            label: "盲区 ① · 落款二月二十日，实则已是三月三日",
            tag: "情报滞后",
            body: "布拉卡斯正忧心南方三省风暴将至、驿使日夜兼程而来，警务大臣引以为傲的“最新情报”落款却仍停在十一天前的二月二十日，足见警务部消息已滞后整整十一天。",
            quote: "“男爵，您手里可还有比这份二月二十日更新的报告？今天可已经是三月三日了。”",
            unlockClue: "二月二十日陈旧警报",
            covers: ["F10_12"]
          },
          {
            id: "m_c10_pebbles",
            label: "盲区 ② · 把看矿与海滩掷石当成“发疯”铁证",
            tag: "轻敌误判",
            body: "当德雷把波尔托隆戈内看矿与海滩打水漂连跳五六下当成波拿巴“即将胡言乱语发疯”的铁证；路易十八更顺势拿皮肤瘙痒症和普鲁塔克《西庇阿传》戏谑调侃。",
            quote: "“每逢那块燧石在水面上连跳五六下打出水漂，他便得意洋洋，仿佛又打赢了一场马伦哥（Marengo）或奥斯特里茨（Austerlitz）大捷。”",
            unlockClue: "海滩掷石失心疯论",
            covers: ["F10_08", "F10_09"]
          },
          {
            id: "m_c10_veterans",
            label: "盲区 ③ · 轻信放老兵回乡“效忠好国王”的烟雾弹",
            tag: "纸上承平",
            body: "两三名老兵带着“效忠仁慈的好国王”的话回返法国，警务部竟真信作“篡位者改邪归正”，与国王演出一出维吉尔牧童对歌式的宫廷讽刺剧。",
            quote: "“有两三个老兵表示想回法国去，他当场就准了他们退伍，还谆谆嘱咐他们回去‘效忠仁慈的好国王’。”",
            unlockClue: "篡位者改邪归正说",
            covers: ["F10_11"]
          }
        ],
        doneButtonLabel: "合上旧报 · 引见马赛驿使 ▶"
      }
    },
    {
      id: "c10_33", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 雄鹰纹章与执拗不放", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "唤住急欲出门的公爵，打趣赐改家族纹章",
      text: "等等布拉卡斯！我得改您纹章：赐一只利爪死攥猎物的展翅雄鹰，配上铭文——执拗不放（Tenax）！",
      covers: ["F10_13"], sourceIdx: 2,
      unlockRel: "rel_stale_report"
    },
    {
      id: "c10_34", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 贺拉斯雄鹿躲狼诗", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "公爵急得直啃指甲，国王仍考较诗句",
      text: "您不正是猎狼行家？请教这句写雄鹿躲恶狼的“喘着细弱气息奔逃”，您觉得用得怎么样？",
      covers: ["F10_14"], sourceIdx: 2
    },
    {
      id: "c10_35", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 不到三天疾驰两百二十法里", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "anxious", tone: "顺势借雄鹿之喻，焦急拉回驿使正题",
      text: "妙不可言，陛下！可臣的信使恰如您提起的雄鹿，勉强不到三天就换马疾驰了两百二十法里！",
      covers: ["F10_14"], sourceIdx: 2
    },
    {
      id: "c10_36", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 三四个钟头的臂板电报", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "笑讥驿马奔波多余，夸耀光学电报",
      text: "这可真是白费周折呀公爵——咱们明明有臂板电报，三四个钟头就能传信，半点儿不喘气！",
      covers: ["F10_14"], sourceIdx: 2,
      unlockNote: "note_telegraph_elba"
    },
    {
      id: "c10_37", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 马赛萨尔维厄伯爵荐信", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "anxious", tone: "抬出王弟阿图瓦伯爵侍从官之名作保",
      text: "陛下酬谢未免刻薄！单看在从马赛写信举荐他的王弟侍从官萨尔维厄先生面上，也请和颜接见吧！",
      callback: {
        fromLabel: "呼应 · 第九章第2幕",
        title: "圣梅朗府书房里特意绕开掌玺大臣求来的直通荐信",
        quote: "“现在我还需要另一封写给国王陛下的信！请萨尔维厄先生代笔，免去层层觐见繁文缛节直达御前！”",
        note: "维尔福在马赛圣梅朗府算准了萨尔维厄伯爵在宫廷的分量——此刻布拉卡斯正凭这封来自马赛的荐信，力劝路易十八接见这位驿使。"
      },
      covers: ["F10_14"], sourceIdx: 2,
      unlockChars: ["salvieux"]
    },
    {
      id: "c10_38", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 终于道出德·维尔福之名", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "anxious", tone: "国王追问信中是否提阴谋，公爵报出真名",
      text: "萨尔维厄在信里并未提起这桩阴谋；但他极力推举德·维尔福先生，恳请臣引见其面圣！",
      covers: ["F10_14"], sourceIdx: 2
    },
    {
      id: "c10_39", act: 3, type: "BEAT", stage: "bg_tuileries_closet", cam: "cam-wide",
      location: "1815.3.3 · 闻“维尔福”猛然失声", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "漫不经心瞬间冻结，猛然脱口失声",
      text: "德·维尔福先生？！那位从马赛亲自赶来的信使，名叫德·维尔福先生？！",
      covers: ["F10_14", "F10_15"], sourceIdx: 2
    },

    /* ==================== ACT 4: 诺瓦蒂埃父子 · 帝王毒辣洞察与风尘破例入见 ==================== */
    {
      id: "c10_40", act: 4, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 帝王色变点破诺瓦蒂埃", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "神色流露明显不安，责怪公爵不早报姓名",
      text: "您怎么不早报他的名字？此人敏锐独到、极具野心——见鬼（pardieu）！他父亲是诺瓦蒂埃！",
      callback: {
        fromLabel: "呼应 · 第六章第5幕",
        title: "萨尔维厄曾在皮热席间转述国王对“维尔福”的盛赞",
        quote: "“陛下绝口不提诺瓦蒂埃，特意重音赞许“维尔福”极有见识必成大器，极欣慰你们喜结连理！”",
        note: "第六章宴席上众人还把路易十八的盛赞当成纯粹恩宠；此刻密室真颜毕露——国王记得清清楚楚，更第一时间就想起了他父亲诺瓦蒂埃！"
      },
      covers: ["F10_15"], sourceIdx: 3,
      unlockChars: ["noirtier"]
    },
    {
      id: "c10_41", act: 4, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 惊闻吉伦特派兼帝国参议员", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "shocked", tone: "脸色骤变，难以置信失声惊问",
      text: "吉伦特派的诺瓦蒂埃？前帝国参议员诺瓦蒂埃？！陛下竟然重用这种人的儿子？！",
      callback: {
        fromLabel: "呼应 · 第六章第2幕",
        title: "圣梅朗侯爵夫人席间揭开的诺瓦蒂埃旧账",
        quote: "“我家誓死追随流亡亲王，令尊却急投新朝——吉伦特派诺瓦蒂埃公民，摇身成了帝国参议员诺瓦蒂埃伯爵！”",
        note: "无论是马赛老牌保王贵妇，还是巴黎杜伊勒里宫近臣公爵，一听“诺瓦蒂埃”之名无不谈虎色变。"
      },
      covers: ["F10_15", "F10_16"], sourceIdx: 3
    },
    {
      id: "c10_42", act: 4, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 为野心可牺牲亲父", pov: "路易十八视角",
      speaker: "louis18", emotion: "shrewd", tone: "冷峻哂笑，一针见血剖开年轻检察官灵魂",
      text: "布拉卡斯，您见识太浅薄了！我说过维尔福极富野心——为满足这份野心，他会牺牲一切，哪怕亲父！",
      subtext: {
        label: "掀开面具 · 帝王驭人最冷酷的透视眼",
        text: "布拉卡斯只看到出身阵营，路易十八却一眼看穿了维尔福骨子里的冷血野心：正因为此人连亲生父亲都能献祭给前程，他连夜跑两百二十法里送来的警报才绝非小事。"
      },
      covers: ["F10_16"], sourceIdx: 3,
      unlockRel: "rel_father_sacrifice"
    },
    {
      id: "c10_43", act: 4, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 即刻传见楼下候旨者", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "再无丝毫戏谑，果断下旨召见",
      text: "立刻引见，公爵！他此刻人在哪儿？马上去请他进来！",
      covers: ["F10_16"], sourceIdx: 3
    },
    {
      id: "c10_44", act: 4, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 独留密室低吟贺拉斯", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "公爵报称人候楼下马车，健步退去；国王独吟贺拉斯",
      text: "公爵答称人候楼下马车，脚步轻快如青年般退去；独留密室的路易十八低吟“刚正而执着于志向之人”。",
      covers: ["F10_16"], sourceIdx: 3
    },
    {
      id: "c10_45", act: 4, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 礼仪官德·布雷泽惊骇阻拦", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "风尘旅装冲撞宫廷体统，圣旨压服礼仪官",
      text: "前厅里维尔福满身风尘旅装、全无礼服规制，令礼仪官德·布雷泽大惊抗议，终被公爵凭圣旨扫清障碍。",
      covers: ["F10_17"], sourceIdx: 3,
      unlockChars: ["breze"]
    },
    {
      id: "c10_46", act: 4, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 推门迎面撞见君王", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "年轻司法官本能驻足，国王温和唤其上前",
      text: "门一推开，维尔福迎面撞见端坐君王，本能一顿；闻国王连唤进来，他躬身行礼上前数步静候发问。",
      covers: ["F10_17"], sourceIdx: 3,
      unlockRel: "rel_villefort_summon"
    },

    /* ==================== ACT 5: 维尔福巧舌献计 · 三艘战舰与虚构口信 ==================== */
    {
      id: "c10_47", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 君主渐受感染催问详情", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "察觉公爵惊惶与来人激切，肃容垂询",
      text: "德·维尔福先生，这消息当真如此凶险吗？请从头细细讲来——我凡事都讲究条理分明。",
      covers: ["F10_18"], sourceIdx: 4
    },
    {
      id: "c10_48", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 克制而巧妙的开场白", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "飞快瞥见君王神色温和，旋即侃侃而谈",
      text: "陛下，事态火烧眉毛，臣盼日夜兼程尚可挽回！若因焦急措辞晦涩，还望陛下宽宥！",
      covers: ["F10_18"], sourceIdx: 4
    },
    {
      id: "c10_49", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 直指王座的真正大密谋", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "语调骤沉，直击王位安危要害",
      text: "臣破获的绝非下层百姓或军营寻常小阴谋，而是一桩千真万确的大密谋——直指陛下王座的风暴！",
      covers: ["F10_18"], sourceIdx: 4
    },
    {
      id: "c10_50", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 武装三艘船只与三处登陆点", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "吐字如锤，抛出密信核心军情",
      text: "篡位者正武装三艘船只，此刻怕已离开厄尔巴岛，必企图在那不勒斯、托斯卡纳或法国本土海岸登陆！",
      covers: ["F10_18"], sourceIdx: 4
    },
    {
      id: "c10_51", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 圣雅克街秘密集会与追问来源", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "颇为动容，骤然追问情报究竟从何而来",
      text: "朕知他与意法暗通声气，近来也闻波拿巴党俱乐部在圣雅克街秘密集会。这些内情您从何得知？",
      covers: ["F10_18"], sourceIdx: 4
    },
    {
      id: "c10_52", act: 5, type: "ECHO_CHOICE", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 御前最凶险的一问", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "心跳微骤，须在电光石火间圆好弥天大谎",
      text: "（暗忖）陛下追问详尽内情从何而来！我该彻底隐去密信与亲父，还是冒险和盘托出真相？",
      covers: ["F10_19"], sourceIdx: 4,
      choice: {
        eyebrow: "命运回响 · 隐父撒谎抑或实话实说",
        title: "路易十八盯着他追问情报来源——维尔福会编造“水手口信、无名党羽”的谎言，还是供出原信收信人诺瓦蒂埃？",
        desc: "那封寄往巴黎雄鸡街十三号诺瓦蒂埃先生的真信已在马赛壁炉化灰。走入原著里天衣无缝的构陷，或推演实话实说的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】将密信谎称作“口信”，把爱德蒙塑造成“暴躁波拿巴水手”",
            sub: "彻底抹去诺瓦蒂埃之名，谎称“未能审出巴黎波拿巴党人姓名”且人犯已在狱中",
            covers: ["F10_19"]
          },
          {
            isCanon: false,
            label: "【假如推演】冒险实言大元帅密信原寄巴黎雄鸡街亲父诺瓦蒂埃，已被自己当庭烧毁",
            sub: "推演若在波旁君主面前坦白毁证与父子牵连，维尔福的仕途会否瞬间倾覆",
            echoBeats: [
              { speaker: "villefort", emotion: "panic", text: "陛下恕罪，臣审出大元帅亲笔密信原寄给臣父诺瓦蒂埃，臣一时心慌将其烧毁了！" },
              { speaker: "louis18", emotion: "shrewd", text: "擅自焚毁国事罪证以庇护亲父？德·维尔福先生，您这到底是效忠王室，还是私通逆党？" },
              { speaker: "narrator", emotion: "neutral", text: "——回响收束：正因深知私焚御证乃是死罪，正史里维尔福面不改色，撒下了滴水不漏的连环大谎。" }
            ]
          }
        ]
      }
    },
    {
      id: "c10_53", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 捏造“暗中监视的暴躁水手”", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "神色坦然沉稳，将无辜爱德蒙抹黑到底",
      text: "全系臣亲审一名马赛人所得——臣暗中监视许久，启程当日拘捕了这名素疑系波拿巴党的暴躁水手！",
      covers: ["F10_19"], sourceIdx: 4,
      unlockChars: ["edmond"]
    },
    {
      id: "c10_54", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 纸质密信化作“无名党羽口信”", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "句句精准避开亲父，将证据死无对证",
      text: "他潜赴厄尔巴岛见大元帅，受托带一则口信给巴黎某波拿巴党人——臣未能从他口中审出那人姓名！",
      subtext: {
        label: "掀开面具 · 滴水不漏的三重弥天大谎",
        text: "无辜守诺的爱德蒙被污成“暴躁波拿巴水手”，壁炉烧掉的纸质密信变成无从查证的“口信”，而收信人“巴黎雄鸡街十三号诺瓦蒂埃”干脆化作“未能审出姓名”！"
      },
      callback: {
        fromLabel: "呼应 · 第七章第5幕",
        title: "书房里令维尔福如遭雷劈的那行真实收信地址",
        quote: "“巴黎雄鸡街十三号，诺瓦蒂埃先生……”",
        note: "爱德蒙在第七章坦诚递出的分明是一封白纸黑字的纸质密信，收信人赫然便是维尔福亲父——此刻在国王御前，它已被偷天换日成“审不出姓名的口信”。"
      },
      covers: ["F10_19"], sourceIdx: 4
    },
    {
      id: "c10_55", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 为“归来”作准备与人犯在狱", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "抛出“归来”重锤，顺势答称人犯已关狱中",
      text: "但此行使命正是鼓动人心，为迫在眉睫的“归来”作准备！至于那人，臣已将其关在狱中！",
      covers: ["F10_19"], sourceIdx: 4,
      unlockRel: "rel_villefort_testify"
    },
    {
      id: "c10_56", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 订婚吉日撇下未婚妻效忠", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "深情款款自陈舍家为君之忠",
      text: "事发恰逢臣订婚大喜之日，臣毅然撇下未婚妻与亲友推迟婚事，星夜奔赴御前只为向陛下呈上忠心！",
      covers: ["F10_19"], sourceIdx: 4
    },
    {
      id: "c10_57", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 印证圣梅朗小姐婚约", pov: "路易十八视角",
      speaker: "louis18", emotion: "neutral", tone: "微微颔首，印证这桩显赫保王联姻",
      text: "不错，您不是正与圣梅朗小姐订有婚约吗？",
      covers: ["F10_19"], sourceIdx: 4,
      unlockChars: ["renee"]
    },
    {
      id: "c10_58", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 最忠贞老臣爱女", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "借岳家清望为自己镀金",
      text: "正是陛下最忠贞老臣之一的爱女。",
      covers: ["F10_19"], sourceIdx: 4
    },
    {
      id: "c10_59", act: 5, type: "BEAT", stage: "bg_royal_audience", cam: "cam-wide",
      location: "1815.3.3 · 拉回正题谈阴谋", pov: "路易十八视角",
      speaker: "louis18", emotion: "neutral", tone: "敷衍颔首，示意继续谈阴谋",
      text: "嗯，嗯；不过咱们还是接着谈这桩阴谋吧，德·维尔福先生。",
      covers: ["F10_19"], sourceIdx: 4
    },

    /* ==================== ACT 6: 国王泰然抚慰 · 当德雷惨白剧颤破门而入 ==================== */
    {
      id: "c10_60", act: 6, type: "BEAT", stage: "cg_dandre_collapse", cam: "cam-wide",
      location: "1815.3.3 · 不止是阴谋而是叛乱密谋", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "最后一次加重分量，竭力警醒君王",
      text: "陛下，臣唯恐这不止是一桩阴谋，而是一场彻头彻尾的叛乱密谋！",
      covers: ["F10_20"], sourceIdx: 5
    },
    {
      id: "c10_61", act: 6, type: "BEAT", stage: "cg_dandre_collapse", cam: "cam-wide",
      location: "1815.3.3 · 紧盯过去、现在与未来", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "重展泰然微笑，自诩洞察大局",
      text: "当下谋划叛乱心里想想容易，做成可难咯——朕刚重登先祖大位，正睁大双眼紧盯过去、现在与未来！",
      covers: ["F10_20"], sourceIdx: 5
    },
    {
      id: "c10_62", act: 6, type: "BEAT", stage: "cg_dandre_collapse", cam: "cam-wide",
      location: "1815.3.3 · 十个月戒备与皮翁比诺同盟", pov: "路易十八视角",
      speaker: "louis18", emotion: "neutral", tone: "侃侃而谈地中海三路绝境",
      text: "过去十个月诸臣早已加倍戒备监视地中海！他若登那不勒斯，未抵皮翁比诺全同盟就会出动！",
      covers: ["F10_20"], sourceIdx: 5,
      unlockNote: "note_latin_quotes_piombino"
    },
    {
      id: "c10_63", act: 6, type: "BEAT", stage: "cg_dandre_collapse", cam: "cam-wide",
      location: "1815.3.3 · 托斯卡纳敌意与法国一小撮人马", pov: "路易十八视角",
      speaker: "louis18", emotion: "neutral", tone: "笃信拿破仑人人痛恨，必败无疑",
      text: "若登托斯卡纳也是敌意之地；若敢登法国，充其量区区一小撮人马，凭其臭名下场不言自明！",
      covers: ["F10_20"], sourceIdx: 5
    },
    {
      id: "c10_64", act: 6, type: "BEAT", stage: "cg_dandre_collapse", cam: "cam-wide",
      location: "1815.3.3 · 泰然安抚与王室铭恩", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "温言抚慰，赐下令维尔福欣喜的圣眷承诺",
      text: "放宽心吧，先生——同时也请深信，王室定会铭记您的赤诚忠劳！",
      covers: ["F10_20"], sourceIdx: 5,
      unlockRel: "rel_royal_reassure"
    },
    {
      id: "c10_65", act: 6, type: "BEAT", stage: "cg_dandre_collapse", cam: "cam-wide",
      location: "1815.3.3 · 门廊骤现惨白身影", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "shocked", tone: "话音未落，望向门廊脱口失声惊呼",
      text: "啊，当德雷先生回来了！",
      covers: ["F10_20"], sourceIdx: 5
    },
    {
      id: "c10_66", act: 6, type: "DEDUCE", stage: "cg_dandre_collapse", cam: "cam-wide",
      location: "第十章终幕 · 门廊剧颤与死死按腕", pov: "读者洞察",
      speaker: "narrator", emotion: "neutral", tone: "十分钟后的死寂惊雷，悬停整座杜伊勒里宫",
      text: "警务大臣现身门廊，面无人色、浑身剧颤几欲晕厥！维尔福正欲告退，布拉卡斯一把抓紧他的手死死按住！",
      covers: ["F10_20"], sourceIdx: 5,
      deduce: {
        mode: "contradict",
        unlockRel: "rel_dandre_collapse",
        eyebrow: "章末洞察推理 · 拆穿御前谎奏",
        title: "原著对质：指出杜伊勒里宫御前禀奏中的弥天大谎",
        desc: "下面摘录了第十章杜伊勒里宫密室的四句原著台词。请点选其中最与事实背道而驰、令爱德蒙万劫不复的一句：",
        clues: ["批注格里菲乌斯贺拉斯", "二月二十日陈旧警报", "海滩掷石失心疯论"],
        transcriptHeader: "1815.3.3 杜伊勒里宫密室 · 御前奏对实录（点击最虚伪捏造的一句）",
        clauses: [
          {
            speakerLabel: "布拉卡斯公爵 · 引见举荐",
            text: "“单看在从马赛写信举荐他的王弟侍从官萨尔维厄先生面上，也请和颜接见吧！他极力推举德·维尔福先生！”",
            isContradiction: false,
            feedback: "布拉卡斯确实凭马赛老友萨尔维厄的亲笔举荐信替维尔福叩开了御门，此言属实。"
          },
          {
            speakerLabel: "路易十八 · 洞悉野心",
            text: "“此人敏锐独到、极具野心——见鬼！他父亲是诺瓦蒂埃！为满足这份野心，他会牺牲一切，哪怕亲父！”",
            isContradiction: false,
            feedback: "路易十八虽轻忽拿破仑动向，但看透维尔福冷血野心的这句断语却准得可怕。"
          },
          {
            speakerLabel: "德·维尔福 · 御前奏陈",
            text: "“臣暗中监视许久，拘捕了这名素疑系波拿巴党的暴躁水手！他受托带一则口信给巴黎某人——臣未能审出那人姓名！”",
            isContradiction: true,
            feedback: "一针见血！爱德蒙绝非“暗中监视许久的暴躁水手”，那更不是什么“未审出姓名的口信”——收信人明明白白写着维尔福亲父“诺瓦蒂埃”！维尔福连撒三重弥天大谎，既顺势隐去亲父博取圣眷，又把清白水手彻底钉死在叛国大罪上！"
          },
          {
            speakerLabel: "路易十八 · 轻敌宽慰",
            text: "“过去十个月诸臣早已加倍戒备监视地中海！放宽心吧，先生——王室定会铭记您的赤诚忠劳！”",
            isContradiction: false,
            feedback: "路易十八固然盲目乐观，但这基于他所信的十一天前旧报，并非刻意伪造案情。"
          }
        ],
        successFeedback: "完全正确！路易十八看穿了臣子的冷血野心，维尔福则用三重谎言把爱德蒙彻底推入深渊——而此刻门廊里惨白剧颤的当德雷，正将把一切推向惊涛骇浪！",
        options: [
          {
            correct: false,
            label: "A. 路易十八早就忘了诺瓦蒂埃是谁，全靠礼仪官德·布雷泽极力推荐才接见维尔福",
            feedback: "不对！路易十八一听到“德·维尔福”就立刻点破其父是诺瓦蒂埃，而礼仪官德·布雷泽恰恰因为维尔福一身风尘旅装极力阻拦抗议。"
          },
          {
            correct: true,
            label: "B. 路易十八一眼看透维尔福极富野心、为前程不惜牺牲亲父，深信这种人连夜驰京必握实情；而维尔福也顺势隐去诺瓦蒂埃、借“水手口信”献忠博取圣眷",
            feedback: "完全正确！路易十八与维尔福堪称一场高手过招：君主看穿了臣子的冷血野心，臣子则用三重谎言把爱德蒙彻底推入深渊——而此刻门廊里惨白剧颤的当德雷，正将把一切推向惊涛骇浪！"
          },
          {
            correct: false,
            label: "C. 警务大臣当德雷提前把厄尔巴岛三艘战舰的新急报交给了国王，国王才召见维尔福核对",
            feedback: "不对！当德雷进宫时手里拿着的竟是十一天前的二月二十日旧报，还信誓旦旦称波拿巴即将发疯——直到他回衙门十分钟后折返门廊，才面无人色浑身剧颤。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_tuileries_horace",
      title: "杜伊勒里宫拱窗密室、哈特韦尔胡桃木桌与格里菲乌斯版贺拉斯",
      body: "杜伊勒里宫（Tuileries）位于巴黎塞纳河畔卢浮宫西侧，其拱形高窗密室先后为拿破仑、路易十八与七月王朝国王路易·菲利普所钟爱。路易十八1809—1814年流亡英国白金汉郡哈特韦尔庄园（Hartwell）期间使用过的胡桃木书桌被他珍藏带回巴黎；他酷爱古典拉丁文学，常在16世纪里昂出版商格里菲乌斯（Gryphius）印行、虽有错讹却极受藏家追捧的古罗马诗人贺拉斯（Horace）诗集页边以蝇头小楷作批注。"
    },
    {
      id: "note_telegraph_elba",
      title: "两百二十法里驿道、夏普臂板电报与波尔托隆戈内",
      body: "马赛至巴黎的驿道全长约两百二十法里（约880公里），靠三倍车马赏钱昼夜换马也需近三天；而法国自1794年起便建成了由克劳德·夏普发明的光学臂板电报（telegraph）信号塔网络，晴好天气下仅需三四个钟头即可沿高塔接力将消息传抵巴黎。波尔托隆戈内（Porto-Longone）则是厄尔巴岛东岸著名的要塞与矿区港口。"
    },
    {
      id: "note_latin_quotes_piombino",
      title: "路易十八的拉丁诗典与皮翁比诺（Piombino）战略要冲",
      body: "全章中路易十八信手拈来多句贺拉斯与维吉尔拉丁名句：Canimus surdis（对聋子唱歌）、Pastor quum traheret（当牧人拐走海伦，喻大战将起）、Mala ducis avi domum（恶兆临门）、bella, horrida bella（战火，可怖的战火）、Tenax（执拗不放）、Molli fugiens anhelitu（雄鹿喘着细弱气息奔逃）、Justum et tenacem propositi virum（刚正而执着于志向之人）。皮翁比诺（Piombino）则是意大利托斯卡纳隔海正对厄尔巴岛的滨海要冲。"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段：杜伊勒里宫拱窗密室、批注贺拉斯与南方风暴之争",
      cn: "我们暂撇靠三倍车马赏钱星夜赴京的维尔福，步入拿破仑、路易十八与路易·菲利普偏爱的杜伊勒里宫拱形高窗密室。路易十八坐于从哈特韦尔带回的胡桃木书桌前，边在格里菲乌斯版贺拉斯诗集页边作批注，边漫不经心地听五十至五十二岁的灰发公爵德·布拉卡斯忧心禀报南方正在酝酿风暴。国王接连以“七头肥瘦母牛”、“南方天气晴朗得很”与拉丁语“对聋子唱歌（Canimus surdis）”打趣，更在写完“当牧人拐走”的蝇头小楷批注后方肯倾听；布拉卡斯刹那间动过牺牲维尔福以自肥之念，略作迟疑后禀称一位奉命监视南方的信赖干员乘驿车赶来警告大祸临头。",
      en: "We will leave Villefort on the road to Paris, travelling—thanks to trebled fees—with all speed, and passing through two or three apartments, enter at the Tuileries the little room with the arched window… “Sire,” said Blacas, who had for a moment the hope of sacrificing Villefort to his own profit, “…a serious-minded man… has arrived by post to tell me that a great peril threatens the king.”"
    },
    {
      act: 2, title: "第二段：当德雷入见、波尔托隆戈内瘙痒症与海滩打水漂",
      cn: "路易十八低吟“恶兆临门（Mala ducis avi domum）”，指使公爵往自己左手边寻昨日警务报告；话音未落警务大臣当德雷男爵入室。国王忍笑调侃厄尔巴岛乃活火山、戏引“战火，可怖的战火（bella, horrida bella）”，命扶椅背躬身的当德雷亲口讲明近况。当德雷称波拿巴整日在波尔托隆戈内看矿工挖矿，国王笑补其正害皮肤瘙痒症（prurigo）抓痒解闷；当德雷更断言篡位者即将疯得胡言乱语——时而痛哭狂笑，时而在海滩掷石数小时、见燧石连跳五六下打水漂便得意如赢马伦哥或奥斯特里茨大捷。路易十八大笑引普鲁塔克《非洲征服者西庇阿传》戏称大智若愚，夹在君臣之间的布拉卡斯却因维尔福留下的警讯深思难安。",
      en: "“Come in,” said Louis XVIII., with repressed smile… “let us see, the Island of Elba is a volcano… _bella, horrida bella_.” … “when the flint makes ‘duck-and-drake’ five or six times, he appears as delighted as if he had gained another Marengo or Austerlitz.” … “Or of wisdom, my dear baron—see Plutarch’s life of Scipio Africanus.”"
    },
    {
      act: 3, title: "第三段：二月二十日陈旧报告、雄鹰纹章与萨尔维厄荐信",
      cn: "路易十八与当德雷宛如维吉尔笔下牧童对歌，讲起拿破仑准两三个思乡老兵退伍并嘱其“效忠仁慈的好国王”的“改邪归正”。布拉卡斯反讽恳请陛下亲询来人，路易十八允诺之际忽瞥见当德雷的报告落款竟是二月二十日、而今日已是三月三日，遂诙谐打趣若无新报就按衙门惯例“自己编一份”；当德雷称案头堆满邀功者撞大运的密报，约十分钟内复命后告退。国王又笑称要改布拉卡斯纹章为利爪攥猎物的展翅雄鹰、配铭文“执拗不放（Tenax）”，并借贺拉斯雄鹿躲狼诗与三四小时臂板电报讥讽两百二十法里驿马奔波——直至听闻王弟侍从官萨尔维厄从马赛来信推举的竟是“德·维尔福先生”，国王骤然失声。",
      en: "“Baron, have you any report more recent than this, dated the 20th February, and this is the 3rd of March?” … “I will but go and return, sire; I shall be back in ten minutes.” … “M. de Villefort!” cried the king, “is the messenger’s name M. de Villefort?”"
    },
    {
      act: 4, title: "第四段：诺瓦蒂埃父子、帝王毒辣洞察与风尘旅装破例面圣",
      cn: "路易十八闻名神色顿生不安，斥问公爵为何不早报“德·维尔福”之名，并脱口道出其父正是吉伦特派兼前帝国参议员诺瓦蒂埃。面对布拉卡斯惊问陛下怎敢重用此人之子，路易十八毒辣断定“维尔福极富野心，为了满足野心会牺牲一切，哪怕是他的亲生父亲”，即刻下旨召见楼下马车中候着的维尔福，独留密室低吟贺拉斯“刚正而执着于志向之人”。前厅里礼仪官德·布雷泽见维尔福满身风尘旅装、全无礼服规制大为惊骇连连抗议，公爵凭国王圣旨扫清一切障碍将其引进密室。",
      en: "“Blacas, my friend, you have but limited comprehension. I told you Villefort was ambitious, and to attain this ambition Villefort would sacrifice everything, even his father.” … M. de Blacas… overcame all difficulties with a word—his majesty’s order… Villefort was introduced."
    },
    {
      act: 5, title: "第五段：御前巧舌奏对、三艘战舰危机与隐父虚构口信",
      cn: "维尔福以克制巧妙开场白稳住君心，直言破获直指王座的大密谋：篡位者正武装三艘船只，此刻怕已离开厄尔巴岛，企图在那不勒斯、托斯卡纳或法国本土海岸登陆。国王动容承认近闻波拿巴党俱乐部在圣雅克街秘密集会，追问详情来源。维尔福面不改色撒下大谎，称系亲审一名暗中监视并拘捕的马赛暴躁波拿巴党水手所得，谎称大元帅托其带“口信”给巴黎一名“未能审出姓名”的波拿巴党人鼓动迎接“归来”，又称人犯已关狱中；更极力渲染自己在订婚大喜之日撇下圣梅朗小姐推迟婚事、星夜赴京效忠。",
      en: "“Sire, the usurper is arming three ships… to attempt a landing either at Naples, or on the coast of Tuscany, or perhaps on the shores of France.” … “There he saw the grand-marshal, who charged him with an oral message to a Bonapartist in Paris, whose name I could not extract from him… In prison, sire.”"
    },
    {
      act: 6, title: "第六段：国王泰然安抚与当德雷面无人色剧颤现身门廊",
      cn: "面对维尔福警称“这是一场彻头彻尾的叛乱密谋”，路易十八微笑安抚，自称重登大位紧盯过去、现在与未来，过去十个月诸臣已加倍戒备监视地中海——若登那不勒斯则未抵皮翁比诺全同盟就会出动，若登托斯卡纳满是敌意，若登法国区区一小撮人马必败无疑，嘱其放宽心并深信王室铭记忠劳。话音未落，德·布拉卡斯骤然惊呼“当德雷先生回来了！”——警务大臣现身门廊，面无人色、浑身剧颤几乎随时要晕厥过去。维尔福正欲告退，布拉卡斯却一把抓紧他的手死死按住了。",
      en: "“If Bonaparte landed at Naples, the whole coalition would be on foot before he could even reach Piombino… Take courage, sir; but at the same time rely on our royal gratitude.” “Ah, here is M. Dandré!” cried de Blacas. At this instant the minister of police appeared at the door, pale, trembling, and as if ready to faint. Villefort was about to retire, but M. de Blacas, taking his hand, restrained him."
    }
  ],

  QA_PRESETS: [
    {
      q: "为什么警务大臣当德雷自信拿破仑要发疯，却在国王面前闹出大笑话？",
      keywords: ["当德雷", "二月二十日", "三月三日", "打水漂", "老兵"],
      a: "当德雷进宫时津津乐道波拿巴在波尔托隆戈内看矿、害瘙痒症、海滩扔石子打水漂如赢马伦哥大捷，还放两三老兵回去“效忠好国王”；可路易十八一眼瞥见那份报告的落款竟然是二月二十日——而当天已是三月三日，整整过时了十一天！"
    },
    {
      q: "路易十八明知维尔福的父亲是前帝国参议员诺瓦蒂埃，为什么反而立刻破例召见他？",
      keywords: ["诺瓦蒂埃", "野心", "亲父", "路易十八", "维尔福"],
      a: "布拉卡斯大惊失色，路易十八却冷峻笑道：“我说过维尔福极富野心——为了满足这份野心，维尔福会牺牲一切，哪怕是他的亲生父亲！”国王正因看穿了维尔福冷酷的利己本性，才断定他风尘驰京送来的绝非空穴来风。"
    },
    {
      q: "维尔福在路易十八御前究竟撒了哪几重致命谎言？",
      keywords: ["撒谎", "水手", "口信", "诺瓦蒂埃", "爱德蒙"],
      a: "他天衣无缝地撒了三重谎：① 把无辜守诺的爱德蒙抹黑成“暗中监视许久、素疑系波拿巴党的马赛暴躁水手”；② 把在壁炉里烧毁的纸质密信说成无从查证的“口信”；③ 把信封上白纸黑字的亲父“诺瓦蒂埃”说成“未能审出姓名的巴黎波拿巴党人”，并用一句“已关在狱中”彻底盖过伊夫堡冤狱。"
    },
    {
      q: "第十章结尾发生了什么惊天转折？布拉卡斯为什么死死按住维尔福？",
      keywords: ["结尾", "当德雷", "门廊", "剧颤", "按住"],
      a: "就在路易十八刚微笑安抚完、自信十个月严密监视万无一失的那一瞬间，十分钟前回衙门查新报的警务大臣当德雷突然出现在门廊，面无人色、浑身剧颤几乎要晕厥过去。布拉卡斯立刻嗅到灭顶剧变，一把抓住正欲告退的维尔福的手将他死死按留在了密室！"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c10_01": "./assets/ch10/audio/c10_01.m4a",
    "c10_02": "./assets/ch10/audio/c10_02.m4a",
    "c10_03": "./assets/ch10/audio/c10_03.m4a",
    "c10_04": "./assets/ch10/audio/c10_04.m4a",
    "c10_05": "./assets/ch10/audio/c10_05.m4a",
    "c10_06": "./assets/ch10/audio/c10_06.m4a",
    "c10_07": "./assets/ch10/audio/c10_07.m4a",
    "c10_08": "./assets/ch10/audio/c10_08.m4a",
    "c10_09": "./assets/ch10/audio/c10_09.m4a",
    "c10_10": "./assets/ch10/audio/c10_10.m4a",
    "c10_11": "./assets/ch10/audio/c10_11.m4a",
    "c10_12": "./assets/ch10/audio/c10_12.m4a",
    "c10_13": "./assets/ch10/audio/c10_13.m4a",
    "c10_13__e1_0": "./assets/ch10/audio/c10_13__e1_0.m4a",
    "c10_13__e1_1": "./assets/ch10/audio/c10_13__e1_1.m4a",
    "c10_13__e1_2": "./assets/ch10/audio/c10_13__e1_2.m4a",
    "c10_14": "./assets/ch10/audio/c10_14.m4a",
    "c10_15": "./assets/ch10/audio/c10_15.m4a",
    "c10_16": "./assets/ch10/audio/c10_16.m4a",
    "c10_17": "./assets/ch10/audio/c10_17.m4a",
    "c10_18": "./assets/ch10/audio/c10_18.m4a",
    "c10_19": "./assets/ch10/audio/c10_19.m4a",
    "c10_20": "./assets/ch10/audio/c10_20.m4a",
    "c10_21": "./assets/ch10/audio/c10_21.m4a",
    "c10_22": "./assets/ch10/audio/c10_22.m4a",
    "c10_24": "./assets/ch10/audio/c10_24.m4a",
    "c10_25": "./assets/ch10/audio/c10_25.m4a",
    "c10_26": "./assets/ch10/audio/c10_26.m4a",
    "c10_27": "./assets/ch10/audio/c10_27.m4a",
    "c10_28": "./assets/ch10/audio/c10_28.m4a",
    "c10_29": "./assets/ch10/audio/c10_29.m4a",
    "c10_30": "./assets/ch10/audio/c10_30.m4a",
    "c10_31": "./assets/ch10/audio/c10_31.m4a",
    "c10_32": "./assets/ch10/audio/c10_32.m4a",
    "c10_33": "./assets/ch10/audio/c10_33.m4a",
    "c10_34": "./assets/ch10/audio/c10_34.m4a",
    "c10_35": "./assets/ch10/audio/c10_35.m4a",
    "c10_36": "./assets/ch10/audio/c10_36.m4a",
    "c10_37": "./assets/ch10/audio/c10_37.m4a",
    "c10_38": "./assets/ch10/audio/c10_38.m4a",
    "c10_39": "./assets/ch10/audio/c10_39.m4a",
    "c10_40": "./assets/ch10/audio/c10_40.m4a",
    "c10_41": "./assets/ch10/audio/c10_41.m4a",
    "c10_42": "./assets/ch10/audio/c10_42.m4a",
    "c10_43": "./assets/ch10/audio/c10_43.m4a",
    "c10_44": "./assets/ch10/audio/c10_44.m4a",
    "c10_45": "./assets/ch10/audio/c10_45.m4a",
    "c10_46": "./assets/ch10/audio/c10_46.m4a",
    "c10_47": "./assets/ch10/audio/c10_47.m4a",
    "c10_48": "./assets/ch10/audio/c10_48.m4a",
    "c10_49": "./assets/ch10/audio/c10_49.m4a",
    "c10_50": "./assets/ch10/audio/c10_50.m4a",
    "c10_51": "./assets/ch10/audio/c10_51.m4a",
    "c10_52": "./assets/ch10/audio/c10_52.m4a",
    "c10_52__e1_0": "./assets/ch10/audio/c10_52__e1_0.m4a",
    "c10_52__e1_1": "./assets/ch10/audio/c10_52__e1_1.m4a",
    "c10_52__e1_2": "./assets/ch10/audio/c10_52__e1_2.m4a",
    "c10_53": "./assets/ch10/audio/c10_53.m4a",
    "c10_54": "./assets/ch10/audio/c10_54.m4a",
    "c10_55": "./assets/ch10/audio/c10_55.m4a",
    "c10_56": "./assets/ch10/audio/c10_56.m4a",
    "c10_57": "./assets/ch10/audio/c10_57.m4a",
    "c10_58": "./assets/ch10/audio/c10_58.m4a",
    "c10_59": "./assets/ch10/audio/c10_59.m4a",
    "c10_60": "./assets/ch10/audio/c10_60.m4a",
    "c10_61": "./assets/ch10/audio/c10_61.m4a",
    "c10_62": "./assets/ch10/audio/c10_62.m4a",
    "c10_63": "./assets/ch10/audio/c10_63.m4a",
    "c10_64": "./assets/ch10/audio/c10_64.m4a",
    "c10_65": "./assets/ch10/audio/c10_65.m4a",
    "c10_66": "./assets/ch10/audio/c10_66.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_dandre_collapse",

  RELATION_GRAPH: {
    viewBox: "0 0 440 340",
    nodes: [
      { id: "louis18", x: 220, y: 158, r: 35, fill: "#162033", stroke: "#3e64a8", strokeWidth: 2.4, name: "路易十八", nameSize: 12.5, nameColor: "#f7f0e2", sub: "批注贺拉斯·从容自若", subSize: 9.5, subColor: "#9ebce6", subOffset: 12, states: [{ whenRel: "rel_dandre_collapse", stroke: "#ff5f67", sub: "门廊惊变·笑意骤凝", subColor: "#ff9ea3" }, { whenRel: "rel_royal_reassure", stroke: "#5c86cf", sub: "泰然抚慰·许诺铭恩", subColor: "#b8d0f7" }, { whenChar: "noirtier", stroke: "#e6b85c", sub: "闻维尔福名·神色骤变", subColor: "#f5d790" }, { whenRel: "rel_stale_report", stroke: "#3e64a8", sub: "识破二月二十日旧报" }] },
      { id: "blacas", x: 92, y: 84, r: 31, fill: "#261620", stroke: "#8a4b68", strokeWidth: 2, name: "布拉卡斯公爵", nameSize: 11, nameColor: "#f7f0e2", sub: "忧心南方酝酿风暴", subSize: 9, subColor: "#e6b8cc", subOffset: 12, states: [{ whenRel: "rel_dandre_collapse", stroke: "#ff5f67", sub: "死死按住维尔福之手", subColor: "#ff9ea3" }, { whenRel: "rel_villefort_summon", stroke: "#d9a452", sub: "奉旨顶回礼仪官引见" }, { whenRel: "rel_stale_report", stroke: "#b8688c", sub: "力请陛下亲询驿使" }] },
      { id: "dandre", x: 348, y: 84, r: 31, fill: "#1b2026", stroke: "#6b737d", strokeWidth: 1.9, dash: "4 3", name: "未登场大臣", nameSize: 11, nameColor: "#f7f0e2", sub: "尚未入室", subSize: 9, subColor: "#b8c2cc", subOffset: 12, states: [{ whenRel: "rel_dandre_collapse", name: "当德雷男爵", dash: "", stroke: "#ff5f67", sub: "惨白剧颤·几欲晕厥", subColor: "#ff9ea3" }, { whenRel: "rel_stale_report", name: "当德雷男爵", dash: "", stroke: "#8e99a6", sub: "十分钟回署查新报" }, { whenRel: "rel_dandre_mock", name: "当德雷男爵", dash: "", stroke: "#6b737d", sub: "笃称波拿巴即将发疯" }, { whenChar: "dandre", name: "当德雷男爵", dash: "", stroke: "#6b737d", sub: "入室呈报厄尔巴近况" }] },
      { id: "villefort", x: 92, y: 262, r: 31, fill: "#182233", stroke: "#5c7ca8", strokeWidth: 2, name: "维尔福", nameSize: 11.5, nameColor: "#f7f0e2", sub: "三倍赏钱星夜赴京", subSize: 9, subColor: "#9ebce6", subOffset: 12, states: [{ whenRel: "rel_dandre_collapse", stroke: "#ff5f67", sub: "欲退遭拦·风云突变", subColor: "#ff9ea3" }, { whenRel: "rel_villefort_testify", stroke: "#e05a60", sub: "隐父捏造水手口信", subColor: "#f4a2a6" }, { whenRel: "rel_villefort_summon", stroke: "#e6b85c", sub: "风尘旅装破例面圣", subColor: "#f5d790" }] },
      { id: "noirtier", x: 220, y: 292, r: 29, fill: "#221a14", stroke: "#756352", strokeWidth: 1.8, dash: "4 3", name: "隐秘旧影", nameSize: 11, nameColor: "#f0e8da", sub: "尚未点破", subSize: 9, subColor: "#d9c3a5", subOffset: 12, states: [{ whenRel: "rel_villefort_testify", name: "诺瓦蒂埃", dash: "", stroke: "#e05a60", sub: "隐入“无名党羽”谎言" }, { whenChar: "noirtier", name: "诺瓦蒂埃", dash: "", stroke: "#c9a86a", sub: "帝王一眼识破父子局" }] },
      { id: "salvieux", x: 348, y: 262, r: 31, fill: "#241f14", stroke: "#75684d", strokeWidth: 1.9, dash: "4 3", name: "马赛来鸿", nameSize: 11, nameColor: "#f7f0e2", sub: "尚未提及", subSize: 9, subColor: "#e6d2a8", subOffset: 12, states: [{ whenRel: "rel_villefort_summon", name: "萨尔维厄伯爵", dash: "", stroke: "#a0895c", sub: "马赛荐信叩开密室门" }, { whenChar: "salvieux", name: "萨尔维厄伯爵", dash: "", stroke: "#a0895c", sub: "马赛来信力保驿使" }] }
    ],
    edges: [
      {
        from: "louis18", to: "blacas", stroke: "#8a4b68", strokeWidth: 2, dash: "4 3",
        pill: { x: 94, y: 116, w: 108, fill: "#21141c", stroke: "#8a4b68", strokeOpacity: 0.72, textColor: "#e6b8cc", fontSize: 10, label: "批注与忧警交锋" },
        states: [
          { whenRel: "rel_dandre_collapse", stroke: "#ff5f67", strokeWidth: 2.4, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "风云骤变·共临惊报" } },
          { whenRel: "rel_stale_report", stroke: "#b8688c", strokeWidth: 2.2, dash: "", pill: { stroke: "#b8688c", textColor: "#f0c4d9", label: "赐雄鹰铭文·允见来使" } }
        ]
      },
      {
        from: "louis18", to: "dandre", stroke: "#6b737d", strokeWidth: 1.9, dash: "3 4",
        pill: { x: 244, y: 116, w: 108, fill: "#181d22", stroke: "#6b737d", strokeOpacity: 0.68, textColor: "#b8c2cc", fontSize: 10, label: "宫廷情报暗线" },
        states: [
          { whenRel: "rel_dandre_collapse", stroke: "#ff5f67", strokeWidth: 2.5, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "破门惨白·笃信粉碎" } },
          { whenRel: "rel_stale_report", stroke: "#8e99a6", strokeWidth: 2.2, dash: "", pill: { stroke: "#8e99a6", textColor: "#d3dce6", label: "旧报隔十一日·回署查" } },
          { whenRel: "rel_dandre_mock", stroke: "#6b737d", strokeWidth: 2.1, dash: "", pill: { stroke: "#6b737d", textColor: "#c5cfd9", label: "谈笑讥讽厄尔巴" } },
          { whenChar: "dandre", stroke: "#6b737d", strokeWidth: 2.0, dash: "4 2", pill: { stroke: "#6b737d", textColor: "#c5cfd9", label: "恭谨禀报厄尔巴" } }
        ]
      },
      {
        from: "louis18", to: "villefort", stroke: "#5c7ca8", strokeWidth: 2, dash: "3 4",
        pill: { x: 84, y: 206, w: 110, fill: "#121c2b", stroke: "#5c7ca8", strokeOpacity: 0.72, textColor: "#9ebce6", fontSize: 10, label: "驰京驿路未至" },
        states: [
          { whenRel: "rel_royal_reassure", stroke: "#5c86cf", strokeWidth: 2.4, dash: "", pill: { stroke: "#5c86cf", textColor: "#b8d0f7", label: "泰然抚慰·许以圣眷" } },
          { whenRel: "rel_villefort_testify", stroke: "#e05a60", strokeWidth: 2.4, dash: "", pill: { stroke: "#e05a60", textColor: "#f4a2a6", label: "三舰密报·隐父献忠" } },
          { whenRel: "rel_villefort_summon", stroke: "#e6b85c", strokeWidth: 2.2, dash: "", pill: { stroke: "#e6b85c", textColor: "#f5d790", label: "识其野心·破例召见" } }
        ]
      },
      {
        from: "villefort", to: "noirtier", stroke: "#756352", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 108, y: 288, w: 96, fill: "#201912", stroke: "#756352", strokeOpacity: 0.65, textColor: "#d9c3a5", fontSize: 10, label: "深埋过往" },
        states: [
          { whenRel: "rel_villefort_testify", stroke: "#e05a60", strokeWidth: 2.3, dash: "", pill: { stroke: "#e05a60", textColor: "#f4a2a6", label: "隐去父名嫁祸水手" } },
          { whenRel: "rel_father_sacrifice", stroke: "#c9a86a", strokeWidth: 2.2, dash: "", pill: { stroke: "#c9a86a", textColor: "#ebd2a0", label: "为野心可牺牲亲父" } },
          { whenChar: "noirtier", stroke: "#c9a86a", strokeWidth: 2.0, dash: "4 2", pill: { stroke: "#c9a86a", textColor: "#ebd2a0", label: "帝国参议员父子身世" } }
        ]
      },
      {
        from: "blacas", to: "salvieux", stroke: "#75684d", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 248, y: 206, w: 108, fill: "#1f1b12", stroke: "#75684d", strokeOpacity: 0.68, textColor: "#e6d2a8", fontSize: 10, label: "南方来信未启" },
        states: [
          { whenRel: "rel_villefort_summon", stroke: "#a0895c", strokeWidth: 2.2, dash: "", pill: { stroke: "#a0895c", textColor: "#f0ddb6", label: "持荐信引见维尔福" } },
          { whenChar: "salvieux", stroke: "#a0895c", strokeWidth: 2.0, dash: "4 2", pill: { stroke: "#a0895c", textColor: "#f0ddb6", label: "马赛荐信举荐来人" } }
        ]
      }
    ]
  }
});
