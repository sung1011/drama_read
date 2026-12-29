/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第一章：马赛——抵港
   Compiled losslessly from 1846 public-domain English translation (PG #1184)
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch01",
  number: 1,
  shortLabel: "第一章",
  title: "马赛——抵港",
  fullTitle: "第一卷 第一章：马赛——抵港",
  cover: "./assets/ch01/bg_harbor.webp",
  sizeLabel: "571KB",
  summary: "1815年2月24日法老号挂黑旗归港，老船长病逝海葬、厄尔巴岛偶遇拿破仑、半开舱门窥见的密信，以及第一章便埋下的“基督山岛”伏笔。",
  castPreview: [
    { name: "爱德蒙", meta: "19岁大副", src: "./assets/ch01/edmond_neutral.webp", border: "#d95b5b" },
    { name: "莫雷尔", meta: "法老号船东", src: "./assets/ch01/morrel_neutral.webp", border: "#d9a452" },
    { name: "唐格拉尔", meta: "随船会计", src: "./assets/ch01/danglars_neutral.webp", border: "#6b9e8d" }
  ],
  nextChapterId: "ch02",
  nextChapterPreview: "第二章：父与子（路易·唐泰斯与卡德鲁斯登场）",
  endingTitle: "马赛——抵港 · 暗流初生",
  endingQuote: "“法老号平安归港，船长之位近在眼前——可卡纳比埃尔码头的阴影里，早已有一双眼睛盯上了厄尔巴岛的那封信。”",
  deduceSummary: "识破唐格拉尔藏锋设局：借厄尔巴岛密信埋下政治杀机",
  endingPlate: "bg_harbor",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第一章全部 20 处原著关键情节：从法老号擦过伊夫堡入港、老船长海葬遗物、厄尔巴岛偶遇拿破仑、半开舱门窥见的密信，到第一章便已埋下的“基督山岛”伏笔与卡纳比埃尔码头的双重视线。",
  endingHighlights: [
    { label: "已收录关键线索", value: "厄尔巴岛 · 密信 · 巴黎之行" },
    { label: "剧场声画演出", value: "3 位核心主角 · 多情绪沉浸演绎" }
  ],
  defaultUnlockedChars: ["edmond"],
  defaultUnlockedNotes: ["note_1815"],
  defaultUnlockedRels: ["rel_morrel_owner"],
  characterOrder: ["edmond", "morrel", "danglars", "father", "mercedes"],
  emotionSets: {
    edmond:   [["neutral","朝气"],["grief","痛悼"],["serious","肃穆"],["tears","热泪"]],
    morrel:   [["neutral","宽厚"],["anxious","焦急"],["joy","欣喜"],["suspicious","警觉"]],
    danglars: [["neutral","冷眼"],["fawn","谄媚"],["venom","阴鸷"],["blush","脸红"]]
  },

  ASSETS: {
    bg_harbor:         "./assets/ch01/bg_harbor.webp",
    bg_deck:           "./assets/ch01/bg_deck.webp",
    cg_elba:           "./assets/ch01/cg_elba.webp",
    bg_quay:           "./assets/ch01/bg_quay.webp",
    edmond_neutral:    "./assets/ch01/edmond_neutral.webp",
    edmond_grief:      "./assets/ch01/edmond_grief.webp",
    edmond_serious:    "./assets/ch01/edmond_serious.webp",
    edmond_tears:      "./assets/ch01/edmond_tears.webp",
    morrel_neutral:    "./assets/ch01/morrel_neutral.webp",
    morrel_anxious:    "./assets/ch01/morrel_anxious.webp",
    morrel_joy:        "./assets/ch01/morrel_joy.webp",
    morrel_suspicious: "./assets/ch01/morrel_suspicious.webp",
    danglars_neutral:  "./assets/ch01/danglars_neutral.webp",
    danglars_fawn:     "./assets/ch01/danglars_fawn.webp",
    danglars_venom:    "./assets/ch01/danglars_venom.webp",
    danglars_blush:    "./assets/ch01/danglars_blush.webp"
  },

  FACT_MANIFEST: [
    { id: "F01_01", act: 1, mode: "主线+热点", label: "抵港时空坐标", detail: "1815年2月24日，守护圣母院瞭望台发出信号：三桅帆船‘法老号’从士麦那、的里雅斯特、那不勒斯返航马赛。" },
    { id: "F01_02", act: 1, mode: "画面热点", label: "伊夫堡伏笔", detail: "沿海领航员照例出港，小艇紧贴孤岛堡垒‘伊夫堡’驶过，在莫尔日乌角与里乌岛之间登船。" },
    { id: "F01_03", act: 1, mode: "主线+热点", label: "全城围观法老号", detail: "圣约翰堡平台挤满看热闹的市民；法老号在马赛旧港（古老福西亚）船厂造船装货，属本地船东，抵港是全城大事。" },
    { id: "F01_04", act: 1, mode: "主线+热点", label: "哀戚缓行却操船精湛", detail: "法老号穿过卡拉萨雷涅与雅罗斯岛间的火山海峡、绕过波梅格岛，仅张三面中帆、大三角帆和后桅纵帆，行速迟缓哀伤，但船体完好、锚已备妥、操纵娴熟。" },
    { id: "F01_05", act: 1, mode: "主线+热点", label: "爱德蒙初登场", detail: "领航员身旁立着一名18至20岁的高瘦青年——黑眸乌发、手脚利落、神色沉着果决（自幼与风浪搏斗炼成），紧盯船身并复述口令。" },
    { id: "F01_06", act: 2, mode: "主线", label: "莫雷尔划艇迎船", detail: "圣约翰堡上一名围观者坐立难安，不等进港便跳上小艇划向法老号，在拉雷泽尔沃湾迎上大船——正是船东莫雷尔；唐泰斯脱帽立于船舷相迎。" },
    { id: "F01_07", act: 2, mode: "主线", label: "船长病逝与货物安好", detail: "唐泰斯报丧：老船长勒克莱尔在奇维塔韦基亚附近去世。莫雷尔第一时间急问货物，得知完好后明显松了口气，才追问死因：并非落海，而是突发脑热剧痛离世。" },
    { id: "F01_08", act: 2, mode: "主线+热点", label: "水手服从与海葬细节", detail: "唐泰斯一声令下，8至10名水手瞬间各就各位；老船长在那不勒斯与港务司令长谈后极度不安，24小时发高烧、三日辞世，头脚缚36磅炮弹海葬于吉廖岛外海，佩剑与荣誉勋章带回给遗孀（‘打十年英国人，却死在床上’）。" },
    { id: "F01_09", act: 2, mode: "主线+热点", label: "两万五千法郎与降帆致哀", detail: "唐泰斯保证此行净利润不止25,000法郎；驶过圆塔后利落下令收帆、降半旗、交叉帆桁致哀，并引出刚出船舱的会计唐格拉尔陪莫雷尔，船东敏捷抓缆登船。" },
    { id: "F01_10", act: 3, mode: "主线", label: "唐格拉尔人设与口碑反差", detail: "唐格拉尔25至26岁，面色阴沉，对上司谄媚、对下属蛮横；全船水手厌恶他的程度，恰好与爱戴爱德蒙的程度成反比。" },
    { id: "F01_11", act: 3, mode: "主线", label: "暗箭一：擅自掌权与厄尔巴岛", detail: "唐格拉尔借夸老船长老成持重，先讥讽爱德蒙‘年少轻狂擅自接管’，随即冷眼射出毒箭：指控他纯凭一时兴起上岸游玩，在厄尔巴岛白白耽误一天半。" },
    { id: "F01_12", act: 3, mode: "主线", label: "莫雷尔护短与提拔念头", detail: "莫雷尔反驳大副接任本是职责，且赞赏唐泰斯抛锚降旗沉稳干练，脱口而出何不正式留他当船长——一片阴云立刻掠过唐格拉尔额头。" },
    { id: "F01_13", act: 4, mode: "主线+CG", label: "厄尔巴岛真相：元帅与拿破仑", detail: "唐泰斯坦然道出是遵老船长临终遗命，将包裹交给厄尔巴岛大元帅贝特朗，期间竟偶遇流放中的皇帝拿破仑；皇帝亲自盘问航期、航线与载货，似乎有意买下空船。" },
    { id: "F01_14", act: 4, mode: "主线+CG", label: "瓦朗斯旧部与政治警告", detail: "拿破仑听闻‘莫雷尔父子公司’，竟记得瓦朗斯同团旧部波利卡尔·莫雷尔（船东叔叔）！莫雷尔喜极之余严厉警告：提元帅与皇帝会惹大祸！爱德蒙却天真以为无妨；此时海关与检疫登船。" },
    { id: "F01_15", act: 4, mode: "主线+热点", label: "暗箭二：半开舱门窥见的密信", detail: "唐泰斯刚走，唐格拉尔便借问费拉约港停靠理由，试探老船长有没有留信给船东，自曝路过半开的船长室门时亲眼见老船长交出包裹与一封信；被追问后脸红，急请船东别问爱德蒙。" },
    { id: "F01_16", act: 5, mode: "主线", label: "清贫老父与未婚妻梅塞苔丝", detail: "爱德蒙利落办完海关货单与检疫，谢绝晚宴与借钱（攒着近三月全额薪水），急于先探望宁饿不求人的清贫老父，再去加泰罗尼亚村见梅塞苔丝，并严肃纠正船东：‘不是情妇，是我的未婚妻。’" },
    { id: "F01_17", act: 5, mode: "主线", label: "巴黎请假伏笔与船长之诺", detail: "莫雷尔顺口试探有无老船长遗信，爱德蒙答他临终不能写字，却随即请假两周——先完婚，再去趟巴黎！莫雷尔大方给三个月假，并允诺助他拿下合伙人一票正式出任船长，爱德蒙感动落泪。" },
    { id: "F01_18", act: 5, mode: "选择+主线", label: "‘基督山岛’首现与宽厚评价", detail: "莫雷尔留船对账并询问对唐格拉尔看法；爱德蒙公私分明：坦承曾因拌嘴冲动提议在‘基督山岛’停十分钟决斗（自认糊涂），但盛赞其账目无可挑剔，愿尊重船东信任的人。" },
    { id: "F01_19", act: 6, mode: "主线+热点", label: "奔向卡纳比埃尔大街", detail: "爱德蒙借船东小艇直奔奥尔良码头，跃上石阶消失在喧嚣的卡纳比埃尔大街人潮中（马赛人自豪地打趣：‘如果巴黎有卡纳比埃尔大街，巴黎就是个小马赛了。’）。" },
    { id: "F01_20", act: 6, mode: "主线+推理", label: "双重视线的冰冷收尾", detail: "莫雷尔微笑目送爱德蒙离去，回头却见唐格拉尔也站在身后死死盯着同一道背影——这两道追随同一个年轻人的目光里，藏着截然不同的神情。" }
  ],

  ENTITIES: {
    edmond: {
      kind: "char", name: "爱德蒙·唐泰斯", en: "Edmond Dantès",
      tier: "核心主角", meta: "男 · 19岁 · 法老号大副",
      portrait: "edmond_neutral", aliases: ["爱德蒙·唐泰斯", "爱德蒙", "唐泰斯"],
      bioByAct: [
        { minAct: 1, bio: "十九岁的年轻大副，身材高瘦、乌发黑眸，系着醒目的红水手领巾。自幼与风浪搏斗炼出沉稳果决的操船本领，深受全船水手爱戴。", rel: "本书主角 · 满怀希望归港的马赛青年" },
        { minAct: 4, bio: "十九岁大副，性格赤诚坦荡、毫无城府。遵老船长临终遗命停靠厄尔巴岛送信，偶遇流放中的拿破仑，却丝毫未察觉这在波旁复辟年代是致命政治把柄。", rel: "深受莫雷尔赏识，却已被唐格拉尔暗中盯上" },
        { minAct: 5, bio: "孝顺清贫老父、深爱未婚妻梅塞苔丝；刚获船东莫雷尔许诺出任法老号船长，并坦率请假两周准备先完婚、再去一趟巴黎——浑然不知身后的暗影。", rel: "即将登顶人生巅峰，危机已在身旁合拢" }
      ]
    },
    morrel: {
      kind: "char", name: "皮埃尔·莫雷尔", en: "Pierre Morrel",
      tier: "核心人物", meta: "男 · 48岁 · 马赛大船东",
      portrait: "morrel_neutral", aliases: ["莫雷尔父子公司", "皮埃尔·莫雷尔", "莫雷尔先生", "莫雷尔"],
      bioByAct: [
        { minAct: 1, bio: "马赛知名航运商行“莫雷尔父子公司”掌舵人，体态宽厚微胖、蓄着花白大络腮胡、戴圆框金丝眼镜。商人本色使他先关心船货安危，但为人极重情义。", rel: "爱德蒙的雇主与伯乐" },
        { minAct: 4, bio: "精明而宽厚的马赛船东。听闻拿破仑仍记得曾与其同团的叔父波利卡尔上尉时喜出望外，但深谙复辟朝廷的残酷，严厉叮嘱爱德蒙对厄尔巴岛之事守口如瓶。", rel: "真心维护爱德蒙，力排众议推举他当船长" }
      ]
    },
    danglars: {
      kind: "char", name: "唐格拉尔", en: "Danglars",
      tier: "核心反派", meta: "男 · 26岁 · 随船会计",
      portrait: "danglars_neutral", aliases: ["唐格拉尔"],
      bioByAct: [
        { minAct: 1, bio: "二十五六岁的法老号随船会计，身形削瘦、鹰钩鼻、耳后常插一支白鹅毛笔，账目精准却面色阴沉。", rel: "爱德蒙的船上同僚" },
        { minAct: 3, bio: "对上司卑躬屈膝、对下属蛮横刻薄，全船水手厌恶他的程度与爱戴爱德蒙恰好相反。眼见船东赞赏爱德蒙，他借“擅自停靠厄尔巴岛”率先射出暗箭。", rel: "觊觎船长之位 · 对爱德蒙怀有强烈嫉恨" },
        { minAct: 4, bio: "偷窥老船长临终交接而知晓“包裹与密信”。原本想借题发挥搞掉爱德蒙，被莫雷尔追问得当场脸红心虚后，转而请船东别惊动爱德蒙——暗中攒起了更毒的算计。", rel: "极度危险的暗流推手（已掌握致命政治把柄）" }
      ]
    },
    leclere: {
      kind: "char", name: "勒克莱尔船长", en: "Captain Leclère",
      tier: "提及人物", meta: "男 · 已故 · 原法老号船长",
      badge: "⚓", aliases: ["勒克莱尔船长", "勒克莱尔", "老船长"],
      bioByAct: [
        { minAct: 1, bio: "在海上与英国人搏杀十年的忠勇老船长，深受爱德蒙敬重。在那不勒斯与港务司令长谈后极度焦虑，24小时内突发脑热、三日病逝，按海礼安葬于吉廖岛外海。", rel: "临终将神秘包裹托付给爱德蒙送往厄尔巴岛" }
      ]
    },
    bertrand: {
      kind: "char", name: "贝特朗大元帅", en: "Marshal Bertrand",
      tier: "历史人物", meta: "男 · 拿破仑忠臣",
      badge: "🎖", aliases: ["大元帅贝特朗", "贝特朗元帅", "贝特朗", "元帅"],
      bioByAct: [
        { minAct: 1, bio: "拿破仑最忠心耿耿的宫廷大总管（Grand Marshal），1814年皇帝退位后毅然追随其流放至地中海厄尔巴岛，掌管岛上核心联络事务。", rel: "老船长遗命包裹的收件人" }
      ]
    },
    napoleon: {
      kind: "char", name: "拿破仑·波拿巴", en: "Napoleon Bonaparte",
      tier: "历史人物", meta: "男 · 流放中的前皇帝",
      badge: "👑", aliases: ["皇帝陛下", "拿破仑", "皇帝"],
      bioByAct: [
        { minAct: 1, bio: "昔日法兰西第一帝国皇帝，1814年被迫退位流放至意大利外海的厄尔巴岛。在爱德蒙交包裹时偶然现身，仔细盘问法老号船期与航线——历史上的两天后，他便逃离厄尔巴岛重返法国！", rel: "在波旁复辟政府眼里，与他搭话即等同谋反重罪" }
      ]
    },
    policar: {
      kind: "char", name: "波利卡尔·莫雷尔", en: "Policar Morrel",
      tier: "提及人物", meta: "男 · 退役老上尉",
      badge: "⚔", aliases: ["波利卡尔上尉", "波利卡尔"],
      bioByAct: [
        { minAct: 1, bio: "船东皮埃尔·莫雷尔的叔父，曾是拿破仑驻防瓦朗斯时的同团旧部，后晋升为上尉。拿破仑一句随口提起，足令这位老近卫军感动落泪。", rel: "船东莫雷尔的叔父 · 暗显莫雷尔家族旧情" }
      ]
    },
    mercedes: {
      kind: "char", name: "梅塞苔丝", en: "Mercédès",
      tier: "核心人物（第一章提及）", meta: "女 · 加泰罗尼亚村姑娘",
      badge: "🌹", aliases: ["梅塞苔丝"],
      bioByAct: [
        { minAct: 1, bio: "居住在马赛加泰罗尼亚渔村的美丽姑娘，法老号返航前已三次亲自去商行焦急打听船期。爱德蒙极其郑重地维护她的名节，计划请假两周迎娶她。", rel: "爱德蒙深爱的未婚妻" }
      ]
    },
    father: {
      kind: "char", name: "路易·唐泰斯", en: "Louis Dantès",
      tier: "重要配角（第一章提及）", meta: "男 · 爱德蒙之父",
      badge: "🕯", aliases: ["路易·唐泰斯", "老唐泰斯", "父亲"],
      bioByAct: [
        { minAct: 1, bio: "独居在马赛一间简陋小屋里的老人。虽然清贫，却极有骨气与自尊，宁肯挨饿也绝不向旁人开口求助。爱德蒙攒下近三个月全额薪水，回港第一件事就是奔向他。", rel: "爱德蒙最牵挂的至亲（第二章正式登场）" }
      ]
    },
    pilot: {
      kind: "char", name: "马赛沿海领航员", en: "Coast Pilot",
      tier: "港口配角", meta: "男 · 中老年 · 港口引水员",
      badge: "🧭", aliases: ["领航员"],
      bioByAct: [
        { minAct: 1, bio: "马赛旧港的熟手领航员，专责划小艇出港擦过伊夫堡迎上返航大船，引导巨轮穿过狭窄险峻的马赛港入口。", rel: "见证了爱德蒙沉稳干练的操船水准" }
      ]
    },
    chateau_if: {
      kind: "lore", name: "伊夫堡", en: "Château d'If",
      tier: "关键命运地标", meta: "马赛外海孤岛石堡",
      badge: "🏰", aliases: ["伊夫堡"],
      bioByAct: [
        { minAct: 1, bio: "耸立于马赛港外石灰岩孤岛上的森严城堡，始建于16世纪，后被用作关押重犯与政治犯的死牢。大仲马在全书第二句话便让法老号擦着它驶过，埋下宿命伏笔。", rel: "全书第一卷的核心命运舞台" }
      ]
    },
    elba: {
      kind: "lore", name: "厄尔巴岛", en: "Isle of Elba",
      tier: "历史火药桶", meta: "托斯卡纳外海岛屿 · 费拉约港",
      badge: "🏝", aliases: ["厄尔巴岛", "费拉约港"],
      bioByAct: [
        { minAct: 1, bio: "意大利外海小岛，主港为费拉约港。1814年反法同盟将退位后的拿破仑流放于此。1815年2月24日法老号归港时，距拿破仑逃离此岛开启“百日王朝”仅剩两天。", rel: "唐格拉尔用来构陷爱德蒙的第一枚政治炸弹" }
      ]
    },
    montecristo: {
      kind: "lore", name: "基督山岛", en: "Isle of Monte Cristo",
      tier: "全书书名首现", meta: "地中海荒岛",
      badge: "💎", aliases: ["基督山岛"],
      bioByAct: [
        { minAct: 1, bio: "位于厄尔巴岛以南的一座无人荒岛。爱德蒙在第一章末随口提起曾冲动约唐格拉尔在此岛停船十分钟决斗——很多缩写本删掉了这句，实则是整部巨著书名的第一次惊鸿一瞥。", rel: "此刻只是荒岛之名，未来将响彻整个欧洲" }
      ]
    },
    canebiere: {
      kind: "lore", name: "卡纳比埃尔大街", en: "La Canebière",
      tier: "19世纪马赛地标", meta: "马赛旧港繁华主干道",
      badge: "🏛", aliases: ["卡纳比埃尔大街"],
      bioByAct: [
        { minAct: 1, bio: "从马赛旧港奥尔良码头直通城心的繁华大道，清晨五点至晚九点商旅摩肩接踵。马赛人极度自豪，常戏称“如果巴黎有卡纳比埃尔大街，巴黎就是个小马赛了”。", rel: "爱德蒙怀揣幸福冲向人海的阳光起点" }
      ]
    },
    pharaon: {
      kind: "lore", name: "法老号", en: "The Pharaon",
      tier: "关键载体", meta: "三桅远洋商船",
      badge: "⛵", aliases: ["法老号"],
      bioByAct: [
        { minAct: 1, bio: "在马赛本地船厂建造装配的三桅商船，隶属莫雷尔父子公司。本次自士麦那、的里雅斯特与那不勒斯满载而归，净利润逾两万五千法郎。", rel: "爱德蒙原本即将执掌的梦想之船" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral:    "平静",
    grief:      "痛悼悲伤",
    serious:    "肃穆坚定",
    tears:      "热泪盈眶",
    anxious:    "焦急警告",
    joy:        "欣喜大笑",
    suspicious: "警觉审视",
    fawn:       "低眉谄媚",
    venom:      "阴鸷嫉恨",
    blush:      "脸红心虚"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "全书旁白 · 1815年马赛",
      tier: "专属旁白", gender: "male", age: "沉稳中低音",
      ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，语速比对话略慢 5%，建立清晰听觉边界"
    },
    edmond: {
      name: "爱德蒙·唐泰斯", role: "19岁 · 法老号大副",
      tier: "主角专属声线", gender: "male", age: "清朗青年男声",
      ring: "ring-edmond", entityId: "edmond",
      defaultPitch: 1.12, defaultRate: 1.06,
      voiceNote: "清澈朝气、语速微快（14年后出狱切为低沉冷静伯爵声线）"
    },
    morrel: {
      name: "皮埃尔·莫雷尔", role: "48岁 · 莫雷尔父子公司船东",
      tier: "主角专属声线", gender: "male", age: "浑厚温热中年男声",
      ring: "ring-morrel", entityId: "morrel",
      defaultPitch: 0.84, defaultRate: 0.95,
      voiceNote: "嗓音宽厚温暖、笑声爽朗，警告时骤然压低嗓音"
    },
    danglars: {
      name: "唐格拉尔", role: "26岁 · 法老号随船会计",
      tier: "主角专属声线", gender: "male", age: "冷涩阴滑青年男声",
      ring: "ring-danglars", entityId: "danglars",
      defaultPitch: 0.96, defaultRate: 0.90,
      voiceNote: "刻意放慢咬字、绵里藏针，被戳穿偷窥时语调发紧"
    }
  },

  STAGE_ANCHORS: {
    bg_harbor: {
      chars: {
        edmond: { x: 49, y: 61, w: 34, h: 15, label: "爱德蒙 · 法老号甲板", aliases: ["爱德蒙", "唐泰斯", "大副"] },
        morrel: { x: 64, y: 78, w: 30, h: 19, label: "莫雷尔 · 港岸", aliases: ["莫雷尔"] }
      },
      props: [
        { id: "notre_dame", x: 82, y: 26, w: 22, h: 15, label: "守护圣母院瞭望台", keywords: ["守护圣母院", "瞭望台", "旗号"] },
        { id: "fort_st_jean", x: 68, y: 78, w: 56, h: 28, label: "圣约翰堡", keywords: ["圣约翰堡", "市民", "岸上"] },
        { id: "chateau_if", x: 19, y: 34, w: 30, h: 17, label: "远海伊夫堡", keywords: ["伊夫堡", "孤岛"] },
        { id: "pharaon", x: 50, y: 50, w: 58, h: 38, label: "三桅船法老号", keywords: ["法老号", "三面中帆", "船毫发无损", "丧气"] }
      ]
    },
    bg_deck: {
      chars: {
        danglars: { x: 15, y: 49, w: 12, h: 24, label: "唐格拉尔", aliases: ["唐格拉尔", "会计"] },
        morrel:   { x: 48, y: 58, w: 30, h: 48, label: "莫雷尔", aliases: ["莫雷尔", "船东"] },
        edmond:   { x: 74, y: 62, w: 26, h: 56, label: "爱德蒙", aliases: ["爱德蒙", "唐泰斯", "大副"] }
      },
      props: [
        { id: "cabin",      x: 11, y: 58, w: 18, h: 52, label: "半开船长室", keywords: ["船舱", "船长室", "半开"] },
        { id: "chest",      x: 39, y: 89, w: 46, h: 18, label: "船长佩剑与勋章", keywords: ["勋章", "佩剑", "遗物", "海葬"] },
        { id: "flag",       x: 76, y: 32, w: 16, h: 13, label: "降半旗致哀", keywords: ["降半旗", "降帆", "致哀"] },
        { id: "sailors",    x: 61, y: 50, w: 16, h: 14, label: "甲板水手", keywords: ["水手", "缆索", "帆桁", "抛锚"] },
        { id: "notre_dame", x: 37, y: 34, w: 16, h: 11, label: "守护圣母院", keywords: ["守护圣母院", "马赛"] },
        { id: "tower",      x: 87, y: 40, w: 14, h: 12, label: "旧港堡垒", keywords: ["圣约翰堡", "堡垒", "圆塔"] }
      ]
    },
    cg_elba: {
      chars: {
        edmond: { x: 31, y: 66, w: 24, h: 50, label: "爱德蒙", aliases: ["爱德蒙", "唐泰斯"] }
      },
      props: [
        { id: "napoleon", x: 61, y: 65, w: 26, h: 52, label: "拿破仑", keywords: ["拿破仑", "皇帝", "陛下", "瓦朗斯"] },
        { id: "bertrand", x: 81, y: 63, w: 22, h: 48, label: "贝特朗大元帅", keywords: ["贝特朗", "大元帅", "元帅", "包裹"] },
        { id: "pharaon",  x: 19, y: 36, w: 22, h: 14, label: "停泊的法老号", keywords: ["法老号", "航期", "买船"] }
      ]
    },
    bg_quay: {
      chars: {
        morrel:   { x: 56, y: 76, w: 42, h: 44, label: "莫雷尔", aliases: ["莫雷尔"] },
        danglars: { x: 79, y: 61, w: 26, h: 56, label: "唐格拉尔", aliases: ["唐格拉尔"] },
        edmond:   { x: 30, y: 43, w: 24, h: 25, label: "爱德蒙", aliases: ["爱德蒙", "跃入小艇", "背影"] }
      },
      props: [
        { id: "canebiere",  x: 16, y: 31, w: 28, h: 26, label: "卡纳比埃尔人潮", keywords: ["卡纳比埃尔", "人潮", "小马赛"] },
        { id: "quay_tower", x: 61, y: 18, w: 18, h: 16, label: "远方港塔", keywords: ["港口", "灯塔", "远方"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "哀戚归港" },
    { id: 2, label: "第二幕", title: "海葬与交接" },
    { id: 3, label: "第三幕", title: "暗箭初发" },
    { id: 4, label: "第四幕", title: "厄尔巴岛与半开的门" },
    { id: 5, label: "第五幕", title: "婚约、巴黎与基督山岛" },
    { id: 6, label: "第六幕", title: "阳光与暗影" }
  ],

  SCRIPT: [
    /* ---------- ACT 1 ---------- */
    {
      id: "n01", act: 1, type: "BEAT", stage: "bg_harbor", cam: "cam-wide",
      location: "1815.2.24 · 马赛旧港外海", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "序幕",
      text: "1815年2月24日，守护圣母院瞭望台打出旗号：三桅帆船“法老号”回来了！",
      covers: ["F01_01"], sourceIdx: 0, unlockChars: ["edmond"]
    },
    {
      id: "n02", act: 1, type: "BEAT", stage: "bg_harbor", cam: "cam-fort",
      location: "1815.2.24 · 圣约翰堡平台", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "氛围",
      text: "圣约翰堡瞬间挤满市民。法老号出自马赛本土船厂，归港向来是全城大事。",
      covers: ["F01_03"], sourceIdx: 0
    },
    {
      id: "n03", act: 1, type: "BEAT", stage: "bg_harbor", cam: "cam-ship",
      location: "1815.2.24 · 马赛港窄口", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "悬疑",
      text: "可法老号只挂着三面中帆、驶得又慢又哀戚，岸上人心头顿时掠过不祥。",
      covers: ["F01_04"], sourceIdx: 0
    },
    {
      id: "n04", act: 1, type: "BEAT", stage: "bg_harbor", cam: "cam-ship",
      location: "1815.2.24 · 法老号船首", pov: "视角：爱德蒙",
      speaker: "narrator", emotion: "neutral", tone: "特写",
      text: "内行人却看得出：船毫发无损。领航员身旁，十九岁的爱德蒙·唐泰斯沉稳发令。",
      covers: ["F01_05"], sourceIdx: 0
    },
    {
      id: "n05", act: 1, type: "INSPECT", stage: "bg_harbor", cam: "cam-wide",
      location: "1815.2.24 · 马赛旧港全景", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "探索",
      text: "法老号正缓缓驶入旧港。点击画面上闪烁的金点，捕捉伊夫堡与开篇细节。",
      sourceIdx: 0,
      hotspots: [
        {
          id: "hs_if", x: 20, y: 34, tag: "全书第一处命运伏笔",
          title: "远海孤岛 · 伊夫堡（Château d'If）",
          body: "原著第二句话便不动声色写下：领航员出港迎接法老号时，小艇正是擦着伊夫堡驶过，并在莫尔日乌角与里乌岛之间登船。此刻港口没人多看这座灰白石堡一眼，它却即将吞噬爱德蒙十四年青春。",
          quote: "“照例，一名沿海领航员立刻出港，擦着伊夫堡驶过……”",
          covers: ["F01_02"], unlockClue: "伊夫堡外海航线"
        },
        {
          id: "hs_pharaon", x: 49, y: 55, tag: "航海细节与人物侧写",
          title: "“法老号”与十九岁大副",
          body: "船刚平安穿过卡拉萨雷涅与雅罗斯岛间的火山海峡、绕过波梅格岛。锚已备妥、船首斜桁支索已解；十九岁的爱德蒙·唐泰斯乌发黑眸、干练果决——那是自幼与风浪搏斗炼出的镇定。",
          quote: "“船驶得如此缓慢哀伤，但显然正由一双滴水不漏的手掌舵。”",
          covers: ["F01_04", "F01_05"]
        },
        {
          id: "hs_notredame", x: 80, y: 26, tag: "航线与历史坐标",
          title: "守护圣母院瞭望台",
          body: "矗立于马赛制高点的瞭望塔。法老号本次远航经由土耳其士麦那、奥地利的里雅斯特与意大利那不勒斯归来——这一天是1815年2月24日，距离拿破仑逃离厄尔巴岛仅剩两天。",
          quote: "“1815年2月24日，守护圣母院瞭望台发出了法老号返航的信号。”",
          covers: ["F01_01"], unlockNote: "note_1815"
        },
        {
          id: "hs_fort", x: 66, y: 78, tag: "本地船东的焦灼",
          title: "圣约翰堡的围观人群",
          body: "马赛旧称古老的“福西亚”。人群中一位体面中年人越看越心慌，竟等不及帆船靠岸，直接跳上小艇催人划桨迎了上去——他正是法老号船东皮埃尔·莫雷尔。",
          quote: "“不安的情绪笼罩人群，其中一人更是坐立难安，跃入小艇直奔法老号。”",
          covers: ["F01_03", "F01_06"]
        }
      ]
    },

    /* ---------- ACT 2 ---------- */
    {
      id: "n06", act: 2, type: "BEAT", stage: "bg_harbor", cam: "cam-ship",
      location: "1815.2.24 · 拉雷泽尔沃湾", pov: "视角：爱德蒙",
      speaker: "morrel", emotion: "anxious", tone: "划艇迎船，高声急喊",
      text: "啊，是你啊唐泰斯！到底出了什么事？法老号全船怎么透着一股丧气？",
      covers: ["F01_06"], sourceIdx: 1, unlockChars: ["morrel"]
    },
    {
      id: "n07", act: 2, type: "BEAT", stage: "bg_harbor", cam: "cam-ship",
      location: "1815.2.24 · 拉雷泽尔沃湾", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "grief", tone: "脱帽立于船舷，满面哀恸",
      text: "莫雷尔先生，出大祸了！在奇维塔韦基亚外海，我们失去了敬爱的勒克莱尔船长。",
      covers: ["F01_07"], sourceIdx: 1
    },
    {
      id: "n08", act: 2, type: "BEAT", stage: "bg_harbor", cam: "cam-ship",
      location: "1815.2.24 · 拉雷泽尔沃湾", pov: "视角：爱德蒙",
      speaker: "morrel", emotion: "anxious", tone: "脱口急问，商人本色",
      text: "那船上的货物呢？！",
      covers: ["F01_07"], sourceIdx: 1
    },
    {
      id: "n09", act: 2, type: "BEAT", stage: "bg_harbor", cam: "cam-ship",
      location: "1815.2.24 · 拉雷泽尔沃湾", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "grief", tone: "先宽慰船东，神色仍痛",
      text: "货物平安抵港，您一定会满意。只是可怜的老船长……突发脑热，在剧痛中去了。",
      covers: ["F01_07"], sourceIdx: 1
    },
    {
      id: "n10", act: 2, type: "BEAT", stage: "bg_deck", cam: "cam-sailors",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "serious", tone: "转身干脆喝令水手",
      text: "喂——全体各就各位，准备抛锚！八九名水手闻声瞬间奔向缆索与帆桁。",
      covers: ["F01_08"], sourceIdx: 1
    },
    {
      id: "n11", act: 2, type: "BEAT", stage: "bg_deck", cam: "cam-chest",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "grief", tone: "黯然追忆",
      text: "勒克莱尔船长在那不勒斯见完港务司令后心神大乱，次日高烧、三日辞世，已海葬吉廖岛。",
      covers: ["F01_08"], sourceIdx: 1
    },
    {
      id: "n12", act: 2, type: "BEAT", stage: "bg_deck", cam: "cam-chest",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "grief", tone: "苦涩一叹",
      text: "同英国人拼了十年命，最后却像常人般死在床上……我们把勋章和佩剑带回给夫人了。",
      covers: ["F01_08"], sourceIdx: 1
    },
    {
      id: "n13", act: 2, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "morrel", emotion: "neutral", tone: "松了口气，宽慰感叹",
      text: "唉，人终有一死，旧人不去新人哪有出头日。只要爱德蒙担保货物完好……",
      covers: ["F01_09"], sourceIdx: 1
    },
    {
      id: "n14", act: 2, type: "BEAT", stage: "bg_deck", cam: "cam-sailors",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "serious", tone: "自信从容，下令收帆",
      text: "我担保，这趟利润绝不止两万五千法郎！——收中帆与三角帆，全船降帆致哀！",
      covers: ["F01_09"], sourceIdx: 1, unlockNote: "note_25000"
    },
    {
      id: "n15", act: 2, type: "BEAT", stage: "bg_deck", cam: "cam-cabin",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "neutral", tone: "抛下登船缆绳",
      text: "莫雷尔先生请上船！会计唐格拉尔刚出船舱，让他先陪您，我去盯抛锚与降半旗。",
      covers: ["F01_09"], sourceIdx: 1, unlockChars: ["danglars"]
    },
    {
      id: "n16", act: 2, type: "INSPECT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "探索",
      text: "莫雷尔敏捷地抓绳跃上甲板。点击甲板上的三处物件，细看勒克莱尔船长遗物与半开船舱。",
      sourceIdx: 1,
      hotspots: [
        {
          id: "hs_sword", x: 39, y: 89, tag: "海葬与荣誉细节",
          title: "勒克莱尔船长的佩剑与荣誉勋章",
          body: "水手们按古老海礼，将老船长裹进吊床，头脚各绑一枚36磅重炮弹，沉入吉廖岛（Île d'el Giglio）外海。爱德蒙珍重收好他的荣誉军团勋章与佩剑，准备亲手交还船长遗孀。",
          quote: "“头脚各缚一枚三十六磅炮弹，安息于吉廖岛外海。”",
          covers: ["F01_08"]
        },
        {
          id: "hs_cabin", x: 12, y: 58, tag: "关键窥视点",
          title: "半掩着的船长室橡木门",
          body: "就是这道留着缝隙的船长室门——老船长临终托孤那一刻，随船会计唐格拉尔正巧经过门外，将里面发生的一切尽收眼底。",
          quote: "“我经过船长室半开的门前，亲眼看见他交出了包裹和一封信。”",
          covers: ["F01_15"], unlockClue: "半开舱门窥见的密信"
        },
        {
          id: "hs_flag", x: 76, y: 32, tag: "军舰级纪律",
          title: "降半旗致哀与拥戴爱德蒙的水手",
          body: "驶过圆塔后，爱德蒙一声“降帆收索”，水手们像海军战舰般迅捷响应。随后降长旒至半桅、交叉帆桁致哀——这份发自内心的威望，正刺痛着不远处的唐格拉尔。",
          quote: "“命令执行得几乎像一艘军舰般迅捷利落。”",
          covers: ["F01_09"]
        }
      ]
    },

    /* ---------- ACT 3 ---------- */
    {
      id: "n17", act: 3, type: "BEAT", stage: "bg_deck", cam: "cam-cabin",
      location: "1815.2.24 · 法老号甲板", pov: "暗流视角：唐格拉尔",
      speaker: "narrator", emotion: "neutral", tone: "人物白描",
      text: "走来的会计唐格拉尔二十五六岁，削瘦阴沉——对上司谄媚，对下属刻薄，全船厌恶。",
      covers: ["F01_10"], sourceIdx: 2
    },
    {
      id: "n18", act: 3, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "fawn", tone: "低眉顺眼，假笑奉承",
      text: "莫雷尔先生，勒克莱尔船长可是水天之间磨出来的老海员，才配得上贵商行呀。",
      covers: ["F01_11"], sourceIdx: 2
    },
    {
      id: "n19", act: 3, type: "BEAT", stage: "bg_deck", cam: "cam-sailors",
      location: "1815.2.24 · 法老号甲板", pov: "暗流视角：唐格拉尔",
      speaker: "morrel", emotion: "neutral", tone: "目光欣慰追随爱德蒙",
      text: "未必非要年纪大才懂行。瞧爱德蒙操船那股劲儿，压根不用向谁请教。",
      covers: ["F01_11"], sourceIdx: 2
    },
    {
      id: "n20", act: 3, type: "BEAT", stage: "bg_deck", cam: "cam-cabin",
      location: "1815.2.24 · 法老号甲板", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "venom", tone: "斜睨爱德蒙，闪过一道寒光",
      text: "是啊，年少轻狂嘛。老船长刚死便擅自掌权，还在厄尔巴岛白白耽搁了一天半！",
      subtext: {
        label: "掀开账房面具",
        text: "他明知接管指挥是大副本分，却故意把“擅自掌权”与波旁王朝最忌讳的“厄尔巴岛”捆在一起，先在船东心里埋下疑根。"
      },
      covers: ["F01_11"], sourceIdx: 2, unlockClue: "厄尔巴岛停靠一天半", unlockRel: "rel_danglars_envy"
    },
    {
      id: "n21", act: 3, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "暗流视角：唐格拉尔",
      speaker: "morrel", emotion: "suspicious", tone: "推了推金丝眼镜，微微皱眉",
      text: "接管船只是大副职责；但船若没坏，平白停靠厄尔巴岛确实不妥。唐泰斯，过来！",
      covers: ["F01_12"], sourceIdx: 2
    },
    {
      id: "n22", act: 3, type: "BEAT", stage: "bg_deck", cam: "cam-sailors",
      location: "1815.2.24 · 法老号甲板", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "fawn", tone: "阴阳怪气挑拨",
      text: "您瞧，他连答话都要先喊完抛锚口令——简直真把自己当成法老号船长了。",
      covers: ["F01_12"], sourceIdx: 2
    },
    {
      id: "n23", act: 3, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "暗流视角：唐格拉尔",
      speaker: "morrel", emotion: "neutral", tone: "顺口一句，令唐格拉尔脸色一沉",
      text: "他事实上就是船长。年轻又如何？何不干脆正式任命他呢？——阴云掠过唐格拉尔额头。",
      covers: ["F01_12"], sourceIdx: 2
    },
    {
      id: "n24", act: 3, type: "ECHO_CHOICE", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "morrel", emotion: "suspicious", tone: "当面严肃质询",
      text: "爱德蒙，我正想问你：船体完好无损，你为什么要特地停靠厄尔巴岛？",
      sourceIdx: 3,
      choice: {
        eyebrow: "命运抉择点 · 弹性体验，收束正史",
        title: "唐格拉尔正退后半步冷眼旁观，你如何回答莫雷尔？",
        desc: "1815年2月，波旁王朝刚刚复辟，厄尔巴岛正是被流放的拿破仑所在地。面对这记突如其来的发难——",
        options: [
          {
            id: "canon_elba",
            label: "坦然道出真相：遵勒克莱尔船长临终遗命，向贝特朗元帅递交包裹",
            sub: "符合原著正史 · 十九岁的坦荡与赤诚",
            isCanon: true,
            covers: ["F01_13"]
          },
          {
            id: "echo_elba",
            label: "察觉唐格拉尔藏着恶意，先含糊推说遇上逆风临时补给淡水",
            sub: "触发「命运回响」· 看看若爱德蒙生性多疑会怎样",
            isCanon: false,
            echoBeats: [
              {
                speaker: "edmond", emotion: "serious", tone: "压下心跳，不动声色",
                text: "“不过是海面起风、淡水见底，顺路在费拉约港补给罢了，莫雷尔先生。”"
              },
              {
                speaker: "narrator", emotion: "neutral", tone: "命运回响 · 蓝灰倒影",
                text: "若十九岁的爱德蒙此刻已懂得提防人心、藏起锋芒，或许永远不会踏进伊夫堡……但赤诚坦荡的他，从未想过身边人会置他于死地。"
              }
            ]
          }
        ]
      }
    },

    /* ---------- ACT 4 ---------- */
    {
      id: "n25", act: 4, type: "BEAT", stage: "cg_elba", cam: "cam-wide",
      location: "回忆 · 厄尔巴岛费拉约港", pov: "回忆：厄尔巴岛",
      speaker: "edmond", emotion: "neutral", tone: "清澈坦荡",
      text: "我不知包裹里是什么。我只按老船长临终嘱托，亲手交给了大元帅贝特朗。",
      covers: ["F01_13"], sourceIdx: 3
    },
    {
      id: "n26", act: 4, type: "BEAT", stage: "cg_elba", cam: "cam-napoleon",
      location: "回忆 · 厄尔巴岛石台", pov: "回忆：厄尔巴岛",
      speaker: "morrel", emotion: "anxious", tone: "左右张望，急切拉到一旁低问",
      text: "你见到贝特朗元帅了？那……皇帝陛下近来身体可好？",
      covers: ["F01_13"], sourceIdx: 3
    },
    {
      id: "n27", act: 4, type: "BEAT", stage: "cg_elba", cam: "cam-napoleon",
      location: "回忆 · 厄尔巴岛石台", pov: "回忆：厄尔巴岛",
      speaker: "edmond", emotion: "neutral", tone: "微笑回忆",
      text: "很好！我正交包裹时拿破仑走了进来，还主动问起法老号的航期、路线和载货——像想买船似的！",
      covers: ["F01_13"], sourceIdx: 3
    },
    {
      id: "n28", act: 4, type: "BEAT", stage: "cg_elba", cam: "cam-bertrand",
      location: "回忆 · 厄尔巴岛石台", pov: "回忆：厄尔巴岛",
      speaker: "edmond", emotion: "neutral", tone: "带着年轻人受宠若惊的笑意",
      text: "听说船归莫雷尔父子公司，皇帝竟脱口而出：当年驻防瓦朗斯，有位莫雷尔与他同团！",
      covers: ["F01_14"], sourceIdx: 3
    },
    {
      id: "n29", act: 4, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "morrel", emotion: "joy", tone: "狂喜大笑，拍案叫绝",
      text: "那是我叔叔波利卡尔上尉！老近卫军知道皇帝还记得他，准会感动落泪！",
      covers: ["F01_14"], sourceIdx: 3
    },
    {
      id: "n29b", act: 4, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "morrel", emotion: "anxious", tone: "笑容骤收，压低嗓音严厉警告",
      text: "可千万闭嘴，孩子！若让人知道你给元帅送信、同拿破仑搭话，可是会招来灭顶之灾的！",
      covers: ["F01_14"], sourceIdx: 3
    },
    {
      id: "n30", act: 4, type: "BEAT", stage: "bg_deck", cam: "cam-sailors",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "neutral", tone: "全然不以为意，迎向海关官吏",
      text: "我连包裹里装什么都不知道，能惹什么祸？抱歉莫雷尔先生，海关与检疫官上船了。",
      covers: ["F01_14"], sourceIdx: 3
    },
    {
      id: "n31", act: 4, type: "BEAT", stage: "bg_deck", cam: "cam-cabin",
      location: "1815.2.24 · 法老号甲板", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "fawn", tone: "爱德蒙刚转身，幽灵般凑近试探",
      text: "原来停靠费拉约港是老船长遗命？那对了……勒克莱尔船长没托他转交您一封信吗？",
      subtext: {
        label: "窥探他为何骤然提“信”",
        text: "爱德蒙方才只字未提“信件”，唐格拉尔故意抛出这句试探，就是想核实船东莫雷尔是否知道包裹之外还藏着一封密信。"
      },
      covers: ["F01_15"], sourceIdx: 3
    },
    {
      id: "n32", act: 4, type: "BEAT", stage: "bg_deck", cam: "cam-cabin",
      location: "1815.2.24 · 法老号甲板", pov: "暗流视角：唐格拉尔",
      speaker: "morrel", emotion: "suspicious", tone: "眼神一锐，透过镜片直盯",
      text: "没有。等等唐格拉尔——你怎么知道老船长托他带了包裹，还带了一封信？",
      covers: ["F01_15"], sourceIdx: 3
    },
    {
      id: "n33", act: 4, type: "BEAT", stage: "bg_deck", cam: "cam-cabin",
      location: "1815.2.24 · 法老号甲板", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "blush", tone: "被当场戳破偷窥，狼狈涨红了脸！",
      text: "我路过半开的船长室门碰巧瞥见的……许是我看错了！请千万别向唐泰斯提起这事。",
      subtext: {
        label: "识破仓促掩饰",
        text: "一句“许是我看错了”看似退让，却已把“半开舱门、包裹与密信”的怀疑钉进了莫雷尔脑海，同时又堵住了爱德蒙得知自己遭窥视的路。"
      },
      covers: ["F01_15"], sourceIdx: 3, unlockClue: "半开舱门窥见的密信"
    },
    {
      id: "n33b", act: 4, type: "DOCUMENT_INSPECT", stage: "bg_deck", cam: "cam-cabin",
      location: "1815.2.24 · 法老号海关呈报桌", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "检视航海日志与海关呈报单",
      text: "海关检疫官登船核验。请亲检法老号抵港日志中的三处关键记录，看清祸根如何埋下。",
      covers: ["F01_09", "F01_11", "F01_15"], sourceIdx: 3,
      document: {
        eyebrow: "商船档卷 · 法老号抵港呈报",
        title: "法老号航海日志与海关检疫摘录",
        subtitle: "1815年2月24日马赛旧港入港登账——点击三处朱批条款，核验商行利润、厄尔巴停靠与舱室交接",
        envelope: "MORREL & FILS · MARSEILLES · 1815.02.24",
        dateLine: "1815年2月24日 · 马赛圣约翰堡旧港",
        salutation: "呈莫雷尔父子商行船东暨港口检疫署：",
        waxSeal: "港",
        handwritingStyle: "formal-serif",
        doneButtonLabel: "合上航海日志 · 继续剧情",
        paragraphs: [
          ["三桅帆船“法老号”自士麦那返航，途经的里雅斯特与那不勒斯。老船长勒克莱尔病逝后，大副爱德蒙·唐泰斯接掌指挥，", { markId: "m01_cargo", text: "全船货物完好无损，估值利润逾两万五千法郎" }, "。"],
          ["航程异动登账：离那不勒斯后，船只未因船体破损，却奉亡故船长临终遗命", { markId: "m01_elba", text: "绕航厄尔巴岛费拉约港停靠一日半" }, "，由大副独自登岸移交封印包裹。"],
          ["随船会计唐格拉尔口头附记：船长弥留之际曾见", { markId: "m01_door", text: "半掩船长室门内除包裹外似另有一封书信交托" }, "，然船东处并未收到此函。"]
        ],
        enExcerpt: "“As to taking command of the vessel, that was his duty as captain’s mate; as to losing a day and a half off the Island of Elba, he was wrong, unless the vessel needed repairs.”",
        marks: [
          {
            id: "m01_cargo",
            label: "完好货单与两万五千法郎利润",
            tag: "破绽对照 · 功绩",
            body: "法老号此番满载平安返港，爱德蒙担保单趟利润绝不止两万五千法郎；这正是莫雷尔力排众议、当场起意提拔他为正式船长的底气。",
            quote: "“全都完好无损，莫雷尔先生，请相信我的话；我劝您，这趟航行的利润要是有人出价两万五千法郎，您都千万别卖。”",
            covers: ["F01_09"]
          },
          {
            id: "m01_elba",
            label: "厄尔巴岛一日半的政治雷区",
            tag: "致命伏笔 · 1815",
            body: "1815年2月波旁王朝初复辟，厄尔巴岛正是被流放的拿破仑居所。爱德蒙出于水手对船长遗命的赤诚服从独自登岸，却浑然不知这一日半足以招来灭顶之灾。",
            quote: "“我也不知道原因，先生；那是为了履行勒克莱尔船长的临终遗命，他弥留之际交给我一个包裹，嘱咐我转交贝特朗大元帅。”",
            covers: ["F01_11", "F01_13"]
          },
          {
            id: "m01_door",
            label: "半开舱门窥见的神秘书信",
            tag: "暗流隐患 · 偷窥",
            body: "爱德蒙与莫雷尔皆未提过书信，唯独唐格拉尔在半开舱门外偷窥到了“包裹与信”。这条不翼而飞的线索，正牢牢攥在嫉妒成狂的会计手里。",
            quote: "“我路过半开的船长室门碰巧瞥见的……许是我看错了！请千万别向唐泰斯提起这事。”",
            covers: ["F01_15"]
          }
        ]
      }
    },

    /* ---------- ACT 5 ---------- */
    {
      id: "n34", act: 5, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "morrel", emotion: "neutral", tone: "爱德蒙办妥海关归来，盛情邀约",
      text: "货单和检疫都交妥了？今晚来我家吃顿晚饭吧。手头缺钱的话尽管开口。",
      covers: ["F01_16"], sourceIdx: 4
    },
    {
      id: "n35", act: 5, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "neutral", tone: "谢绝借钱，眉眼间满是孝心",
      text: "我攒着近三月全额薪水呢。父亲清贫却极要强，宁肯挨饿也不求人，我得先去看他！",
      covers: ["F01_16"], sourceIdx: 4, unlockChars: ["father"]
    },
    {
      id: "n36", act: 5, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "morrel", emotion: "joy", tone: "哈哈大笑打趣",
      text: "哈哈，接着还得去加泰罗尼亚村见梅塞苔丝吧？她来问过三次船期了，好个漂亮情妇！",
      covers: ["F01_16"], sourceIdx: 4, unlockChars: ["mercedes"]
    },
    {
      id: "n37", act: 5, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "serious", tone: "笑容尽敛，极其郑重维护名节",
      text: "不是情妇，莫雷尔先生——梅塞苔丝是我的未婚妻。",
      covers: ["F01_16"], sourceIdx: 4
    },
    {
      id: "n38", act: 5, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "morrel", emotion: "suspicious", tone: "状似随口试探",
      text: "好孩子，快去吧！对了……勒克莱尔船长临终前，真没留一封信给我？",
      covers: ["F01_17"], sourceIdx: 4
    },
    {
      id: "n39", act: 5, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "neutral", tone: "坦率回答，无意抛出致命伏笔",
      text: "他那时已写不了字。不过提醒我了：我想请两周假——先结婚，再去一趟巴黎。",
      covers: ["F01_17"], sourceIdx: 4, unlockClue: "两周假期将赴巴黎"
    },
    {
      id: "n40", act: 5, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "morrel", emotion: "joy", tone: "重重拍肩，满脸欣慰宣布喜讯",
      text: "卸货整备要三个月，你尽管放假！但三个月后必须归队——法老号不能没有它的船长！",
      covers: ["F01_17"], sourceIdx: 4
    },
    {
      id: "n41", act: 5, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "tears", tone: "热泪盈眶，紧紧握住恩人双手",
      text: "船长？！莫雷尔先生……您成全了我心底最深的盼望！我替父亲和梅塞苔丝叩谢您！",
      covers: ["F01_17"], sourceIdx: 4, unlockRel: "rel_morrel_trust"
    },
    {
      id: "n42", act: 5, type: "ECHO_CHOICE", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "morrel", emotion: "neutral", tone: "临别私下征询意见",
      text: "我留下同唐格拉尔对账。老实说，这趟航行你对他满意吗？当了船长还愿留用他吗？",
      sourceIdx: 4,
      choice: {
        eyebrow: "全书书名首现 · 性格试金石",
        title: "莫雷尔问起你对唐格拉尔的真实评价，你怎么回答？",
        desc: "你知道唐格拉尔一向看你不顺眼，刚才还在船东面前给你下过眼药；但他经手的商行账目确实没有错漏。",
        options: [
          {
            id: "canon_mc",
            label: "公私分明：坦承曾在“基督山岛”冲动约架，但账目无可挑剔",
            sub: "符合原著正史 · 解锁全书第一次提到“基督山岛”",
            isCanon: true,
            covers: ["F01_18"]
          },
          {
            id: "echo_mc",
            label: "趁机预警：如实告发他欺下媚上、刚才就在刻意中伤自己",
            sub: "触发「命运回响」· 若爱德蒙先下手为强",
            isCanon: false,
            echoBeats: [
              {
                speaker: "edmond", emotion: "serious", tone: "犹豫片刻，低声直谏",
                text: "“唐格拉尔嫉妒心极重，刚才还在您面前拿厄尔巴岛挑拨——若留在船上，我实在难安。”"
              },
              {
                speaker: "narrator", emotion: "neutral", tone: "命运回响 · 蓝灰倒影",
                text: "莫雷尔或许会立刻辞退这名阴郁会计，惊天阴谋胎死腹中。但善良的爱德蒙从不愿在背后踩人一脚……"
              }
            ]
          }
        ]
      }
    },
    {
      id: "n43", act: 5, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "neutral", tone: "坦荡诚恳，不掩己过",
      text: "论私交，上次拌嘴我糊涂提出在“基督山岛”停十分钟决斗，被他理智拒绝后便疏远了。",
      covers: ["F01_18"], sourceIdx: 4, unlockNote: "note_montecristo"
    },
    {
      id: "n44", act: 5, type: "BEAT", stage: "bg_deck", cam: "cam-wide",
      location: "1815.2.24 · 法老号甲板", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "serious", tone: "胸怀宽广",
      text: "但论账目唐格拉尔无可挑剔。无论当船长还是大副，我都会敬重船东信任的人！",
      covers: ["F01_18"], sourceIdx: 4
    },

    /* ---------- ACT 6 ---------- */
    {
      id: "n45", act: 6, type: "BEAT", stage: "bg_quay", cam: "cam-quay-sun",
      location: "1815.2.24 · 奥尔良码头与卡纳比埃尔大街", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "明媚奔放",
      text: "爱德蒙跃入小艇直奔卡纳比埃尔大街，眨眼便汇入马赛人引以为傲的五彩喧嚣人潮。",
      covers: ["F01_19"], sourceIdx: 5, unlockNote: "note_canebiere"
    },
    {
      id: "n46", act: 6, type: "BEAT", stage: "bg_quay", cam: "cam-quay-sun",
      location: "1815.2.24 · 卡纳比埃尔大街", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "轻快诙谐",
      text: "马赛人总一本正经地打趣：“要是巴黎有一条卡纳比埃尔大街，巴黎就是个小马赛了。”",
      covers: ["F01_19"], sourceIdx: 5
    },
    {
      id: "n47", act: 6, type: "BEAT", stage: "bg_quay", cam: "cam-quay-shadow",
      location: "1815.2.24 · 法老号船尾阴影", pov: "暗流视角：唐格拉尔",
      speaker: "narrator", emotion: "neutral", tone: "镜头收紧，骤然转冷",
      text: "莫雷尔微笑着目送他消失在阳光里，一转身，却见唐格拉尔正站在身后一动不动。",
      covers: ["F01_20"], sourceIdx: 5
    },
    {
      id: "n48", act: 6, type: "BEAT", stage: "bg_quay", cam: "cam-quay-shadow",
      location: "1815.2.24 · 法老号船尾阴影", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "venom", tone: "静默死盯，全章定格",
      text: "（唐格拉尔也凝神追随着爱德蒙的背影——只是，这两道目光里藏着截然不同的神情。）",
      covers: ["F01_20"], sourceIdx: 5
    },
    {
      id: "n49", act: 6, type: "DEDUCE", stage: "bg_quay", cam: "cam-quay-shadow",
      location: "第一章终幕 · 暗流推理", pov: "读者洞察",
      speaker: "narrator", emotion: "neutral", tone: "章末收束",
      text: "合上第一章的幕布前，串联刚收集到的三条线索，识破唐格拉尔眼神里的杀机。",
      sourceIdx: 5,
      deduce: {
        unlockRel: "rel_danglars_plot",
        eyebrow: "第一章轻推理 · 识破暗流",
        title: "唐格拉尔为什么要先点破‘厄尔巴岛’与‘密信’，随后又急着叫莫雷尔千万别问唐泰斯？",
        desc: "把第一章里看似随口带过的三条线索拼在一起，你会瞬间看穿大仲马埋下的惊天伏笔：",
        clues: [
          "线索① 1815年2月：厄尔巴岛是拿破仑流放地",
          "线索② 唐格拉尔透过半开舱门见过老船长交出密信",
          "线索③ 爱德蒙刚脱口而出：完婚后要去一趟巴黎"
        ],
        options: [
          {
            label: "他真心怕爱德蒙触犯波旁王室律法，想私下替他遮掩",
            correct: false,
            feedback: "再回想他得知爱德蒙要升任船长时掠过额头的阴云——如果他想保护爱德蒙，根本不会第一个向船东告发厄尔巴岛！"
          },
          {
            label: "船东不仅没罚爱德蒙，还要提拔他当船长——唐格拉尔意识到这封‘通拿破仑密信’不能打草惊蛇，要留作更致命的政治陷阱",
            correct: true,
            feedback: "完全洞穿！原本唐格拉尔只想借‘擅自绕航’搞黄爱德蒙的船长之位；发现船东不仅不罚反而护短后，他立刻闭嘴藏锋——把‘厄尔巴岛包裹 + 去巴黎送密信’攒成了足以毁灭爱德蒙一生的政治核弹！"
          },
          {
            label: "他只是账目出了错，怕船东追问老船长留下的对账单",
            correct: false,
            feedback: "连爱德蒙都亲口担保唐格拉尔的账目无可挑剔，他害怕被追问的绝不是财务账本，而是自己偷窥到秘密这件事暴露。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_1815", title: "1815年2月24日：百日王朝倒计时 48 小时！",
      body: "大仲马挑了一个堪称神来之笔的历史日期。1814年拿破仑退位被流放至地中海厄尔巴岛，波旁王朝路易十八复辟，法国政局草木皆兵。就在法老号抵港的仅仅两天后——1815年2月26日，拿破仑便率部秘密逃离厄尔巴岛登陆法国，开启震惊欧洲的‘百日王朝’！所以莫雷尔听到爱德蒙和拿破仑搭过话才会吓得魂飞魄散。"
    },
    {
      id: "note_25000", title: "25,000 法郎净利润是什么概念？",
      body: "1815年法国一个普通水手月薪不过几十法郎，一户清贫工人家庭全年生活费仅约几百法郎。单趟地中海远航净赚 25,000 法郎（相当于数十年普通工人收入），难怪莫雷尔听完立刻笑逐颜开，并愿重用爱德蒙。"
    },
    {
      id: "note_montecristo", title: "书名“基督山岛”的首次现身",
      body: "大多数缩略版都删掉了这一句：在第一章结尾，爱德蒙谈起与唐格拉尔的旧怨时，自嘲年轻冲动曾提出在意大利外海的荒岛‘基督山岛（Île de Monte-Cristo）’停船十分钟决斗。这座此刻无人放在心上的荒岛，将在命运兜转十四年后成为主角重生的名号。"
    },
    {
      id: "note_canebiere", title: "马赛人的骄傲：卡纳比埃尔大街",
      body: "从旧港笔直延伸进城的主干道，清晨五点到晚九点车水马龙、万商云集。马赛建城于公元前600年古希腊福西亚人之手，市民极度自豪，至今仍流传着大仲马笔下那句名言：‘如果巴黎有一条卡纳比埃尔大街，巴黎就是个小马赛了。’"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段 · 法老号抵港（对应第一幕）",
      cn: "1815年2月24日，守护圣母院的瞭望台发出信号：三桅帆船“法老号”正从士麦那、的里雅斯特和那不勒斯返航而来。\n\n照例，一名沿海领航员立刻出港，擦着伊夫堡驶过，在莫尔日乌角与里乌岛之间登上了大船。同样照例，圣约翰堡的平台上很快挤满了看热闹的人；因为在马赛，一艘船的归来向来是件大事，何况“法老号”是在这座古老福西亚城的船厂建造、装配并装货，又属于本地船东。\n\n大船缓缓前行，平安穿过那道仿佛由火山震动劈开的卡拉萨雷涅岛与雅罗斯岛海峡，绕过波梅格岛，只张着三面中帆、大三角帆和后桅纵帆驶来——速度如此迟缓，神态如此哀戚，令岸上人群凭着预感灾祸的本能窃窃私语，猜测船上出了什么变故。不过熟悉航海的内行人一眼便看出，出事的绝不是船本身：它航行得滴水不漏，锚已备妥，船首斜桁的支索已然解开；而在准备引领“法老号”驶入马赛窄口的领航员身旁，站着一位动作敏捷、目光炯炯的年轻人，紧盯着船身的一举一动，利落地复述每一道口令。",
      en: "On the 24th of February, 1815, the look-out at Notre-Dame de la Garde signalled the three-master, the _Pharaon_ from Smyrna, Trieste, and Naples. As usual, a pilot put off immediately, and rounding the Château d’If, got on board the vessel between Cape Morgiou and Rion island. Immediately, and according to custom, the ramparts of Fort Saint-Jean were covered with spectators; it is always an event at Marseilles..."
    },
    {
      act: 2, title: "第二段 · 老船长海葬与降帆致哀（对应第二幕）",
      cn: "弥漫在人群中的隐隐不安，尤其揪紧了圣约翰堡平台上一名观望者的心。他等不及帆船进港，纵身跳上一条小艇，命人奋力划向“法老号”，在拉雷泽尔沃湾迎上了大船。见此人到来，年轻水手离开领航员身旁，脱帽在手，倚在船舷边等候。这是个十八到二十岁的青年，身材高瘦，生着一双动人的黑眼睛和乌木般漆黑的头发；他举手投足间透着自幼与风浪搏斗之人才有的沉着与果决。\n\n“啊！是你啊，唐泰斯！”小艇上的人高声喊道，“到底出了什么事，全船怎么弥漫着这副哀戚气象？”\n“大不幸，莫雷尔先生！”年轻人答道，“对我更是大不幸：在奇维塔韦基亚外海，我们失去了敬爱的勒克莱尔船长。”\n“那货物呢？”船东急忙追问。\n“平安抵港了，莫雷尔先生，这方面您大可满意；只是可怜的勒克莱尔船长……”\n“他去世了——不是落海，是在剧烈痛苦中死于脑热。”说罢他转身喝令水手准备抛锚，八九名水手瞬间各就各位。\n\n爱德蒙补述道：老船长在那不勒斯与港务司令长谈后极度焦虑，二十四小时后发高烧，三日辞世；按海礼头脚各绑一枚三十六磅炮弹海葬于吉廖岛外海，佩剑与荣誉勋章带回给遗孀。唐泰斯担保此行利润逾两万五千法郎；驶过圆塔后利落下令收帆、降半旗致哀，引出刚出船舱的会计唐格拉尔陪船东。",
      en: "The vague disquietude which prevailed among the spectators had so much affected one of the crowd that he did not await the arrival of the vessel in harbor, but jumping into a small skiff, desired to be pulled alongside the _Pharaon_, which he reached as she rounded into La Réserve basin. When the young man on board saw this person approach, he left his station by the pilot, and, hat in hand, leaned over the..."
    },
    {
      act: 3, title: "第三段 · 唐格拉尔的阴郁挑拨（对应第三幕）",
      cn: "新来的是个二十五六岁的男子，相貌颇为阴郁，对上司阿谀谄媚，对下属傲慢刻薄；全船水手讨厌他的程度，恰好同他们爱戴爱德蒙·唐泰斯的程度一样深。\n\n唐格拉尔借赞美老船长经验老到，先讥讽爱德蒙“年少轻狂，船长一咽气便擅自掌权”，随后斜睨着眼闪过一丝仇恨的寒光，指控他纯属贪玩、在厄尔巴岛白白耽误了一天半。莫雷尔反驳大副接管乃职责所在，又见爱德蒙指挥抛锚、降旗致哀干练沉稳，竟脱口而出何不正式任命他当船长——一片阴云瞬间掠过唐格拉尔的额头。",
      en: "The owner did not wait for a second invitation. He seized a rope which Dantès flung to him, and with an activity that would have done credit to a sailor, climbed up the side of the ship, while the young man, going to his task, left the conversation to Danglars, who now came towards the owner. He was a man of twenty-five or twenty-six years of age, of unprepossessing countenance, obsequious to his superiors,..."
    },
    {
      act: 4, title: "第四段 · 厄尔巴岛见皇帝与半开舱门（对应第四幕）",
      cn: "莫雷尔当面询问停靠厄尔巴岛的缘由。唐泰斯坦然回答，是奉勒克莱尔船长临终遗命，将一个包裹亲手交给大元帅贝特朗；交包裹时拿破仑正好走了进来，不仅身体硬朗、盘问船期航线，还一口认出瓦朗斯同团旧部——莫雷尔的叔叔波利卡尔·莫雷尔！莫雷尔喜极之余严厉警告他千万别声张，否则惹来灭顶之灾。\n\n爱德蒙去办海关检疫后，唐格拉尔立刻凑近船东试探：“勒克莱尔船长没托他转交您一封信吗？”被莫雷尔追问怎么知道有包裹和信时，唐格拉尔脸红了一下，自曝路过半开的船长室门碰巧瞥见，急忙请船东千万别问唐泰斯。",
      en: "“Your pardon, M. Morrel,” said Dantès, approaching, “the vessel now rides at anchor, and I am at your service. You hailed me, I think?” Danglars retreated a step or two. “I wished to inquire why you stopped at the Island of Elba?” “I do not know, sir; it was to fulfil the last instructions of Captain Leclere, who, when dying, gave me a packet for Marshal Bertrand.”"
    },
    {
      act: 5, title: "第五段 · 婚约、巴黎之行与“基督山岛”（对应第五幕）",
      cn: "爱德蒙敏捷交妥货单归来，婉拒晚宴与借钱（攒着近三月全额薪水），急着先探望清贫却极要强的老父亲，再去加泰罗尼亚村见梅塞苔丝，并极其郑重地纠正船东的玩笑：“不是情妇，先生，她是我的未婚妻。”\n\n被顺口问及老船长有无遗信时，他答已无法写字，却随即请假两周——先完婚，再去趟巴黎！莫雷尔爽快批了三个月假并许诺助他当上法老号船长，令爱德蒙热泪盈眶。临别莫雷尔问他对唐格拉尔看法，爱德蒙公私分明：坦承曾冲动提出在“基督山岛”停十分钟决斗，但盛赞其账目无可挑剔。",
      en: "At this moment the young man returned; Danglars withdrew. “Well, my dear Dantès, are you now free?” inquired the owner. “Yes, sir.”"
    },
    {
      act: 6, title: "第六段 · 卡纳比埃尔大街与双重视线（对应第六幕）",
      cn: "爱德蒙跃入小艇直抵奥尔良码头，转瞬融入卡纳比埃尔大街的五彩人潮（马赛人自豪地打趣：“如果巴黎有一条卡纳比埃尔大街，巴黎就是个小马赛了。”）。\n\n船东含笑目送着他离去，一转身，却见唐格拉尔站在自己身后，同样凝神追随着那名年轻水手的背影——只是，这两道追随着同一个年轻人的目光里，流露着截然不同的神情。",
      en: "The young sailor jumped into the skiff, and sat down in the stern sheets, with the order that he be put ashore at La Canebière. The two oarsmen bent to their work, and the little boat glided away as rapidly as possible in the midst of the thousand vessels which choke up the narrow way which leads between the two rows of ships from the mouth of the harbor to the Quai d’Orléans. The shipowner, smiling, followed him..."
    }
  ],

  QA_PRESETS: [
    {
      q: "1815年2月24日是什么敏感节点？提拿破仑为什么会掉脑袋？",
      keywords: ["1815", "拿破仑", "厄尔巴", "掉脑袋", "政治", "危险", "波旁"],
      a: "极好的历史敏锐度！1814年拿破仑退位被流放至厄尔巴岛，波旁王室路易十八复辟，法国正处于严防拿破仑党复辟的高压时刻。就在法老号抵港的仅仅 48 小时后（1815年2月26日），拿破仑便秘密逃离厄尔巴岛登陆法国开启‘百日王朝’！因此在复辟政府眼里，给贝特朗元帅送信、私见皇帝完全足以构成叛国重罪。"
    },
    {
      q: "唐格拉尔为什么要先点破‘那封信’，又求船东别问爱德蒙？",
      keywords: ["唐格拉尔", "密信", "信", "脸红", "不让问", "动机"],
      a: "唐格拉尔原本想借‘擅自停靠厄尔巴岛’和‘私藏遗信’搞黄爱德蒙的船长之位。但莫雷尔非但护短，还当面追问他怎么知道有信——唐格拉尔脸红心虚，立刻改口藏锋，不让打草惊蛇，把这颗政治炸弹留到暗处慢慢盘算。"
    },
    {
      q: "第一章就提到‘基督山岛’，这在原著里是真的吗？",
      keywords: ["基督山", "决斗", "书名", "伏笔"],
      a: "千真万确！大仲马在原著第一章结尾亲笔写下：爱德蒙与唐格拉尔拌嘴后曾冲动提出在荒岛‘基督山岛（the Isle of Monte Cristo）’停十分钟决斗。多数缩略本剪掉了这句，我们 100% 完整保留了全书书名的首次现身。"
    },
    {
      q: "为什么船东莫雷尔听到船长死了，第一句先问货物？",
      keywords: ["莫雷尔", "货物", "船长", "冷血", "坏人"],
      a: "这是大仲马极高明的写实笔法！莫雷尔是本地商行老板，一艘满载货物的三桅船关乎全商行存亡。确认 25,000 法郎利润安全后，他立刻展现宽厚重情的一面，力排众议提拔无权无势的十九岁爱德蒙。"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "n01": "./assets/ch01/audio/n01.m4a",
    "n02": "./assets/ch01/audio/n02.m4a",
    "n03": "./assets/ch01/audio/n03.m4a",
    "n04": "./assets/ch01/audio/n04.m4a",
    "n06": "./assets/ch01/audio/n06.m4a",
    "n07": "./assets/ch01/audio/n07.m4a",
    "n08": "./assets/ch01/audio/n08.m4a",
    "n09": "./assets/ch01/audio/n09.m4a",
    "n10": "./assets/ch01/audio/n10.m4a",
    "n11": "./assets/ch01/audio/n11.m4a",
    "n12": "./assets/ch01/audio/n12.m4a",
    "n13": "./assets/ch01/audio/n13.m4a",
    "n14": "./assets/ch01/audio/n14.m4a",
    "n15": "./assets/ch01/audio/n15.m4a",
    "n17": "./assets/ch01/audio/n17.m4a",
    "n18": "./assets/ch01/audio/n18.m4a",
    "n19": "./assets/ch01/audio/n19.m4a",
    "n20": "./assets/ch01/audio/n20.m4a",
    "n21": "./assets/ch01/audio/n21.m4a",
    "n22": "./assets/ch01/audio/n22.m4a",
    "n23": "./assets/ch01/audio/n23.m4a",
    "n24": "./assets/ch01/audio/n24.m4a",
    "n24__e1_0": "./assets/ch01/audio/n24__e1_0.m4a",
    "n24__e1_1": "./assets/ch01/audio/n24__e1_1.m4a",
    "n25": "./assets/ch01/audio/n25.m4a",
    "n26": "./assets/ch01/audio/n26.m4a",
    "n27": "./assets/ch01/audio/n27.m4a",
    "n28": "./assets/ch01/audio/n28.m4a",
    "n29": "./assets/ch01/audio/n29.m4a",
    "n29b": "./assets/ch01/audio/n29b.m4a",
    "n30": "./assets/ch01/audio/n30.m4a",
    "n31": "./assets/ch01/audio/n31.m4a",
    "n32": "./assets/ch01/audio/n32.m4a",
    "n33": "./assets/ch01/audio/n33.m4a",
    "n33b": "./assets/ch01/audio/n33b.m4a",
    "n34": "./assets/ch01/audio/n34.m4a",
    "n35": "./assets/ch01/audio/n35.m4a",
    "n36": "./assets/ch01/audio/n36.m4a",
    "n37": "./assets/ch01/audio/n37.m4a",
    "n38": "./assets/ch01/audio/n38.m4a",
    "n39": "./assets/ch01/audio/n39.m4a",
    "n40": "./assets/ch01/audio/n40.m4a",
    "n41": "./assets/ch01/audio/n41.m4a",
    "n42": "./assets/ch01/audio/n42.m4a",
    "n42__e1_0": "./assets/ch01/audio/n42__e1_0.m4a",
    "n42__e1_1": "./assets/ch01/audio/n42__e1_1.m4a",
    "n43": "./assets/ch01/audio/n43.m4a",
    "n44": "./assets/ch01/audio/n44.m4a",
    "n45": "./assets/ch01/audio/n45.m4a",
    "n46": "./assets/ch01/audio/n46.m4a",
    "n47": "./assets/ch01/audio/n47.m4a",
    "n48": "./assets/ch01/audio/n48.m4a",
    "n49": "./assets/ch01/audio/n49.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_danglars_plot",

  RELATION_GRAPH: {
    viewBox: "0 0 440 320",
    nodes: [
      { id: "edmond", x: 220, y: 160, r: 36, fill: "#1e2a38", stroke: "#d95b5b", strokeWidth: 2.2, name: "爱德蒙", nameSize: 13, nameColor: "#f7f0e2", sub: "19岁大副", subSize: 11, subColor: "#e6c67e", subOffset: 13 },
      { id: "morrel", x: 82, y: 56, r: 32, fill: "#19242f", stroke: "#d9a452", strokeWidth: 1.8, name: "莫雷尔", nameSize: 12, nameColor: "#f4ecdc", sub: "船东", subSize: 11, subColor: "#9e9482", subOffset: 13 },
      {
        id: "danglars", x: 358, y: 56, r: 32, fill: "#26181c", stroke: "#6b9e8d", strokeWidth: 1.8, name: "唐格拉尔", nameSize: 12, nameColor: "#f4ecdc", sub: "随船会计", subSize: 11, subColor: "#f29ea2", subOffset: 13,
        states: [
          { whenRel: "rel_danglars_plot", stroke: "#e05a60" },
          { whenRel: "rel_danglars_envy", stroke: "#e05a60" }
        ]
      },
      { id: "mercedes", x: 82, y: 264, r: 32, fill: "#1a212a", stroke: "#c8a256", strokeWidth: 1.4, name: "梅塞苔丝", nameSize: 12, nameColor: "#f4ecdc", sub: "加泰罗尼亚", subSize: 10, subColor: "#9e9482", subOffset: 13 },
      { id: "father", x: 358, y: 264, r: 32, fill: "#1a212a", stroke: "#c8a256", strokeWidth: 1.4, name: "老唐泰斯", nameSize: 12, nameColor: "#f4ecdc", sub: "父亲", subSize: 11, subColor: "#9e9482", subOffset: 13 }
    ],
    edges: [
      {
        from: "edmond", to: "morrel", stroke: "#6c7a89", strokeWidth: 2,
        pill: { x: 96, y: 96, w: 92, fill: "#0f151d", stroke: "#5c6670", strokeOpacity: 0.5, textColor: "#9e9482", fontSize: 11, label: "赏识信赖" },
        states: [
          { whenRel: "rel_morrel_trust", stroke: "#7fd4ad", pill: { stroke: "#7fd4ad", textColor: "#7fd4ad", label: "力挺提拔船长" } }
        ]
      },
      {
        from: "edmond", to: "danglars", stroke: "#505b66", strokeWidth: 2, dash: "2 4",
        pill: { x: 244, y: 96, w: 118, fill: "#1a1114", stroke: "#505b66", strokeOpacity: 0.65, textColor: "#7b848e", fontSize: 11, label: "暗藏敌意" },
        states: [
          { whenRel: "rel_danglars_plot", stroke: "#e05a60", strokeWidth: 2.6, dash: "6 4", pill: { stroke: "#e05a60", textColor: "#f29ea2", label: "攥密信·暗谋陷害" } },
          { whenRel: "rel_danglars_envy", stroke: "#b34247", strokeWidth: 2, dash: "6 4", pill: { stroke: "#e05a60", textColor: "#f29ea2", label: "嫉恨觊觎船长" } }
        ]
      },
      {
        from: "edmond", to: "mercedes", stroke: "#c8a256", strokeWidth: 1.8, strokeOpacity: 0.75,
        pill: { x: 108, y: 206, w: 76, fill: "#0f151d", stroke: "#c8a256", strokeOpacity: 0.45, textColor: "#e6c67e", fontSize: 11, label: "挚爱未婚妻" }
      },
      {
        from: "edmond", to: "father", stroke: "#c8a256", strokeWidth: 1.8, strokeOpacity: 0.75,
        pill: { x: 256, y: 206, w: 88, fill: "#0f151d", stroke: "#c8a256", strokeOpacity: 0.45, textColor: "#e6c67e", fontSize: 11, label: "清贫老父·奉养" }
      }
    ]
  }
});
