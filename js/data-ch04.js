/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第四章：阴谋
   Compiled losslessly from 1846 public-domain English translation (PG #1184)
   Showcases v2.7.0 mechanics: DOCUMENT_INSPECT, SUBTEXT_REVEAL & CALLBACK_TOAST
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch04",
  number: 4,
  shortLabel: "第四章",
  title: "阴谋",
  fullTitle: "第一卷 第四章：阴谋",
  cover: "./assets/ch04/bg_arbor_plot.webp",
  sizeLabel: "2.4MB",
  summary: "圣尼古拉堡转角外恋人刚一远去，拉雷泽尔沃花棚下便拉开冷血设局：卡德鲁斯醉中吐出“纸笔胜刀枪”与“出狱必报仇”的惊人预言，唐格拉尔左手倒斜字写就诬告信又假意揉团掷角，再绕道圣维克托门放出捷径——费尔南果然捡信狂奔马赛城。",
  castPreview: [
    { name: "唐格拉尔", meta: "随船会计", src: "./assets/ch01/danglars_neutral.webp", border: "#6b9e8d" },
    { name: "费尔南", meta: "21岁渔夫", src: "./assets/ch03/fernand_neutral.webp", border: "#a8425c" },
    { name: "卡德鲁斯", meta: "裁缝邻居", src: "./assets/ch02/caderousse_neutral.webp", border: "#d48a42" }
  ],
  nextChapterId: "ch05",
  nextChapterPreview: "第五章：订婚宴（拉雷泽尔沃大宴正酣，匿名信的回响骤然降临）",
  endingTitle: "阴谋 · 毒计发动",
  endingQuote: "“好了，好了，我看这事如今已经顺利发动起来，接下来只需听凭它自行运转便是！”",
  deduceSummary: "识破完美嫁祸链：左手匿笔、揉团纵凶、绕道圣维克托门",
  endingPlate: "cg_denunciation_letter",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第四章《阴谋》全部 20 处原著关键情节：从圣尼古拉堡转角的冷酷试探、古龙水瓶斗酒与《大洪水》流行酒歌，到卡德鲁斯醉意间道出的“出狱必报仇”与“纸笔胜刀枪”警世真言，再到亲手展开检视唐格拉尔左手倒斜体一字不差的匿名告密信、目睹他假意揉团掷角并刻意绕行圣维克托门，直至二十步回眸看见费尔南捡信直奔皮永方向——整场毁灭之局已彻底发动。",
  endingHighlights: [
    { label: "已收录关键线索", value: "左手倒斜匿名信 · 揉团掷角试探 · 圣维克托门绕道纵凶" },
    { label: "核心演出与互动", value: "仿真书信亲检 · 潜台词透视 · 跨章伏笔回收" }
  ],
  defaultUnlockedChars: ["danglars", "fernand", "caderousse"],
  defaultUnlockedNotes: ["note_procureur"],
  defaultUnlockedRels: ["rel_hate_recognizes_hate"],
  characterOrder: ["danglars", "fernand", "caderousse", "edmond", "mercedes", "pamphile", "morrel"],
  emotionSets: {
    danglars:   [["neutral","冷眼"],["fawn","谄媚"],["venom","阴鸷"],["blush","脸红"]],
    fernand:    [["neutral","阴郁"],["pleading","哀求"],["jealous","暴怒"],["dark","惨白"]],
    caderousse: [["neutral","豪爽"],["greedy","贪婪"],["sneer","酸讽"],["angry","怨毒"]]
  },

  ASSETS: {
    bg_arbor_plot:          "./assets/ch04/bg_arbor_plot.webp",
    cg_denunciation_letter: "./assets/ch04/cg_denunciation_letter.webp",
    bg_marseille_dusk_post: "./assets/ch04/bg_marseille_dusk_post.webp",
    danglars_neutral:       "./assets/ch01/danglars_neutral.webp",
    danglars_fawn:          "./assets/ch01/danglars_fawn.webp",
    danglars_venom:         "./assets/ch01/danglars_venom.webp",
    danglars_blush:         "./assets/ch01/danglars_blush.webp",
    fernand_neutral:        "./assets/ch03/fernand_neutral.webp",
    fernand_pleading:       "./assets/ch03/fernand_pleading.webp",
    fernand_jealous:        "./assets/ch03/fernand_jealous.webp",
    fernand_dark:           "./assets/ch03/fernand_dark.webp",
    caderousse_neutral:     "./assets/ch02/caderousse_neutral.webp",
    caderousse_greedy:      "./assets/ch02/caderousse_greedy.webp",
    caderousse_sneer:       "./assets/ch02/caderousse_sneer.webp",
    caderousse_angry:       "./assets/ch02/caderousse_angry.webp",
    edmond_neutral:         "./assets/ch01/edmond_neutral.webp",
    mercedes_neutral:       "./assets/ch03/mercedes_neutral.webp"
  },

  FACT_MANIFEST: [
    { id: "F04_01", act: 1, mode: "主线", label: "圣尼古拉堡转角与三人心态", detail: "唐格拉尔目送爱德蒙与梅塞苔丝消失在圣尼古拉堡一处转角后回身，见费尔南脸色惨白颤抖地跌坐椅中，卡德鲁斯正含糊哼着祝酒歌。" },
    { id: "F04_02", act: 1, mode: "主线", label: "《福音书》激将与宁死护爱", detail: "唐格拉尔嘲讽西班牙人只会揪头发，引用《福音书》“寻找就必寻见”；费尔南坦言本想刺杀情敌却忌惮梅塞苔丝殉情之誓，更誓言宁愿自己先死也不让梅塞苔丝死。" },
    { id: "F04_03", act: 1, mode: "主线", label: "冷血暗骂与“古龙水瓶”斗酒", detail: "唐格拉尔暗骂“蠢货，她死不死关我屁事，只要唐泰斯当不成船长”，随即假意主动示好欲替费尔南排忧解难，又讥讽插嘴的卡德鲁斯醉了四分之三；卡德鲁斯反呛酒瓶还没古龙水瓶大、能再喝四瓶，大喊庞菲尔老爹上酒。" },
    { id: "F04_04", act: 1, mode: "主线", label: "《大洪水》流行酒歌反唇相讥", detail: "面对唐格拉尔数落“卡德鲁斯这个酒鬼打断了我的思路”，卡德鲁斯反讽怕喝酒的人心里藏着见不得光的坏心思，当场高唱当时流行酒歌末两句：“坏人全都是喝白水的主，大洪水早就证明了这码事。”" },
    { id: "F04_05", act: 2, mode: "主线", label: "“贝壳脑袋”与“高墙同墓碑”", detail: "费尔南坚称唯有死亡能拆散恋人；卡德鲁斯笑他像只贝壳般死脑筋、吹捧唐格拉尔是精明老狐狸；唐格拉尔点破核心：分离与死亡同样有效，监狱高墙与墓碑毫无二致。" },
    { id: "F04_06", act: 2, mode: "主线", label: "醉汉惊人预言与清白质问", detail: "卡德鲁斯凭残存理智反驳：“人总会出狱，一旦出狱的叫爱德蒙·唐泰斯，他会报仇的！”唐格拉尔喝令闭嘴，醉汉拒不闭嘴并追问他没偷没杀凭什么坐牢，随后继续狂饮至眼神呆滞。" },
    { id: "F04_07", act: 2, mode: "选择+主线", label: "“恨者识恨”戳穿伪装与欲擒故纵", detail: "费尔南一把拽住唐格拉尔手臂道破他必有私仇——“心怀恨意者绝不会看错他人”；唐格拉尔矢口否认、作势离席，逼得费尔南主动留人并承诺“只要不出人命，你想办法我来动手”。" },
    { id: "F04_08", act: 2, mode: "主线", label: "清晨分钱旧情与“玩笑”灌酒", detail: "趴桌的卡德鲁斯抬头阻拦“不许杀唐泰斯，他今早还愿分钱给我”；唐格拉尔哄称只是开玩笑并频频斟酒，灌得他连呼“祝唐泰斯健康”，神志愈发迷糊。" },
    { id: "F04_09", act: 3, mode: "主线", label: "“法国人发明”与会计三宝", detail: "唐格拉尔自夸“西班牙人只会闷头空想，法国人懂得发明创造”，随即向伙计索要鹅毛笔、墨水与信纸，冷言这是随船会计离不得的工具。" },
    { id: "F04_10", act: 3, mode: "主线+热点", label: "“纸笔胜刀枪”警句与最后一击", detail: "卡德鲁斯手按信纸说出警句：“我这辈子向来更怕一支笔、一瓶墨水和一张纸，胜过怕佩剑和手枪！”唐格拉尔示意费尔南再满一杯，酒鬼弃纸举杯，残存清明终被击溃。" },
    { id: "F04_11", act: 3, mode: "主线+证物", label: "避开实名对质与左手倒斜体", detail: "唐格拉尔劝阻冲动欲实名告发的费尔南——实名签字须对质且迟早招致爱德蒙出狱寻仇与梅塞苔丝痛恨；他亲自示范以左手蘸墨，写出与平日笔迹毫无相似之处的倒斜字。" },
    { id: "F04_12", act: 3, mode: "主线+证物", label: "原著诬告信上段全文", detail: "信中以“忠于王座与宗教之友”名义向国王检察官密报：今晨自士麦那抵港、途经那不勒斯与费拉约港的法老号大副爱德蒙·唐泰斯，受缪拉之托送信给篡位者，又受篡位者之托送信给巴黎波拿巴党委员会。" },
    { id: "F04_13", act: 3, mode: "主线+证物", label: "诬告信下段三处搜证与信封抬头", detail: "信末精准指明逮捕即可获罪证：密信必藏于其随身衣物、其父寓所或法老号其舱房之中；唐格拉尔顺手折好，戏写抬头“呈国王检察官大人亲启”。" },
    { id: "F04_14", act: 4, mode: "主线+热点", label: "痛斥“无耻行径”与揉团掷角", detail: "卡德鲁斯猛然惊醒听懂灭顶之灾，怒斥这是“无耻行径”并伸手抢信；唐格拉尔推开他手笑称全是玩笑，随手把信揉成一团掷向花棚角落。" },
    { id: "F04_15", act: 4, mode: "主线+热点", label: "装作释怀与“斜眼孵信”", detail: "卡德鲁斯信以为真护着朋友；唐格拉尔起身反问“谁想害他？既不是我，也不是费尔南”，目光却冷冷锁定仍坐椅中、正用斜眼死死盯住角落纸团的费尔南。" },
    { id: "F04_16", act: 4, mode: "选择+主线", label: "“攀爬阿库勒钟楼”醉赌与拒同行", detail: "卡德鲁斯还想续酒，唐格拉尔激他站不稳；醉汉逞强打赌能毫不摇晃爬上阿库勒钟楼；唐格拉尔趁势约到明天并挽臂回城，费尔南拒绝同行，声称要回加泰罗尼亚村。" },
    { id: "F04_17", act: 5, mode: "主线", label: "刻意绕行圣维克托门留捷径", detail: "唐格拉尔挽着蹒跚的卡德鲁斯折返马赛，为了给费尔南腾出更短更顺畅的进城通道，刻意不走新岸码头，改绕圣维克托门回城。" },
    { id: "F04_18", act: 5, mode: "主线", label: "二十步回眸：捡信入袋直奔皮永", detail: "走出约二十步后唐格拉尔回望，正见费尔南扑向角落拾起纸团揣进口袋，旋即冲出花棚转向皮永方向直奔马赛城区。" },
    { id: "F04_19", act: 5, mode: "主线", label: "老病舍路谎言与“酒是叛徒”", detail: "卡德鲁斯醉眼竟察觉费尔南撒谎往城里跑、大喊他走错了；唐格拉尔面不改色撒谎称费尔南正笔直走老病舍路，哄得卡德鲁斯自责“酒真是个叛徒”。" },
    { id: "F04_20", act: 5, mode: "主线+推理", label: "“自行运转”毒计启幕名台词", detail: "唐格拉尔压低嗓音冷冷自语：“好了，好了，我看这事如今已经顺利发动起来，接下来只需听凭它自行运转便是！”" }
  ],

  ENTITIES: {
    danglars: {
      kind: "char", name: "唐格拉尔", en: "Danglars",
      tier: "主要反派 · 幕后主谋", meta: "男 · 25–26岁 · 法老号随船会计",
      portrait: "danglars_neutral", aliases: ["唐格拉尔", "随船会计", "老狐狸", "精明鬼"],
      bioByAct: [
        { minAct: 1, bio: "二十五六岁的法老号随船会计。目送爱德蒙与梅塞苔丝转过圣尼古拉堡后，立刻收敛笑脸，冷血盘算如何借费尔南这把嫉妒之火毁掉爱德蒙的船长前程。", rel: "嫉恨爱德蒙却滴酒未沾的冷酷主谋" },
        { minAct: 3, bio: "深谙借刀杀人与脱身之道：既以“法国人懂得发明”自诩，又用左手倒斜体亲手写就一封直指政治死罪的匿名诬告信，丝毫不留自己笔迹。", rel: "执左手鹅毛笔拟定毒计的幕后黑手" },
        { minAct: 5, bio: "当众把信揉团扔进角落以稳住卡德鲁斯，再刻意改绕圣维克托门给费尔南腾出进城捷径，二十步回眸确认鱼儿上钩后，淡然宣告阴谋已自行运转。", rel: "滴水不漏、双手干净的阴谋导演" }
      ]
    },
    fernand: {
      kind: "char", name: "费尔南·蒙代戈", en: "Fernand Mondego",
      tier: "主要人物 · 执念情敌", meta: "男 · 21岁 · 加泰罗尼亚渔夫",
      portrait: "fernand_neutral", aliases: ["费尔南·蒙代戈", "费尔南", "加泰罗尼亚人"],
      bioByAct: [
        { minAct: 1, bio: "二十一岁的加泰罗尼亚渔夫，苦恋梅塞苔丝十年而不得。因畏惧她“爱德蒙死我亦自尽”的誓言不敢动刀，瘫坐在拉雷泽尔沃花棚里痛苦颤抖。", rel: "嫉火焚心却投鼠忌器的失恋青年" },
        { minAct: 2, bio: "虽一眼看穿唐格拉尔必对爱德蒙怀有私仇（“心怀恨意者绝不会看错他人”），却仍主动把灵魂交到魔鬼手里：“只要不闹出人命，你想办法，我来动手！”", rel: "甘愿充当帮凶的危险执念者" },
        { minAct: 5, bio: "嘴上谎称回加泰罗尼亚村，待唐格拉尔带走卡德鲁斯后立刻扑向角落拾起纸团揣入怀中，冲出花棚经皮永方向直奔马赛城投寄匿名信。", rel: "亲手扣动毁灭扳机的投信人" }
      ]
    },
    caderousse: {
      kind: "char", name: "加斯帕尔·卡德鲁斯", en: "Gaspard Caderousse",
      tier: "主要人物 · 醉眼见证者", meta: "男 · 26岁 · 马赛裁缝邻居",
      portrait: "caderousse_neutral", aliases: ["加斯帕尔·卡德鲁斯", "卡德鲁斯", "裁缝"],
      bioByAct: [
        { minAct: 1, bio: "梅扬林荫道楼下的裁缝邻居，贪杯好酒、爱逞口舌之能。虽嫉妒爱德蒙发迹，但良心尚未完全泯灭，被唐格拉尔灌了十来杯拉马尔格红酒后仍不断替爱德蒙说话。", rel: "嘴松贪杯却尚存一丝良知的醉汉邻居" },
        { minAct: 3, bio: "在醉眼朦胧中竟先后说出两句震撼人心的真话——“出狱的若叫爱德蒙·唐泰斯他会报仇”，以及“我更怕纸笔墨水胜过佩剑手枪”，可惜残存清明终被最后一杯红酒击溃。", rel: "一度警觉纸笔杀机却终被烈酒麻痹的醉汉" },
        { minAct: 4, bio: "听懂匿名密报的灭顶之灾后猛然惊醒，怒斥这是“无耻行径”并伸臂抢信，却轻易被唐格拉尔“揉团掷角、全属玩笑”的假动作哄住。", rel: "试图阻拦却落入假动作圈套的见证者" },
        { minAct: 5, bio: "逞强吹嘘能不摇晃地爬上阿库勒钟楼，被唐格拉尔挽着蹒跚回城；明明瞥见费尔南转向马赛城区，却被唐格拉尔一句“老病舍路”轻易骗过，摇头叹息“酒真是个叛徒”。", rel: "在醉意中默许罪恶发生的懦弱旁观者" }
      ]
    },
    edmond: {
      kind: "char", name: "爱德蒙·唐泰斯", en: "Edmond Dantès",
      tier: "核心主角 · 浑然不觉", meta: "男 · 19岁 · 法老号大副",
      portrait: "edmond_neutral", aliases: ["爱德蒙·唐泰斯", "爱德蒙", "唐泰斯"],
      bioByAct: [
        { minAct: 1, bio: "十九岁的法老号大副，刚刚牵着未婚妻梅塞苔丝转过圣尼古拉堡去老父家中筹备婚事，毫不知晓身后拉雷泽尔沃花棚里已悄然浮起杀机。", rel: "身处幸福巅峰、毫无防备的靶心" },
        { minAct: 3, bio: "十九岁的法老号大副，浑然不知自己随口提及的巴黎之行与厄尔巴岛停靠，已被唐格拉尔用左手倒斜体写进了呈送国王检察官的匿名诬告信。", rel: "毫无察觉地成为政治毒信的靶心" }
      ]
    },
    mercedes: {
      kind: "char", name: "梅塞苔丝", en: "Mercédès",
      tier: "主要女主 · 远去的新娘", meta: "女 · 17岁 · 加泰罗尼亚孤女",
      portrait: "mercedes_neutral", aliases: ["梅塞苔丝小姐", "梅塞苔丝"],
      bioByAct: [
        { minAct: 1, bio: "爱德蒙挚爱的十七岁未婚妻，正与他携手转过圣尼古拉堡前往老父家中筹备婚约。她先前立下的殉情铁誓，令费尔南至今不敢轻动加泰罗尼亚短刀。", rel: "正与爱德蒙步入马赛城筹备婚约的新娘" },
        { minAct: 2, bio: "爱德蒙挚爱的十七岁未婚妻。她立下的殉情铁誓虽暂时锁住了费尔南的短刀，却反而让冷酷的唐格拉尔提出以“监狱高墙”替代动刀杀人的阴毒设想。", rel: "以生死铁誓无意间改写了仇敌动手方式的新娘" }
      ]
    },
    pamphile: {
      kind: "char", name: "庞菲尔老爹", en: "Père Pamphile",
      tier: "马赛酒馆老板", meta: "拉雷泽尔沃酒馆主人",
      portrait: null, badge: "🍷", aliases: ["庞菲尔老爹", "庞菲尔"],
      bioByAct: [
        { minAct: 1, bio: "马赛近郊拉雷泽尔沃（La Réserve）酒馆老板，以拉马尔格烈红酒与面海花棚闻名，卡德鲁斯拍桌讨酒时直呼其名。", rel: "拉雷泽尔沃酒馆店主" }
      ]
    },
    morrel: {
      kind: "char", name: "皮埃尔·莫雷尔", en: "Pierre Morrel",
      tier: "关键人物 · 法老号船东", meta: "男 · 48岁 · 莫雷尔商行船东",
      portrait: null, badge: "⚓", aliases: ["莫雷尔先生", "莫雷尔"],
      bioByAct: [
        { minAct: 1, bio: "马赛莫雷尔父子公司船东，力排唐格拉尔挑拨、拟任爱德蒙为法老号船长——正是唐格拉尔最不敢得罪的靠山。", rel: "爱德蒙的恩主与法老号船东" }
      ]
    },
    fort_st_nicolas: {
      kind: "lore", name: "圣尼古拉堡", en: "Fort Saint-Nicolas",
      tier: "马赛要塞地标", meta: "1660年路易十四建于老港南口",
      portrait: null, badge: "🏰", aliases: ["圣尼古拉堡"],
      bioByAct: [
        { minAct: 1, bio: "耸立于马赛老港南岸峭壁上的星形石砌要塞，紧邻拉雷泽尔沃酒馆与加泰罗尼亚村通道。爱德蒙与梅塞苔丝正是转过它的石墙拐角步入市区。", rel: "马赛老港南口守门要塞" }
      ]
    },
    catalans_reserve: {
      kind: "lore", name: "加泰罗尼亚村 · 拉雷泽尔沃", en: "Les Catalans & La Réserve",
      tier: "马赛海岬地标", meta: "加泰罗尼亚渔村与临海花棚酒馆",
      portrait: null, badge: "🏘", aliases: ["加泰罗尼亚村", "拉雷泽尔沃"],
      bioByAct: [
        { minAct: 1, bio: "紧邻马赛老港南口峭壁的加泰罗尼亚渔村（费尔南与梅塞苔丝的故乡）及其山脚百步外的临海花棚酒馆拉雷泽尔沃（La Réserve），正是本章三人密谋的舞台。", rel: "本章阴谋发生的临海花棚与相邻渔村" }
      ]
    },
    pharaon: {
      kind: "lore", name: "法老号", en: "Le Pharaon",
      tier: "关键线索 · 莫雷尔商船", meta: "三桅远洋商船 · 今晨抵马赛港",
      portrait: null, badge: "⛵", aliases: ["法老号"],
      bioByAct: [
        { minAct: 1, bio: "莫雷尔商行的主力三桅商船，今晨自士麦那经停那不勒斯与费拉约港返抵马赛。唐格拉尔对它的船长之位垂涎已久。", rel: "唐格拉尔嫉恨爱德蒙的根源" },
        { minAct: 3, bio: "莫雷尔商行的主力三桅商船。唐格拉尔不仅垂涎它的船长宝座，更在匿名诬告信中把船上大副舱房列为三大搜证地点之一。", rel: "唐格拉尔起杀心的根源与搜证地点之一" }
      ]
    },
    procureur_roi: {
      kind: "lore", name: "国王检察官", en: "King's Attorney",
      tier: "1815年复辟王朝司法官职", meta: "波旁王朝马赛王室公诉官",
      portrait: null, badge: "⚖", aliases: ["国王检察官大人", "国王检察官", "检察官"],
      bioByAct: [
        { minAct: 3, bio: "1815年路易十八波旁复辟王朝设于各省地方法院的最高王室公诉官，专责追查政治阴谋与波拿巴党余孽，握有直接下令拘捕审讯的生杀大权。", rel: "诬告信直指的王室司法权力枢纽" }
      ]
    },
    murat_elba: {
      kind: "lore", name: "缪拉与费拉约港密谋指控", en: "Murat & Porto-Ferrajo",
      tier: "1815年欧洲政治火药桶", meta: "那不勒斯国王缪拉 × 厄尔巴岛首府",
      portrait: null, badge: "✉", aliases: ["波拿巴党委员会", "波拿巴党密探", "波拿巴党", "费拉约港", "那不勒斯", "厄尔巴岛", "篡位者", "缪拉"],
      bioByAct: [
        { minAct: 3, bio: "若阿尚·缪拉（Joachim Murat）是拿破仑妹夫兼那不勒斯国王；费拉约港（Porto-Ferrajo）是流放中的“篡位者”拿破仑驻跸厄尔巴岛的首府。唐格拉尔故意把法老号经停那不勒斯与厄尔巴岛拼凑成“通敌连环密信”，在1815年2月足以构成谋逆死罪。", rel: "唐格拉尔虚实掺半编织的政治杀局" }
      ]
    },
    accoules: {
      kind: "lore", name: "阿库勒钟楼", en: "Belfry of the Accoules",
      tier: "马赛老城地标", meta: "马赛老港北侧高耸中世纪钟楼",
      portrait: null, badge: "🔔", aliases: ["阿库勒钟楼"],
      bioByAct: [
        { minAct: 4, bio: "屹立于马赛老城高地的著名石砌钟楼（源自中世纪阿库勒圣母院遗迹），因塔身巍峨陡峭，卡德鲁斯醉后借“不摇晃爬上钟楼”吹牛证明自己没醉。", rel: "马赛天际线标志性古钟楼" }
      ]
    },
    marseille_routes: {
      kind: "lore", name: "圣维克托门 · 皮永 · 老病舍路", en: "Porte Saint-Victor / Pillon / Vieilles-Infirmeries",
      tier: "1815年马赛实景地形", meta: "南岸海角通往马赛城区的三条叉路",
      portrait: null, badge: "🗺", aliases: ["圣维克托门", "新岸码头", "老病舍路", "皮永"],
      bioByAct: [
        { minAct: 5, bio: "从拉雷泽尔沃酒馆进马赛城，常规大路沿新岸码头（quai de la Rive-Neuve）走；唐格拉尔特意绕行圣维克托门（Porte Saint-Victor），就是为了给费尔南让出直奔皮永（Pillon）进城投信的捷径，并拿通往村里的老病舍路（Vieilles Infirmeries，亦称老检疫所路）糊弄醉眼朦胧的卡德鲁斯。", rel: "大仲马按真实马赛地图布下的心理与地理迷阵" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral: "常态", fawn: "谄媚", venom: "阴鸷", blush: "脸红",
    pleading: "哀求", jealous: "暴怒", dark: "惨白",
    greedy: "贪婪", sneer: "酸讽", angry: "怨毒"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "独立叙事声优 · 1815年马赛", tier: "独立旁白",
      gender: "male", age: "沉稳中低音", ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，冷静白描花棚下的文字杀机与暮色追踪"
    },
    danglars: {
      name: "唐格拉尔", role: "25–26岁 · 法老号随船会计", tier: "专属声优",
      gender: "male", age: "冷涩阴滑青年男声", ring: "ring-danglars", ringColor: "#6b9e8d", entityId: "danglars",
      defaultPitch: 0.96, defaultRate: 0.90,
      voiceNote: "沿用前三章专属声线，滴酒未沾、语速从容而步步下套"
    },
    fernand: {
      name: "费尔南·蒙代戈", role: "21岁 · 加泰罗尼亚渔夫", tier: "专属声优",
      gender: "male", age: "炽烈低哑青年男声", ring: "ring-fernand", ringColor: "#a8425c", entityId: "fernand",
      defaultPitch: 0.90, defaultRate: 1.02,
      voiceNote: "沿用第三章专属声线，由绝望震颤逐渐滑入孤注一掷的偏执"
    },
    caderousse: {
      name: "加斯帕尔·卡德鲁斯", role: "26岁 · 马赛裁缝邻居", tier: "专属声优",
      gender: "male", age: "粗犷圆滑醉意男声", ring: "ring-danglars", ringColor: "#d48a42", entityId: "caderousse",
      defaultPitch: 1.00, defaultRate: 1.08,
      voiceNote: "沿用前两章专属声线，醉意上头时大嗓门唱酒歌，却偶露惊人清醒"
    }
  },

  STAGE_ANCHORS: {
    bg_arbor_plot: {
      chars: {
        danglars:   { x: 21, y: 62, w: 34, h: 42, label: "唐格拉尔", aliases: ["唐格拉尔", "随船会计", "老狐狸", "精明鬼", "法国人"] },
        caderousse: { x: 58, y: 55, w: 34, h: 32, label: "卡德鲁斯", aliases: ["卡德鲁斯", "裁缝", "酒鬼", "醉汉"] },
        fernand:    { x: 80, y: 66, w: 34, h: 46, label: "费尔南", aliases: ["费尔南", "加泰罗尼亚人", "青年"] }
      },
      props: [
        { id: "fort_st_nicolas", x: 64, y: 37, w: 36, h: 16, label: "圣尼古拉堡", keywords: ["圣尼古拉堡", "转角", "消失", "海港", "法老号", "船长"] },
        { id: "wine_bottle",     x: 48, y: 74, w: 20, h: 20, label: "拉马尔格红酒", keywords: ["酒", "古龙水", "庞菲尔", "洪水", "健康", "干杯", "斟"] },
        { id: "quill_paper",     x: 35, y: 74, w: 22, h: 18, label: "鹅毛笔与信纸", keywords: ["笔", "纸", "墨水", "工具", "发明"] }
      ]
    },
    cg_denunciation_letter: {
      chars: {
        danglars:   { x: 24, y: 51, w: 40, h: 52, label: "唐格拉尔", aliases: ["唐格拉尔", "会计", "左手"] },
        fernand:    { x: 46, y: 31, w: 28, h: 42, label: "费尔南", aliases: ["费尔南", "加泰罗尼亚人", "青年", "短刀"] },
        caderousse: { x: 74, y: 42, w: 38, h: 48, label: "卡德鲁斯", aliases: ["卡德鲁斯", "裁缝", "酒鬼"] }
      },
      props: [
        { id: "poison_letter", x: 54, y: 70, w: 32, h: 18, label: "左手诬告信", keywords: ["诬告", "密报", "告密", "国王检察官", "缪拉", "篡位者", "波拿巴", "信", "纸", "墨水", "鹅毛笔", "倒斜", "无耻", "抬头", "罪证"] },
        { id: "crumpled_ball", x: 11, y: 92, w: 18, h: 14, label: "角落纸团", keywords: ["纸团", "揉", "扔", "掷", "角落", "斜眼", "盯", "玩笑"] },
        { id: "spilled_wine",  x: 76, y: 80, w: 24, h: 18, label: "残酒与红酒杯", keywords: ["红酒", "酒杯", "满上", "醉", "喝", "阿库勒"] }
      ]
    },
    bg_marseille_dusk_post: {
      chars: {
        fernand:    { x: 36, y: 65, w: 34, h: 48, label: "费尔南", aliases: ["费尔南", "加泰罗尼亚人", "青年", "撒谎", "走错"] },
        danglars:   { x: 69, y: 55, w: 18, h: 34, label: "唐格拉尔", aliases: ["唐格拉尔", "回头", "冷笑", "自语"] },
        caderousse: { x: 82, y: 56, w: 22, h: 34, label: "卡德鲁斯", aliases: ["卡德鲁斯", "裁缝", "蹒跚", "叛徒"] }
      },
      props: [
        { id: "stolen_letter",  x: 23, y: 70, w: 16, h: 14, label: "揣出的诬告信", keywords: ["信", "纸", "口袋", "捡", "扑向", "发动", "运转"] },
        { id: "gate_st_victor", x: 80, y: 25, w: 34, h: 24, label: "圣维克托门", keywords: ["圣维克托门", "新岸码头", "绕", "捷径", "老病舍路", "皮永"] },
        { id: "accoules_spire", x: 49, y: 24, w: 16, h: 16, label: "阿库勒钟楼与马赛城", keywords: ["阿库勒", "钟楼", "马赛", "城里", "港口", "暮色"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "古龙水瓶与洪水酒歌" },
    { id: 2, label: "第二幕", title: "监狱高墙与恨者识恨" },
    { id: 3, label: "第三幕", title: "左手倒斜匿名诬告信" },
    { id: 4, label: "第四幕", title: "无耻行径与角落纸团" },
    { id: 5, label: "第五幕", title: "圣维克托门与二十步回眸" }
  ],

  SCRIPT: [
    /* ==================== ACT 1: 圣尼古拉堡转角、福音书激将与洪水酒歌 ==================== */
    {
      id: "c4_01", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "夕阳西斜，杀机初凝",
      text: "唐格拉尔一直目送爱德蒙与梅塞苔丝消失在圣尼古拉堡的一处石墙转角，才缓缓回过身来。",
      covers: ["F04_01"], sourceIdx: 0
    },
    {
      id: "c4_01b", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "花棚一隅，众生百态",
      text: "只见费尔南脸色惨白、浑身颤抖地跌坐在木椅上，卡德鲁斯正含糊哼着一支祝酒歌。",
      covers: ["F04_01"], sourceIdx: 0
    },
    {
      id: "c4_02", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "挑眉试探，轻描淡写",
      text: "哟，我亲爱的先生，看来这桩婚事并不见得让每个人都高兴啊？您爱梅塞苔丝小姐很久了吗？",
      subtext: {
        label: "掀开面具 · 唐格拉尔的冷酷试探",
        text: "他根本不在乎梅塞苔丝或费尔南的痛苦——此刻他只是在冷静丈量这名加泰罗尼亚青年的嫉火够不够旺，能不能拿来当除掉爱德蒙的柴薪。"
      },
      covers: ["F04_01"], sourceIdx: 0
    },
    {
      id: "c4_03", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：费尔南",
      speaker: "fernand", emotion: "dark", tone: "绝望嘶哑",
      text: "这婚事简直让我生不如死！从认识她的那天起，我就一直疯狂地爱着她！",
      covers: ["F04_02"], sourceIdx: 0
    },
    {
      id: "c4_04", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "冷讽激将，步步试探",
      text: "那您就坐在这儿干揪头发，不想个补救法子？见鬼，我原以为贵国汉子不是这样办事的！",
      covers: ["F04_02"], sourceIdx: 0
    },
    {
      id: "c4_04b", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "援引经文，火上浇油",
      text: "我又不是爱上梅塞苔丝小姐的人——《福音书》说得好：“寻找，就必寻见。”",
      covers: ["F04_02"], sourceIdx: 0
    },
    {
      id: "c4_05", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：费尔南",
      speaker: "fernand", emotion: "pleading", tone: "沉痛如铁，寸步不让",
      text: "法子我早就找过了——我本想一刀捅死那个男人！可梅塞苔丝发了誓，未婚夫若遭不测她就自尽。",
      callback: {
        fromLabel: "呼应 · 第三章第2幕",
        title: "莫尔日翁角殉情铁誓",
        quote: "“爱德蒙若遭不测，我必登上莫尔日翁角，一头撞死在礁石上！”",
        note: "半小时前在加泰罗尼亚枯叶色小屋立下的这道生死铁誓，死死锁住了费尔南腰间的加泰罗尼亚短刀，却让冷眼旁观的唐格拉尔开始另谋不必动刀见血的毒计。"
      },
      covers: ["F04_02"], sourceIdx: 0
    },
    {
      id: "c4_05b", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：费尔南",
      speaker: "fernand", emotion: "pleading", tone: "绝望决绝，掷地有声",
      text: "先生，您不了解她，她说得出就做得到……在梅塞苔丝死之前，我宁可自己先死！",
      covers: ["F04_02"], sourceIdx: 0
    },
    {
      id: "c4_06", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "心底冷骂，冷血至极",
      text: "（暗忖）蠢货！她死不死关我屁事，只要唐泰斯当不成法老号船长就行！",
      covers: ["F04_03"], sourceIdx: 0
    },
    {
      id: "c4_07", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "neutral", tone: "酒气熏天，连声喝彩",
      text: "这才叫真爱！要说这不是真爱，我卡德鲁斯算白活了！",
      covers: ["F04_03"], sourceIdx: 0
    },
    {
      id: "c4_07b", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "fawn", tone: "故作热心，主动抛饵",
      text: "瞧着您像个好小伙，见鬼，我真想替您排忧解难——只是……",
      covers: ["F04_03"], sourceIdx: 0
    },
    {
      id: "c4_08", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "见卡德鲁斯插嘴附和，冷脸支开醉汉",
      text: "老兄，你已经醉了四分之三，把瓶底干完好彻底醉透吧！",
      covers: ["F04_03"], sourceIdx: 0
    },
    {
      id: "c4_08b", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "轻蔑排斥，稳控局势",
      text: "只管喝酒，别插手我们要办的事——办这种事得有清醒脑袋。",
      covers: ["F04_03"], sourceIdx: 0
    },
    {
      id: "c4_09", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "sneer", tone: "酒杯重重拍桌，大喊老板",
      text: "我醉了？少来这套！你点的这种还没古龙水瓶大的酒瓶，老子还能再喝四瓶！庞菲尔老爹，拿酒来！",
      covers: ["F04_03"], sourceIdx: 0
    },
    {
      id: "c4_09b", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "面对费尔南急切追问，佯装忘了思路",
      text: "刚才我说到哪儿来着？真该死，全怪卡德鲁斯这个酒鬼，把我思路都打断了！",
      covers: ["F04_04"], sourceIdx: 0
    },
    {
      id: "c4_10", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "借酒讽人，一针见血",
      text: "酒鬼就酒鬼！怕喝酒的人活该——那是心里藏着见不得光的坏心思，生怕红酒把真话从心窝勾出来！",
      covers: ["F04_04"], sourceIdx: 0
    },
    {
      id: "c4_10b", act: 1, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "sneer", tone: "放声高唱流行酒歌",
      text: "听着：坏人全都是喝白水的主，大洪水早就证明了这码事！",
      covers: ["F04_04"], sourceIdx: 0
    },

    /* ==================== ACT 2: 监狱高墙、出狱预言与恨者识恨 ==================== */
    {
      id: "c4_11", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "绕回正题，字字引诱",
      text: "费尔南先生，刚才我正要说——想为您排忧解难，只要让唐泰斯娶不成您心爱的姑娘就行。",
      covers: ["F04_05"], sourceIdx: 1
    },
    {
      id: "c4_11b", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "轻描淡写，埋下引子",
      text: "这桩婚事完全可以吹掉，根本用不着唐泰斯死。",
      covers: ["F04_05"], sourceIdx: 1
    },
    {
      id: "c4_12", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "neutral", tone: "听费尔南坚称唯死能分，拍桌大笑",
      text: "只有死才能拆散他们？老兄你简直像只贝壳一样死脑筋！瞧见没，唐格拉尔是个精明鬼、老狐狸！",
      covers: ["F04_05"], sourceIdx: 1
    },
    {
      id: "c4_12b", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "neutral", tone: "举杯畅饮，连连赞友",
      text: "让他证明给你看！再说爱德蒙死了多可惜，他是个好小伙，我喜欢他！祝你健康，唐泰斯！",
      covers: ["F04_05"], sourceIdx: 1
    },
    {
      id: "c4_13", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "一把拉住起身的费尔南",
      text: "别理他，其实这醉鬼没说错。分离和死亡同样能拆散一对恋人。",
      covers: ["F04_05"], sourceIdx: 1
    },
    {
      id: "c4_13b", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "压低嗓音，抛出核心杀招",
      text: "您不妨设想，只要在爱德蒙和梅塞苔丝之间竖起一堵监狱高墙，把他们隔开的效果，与隔着墓碑毫无二致。",
      covers: ["F04_05"], sourceIdx: 1
    },
    {
      id: "c4_14", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "醉眼骤亮，吐出惊人预言",
      text: "话是没错，可人总会从监狱里出来的！一旦出了狱，而那个人偏偏叫爱德蒙·唐泰斯——他会报仇的！",
      covers: ["F04_06"], sourceIdx: 1,
      unlockNote: "note_caderousse_prophecy"
    },
    {
      id: "c4_14b", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "冷脸喝止醉汉",
      text: "再说这关什么事？闭嘴吧你，卡德鲁斯！",
      covers: ["F04_06"], sourceIdx: 1
    },
    {
      id: "c4_14c", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "不服喝止，拍桌质问",
      text: "我不闭嘴！凭什么抓他坐牢？他既没偷、没杀、也没行凶！我就喜欢唐泰斯，干杯！",
      covers: ["F04_06"], sourceIdx: 1
    },
    {
      id: "c4_15", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "冷酷观察醉意蔓延",
      text: "卡德鲁斯又咕嘟灌下一大杯红酒。唐格拉尔冷冷盯着裁缝日渐呆滞的眼神。",
      covers: ["F04_06"], sourceIdx: 1
    },
    {
      id: "c4_15b", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "锁定神智溃散的时机",
      text: "确认醉意正一点点吞噬他的神智，唐格拉尔才转向焦灼的费尔南，反问他是否明白根本不必杀人。",
      covers: ["F04_06"], sourceIdx: 1
    },
    {
      id: "c4_15c", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 心理博弈", pov: "暗流视角：费尔南",
      speaker: "fernand", emotion: "jealous", tone: "一把死死抓住唐格拉尔手臂",
      text: "您真有法子让官府逮捕唐泰斯？我不管这事到底关不关您的事！",
      covers: ["F04_07"], sourceIdx: 1
    },
    {
      id: "c4_16", act: 2, type: "ECHO_CHOICE", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 心理博弈", pov: "暗流视角：费尔南",
      speaker: "fernand", emotion: "jealous", tone: "目光如刀，直戳肺腑",
      text: "我只知道，您自己对唐泰斯一定怀着私仇！心怀恨意的人，绝不会看错旁人的心思！",
      covers: ["F04_07"], sourceIdx: 1,
      choice: {
        eyebrow: "命运回响 · 心理博弈",
        title: "面对费尔南当面戳穿“私仇”，唐格拉尔会如何回应？",
        desc: "卡德鲁斯虽醉却仍在旁，唐格拉尔深知绝不能落人口实。选择原著正史的欲擒故纵，或窥见他直白摊牌的“假如”回响。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】矢口否认、作势离席，逼费尔南主动揽责",
            sub: "赌咒毫无私仇、起身告辞，让失控的情敌自己求着充当刀手",
            covers: ["F04_07"]
          },
          {
            isCanon: false,
            label: "【命运回响】索性承认自己觊觎船长之位，与费尔南结盟",
            sub: "推演假如唐格拉尔露出底牌，会发生什么",
            covers: ["F04_07"],
            echoBeats: [
              { speaker: "danglars", emotion: "venom", tone: "压低嗓音冷笑", text: "就算我恨他抢了法老号船长又怎样？你夺女人，我夺船长，岂不是天作之合？" },
              { speaker: "caderousse", emotion: "angry", tone: "猛然拍案惊醒", text: "哈！抓着你狐狸尾巴了唐格拉尔！原来你眼红人家船长位子想下黑手，明早我就去告诉莫雷尔先生！" },
              { speaker: "narrator", emotion: "neutral", tone: "回响收束回正史", text: "老奸巨猾的唐格拉尔绝不会在多嘴裁缝面前留此把柄——在原著正史中，他矢口否认私怨，反客为主地使出了最冷酷的欲擒故纵。" }
            ]
          }
        ]
      }
    },
    {
      id: "c4_17", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "fawn", tone: "假意动怒，赌咒发誓",
      text: "我对唐泰斯有私仇？我发誓半点也没有！不过见您可怜动了恻隐之心罢了。",
      covers: ["F04_07"], sourceIdx: 1
    },
    {
      id: "c4_17b", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "fawn", tone: "作势起身告辞，欲擒故纵",
      text: "既然您疑心我是为自己盘算，那告辞了，我的朋友，您自个儿想办法吧！",
      subtext: {
        label: "掀开面具 · 欲擒故纵的毒蛇心机",
        text: "前两章里他在莫雷尔面前打小报告脸红吃瘪、在花棚下暗咬“除非我亲自插手”——此刻故意赌咒毫无私怨并作势离席，就是为了让失去理智的费尔南主动揽下全部罪责。"
      },
      covers: ["F04_07"], sourceIdx: 1
    },
    {
      id: "c4_18", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：费尔南",
      speaker: "fernand", emotion: "jealous", tone: "急忙拉回唐格拉尔，孤注一掷",
      text: "别走，留步！归根结底，您恨不恨他都不打紧——我恨他，我当众认下！",
      covers: ["F04_07"], sourceIdx: 1
    },
    {
      id: "c4_18b", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：费尔南",
      speaker: "fernand", emotion: "jealous", tone: "自甘为刀，定下底线",
      text: "您想法子，我来干！只要不闹出人命，因为梅塞苔丝说过，谁杀唐泰斯她就自尽！",
      covers: ["F04_07"], sourceIdx: 1,
      unlockRel: "rel_fernand_pact"
    },
    {
      id: "c4_19", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "垂桌惊醒，醉眼浑浊地护友",
      text: "杀唐泰斯？这儿谁在说要杀唐泰斯？我不许你们杀他！",
      covers: ["F04_08"], sourceIdx: 1
    },
    {
      id: "c4_19b", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "念及清晨分钱旧情",
      text: "他是我朋友，今早还要把钱分给我，就像我当年分钱给他一样！",
      callback: {
        fromLabel: "呼应 · 第二章第3幕",
        title: "梅扬林荫道清晨分钱旧情",
        quote: "“如果老朋友卡德鲁斯手头紧，我口袋里这些钱尽管拿去用！”",
        note: "几个小时前在老唐泰斯的简陋斗室里，刚返港的爱德蒙曾毫不设防地掏出金币银币要与卡德鲁斯共享——这份赤诚旧情，正是裁缝烂醉如泥仍反复良心刺痛的根源。"
      },
      covers: ["F04_08"], sourceIdx: 1
    },
    {
      id: "c4_20", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "fawn", tone: "边满上酒边轻声哄骗",
      text: "谁说要杀他了，蠢货！不过开个小小玩笑罢了。来，替他祝酒，别打扰我们说话！",
      subtext: {
        label: "掀开面具 · 借酒封口",
        text: "卡德鲁斯虽贪杯却三番两次护着爱德蒙；唐格拉尔自己滴酒未沾，每一句“开玩笑”都配着一杯斟满的拉马尔格烈酒，只为彻底灌倒桌上唯一的清醒良知。"
      },
      covers: ["F04_08"], sourceIdx: 1
    },
    {
      id: "c4_20b", act: 2, type: "BEAT", stage: "bg_arbor_plot", cam: "cam-wide",
      location: "1815.2.24 傍晚 · 花棚密谈", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "neutral", tone: "仰头饮尽满杯，神志愈发迷糊",
      text: "对！祝唐泰斯健康……好小伙……",
      covers: ["F04_08"], sourceIdx: 1
    },

    /* ==================== ACT 3: 纸笔胜刀枪、左手倒斜字与原著诬告信全文 ==================== */
    {
      id: "c4_21", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "听费尔南催促，傲慢冷笑",
      text: "法国人胜过西班牙人之处，就在西班牙人只会闷头空想，法国人却懂得发明创造。",
      covers: ["F04_09"], sourceIdx: 2
    },
    {
      id: "c4_21b", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "扬声点破会计三宝",
      text: "伙计，拿鹅毛笔、墨水和信纸来！我是随船会计，离了这些工具我什么也干不成。",
      covers: ["F04_09"], sourceIdx: 2
    },
    {
      id: "c4_22", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "笔墨落桌，气氛骤冷",
      text: "经费尔南也高声催促，伙计指着旁桌答道纸笔齐备，旋即将信纸、铜墨水瓶与白鹅毛笔摆上木桌。",
      covers: ["F04_09"], sourceIdx: 2
    },
    {
      id: "c4_22b", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "粗糙大手猛然按纸",
      text: "卡德鲁斯却突然伸出粗糙大手，重重按在了那张白纸上。",
      covers: ["F04_09"], sourceIdx: 2
    },
    {
      id: "c4_23", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "一语惊心，全章最冷警句",
      text: "真想不到啊，这儿摆着的玩意儿杀起人来，比躲在树林拐角里暗杀还要稳当！",
      covers: ["F04_10"], sourceIdx: 2
    },
    {
      id: "c4_23b", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "直指纸笔毒锋",
      text: "我卡德鲁斯这辈子向来更怕一支笔、一瓶墨水和一张纸，胜过怕佩剑和手枪！",
      covers: ["F04_10"], sourceIdx: 2
    },
    {
      id: "c4_24", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "压低嗓音，眼色一沉",
      text: "这小子还没像表面上那么醉透呢——快给他倒酒，费尔南！",
      covers: ["F04_10"], sourceIdx: 2
    },
    {
      id: "c4_24b", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "酒鬼弃纸举杯",
      text: "费尔南立刻斟满酒杯。真正的酒鬼果然抬手离了信纸，伸手去端酒杯。",
      covers: ["F04_10"], sourceIdx: 2
    },
    {
      id: "c4_24c", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "最后一杯彻底击溃清明",
      text: "在这最后一杯攻势下，卡德鲁斯残存的理智终于彻底溃散。",
      covers: ["F04_10"], sourceIdx: 2
    },
    {
      id: "c4_25", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "步步铺陈，先抛诱饵",
      text: "好吧，我是打比方说：唐泰斯刚跑完一趟停靠过那不勒斯和厄尔巴岛的航程……",
      callback: {
        fromLabel: "呼应 · 第一章第4幕 & 第三章第5幕",
        title: "厄尔巴岛密信 × 巴黎遗命闭环",
        quote: "“去巴黎——八成是去送厄尔巴岛大元帅交给他的那封密信！天哪，绝妙的主意！”",
        note: "第一章第4幕唐格拉尔在法老号半掩门缝外暗中窥见的厄尔巴岛停靠，加上第三章第5幕爱德蒙脱口说出的巴黎之行，此刻终于在拉雷泽尔沃花棚木桌上正式合龙成一封致命密报。"
      },
      covers: ["F04_11"], sourceIdx: 2
    },
    {
      id: "c4_25b", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "点出致命罪名",
      text: "如果有人向国王检察官告发他是波拿巴党密探呢？",
      covers: ["F04_11"], sourceIdx: 2
    },
    {
      id: "c4_26", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：费尔南",
      speaker: "fernand", emotion: "jealous", tone: "脱口而出，急不可耐",
      text: "我去告发他！我亲口去告！",
      covers: ["F04_11"], sourceIdx: 2
    },
    {
      id: "c4_26b", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "冷笑泼冷水，点破实名隐患",
      text: "蠢话！实名告发要你签字画押、当庭对质，唐泰斯不可能一辈子关在狱里！",
      covers: ["F04_11"], sourceIdx: 2
    },
    {
      id: "c4_26d", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "冷声警示后果",
      text: "他迟早会出来——到时候，是谁害他坐牢，谁就倒大霉！",
      covers: ["F04_11"], sourceIdx: 2
    },
    {
      id: "c4_26c", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：费尔南",
      speaker: "fernand", emotion: "jealous", tone: "咬牙切齿，毫无惧色",
      text: "呵，我求之不得——就怕他不敢出狱来找我算账！",
      covers: ["F04_11"], sourceIdx: 2
    },
    {
      id: "c4_27", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "祭出梅塞苔丝死穴",
      text: "是啊，那梅塞苔丝呢？你哪怕擦破她心上人半点皮，她都会恨你入骨！",
      covers: ["F04_11"], sourceIdx: 2
    },
    {
      id: "c4_27b", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "左手蘸墨，示范匿名毒计",
      text: "真要办这事，不如像我这样蘸上墨水，用左手写封倒斜体匿名小密报，叫人半点认不出笔迹！",
      covers: ["F04_11"], sourceIdx: 2,
      unlockNote: "note_left_hand"
    },
    {
      id: "c4_28", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "言出笔随，字字淬毒",
      text: "唐格拉尔说罢便以身作则，用左手刷刷写出一排与自己平日笔迹毫无相像之处的倒斜字。",
      covers: ["F04_11"], sourceIdx: 2
    },
    {
      id: "c4_28b", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "推信上前，低声诵读",
      text: "他将信纸推给费尔南。费尔南凑近纸面，压低嗓音一字一句念了出来——",
      covers: ["F04_11"], sourceIdx: 2
    },
    {
      id: "c4_29", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 匿名诬告信", pov: "暗流视角：毒信",
      speaker: "fernand", emotion: "dark", tone: "压低嗓音，阴冷起读",
      text: "“敬启国王检察官大人：一位忠于王座与宗教之友特此密报——”",
      covers: ["F04_12"], sourceIdx: 2
    },
    {
      id: "c4_29b", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 匿名诬告信", pov: "暗流视角：毒信",
      speaker: "fernand", emotion: "dark", tone: "逐字念出航线与姓名",
      text: "“今晨自士麦那抵港、途经那不勒斯与费拉约港的‘法老号’大副爱德蒙·唐泰斯，”",
      covers: ["F04_12"], sourceIdx: 2
    },
    {
      id: "c4_29c", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 匿名诬告信", pov: "暗流视角：毒信",
      speaker: "fernand", emotion: "dark", tone: "念出通敌谋逆死罪",
      text: "“受缪拉之托携信呈送篡位者，并受篡位者之托携信呈送巴黎波拿巴党委员会。”",
      covers: ["F04_12"], sourceIdx: 2,
      unlockNote: "note_murat_elba",
      unlockRel: "rel_poison_letter"
    },
    {
      id: "c4_30", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 匿名诬告信", pov: "暗流视角：毒信",
      speaker: "fernand", emotion: "dark", tone: "寒意彻骨，念完搜证指引",
      text: "“一经逮捕即可获其罪证，因该密信必藏于其随身衣物中、其父寓所内、或‘法老号’船上其舱房之中。”",
      covers: ["F04_13"], sourceIdx: 2
    },
    {
      id: "c4_31", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "fawn", tone: "志得意满，点破全身而退",
      text: "瞧，这样的报复才叫高明——无论怎么查也牵连不到您头上，事情会自己顺顺当当办成。",
      covers: ["F04_13"], sourceIdx: 2
    },
    {
      id: "c4_31c", act: 3, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 纸笔杀局", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "fawn", tone: "折信写封，若无其事",
      text: "只需像我这样把信折好，在封面上写上“呈国王检察官大人亲启”，一切就全妥了。",
      covers: ["F04_13"], sourceIdx: 2
    },
    {
      id: "c4_31b", act: 3, type: "DOCUMENT_INSPECT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 证物亲检", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "展开左手倒斜体毒信，逐条拆解杀机",
      text: "木桌上的匿名密报墨迹未干。请展开这封一字不差的左手倒斜体诬告信，亲手点出其中三处致命机关。",
      covers: ["F04_11", "F04_12", "F04_13"], sourceIdx: 2,
      document: {
        eyebrow: "✉️ 证物亲检 · 1815年2月24日匿名密报",
        title: "唐格拉尔左手倒斜体诬告信",
        subtitle: "点击信纸上带暗红虚线标记的 3 处关键语句，拆解这封字字致命的政治杀局",
        envelope: "信封抬头 · To the king’s attorney（呈国王检察官大人亲启）",
        dateLine: "马赛 · 1815年2月24日黄昏（左手倒斜体伪造笔迹 · left-handed reversed script）",
        salutation: "敬启国王检察官大人（The honorable, the king’s attorney, is informed）：",
        handwritingStyle: "left-slanted",
        waxSeal: "密",
        paragraphs: [
          [
            "一位",
            { markId: "m_c4_hand", text: "忠于王座与宗教之友" },
            "谨此密报：今晨自士麦那抵港、途经那不勒斯与费拉约港的“法老号”大副爱德蒙·唐泰斯，"
          ],
          [
            { markId: "m_c4_murat", text: "受缪拉之托携信呈送篡位者，并受篡位者之托携信呈送巴黎波拿巴党委员会。" }
          ],
          [
            "一经逮捕即可获其罪证，因",
            { markId: "m_c4_search", text: "该密信必藏于其随身衣物中、其父寓所内、或“法老号”船上其舱房之中。" }
          ]
        ],
        enExcerpt: "“The honorable, the king’s attorney, is informed by a friend of the throne and religion, that one Edmond Dantès, mate of the ship Pharaon…”",
        marks: [
          {
            id: "m_c4_hand",
            label: "破绽 ① · 左手倒斜体与匿名伪装",
            tag: "笔迹隐身术",
            body: "随船会计唐格拉尔刻意弃用右手，改以左手写出向左反倾的倒斜字，并自署“忠于王座与宗教之友”。哪怕事后查验笔迹，也绝不可能比对出他平日记账的手笔，从源头把自己摘得一干二净。",
            quote: "“用左手蘸墨写一封倒斜体的匿名小密报，叫人半点认不出笔迹！”",
            unlockClue: "左手倒斜匿名笔迹",
            unlockNote: "note_left_hand",
            covers: ["F04_11"]
          },
          {
            id: "m_c4_murat",
            label: "破绽 ② · 虚实掺半的“缪拉→篡位者→巴黎”谋逆链",
            tag: "政治毒箭",
            body: "法老号确实途经那不勒斯与费拉约港，爱德蒙也确实遵亡故船长遗命携信赴巴黎；但“受那不勒斯国王缪拉之托”纯属唐格拉尔凭空捏造！虚实掺半下，一桩无辜遗命瞬间变成百口莫辩的跨国通敌死罪。",
            quote: "“受缪拉之托携信呈送篡位者，并受篡位者之托携信呈送巴黎波拿巴党委员会。”",
            unlockClue: "虚实掺半的缪拉通敌指控",
            unlockNote: "note_murat_elba",
            covers: ["F04_12"]
          },
          {
            id: "m_c4_search",
            label: "破绽 ③ · 三处精准搜证死穴",
            tag: "封死退路",
            body: "唐格拉尔摸透了爱德蒙的日常起居，替国王检察官写明“随身衣物、老父寓所、法老号舱房”三处必搜之地，确保官府一经出手必定人赃并获，不给爱德蒙留半分周旋余地。",
            quote: "“一经逮捕即可获其罪证，因该密信必藏于其随身衣物中、其父寓所内、或‘法老号’船上其舱房之中。”",
            unlockClue: "随身·父家·船舱三处搜证指南",
            covers: ["F04_13"]
          }
        ],
        doneButtonLabel: "折好密信 · 继续剧情 ▶"
      }
    },

    /* ==================== ACT 4: 无耻行径、揉团掷角与阿库勒钟楼醉赌 ==================== */
    {
      id: "c4_33", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "猛然惊醒，厉声痛斥",
      text: "没错，一切就全妥了——可这简直是无耻卑鄙的行径！",
      covers: ["F04_14"], sourceIdx: 3
    },
    {
      id: "c4_33b", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "伸臂抢信，被轻巧推开",
      text: "卡德鲁斯拼尽残存清醒听出了灭顶之灾，猛地探长手臂抢信——唐格拉尔却轻巧地把信推开了。",
      covers: ["F04_14"], sourceIdx: 3
    },
    {
      id: "c4_34", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "fawn", tone: "笑着故作大方，揉团掷角",
      text: "所以我说的话、做的事，全都是开玩笑嘛！老好人唐泰斯要是真出事，我头一个难过！喏，瞧好——",
      subtext: {
        label: "掀开面具 · 一箭三雕的抛信术",
        text: "揉成纸团却既不撕碎也不焚毁，偏偏丢进花棚角落：既让卡德鲁斯以为闹剧收场、日后还能替他作证“纯属玩笑”，又把上膛的毒箭稳稳摆在费尔南抬手即得之处。"
      },
      covers: ["F04_14"], sourceIdx: 3
    },
    {
      id: "c4_34b", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "纸团落入花棚阴暗角落",
      text: "说罢，唐格拉尔拿起那封毒信，在掌中揉成一团，随手掷进了花棚的阴暗角落。",
      covers: ["F04_14"], sourceIdx: 3
    },
    {
      id: "c4_35", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "neutral", tone: "如释重负，信以为真",
      text: "这还差不多！唐泰斯是我的朋友，我绝不许任何人害他！",
      covers: ["F04_15"], sourceIdx: 3
    },
    {
      id: "c4_36", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "起身扫视，一语双关",
      text: "见鬼，谁想着害他了？既不是我，也不是费尔南！",
      covers: ["F04_15"], sourceIdx: 3
    },
    {
      id: "c4_36b", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "冷眼扫过依旧静坐的费尔南",
      text: "唐格拉尔站起身，目光冷冷掠过依旧坐在椅上的加泰罗尼亚青年。",
      covers: ["F04_15"], sourceIdx: 3
    },
    {
      id: "c4_36g", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "冷眼锁定斜眼孵信的费尔南",
      text: "费尔南正用一道阴鸷的斜眼，死死孵着角落里那团诬告信。",
      covers: ["F04_15"], sourceIdx: 3
    },
    {
      id: "c4_32", act: 4, type: "INSPECT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 花棚现场勘查", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "定格花棚木桌，细察四处物证",
      text: "纸团已落角落，残酒犹在木桌。请点击画面中四处物证，收齐这场不流血却比刀剑更致命的阴谋细节。",
      sourceIdx: 3,
      hotspots: [
        {
          id: "hs_c4_letter", x: 52, y: 69,
          tag: "纸笔杀机", title: "左手密信 · 鹅毛笔与倒斜体",
          body: "唐格拉尔以“随船会计离不得工具”为由索来白鹅毛笔、墨水与信纸，改用左手写出倒斜字，丝毫不露自己平日笔迹。",
          quote: "“我是随船会计，离了这些工具我什么也干不成。”",
          unlockClue: "左手倒斜匿名信",
          covers: ["F04_11", "F04_12"]
        },
        {
          id: "hs_c4_inkwell", x: 38, y: 76,
          tag: "全章警句", title: "铜墨水瓶 · 纸笔胜刀枪警句",
          body: "连一贯贪杯市井的卡德鲁斯都本能发毛，伸手按住白纸脱口说出警世名言——可惜这缕清明，立刻被费尔南满上的红酒淹没。",
          quote: "“我这辈子向来更怕一支笔、一瓶墨水和一张纸，胜过怕佩剑和手枪！”",
          unlockClue: "纸笔胜刀枪警句",
          covers: ["F04_10"]
        },
        {
          id: "hs_c4_knife", x: 45, y: 46,
          tag: "妒火转移", title: "斜眼孵信 · 费尔南的灼热目光",
          body: "梅塞苔丝的殉情铁誓锁住了他腰间的加泰罗尼亚短刀，却锁不住他眼底疯狂的嫉恨——此刻他不动声色坐在椅上，斜眼死死盯住角落里的纸团。",
          quote: "“费尔南依旧坐在椅上，正用一道阴鸷的斜眼孵着角落里那团诬告信。”",
          unlockClue: "费尔南斜眼盯住角落纸团",
          covers: ["F04_15"]
        },
        {
          id: "hs_c4_ball", x: 15, y: 91,
          tag: "无形诱饵", title: "角落纸团 · 揉皱掷入的毒信",
          body: "被卡德鲁斯怒斥“无耻行径”后，唐格拉尔笑着把信揉成纸团掷进角落——既撇清自己，又给费尔南留下一枚只需弯腰即可拾起的致命诱饵。",
          quote: "“他拿起信，在手中揉成一团，随手掷进了花棚角落。”",
          unlockClue: "揉团掷角的无形诱饵",
          covers: ["F04_14"]
        }
      ]
    },
    {
      id: "c4_36c", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "neutral", tone: "兴致大起，还要续酒",
      text: "既然全是玩笑，再上酒来！我要敬爱德蒙和美丽的梅塞苔丝！",
      covers: ["F04_16"], sourceIdx: 3
    },
    {
      id: "c4_36d", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "顺势激将，准备散场",
      text: "你喝得已经够多了，再喝连站都站不稳了！",
      covers: ["F04_16"], sourceIdx: 3
    },
    {
      id: "c4_36e", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "sneer", tone: "醉醺醺挺直腰板，大吹牛皮",
      text: "我站不稳？我打赌现在就能爬上阿库勒钟楼，身子连晃都不晃！",
      covers: ["F04_16"], sourceIdx: 3
    },
    {
      id: "c4_36f", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "fawn", tone: "顺势约到明天，挽臂拉走醉汉",
      text: "好啊，打赌留到明天，今天太晚了——走吧，我挽着你一道回马赛！喂，费尔南，你同我们一起进城吗？",
      covers: ["F04_16"], sourceIdx: 3
    },
    {
      id: "c4_38", act: 4, type: "BEAT", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 假意作罢", pov: "暗流视角：费尔南",
      speaker: "fernand", emotion: "dark", tone: "冷硬拒绝，掩饰去向",
      text: "不去，我回加泰罗尼亚村，马赛城没我什么事，我不去！",
      covers: ["F04_16"], sourceIdx: 3
    },
    {
      id: "c4_37", act: 4, type: "ECHO_CHOICE", stage: "cg_denunciation_letter", cam: "cam-wide",
      location: "1815.2.24 黄昏 · 最后一道闸门", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "neutral", tone: "大手一挥，醉态浑然不觉",
      text: "随你的便，人人有自由！走吧，唐格拉尔！",
      covers: ["F04_16"], sourceIdx: 3,
      choice: {
        eyebrow: "命运回响 · 最后一道闸门",
        title: "费尔南冷声拒绝同行、独留花棚，角落里还躺着那团毒信——卡德鲁斯会就此离开吗？",
        desc: "这是阴谋真正发动前最后一道关口。看看原著正史的顺势散场，或推演假如卡德鲁斯多留一个心眼、折返把纸团当场撕碎的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】醉醺醺挽着唐格拉尔离去，任费尔南独留花棚",
            sub: "卡德鲁斯浑然不觉，与唐格拉尔一道步向马赛城",
            covers: ["F04_16"]
          },
          {
            isCanon: false,
            label: "【命运回响】醉汉临时起疑，折返想把角落里的纸团撕个粉碎",
            sub: "推演假如卡德鲁斯坚持销毁纸团，阴谋是否就此终结",
            covers: ["F04_16"],
            echoBeats: [
              { speaker: "caderousse", emotion: "angry", tone: "踉跄指着角落", text: "慢着！那张鬼玩意儿留在地上招晦气，拿来让我当场一把撕成粉碎才踏实！" },
              { speaker: "danglars", emotion: "venom", tone: "嘴上笑着附和，心底冷算", text: "撕吧，撕干净最省心！（暗忖）就算纸团撕成碎屑又如何，费尔南早把信里每一个字都刻进脑子里了。" },
              { speaker: "narrator", emotion: "neutral", tone: "回响收束回正史", text: "可现实中的卡德鲁斯早已醉得脚底发飘——在原著正史中，他只顾逞强吹嘘阿库勒钟楼，轻飘飘地挽着唐格拉尔步出花棚，把角落里的毒纸留给了费尔南。" }
            ]
          }
        ]
      }
    },

    /* ==================== ACT 5: 绕道圣维克托门、二十步回眸与毒计启动 ==================== */
    {
      id: "c4_39", act: 5, type: "BEAT", stage: "bg_marseille_dusk_post", cam: "cam-wide",
      location: "1815.2.24 暮色 · 圣维克托门道", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "暮色四合，步步算计",
      text: "唐格拉尔趁卡德鲁斯兴致正好，立刻搀着他往马赛城走去。",
      covers: ["F04_17"], sourceIdx: 4
    },
    {
      id: "c4_39b", act: 5, type: "BEAT", stage: "bg_marseille_dusk_post", cam: "cam-wide",
      location: "1815.2.24 暮色 · 圣维克托门道", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "刻意绕道，放出捷径",
      text: "为了给费尔南腾出更短更顺畅的进城捷径，他刻意不走新岸码头，改由圣维克托门折返市区。",
      covers: ["F04_17"], sourceIdx: 4,
      unlockNote: "note_marseille_routes"
    },
    {
      id: "c4_40", act: 5, type: "BEAT", stage: "bg_marseille_dusk_post", cam: "cam-wide",
      location: "1815.2.24 暮色 · 二十步回眸", pov: "暗流视角：回眸",
      speaker: "narrator", emotion: "neutral", tone: "命运落子的一瞬",
      text: "卡德鲁斯脚步踉跄地死死挽着他胳膊。刚走出大约二十步，唐格拉尔回头一瞥——",
      covers: ["F04_18"], sourceIdx: 4
    },
    {
      id: "c4_40b", act: 5, type: "BEAT", stage: "bg_marseille_dusk_post", cam: "cam-wide",
      location: "1815.2.24 暮色 · 二十步回眸", pov: "暗流视角：回眸",
      speaker: "narrator", emotion: "neutral", tone: "黑影扑向角落，直趋城关",
      text: "只见费尔南猛扑向花棚角落拾起那团诬告信揣进口袋，冲出花棚直奔皮永方向进城！",
      covers: ["F04_18"], sourceIdx: 4,
      unlockRel: "rel_fernand_snatch"
    },
    {
      id: "c4_41", act: 5, type: "BEAT", stage: "bg_marseille_dusk_post", cam: "cam-wide",
      location: "1815.2.24 暮色 · 圣维克托门道", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "醉眼骤惊，挥手高喊",
      text: "哎呀，他这是干什么去？他骗了咱们——嘴上说回加泰罗尼亚村，怎么往城里跑了！",
      covers: ["F04_19"], sourceIdx: 4
    },
    {
      id: "c4_41b", act: 5, type: "BEAT", stage: "bg_marseille_dusk_post", cam: "cam-wide",
      location: "1815.2.24 暮色 · 圣维克托门道", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "踉跄挥手，冲着背影呼喊",
      text: "喂，费尔南！你走错路啦，小伙子！",
      covers: ["F04_19"], sourceIdx: 4
    },
    {
      id: "c4_42", act: 5, type: "BEAT", stage: "bg_marseille_dusk_post", cam: "cam-wide",
      location: "1815.2.24 暮色 · 圣维克托门道", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "面不改色，随口圆谎",
      text: "是你喝花眼了！他正笔直沿着老病舍路回加泰罗尼亚村呢。",
      subtext: {
        label: "掀开面具 · 指鹿为马的脱身谎言",
        text: "就在刚才，唐格拉尔亲眼回眸看见费尔南揣起纸团奔向皮永进城——他面不改色随口圆谎，让卡德鲁斯把一切归咎于红酒，自己则干干净净地等着毒计自行运转。"
      },
      covers: ["F04_19"], sourceIdx: 4
    },
    {
      id: "c4_43", act: 5, type: "BEAT", stage: "bg_marseille_dusk_post", cam: "cam-wide",
      location: "1815.2.24 暮色 · 圣维克托门道", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "sneer", tone: "迷糊摇头，自嘲酒醉",
      text: "当真？唉，我刚才还发誓明明瞧见他往右边城里拐了……看来红酒真是个叛徒啊！",
      covers: ["F04_19"], sourceIdx: 4
    },
    {
      id: "c4_44", act: 5, type: "DEDUCE", stage: "bg_marseille_dusk_post", cam: "cam-wide",
      location: "第四章终幕 · 暗流洞察", pov: "读者洞察",
      speaker: "danglars", emotion: "venom", tone: "望向暮色马赛，压低嗓音冷酷自语",
      text: "（低语）好了，好了，我看这事如今已经顺利发动起来，接下来只需听凭它自行运转便是！",
      covers: ["F04_20"], sourceIdx: 4,
      deduce: {
        mode: "link",
        unlockRel: "rel_letter_launched",
        eyebrow: "章末洞察推理 · 还原完美嫁祸链",
        title: "红线连结：还原唐格拉尔的借刀杀局",
        desc: "点选左侧证物卡片，再点击右侧对应人物，用红线锁定第四章花棚密谋中三人各自扮演的致命角色：",
        clues: ["左手倒斜体匿名信", "揉团掷入花棚角落", "弃新岸码头绕行圣维克托门"],
        suspectOrder: [1, 2, 0],
        linkPairs: [
          {
            id: "p_danglars",
            tag: "左手伪笔",
            clueTitle: "左手倒斜体匿信＋绕道圣维克托门",
            clueDesc: "假意开玩笑把信揉团抛在角落，又避开新岸码头彻底洗清自己",
            suspectName: "唐格拉尔",
            suspectRole: "法老号会计 · 幕后执棋者",
            avatarKey: "danglars_venom",
            wrongHint: "谁最懂商船动向、故意用左手反写匿信，还算准了绕道避嫌？"
          },
          {
            id: "p_fernand",
            tag: "嫉妒执刀",
            clueTitle: "趁乱拾起纸团奔入马赛投信",
            clueDesc: "被婚约醋意冲昏头脑，亲自跨过最后一环把匿名信送进官府",
            suspectName: "费尔南",
            suspectRole: "加泰罗尼亚渔夫 · 扣动扳机者",
            avatarKey: "fernand_dark",
            wrongHint: "谁因梅塞苔丝的婚约几近疯魔，成了唯一亲手投信的执刀人？"
          },
          {
            id: "p_caderousse",
            tag: "醉酒沉默",
            clueTitle: "嘴上劝阻却酩酊大醉沦为目击人",
            clueDesc: "当场作证“只是玩笑揉信”，事后怯懦噤声不敢揭发",
            suspectName: "卡德鲁斯",
            suspectRole: "梅扬道裁缝 · 醉酒旁观者",
            avatarKey: "caderousse_greedy",
            wrongHint: "谁在酒桌上一边替爱德蒙说好话、一边喝得烂醉成了唐格拉尔的人证？"
          }
        ],
        successFeedback: "完全正确！唐格拉尔自始至终没亲自投送、没留笔迹、还有卡德鲁斯作证他“不过开了个玩笑就把信揉了”——他把嫉妒的费尔南变成唯一扣动扳机的执刀人，自己全身而退。",
        options: [
          {
            correct: false,
            label: "A. 唐格拉尔一时心软被卡德鲁斯劝住，只是回家顺路走了圣维克托门",
            feedback: "不对！唐格拉尔早在第一幕便暗骂“梅塞苔丝死不死关我屁事，只要唐泰斯当不成船长”，绕道与抛信每一步都是精密计算。"
          },
          {
            correct: true,
            label: "B. 既用左手匿笔和“假意作罢”在卡德鲁斯面前彻底洗清自己，又故意留下纸团、绕开新岸码头让费尔南独自完成投信最后一环",
            feedback: "完全正确！唐格拉尔自始至终没亲自投送、没留笔迹、还有卡德鲁斯作证他“不过开了个玩笑就把信揉了”——他把嫉妒的费尔南变成唯一扣动扳机的执刀人，自己全身而退。"
          },
          {
            correct: false,
            label: "C. 唐格拉尔怕费尔南在马赛街上迷路，特意带卡德鲁斯绕道去城门口等他",
            feedback: "不对！费尔南生于马赛近郊加泰罗尼亚村，对皮永进城捷径一清二楚；唐格拉尔绕道正是为了避开同路撞见，让费尔南畅通无阻地奔向马赛城。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_procureur",
      title: "1815年“国王检察官”与波旁戒严前夜",
      body: "1814年拿破仑退位流放厄尔巴岛、路易十八复辟波旁王朝后，法国政局草木皆兵。各省地方法院的“国王检察官（procureur du roi）”负有严厉肃清波拿巴党密探之责。一封署名为“忠于王座与宗教之友”的匿名密报，在当时足令官府立刻采取秘密拘捕行动。"
    },
    {
      id: "note_caderousse_prophecy",
      title: "醉汉的惊人预言与“大洪水”酒歌",
      body: "卡德鲁斯在第四章先后唱出复辟时期流行酒歌“坏人全都是喝白水的主，大洪水早就证明了这码事（暗示上帝发洪水淹坏人只给他们喝水）”，又在半醉间脱口说出“出了狱的人若叫爱德蒙·唐泰斯，他会报仇的”——大仲马用市井醉汉的本能直觉，为这场自鸣得意的暗算投下了一道挥之不去的宿命阴影。"
    },
    {
      id: "note_left_hand",
      title: "左手倒斜体（écriture renversée）与纸笔杀机",
      body: "19世纪尚无打字机，手写笔迹是司法查证匿名信的首要突破口。随船会计唐格拉尔特意改用左手反方向倾斜运笔，彻底掩去平日工整记账笔迹；卡德鲁斯按纸惊呼“更怕纸笔墨水胜过佩剑手枪”，更是全书从街头血斗转向体制阴谋的文眼。"
    },
    {
      id: "note_murat_elba",
      title: "虚实掺半的致命嫁祸：那不勒斯国王缪拉",
      body: "爱德蒙在第一章其实只受勒克莱尔船长遗命停靠厄尔巴岛、从贝特朗大元帅手中接信；但法老号本航确实先经那不勒斯再抵厄尔巴岛首府费拉约港。唐格拉尔极其毒辣地把当时仍据守那不勒斯的拿破仑妹夫缪拉（Joachim Murat）编进信中，伪造出“缪拉→拿破仑→巴黎委员会”的国际谋逆链，让无辜的遗命百口莫辩。"
    },
    {
      id: "note_marseille_routes",
      title: "马赛实景地理：圣尼古拉堡、圣维克托门与皮永",
      body: "大仲马对1815年马赛南岸地理的描写精准到每一条街巷：从拉雷泽尔沃花棚进城，原本应走新岸码头（quai de la Rive-Neuve）；唐格拉尔故意绕行高处的圣维克托门（porte Saint-Victor），既错开视线又给费尔南腾出经皮永（le Pillon）直插马赛市区的捷径，再用通向村里的老病舍路（chemin des Vieilles-Infirmeries，亦称老检疫所路）轻易糊弄了醉汉。"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段：圣尼古拉堡转角、古龙水瓶与《大洪水》酒歌",
      cn: "唐格拉尔目送爱德蒙与梅塞苔丝消失在圣尼古拉堡的一处转角，回头见费尔南惨白颤抖地跌坐椅中，卡德鲁斯正含糊哼着祝酒歌。唐格拉尔以《福音书》“寻找就必寻见”相激，费尔南坦言本想刺死情敌却因梅塞苔丝殉情之誓束手，更誓言宁愿自己先死；唐格拉尔暗骂蠢货，假意示好欲替费尔南排忧解难，又支开醉了四分之三的卡德鲁斯。卡德鲁斯拍杯反呛酒瓶还没古龙水瓶大、喊庞菲尔老爹上酒，面对“酒鬼打断思路”的数落，高唱“坏人全都是喝白水的主，大洪水早就证明了这码事”。",
      en: "Danglars followed Edmond and Mercédès with his eyes until the two lovers disappeared behind one of the angles of Fort Saint Nicolas; then, turning round, he perceived Fernand, who had fallen, pale and trembling, into his chair, while Caderousse stammered out the words of a drinking-song."
    },
    {
      act: 2, title: "第二段：监狱高墙、出狱预言与“恨者识恨”",
      cn: "费尔南坚称唯死能拆散二人，卡德鲁斯笑他如贝壳般死脑筋；唐格拉尔点出“监狱高墙与墓碑同样能隔断恋人”。卡德鲁斯残存理智竟说出“人总会出狱，一旦出狱的叫爱德蒙·唐泰斯，他会报仇的”，又顶撞唐格拉尔的喝止、追问他清白无罪凭何坐牢。费尔南一把拽住唐格拉尔戳破其必怀私仇（“心怀恨意者绝不会看错旁人”），唐格拉尔假意起身告辞，逼得费尔南主动留人承诺“只要不闹出人命，你想办法我来动手”。",
      en: "“Absence severs as well as death, and if the walls of a prison were between Edmond and Mercédès they would be as effectually separated as if he lay under a tombstone.” “Yes; but one gets out of prison,” said Caderousse, “and when one gets out and one’s name is Edmond Dantès, one seeks revenge——”"
    },
    {
      act: 3, title: "第三段：“纸笔胜刀枪”与左手倒斜体匿名诬告信全文",
      cn: "唐格拉尔自夸法国人懂得发明创造，向伙计要来鹅毛笔、墨水与信纸。卡德鲁斯手按白纸惊呼更怕纸笔墨水胜过佩剑手枪，却立刻被费尔南满上的红酒灌倒。唐格拉尔先以实名对质与出狱寻仇、再以梅塞苔丝痛恨劝阻费尔南，亲自用左手写出倒斜体匿名密报，以“忠于王座与宗教之友”名义指控法老号大副爱德蒙·唐泰斯受缪拉与篡位者之托携信赴巴黎波拿巴党委员会，指明可在其随身、父家或船舱搜出罪证，并戏写“呈国王检察官大人亲启”。",
      en: "“I have always had more dread of a pen, a bottle of ink, and a sheet of paper, than of a sword or pistol.” … “The honorable, the king’s attorney, is informed by a friend of the throne and religion, that one Edmond Dantès, mate of the ship Pharaon, arrived this morning from Smyrna, after having touched at Naples and Porto-Ferrajo, has been intrusted by Murat with a letter for the usurper, and by the usurper with a letter for the Bonapartist committee in Paris.”"
    },
    {
      act: 4, title: "第四段：“无耻行径”、揉团掷角与阿库勒钟楼醉赌",
      cn: "卡德鲁斯拼尽最后清醒痛斥这是“无耻行径”并伸臂抢信；唐格拉尔推开他手笑称全是玩笑，随手把信揉成纸团掷向花棚角落，自己起身说“既不是我，也不是费尔南想害他”，目光却锁定仍用斜眼死盯角落纸团的费尔南。卡德鲁斯还想续酒，被激得打赌能不摇晃爬上阿库勒钟楼；唐格拉尔顺势带他回马赛，费尔南冷冷拒绝同行，谎称回加泰罗尼亚村。",
      en: "“Yes, and that’s all settled; only it will be an infamous shame;” and he stretched out his hand to reach the letter. … And taking the letter, he squeezed it up in his hands and threw it into a corner of the arbor. … “Why, I’ll wager I can go up into the belfry of the Accoules, and without staggering, too!”"
    },
    {
      act: 5, title: "第五段：绕行圣维克托门、二十步回眸与毒计启动",
      cn: "唐格拉尔为给费尔南腾出更短更顺畅的路线，刻意不走新岸码头而改由圣维克托门回城。走出二十步回头一望，正见费尔南猛扑向角落拾起纸团揣进口袋，冲出花棚直奔皮永方向进城。醉眼的卡德鲁斯察觉异样大喊费尔南撒谎走错，唐格拉尔从容撒谎称他正走老病舍路，哄得醉汉自叹“酒真是个叛徒”，自己则低语：“我看这事如今已经顺利发动起来，接下来只需听凭它自行运转便是！”",
      en: "Danglars took advantage of Caderousse’s temper at the moment, to take him off towards Marseilles by the Porte Saint-Victor, staggering as he went. When they had advanced about twenty yards, Danglars looked back and saw Fernand stoop, pick up the crumpled paper, and putting it into his pocket then rush out of the arbor towards Pillon. … “Come, come,” said Danglars to himself, “now the thing is at work and it will effect its purpose unassisted.”"
    }
  ],

  QA_PRESETS: [
    {
      q: "唐格拉尔为什么要在信里凭空加上“那不勒斯国王缪拉”？",
      keywords: ["缪拉", "那不勒斯", "嫁祸", "篡位者", "信"],
      a: "这是唐格拉尔最阴毒的算计！爱德蒙只在厄尔巴岛替垂死船长接了贝特朗大元帅的信，但法老号返航途中确实经停过那不勒斯。唐格拉尔把当时统治那不勒斯的拿破仑妹夫缪拉硬扯进来，把一次单纯的船长遗命升级成“那不勒斯—厄尔巴岛—巴黎”跨国谋逆串联，一旦被查，爱德蒙跳进黄河也洗不清。"
    },
    {
      q: "既然唐格拉尔自己写完了信，为什么不亲自寄，反要揉成一团扔进角落？",
      keywords: ["纸团", "角落", "为什么", "揉", "不亲自寄", "脱身"],
      a: "一箭三雕！第一，卡德鲁斯突然清醒抢信痛斥“无耻”，当场揉掉能立刻稳住这位大嘴巴邻居；第二，他早摸透费尔南嫉火焚心且不敢动刀，纸团就是最致命的心理诱饵；第三，左手写字加上“当众揉掉作罢”，令唐格拉尔在法律与人证上彻底清白，所有脏活全由费尔南独自完成。"
    },
    {
      q: "卡德鲁斯在这场阴谋里到底是好人还是坏人？",
      keywords: ["卡德鲁斯", "好人", "坏人", "良知", "醉"],
      a: "大仲马把他写得极其立体真实：他贪财、嘴松、嫉妒爱德蒙发迹，但并非唐格拉尔那种冷血毒蛇。全章里只有他三次站出来护着爱德蒙、说出“纸笔比刀枪更杀人”并怒斥“无耻行径”；然而他的致命弱点是贪杯与懦弱——一杯红酒就能撤掉他按在毒信上的手，一句谎言就能让他放弃追喊，成了罪恶最典型的软弱帮凶。"
    },
    {
      q: "为什么唐格拉尔回马赛时要刻意放弃新岸码头、改走圣维克托门？",
      keywords: ["圣维克托门", "新岸码头", "皮永", "老病舍路", "绕道"],
      a: "为了给费尔南“清场”！新岸码头（quai de la Rive-Neuve）是沿老港南岸进城最直接的通道，如果唐格拉尔和卡德鲁斯走这条路，很容易与进城投信的费尔南迎面撞上或被醉汉看破。改走高处的圣维克托门，既能居高回望二十步外花棚里费尔南捡信的一幕，又能顺势放他经皮永方向长驱直入马赛城。"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c4_01": "./assets/ch04/audio/c4_01.m4a",
    "c4_01b": "./assets/ch04/audio/c4_01b.m4a",
    "c4_02": "./assets/ch04/audio/c4_02.m4a",
    "c4_03": "./assets/ch04/audio/c4_03.m4a",
    "c4_04": "./assets/ch04/audio/c4_04.m4a",
    "c4_04b": "./assets/ch04/audio/c4_04b.m4a",
    "c4_05": "./assets/ch04/audio/c4_05.m4a",
    "c4_05b": "./assets/ch04/audio/c4_05b.m4a",
    "c4_06": "./assets/ch04/audio/c4_06.m4a",
    "c4_07": "./assets/ch04/audio/c4_07.m4a",
    "c4_07b": "./assets/ch04/audio/c4_07b.m4a",
    "c4_08": "./assets/ch04/audio/c4_08.m4a",
    "c4_08b": "./assets/ch04/audio/c4_08b.m4a",
    "c4_09": "./assets/ch04/audio/c4_09.m4a",
    "c4_09b": "./assets/ch04/audio/c4_09b.m4a",
    "c4_10": "./assets/ch04/audio/c4_10.m4a",
    "c4_10b": "./assets/ch04/audio/c4_10b.m4a",
    "c4_11": "./assets/ch04/audio/c4_11.m4a",
    "c4_11b": "./assets/ch04/audio/c4_11b.m4a",
    "c4_12": "./assets/ch04/audio/c4_12.m4a",
    "c4_12b": "./assets/ch04/audio/c4_12b.m4a",
    "c4_13": "./assets/ch04/audio/c4_13.m4a",
    "c4_13b": "./assets/ch04/audio/c4_13b.m4a",
    "c4_14": "./assets/ch04/audio/c4_14.m4a",
    "c4_14b": "./assets/ch04/audio/c4_14b.m4a",
    "c4_14c": "./assets/ch04/audio/c4_14c.m4a",
    "c4_15": "./assets/ch04/audio/c4_15.m4a",
    "c4_15b": "./assets/ch04/audio/c4_15b.m4a",
    "c4_15c": "./assets/ch04/audio/c4_15c.m4a",
    "c4_16": "./assets/ch04/audio/c4_16.m4a",
    "c4_16__e1_0": "./assets/ch04/audio/c4_16__e1_0.m4a",
    "c4_16__e1_1": "./assets/ch04/audio/c4_16__e1_1.m4a",
    "c4_16__e1_2": "./assets/ch04/audio/c4_16__e1_2.m4a",
    "c4_17": "./assets/ch04/audio/c4_17.m4a",
    "c4_17b": "./assets/ch04/audio/c4_17b.m4a",
    "c4_18": "./assets/ch04/audio/c4_18.m4a",
    "c4_18b": "./assets/ch04/audio/c4_18b.m4a",
    "c4_19": "./assets/ch04/audio/c4_19.m4a",
    "c4_19b": "./assets/ch04/audio/c4_19b.m4a",
    "c4_20": "./assets/ch04/audio/c4_20.m4a",
    "c4_20b": "./assets/ch04/audio/c4_20b.m4a",
    "c4_21": "./assets/ch04/audio/c4_21.m4a",
    "c4_21b": "./assets/ch04/audio/c4_21b.m4a",
    "c4_22": "./assets/ch04/audio/c4_22.m4a",
    "c4_22b": "./assets/ch04/audio/c4_22b.m4a",
    "c4_23": "./assets/ch04/audio/c4_23.m4a",
    "c4_23b": "./assets/ch04/audio/c4_23b.m4a",
    "c4_24": "./assets/ch04/audio/c4_24.m4a",
    "c4_24b": "./assets/ch04/audio/c4_24b.m4a",
    "c4_24c": "./assets/ch04/audio/c4_24c.m4a",
    "c4_25": "./assets/ch04/audio/c4_25.m4a",
    "c4_25b": "./assets/ch04/audio/c4_25b.m4a",
    "c4_26": "./assets/ch04/audio/c4_26.m4a",
    "c4_26b": "./assets/ch04/audio/c4_26b.m4a",
    "c4_26d": "./assets/ch04/audio/c4_26d.m4a",
    "c4_26c": "./assets/ch04/audio/c4_26c.m4a",
    "c4_27": "./assets/ch04/audio/c4_27.m4a",
    "c4_27b": "./assets/ch04/audio/c4_27b.m4a",
    "c4_28": "./assets/ch04/audio/c4_28.m4a",
    "c4_28b": "./assets/ch04/audio/c4_28b.m4a",
    "c4_29": "./assets/ch04/audio/c4_29.m4a",
    "c4_29b": "./assets/ch04/audio/c4_29b.m4a",
    "c4_29c": "./assets/ch04/audio/c4_29c.m4a",
    "c4_30": "./assets/ch04/audio/c4_30.m4a",
    "c4_31": "./assets/ch04/audio/c4_31.m4a",
    "c4_31c": "./assets/ch04/audio/c4_31c.m4a",
    "c4_31b": "./assets/ch04/audio/c4_31b.m4a",
    "c4_33": "./assets/ch04/audio/c4_33.m4a",
    "c4_33b": "./assets/ch04/audio/c4_33b.m4a",
    "c4_34": "./assets/ch04/audio/c4_34.m4a",
    "c4_34b": "./assets/ch04/audio/c4_34b.m4a",
    "c4_35": "./assets/ch04/audio/c4_35.m4a",
    "c4_36": "./assets/ch04/audio/c4_36.m4a",
    "c4_36b": "./assets/ch04/audio/c4_36b.m4a",
    "c4_36g": "./assets/ch04/audio/c4_36g.m4a",
    "c4_36c": "./assets/ch04/audio/c4_36c.m4a",
    "c4_36d": "./assets/ch04/audio/c4_36d.m4a",
    "c4_36e": "./assets/ch04/audio/c4_36e.m4a",
    "c4_36f": "./assets/ch04/audio/c4_36f.m4a",
    "c4_38": "./assets/ch04/audio/c4_38.m4a",
    "c4_37": "./assets/ch04/audio/c4_37.m4a",
    "c4_37__e1_0": "./assets/ch04/audio/c4_37__e1_0.m4a",
    "c4_37__e1_1": "./assets/ch04/audio/c4_37__e1_1.m4a",
    "c4_37__e1_2": "./assets/ch04/audio/c4_37__e1_2.m4a",
    "c4_39": "./assets/ch04/audio/c4_39.m4a",
    "c4_39b": "./assets/ch04/audio/c4_39b.m4a",
    "c4_40": "./assets/ch04/audio/c4_40.m4a",
    "c4_40b": "./assets/ch04/audio/c4_40b.m4a",
    "c4_41": "./assets/ch04/audio/c4_41.m4a",
    "c4_41b": "./assets/ch04/audio/c4_41b.m4a",
    "c4_42": "./assets/ch04/audio/c4_42.m4a",
    "c4_43": "./assets/ch04/audio/c4_43.m4a",
    "c4_44": "./assets/ch04/audio/c4_44.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_letter_launched",

  RELATION_GRAPH: {
    viewBox: "0 0 440 340",
    nodes: [
      { id: "danglars", x: 94, y: 84, r: 34, fill: "#26181c", stroke: "#6b9e8d", strokeWidth: 2.2, name: "唐格拉尔", nameSize: 12.5, nameColor: "#f7f0e2", sub: "左手拟信主谋", subSize: 10, subColor: "#f29ea2", subOffset: 13, states: [{ whenRel: "rel_letter_launched", stroke: "#ff5f67" }] },
      { id: "fernand", x: 346, y: 84, r: 34, fill: "#27141b", stroke: "#a8425c", strokeWidth: 2.2, name: "费尔南", nameSize: 12.5, nameColor: "#f7f0e2", sub: "投信执刀人", subSize: 10, subColor: "#eba0b2", subOffset: 13, states: [{ whenRel: "rel_fernand_snatch", stroke: "#ff5f67" }] },
      { id: "caderousse", x: 220, y: 178, r: 33, fill: "#251c14", stroke: "#d48a42", strokeWidth: 2, name: "卡德鲁斯", nameSize: 12, nameColor: "#f7f0e2", sub: "醉眼见证者", subSize: 10, subColor: "#efb474", subOffset: 12 },
      { id: "edmond", x: 104, y: 274, r: 32, fill: "#1e2a38", stroke: "#d95b5b", strokeWidth: 2, name: "爱德蒙", nameSize: 12, nameColor: "#f7f0e2", sub: "毫无防备靶心", subSize: 9.5, subColor: "#e6c67e", subOffset: 12 },
      { id: "procureur", x: 336, y: 274, r: 32, fill: "#191c26", stroke: "#7a89a6", strokeWidth: 1.8, dash: "4 3", name: "国王检察官", nameSize: 11, nameColor: "#f4ecdc", sub: "匿名信终点", subSize: 9.5, subColor: "#9eb2d6", subOffset: 12, states: [{ whenRel: "rel_letter_launched", stroke: "#ff5f67", dash: "" }] }
    ],
    edges: [
      {
        from: "danglars", to: "fernand", stroke: "#a8425c", strokeWidth: 2, dash: "5 3",
        pill: { x: 162, y: 74, w: 116, fill: "#1f1114", stroke: "#a8425c", strokeOpacity: 0.7, textColor: "#f4a2a6", fontSize: 10, label: "恨者识恨·暗谋合流" },
        states: [
          { whenRel: "rel_letter_launched", stroke: "#ff5f67", strokeWidth: 2.8, dash: "6 3", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "揉团纵凶·绕道放行" } },
          { whenRel: "rel_fernand_pact", stroke: "#e05a60", strokeWidth: 2.4, pill: { stroke: "#e05a60", textColor: "#f49ea2", label: "你想办法·我来动手" } }
        ]
      },
      {
        from: "danglars", to: "caderousse", stroke: "#d48a42", strokeWidth: 1.8, dash: "4 4",
        pill: { x: 92, y: 132, w: 102, fill: "#1a1410", stroke: "#d48a42", strokeOpacity: 0.65, textColor: "#efb474", fontSize: 10, label: "灌酒哄骗·假作罢" }
      },
      {
        from: "caderousse", to: "edmond", stroke: "#7fd4ad", strokeWidth: 1.8, dash: "3 3",
        pill: { x: 96, y: 214, w: 106, fill: "#0f1816", stroke: "#7fd4ad", strokeOpacity: 0.55, textColor: "#7fd4ad", fontSize: 10, label: "斥责无耻·醉护无力" }
      },
      {
        from: "danglars", to: "edmond", stroke: "#73464b", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 18, y: 174, w: 106, fill: "#241013", stroke: "#73464b", strokeOpacity: 0.75, textColor: "#d99398", fontSize: 10, label: "左手拟信·隐身幕后" },
        states: [
          { whenRel: "rel_poison_letter", stroke: "#e05a60", strokeWidth: 2.4, dash: "6 3", pill: { stroke: "#e05a60", textColor: "#ff9ea3", label: "缪拉+厄尔巴毒信" } }
        ]
      },
      {
        from: "fernand", to: "procureur", stroke: "#555d66", strokeWidth: 1.8, dash: "2 4",
        pill: { x: 288, y: 174, w: 112, fill: "#241013", stroke: "#555", strokeOpacity: 0.75, textColor: "#8c96a6", fontSize: 10, label: "斜眼盯住角落纸团" },
        states: [
          { whenRel: "rel_letter_launched", stroke: "#ff5f67", strokeWidth: 2.8, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "捡信狂奔·直趋皮永" } },
          { whenRel: "rel_fernand_snatch", stroke: "#e05a60", strokeWidth: 2.5, dash: "6 3", pill: { stroke: "#e05a60", textColor: "#ff9ea3", label: "揣信出棚·奔向马赛" } }
        ]
      },
      {
        from: "edmond", to: "procureur", stroke: "#505b66", strokeWidth: 1.6, dash: "2 4",
        pill: { x: 164, y: 264, w: 112, fill: "#18141c", stroke: "#666", strokeOpacity: 0.65, textColor: "#9e98a8", fontSize: 10, label: "三处搜证·杀局已发" },
        states: [
          { whenRel: "rel_letter_launched", stroke: "#ff5f67", strokeWidth: 2.4, dash: "5 3", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "毒计发动·自行运转" } }
        ]
      }
    ]
  }
});
