/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第二章：父与子
   Compiled losslessly from 1846 public-domain English translation (PG #1184)
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch02",
  number: 2,
  shortLabel: "第二章",
  title: "父与子",
  fullTitle: "第一卷 第二章：父与子",
  cover: "./assets/ch02/bg_reserve_tavern.webp",
  sizeLabel: "381KB",
  summary: "梅扬林荫道四楼的旱金莲、用60法郎硬扛三个月的骄傲老父、贪婪酸讽的裁缝邻居卡德鲁斯，以及初春梧桐树下唐格拉尔布下的第一场杀局。",
  castPreview: [
    { name: "爱德蒙", meta: "19岁大副", src: "./assets/ch01/edmond_neutral.webp", border: "#d95b5b" },
    { name: "老唐泰斯", meta: "爱德蒙之父", src: "./assets/ch02/father_neutral.webp", border: "#c7b292" },
    { name: "卡德鲁斯", meta: "裁缝邻居", src: "./assets/ch02/caderousse_neutral.webp", border: "#d48a42" },
    { name: "唐格拉尔", meta: "随船会计", src: "./assets/ch01/danglars_neutral.webp", border: "#6b9e8d" }
  ],
  nextChapterId: "ch03",
  nextChapterPreview: "第三章：加泰罗尼亚人（梅塞苔丝与费尔南登场）",
  endingTitle: "父与子 · 寒楼与阴谋",
  endingQuote: "“我怕他们看出我饿着肚子等你回来……如今你平安回来了，什么苦都过去了。”",
  deduceSummary: "洞悉街角联手：贪婪与妒忌在拉雷泽尔沃酒馆合流",
  endingPlate: "bg_reserve_tavern",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第二章全部 18 处原著关键情节：从梅扬林荫道四楼窗台的旱金莲、老父为保儿子名声仅靠60法郎硬扛三个月、爱德蒙倒空金币护父体面，到塞纳克街角唐格拉尔与卡德鲁斯合谋、初春梧桐小鸟下酒馆守株待兔并牵出21岁加泰罗尼亚表哥的致命伏笔。",
  endingHighlights: [
    { label: "已收录关键线索", value: "140法郎逼债 · 塞纳克街角 · 21岁表哥" },
    { label: "剧场声画演出", value: "4 位马赛众生相 · 沉浸群像演绎" }
  ],
  defaultUnlockedChars: ["edmond", "father"],
  defaultUnlockedNotes: ["note_100louis"],
  defaultUnlockedRels: ["rel_father_bond"],
  characterOrder: ["edmond", "father", "caderousse", "danglars", "mercedes", "cousin"],
  emotionSets: {
    edmond:     [["neutral","朝气"],["grief","痛悼"],["serious","肃穆"],["tears","热泪"]],
    father:     [["neutral","慈爱"],["weak","虚弱"],["joy","喜极"]],
    caderousse: [["neutral","豪爽"],["greedy","贪婪"],["sneer","酸讽"],["angry","怨毒"]],
    danglars:   [["neutral","冷眼"],["fawn","谄媚"],["venom","阴鸷"],["blush","脸红"]]
  },

  ASSETS: {
    bg_meilhan_room:    "./assets/ch02/bg_meilhan_room.webp",
    cg_coins_table:     "./assets/ch02/cg_coins_table.webp",
    bg_reserve_tavern:  "./assets/ch02/bg_reserve_tavern.webp",
    edmond_neutral:     "./assets/ch01/edmond_neutral.webp",
    edmond_grief:       "./assets/ch01/edmond_grief.webp",
    edmond_serious:     "./assets/ch01/edmond_serious.webp",
    edmond_tears:       "./assets/ch01/edmond_tears.webp",
    danglars_neutral:   "./assets/ch01/danglars_neutral.webp",
    danglars_fawn:      "./assets/ch01/danglars_fawn.webp",
    danglars_venom:     "./assets/ch01/danglars_venom.webp",
    danglars_blush:     "./assets/ch01/danglars_blush.webp",
    father_neutral:     "./assets/ch02/father_neutral.webp",
    father_weak:        "./assets/ch02/father_weak.webp",
    father_joy:         "./assets/ch02/father_joy.webp",
    caderousse_neutral: "./assets/ch02/caderousse_neutral.webp",
    caderousse_greedy:  "./assets/ch02/caderousse_greedy.webp",
    caderousse_sneer:   "./assets/ch02/caderousse_sneer.webp",
    caderousse_angry:   "./assets/ch02/caderousse_angry.webp"
  },

  FACT_MANIFEST: [
    { id: "F02_01", act: 1, mode: "主线", label: "奔赴梅扬林荫道四楼", detail: "撇下仍在船东耳边播撒恶意的唐格拉尔，爱德蒙走完卡纳比埃尔大街、转入诺阿耶街，走进梅扬林荫道左侧小楼，一口气奔上漆黑四楼，一手扶栏一手按住剧烈心跳，停在半掩的房门前。" },
    { id: "F02_02", act: 1, mode: "主线+热点", label: "窗台旱金莲与喜极重逢", detail: "老唐泰斯尚不知法老号归港，正踩在椅子上用颤抖的手把旱金莲与铁线莲绑上窗台花架；爱德蒙从背后抱住他，老人苍白颤抖倒进儿子怀里：‘突如其来的欢喜……我觉得快要高兴死了！’" },
    { id: "F02_03", act: 1, mode: "主线+热点", label: "二十岁船长与一百路易年薪", detail: "爱德蒙愧疚于好事源于勒克莱尔船长病逝，但难掩喜悦：二十岁当船长、年薪一百路易外加利润分成！他许诺用第一笔钱给父亲买带花园小屋种铁线莲、旱金莲与忍冬——老人却突然体力不支向后仰倒。" },
    { id: "F02_04", act: 1, mode: "主线+热点", label: "空荡橱柜：一滴酒也没了", detail: "爱德蒙慌忙找酒提神，拉开两三个橱柜却空空如也、一滴酒也没有。望着老人干瘪苍白的脸颊与空橱柜，爱德蒙面色发白、额头渗汗：‘三个月前我明明留了二百法郎！’" },
    { id: "F02_05", act: 2, mode: "主线", label: "140法郎逼债与60法郎度日", detail: "老父道出实情：邻居卡德鲁斯来讨爱德蒙临走忘还的140法郎旧债，扬言老人不还就去莫雷尔先生那里讨债；老人怕毁了儿子前程，从200法郎里拿出140法郎还清，靠仅剩的60法郎硬撑三个月！爱德蒙心碎跪倒在地。" },
    { id: "F02_06", act: 2, mode: "主线", label: "倒空金币与骄傲老父的体面", detail: "爱德蒙把口袋里的十二枚金币、五六枚五法郎银币和零钱全倒在桌上；老人眉开眼笑却执意省着花，怕街坊看出自己饿着等儿子归来。爱德蒙劝他请个女仆，并说船舱小木箱藏着走私咖啡和好烟丝明天拿回。" },
    { id: "F02_07", act: 3, mode: "主线", label: "卡德鲁斯登场：嘴甜心酸", detail: "楼梯口响起脚步声，爱德蒙敏锐低语‘又是嘴里说一套心里想一套’。门口现出25至26岁黑发蓄须的裁缝卡德鲁斯，手里抓着一块准备改翻领的呢料，操着浓重马赛口音露出一口象牙白牙寒暄。" },
    { id: "F02_08", act: 3, mode: "主线", label: "两清敲打与唐格拉尔报信", detail: "卡德鲁斯阴阳怪气强调‘借钱两清’，爱德蒙郑重回应‘债可清，恩难忘’；卡德鲁斯随即透露自己去港口配棕色呢料时，正好撞见刚从士麦那归来的唐格拉尔才知爱德蒙已回家。" },
    { id: "F02_09", act: 3, mode: "选择+主线", label: "贪婪眼神与善意圆谎", detail: "卡德鲁斯瞥见桌上金币银币，黑眼闪过一道贪婪寒光。爱德蒙机警护住老父体面，佯称那是父亲故意倒出私房钱宽慰自己，还大方问卡德鲁斯缺不缺钱；卡德鲁斯嘴硬谢绝，暗怀芥蒂。" },
    { id: "F02_10", act: 4, mode: "主线", label: "刺探船东晚宴与不靠拍马屁", detail: "卡德鲁斯故意提爱德蒙推掉莫雷尔晚宴，令老唐泰斯惊叹儿子受赏识又感动其孝心；卡德鲁斯冷嘲‘想当船长总得拍老板马屁’，爱德蒙坦荡回敬‘我不靠拍马屁也能当船长’。" },
    { id: "F02_11", act: 4, mode: "主线", label: "圣尼古拉堡后的梅塞苔丝", detail: "卡德鲁斯提及圣尼古拉堡后加泰罗尼亚村的梅塞苔丝。老唐泰斯慈爱祝福‘愿上帝赐福于你的妻子，如赐福于我的儿子’，爱德蒙向老父请辞动身探望未婚妻。" },
    { id: "F02_12", act: 4, mode: "选择+主线", label: "一打追求者与坚定信任", detail: "卡德鲁斯酸讽梅塞苔丝还不是妻子、身后跟着一打条件极好的追求者，暗示‘若当不成船长她可未必肯嫁’；爱德蒙难掩一丝不安却仍坚定宣布‘无论当不当船长，她都会忠于我’，亲吻老父后离去。" },
    { id: "F02_13", act: 5, mode: "主线", label: "塞纳克街角的阴谋汇合", detail: "爱德蒙走后不久，卡德鲁斯告辞下楼，径直走向塞纳克街角——唐格拉尔竟然一直在那里等他回报消息！" },
    { id: "F02_14", act: 5, mode: "主线", label: "卡德鲁斯添油加醋泄怨", detail: "卡德鲁斯把爱德蒙好心维护父亲体面的借钱话扭曲成‘得意忘形、傲慢透顶，像银行家一样施舍我，忘了当初谁递给他第一批银币’，咒骂他当不成船长才活该。" },
    { id: "F02_15", act: 5, mode: "主线", label: "唐格拉尔亮出毒心", detail: "唐格拉尔冷冷吐出全章最阴森的宣言：‘只要我们愿意，他就永远只能留在原地——甚至变得比现在更惨！’随后追问那位加泰罗尼亚美人的隐情。" },
    { id: "F02_16", act: 5, mode: "主线", label: "伏笔新人物：21岁炽热表哥", detail: "卡德鲁斯透露在老检疫所路一带多次撞见：17岁的梅塞苔丝每次进城，总跟着一个21岁、高大魁梧、黑眸古铜红肤、眼神炽热的加泰罗尼亚‘表哥’，显然正在热烈追求她！" },
    { id: "F02_17", act: 5, mode: "主线", label: "唐格拉尔请客：拉马尔格酒", detail: "听说爱德蒙已去加泰罗尼亚村，唐格拉尔立刻提议去必经之路上的拉雷泽尔沃酒馆喝拉马尔格葡萄酒守株待兔——‘只要看他回来时的脸色就全清楚了’；听说唐格拉尔买单，卡德鲁斯立刻应承。" },
    { id: "F02_18", act: 5, mode: "主线+推理", label: "潘菲尔老爹与初春梧桐树下", detail: "酒馆老板潘菲尔老爹证实爱德蒙不到十分钟前刚经过。两人在初春抽芽的法国梧桐与无花果树荫下要了一瓶酒两只杯子落座——枝头小鸟正欢唱初春晴日，树下暗谋已然合拢。" }
  ],

  ENTITIES: {
    edmond: {
      kind: "char", name: "爱德蒙·唐泰斯", en: "Edmond Dantès",
      tier: "核心主角", meta: "男 · 19岁 · 法老号大副",
      portrait: "edmond_neutral", aliases: ["爱德蒙·唐泰斯", "爱德蒙", "唐泰斯"],
      bioByAct: [
        { minAct: 1, bio: "十九岁的年轻大副，回港第一站便婉拒船东晚宴，怀着即将出任船长（年薪一百路易）的喜悦奔回梅扬林荫道四楼探望老父。", rel: "深爱并孝敬老父的赤诚青年" },
        { minAct: 3, bio: "得知父亲靠60法郎硬撑三个月后痛哭倾囊，更在卡德鲁斯面前机警撒了个善意谎言护住老父体面——却没料到这番好心被嫉妒扭曲成‘傲慢施舍’。", rel: "正奔赴加泰罗尼亚村探望未婚妻梅塞苔丝" }
      ]
    },
    father: {
      kind: "char", name: "路易·唐泰斯", en: "Louis Dantès",
      tier: "重要配角", meta: "男 · 64岁 · 爱德蒙之父",
      portrait: "father_neutral", aliases: ["路易·唐泰斯", "老唐泰斯", "父亲", "老人"],
      bioByAct: [
        { minAct: 1, bio: "独居在梅扬林荫道四楼狭小阁楼里的银发老人，穿着手缝补丁的灰褐旧衣，爱在窗台养旱金莲与铁线莲。极有骨气与体面，宁肯忍饥挨饿也不向旁人求助。", rel: "爱德蒙最牵挂的至亲" },
        { minAct: 2, bio: "为了不让邻居卡德鲁斯跑去船东莫雷尔面前败坏儿子名声，咬牙从儿子留下的200法郎里拿出140法郎替他还债，整整三个月仅靠60法郎度日，虚弱到几乎晕倒。", rel: "听到儿子将当船长并归家后喜极而泣" }
      ]
    },
    caderousse: {
      kind: "char", name: "加斯帕尔·卡德鲁斯", en: "Gaspard Caderousse",
      tier: "活跃人物", meta: "男 · 26岁 · 马赛裁缝邻居",
      portrait: "caderousse_neutral", aliases: ["加斯帕尔·卡德鲁斯", "卡德鲁斯"],
      bioByAct: [
        { minAct: 1, bio: "住在唐泰斯父子楼下的26岁马赛裁缝，黑卷发蓄大胡子、脖挂亮黄软皮尺。三个月前曾趁爱德蒙出海，拿去船东处告状相逼，从老唐泰斯手里收走了140法郎旧债。", rel: "表面热络、实则爱财多嘴的邻居" },
        { minAct: 3, bio: "操着浓重马赛口音、露着一口象牙白牙上门“道贺”，看到桌上金币瞬间眼露贪婪，又不断拿船东晚宴和梅塞苔丝的追求者旁敲侧击。", rel: "嘴上称兄道弟，心底满是嫉妒与酸意" },
        { minAct: 5, bio: "其实是被唐格拉尔派上楼探口风的！下楼后在塞纳克街角与唐格拉尔汇合，添油加醋诋毁爱德蒙傲慢，为了蹭一顿拉马尔格酒便欣然跟着去酒馆守株待兔。", rel: "贪杯耳软，已被唐格拉尔顺手拉进阴谋阵营" }
      ]
    },
    danglars: {
      kind: "char", name: "唐格拉尔", en: "Danglars",
      tier: "核心反派", meta: "男 · 26岁 · 随船会计",
      portrait: "danglars_neutral", aliases: ["唐格拉尔"],
      bioByAct: [
        { minAct: 1, bio: "法老号随船会计，削瘦阴郁、耳后插着白鹅毛笔。在港口“偶遇”卡德鲁斯，借机把爱德蒙归来与升任船长的风声吹了过去。", rel: "在暗处穿针引线的冷酷算计者" },
        { minAct: 5, bio: "专门守在塞纳克街角等卡德鲁斯回报，一句‘只要我们愿意，他就永远留在原地甚至更惨’彻底暴露毒心；得知梅塞苔丝身边有个炽热表哥后，立刻请酒直奔拉雷泽尔沃酒馆布局。", rel: "正在编织毁灭爱德蒙的致命罗网" }
      ]
    },
    morrel: {
      kind: "char", name: "皮埃尔·莫雷尔", en: "Pierre Morrel",
      tier: "核心人物（第一章登场）", meta: "男 · 48岁 · 法老号船东",
      badge: "👓", aliases: ["莫雷尔先生", "莫雷尔"],
      bioByAct: [
        { minAct: 1, bio: "宽厚精明的马赛大船东，有意提拔20岁的爱德蒙出任法老号船长（年薪一百路易加利润分成），还曾盛情邀爱德蒙去家中吃晚饭。", rel: "赏识爱德蒙的恩人兼雇主" }
      ]
    },
    leclere: {
      kind: "char", name: "勒克莱尔船长", en: "Captain Leclère",
      tier: "提及人物", meta: "男 · 已故 · 原法老号船长",
      badge: "⚓", aliases: ["勒克莱尔船长", "勒克莱尔"],
      bioByAct: [
        { minAct: 1, bio: "在奇维塔韦基亚外海突发脑热病逝的老船长。正因他的辞世，爱德蒙才得以凭出色航海本领有望破格升任法老号船长。", rel: "已故老船长，临终曾托爱德蒙送包裹至厄尔巴岛" }
      ]
    },
    mercedes: {
      kind: "char", name: "梅塞苔丝", en: "Mercédès",
      tier: "核心人物（下一章正式登场）", meta: "女 · 17岁 · 加泰罗尼亚村姑娘",
      badge: "🌹", aliases: ["梅塞苔丝", "加泰罗尼亚美人"],
      bioByAct: [
        { minAct: 1, bio: "居住在圣尼古拉堡背后加泰罗尼亚村的17岁绝色姑娘，爱德蒙深爱的未婚妻。老唐泰斯由衷祝福她早日过门。", rel: "爱德蒙此刻正快步奔向她" },
        { minAct: 5, bio: "据卡德鲁斯透露，17岁的梅塞苔丝追求者众多，每次进城身边总跟着一位眼神炽热的21岁加泰罗尼亚表哥。", rel: "即将成为唐格拉尔借刀杀人的关键突破口" }
      ]
    },
    cousin: {
      kind: "char", name: "神秘的加泰罗尼亚“表哥”", en: "The Catalan Cousin",
      tier: "伏笔新人物（第三章登场）", meta: "男 · 21岁 · 黑眸古铜肤色",
      badge: "🗡", aliases: ["加泰罗尼亚表哥", "表哥"],
      bioByAct: [
        { minAct: 1, bio: "卡德鲁斯在老检疫所路多次撞见的21岁高大青年：黑眸、红铜肤色、眼神炽热，梅塞苔丝称他为表哥，实则显然对17岁的梅塞苔丝爱慕至深。", rel: "唐格拉尔正准备利用这股情敌妒火（第三章揭晓姓名）" }
      ]
    },
    pamphile: {
      kind: "char", name: "潘菲尔老爹", en: "Père Pamphile",
      tier: "马赛酒馆店主", meta: "男 · 老年 · 拉雷泽尔沃酒馆老板",
      badge: "🍷", aliases: ["潘菲尔老爹"],
      bioByAct: [
        { minAct: 1, bio: "马赛近郊拉雷泽尔沃海滨酒馆的店主，十分钟前亲眼看见心急如焚的爱德蒙从门前快步经过、直奔加泰罗尼亚村。", rel: "无意间替唐格拉尔确认了爱德蒙的行踪" }
      ]
    },
    meilhan: {
      kind: "lore", name: "梅扬林荫道", en: "Allées de Meilhan",
      tier: "19世纪马赛地标", meta: "卡纳比埃尔大街延伸段",
      badge: "🌳", aliases: ["梅扬林荫道", "诺阿耶街"],
      bioByAct: [
        { minAct: 1, bio: "从卡纳比埃尔大街经诺阿耶街延伸出去的林荫大道。路左侧一栋朴素小楼的四楼阁楼，便是老唐泰斯清贫却整洁的住所。", rel: "爱德蒙在马赛最温暖的家" }
      ]
    },
    catalans: {
      kind: "lore", name: "加泰罗尼亚村", en: "Village of the Catalans",
      tier: "关键剧情地标", meta: "圣尼古拉堡背后的海滨渔村",
      badge: "🏘", aliases: ["加泰罗尼亚村", "圣尼古拉堡"],
      bioByAct: [
        { minAct: 1, bio: "坐落在马赛圣尼古拉堡背后海岬上的西班牙移民渔村，居民世代保持着独立的语言与婚俗。梅塞苔丝便住在这里。", rel: "第三章的核心舞台" }
      ]
    },
    la_reserve: {
      kind: "lore", name: "拉雷泽尔沃酒馆", en: "La Réserve",
      tier: "阴谋诞生地", meta: "马赛近郊海滨花园酒馆",
      badge: "🍇", aliases: ["拉雷泽尔沃酒馆", "拉雷泽尔沃", "拉马尔格酒"],
      bioByAct: [
        { minAct: 1, bio: "坐落在通往加泰罗尼亚村必经之路上的著名海滨酒馆，以甘烈醇厚的拉马尔格（La Malgue）葡萄酒与面海梧桐树荫闻名——这里也将成为整场冤案密谋的起点。", rel: "唐格拉尔与卡德鲁斯守株待兔之地" }
      ]
    },
    senac: {
      kind: "lore", name: "塞纳克街角", en: "Rue Senac",
      tier: "暗流接头点", meta: "紧邻梅扬林荫道的街巷",
      badge: "🕯", aliases: ["塞纳克街角", "塞纳克街", "老检疫所路"],
      bioByAct: [
        { minAct: 1, bio: "紧邻梅扬林荫道的小街。唐格拉尔早已算准时间躲在这里等卡德鲁斯下楼回报，证明卡德鲁斯上楼“道贺”根本不是巧合。", rel: "两位阴谋家首次正式合流之地" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral: "平静",
    grief:   "痛悼心碎",
    serious: "肃穆坚定",
    tears:   "含泪动容",
    weak:    "苍白虚弱",
    joy:     "喜极眉开",
    greedy:  "眼露贪婪",
    sneer:   "酸讽阴阳",
    angry:   "愤懑怨毒",
    fawn:    "低眉谄媚",
    venom:   "阴鸷杀意",
    blush:   "脸红心虚"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "全书旁白 · 1815年马赛",
      tier: "专属旁白", gender: "male", age: "沉稳中低音",
      ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，语速略缓，带出父子温情与暗流反差"
    },
    edmond: {
      name: "爱德蒙·唐泰斯", role: "19岁 · 法老号大副",
      tier: "主角专属声线", gender: "male", age: "清朗青年男声",
      ring: "ring-edmond", entityId: "edmond",
      defaultPitch: 1.12, defaultRate: 1.06,
      voiceNote: "沿用第一章专属声线，对老父温柔热切，对卡德鲁斯克制有礼"
    },
    father: {
      name: "路易·唐泰斯", role: "64岁 · 爱德蒙之父",
      tier: "人物专属声线", gender: "male", age: "苍老慈祥轻缓男声",
      ring: "ring-morrel", entityId: "father",
      defaultPitch: 0.80, defaultRate: 0.86,
      voiceNote: "略带虚弱气声与老派克制自尊，提到儿子时充满温柔暖意"
    },
    caderousse: {
      name: "加斯帕尔·卡德鲁斯", role: "26岁 · 马赛裁缝邻居",
      tier: "主角专属声线", gender: "male", age: "粗犷圆滑大嗓门男声",
      ring: "ring-danglars", entityId: "caderousse",
      defaultPitch: 1.00, defaultRate: 1.08,
      voiceNote: "大嗓门马赛市井腔调，笑声浮夸、酸言酸语时语速上扬"
    },
    danglars: {
      name: "唐格拉尔", role: "26岁 · 法老号随船会计",
      tier: "主角专属声线", gender: "male", age: "冷涩阴滑青年男声",
      ring: "ring-danglars", entityId: "danglars",
      defaultPitch: 0.96, defaultRate: 0.90,
      voiceNote: "沿用第一章专属声线，低沉冷静、句句引导他人开口"
    }
  },

  STAGE_ANCHORS: {
    bg_meilhan_room: {
      chars: {
        father: { x: 31, y: 50, w: 24, h: 46, label: "老唐泰斯", aliases: ["老唐泰斯", "父亲"] }
      },
      props: [
        { id: "flowers",  x: 12, y: 54, w: 22, h: 52, label: "旱金莲与铁线莲", keywords: ["旱金莲", "铁线莲", "花架", "忍冬", "花园"] },
        { id: "cupboard", x: 82, y: 50, w: 32, h: 42, label: "空荡碗柜", keywords: ["柜子", "一滴酒", "喝酒", "没了"] },
        { id: "pitcher",  x: 73, y: 74, w: 24, h: 16, label: "清贫空桌", keywords: ["两百法郎", "六十法郎", "硬撑", "吃不了"] },
        { id: "bed",      x: 53, y: 60, w: 32, h: 18, label: "阁楼窄床", keywords: ["歇会儿"] }
      ]
    },
    cg_coins_table: {
      chars: {
        edmond:     { x: 28, y: 53, w: 36, h: 46, label: "爱德蒙", aliases: ["爱德蒙", "小子"] },
        father:     { x: 56, y: 64, w: 44, h: 48, label: "老唐泰斯", aliases: ["老唐泰斯", "父亲"] },
        caderousse: { x: 78, y: 44, w: 24, h: 36, label: "卡德鲁斯", aliases: ["卡德鲁斯", "裁缝", "老邻居"] }
      },
      props: [
        { id: "coins", x: 35, y: 84, w: 36, h: 14, label: "金币与银币", keywords: ["金币", "银币", "发大财", "钱袋", "缺钱", "还清"] }
      ]
    },
    bg_reserve_tavern: {
      chars: {
        caderousse: { x: 31, y: 65, w: 46, h: 44, label: "卡德鲁斯", aliases: ["卡德鲁斯"] },
        danglars:   { x: 74, y: 64, w: 42, h: 48, label: "唐格拉尔", aliases: ["唐格拉尔"] }
      },
      props: [
        { id: "wine",   x: 54, y: 81, w: 32, h: 24, label: "拉马尔格红酒", keywords: ["拉马尔格", "酒杯", "碰响", "请客", "酒馆"] },
        { id: "birds",  x: 37, y: 17, w: 28, h: 14, label: "梧桐枝头欢鸟", keywords: ["梧桐", "欢鸟", "啼鸣"] },
        { id: "harbor", x: 52, y: 42, w: 44, h: 16, label: "远方马赛海港", keywords: ["港口", "法老号", "老检疫所"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "四楼的旱金莲" },
    { id: 2, label: "第二幕", title: "六十法郎的骄傲" },
    { id: 3, label: "第三幕", title: "门口的黄皮尺" },
    { id: 4, label: "第四幕", title: "蜜里藏刀" },
    { id: 5, label: "第五幕", title: "梧桐树下的杀局" }
  ],

  SCRIPT: [
    /* ---------- ACT 1: ALLEES DE MEILHAN ---------- */
    {
      id: "c2_01", act: 1, type: "BEAT", stage: "bg_meilhan_room", cam: "cam-wide",
      location: "1815.2.24 · 梅扬林荫道四楼", pov: "视角：爱德蒙",
      speaker: "narrator", emotion: "neutral", tone: "急切归家",
      text: "撇下仍在构陷的唐格拉尔，爱德蒙拐过诺阿耶街、奔上梅扬林荫道漆黑的四楼。",
      covers: ["F02_01"], sourceIdx: 0
    },
    {
      id: "c2_02", act: 1, type: "BEAT", stage: "bg_meilhan_room", cam: "cam-if",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "narrator", emotion: "neutral", tone: "温情一幕",
      text: "半掩门内，尚不知船归的老唐泰斯正踩在椅子上，颤巍巍把旱金莲与铁线莲绑上花架。",
      covers: ["F02_02"], sourceIdx: 0
    },
    {
      id: "c2_03", act: 1, type: "BEAT", stage: "bg_meilhan_room", cam: "cam-if",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "tears", tone: "从背后一把紧紧抱住老父",
      text: "父亲！我的好父亲！我回来啦！",
      covers: ["F02_02"], sourceIdx: 0
    },
    {
      id: "c2_04", act: 1, type: "BEAT", stage: "bg_meilhan_room", cam: "cam-if",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "father", emotion: "weak", tone: "惊呼转身，苍白颤抖倒进儿子怀里",
      text: "爱德蒙……我没料到你突然回来！这阵欢喜来得太猛，天哪，我觉得快要高兴死了！",
      covers: ["F02_02"], sourceIdx: 0
    },
    {
      id: "c2_05", act: 1, type: "BEAT", stage: "bg_meilhan_room", cam: "cam-wide",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "neutral", tone: "扶稳父亲，难掩兴奋报喜",
      text: "勒克莱尔船长去世了……承蒙莫雷尔先生厚爱，我二十岁就能当船长、年薪一百路易加分红！",
      callback: {
        fromLabel: "第一章 · 第五幕《法老号甲板》",
        title: "莫雷尔的船长许诺",
        quote: "“卸货整备要三个月，你尽管放假！但三个月后必须归队——法老号不能没有它的船长！”",
        note: "爱德蒙刚在码头领下这份天大喜讯，便一刻不停跑回梅扬林荫道四楼报喜，却还不知道父亲这三月正忍饥挨饿。"
      },
      covers: ["F02_03"], sourceIdx: 0, unlockNote: "note_100louis"
    },
    {
      id: "c2_06", act: 1, type: "BEAT", stage: "bg_meilhan_room", cam: "cam-if",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "tears", tone: "满眼憧憬，忽然察觉异样",
      text: "拿到第一笔钱，我就给您买带花园的小屋种旱金莲和忍冬……咦？父亲，您怎么脸色发白？！",
      covers: ["F02_03"], sourceIdx: 0
    },
    {
      id: "c2_07", act: 1, type: "BEAT", stage: "bg_meilhan_room", cam: "cam-fort",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "father", emotion: "weak", tone: "体力不支猛然向后仰倒，却仍阻拦",
      text: "没事，歇会儿就好……别、别翻柜子找酒了，我用不着喝酒……",
      covers: ["F02_03", "F02_04"], sourceIdx: 0
    },
    {
      id: "c2_08", act: 1, type: "INSPECT", stage: "bg_meilhan_room", cam: "cam-wide",
      location: "1815.2.24 · 梅扬林荫道四楼小屋", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "探索",
      text: "爱德蒙心头猛地一沉，环顾这间一尘不染却冷清得过分的小屋。点击三处细节探查真相。",
      sourceIdx: 0,
      hotspots: [
        {
          id: "hs2_flowers", x: 14, y: 56, tag: "穷困中的生活诗意",
          title: "窗台攀爬的旱金莲与铁线莲",
          body: "老人生活极其拮据，却把窗台打理得生机盎然。爱德蒙最懂父亲的心意，一报完升船长的喜讯，立刻许诺买一栋种满旱金莲、铁线莲和忍冬的小花园房。",
          quote: "“老人踩在椅子上，用颤抖的手把旱金莲与铁线莲绑上窗台花架。”",
          covers: ["F02_02", "F02_03"]
        },
        {
          id: "hs2_cupboard", x: 80, y: 50, tag: "心碎的证据",
          title: "空空如也的旧木橱柜",
          body: "爱德蒙一连拉开两三个木橱柜——里面干干净净，连一滴葡萄酒、一块多余的面包都没有！老人的虚弱根本不是“高兴过度”，而是长期挨饿。",
          quote: "“不用找了……家里已经没有酒了。”",
          covers: ["F02_04"], unlockClue: "空荡橱柜与滴酒无存"
        },
        {
          id: "hs2_father", x: 33, y: 40, tag: "清贫老父的骨气",
          title: "干瘪苍白的脸颊与补丁旧衣",
          body: "短短三个月不见，老人脸颊深深凹陷下去，身上旧灰褐外衣满是细密补丁。面对惊恐追问的儿子，老人仍微笑着说：“只要你回来了，我就什么都没缺过。”",
          quote: "“爱德蒙交替看着老人干瘪苍白的脸颊与空荡橱柜，额头渗出冷汗。”",
          covers: ["F02_04"]
        }
      ]
    },

    /* ---------- ACT 2: SIXTY FRANCS & GOLD COINS ---------- */
    {
      id: "c2_09", act: 2, type: "BEAT", stage: "bg_meilhan_room", cam: "cam-fort",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "grief", tone: "脸色惨白，擦去额头冷汗",
      text: "怎么会连一滴酒都没了？！三个月前出海时，我明明留给您整整两百法郎啊！",
      covers: ["F02_04"], sourceIdx: 1
    },
    {
      id: "c2_10", act: 2, type: "BEAT", stage: "bg_meilhan_room", cam: "cam-if",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "father", emotion: "weak", tone: "支支吾吾，满心只想护着儿子",
      text: "你走得急，忘了还邻居卡德鲁斯欠款……他说我若不还，就直接找莫雷尔先生讨债去。",
      covers: ["F02_05"], sourceIdx: 1, unlockChars: ["caderousse"], unlockClue: "卡德鲁斯逼走140法郎旧债"
    },
    {
      id: "c2_11", act: 2, type: "BEAT", stage: "bg_meilhan_room", cam: "cam-if",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "grief", tone: "如遭雷击，扑通跪倒父亲膝前",
      text: "我欠卡德鲁斯的是一百四十法郎！您整整三个月……只靠剩下的六十法郎硬撑着？！",
      covers: ["F02_05"], sourceIdx: 1, unlockNote: "note_60francs"
    },
    {
      id: "c2_12", act: 2, type: "BEAT", stage: "bg_meilhan_room", cam: "cam-if",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "father", emotion: "joy", tone: "轻抚儿子黑发，温柔微笑",
      text: "傻孩子，快起来，你知道我吃不了多少东西。如今你平安回来了，什么苦都过去了！",
      covers: ["F02_05"], sourceIdx: 1
    },
    {
      id: "c2_12b", act: 2, type: "DOCUMENT_INSPECT", stage: "bg_meilhan_room", cam: "cam-if",
      location: "1815.2.24 · 梅扬林荫道四楼旧木桌", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "检视老唐泰斯的家计账条",
      text: "旧木桌上压着老唐泰斯的收支字条。点击三处墨迹，看清这三个月清贫背后的苦心与债影。",
      covers: ["F02_04", "F02_05"], sourceIdx: 1,
      document: {
        eyebrow: "梅扬旧居 · 家计收支实录",
        title: "老唐泰斯三个月家计与还债字据",
        subtitle: "1814年冬至1815年2月 · 点击三处标记，核对二百法郎去向与卡德鲁斯逼债真相",
        envelope: "ALLÉES DE MEILHAN · 4E ÉTAGE · 1815",
        dateLine: "1814年11月 — 1815年2月 · 马赛梅扬林荫道",
        salutation: "爱德蒙临行留用家计简账：",
        waxSeal: "账",
        handwritingStyle: "classic",
        doneButtonLabel: "收起旧账条 · 继续剧情",
        paragraphs: [
          ["十一月末法老号启航士麦那前，爱德蒙将", { markId: "m02_left", text: "整整二百法郎留置抽屉作三个月家用" }, "，本足敷老人冬日饮食与葡萄酒开销。"],
          ["十二月初，楼下裁缝邻居登门催讨旧欠，称若不立时清偿便径赴船东莫雷尔处追讨。老人护子名声心切，当即", { markId: "m02_debt", text: "如数交付卡德鲁斯一百四十法郎债款" }, "，换回一张两清收条。"],
          ["余下三个月漫长寒冬，老人独自守着四楼小屋，", { markId: "m02_sixty", text: "仅凭剩余六十法郎硬撑度日，橱柜滴酒无存" }, "，犹每日照料窗台旱金莲以待儿归。"]
        ],
        enExcerpt: "“But,” cried Dantès, “it was a hundred and forty francs I owed Caderousse.” — “So that you have lived for three months on sixty francs,” muttered Edmond.",
        marks: [
          {
            id: "m02_left",
            label: "启航留下的二百法郎",
            tag: "孝心本账",
            body: "十九岁大副省吃俭用，把三个月生活费足额留给独居老父，原以为足够老人安稳过冬、不必受一丝委屈。",
            quote: "“怎么会连一滴酒都没了？！三个月前出海时，我明明留给您整整两百法郎啊！”",
            covers: ["F02_04"]
          },
          {
            id: "m02_debt",
            label: "卡德鲁斯拿东家相逼的140法郎",
            tag: "小人嘴脸 · 债影",
            body: "卡德鲁斯挑准爱德蒙出海不在，以“告到船东莫雷尔那儿去”相胁，一举拿走老人七成活命钱——彻底暴露他嘴甜心狠的市侩本性。",
            quote: "“他来提醒了我，还说要是我不替你还，他就去找莫雷尔先生讨要；所以你看，我便把钱还清了。”",
            covers: ["F02_05"]
          },
          {
            id: "m02_sixty",
            label: "六十法郎熬过九十天寒冬",
            tag: "清贫风骨",
            body: "折合每日不足十四苏（约三分之二法郎），老人瘦得脸颊深陷却不肯向街坊开口，宁可饿晕也不愿给刚要当船长的儿子丢脸。",
            quote: "“这么说，您整整三个月就靠六十法郎过活，”爱德蒙低声呢喃道。",
            covers: ["F02_04", "F02_05"]
          }
        ]
      }
    },
    {
      id: "c2_13", act: 2, type: "BEAT", stage: "cg_coins_table", cam: "cam-ship",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "tears", tone: "掏空口袋，金币银币哗啦倾洒桌面",
      text: "这十二枚金币、五六枚五法郎银币和零钱全是我们的！明天我还带走私咖啡和好烟丝回来！",
      covers: ["F02_06"], sourceIdx: 1
    },
    {
      id: "c2_14", act: 2, type: "BEAT", stage: "cg_coins_table", cam: "cam-ship",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "father", emotion: "joy", tone: "眉开眼笑，却依然守着老派自尊",
      text: "让我省着点买吧——不然街坊见我一口气大买特买，准猜出我是硬熬着等你回来呢！",
      covers: ["F02_06"], sourceIdx: 1
    },
    {
      id: "c2_15", act: 2, type: "BEAT", stage: "cg_coins_table", cam: "cam-wide",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "serious", tone: "忽然听见楼梯脚步声，压低声音",
      text: "您得请个女仆别再独居。嘘——有人上楼了。怕又是嘴里说一套、心里想一套的卡德鲁斯。",
      covers: ["F02_06", "F02_07"], sourceIdx: 1
    },

    /* ---------- ACT 3: CADEROUSSE AT THE DOOR ---------- */
    {
      id: "c2_16", act: 3, type: "BEAT", stage: "cg_coins_table", cam: "cam-fort",
      location: "1815.2.24 · 老唐泰斯小屋门口", pov: "视角：爱德蒙",
      speaker: "caderousse", emotion: "neutral", tone: "抓着棕色呢料，操浓重马赛口音咧嘴大笑",
      text: "嘿！爱德蒙你小子回来啦！瞧这精神头——老邻居专门上来跟你握握手！",
      subtext: {
        label: "掀开老邻居面具",
        text: "他刚在港口撞见唐格拉尔、听闻爱德蒙要升船长，急着上楼打探虚实，嘴上热络如亲友，心底早已酸意翻涌。"
      },
      covers: ["F02_07"], sourceIdx: 2, unlockRel: "rel_caderousse_envy"
    },
    {
      id: "c2_17", act: 3, type: "BEAT", stage: "cg_coins_table", cam: "cam-wide",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "caderousse", emotion: "sneer", tone: "听爱德蒙冷淡客套，立刻拿旧债敲打",
      text: "客气啥！幸亏我啥也不缺，倒是有时候别人用得着我——不过债已还清，咱俩两清了！",
      subtext: {
        label: "听出话里带刺",
        text: "一句“有时候别人用得着我”明着施恩提醒旧债，实则替自己逼走老父一百四十法郎的心虚找台阶下。"
      },
      covers: ["F02_08"], sourceIdx: 2
    },
    {
      id: "c2_18", act: 3, type: "BEAT", stage: "cg_coins_table", cam: "cam-wide",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "serious", tone: "不卑不亢，礼数周全",
      text: "欠人的钱能还清，欠人的恩情永远还不清。您是怎么这么快知道我回港的？",
      covers: ["F02_08"], sourceIdx: 2
    },
    {
      id: "c2_19", act: 3, type: "BEAT", stage: "cg_coins_table", cam: "cam-fort",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "caderousse", emotion: "neutral", tone: "随口透露消息源，目光却猛地锁死桌面",
      text: "去港口配棕色呢料时，正好撞见刚从士麦那回来的唐格拉尔呀！",
      covers: ["F02_08"], sourceIdx: 2
    },
    {
      id: "c2_20", act: 3, type: "ECHO_CHOICE", stage: "cg_coins_table", cam: "cam-ship",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "caderousse", emotion: "greedy", tone: "黑眸猛地闪过一道贪婪寒光，紧盯金币",
      text: "哟——桌上一大堆金币银币！小子，看来你是要发大财了呀？",
      sourceIdx: 2,
      choice: {
        eyebrow: "人情世故抉择 · 弹性体验，收束正史",
        title: "卡德鲁斯眼露贪光盯着桌上金币，而你刚得知他三个月前如何逼债——你如何应对？",
        desc: "老父亲最要强、最怕街坊知道自己穷到挨饿；而眼前的裁缝邻居又贪财又嘴碎。",
        options: [
          {
            id: "canon_lie",
            label: "善意圆谎护住父亲体面：佯称这是老父的私房钱，还客气问他需不需要借用",
            sub: "符合原著正史 · 孝心周全，却无意刺伤了小人的自尊",
            isCanon: true,
            covers: ["F02_09"]
          },
          {
            id: "echo_confront",
            label: "当场发作：冷声质问他当初为何拿莫雷尔威胁老人硬逼走140法郎",
            sub: "触发「命运回响」· 如果爱德蒙当场撕破脸",
            isCanon: false,
            echoBeats: [
              {
                speaker: "edmond", emotion: "serious", tone: "怒火难抑，护在老父身前",
                text: "“这钱我挣来孝敬父亲的！当初您逼走140法郎害老人挨饿，倒真有脸提邻居情分！”"
              },
              {
                speaker: "narrator", emotion: "neutral", tone: "命运回响 · 蓝灰倒影",
                text: "若当场撕破脸，老父亲的窘迫便会传遍整条梅扬林荫道，老人最看重的体面将荡然无存。爱德蒙咽下怒火，选了最温柔的一招……"
              }
            ]
          }
        ]
      }
    },
    {
      id: "c2_21", act: 3, type: "BEAT", stage: "cg_coins_table", cam: "cam-ship",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "neutral", tone: "轻描淡写撒下善意谎言",
      text: "这哪是我的钱！是我怕父亲缺钱，他特意倒出钱袋叫我安心呢——卡德鲁斯邻居若需要尽管用！",
      covers: ["F02_09"], sourceIdx: 2
    },
    {
      id: "c2_22", act: 3, type: "BEAT", stage: "cg_coins_table", cam: "cam-fort",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "caderousse", emotion: "sneer", tone: "嘴硬拒绝，暗生嫉恨",
      text: "不必不必，做裁缝饿不死人！您自己留着吧——钱这东西谁会嫌多呢。",
      covers: ["F02_09"], sourceIdx: 2
    },

    /* ---------- ACT 4: HONEYED BARBS ---------- */
    {
      id: "c2_23", act: 4, type: "BEAT", stage: "cg_coins_table", cam: "cam-wide",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "caderousse", emotion: "sneer", tone: "话锋一转，继续刺探挑拨",
      text: "听说你和莫雷尔先生亲热得很？那怎么连他请你吃晚饭都敢推掉呀？",
      covers: ["F02_10"], sourceIdx: 3
    },
    {
      id: "c2_24", act: 4, type: "BEAT", stage: "cg_coins_table", cam: "cam-ship",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "father", emotion: "joy", tone: "又惊又喜，满心感动",
      text: "什么，莫雷尔先生竟请你吃晚饭？！好孩子，你为了早点回家看我才推辞的呀！",
      covers: ["F02_10"], sourceIdx: 3
    },
    {
      id: "c2_25", act: 4, type: "BEAT", stage: "cg_coins_table", cam: "cam-wide",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "caderousse", emotion: "sneer", tone: "阴阳怪气泼冷水",
      text: "想当船长可得罪不起老板！想升官嘛，总得会稍微拍拍东家马屁才行。",
      covers: ["F02_10"], sourceIdx: 3
    },
    {
      id: "c2_26", act: 4, type: "BEAT", stage: "cg_coins_table", cam: "cam-ship",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "serious", tone: "腰板笔直，正气凛然",
      text: "我不靠拍马屁，也能凭本事当上船长！",
      covers: ["F02_10"], sourceIdx: 3
    },
    {
      id: "c2_27", act: 4, type: "BEAT", stage: "cg_coins_table", cam: "cam-wide",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "father", emotion: "joy", tone: "听卡德鲁斯提圣尼古拉堡后的梅塞苔丝，慈爱祝福",
      text: "去加泰罗尼亚村看梅塞苔丝吧，孩子！愿上帝赐福于你的妻子，就像赐福于我的儿子一样！",
      covers: ["F02_11"], sourceIdx: 3, unlockChars: ["mercedes"]
    },
    {
      id: "c2_28", act: 4, type: "ECHO_CHOICE", stage: "cg_coins_table", cam: "cam-fort",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "caderousse", emotion: "sneer", tone: "挑起眉毛，不怀好意地冷笑",
      text: "妻子？她还不是你老婆呢！梅塞苔丝身后可跟着一打好追求者——你要是当不成船长嘛，嘿嘿！",
      sourceIdx: 3,
      choice: {
        eyebrow: "信任试金石 · 弹性体验，收束正史",
        title: "卡德鲁斯话里有话地暗示梅塞苔丝有大批追求者，你的第一反应是？",
        desc: "你脸上闪过一丝难以完全掩饰的不安，但他显然正在看你的反应。",
        options: [
          {
            id: "canon_trust",
            label: "坚定维护未婚妻：“无论我当不当船长，梅塞苔丝都会忠于我！”",
            sub: "符合原著正史 · 十九岁赤诚而骄傲的爱情信念",
            isCanon: true,
            covers: ["F02_12"]
          },
          {
            id: "echo_ask",
            label: "忍不住追问：“你到底在加泰罗尼亚村看见了谁在缠着她？”",
            sub: "触发「命运回响」· 若爱德蒙提前打探情敌",
            isCanon: false,
            echoBeats: [
              {
                speaker: "edmond", emotion: "serious", tone: "眉头一紧，停步追问",
                text: "“卡德鲁斯，你这话是什么意思？你看见有谁在缠着梅塞苔丝？”"
              },
              {
                speaker: "narrator", emotion: "neutral", tone: "命运回响 · 蓝灰倒影",
                text: "若爱德蒙当场追问，或许能提前听出那个“21岁表哥”的危险。但骄傲深情的少年绝不肯在嚼舌邻居面前显露对爱人的怀疑……"
              }
            ]
          }
        ]
      }
    },
    {
      id: "c2_29", act: 4, type: "BEAT", stage: "cg_coins_table", cam: "cam-ship",
      location: "1815.2.24 · 老唐泰斯的小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "serious", tone: "压下那一丝不安，坚定宣告后吻别老父",
      text: "我对梅塞苔丝深信不疑——无论我当不当船长，她都会忠于我！父亲，我这就去看她！",
      covers: ["F02_12"], sourceIdx: 3
    },

    /* ---------- ACT 5: LA RESERVE TAVERN CONSPIRACY ---------- */
    {
      id: "c2_30", act: 5, type: "BEAT", stage: "bg_reserve_tavern", cam: "cam-wide",
      location: "1815.2.24 · 塞纳克街角 → 拉雷泽尔沃", pov: "暗流视角：密谋",
      speaker: "narrator", emotion: "neutral", tone: "镜头切转，揭开幕后串联",
      text: "爱德蒙刚出门，卡德鲁斯便匆匆下楼——唐格拉尔竟一直在塞纳克街角等着他！",
      covers: ["F02_13"], sourceIdx: 4, unlockChars: ["danglars"], unlockClue: "唐格拉尔在塞纳克街角暗候"
    },
    {
      id: "c2_31", act: 5, type: "BEAT", stage: "bg_reserve_tavern", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃酒馆", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "不动声色，精准煽风点火",
      text: "见着爱德蒙了？听说莫雷尔许了他船长位子，他现在一定高兴坏了吧？",
      subtext: {
        label: "掀开账房算盘",
        text: "唐格拉尔故意提“船长位子”和“高兴坏了”，精准挑拨爱妒嫉又贪杯的卡德鲁斯，好借他的嘴摸清爱德蒙身边所有的软肋。"
      },
      covers: ["F02_13", "F02_14"], sourceIdx: 4
    },
    {
      id: "c2_32", act: 5, type: "BEAT", stage: "bg_reserve_tavern", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃酒馆", pov: "暗流视角：密谋",
      speaker: "caderousse", emotion: "angry", tone: "满脸涨红，彻底把善意扭曲成屈辱",
      text: "何止高兴，简直傲慢透顶！像个银行家似的问我缺不缺钱，早忘了当年谁递给他第一批银币！",
      covers: ["F02_14"], sourceIdx: 4
    },
    {
      id: "c2_33", act: 5, type: "BEAT", stage: "bg_reserve_tavern", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃酒馆", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "双手交叠，冷冷吐出全章最阴毒的一句",
      text: "只要我们愿意，他就永远只能留在原地——甚至变得比现在更惨！",
      covers: ["F02_15"], sourceIdx: 4, unlockRel: "rel_conspiracy_born"
    },
    {
      id: "c2_34", act: 5, type: "BEAT", stage: "bg_reserve_tavern", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃酒馆", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "话锋紧逼，嗅到了另一股妒火",
      text: "你讨厌傲慢的家伙，我也一样。说说吧——那位加泰罗尼亚美人那边，有什么好戏？",
      covers: ["F02_15"], sourceIdx: 4
    },
    {
      id: "c2_35", act: 5, type: "BEAT", stage: "bg_reserve_tavern", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃酒馆", pov: "暗流视角：密谋",
      speaker: "caderousse", emotion: "sneer", tone: "压低嗓音，抛出致命新人物",
      text: "我在老检疫所路撞见好几回了：十七岁的梅塞苔丝每次进城，总跟着个二十一岁的表哥！",
      covers: ["F02_16"], sourceIdx: 4, unlockChars: ["cousin"], unlockClue: "梅塞苔丝21岁炽热表哥"
    },
    {
      id: "c2_36", act: 5, type: "BEAT", stage: "bg_reserve_tavern", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃酒馆", pov: "暗流视角：密谋",
      speaker: "caderousse", emotion: "sneer", tone: "挤眉弄眼",
      text: "那小伙子高大魁梧、黑眸红铜肤色、眼神炽热得很——二十一岁男儿围着美人转，还能图啥？",
      covers: ["F02_16"], sourceIdx: 4
    },
    {
      id: "c2_37", act: 5, type: "BEAT", stage: "bg_reserve_tavern", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃酒馆", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "fawn", tone: "精光一闪，大方掏钱做东",
      text: "走！去拉雷泽尔沃酒馆喝杯拉马尔格酒，我请客！守在路上看他脸色，就全清楚了！",
      covers: ["F02_17"], sourceIdx: 4, unlockNote: "note_lamalgue"
    },
    {
      id: "c2_38", act: 5, type: "BEAT", stage: "bg_reserve_tavern", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃海滨花园", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "明媚春光与阴毒杀局的极致反差",
      text: "店主潘菲尔老爹说爱德蒙十分钟前刚路过。初春梧桐枝头欢鸟啼鸣，树下两只酒杯已悄然碰响。",
      covers: ["F02_18"], sourceIdx: 4
    },
    {
      id: "c2_39", act: 5, type: "DEDUCE", stage: "bg_reserve_tavern", cam: "cam-wide",
      location: "第二章终幕 · 暗流推理", pov: "读者洞察",
      speaker: "narrator", emotion: "neutral", tone: "章末收束",
      text: "合上第二章幕布前，串联这三条暗线，看穿唐格拉尔为何宁可自掏腰包也要拉卡德鲁斯守在酒馆！",
      sourceIdx: 4,
      deduce: {
        unlockRel: "rel_conspiracy_born",
        eyebrow: "第二章轻推理 · 识破借刀之计",
        title: "一向吝啬精明的唐格拉尔，为什么又是街角蹲守、又是主动请喝拉马尔格酒，还要打听梅塞苔丝的表哥？",
        desc: "结合第一章与第二章的暗线，唐格拉尔手里其实已经握着“厄尔巴岛与密信”的核弹，他为什么不自己亲自去举报爱德蒙？",
        clues: [
          "线索① 卡德鲁斯耳软嫉妒，被几句话就挑起了怒火",
          "线索② 梅塞苔丝身边有个21岁眼神炽热的加泰罗尼亚表哥",
          "线索③ 唐格拉尔绝不想自己亲自出面留下举报把柄"
        ],
        options: [
          {
            label: "他只是好奇爱德蒙谈恋爱顺不顺利，纯粹找酒友八卦消遣",
            correct: false,
            feedback: "唐格拉尔绝不是闲着没事掏钱请客的人——别忘了他刚说完那句杀气腾腾的‘只要我们愿意，他甚至会变得比现在更惨’！"
          },
          {
            label: "他在寻找一把“出面动手的刀”：卡德鲁斯软弱只能当帮腔，而那个爱慕梅塞苔丝的炽热表哥，才是最完美的嫉妒替罪羊！",
            correct: true,
            feedback: "直击要害！唐格拉尔自己掌握着政治子弹（厄尔巴岛与密信），却深知不能亲自沾血；一听说村里有个血气方刚的情敌表哥，他立刻守在必经酒馆等那把“刀”自己撞进网里！下一章《加泰罗尼亚人》，第三号仇人正式登场！"
          },
          {
            label: "他想趁爱德蒙不在，抢先去加泰罗尼亚村向梅塞苔丝求婚",
            correct: false,
            feedback: "唐格拉尔眼里只有金钱和法老号船长之位，他对梅塞苔丝毫无兴趣，他在乎的只是谁最恨爱德蒙结婚。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_100louis", title: "年薪“一百路易”是多少钱？",
      body: "1815年法国一枚金路易（Louis d'or）约值 20～24 法郎，年薪一百路易就是 2,000～2,400 法郎，再加上远洋航运的利润分成！对比老父亲三个月仅靠 60 法郎度日，二十岁出任法老号船长几乎是一步跨入马赛体面中产阶级。"
    },
    {
      id: "note_60francs", title: "三个月 60 法郎：每天不到 13 苏的体面挨饿",
      body: "60 法郎分摊到 90 天，每天仅约 0.66 法郎（约 13 苏），在 1815 年的马赛勉强只够买一块最粗的黑面包，根本买不起肉与葡萄酒。老人为了不让邻居卡德鲁斯去船东那里败坏儿子的前程，咬牙独自扛下了三个月饥饿。"
    },
    {
      id: "note_lamalgue", title: "拉雷泽尔沃酒馆与拉马尔格葡萄酒",
      body: "拉雷泽尔沃（La Réserve）是19世纪马赛真实存在的著名临海花园酒馆，拉马尔格（La Malgue）则是土伦附近出产的浓烈红酒。大仲马特意在酒馆终幕安排了“初春晴日、梧桐新芽、欢唱小鸟”，用最明媚的春日反衬最阴暗的人性密谋。"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段 · 梅扬林荫道四楼重逢（对应第一幕）",
      cn: "且留下心怀恨意的唐格拉尔，由他在船东耳边试探着吹起恶意揣测的风，我们跟着爱德蒙走吧。他穿过整条卡纳比埃尔大街，拐入诺阿耶街，走进梅扬林荫道左侧一栋小楼，一口气奔上漆黑的四层楼梯，一手扶着栏杆，一手按住狂跳的心口，停在一扇半掩的门前——门后便是一间小小卧室，住着爱德蒙的老父亲。\n\n法老号归港的消息还没传到老人耳中。他正踩在一把椅子上，用颤抖的手把几株缠绕着铁线莲的旱金莲仔细绑在窗台花架上。忽然他感到被人拦腰抱住，熟悉的声音在背后喊道：“父亲，我的好父亲！”老人惊呼转身，苍白颤抖地倒进儿子怀里：“突如其来的欢喜……天哪，我觉得快要高兴死了！”\n\n爱德蒙连忙宽慰他，报出喜讯：勒克莱尔船长辞世了，承蒙莫雷尔先生赏识，他二十岁就能当船长，年薪一百路易外加利润分成！他许诺用第一笔钱给父亲买带花园的小屋种满铁线莲、旱金莲和忍冬——话音未落，老人体力不支猛然向后仰倒。",
      en: "We will leave Danglars struggling with the demon of hatred, and endeavoring to insinuate in the ear of the shipowner some evil suspicions against his comrade, and follow Dantès, who, after having traversed La Canebière, took the Rue de Noailles, and entering a small house, on the left of the Allées de Meilhan, rapidly ascended four flights of a dark staircase, holding the baluster with one hand, while with the..."
    },
    {
      act: 2, title: "第二段 · 空橱柜、140法郎与倒空金币（对应第二幕）",
      cn: "爱德蒙慌忙要倒杯酒给父亲提神，老人连连阻拦，他还是接连拉开了两三个橱柜——里面空空如也，一滴酒也没了！爱德蒙顿时面色发白，目光在老人干瘪苍白的脸颊和空橱柜之间来回移动，擦着额头冷汗结巴道：“可三个月前临走时，我明明留给您两百法郎啊！”\n\n老人支吾说出真相：爱德蒙临走忘还邻居卡德鲁斯140法郎欠债，卡德鲁斯上门讨债，扬言老人不替儿子还就去莫雷尔先生那里讨。老人怕毁了儿子前程，从200法郎里拿出140法郎替他还清——整整三个月，老人仅靠剩下的60法郎度日！爱德蒙心如刀割，扑通跪倒在父亲膝前痛哭求饶。\n\n随即爱德蒙掏空口袋把十二枚金币、五六枚五法郎银币和一把零钱全倒在桌上。老唐泰斯顿时眉开眼笑，却坚持细水长流地花，生怕街坊看出自己饿着等儿子回来才置办东西。爱德蒙劝他请个女仆别再独居，还说船舱小木箱藏着走私咖啡和上等烟丝明天就拿回来。这时楼梯响起脚步声，爱德蒙低语：“又是嘴里说一套、心里想一套的人。”",
      en: "“Come, come,” said the young man, “a glass of wine, father, will revive you. Where do you keep your wine?” “No, no; thanks. You need not look for it; I do not want it,” said the old man. “Yes, yes, father, tell me where it is,” and he opened two or three cupboards."
    },
    {
      act: 3, title: "第三段 · 裁缝卡德鲁斯与贪婪目光（对应第三幕）",
      cn: "门口框出黑发蓄须的卡德鲁斯，年约二十五六岁，手里抓着一块准备改成衣服翻领的呢料。他操着浓重马赛口音，裂开嘴露出一口象牙般雪白的牙齿寒暄。爱德蒙客气却微带冷淡，卡德鲁斯立刻拿“借钱两清”旁敲侧击，爱德蒙正色回敬：“欠人的钱能还清，恩情却还不清。”卡德鲁斯随即透露自己去港口配棕色呢料时，正好撞见刚从士麦那回来的唐格拉尔。\n\n卡德鲁斯斜眼瞥见桌上一堆金币银币，黑眼里猛地闪过一道贪婪寒光，酸溜溜说爱德蒙要发大财了。爱德蒙敏锐察觉，为了维护老父颜面，故意轻描淡写圆谎说那是父亲倒出私房钱宽慰自己，还顺势客气问卡德鲁斯手头紧不紧。卡德鲁斯嘴硬拒绝，暗自怀恨。",
      en: "As Edmond paused, the black and bearded head of Caderousse appeared at the door. He was a man of twenty-five or six, and held a piece of cloth, which, being a tailor, he was about to make into a coat-lining. “What, is it you, Edmond, back again?” said he, with a broad Marseillaise accent, and a grin that displayed his ivory-white teeth. “Yes, as you see, neighbor Caderousse; and ready to be agreeable to you in..."
    },
    {
      act: 4, title: "第四段 · 船东晚宴与一打追求者（对应第四幕）",
      cn: "卡德鲁斯转而拿莫雷尔请吃晚饭做文章，令老唐泰斯惊叹儿子如此受船东器重、又为儿子先赶回家而感动；卡德鲁斯阴阳怪气说想当船长总得拍拍东家马屁，爱德蒙朗声回应自己不靠拍马屁也能当船长。\n\n话题转向圣尼古拉堡后加泰罗尼亚村的梅塞苔丝。老唐泰斯慈爱祝福未来的儿媳，卡德鲁斯立刻浇冷水说梅塞苔丝还不是妻子，漂亮姑娘身后跟着一打条件极好的追求者，“要是你当不成船长嘛……嘿嘿”。爱德蒙掩不住眉宇间一丝波动，却仍坚定回答：“无论我当不当船长，她都会忠于我！”随即亲吻老父、告别奔向加泰罗尼亚村。",
      en: "“No doubt, my boy; no doubt. Well, you stand well with M. Morrel I hear,—you insinuating dog, you!” “M. Morrel has always been exceedingly kind to me,” replied Dantès. “Then you were wrong to refuse to dine with him.”"
    },
    {
      act: 5, title: "第五段 · 塞纳克街角与初春梧桐树下的阴谋（对应第五幕）",
      cn: "爱德蒙走后不久，卡德鲁斯也告辞下楼，径直走向塞纳克街角——唐格拉尔早已在那里等他！卡德鲁斯把爱德蒙好心圆谎的借钱话添油加醋扭曲成“得意忘形、傲慢透顶、像银行家一样施舍我，忘了当初是谁递给他第一批银币”，咒骂他当不成船长才活该。唐格拉尔冷冷说道：“只要我们愿意，他就永远留在原地，甚至变得比现在更惨！”\n\n随后唐格拉尔追问加泰罗尼亚姑娘的情况，卡德鲁斯道出自己在老检疫所路多次撞见的内情：17岁的梅塞苔丝每次进城，身边总跟着一个21岁高大魁梧、黑眸红铜肤色、眼神炽热的加泰罗尼亚“表哥”。唐格拉尔立刻做东请客，邀卡德鲁斯去必经之路上的拉雷泽尔沃酒馆喝拉马尔格葡萄酒守株待兔。店主潘菲尔老爹说爱德蒙不到十分钟前刚路过。确信无误后，两人在初春抽芽的法国梧桐与无花果树荫下要了一瓶酒两只杯子落座——枝头一群快活的小鸟正为初春晴日欢唱。",
      en: "Caderousse lingered for a moment, then taking leave of old Dantès, he went downstairs to rejoin Danglars, who awaited him at the corner of the Rue Senac. “Well,” said Danglars, “did you see him?” “I have just left him,” answered Caderousse."
    }
  ],

  QA_PRESETS: [
    {
      q: "老唐泰斯为什么宁肯饿三个月，也不肯让卡德鲁斯去找莫雷尔？",
      keywords: ["老唐泰斯", "父亲", "60", "140", "莫雷尔", "饥饿", "还债"],
      a: "在19世纪初的马赛商船界，年轻大副的信用与品行就是一切。如果邻居跑去大船东莫雷尔面前讨债，会被视为爱德蒙挥霍无度、品行不端，直接断送他升任船长的唯一机会。老唐泰斯宁可每天只花十几苏挨饿硬撑，也绝不容许儿子名声沾上一点污点。"
    },
    {
      q: "爱德蒙明明好心说‘桌上是父亲的钱、你缺钱尽管拿’，为什么卡德鲁斯反而恨他？",
      keywords: ["卡德鲁斯", "金币", "傲慢", "借钱", "仇恨", "嫉妒"],
      a: "这是大仲马极高明的人性洞察！爱德蒙原本是用善意谎言保住老父体面、同时大方回馈曾借过钱的邻居；但在本身就自卑、贪财又嫉妒爱德蒙即将一步登天的卡德鲁斯眼里，这句‘你缺钱尽管拿’成了居高临下的炫富施舍，瞬间点燃了小人的怨毒！"
    },
    {
      q: "卡德鲁斯为什么碰巧就在塞纳克街角遇上唐格拉尔？",
      keywords: ["塞纳克", "唐格拉尔", "合谋", "巧合", "街角"],
      a: "绝不是巧合！早在港口配呢料时，唐格拉尔就故意放风给爱德蒙楼下的大嘴巴邻居卡德鲁斯，并约在梅扬林荫道旁的塞纳克街角等他下楼汇报。唐格拉尔极其狡猾——自己不出面，先派卡德鲁斯去试探爱德蒙的底细与弱点。"
    },
    {
      q: "那个21岁黑眸古铜肤色的‘表哥’是谁？对后续有什么影响？",
      keywords: ["表哥", "21", "梅塞苔丝", "加泰罗尼亚", "费尔南"],
      a: "严格不剧透下一章具体情节！但你已经看到了最关键的伏笔：唐格拉尔手里握着第一章的‘厄尔巴岛与密信’政治子弹，却缺一个肯冲动扣动扳机的帮凶——而一个深爱17岁梅塞苔丝、血气方刚的情敌表哥，正是唐格拉尔梦寐以求的突破口！"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c2_01": "./assets/ch02/audio/c2_01.m4a",
    "c2_02": "./assets/ch02/audio/c2_02.m4a",
    "c2_03": "./assets/ch02/audio/c2_03.m4a",
    "c2_04": "./assets/ch02/audio/c2_04.m4a",
    "c2_05": "./assets/ch02/audio/c2_05.m4a",
    "c2_06": "./assets/ch02/audio/c2_06.m4a",
    "c2_07": "./assets/ch02/audio/c2_07.m4a",
    "c2_09": "./assets/ch02/audio/c2_09.m4a",
    "c2_10": "./assets/ch02/audio/c2_10.m4a",
    "c2_11": "./assets/ch02/audio/c2_11.m4a",
    "c2_12": "./assets/ch02/audio/c2_12.m4a",
    "c2_12b": "./assets/ch02/audio/c2_12b.m4a",
    "c2_13": "./assets/ch02/audio/c2_13.m4a",
    "c2_14": "./assets/ch02/audio/c2_14.m4a",
    "c2_15": "./assets/ch02/audio/c2_15.m4a",
    "c2_16": "./assets/ch02/audio/c2_16.m4a",
    "c2_17": "./assets/ch02/audio/c2_17.m4a",
    "c2_18": "./assets/ch02/audio/c2_18.m4a",
    "c2_19": "./assets/ch02/audio/c2_19.m4a",
    "c2_20": "./assets/ch02/audio/c2_20.m4a",
    "c2_20__e1_0": "./assets/ch02/audio/c2_20__e1_0.m4a",
    "c2_20__e1_1": "./assets/ch02/audio/c2_20__e1_1.m4a",
    "c2_21": "./assets/ch02/audio/c2_21.m4a",
    "c2_22": "./assets/ch02/audio/c2_22.m4a",
    "c2_23": "./assets/ch02/audio/c2_23.m4a",
    "c2_24": "./assets/ch02/audio/c2_24.m4a",
    "c2_25": "./assets/ch02/audio/c2_25.m4a",
    "c2_26": "./assets/ch02/audio/c2_26.m4a",
    "c2_27": "./assets/ch02/audio/c2_27.m4a",
    "c2_28": "./assets/ch02/audio/c2_28.m4a",
    "c2_28__e1_0": "./assets/ch02/audio/c2_28__e1_0.m4a",
    "c2_28__e1_1": "./assets/ch02/audio/c2_28__e1_1.m4a",
    "c2_29": "./assets/ch02/audio/c2_29.m4a",
    "c2_30": "./assets/ch02/audio/c2_30.m4a",
    "c2_31": "./assets/ch02/audio/c2_31.m4a",
    "c2_32": "./assets/ch02/audio/c2_32.m4a",
    "c2_33": "./assets/ch02/audio/c2_33.m4a",
    "c2_34": "./assets/ch02/audio/c2_34.m4a",
    "c2_35": "./assets/ch02/audio/c2_35.m4a",
    "c2_36": "./assets/ch02/audio/c2_36.m4a",
    "c2_37": "./assets/ch02/audio/c2_37.m4a",
    "c2_38": "./assets/ch02/audio/c2_38.m4a",
    "c2_39": "./assets/ch02/audio/c2_39.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_conspiracy_born",

  RELATION_GRAPH: {
    viewBox: "0 0 440 340",
    nodes: [
      { id: "edmond", x: 150, y: 165, r: 35, fill: "#1e2a38", stroke: "#d95b5b", strokeWidth: 2.2, name: "爱德蒙", nameSize: 13, nameColor: "#f7f0e2", sub: "19岁大副", subSize: 10.5, subColor: "#e6c67e", subOffset: 13 },
      { id: "father", x: 72, y: 62, r: 31, fill: "#19242f", stroke: "#7fd4ad", strokeWidth: 1.8, name: "老唐泰斯", nameSize: 12, nameColor: "#f4ecdc", sub: "清贫老父", subSize: 10.5, subColor: "#9e9482", subOffset: 12 },
      { id: "caderousse", x: 318, y: 66, r: 31, fill: "#251c14", stroke: "#d48a42", strokeWidth: 1.8, name: "卡德鲁斯", nameSize: 12, nameColor: "#f4ecdc", sub: "裁缝邻居", subSize: 10.5, subColor: "#efb474", subOffset: 12 },
      {
        id: "danglars", x: 364, y: 188, r: 32, fill: "#26181c", stroke: "#6b9e8d", strokeWidth: 2, name: "唐格拉尔", nameSize: 12, nameColor: "#f4ecdc", sub: "幕后算计", subSize: 10.5, subColor: "#f29ea2", subOffset: 12,
        states: [
          { whenRel: "rel_conspiracy_born", stroke: "#e05a60" }
        ]
      },
      { id: "mercedes", x: 78, y: 278, r: 32, fill: "#1a212a", stroke: "#c8a256", strokeWidth: 1.5, name: "梅塞苔丝", nameSize: 12, nameColor: "#f4ecdc", sub: "17岁未婚妻", subSize: 9.5, subColor: "#9e9482", subOffset: 12 },
      {
        id: "cousin", x: 296, y: 286, r: 31, fill: "#26181c", stroke: "#666", strokeWidth: 1.6, dash: "4 3", name: "未登场", nameSize: 11.5, nameColor: "#f4ecdc", sub: "伏笔", subSize: 10, subColor: "#f29ea2", subOffset: 12,
        states: [
          { whenChar: "cousin", stroke: "#e05a60", name: "神秘表哥", sub: "第三章揭晓" }
        ]
      }
    ],
    edges: [
      {
        from: "edmond", to: "father", stroke: "#7fd4ad", strokeWidth: 2,
        pill: { x: 64, y: 102, w: 92, fill: "#0f151d", stroke: "#7fd4ad", strokeOpacity: 0.5, textColor: "#7fd4ad", fontSize: 10.5, label: "60法郎护子深情" }
      },
      {
        from: "edmond", to: "mercedes", stroke: "#c8a256", strokeWidth: 2,
        pill: { x: 78, y: 211, w: 72, fill: "#0f151d", stroke: "#c8a256", strokeOpacity: 0.5, textColor: "#e6c67e", fontSize: 10.5, label: "深爱未婚妻" }
      },
      {
        from: "edmond", to: "caderousse", stroke: "#5c6670", strokeWidth: 2, dash: "5 4",
        pill: { x: 190, y: 96, w: 98, fill: "#1a1410", stroke: "#d48a42", strokeOpacity: 0.6, textColor: "#efb474", fontSize: 10.5, label: "楼下邻居" },
        states: [
          { whenRel: "rel_caderousse_envy", stroke: "#d48a42", pill: { label: "140法郎·贪财嫉妒" } }
        ]
      },
      {
        from: "caderousse", to: "danglars", stroke: "#505b66", strokeWidth: 1.8, dash: "2 4",
        pill: { x: 284, y: 122, w: 112, fill: "#1f1114", stroke: "#555", strokeOpacity: 0.7, textColor: "#808892", fontSize: 10.5, label: "塞纳克街角接头" },
        states: [
          { whenRel: "rel_conspiracy_born", stroke: "#e05a60", strokeWidth: 2.6, dash: "6 3", pill: { stroke: "#e05a60", textColor: "#f49ea2", label: "酒馆请酒·暗谋合流" } }
        ]
      },
      {
        from: "mercedes", to: "cousin", stroke: "#505b66", strokeWidth: 1.8, dash: "4 4",
        pill: { x: 128, y: 274, w: 112, fill: "#1a1114", stroke: "#555", strokeOpacity: 0.6, textColor: "#808892", fontSize: 10.5, label: "加泰罗尼亚暗线" },
        states: [
          { whenChar: "cousin", stroke: "#e05a60", pill: { stroke: "#e05a60", textColor: "#f4a6aa", label: "21岁炽热表哥追求" } }
        ]
      }
    ]
  }
});
