/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第十二章：父与子·诺瓦蒂埃
   基于 1846 年英文公版全译本（Project Gutenberg #1184, Chapter 12: Father and Son）
   全章 20 条原子事实 100% 无损覆盖 · 零超前剧透
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch12",
  number: 12,
  shortLabel: "第十二章",
  title: "父与子·诺瓦蒂埃",
  fullTitle: "第一卷 第十二章：父与子·诺瓦蒂埃",
  cover: "./assets/ch12/bg_madrid_confrontation.webp",
  sizeLabel: "2.1MB",
  summary: "1815年3月3日，马德里旅馆套房内，诺瓦蒂埃猛然重拉房门撞退前厅偷听的男仆热尔曼，亲手插上前厅与卧室两道门栓，同惊魂未定的亲生儿子维尔福展开一场惊心动魄的政见与生死对峙。诺瓦蒂埃坦然自承正是圣雅克街五十三号波拿巴党俱乐部副主席，一语戳破维尔福烧毁厄尔巴岛密信既为护父更为自保前程，更抛出冷酷的革命铁律：“在政治里从来没有谋杀，只有搬开一块障碍！”面对维尔福的保王幻想，他精准预言拿破仑十至十二日抵里昂、二十至二十五日进巴黎，并亮出自己半小时内洞悉儿子行踪的铁证。直到维尔福一把攥住欲拉铃绳的父亲手臂、报出警方掌握的黑鬓须蓝礼服宽檐帽与雄鸡街拐角线索，诺瓦蒂埃方当场剃光鬓须、换上儿子的深棕色外衣、彩色丝巾、窄檐礼帽与竹手杖易容脱胎；临别更留下“巴黎食人魔、讷韦尔篡位者、里昂波拿巴、格勒诺布尔皇帝”的震世预言，在街角三名密探眼皮底下从容隐入比西街。维尔福焚毁黑拐杖、藏起旧物星夜南返，途经里昂便闻波拿巴已入格勒诺布尔，怀着野心与惊恐重回马赛。",
  castPreview: [
    { name: "诺瓦蒂埃", meta: "51岁前帝国参议员", src: "./assets/ch11/noirtier_neutral.webp", border: "#4a5d78" },
    { name: "维尔福", meta: "27岁代理检察官", src: "./assets/ch06/villefort_neutral.webp", border: "#5c7ca8" }
  ],
  nextChapterId: "ch13",
  nextChapterPreview: "第十三章《百日王朝》已解锁：拿破仑果真挥师北进，法兰西天平骤然倾覆；当马赛风云再变，维尔福、莫雷尔、梅塞苔丝、费尔南与苦盼归子的老唐泰斯各自将迎来怎样的命运浪潮？",
  endingTitle: "第十二章终 · 易容脱身",
  endingQuote: "“在政治里我们从不杀害一个人，我们只是搬开一块障碍，仅此而已。”",
  deduceSummary: "看穿铁血父子的生死博弈：政治障碍论、当场剃须易容与食人魔至皇帝预言",
  endingPlate: "bg_rue_tournon_escape",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第十二章《父与子·诺瓦蒂埃》全部 20 处原著关键情节：从诺瓦蒂埃重拉房门惊退偷听的热尔曼、连插两道门栓，到坦然自承圣雅克街五十三号副主席、回顾干草车逃离巴黎与罗伯斯庇尔猎犬旧事，再到一针见血戳穿维尔福焚信既护父更保前程；紧接着那段载入文学史的“政治上没有谋杀，只有搬开障碍”冷酷剖白、精准至日的格勒诺布尔—里昂—巴黎进军预言、以及“拥戴即满怀希望的野心”之犀利点破；最终维尔福攥臂告密、诺瓦蒂埃在梳妆台前挥剃刀刮去黑鬓须换上棕衣彩巾窄檐帽与竹杖，留下“科西嘉食人魔→篡位者→波拿巴→皇帝”与“圣路易子孙莫向阿尔科拉、马伦哥与奥斯特里茨统帅乞命”的千古名段，大摇大摆越过街角密探隐入比西街，而维尔福折杖焚炉、星夜逃回马赛。",
  endingHighlights: [
    { label: "已收录关键线索", value: "圣雅克街五十三号副主席 · 政治只搬障碍 · 戛纳电报与进京日程 · 剃须易容隐入比西街" },
    { label: "核心演出与互动", value: "旅馆对峙四处勘查 · 警务通缉体貌亲检 · 潜台词透视 · 跨章伏笔回收" }
  ],
  defaultStage: "bg_madrid_confrontation",
  defaultUnlockedChars: ["villefort", "noirtier"],
  defaultUnlockedNotes: ["note_hotel_madrid_1815"],
  defaultUnlockedRels: [],
  characterOrder: ["noirtier", "villefort", "germain", "quesnel", "louis18", "napoleon"],
  emotionSets: {
    noirtier:  [["neutral","沉着"],["amused","冷哂"],["stern","凛冽"]],
    villefort: [["neutral","恭谨"],["charm","沉着"],["stern","决断"],["panic","惊悸"]]
  },

  ASSETS: {
    villefort_neutral:       "./assets/ch06/villefort_neutral.webp",
    villefort_charm:         "./assets/ch06/villefort_charm.webp",
    villefort_stern:         "./assets/ch06/villefort_stern.webp",
    villefort_panic:         "./assets/ch06/villefort_panic.webp",
    noirtier_neutral:        "./assets/ch11/noirtier_neutral.webp",
    noirtier_amused:         "./assets/ch11/noirtier_amused.webp",
    noirtier_stern:          "./assets/ch11/noirtier_stern.webp",
    noirtier_disguised:      "./assets/ch12/noirtier_disguised.webp",
    bg_madrid_confrontation: "./assets/ch12/bg_madrid_confrontation.webp",
    cg_noirtier_disguise:    "./assets/ch12/cg_noirtier_disguise.webp",
    bg_rue_tournon_escape:   "./assets/ch12/bg_rue_tournon_escape.webp"
  },

  FACT_MANIFEST: [
    { id: "F12_01", act: 1, mode: "主线", label: "重开门惊退偷听男仆热尔曼、连插前厅与卧室两道门栓", detail: "诺瓦蒂埃目送男仆退出关门后猛然再拉开房门，撞见未免始祖原罪而在外偷听的热尔曼仓皇退开；遂亲手插上前厅与卧室两道门栓，才向满脸惊愕的维尔福伸出手。" },
    { id: "F12_02", act: 1, mode: "主线", label: "戳破二月二十八日婚期却于三月三日现身巴黎、声称救父", detail: "诺瓦蒂埃含笑调侃热拉尔“通知二月二十八日结婚、三月三日却冒头巴黎”；维尔福挪近声称专程为父亲而来，此行将救父亲一命。" },
    { id: "F12_03", act: 1, mode: "主线+勘查", label: "自承圣雅克街五十三号副主席、干草车与罗伯斯庇尔旧事", detail: "维尔福刚提圣雅克街波拿巴党俱乐部，诺瓦蒂埃淡然报出“五十三号；没错，我是那儿的副主席”，自言挨过山岳派通缉、干草车逃出巴黎、在波尔多平原遭罗伯斯庇尔猎犬追捕，早已见怪不怪。" },
    { id: "F12_04", act: 1, mode: "主线", label: "晚九点离府次日陈尸塞纳河、国王亲告与“皇帝登陆”回礼", detail: "维尔福揭露俱乐部诱使晚九点离家的凯斯内尔将军赴会、次日陈尸塞纳河且系国王亲告；诺瓦蒂埃以“皇帝登陆”作回礼，维尔福哀求小声，自承三天前便从马赛疾驰赴京。" },
    { id: "F12_05", act: 1, mode: "选择+主线", label: "坦白厄尔巴岛寄父密信、自信使皮夹搜获与“拉去枪毙”之讥", detail: "诺瓦蒂埃质疑三天前皇帝尚未登陆，维尔福吐实称系自马赛信使皮夹搜出厄尔巴岛寄给父亲的密信、若落旁人手恐早被枪毙；诺瓦蒂埃大笑讥讽复辟王朝竟照搬帝国手段，追问信在何处。" },
    { id: "F12_06", act: 1, mode: "主线", label: "焚信防留残纸、一语戳穿“以及毁掉你的锦绣前程”", detail: "维尔福答称唯恐留半片残纸致父定罪已将信烧毁；诺瓦蒂埃一眼看穿“以及毁掉你的锦绣前程”，维尔福坚称远不止护父，而是实打实在救父。" },
    { id: "F12_07", act: 2, mode: "主线", label: "嘲讽警方“盯上踪迹”、一月无人游塞纳河与国王定性谋杀", detail: "诺瓦蒂埃讥讽警方一筹莫展总称“盯上踪迹”、待政府静候其报“跟丢了”；维尔福反驳一月无人去塞纳河游泳、将军绝非投河之人，且国王亲口定性为谋杀。" },
    { id: "F12_08", act: 2, mode: "主线", label: "革命铁律：政治上没有谋杀，只有理念、利害与搬开障碍", detail: "诺瓦蒂埃冷峻宣言：“在政治里从来没有人，只有理念；没有感情，只有利害。在政治里我们从不杀害一个人，我们只是搬开一块障碍，仅此而已。”" },
    { id: "F12_09", act: 2, mode: "主线", label: "还原凯斯内尔赴会内幕：勉强起誓、放其自由与“迷路”反诘", detail: "诺瓦蒂埃称厄尔巴岛举荐凯斯内尔，同党邀其赴圣雅克街听完全盘登陆计划，将军却称自己系保王党、勉强起誓保密，众人仍放其完全自由离去，只是他“迷了路”；更反诘儿子当年砍波拿巴党人头时自己也只说“这一局你赢了，明天轮到我们”。" },
    { id: "F12_10", act: 3, mode: "主线", label: "精确进军时间表：赴格勒诺布尔、十至十二日里昂、二十至二十五日巴黎", detail: "维尔福警告篡位者深入腹地不到两法里就会像野兽被擒；诺瓦蒂埃笃定报出日程：皇帝此刻已在赴格勒诺布尔路上，十日或十二日抵里昂，二十日或二十五日进驻巴黎。" },
    { id: "F12_11", act: 3, mode: "主线+证物", label: "揭竿相迎、大军护送与嘲讽“登陆戛纳正遭追捕”三日电报", detail: "诺瓦蒂埃逐一反击：人民揭竿是去夹道欢迎，派大军讨伐是去护送进京；嘲讽臂板电报登陆三天后才传回“篡位者携数人登陆戛纳，正遭追捕”，一路追到巴黎都不会扣一下扳机。" },
    { id: "F12_12", act: 3, mode: "主线+勘查", label: "格勒诺布尔与里昂相迎、进城半小时即知与仅车夫知的旅馆地址", detail: "诺瓦蒂埃断言格勒诺布尔热情开门、里昂奔走相迎，更抛出惊人铁证：维尔福刚过巴黎城关不到半小时自己便已知晓，仅车夫知晓的马德里旅馆地址亦已被掌握，卡着早餐当口准时登门。" },
    { id: "F12_13", act: 3, mode: "主线+勘查", label: "“金钱 vs 赤诚拥戴”雅称野心、伸手拉铃绳与维尔福一把攥臂", detail: "诺瓦蒂埃点破当权者靠金钱、待势者靠“赤诚拥戴”（并冷哂拥戴即“满怀希望的野心的雅称”）；随即伸手去拉铃绳准备再要一副刀叉盘子共进早餐，维尔福一把攥住其手臂。" },
    { id: "F12_14", act: 4, mode: "主线+勘查+证物", label: "告警完整通缉体貌（含宽檐帽拐杖）与雄鸡街拐角跟丢", detail: "维尔福警告警方已掌握凯斯内尔失踪当日上午上门者的完整体貌：黝黑肤色、黑发黑眉黑鬓须、扣到下巴蓝色大礼服、荣誉军团军官级红花结、宽檐帽与拐杖，仅因前日或昨日在雄鸡街拐角跟丢暂未落网。" },
    { id: "F12_15", act: 4, mode: "主线", label: "脱蓝礼服黑领结、梳妆桌抹皂挥剃刀稳剃惹祸鬓须", detail: "诺瓦蒂埃淡笑称有备之人须改装束，当场脱下蓝色大礼服与黑领结，走到儿子梳妆桌前抹上肥皂沫，举剃刀稳稳剃掉惹祸黑鬓须；维尔福既惊惧又暗生佩服。" },
    { id: "F12_16", act: 4, mode: "主线", label: "换发型、彩巾、深棕斜裁外衣、窄檐帽与竹手杖，许诺日后报恩", detail: "诺瓦蒂埃换梳发型，取皮箱顶彩色丝巾、穿儿子前襟斜裁深棕色外衣、对镜戴合身窄檐礼帽，留原拐杖于墙角而抄起纤细竹手杖轻挥踱步；把旧物托付儿子妥善销毁，承认其真救自己一命并许诺日后投桃报李。" },
    { id: "F12_17", act: 5, mode: "主线+选择", label: "先知美名与震世名言：食人魔→篡位者→波拿巴→皇帝", detail: "诺瓦蒂埃问儿子愿否在国王面前搏先知美名（假使日后二次复辟将成大人物），亲授震世词锋：“您在巴黎称作科西嘉食人魔、在讷韦尔称作篡位者的人，在里昂已被称为波拿巴，而在格勒诺布尔已然被尊呼为皇帝！”" },
    { id: "F12_18", act: 5, mode: "主线+选择", label: "麾下雄鹰、滚雪球官兵与圣路易子孙莫向三大战役统帅乞命", detail: "诺瓦蒂埃续言拿破仑正像麾下雄鹰风驰电掣、官兵如滚雪球越聚越多，劝路易十八把法兰西留给凭征服之权赢得它的人——非因性命之虞，而是圣路易的子孙向阿尔科拉、马伦哥与奥斯特里茨统帅乞命有失尊严。" },
    { id: "F12_19", act: 5, mode: "主线", label: "叮嘱守口如瓶、夜入马赛从后门归宅与父子互保官位之约", detail: "诺瓦蒂埃随即转口叮嘱干脆什么也别说：对行程守口如瓶，速返马赛趁夜从后门进宅、安静恭顺隐秘不惹事，承诺保住儿子官位以便日后天平再翻时互相再救，道别嘱下次进京直接下榻父门。" },
    { id: "F12_20", act: 5, mode: "主线+推理", label: "从容越过街角密探隐入比西街、藏衣暗柜焚杖壁炉与里昂闻讯返马赛", detail: "诺瓦蒂埃从容离去，维尔福奔窗拨帘目送父亲镇定走过街角两三个守候黑须蓝衣宽檐帽男子的阴森密探、消失于比西街口；随即把黑领结蓝礼服塞皮箱底、宽檐帽扔暗柜、折断拐杖投炉烧毁，严厉目光堵回男仆疑问结账登车，途经里昂闻波拿巴已进格勒诺布尔，怀着希冀与惊恐回到马赛。" }
  ],

  ENTITIES: {
    noirtier: {
      kind: "char", name: "诺瓦蒂埃", en: "Monsieur Noirtier",
      tier: "核心人物 · 维尔福生父", meta: "男 · 50至52岁 · 前吉伦特派与帝国参议员",
      portrait: "noirtier_neutral", aliases: ["诺瓦蒂埃先生", "诺瓦蒂埃", "父亲"],
      bioByAct: [
        { minAct: 1, bio: "维尔福的亲生父亲，历经大革命山岳派通缉、干草车逃生与波尔多追捕的铁腕人物。一入套房便反手撞退偷听的热尔曼、连插两道门栓，淡然自承圣雅克街五十三号波拿巴党俱乐部副主席，一针见血戳破儿子烧信亦为保前程。", rel: "插栓防密、淡然自承俱乐部副主席的铁血生父" },
        { minAct: 2, bio: "面对国王对凯斯内尔将军之死的谋杀定性毫不改色，抛出震耳发聩的冷酷信条：“在政治里从来没有谋杀，我们只是搬开一块障碍。”", rel: "视政治生死为博弈障碍的冷酷老革命家" },
        { minAct: 3, bio: "对拿破仑北进日程与巴黎耳目了如指掌：精准预言十至十二日抵里昂、二十至二十五日进巴黎，更仅凭半小时城关眼线便准点堵到马德里旅馆，伸手欲拉铃与子共餐。", rel: "情报胜过皇家警署、谈笑定局的幕后巨擘" },
        { minAct: 4, bio: "听闻警方已掌握黑鬓须蓝礼服红花结体貌且仅于雄鸡街失踪，当场在儿子梳妆桌前稳稳剃去黑鬓须，换梳发型、着深棕斜裁外衣、彩色丝巾、窄檐帽与竹手杖，顷刻脱胎换骨，并许诺日后还子救命之恩。", rel: "临危挥刀剃须、顷刻易容脱身的绝世枭雄" },
        { minAct: 5, bio: "临行留下“巴黎食人魔、讷韦尔篡位者、里昂波拿巴、格勒诺布尔皇帝”的千古词锋，嘱子守口如瓶夜返马赛后门静候，随即从容步出旅馆，在街角阴森密探眼皮底下大摇大摆消失于比西街口。", rel: "留下惊世预言、瞒天过海脱身的传奇父亲" }
      ]
    },
    villefort: {
      kind: "char", name: "热拉尔·德·维尔福", en: "Gérard de Villefort",
      tier: "核心人物 · 代理国王检察官", meta: "男 · 27岁 · 马赛代理国王检察官",
      portrait: "villefort_neutral", aliases: ["热拉尔·德·维尔福", "德·维尔福先生", "德·维尔福", "维尔福", "热拉尔"],
      bioByAct: [
        { minAct: 1, bio: "二十七岁的马赛代理国王检察官。面对不请自入、连插门栓的生父惊愕难掩，坦白自己自马赛信使皮夹截获厄尔巴岛寄父密信并烧毁，坚称此行正是为救父一命。", rel: "在旅馆密室与亲父展开生死试探的年轻检察官" },
        { minAct: 2, bio: "坚持以一月无人游塞纳河与国王亲口定性指控凯斯内尔遇害系谋杀，却被父亲“政治上只有搬开障碍”与“当年砍波拿巴党人头”的反诘震得哑口无言。", rel: "在父亲冷酷政治哲学面前相形见绌的法界新贵" },
        { minAct: 3, bio: "坚信格勒诺布尔与里昂必成壁垒，却被父亲进城半小时即查获旅馆地址的地下情报网震得目瞪口呆，急忙一把攥住父亲伸向铃绳的手臂。", rel: "被父亲惊人地下耳目震慑、急忙截铃的儿子" },
        { minAct: 4, bio: "急报警方已握有黑须蓝衣宽檐帽体貌与雄鸡街拐角线索；目睹父亲在自家梳妆桌前稳稳剃须换装、顷刻判若两人，满心惊惧中竟忍不住暗生佩服，应承妥善处置遗留衣物。", rel: "既惊惧又暗自佩服父亲胆略的共谋之子" },
        { minAct: 5, bio: "屏息拨帘目送父亲越过街角密探隐入比西街后，立刻藏衣皮箱底、弃帽暗柜、折杖投入壁炉焚毁，冷目堵回男仆疑问星夜南返；途经里昂便闻波拿巴已入格勒诺布尔，满怀希冀与惊恐回到马赛。", rel: "焚杖毁证、在野心与惊恐交织中急返马赛的政客" }
      ]
    },
    germain: {
      kind: "char", name: "热尔曼", en: "Germain",
      tier: "次要人物 · 维尔福贴身男仆", meta: "男 · 维尔福贴身男仆 · 随侍旅馆",
      portrait: null, badge: "🔔", aliases: ["热尔曼"],
      bioByAct: [
        { minAct: 1, bio: "维尔福的贴身男仆。奉命退至前厅后终究没能克制好奇原罪在门外偷听，被猛然重拉房门的诺瓦蒂埃撞个正着、仓皇退开。", rel: "门外偷听被诺瓦蒂埃当场撞退的贴身男仆" }
      ]
    },
    quesnel: {
      kind: "char", name: "凯斯内尔将军", en: "General Quesnel",
      tier: "血案焦点 · 塞纳河遇害将军", meta: "男 · 晚九点离府次日陈尸塞纳河",
      portrait: null, badge: "⚔", aliases: ["凯斯内尔将军", "凯斯内尔"],
      bioByAct: [
        { minAct: 1, bio: "晚上九点离开自家府邸应邀前往圣雅克街波拿巴党俱乐部、次日却被人发现陈尸塞纳河中的将军，其死因已被路易十八亲自告知维尔福。", rel: "赴会圣雅克街后离奇陈尸塞纳河的将军" },
        { minAct: 2, bio: "经诺瓦蒂埃亲口道破内幕：将军原由厄尔巴岛举荐，赴圣雅克街听完全盘登陆计划后却声称自己系保王党、勉强起誓保密，众人放其自由离去后他便“迷了路”陈尸一月冰冷的塞纳河。", rel: "在诺瓦蒂埃口中被“搬开”的政治障碍" }
      ]
    },
    louis18: {
      kind: "char", name: "国王路易十八", en: "King Louis XVIII",
      tier: "波旁君主 · 杜伊勒里宫", meta: "男 · 法兰西波旁复辟国王",
      portrait: null, badge: "👑", aliases: ["路易十八", "国王陛下", "国王", "陛下"],
      bioByAct: [
        { minAct: 1, bio: "刚刚在杜伊勒里宫亲口向维尔福透露圣雅克街凯斯内尔将军遇害一案、并将其定性为蓄意谋杀的波旁君主。", rel: "亲口将凯斯内尔之死定性为谋杀的复辟君主" },
        { minAct: 5, bio: "在诺瓦蒂埃的预言词锋里，这位身处巴黎的圣路易子孙对民心、城镇舆论与军队倾向一无所知，唯恐不日便要面对凭征服之权归来的真正对手。", rel: "被诺瓦蒂埃预言即将痛失法兰西的波旁君主" }
      ]
    },
    napoleon: {
      kind: "char", name: "拿破仑·波拿巴", en: "Napoleon Bonaparte",
      tier: "时代风暴 · 厄尔巴岛归来者", meta: "男 · 前法兰西皇帝 · 北进风暴中心",
      portrait: null, badge: "🦅", aliases: ["拿破仑", "波拿巴", "皇帝", "篡位者", "科西嘉食人魔"],
      bioByAct: [
        { minAct: 1, bio: "自厄尔巴岛登陆法兰西的传奇人物——在维尔福口中是“篡位者”，在诺瓦蒂埃口中则始终是“皇帝”。", rel: "令父子立场截然对立的时代风暴源头" },
        { minAct: 3, bio: "诺瓦蒂埃笃定预言他此刻已在奔赴格勒诺布尔路上，十日或十二日必抵里昂，二十日或二十五日必入巴黎，而朝廷派出的讨伐大军只会化作护送他凯旋的仪仗。", rel: "势不可挡一路北进、牵动全法命脉的传奇统帅" },
        { minAct: 5, bio: "正如诺瓦蒂埃所言：在巴黎叫“科西嘉食人魔”，在讷韦尔叫“篡位者”，在里昂已称“波拿巴”，在格勒诺布尔已尊为“皇帝”——维尔福返程途经里昂时，果然听闻波拿巴已进驻格勒诺布尔！", rel: "以阿尔科拉、马伦哥与奥斯特里茨之威滚雪球般北进的归来者" }
      ]
    },
    revolution_and_club: {
      kind: "lore", name: "大革命旧事与圣雅克街五十三号", en: "Revolution Past & 53 Rue Saint-Jacques",
      tier: "1793–1815年巴黎政治秘史", meta: "山岳派 · 罗伯斯庇尔 · 圣雅克街与塞纳河",
      portrait: null, badge: "🕯", aliases: ["山岳派", "干草车", "波尔多", "罗伯斯庇尔", "圣雅克街", "五十三号", "波拿巴党俱乐部", "塞纳河", "厄尔巴岛"],
      bioByAct: [
        { minAct: 1, bio: "1793年法国大革命恐怖时期，吉伦特派遭激进山岳派（Mountaineers）与罗伯斯庇尔清洗通缉；诺瓦蒂埃曾藏身干草车逃出巴黎、在波尔多平原躲过猎犬追捕。如今他在巴黎圣雅克街五十三号出任波拿巴党俱乐部副主席，正是筹划迎接厄尔巴岛归来的核心据点。", rel: "淬炼出诺瓦蒂埃铁血胆魄的革命往事与地下据点" }
      ]
    },
    imperial_march_route: {
      kind: "lore", name: "1815年南法进军沿线城镇", en: "1815 Inland March Cities",
      tier: "1815年3月军事地理", meta: "戛纳电报 · 格勒诺布尔 · 里昂 · 巴黎",
      portrait: null, badge: "🗺", aliases: ["格勒诺布尔", "里昂", "戛纳", "臂板电报", "城关"],
      bioByAct: [
        { minAct: 3, bio: "朝廷臂板电报在拿破仑登陆三天后仅草草报称“篡位者携数人登陆戛纳（Cannes），正遭追捕”；诺瓦蒂埃却洞若观火，指出沿途重镇格勒诺布尔（Grenoble）必将热情敞开城门，法国第二大城里昂（Lyons）亦将全城奔走相迎，直指京师巴黎。", rel: "维尔福以为的忠贞壁垒，在诺瓦蒂埃眼中全是凯旋通道" }
      ]
    },
    coq_heron_police: {
      kind: "lore", name: "雄鸡街拐角与荣誉军团红花结", en: "Rue Coq-Héron & Legion Rosette",
      tier: "1815年巴黎警务通缉线索", meta: "雄鸡街拐角 · 军官级红花结 · 宽檐帽与拐杖",
      portrait: null, badge: "🔎", aliases: ["雄鸡街", "荣誉军团", "红花结"],
      bioByAct: [
        { minAct: 4, bio: "巴黎警方仅知约见凯斯内尔将军的黑须蓝衣男子在雄鸡街（Rue Coq-Héron）拐角甩脱了跟踪——而扣眼上的荣誉军团军官级红花结、宽檐帽与黑拐杖正是最显眼的标记，逼得诺瓦蒂埃当场脱胎易容。", rel: "逼出诺瓦蒂埃当场剃须换装的致命通缉线索" }
      ]
    },
    imperial_echo_places: {
      kind: "lore", name: "讷韦尔、三大战役与比西街", en: "Nevers, Great Victories & Rue Bussy",
      tier: "1815年历史典故与巴黎左岸街巷", meta: "讷韦尔 · 圣路易 · 阿尔科拉/马伦哥/奥斯特里茨 · 比西街",
      portrait: null, badge: "🏛", aliases: ["讷韦尔", "圣路易", "阿尔科拉", "马伦哥", "奥斯特里茨", "比西街"],
      bioByAct: [
        { minAct: 5, bio: "讷韦尔（Nevers）位于里昂与巴黎之间；圣路易（法王路易九世）是波旁王室先祖；阿尔科拉（1796）、马伦哥（1800）与奥斯特里茨（1805）则是拿破仑最辉煌的三大胜仗。比西街（Rue Bussy）紧邻图尔农街，诺瓦蒂埃正是在该街口彻底甩脱街角密探视线。", rel: "浓缩法兰西王朝更迭与左岸脱险轨迹的经典坐标" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral: "沉静", amused: "冷哂", stern: "凛冽", disguised: "潇洒",
    charm: "沉着", panic: "惊悸"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "独立叙事声优 · 马德里旅馆密室", tier: "独立旁白",
      gender: "male", age: "沉稳中低音", ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，紧扣父子密室交锋、剃须易容与窗下脱险"
    },
    noirtier: {
      name: "诺瓦蒂埃", role: "50至52岁 · 圣雅克街俱乐部副主席", tier: "专属声优",
      gender: "male", age: "深沉威严铁血中低音", ring: "ring-narrator", ringColor: "#4a5d78", entityId: "noirtier",
      defaultPitch: 0.80, defaultRate: 0.88,
      sampleLine: "在政治里我们从不杀害一个人，我们只是搬开一块障碍，仅此而已。",
      voiceNote: "沿用第十一章固定铁血父亲声线，从容讽刺、刀锋凛冽而充满老派枭雄气度"
    },
    villefort: {
      name: "热拉尔·德·维尔福", role: "27岁 · 马赛代理国王检察官", tier: "专属声优",
      gender: "male", age: "清冷紧张野心男声", ring: "ring-narrator", ringColor: "#5c7ca8", entityId: "villefort",
      defaultPitch: 1.02, defaultRate: 0.96,
      sampleLine: "父亲，您这份冷静态度真叫我不寒而栗！",
      voiceNote: "沿用第六至十一章固定声线，在父亲强大气场压迫下由强撑镇定转为惊惧佩服"
    }
  },

  STAGE_ANCHORS: {
    bg_madrid_confrontation: {
      chars: {
        noirtier:  { x: 27, y: 64, w: 38, h: 52, label: "靠坐扶手椅谈笑论政、伸手拉铃的诺瓦蒂埃" },
        villefort: { x: 68, y: 54, w: 34, h: 52, label: "俯身一把攥住父亲手臂的维尔福" }
      },
      props: [
        { id: "bell_rope", x: 46, y: 40, w: 14, h: 16, label: "诺瓦蒂埃伸手欲拉却被儿子截住的铃绳", keywords: ["铃绳", "拉铃", "手臂", "刀叉", "拥戴", "金钱", "野心", "门栓", "热尔曼"] },
        { id: "breakfast_tray", x: 58, y: 60, w: 28, h: 12, label: "旅馆圆桌上分毫未动的银盘早餐", keywords: ["早餐", "吃饭", "烧", "密信", "厄尔巴", "皮夹", "枪毙", "婚礼", "二月二十八日"] },
        { id: "hat_cane", x: 87, y: 75, w: 18, h: 22, label: "椅上宽檐帽与墙角黑拐杖", keywords: ["宽檐帽", "拐杖", "圣雅克街", "五十三号", "塞纳河", "凯斯内尔", "障碍", "谋杀", "干草车"] },
        { id: "parlor_window", x: 80, y: 30, w: 26, h: 44, label: "望向巴黎晨光的图尔农街高窗", keywords: ["格勒诺布尔", "里昂", "巴黎", "戛纳", "电报", "城关", "车夫", "皇帝", "篡位者"] }
      ]
    },
    cg_noirtier_disguise: {
      chars: {
        noirtier:  { x: 47, y: 56, w: 32, h: 68, label: "剃光鬓须换装棕衣窄檐帽的诺瓦蒂埃" },
        villefort: { x: 81, y: 56, w: 26, h: 64, label: "既惊惧又暗生佩服的维尔福" }
      },
      props: [
        { id: "shaving_table", x: 24, y: 56, w: 24, h: 18, label: "摆满剃刀与肥皂碗的梳妆台", keywords: ["剃刀", "肥皂", "鬓须", "剃", "刮", "体貌", "雄鸡街", "警方"] },
        { id: "discarded_coat", x: 21, y: 78, w: 28, h: 22, label: "皮箱旁脱下的蓝色大礼服、红花结与黑领结", keywords: ["蓝色", "大礼服", "红花结", "黑领结", "皮箱", "旧物", "物件", "保管", "处理"] },
        { id: "oval_mirror", x: 15, y: 44, w: 18, h: 26, label: "映出脱胎换骨新容貌的椭圆梳妆镜", keywords: ["镜子", "发型", "窄檐", "彩色", "丝巾", "深棕色", "认不出", "救命"] },
        { id: "bamboo_switch", x: 52, y: 54, w: 22, h: 24, label: "替下黑拐杖的纤细竹手杖", keywords: ["竹手杖", "拐杖", "轻挥", "踱步", "潇洒", "乔装", "人情"] }
      ]
    },
    bg_rue_tournon_escape: {
      chars: {
        villefort: { x: 21, y: 58, w: 34, h: 68, label: "窗畔拨帘屏息张望的维尔福" },
        noirtier:  { x: 70, y: 59, w: 14, h: 18, label: "从容走过密探眼前的易容诺瓦蒂埃" }
      },
      props: [
        { id: "street_spies", x: 59, y: 53, w: 14, h: 14, label: "街角守候黑须蓝衣男子的阴森密探", keywords: ["密探", "街角", "汉子", "比西街", "食人魔", "篡位者", "格勒诺布尔", "里昂", "讷韦尔"] },
        { id: "burning_cane", x: 91, y: 86, w: 18, h: 22, label: "投入壁炉烈焰中焚毁的折断黑拐杖", keywords: ["壁炉", "拐杖", "烧毁", "折成", "圣路易", "阿尔科拉", "马伦哥", "奥斯特里茨"] },
        { id: "portmanteau_coat", x: 67, y: 85, w: 30, h: 20, label: "塞入皮箱底层的蓝色礼服与暗柜旧帽", keywords: ["皮箱", "暗柜", "宽檐帽", "旅行帽", "驿车", "后门", "马赛", "官位", "先知"] },
        { id: "paris_street", x: 65, y: 36, w: 30, h: 50, label: "图尔农街通往比西街的巴黎晨街", keywords: ["巴黎", "窗帘", "法兰西", "雄鹰", "滚雪球", "复辟", "下榻", "希冀"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "插栓防密 · 圣雅克街五十三号" },
    { id: 2, label: "第二幕", title: "政治无谋杀 · 只搬开障碍" },
    { id: 3, label: "第三幕", title: "进京时间表 · 拥戴胜金钱" },
    { id: 4, label: "第四幕", title: "体貌告警 · 剃须易容脱胎" },
    { id: 5, label: "第五幕", title: "食人魔至皇帝 · 焚杖南归" }
  ],

  SCRIPT: [
    /* ==================== ACT 1: 插栓防偷听 · 圣雅克街五十三号与焚信交锋 ==================== */
    {
      id: "c12_01", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 图尔农街马德里旅馆套房", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "门才刚关上，诺瓦蒂埃却猛地重新拉开门",
      text: "诺瓦蒂埃目送男仆关门后忽猛拉房门，撞见前厅偷听的热尔曼仓皇退开；遂连插前厅与卧室两道门栓！",
      callback: {
        fromLabel: "承接 · 第十一章第5幕",
        title: "父亲无视礼数径直推门，维尔福屏退惊愕男仆",
        quote: "“哈，见鬼（pardieu）！”那位我们业已两度描绘过容貌的来人径直推门步入，“讲这么多繁文缛节干什么？难道马赛的规矩是让儿子把老子晾在前厅干等吗？”",
        note: "门栓落下的一刻，这对政见水火不容的父子彻底隔绝外界，生死博弈正式开场。"
      },
      covers: ["F12_01"], sourceIdx: 0,
      unlockChars: ["germain"]
    },
    {
      id: "c12_02", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 意味深长地伸出手", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "伸出手打量惊愕的儿子，眼里藏着戏谑",
      text: "好了，我亲爱的热拉尔——您知道吗，您瞧着好像不大高兴见到我呀？",
      covers: ["F12_01", "F12_02"], sourceIdx: 0
    },
    {
      id: "c12_03", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 强作惊喜与父亲反讽婚期", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "勉强压下惊惶，急忙用客套话敷衍",
      text: "亲爱的父亲，恰恰相反，我高兴极了！只是实在太没料到您会登门，一时有些不知所措。",
      covers: ["F12_02"], sourceIdx: 0
    },
    {
      id: "c12_04", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 二月二十八日婚期却于三月三日现身巴黎", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "施施然落座，反手刺破儿子的谎话",
      text: "这话我倒能原样回敬您：您才通知我二月二十八日举行婚礼，转眼三月三日倒冒头出现在巴黎了！",
      covers: ["F12_02"], sourceIdx: 0
    },
    {
      id: "c12_05", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 挪近身侧声称专程救父", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "压低嗓音挪近，抢占道义高地",
      text: "父亲，您别抱怨！我正是为您而来——我这一趟行程将救您一命！",
      covers: ["F12_02"], sourceIdx: 0
    },
    {
      id: "c12_06", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 舒展靠椅，静听好戏", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "舒舒服服往椅背上一靠，兴味盎然",
      text: "哦，当真！快把前因后果都讲给我听听，这准定精彩极了。",
      covers: ["F12_02"], sourceIdx: 0
    },
    {
      id: "c12_07", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 试探圣雅克街俱乐部", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "紧盯父亲双眼，抛出第一枚重锤",
      text: "父亲，您听说过圣雅克街上有一家波拿巴党俱乐部吧？",
      covers: ["F12_03"], sourceIdx: 0
    },
    {
      id: "c12_08", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 五十三号，正是副主席", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "neutral", tone: "眼都不眨脱口而出，彻底震住维尔福",
      text: "五十三号；没错，我是那儿的副主席。挨过山岳派通缉、干草车出逃、波尔多躲罗伯斯庇尔猎犬，早惯了！",
      covers: ["F12_03"], sourceIdx: 0,
      unlockRel: "rel_club_vp",
      unlockNote: "note_girondin_noirtier"
    },
    {
      id: "c12_09", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 不寒而栗：将军陈尸塞纳河", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "声音发颤，抖出凯斯内尔遇害内情",
      text: "父亲，您这冷静真叫我不寒而栗！他们诱凯斯内尔将军晚九点离府赴会，次日他便陈尸塞纳河中！",
      covers: ["F12_03", "F12_04"], sourceIdx: 0,
      unlockChars: ["quesnel"]
    },
    {
      id: "c12_10", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 国王亲口告知", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "闻听“国王亲自告诉我的”，反手回敬一则大戏",
      text: "国王亲自给你讲的这出好戏？好吧，作为回礼，我也给你讲另一则故事——你已经听说皇帝登陆了吧？",
      covers: ["F12_04"], sourceIdx: 0,
      unlockChars: ["louis18", "napoleon"]
    },
    {
      id: "c12_11", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 哀求小声，自承三天前便知", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "急忙压手求父亲压低“皇帝”二字",
      text: "小声点父亲，求您了！我比您知道得还早——三天前我就从马赛乘驿车日夜兼程赶往巴黎了！",
      covers: ["F12_04"], sourceIdx: 0
    },
    {
      id: "c12_12", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 三天前尚未登陆，何以得知", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "stern", tone: "敏锐抓住时间破绽，步步紧逼",
      text: "三天前？你疯了吧！三天前皇帝根本还没登陆呢——你究竟是怎么知道他意图的？",
      covers: ["F12_05"], sourceIdx: 0
    },
    {
      id: "c12_13", act: 1, type: "ECHO_CHOICE", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 是否向父亲和盘托出厄尔巴密信", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "目光沉冷，在隐瞒与卖恩之间瞬间权衡",
      text: "（暗忖）父亲追问我三天前从何得知登陆图谋！我该坦白搜获并烧毁了寄给他的厄尔巴岛密信吗？",
      covers: ["F12_05"], sourceIdx: 0,
      choice: {
        eyebrow: "命运回响 · 卖恩求功抑或继续隐瞒",
        title: "面对步步紧逼的铁腕生父，维尔福会坦白烧毁了寄给诺瓦蒂埃的厄尔巴岛密信，还是继续照搬御前那套“无名党羽”说辞？",
        desc: "在马赛壁炉烧掉的密信，此刻成了向生父示好与居功的唯一筹码。进入原著的父子摊牌，或推演隐瞒到底的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】坦白自马赛信使皮夹搜获寄给父亲的厄尔巴岛密信并已烧毁",
            sub: "直陈那封信若落入旁人手中父亲早已遭枪毙，以此证明自己护父有功",
            covers: ["F12_05"]
          },
          {
            isCanon: false,
            label: "【假如推演】矢口否认见过寄给父亲的信，谎称仅从港口水手口中截获风声",
            sub: "推演若向耳目遍布的老革命家撒谎，会被怎样一语戳破",
            echoBeats: [
              { speaker: "villefort", emotion: "neutral", text: "我在马赛截住一名水手，只是口头风声，并未牵涉任何寄给巴黎的信件。" },
              { speaker: "noirtier", emotion: "amused", text: "三天前皇帝根本还没登陆，哪来的港口水手风声？若非截获了厄尔巴岛密信，装傻可骗不过老子！" },
              { speaker: "narrator", emotion: "neutral", text: "——回响收束：深知瞒不过父亲毒眼，正史里维尔福干脆亮出密信以表“救父之功”。" }
            ]
          }
        ]
      }
    },
    {
      id: "c12_14", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 自信使皮夹搜出寄父密信", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "字字刻意加重“救命恩情”的分量",
      text: "靠一封从厄尔巴岛寄给您的信！我从信使皮夹里搜出来的——若落旁人手里，您此刻早被枪毙了！",
      covers: ["F12_05"], sourceIdx: 0
    },
    {
      id: "c12_15", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 大笑讥讽“枪毙”与追问信下落", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "放声大笑，洞若观火直问信去了哪儿",
      text: "哈哈，复辟王朝这么快就学帝国枪毙人啦？那封信眼下在哪儿？料你绝不会让它从指缝溜走！",
      covers: ["F12_05"], sourceIdx: 0
    },
    {
      id: "c12_16", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 烧毁密信唯恐留半片残纸", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "挺直胸膛，摆出大义护父的姿态",
      text: "我把它烧了，唯恐留下哪怕半片残纸；因为那封信势必会招致对您的定罪！",
      callback: {
        fromLabel: "呼应 · 第七章第6幕",
        title: "马赛司法书房壁炉中化灰的那封致命密信",
        quote: "“你看，”他继续说着，目光瞥向壁炉铁栅——几片烧焦的残纸正借着火苗微微飞舞，“信已经彻底烧毁了，世上唯有你我二人知道它的存在……”",
        note: "同一场壁炉焚信：在爱德蒙面前，维尔福演成“救你脱罪”；在父亲面前，又顺手演成“毁证救父”！"
      },
      covers: ["F12_06"], sourceIdx: 0
    },
    {
      id: "c12_17", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 一语戳穿“以及毁掉你的锦绣前程”", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "似笑非笑戳穿儿子冠冕堂皇的孝心面具",
      text: "以及毁掉你的锦绣前程——这我完全理解！不过只要有你护着我，我自然高枕无忧。",
      subtext: {
        label: "掀开面具 · 父子心照不宣的利己真相",
        text: "维尔福把焚信包装成一片孝心，老狐狸诺瓦蒂埃却一眼看透：儿子真正急着烧掉的，是足以断送“马赛代理检察官”大好仕途的家族污点！"
      },
      covers: ["F12_06"], sourceIdx: 0,
      unlockRel: "rel_letter_burnt"
    },
    {
      id: "c12_18", act: 1, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · “我这是在救您！”", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "被戳中心事反生激愤，切入致命主题",
      text: "我做的远不止护着您，先生——我这是在救您！警方已经盯上圣雅克街俱乐部的踪迹了！",
      covers: ["F12_06", "F12_07"], sourceIdx: 0
    },

    /* ==================== ACT 2: 政治上没有谋杀，只有搬开障碍 ==================== */
    {
      id: "c12_19", act: 2, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 嘲讽警方“已盯上踪迹”套话", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "听维尔福称警方已盯上踪迹，哂笑官场老套",
      text: "警方一筹莫展时总说“已盯上踪迹”，政府便耐心等着他们有朝一日灰溜溜来报“踪迹跟丢了”！",
      covers: ["F12_07"], sourceIdx: 1
    },
    {
      id: "c12_20", act: 2, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 一月份无人游塞纳河，国王定性谋杀", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "驳斥投河溺毙狡辩，抬出国王定性",
      text: "可他们捞出了尸体！将军绝非绝望投河，一月更无人去塞纳河游泳——国王亲自定性这是谋杀！",
      covers: ["F12_07"], sourceIdx: 1
    },
    {
      id: "c12_21", act: 2, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 震耳发聩：政治上从来没有谋杀", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "stern", tone: "收敛笑意，吐出浸满血火的冷酷政治信条",
      text: "国王？我还以为他够通达哲理，懂政治上原无谋杀！在政治里没有人只有理念，没有感情只有利害！",
      covers: ["F12_08"], sourceIdx: 1
    },
    {
      id: "c12_22", act: 2, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · “我们只是搬开一块障碍”", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "stern", tone: "一字一顿，宛如冷铁砸落桌面",
      text: "在政治里，我们从不杀害一个人——我们只是搬开一块障碍，仅此而已！",
      covers: ["F12_08"], sourceIdx: 1
    },
    {
      id: "c12_23", act: 2, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 亲口还原凯斯内尔赴会内幕", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "neutral", tone: "不紧不慢道出当晚圣雅克街真实经过",
      text: "厄尔巴岛举荐了凯斯内尔，同党邀他赴圣雅克街听完全盘登陆计划，他听罢竟答称自己是个保王党！",
      covers: ["F12_09"], sourceIdx: 1
    },
    {
      id: "c12_24", act: 2, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 勉强起誓、完全自由离去却“迷了路”", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "语带森然反讽，轻描淡写抹过致命尾声",
      text: "众人逼他起誓保密，他发誓神情勉强到简直挑衅上天；饶是如此大家仍放他自由离去——只是他迷了路！",
      subtext: {
        label: "掀开面具 · 冰冷无痕的政治暗语",
        text: "“放他完全自由离去，只是离开后迷了路”——诺瓦蒂埃连承认都不留把柄，只用一句冷到骨髓的黑色幽默，把一桩精准灭口说成顺理成章。"
      },
      covers: ["F12_09"], sourceIdx: 1
    },
    {
      id: "c12_25", act: 2, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 反诘维尔福当年砍波拿巴党人头", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "stern", tone: "锋芒陡转，直刺儿子保王检察官的双手",
      text: "当年你作为保王党砍我方同志人头时，我可曾骂你谋杀？我只说：这一局你赢了，明天说不定轮到我们！",
      covers: ["F12_09"], sourceIdx: 1,
      unlockRel: "rel_no_murder"
    },

    /* ==================== ACT 3: 格勒诺布尔、里昂与巴黎 · 拥戴胜过金钱 ==================== */
    {
      id: "c12_26", act: 3, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 警告“像野兽般被围捕”", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "色厉内荏，拿朝廷大军威吓父亲",
      text: "父亲当心，轮到我们时必横扫一切！您指望篡位者？他进腹地不到两法里就会像野兽被围堵擒获！",
      covers: ["F12_10"], sourceIdx: 2
    },
    {
      id: "c12_27", act: 3, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 精确到日的北进时间表", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "neutral", tone: "稳如泰山，报出震碎保王幻梦的精确日程",
      text: "我亲爱的伙计，皇帝此刻已在赴格勒诺布尔路上；十日或十二日他便抵里昂，二十日或二十五日进巴黎！",
      covers: ["F12_10"], sourceIdx: 2
    },
    {
      id: "c12_28", act: 3, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 人民揭竿、大军讨伐的唇枪舌剑", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "急声反驳，声音已显出一丝慌乱",
      text: "人民会揭竿而起的！他身边只有一小撮人马，朝廷会派出大军去讨伐他！",
      covers: ["F12_11"], sourceIdx: 2
    },
    {
      id: "c12_29", act: 3, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · “夹道欢迎”与“护送进京”", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "句句借力打力，笑得辛辣透骨",
      text: "没错——人民揭竿去夹道欢迎他，大军派去护送他凯旋进京！热拉尔，你简直还是个孩子！",
      covers: ["F12_11"], sourceIdx: 2
    },
    {
      id: "c12_30", act: 3, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 嘲讽三日后才传回的戛纳电报", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "模仿臂板电报官腔，嘲笑一路追到巴黎不放一枪",
      text: "臂板电报三天后报句“篡位者携数人登陆戛纳，正遭追捕”就以为灵通？他们追到巴黎都不会扣一下扳机！",
      covers: ["F12_11"], sourceIdx: 2
    },
    {
      id: "c12_31", act: 3, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 格勒诺布尔与里昂真是壁垒吗", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "死守最后两座重镇的幻想",
      text: "格勒诺布尔和里昂都是忠贞之城，定会筑起一道他无法逾越的壁垒！",
      covers: ["F12_12"], sourceIdx: 2
    },
    {
      id: "c12_32", act: 3, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 抛铁证：进巴黎城关半小时即知", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "stern", tone: "一击摧毁儿子全部自信，亮出惊人耳目",
      text: "格勒诺布尔必热情开门，里昂全城奔走相迎！你想看铁证？你刚过巴黎城关不到半小时，我就知道你到了！",
      covers: ["F12_12"], sourceIdx: 2
    },
    {
      id: "c12_33", act: 3, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 仅告诉车夫的地址，卡着早餐登门", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "步步紧压，最后淡然要副刀叉共餐",
      text: "你只把地址告诉了车夫，可我照样拿到了地址，卡着你坐下用早餐的当口进来！拉铃再要副刀叉，咱们同吃！",
      covers: ["F12_12"], sourceIdx: 2
    },
    {
      id: "c12_34", act: 3, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 惊愕承认耳目灵通", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "彻底被父亲的地下情报网震慑",
      text: "当真如此！您的消息果然灵通得惊人……",
      covers: ["F12_13"], sourceIdx: 2
    },
    {
      id: "c12_35", act: 3, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 金钱手段 vs 赤诚拥戴", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "点破权力本质，顺手嘲讽“拥戴”二字",
      text: "简单得很：你们当权者只靠金钱买手段，我们翘首以待者靠赤诚拥戴——那正是满怀希望的野心的雅称！",
      covers: ["F12_13"], sourceIdx: 2
    },
    {
      id: "c12_36", act: 3, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 伸手拉铃绳，维尔福一把攥臂", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "父亲伸手欲拉铃绳传仆，儿子骤然暴起拦住",
      text: "诺瓦蒂埃伸手去拉铃绳准备传唤男仆，维尔福猛地俯身一把攥住了父亲的手臂！",
      covers: ["F12_13"], sourceIdx: 2,
      unlockRel: "rel_march_schedule",
      unlockNote: "note_grenoble_lyons"
    },
    {
      id: "c12_37", act: 3, type: "INSPECT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 马德里旅馆父子密谈四处细节勘查", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "两代政客隔桌交锋，一绳一帽皆系生死",
      text: "维尔福一把攥住父亲伸向铃绳的手臂。请点击画面中四处关键细节，细察这场刀光暗藏的父子博弈。",
      sourceIdx: 2,
      hotspots: [
        {
          id: "hs_c12_bellrope", x: 46, y: 40,
          tag: "金穗铃绳", title: "攥臂截铃 · 危急关头最后一句",
          body: "诺瓦蒂埃既知儿子行踪便欲拉铃添一副刀叉共进早餐，维尔福却一把死死攥住父亲手臂——一旦热尔曼推门撞见这身装束，便再难挽回。",
          quote: "“说着，维尔福的父亲伸手去拉铃绳，准备传唤儿子迟迟没叫的男仆。维尔福一把攥住了他的手臂。”",
          unlockClue: "攥臂截住铃绳",
          covers: ["F12_13"]
        },
        {
          id: "hs_c12_noirtier", x: 27, y: 62,
          tag: "红花结礼服", title: "五十三号副主席 · 政治只搬障碍",
          body: "身着扣到下巴蓝色大礼服、佩荣誉军团红花结的诺瓦蒂埃靠坐红绒扶手椅，坦言圣雅克街五十三号身份与“政治上没有谋杀，只有搬开障碍”的铁律。",
          quote: "“五十三号；没错，我是那儿的副主席。”",
          unlockClue: "圣雅克街五十三号副主席",
          covers: ["F12_03", "F12_08"]
        },
        {
          id: "hs_c12_tray", x: 58, y: 60,
          tag: "未动早餐", title: "半小时城关眼线 · 准点堵门",
          body: "维尔福进巴黎城关不到半小时、仅把马德里旅馆地址告诉车夫，诺瓦蒂埃的地下耳目便精准锁定了他刚要动叉用早餐的瞬间。",
          quote: "“你只把落脚地址告诉了车夫，可我照样拿到了你的地址，铁证便是我卡着你正要坐下用餐的当口推门进来。”",
          unlockClue: "半小时锁定旅馆地址",
          covers: ["F12_12"]
        },
        {
          id: "hs_c12_window", x: 80, y: 32,
          tag: "图尔农街高窗", title: "格勒诺布尔与里昂 · 凯旋通道",
          body: "维尔福以为格勒诺布尔与里昂是保王党不可逾越的忠贞壁垒，诺瓦蒂埃却笃定预言两城必将热情开门奔走相迎，皇帝将于二十至二十五日进驻巴黎。",
          quote: "“格勒诺布尔会满怀热忱地向他敞开城门——整个里昂都会奔走相迎。”",
          unlockClue: "格勒诺布尔与里昂预言",
          covers: ["F12_10", "F12_12"]
        }
      ]
    },

    /* ==================== ACT 4: 体貌告警 · 刮去胡须易容脱胎 ==================== */
    {
      id: "c12_38", act: 4, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 容我再说最后一句", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "紧攥父臂，吐出全章最致命的一句警报",
      text: "等等父亲，再听一句！无论保王党警方多蠢笨，他们终究掌握了凯斯内尔失踪当日上门者的体貌特征！",
      covers: ["F12_14"], sourceIdx: 3
    },
    {
      id: "c12_39", act: 4, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 逐字报出全套通缉特征", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "一字一句敲醒泰然自若的老父亲",
      text: "黝黑肤色、黑发黑眉黑鬓须、紧扣蓝色大礼服、荣誉军团军官红花结、宽檐帽与拐杖——前两日雄鸡街跟丢！",
      callback: {
        fromLabel: "呼应 · 第十一章第3幕",
        title: "当德雷男爵在杜伊勒里宫宣读的男仆供述",
        quote: "“……身穿一件扣到下巴的蓝色大礼服，扣眼里别着荣誉军团军官级红花结。昨天密探盯上了一个与这番描述丝毫不差的男子，却在朱西耶纳街（Rue de la Jussienne）与雄鸡街（Rue Coq-Héron）拐角跟丢了。”",
        note: "方才令维尔福双腿发软急扶椅背的通缉画像，此刻终于原封不动送到了当事人耳边。"
      },
      covers: ["F12_14"], sourceIdx: 3
    },
    {
      id: "c12_40", act: 4, type: "BEAT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 嘲讽饭桶警方，却即刻决断改容", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "环顾四周笑意未减，瞬间拿定脱身奇招",
      text: "早说过你们警方饭桶透顶！不过诚然，倘若此人有所防备——他势必要在外貌装束上稍作几处改动咯！",
      covers: ["F12_14", "F12_15"], sourceIdx: 3
    },
    {
      id: "c12_41", act: 4, type: "DOCUMENT_INSPECT", stage: "bg_madrid_confrontation", cam: "cam-wide",
      location: "1815.3.3 · 巴黎警务部通缉体貌与戛纳急电核验", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "一纸急电笑柄与一纸精准通缉，构成眼下全部险局",
      text: "父子谈及的两份官方密件——戛纳电报与凯斯内尔案通缉特征——正决定父亲生死。请点查三处关键条目。",
      covers: ["F12_11", "F12_14"], sourceIdx: 3,
      document: {
        eyebrow: "✉️ 证物亲检 · 1815年3月3日巴黎警务部查缉急件与南方臂板电报抄件",
        title: "巴黎警务部查缉密令 · 圣雅克街案疑凶体貌与南方电报抄录",
        subtitle: "点击公文上带暗红虚线标记的 3 处关键条目，对照警方盲区与直指诺瓦蒂埃的致命线索",
        envelope: "巴黎警务部机要署密发 · 1815年3月3日签发各辖区警监",
        dateLine: "巴黎 · 1815年3月3日",
        salutation: "各辖区警监台鉴：奉本部急谕，兹将南方臂板电报官定口径及圣雅克街凯斯内尔将军命案疑凶查缉体貌一并密传于下：",
        handwritingStyle: "formal-serif",
        waxSeal: "缉",
        paragraphs: [
          [
            "据南方臂板电报传抵本部之最新官方简报称：",
            { markId: "m_c12_cannes", text: "“篡位者携数人登陆戛纳，正遭追捕。”" },
            "各地署衙均应依此口径严守秩序，勿生谣诼。"
          ],
          [
            "另据凯斯内尔将军府男仆供述，将军失踪当日上午登门相约之可疑男子体貌特征详录如下：",
            { markId: "m_c12_desc", text: "肤色黝黑；黑发、黑眉、黑鬓须；身穿扣到下巴的蓝色大礼服，扣眼别荣誉军团军官级红花结；头戴宽檐帽，手拄拐杖。" }
          ],
          [
            "本部特勤人员原已盯上相貌吻合之目标，惜",
            { markId: "m_c12_lost", text: "昨日追踪至雄鸡街拐角时将此人跟丢；兹令各区巡查署即刻据上述体貌全城加紧搜寻，一经发现迅即缉拿禀报。" }
          ]
        ],
        enExcerpt: "“Dark complexion; hair, eyebrows, and whiskers black; blue frock-coat, buttoned up to the chin; rosette of an officer of the Legion of Honor in his button-hole; a hat with wide brim, and a cane.”",
        marks: [
          {
            id: "m_c12_cannes",
            label: "盲区 ① · 登陆三日后才传回的“戛纳正遭追捕”电报",
            tag: "官场自欺",
            body: "诺瓦蒂埃辛辣讽刺保王党朝廷凭这句空洞电报就自以为灵通，却浑然不知皇帝已在赴格勒诺布尔路上，朝廷大军追到巴黎都不会扣一下扳机。",
            quote: "“你以为自己消息灵通了，因为臂板电报在登陆三天后告诉你一句‘篡位者携数人登陆戛纳，正遭追捕’。”",
            unlockClue: "戛纳电报与进京日程",
            covers: ["F12_11"]
          },
          {
            id: "m_c12_desc",
            label: "致命 ② · 黑鬓须、紧扣蓝礼服、红花结、宽檐帽与拐杖",
            tag: "全套特征",
            body: "从脸上的浓黑鬓须、扣到下巴的蓝色大礼服和军官红花结，到宽檐帽与拐杖，警方几乎把诺瓦蒂埃从头到脚画了个丝毫不差。",
            quote: "“肤色黝黑；黑发、黑眉、黑鬓须；身穿扣到下巴的蓝色大礼服，扣眼别着荣誉军团军官级红花结；戴一顶宽檐帽，手拄拐杖。”",
            unlockClue: "警方全套通缉体貌",
            covers: ["F12_14"]
          },
          {
            id: "m_c12_lost",
            label: "险情 ③ · 雄鸡街拐角跟丢，全城搜捕令已下发",
            tag: "迫在眉睫",
            body: "警方虽在雄鸡街拐角暂时跟丢目标，却已将黑鬓须、紧扣蓝色大礼服、荣誉军团红花结、宽檐帽与拐杖的全套体貌发往全城巡查——诺瓦蒂埃若不做改动，随时可能撞上缉捕网。",
            quote: "“因为昨天或是前天，密探在雄鸡街拐角把他跟丢了。”",
            unlockClue: "雄鸡街密探追捕网",
            covers: ["F12_14"]
          }
        ],
        doneButtonLabel: "收起密令 · 看父亲当场易容 ▶"
      }
    },
    {
      id: "c12_42", act: 4, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 挥剃刀稳剃惹祸黑鬓须", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "干脆利落起身脱衣，在梳妆桌前手起刀落",
      text: "他起身脱下蓝礼服与黑领结，赴梳妆桌抹皂挥剃刀稳剃惹祸鬓须！维尔福既惊惧又暗生佩服地盯着他。",
      covers: ["F12_15"], sourceIdx: 3
    },
    {
      id: "c12_43", act: 4, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 换发型、彩巾、深棕斜裁外衣与窄檐帽", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "片刻之间从铁血参议员化身风度翩翩的绅士",
      text: "他换梳发型，取皮箱顶彩色丝巾、换穿儿子深棕色斜裁外衣，对镜戴上严丝合缝的窄檐礼帽！",
      covers: ["F12_16"], sourceIdx: 3
    },
    {
      id: "c12_44", act: 4, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 弃杖执竹手杖，潇洒踱步", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "连步态仪容都焕然一新，潇洒从容",
      text: "他将旧拐杖留于墙角，随手抄起纤细竹手杖轻挥两下，迈开标志性潇洒大步在房中踱了一圈！",
      covers: ["F12_16"], sourceIdx: 3
    },
    {
      id: "c12_45", act: 4, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · “你们警方还认得出我吗？”", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "disguised", tone: "转向惊呆的儿子，神态潇洒戏谑",
      text: "怎么样——你觉得你们的警方这会儿还认得出我吗？",
      covers: ["F12_16"], sourceIdx: 3
    },
    {
      id: "c12_46", act: 4, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 结巴应答并承接销毁旧物", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "惊呆结巴，旋即应承处理父留衣物",
      text: "认不出了，父亲——至少我希望认不出！留下的这一堆衣物物件，您尽管放心交给我妥善处理！",
      covers: ["F12_16"], sourceIdx: 3
    },
    {
      id: "c12_47", act: 4, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 承认真救一命，许诺日后报恩", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "disguised", tone: "罕见流露一丝真切认可，许下日后人情",
      text: "好好好，现在我倒相信你当真救了我一命！请放心，日后我定会投桃报李还你这份人情！",
      covers: ["F12_16"], sourceIdx: 3,
      unlockRel: "rel_disguise_done"
    },

    /* ==================== ACT 5: 食人魔与皇帝之喻 · 瞒过密探焚杖南归 ==================== */
    {
      id: "c12_48", act: 5, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 仍望父亲看走眼与“先知美名”", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "disguised", tone: "见儿子摇头不信，笑问愿否在御前搏先知之名",
      text: "还盼我看走眼？再见国王时想搏个先知美名吗——假使日后二次复辟，你届时便成了了不起的大人物！",
      covers: ["F12_17"], sourceIdx: 4
    },
    {
      id: "c12_49", act: 5, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 报凶信的先知不受待见", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "虽知宫廷忌讳，仍忍不住追问父亲高见",
      text: "报凶信的先知在宫廷里可不受待见，父亲——不过好吧，我该对国王说些什么呢？",
      covers: ["F12_17"], sourceIdx: 4
    },
    {
      id: "c12_50", act: 5, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 震世词锋：食人魔→篡位者→波拿巴→皇帝", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "disguised", tone: "字字如雷霆万钧，直击波旁王朝最痛处",
      text: "说：您在巴黎称作科西嘉食人魔、在讷韦尔称作篡位者的人，在里昂已称波拿巴，在格勒诺布尔已尊为皇帝！",
      covers: ["F12_17"], sourceIdx: 4
    },
    {
      id: "c12_51", act: 5, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 雄鹰挺进与滚雪球般的官兵", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "disguised", tone: "气势排山倒海，勾勒帝国复起之势",
      text: "他正像麾下雄鹰风驰电掣地挺进！您以为饥疲溃逃的官兵，正如滚雪球般越聚越多簇拥着他呼啸前行！",
      covers: ["F12_18"], sourceIdx: 4
    },
    {
      id: "c12_52", act: 5, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 圣路易子孙莫向三大战役统帅乞命", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "disguised", tone: "盛气凌人而带着古典史诗般的庄严讽刺",
      text: "把法兰西留给凭征服赢得它的人吧！圣路易子孙向阿尔科拉、马伦哥与奥斯特里茨统帅乞命，太失尊严！",
      covers: ["F12_18"], sourceIdx: 4
    },
    {
      id: "c12_53", act: 5, type: "ECHO_CHOICE", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 御前直言抑或静待父示", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "父亲这番千古预言掷地有声，究竟该不该转呈国王？",
      text: "（暗忖）父亲这番“食人魔至皇帝”的预言字字诛心！我真该折返杜伊勒里宫转呈陛下吗？",
      covers: ["F12_17", "F12_18"], sourceIdx: 4,
      choice: {
        eyebrow: "命运回响 · 御前搏先知抑或静待父示",
        title: "听完诺瓦蒂埃“食人魔→篡位者→波拿巴→皇帝”的惊世预言后，维尔福是该谨慎静候父亲真正的保身之策，还是冒险折返杜伊勒里宫直谏路易十八？",
        desc: "朝局天平摇摇欲坠，在御前充当报凶信的先知究竟是捷径还是死路？进入原著正史听父亲下文，或推演进宫直言的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】不敢轻举妄动，按捺焦灼静听老谋深算的父亲亮出真正忠告",
            sub: "深知报凶信的先知在宫廷最不受待见，且看父亲下一句究竟要交代何种自保之策",
            covers: ["F12_17", "F12_18"]
          },
          {
            isCanon: false,
            label: "【假如推演】当场向父亲表态折返杜伊勒里宫，把这番原话转呈陛下以搏先知之名",
            sub: "推演若向父亲坚持重返王宫直谏，诺瓦蒂埃会如何冷笑点破官场死穴",
            echoBeats: [
              { speaker: "villefort", emotion: "stern", text: "父亲，我这就折返杜伊勒里宫，把您这番原话转呈陛下，以搏来日先知之名！" },
              { speaker: "noirtier", emotion: "disguised", text: "傻孩子，报凶信的先知在惊惶的宫廷里只会先被斥作通敌，反倒两边不讨好！" },
              { speaker: "narrator", emotion: "neutral", text: "——回响收束：深谙乱世保身之道，正史里诺瓦蒂埃当即收起锋芒，亮出截然相反的忠告。" }
            ]
          }
        ]
      }
    },
    {
      id: "c12_54", act: 5, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 守口如瓶、夜入马赛走后门", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "disguised", tone: "语气转冷转实，交代最稳妥的保身之道",
      text: "抑或干脆别说！守口如瓶，速回马赛趁夜走后门进宅，安静隐秘别惹事——这回我们认得清敌人！",
      covers: ["F12_19"], sourceIdx: 4
    },
    {
      id: "c12_55", act: 5, type: "BEAT", stage: "cg_noirtier_disguise", cam: "cam-wide",
      location: "1815.3.3 · 保住官位与“天平再翻互救”之约", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "disguised", tone: "含笑留下最后一句亦父亦友的政治默契",
      text: "照办便保你官位！万一日后天平再翻把你抛高把我摔下，你正好第二次救我！下次住我家门下！",
      subtext: {
        label: "掀开面具 · 波旁与帝国双押注的豪门生存术",
        text: "一个站在帝国一边，一个留在波旁一边——诺瓦蒂埃微笑道破乱世政客家族最冷酷也最稳妥的法则：无论天平倒向哪一头，父子总有一人站在赢家那边互保！"
      },
      covers: ["F12_19"], sourceIdx: 4
    },
    {
      id: "c12_56", act: 5, type: "BEAT", stage: "bg_rue_tournon_escape", cam: "cam-wide",
      location: "1815.3.3 · 窗帘后屏息目送：大步走过街角密探", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "诺瓦蒂埃从容离房，街角果然蹲守着阴森密探",
      text: "诺瓦蒂埃从容离去。维尔福脸色惨白奔窗拨帘，见父亲镇定走过街角两三个守候黑须蓝衣帽者的阴森密探！",
      covers: ["F12_20"], sourceIdx: 4
    },
    {
      id: "c12_57", act: 5, type: "BEAT", stage: "bg_rue_tournon_escape", cam: "cam-wide",
      location: "1815.3.3 · 消失于比西街口、藏衣弃帽焚杖", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "待父亲脱险，立刻以最冷酷手法销毁全部物证",
      text: "直见父亲消失于比西街口，维尔福把蓝礼服黑领结塞皮箱底、宽檐帽扔暗柜，折断拐杖投入壁炉烧毁！",
      covers: ["F12_20"], sourceIdx: 4,
      unlockNote: "note_saint_louis_arcola"
    },
    {
      id: "c12_58", act: 5, type: "BEAT", stage: "bg_rue_tournon_escape", cam: "cam-wide",
      location: "1815.3.3 · 冷目堵问登车，里昂闻讯返马赛", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "一场巴黎奇遇化作一路南归的野心与惊恐",
      text: "他严厉一瞥堵回男仆疑问，结账登车南返；途经里昂闻波拿巴已入格勒诺布尔，怀希冀惊恐回马赛。",
      subtext: {
        label: "掀开面具 · 预言成真瞬间的震骇",
        text: "在巴黎还嗤之以鼻的“忠贞壁垒格勒诺布尔”，维尔福刚走到里昂就听见城门已开——父亲的铁血洞察一字不差地砸在了现实里。"
      },
      covers: ["F12_20"], sourceIdx: 4
    },
    {
      id: "c12_59", act: 5, type: "DEDUCE", stage: "bg_rue_tournon_escape", cam: "cam-wide",
      location: "第十二章终幕 · 焚杖无痕、山雨欲来", pov: "读者洞察",
      speaker: "narrator", emotion: "neutral", tone: "壁炉余烬未冷，法兰西的政治天平正在轰然倾斜",
      text: "壁炉里旧拐杖化为灰烬，马车滚滚南归。这对互为政敌的父子，刚在生死边缘缔结了怎样的无声同盟？",
      covers: ["F12_20"], sourceIdx: 4,
      deduce: {
        mode: "contradict",
        unlockRel: "rel_escape_bussy",
        eyebrow: "章末洞察推理 · 透视豪门双保险",
        title: "原著对质：指出暴露父子“双保险同盟”最讽刺的一句",
        desc: "前脚刚在国王面前领授军官勋章、高呼“横扫波拿巴党”的维尔福，在旅馆套房里如何与通缉犯生父达成默契？请点选最自相矛盾的一句：",
        clues: ["圣雅克街五十三号副主席", "戛纳电报与进京日程", "警方全套通缉体貌"],
        transcriptHeader: "1815.3 巴黎图尔农街马德里旅馆 · 父子密谈实录（点击最暴露表里不一的一句）",
        clauses: [
          {
            speakerLabel: "诺瓦蒂埃 · 坦承情报网",
            text: "“你只把地址告诉了车夫，可我照样拿到了地址，卡着你坐下用早餐的当口进来！拉铃再要副刀叉，咱们同吃！”",
            isContradiction: false,
            feedback: "诺瓦蒂埃毫不掩饰波拿巴党耳目灵通，坦荡得令维尔福震骇，并无口是心非。"
          },
          {
            speakerLabel: "德·维尔福 · 御前保王新贵亲手毁证",
            text: "“认不出了，父亲——至少我希望认不出！留下的这一堆衣物物件，您尽管放心交给我妥善处理！”",
            isContradiction: true,
            feedback: "一语破的！胸前刚佩戴路易十八御赐勋章、口口声声要“横扫波拿巴党”的波旁检察官，转眼便亲手掩护警方通缉的亲父剃须易容、把旧衣拐杖投入壁炉焚毁，并默许了父子分押两边的政治互保同盟——乱世豪门的虚伪与冷血尽在此句！"
          },
          {
            speakerLabel: "诺瓦蒂埃 · 剖白政治法则",
            text: "“当年你作为保王党砍我方同志人头时，我可曾骂你谋杀？我只说：这一局你赢了，明天说不定轮到我们！”",
            isContradiction: false,
            feedback: "诺瓦蒂埃赤裸裸地道出了复辟年代冷酷的政治法则，丝毫不装腔作势。"
          },
          {
            speakerLabel: "诺瓦蒂埃 · 拆穿电报虚弱",
            text: "“臂板电报三天后报句‘篡位者携数人登陆戛纳，正遭追捕’就以为灵通？他们追到巴黎都不会扣一下扳机！”",
            isContradiction: false,
            feedback: "诺瓦蒂埃一眼戳穿波旁宫廷的盲目乐观，判断犀利而坦白。"
          }
        ],
        successFeedback: "完全正确！这就是大仲马笔下最冷峻透彻的政治讽刺：政见截然相反的父子，在血缘与利害交织下竟结成最稳固的“双保险同盟”——而此刻，被遗忘在伊夫堡地牢里的爱德蒙，却即将迎来越发绝望的百日王朝！",
        options: [
          {
            correct: false,
            label: "A. 维尔福被父亲的演说彻底感化，决定当场弃官加入圣雅克街五十三号迎接拿破仑",
            feedback: "不对！维尔福始终没有改换信仰，他甚至临别还希望父亲看走眼；他救父亲并销毁衣物，既有父子自保，更是为了保住自己的政治前程。"
          },
          {
            correct: true,
            label: "B. 维尔福烧信告警既是护父更是自保前程；老谋深算的诺瓦蒂埃也顺水推舟，以自己保住儿子在帝国的官位、换取日后若政治天平再度翻转时儿子能第二次相救——乱世豪门借分押两边立于不败",
            feedback: "完全正确！这就是大仲马笔下最冷峻透彻的政治讽刺：政见截然相反的父子，在血缘与利害交织下竟结成最稳固的“双保险同盟”——而此刻，被遗忘在伊夫堡地牢里的爱德蒙，却即将迎来越发绝望的百日王朝！"
          },
          {
            correct: false,
            label: "C. 诺瓦蒂埃压根不知道凯斯内尔将军是谁，只是误以为警方抓错了人所以剃掉胡须",
            feedback: "不对！诺瓦蒂埃亲口承认自己是圣雅克街五十三号副主席，还坦然道出“在政治里没有谋杀，只是搬开一块障碍”，他比谁都清楚警方通缉的正是在雄鸡街跟丢的自己。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_hotel_madrid_1815",
      title: "1815年巴黎图尔农街与马德里旅馆",
      body: "图尔农街（Rue de Tournon）位于巴黎左岸卢森堡宫北侧，1815年春波旁复辟王朝时期云集显贵宅邸与官绅旅舍，马德里旅馆即坐落于此。第十一章结尾，刚从杜伊勒里宫领受荣誉军团十字勋章归来的维尔福正在套房静候早餐，生父诺瓦蒂埃却不顾男仆热尔曼拦阻径直推门步入。"
    },
    {
      id: "note_girondin_noirtier",
      title: "1793年吉伦特派与大革命往事",
      body: "1793年法国大革命期间，国民公会内温和共和派“吉伦特派（Girondins）”遭激进“山岳派（Mountaineers）”与罗伯斯庇尔清洗通缉，多名吉伦特领袖曾逃往大本营波尔多（Bordeaux）一带躲避追捕。诺瓦蒂埃正是历经干草车出逃与波尔多猎犬追捕淬炼出的老革命家，后来又出任拿破仑帝国参议员，因此面对波旁复辟王朝的警方追捕丝毫不乱。"
    },
    {
      id: "note_grenoble_lyons",
      title: "1815年戛纳电报与格勒诺布尔—里昂北进要道",
      body: "1815年3月1日拿破仑于胡安湾（紧邻戛纳 Cannes）登陆后，巴黎官方臂板电报直至三天后才传回“篡位者携数人登陆戛纳，正遭追捕”一句简报。由南法沿阿尔卑斯山谷北上巴黎，格勒诺布尔（Grenoble）与法国第二大城里昂（Lyons）正是必经咽喉要道——波旁朝廷视为忠贞壁垒，诺瓦蒂埃却笃定它们必将开门相迎。"
    },
    {
      id: "note_saint_louis_arcola",
      title: "圣路易先祖、三大战役典故与左岸街巷",
      body: "“圣路易（Saint Louis）”指13世纪贤君法王路易九世，是波旁王朝尊奉的先祖；阿尔科拉（Arcola，1796）、马伦哥（Marengo，1800）与奥斯特里茨（Austerlitz，1805）则是拿破仑生涯中最具传奇色彩的三大胜仗。比西街（Rue Bussy）位于巴黎左岸，距图尔农街马德里旅馆仅咫尺之遥，易容后的诺瓦蒂埃正是在此彻底摆脱街角密探视线。"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段：插栓撞退偷听热尔曼、圣雅克街五十三号与焚信交锋",
      cn: "诺瓦蒂埃目送男仆退出关门后猛然再拉开门，撞见前厅偷听的热尔曼仓皇退开，遂亲手插上前厅与卧室两道门栓才向惊愕的维尔福伸手。诺瓦蒂埃笑讽儿子“通知二月二十八日结婚、三月三日倒冒头巴黎”，维尔福挪近声称专程救父。刚提圣雅克街波拿巴党俱乐部，诺瓦蒂埃便淡然报出“五十三号；没错，我是那儿的副主席”，自称挨过山岳派通缉、干草车逃出巴黎、波尔多躲罗伯斯庇尔猎犬早见怪不怪。维尔福抖出凯斯内尔将军晚九点离府赴会、次日陈尸塞纳河且系国王亲告，诺瓦蒂埃以“皇帝登陆”回礼；维尔福哀求小声，坦白三天前自信使皮夹搜获厄尔巴岛寄父密信并已烧毁防留残纸。诺瓦蒂埃大笑讥讽“枪毙”之说，一针见血戳穿烧信也是为了“毁掉你的锦绣前程”，维尔福则坚称“我这是在救您”。",
      en: "M. Noirtier… opened the door again… as appeared from the rapid retreat of Germain… “No. 53; yes, I am vice-president.” … “By a letter addressed to you from the Island of Elba… I burnt it, for fear that even a fragment should remain…” “And the destruction of your future prospects,” replied Noirtier… “I do better than that, sir—I save you.”"
    },
    {
      act: 2, title: "第二段：“在政治里从来没有谋杀，只是搬开一块障碍”",
      cn: "面对维尔福重提警方“已盯上踪迹”、一月无人去塞纳河游泳且国王亲口定性谋杀，诺瓦蒂埃先嘲讽警方一筹莫展总靠套话搪塞，旋即抛出震耳发聩的政治铁律：“在政治里从来没有人，只有理念；没有感情，只有利害。在政治里我们从不杀害一个人，我们只是搬开一块障碍，仅此而已。”他亲口还原内幕：厄尔巴岛举荐凯斯内尔，同党邀其赴圣雅克街听完全盘登陆计划，将军却称自己系保王党、勉强起誓保密，众人仍完全放其自由离去，只是他“迷了路”没回家；更反诘儿子当年以保王党之名砍波拿巴党人头时自己从未骂过谋杀，只道“这一局你赢了，明天说不定轮到我们”。",
      en: "“In politics, my dear fellow, you know, as well as I do, there are no men, but ideas—no feelings, but interests; in politics we do not kill a man, we only remove an obstacle, that is all… Did I ever say to you… ‘My son, you have committed a murder?’ No, I said, ‘Very well, sir, you have gained the victory; tomorrow, perchance, it will be our turn.’”"
    },
    {
      act: 3, title: "第三段：格勒诺布尔—里昂—巴黎时间表与“拥戴即野心”",
      cn: "维尔福警告篡位者深入腹地不到两法里就会像野兽被围捕；诺瓦蒂埃稳报精确日程：皇帝此刻已在赴格勒诺布尔路上，十日或十二日抵里昂，二十日或二十五日进巴黎。他逐句嘲讽“人民揭竿”是去夹道欢迎、“大军讨伐”是去护送进京，更讽刺登陆三天后才传回一句“篡位者携数人登陆戛纳，正遭追捕”的臂板电报，追到巴黎都不会扣一下扳机。面对格勒诺布尔与里昂的忠贞幻想，诺瓦蒂埃亮出地下情报铁证：儿子刚过城关半小时自己便知晓，仅车夫知道的旅馆地址自己亦已掌握、卡着早餐登门；点破当权者靠金钱、待势者靠“赤诚拥戴”（并冷哂那正是“满怀希望的野心的雅称”），伸手拉铃欲添刀叉共餐，被维尔福一把攥住手臂。",
      en: "“My dear fellow, the emperor is at this moment on the way to Grenoble; on the 10th or 12th he will be at Lyons, and on the 20th or 25th at Paris… ‘The usurper has landed at Cannes with several men. He is pursued.’… You who are in power have only the means that money produces—we who are in expectation, have those which devotion prompts… the phrase for hopeful ambition.”"
    },
    {
      act: 4, title: "第四段：通缉体貌告警、梳妆台剃须与深棕外衣竹杖易容",
      cn: "维尔福紧攥父臂告急：保王党警方已掌握凯斯内尔失踪当日上午上门者的完整体貌——黝黑肤色、黑发黑眉黑鬓须、扣到下巴蓝色大礼服、荣誉军团军官级红花结、宽檐帽与拐杖，仅因前日或昨日在雄鸡街拐角跟丢暂未落网。诺瓦蒂埃淡笑称有备之人须改装束，当即脱下蓝礼服与黑领结，赴儿子梳妆桌抹皂挥剃刀稳剃惹祸鬓须（维尔福既惊惧又暗生佩服）；再换梳发型，从皮箱顶取彩色丝巾、换穿儿子前襟斜裁深棕色外衣、对镜戴严丝合缝窄檐礼帽，留原拐杖于墙角而改抄纤细竹手杖轻挥踱步。这套易容一气呵成后，他把旧物交子妥善处理，承认儿子真救自己一命，许诺日后投桃报李还人情。",
      en: "“Dark complexion; hair, eyebrows, and whiskers black; blue frock-coat, buttoned up to the chin; rosette of an officer of the Legion of Honor in his button-hole; a hat with wide brim, and a cane.” … took a razor, and, with a firm hand, cut off the compromising whiskers… put on… a coat of Villefort’s of dark brown… tried on… a narrow-brimmed hat… took up a small bamboo switch…"
    },
    {
      act: 5, title: "第五段：“食人魔至皇帝”千古预言、瞒过街角密探与焚杖南归",
      cn: "维尔福仍盼父亲看走眼，诺瓦蒂埃问其愿否搏先知美名以备二次复辟，遂亲授千古词锋：“您在巴黎称作科西嘉食人魔、在讷韦尔称作篡位者的人，在里昂已被称为波拿巴，而在格勒诺布尔已然尊呼为皇帝！他正像麾下雄鹰风驰电掣、官兵如滚雪球越聚越多——让圣路易子孙向阿尔科拉、马伦哥与奥斯特里茨统帅乞命实在有失尊严。”随即转口嘱子干脆什么也别说，对行程守口如瓶、速返马赛趁夜走后门静候，许诺保其官位以便日后天平再翻互相再救，嘱下次进京直接住父门下。诺瓦蒂埃从容离去，维尔福奔窗拨帘目送父亲镇定走过街角两三个蹲守密探隐入比西街口；随即藏蓝礼服黑领结入皮箱底、弃宽檐帽于暗柜、折断黑拐杖投炉焚毁，严厉一瞥堵回男仆千百疑问结账登车，途经里昂便闻波拿巴已进格勒诺布尔，怀着野心带来的希冀与惊恐回到马赛。",
      en: "“he whom in Paris you call the Corsican ogre, who at Nevers is styled the usurper, is already saluted as Bonaparte at Lyons, and emperor at Grenoble… humiliating for a grandson of Saint Louis to owe his life to the man of Arcola, Marengo, Austerlitz.” … saw him pass, cool and collected, by two or three ill-looking men at the corner of the street… broke the cane into small bits and flung it in the fire… learned at Lyons that Bonaparte had entered Grenoble…"
    }
  ],

  QA_PRESETS: [
    {
      q: "诺瓦蒂埃如何看待凯斯内尔将军陈尸塞纳河一案？他说了哪句著名的冷酷名言？",
      keywords: ["凯斯内尔", "障碍", "谋杀", "政治", "五十三号"],
      a: "诺瓦蒂埃坦然承认自己是圣雅克街五十三号波拿巴党俱乐部副主席，并抛出名言：“在政治里从来没有人，只有理念；没有感情，只有利害。在政治里我们从不杀害一个人，我们只是搬开一块障碍，仅此而已。”他只轻描淡写称放勉强起誓的将军自由离去后他“迷了路”。"
    },
    {
      q: "诺瓦蒂埃是如何证明自己的地下情报网比皇家警务部更灵通的？",
      keywords: ["半小时", "车夫", "城关", "格勒诺布尔", "里昂", "拥戴"],
      a: "他先精准报出皇帝十至十二日抵里昂、二十至二十五日进巴黎的时间表，又一举亮出铁证：维尔福一心瞒着父亲进京，刚过巴黎城关不到半小时诺瓦蒂埃便已知晓，连只告诉车夫的马德里旅馆地址也一清二楚，卡着早餐当口准点推门——因为当权者靠金钱，待势者靠“拥戴（满怀希望的野心）”。"
    },
    {
      q: "听说警方掌握了完整体貌特征后，诺瓦蒂埃是怎么当场脱身躲过街角密探的？",
      keywords: ["剃须", "易容", "棕色", "竹手杖", "比西街", "拐杖"],
      a: "他在维尔福梳妆台前抹皂挥剃刀稳稳剃掉惹祸黑鬓须，换梳发型，取皮箱顶彩色丝巾替下黑领结、换穿儿子深棕色斜裁外衣、戴合身窄檐礼帽，把原拐杖留墙角而改拿纤细竹手杖潇洒踱步，大摇大摆从街角两三个守候黑须蓝衣宽檐帽男子的密探眼前走过，隐入比西街！维尔福随后将蓝礼服塞皮箱底、帽扔暗柜、黑拐杖折断投入壁炉烧毁。"
    },
    {
      q: "诺瓦蒂埃临别那段关于“科西嘉食人魔”称呼变化的名言是什么意思？",
      keywords: ["食人魔", "篡位者", "波拿巴", "皇帝", "讷韦尔", "圣路易"],
      a: "他说：“您在巴黎称作科西嘉食人魔、在讷韦尔称作篡位者的人，在里昂已被称为波拿巴，而在格勒诺布尔已然尊呼为皇帝！”四重称呼随着地理拉近层层反转，一针见血道破波旁朝廷的舆论幻觉与拿破仑滚雪球般势不可挡的归来；果然维尔福刚走到里昂，就听闻波拿巴已进驻格勒诺布尔！"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c12_01": "./assets/ch12/audio/c12_01.m4a",
    "c12_02": "./assets/ch12/audio/c12_02.m4a",
    "c12_03": "./assets/ch12/audio/c12_03.m4a",
    "c12_04": "./assets/ch12/audio/c12_04.m4a",
    "c12_05": "./assets/ch12/audio/c12_05.m4a",
    "c12_06": "./assets/ch12/audio/c12_06.m4a",
    "c12_07": "./assets/ch12/audio/c12_07.m4a",
    "c12_08": "./assets/ch12/audio/c12_08.m4a",
    "c12_09": "./assets/ch12/audio/c12_09.m4a",
    "c12_10": "./assets/ch12/audio/c12_10.m4a",
    "c12_11": "./assets/ch12/audio/c12_11.m4a",
    "c12_12": "./assets/ch12/audio/c12_12.m4a",
    "c12_13": "./assets/ch12/audio/c12_13.m4a",
    "c12_13__e1_0": "./assets/ch12/audio/c12_13__e1_0.m4a",
    "c12_13__e1_1": "./assets/ch12/audio/c12_13__e1_1.m4a",
    "c12_13__e1_2": "./assets/ch12/audio/c12_13__e1_2.m4a",
    "c12_14": "./assets/ch12/audio/c12_14.m4a",
    "c12_15": "./assets/ch12/audio/c12_15.m4a",
    "c12_16": "./assets/ch12/audio/c12_16.m4a",
    "c12_17": "./assets/ch12/audio/c12_17.m4a",
    "c12_18": "./assets/ch12/audio/c12_18.m4a",
    "c12_19": "./assets/ch12/audio/c12_19.m4a",
    "c12_20": "./assets/ch12/audio/c12_20.m4a",
    "c12_21": "./assets/ch12/audio/c12_21.m4a",
    "c12_22": "./assets/ch12/audio/c12_22.m4a",
    "c12_23": "./assets/ch12/audio/c12_23.m4a",
    "c12_24": "./assets/ch12/audio/c12_24.m4a",
    "c12_25": "./assets/ch12/audio/c12_25.m4a",
    "c12_26": "./assets/ch12/audio/c12_26.m4a",
    "c12_27": "./assets/ch12/audio/c12_27.m4a",
    "c12_28": "./assets/ch12/audio/c12_28.m4a",
    "c12_29": "./assets/ch12/audio/c12_29.m4a",
    "c12_30": "./assets/ch12/audio/c12_30.m4a",
    "c12_31": "./assets/ch12/audio/c12_31.m4a",
    "c12_32": "./assets/ch12/audio/c12_32.m4a",
    "c12_33": "./assets/ch12/audio/c12_33.m4a",
    "c12_34": "./assets/ch12/audio/c12_34.m4a",
    "c12_35": "./assets/ch12/audio/c12_35.m4a",
    "c12_36": "./assets/ch12/audio/c12_36.m4a",
    "c12_38": "./assets/ch12/audio/c12_38.m4a",
    "c12_39": "./assets/ch12/audio/c12_39.m4a",
    "c12_40": "./assets/ch12/audio/c12_40.m4a",
    "c12_41": "./assets/ch12/audio/c12_41.m4a",
    "c12_42": "./assets/ch12/audio/c12_42.m4a",
    "c12_43": "./assets/ch12/audio/c12_43.m4a",
    "c12_44": "./assets/ch12/audio/c12_44.m4a",
    "c12_45": "./assets/ch12/audio/c12_45.m4a",
    "c12_46": "./assets/ch12/audio/c12_46.m4a",
    "c12_47": "./assets/ch12/audio/c12_47.m4a",
    "c12_48": "./assets/ch12/audio/c12_48.m4a",
    "c12_49": "./assets/ch12/audio/c12_49.m4a",
    "c12_50": "./assets/ch12/audio/c12_50.m4a",
    "c12_51": "./assets/ch12/audio/c12_51.m4a",
    "c12_52": "./assets/ch12/audio/c12_52.m4a",
    "c12_53": "./assets/ch12/audio/c12_53.m4a",
    "c12_53__e1_0": "./assets/ch12/audio/c12_53__e1_0.m4a",
    "c12_53__e1_1": "./assets/ch12/audio/c12_53__e1_1.m4a",
    "c12_53__e1_2": "./assets/ch12/audio/c12_53__e1_2.m4a",
    "c12_54": "./assets/ch12/audio/c12_54.m4a",
    "c12_55": "./assets/ch12/audio/c12_55.m4a",
    "c12_56": "./assets/ch12/audio/c12_56.m4a",
    "c12_57": "./assets/ch12/audio/c12_57.m4a",
    "c12_58": "./assets/ch12/audio/c12_58.m4a",
    "c12_59": "./assets/ch12/audio/c12_59.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_escape_bussy",

  RELATION_GRAPH: {
    viewBox: "0 0 440 340",
    nodes: [
      { id: "noirtier", x: 132, y: 156, r: 36, fill: "#1a202b", stroke: "#4a5d78", strokeWidth: 2.5, name: "诺瓦蒂埃", nameSize: 12.5, nameColor: "#f7f0e2", sub: "径直推门·插栓防密", subSize: 9.5, subColor: "#c5d2e3", subOffset: 12, states: [{ whenRel: "rel_escape_bussy", stroke: "#7eb5a6", sub: "瞒过密探·隐入比西街", subColor: "#b8e6d9" }, { whenRel: "rel_disguise_done", stroke: "#e6b85c", sub: "剃须棕衣·易容脱胎", subColor: "#f5d790" }, { whenRel: "rel_march_schedule", stroke: "#5c86cf", sub: "洞悉行踪·伸手拉铃" }, { whenRel: "rel_no_murder", stroke: "#e05a60", sub: "政治无谋杀·只搬障碍", subColor: "#f4a2a6" }, { whenRel: "rel_club_vp", stroke: "#7a95ba", sub: "五十三号俱乐部副主席" }] },
      { id: "villefort", x: 310, y: 156, r: 35, fill: "#182233", stroke: "#5c7ca8", strokeWidth: 2.4, name: "维尔福", nameSize: 12.5, nameColor: "#f7f0e2", sub: "屏退男仆·惊魂未定", subSize: 9.5, subColor: "#9ebce6", subOffset: 12, states: [{ whenRel: "rel_escape_bussy", stroke: "#e6b85c", sub: "焚杖毁证·奔回马赛", subColor: "#f5d790" }, { whenRel: "rel_disguise_done", stroke: "#7eb5a6", sub: "告警体貌·暗生佩服" }, { whenRel: "rel_march_schedule", stroke: "#ff5f67", sub: "攥臂截铃·惊其耳目", subColor: "#ff9ea3" }, { whenRel: "rel_letter_burnt", stroke: "#7a95ba", sub: "坦白焚信·自称救父" }] },
      { id: "germain", x: 88, y: 64, r: 27, fill: "#211f1b", stroke: "#8a8578", strokeWidth: 1.8, dash: "4 3", name: "门外仆影", nameSize: 10.5, nameColor: "#f0e8da", sub: "尚未细察", subSize: 8.8, subColor: "#d6d0c4", subOffset: 11, states: [{ whenChar: "germain", name: "热尔曼", dash: "", stroke: "#8a8578", sub: "前厅偷听·仓皇退开" }] },
      { id: "quesnel", x: 350, y: 64, r: 29, fill: "#241918", stroke: "#8a5a52", strokeWidth: 1.9, dash: "4 3", name: "未提旧案", nameSize: 10.5, nameColor: "#f7f0e2", sub: "尚未谈及", subSize: 8.8, subColor: "#e6c2bc", subOffset: 11, states: [{ whenRel: "rel_no_murder", name: "凯斯内尔将军", dash: "", stroke: "#e05a60", sub: "“迷路”障碍·政治铁律" }, { whenChar: "quesnel", name: "凯斯内尔将军", dash: "", stroke: "#b86b63", sub: "晚九点赴会·陈尸塞纳河" }] },
      { id: "napoleon", x: 132, y: 280, r: 31, fill: "#241d12", stroke: "#c9a86a", strokeWidth: 2, dash: "4 3", name: "远方风云", nameSize: 11, nameColor: "#f7f0e2", sub: "尚未谈及", subSize: 9, subColor: "#ebd2a0", subOffset: 12, states: [{ whenRel: "rel_escape_bussy", name: "拿破仑", dash: "", stroke: "#ff5f67", sub: "已入格勒诺布尔·势不可挡", subColor: "#ff9ea3" }, { whenRel: "rel_march_schedule", name: "拿破仑", dash: "", stroke: "#e6b85c", sub: "格勒诺布尔→里昂→巴黎" }, { whenChar: "napoleon", name: "拿破仑", dash: "", stroke: "#c9a86a", sub: "厄尔巴登陆·父子互探" }] },
      { id: "louis18", x: 310, y: 280, r: 30, fill: "#162033", stroke: "#3e64a8", strokeWidth: 1.9, dash: "4 3", name: "王宫远影", nameSize: 11, nameColor: "#f7f0e2", sub: "尚未谈及", subSize: 9, subColor: "#9ebce6", subOffset: 12, states: [{ whenRel: "rel_escape_bussy", name: "路易十八", dash: "", stroke: "#5c86cf", sub: "被预言失势·圣路易子孙" }, { whenChar: "louis18", name: "路易十八", dash: "", stroke: "#3e64a8", sub: "亲告塞纳河血案之君" }] }
    ],
    edges: [
      {
        from: "noirtier", to: "villefort", stroke: "#5c7ca8", strokeWidth: 2.3, dash: "4 2",
        pill: { x: 162, y: 144, w: 118, fill: "#141d29", stroke: "#5c7ca8", strokeOpacity: 0.78, textColor: "#c5d2e3", fontSize: 10, label: "两道门栓·正面交锋" },
        states: [
          { whenRel: "rel_escape_bussy", stroke: "#7eb5a6", strokeWidth: 2.6, dash: "", pill: { stroke: "#7eb5a6", textColor: "#b8e6d9", label: "双押乱世·互保官位约" } },
          { whenRel: "rel_disguise_done", stroke: "#e6b85c", strokeWidth: 2.5, dash: "", pill: { stroke: "#e6b85c", textColor: "#f5d790", label: "告警剃须·许诺报恩" } },
          { whenRel: "rel_march_schedule", stroke: "#ff5f67", strokeWidth: 2.4, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "半小时查址·攥臂截铃" } },
          { whenRel: "rel_letter_burnt", stroke: "#7a95ba", strokeWidth: 2.2, dash: "", pill: { stroke: "#7a95ba", textColor: "#c5d2e3", label: "焚信护父·戳穿保前程" } }
        ]
      },
      {
        from: "noirtier", to: "quesnel", stroke: "#8a5a52", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 186, y: 92, w: 112, fill: "#211615", stroke: "#8a5a52", strokeOpacity: 0.65, textColor: "#e6c2bc", fontSize: 10, label: "尚待揭晓" },
        states: [
          { whenRel: "rel_disguise_done", stroke: "#e6b85c", strokeWidth: 2.2, dash: "", pill: { stroke: "#e6b85c", textColor: "#f5d790", label: "剃须换装·甩脱通缉像" } },
          { whenRel: "rel_no_murder", stroke: "#e05a60", strokeWidth: 2.3, dash: "", pill: { stroke: "#e05a60", textColor: "#f4a2a6", label: "只搬障碍·放归“迷路”" } },
          { whenChar: "quesnel", stroke: "#b86b63", strokeWidth: 2.0, dash: "4 2", pill: { stroke: "#b86b63", textColor: "#e6c2bc", label: "五十三号赴会陈尸案" } }
        ]
      },
      {
        from: "noirtier", to: "napoleon", stroke: "#c9a86a", strokeWidth: 1.9, dash: "3 4",
        pill: { x: 74, y: 214, w: 114, fill: "#211b10", stroke: "#c9a86a", strokeOpacity: 0.68, textColor: "#ebd2a0", fontSize: 10, label: "地下效忠暗线" },
        states: [
          { whenRel: "rel_escape_bussy", stroke: "#ff5f67", strokeWidth: 2.5, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "预言字字应验·进格城" } },
          { whenRel: "rel_march_schedule", stroke: "#e6b85c", strokeWidth: 2.3, dash: "", pill: { stroke: "#e6b85c", textColor: "#f5d790", label: "拥戴胜金钱·廿日入京" } },
          { whenRel: "rel_letter_burnt", stroke: "#d4b06a", strokeWidth: 2.1, dash: "4 2", pill: { stroke: "#d4b06a", textColor: "#ebd2a0", label: "厄尔巴密信·已化灰烬" } },
          { whenChar: "napoleon", stroke: "#c9a86a", strokeWidth: 2.0, dash: "4 2", pill: { stroke: "#c9a86a", textColor: "#ebd2a0", label: "称“皇帝”·以登陆作回礼" } }
        ]
      },
      {
        from: "villefort", to: "louis18", stroke: "#3e64a8", strokeWidth: 1.9, dash: "3 4",
        pill: { x: 254, y: 214, w: 112, fill: "#121c2b", stroke: "#3e64a8", strokeOpacity: 0.68, textColor: "#9ebce6", fontSize: 10, label: "保王新贵阵营" },
        states: [
          { whenRel: "rel_escape_bussy", stroke: "#5c86cf", strokeWidth: 2.2, dash: "", pill: { stroke: "#5c86cf", textColor: "#b8d0f7", label: "守口如瓶·夜潜回马赛" } },
          { whenChar: "louis18", stroke: "#3e64a8", strokeWidth: 2.0, dash: "4 2", pill: { stroke: "#3e64a8", textColor: "#9ebce6", label: "御前承宠·隐父效忠" } }
        ]
      },
      {
        from: "napoleon", to: "louis18", stroke: "#c9a86a", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 164, y: 276, w: 114, fill: "#1d1912", stroke: "#c9a86a", strokeOpacity: 0.65, textColor: "#ebd2a0", fontSize: 10, label: "王朝天平未明" },
        states: [
          { whenRel: "rel_escape_bussy", stroke: "#ff5f67", strokeWidth: 2.4, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "食人魔→皇帝·天平倾" } },
          { whenRel: "rel_march_schedule", stroke: "#e6b85c", strokeWidth: 2.1, dash: "4 2", pill: { stroke: "#e6b85c", textColor: "#f5d790", label: "戛纳电报 vs 廿日进京表" } }
        ]
      }
    ]
  }
});
