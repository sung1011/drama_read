/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第五章：订婚宴
   Compiled losslessly from 1846 public-domain English translation (PG #1184)
   Full v2.8.0+ showcase: DOCUMENT_INSPECT, INSPECT, SUBTEXT, CALLBACK, ECHO, DEDUCE
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch05",
  number: 5,
  shortLabel: "第五章",
  title: "订婚宴",
  fullTitle: "第一卷 第五章：订婚宴",
  cover: "./assets/ch05/bg_feast_hall.webp",
  sizeLabel: "2.6MB",
  summary: "拉雷泽尔沃二楼盛筵正酣，爱德蒙刚掏出怀表宣告两点半市政厅完婚，楼梯却骤然响起军靴与三声叩门——佩绶带的马赛警务专员奉拘捕令将新郎带走。阳台泣别之后，“波拿巴党派密探”的惊雷震碎全席，卡德鲁斯被共犯罪名吓退，唐格拉尔却在旧港巧取“法老号”代理船长之位，跃舟登船。",
  castPreview: [
    { name: "爱德蒙", meta: "19岁新郎", src: "./assets/ch01/edmond_neutral.webp", border: "#d95b5b" },
    { name: "梅塞苔丝", meta: "17岁新娘", src: "./assets/ch03/mercedes_neutral.webp", border: "#3ba89c" },
    { name: "警务专员", meta: "马赛执法官", src: "./assets/ch05/commissary_neutral.webp", border: "#7e8ea8" },
    { name: "莫雷尔", meta: "法老号船东", src: "./assets/ch01/morrel_neutral.webp", border: "#d9a452" },
    { name: "唐格拉尔", meta: "随船会计", src: "./assets/ch01/danglars_neutral.webp", border: "#6b9e8d" }
  ],
  nextChapterId: "ch06",
  nextChapterPreview: "第六章：代理国王检察官（莫雷尔径赴马赛司法宫，爱德蒙的初审落入代理国王检察官维尔福之手）",
  endingTitle: "订婚宴 · 骤雨倾盆",
  endingQuote: "“我已是法老号代理船长——他如今落入司法女神掌心，司法自会料理妥当。”",
  deduceSummary: "看穿唐格拉尔趁乱篡位链：海关烟雾、旧朝示好、巧夺代理船长",
  endingPlate: "cg_feast_arrest",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第五章《订婚宴》全部 22 处原著关键情节：从拉雷泽尔沃二楼的金字名城花窗、1796年绅士盛装的老唐泰斯与阿尔勒腊肠海之果，到“幸福如恶龙古堡”的预感与两点半市政厅急婚，再到三声叩门、佩绶带警务专员持令拘捕、圣尼古拉堡拐角的阳台诀别、颤手倒水的费尔南与海关烟雾弹，直至“波拿巴党密探”惊雷劈落、卡德鲁斯懦弱退场，以及唐格拉尔借莫雷尔叔叔旧朝嫌疑顺势夺得法老号代理船长并跃舟登船。",
  endingHighlights: [
    { label: "已收录关键线索", value: "王室拘捕令 · 颤手清水与孤帽 · 波拿巴党密探惊雷 · 代理船长篡位" },
    { label: "核心演出与互动", value: "王室拘捕令亲检 · 阳台残席勘查 · 潜台词透视 · 跨章伏笔回收" }
  ],
  defaultUnlockedChars: ["edmond", "mercedes", "father", "morrel", "danglars", "fernand", "caderousse"],
  defaultUnlockedNotes: ["note_la_reserve_feast"],
  defaultUnlockedRels: ["rel_feast_joy"],
  characterOrder: ["edmond", "mercedes", "father", "morrel", "commissary", "danglars", "fernand", "caderousse", "villefort", "policar_morrel"],
  emotionSets: {
    edmond:     [["neutral","朗朗"],["grief","悲怆"],["serious","镇定"],["tears","含泪"]],
    mercedes:   [["neutral","沉静"],["tender","柔情"],["firm","刚毅"],["joy","明媚"]],
    father:     [["neutral","慈祥"],["joy","喜悦"],["weak","哀恸"]],
    morrel:     [["neutral","厚重"],["joy","欣慰"],["anxious","忧急"],["suspicious","凝重"]],
    commissary: [["neutral","肃穆"],["stern","严峻"],["gentle","仁厚"]],
    danglars:   [["neutral","冷眼"],["fawn","谄媚"],["venom","阴鸷"],["blush","失色"]],
    fernand:    [["neutral","阴郁"],["pleading","煎熬"],["jealous","抽搐"],["dark","惨白"]],
    caderousse: [["neutral","微醺"],["greedy","贪杯"],["sneer","懊恼"],["angry","愤激"]]
  },

  ASSETS: {
    bg_feast_hall:      "./assets/ch05/bg_feast_hall.webp",
    cg_feast_arrest:    "./assets/ch05/cg_feast_arrest.webp",
    bg_balcony_grief:   "./assets/ch05/bg_balcony_grief.webp",
    bg_port_bargain:    "./assets/ch05/bg_port_bargain.webp",
    edmond_neutral:     "./assets/ch01/edmond_neutral.webp",
    edmond_grief:       "./assets/ch01/edmond_grief.webp",
    edmond_serious:     "./assets/ch01/edmond_serious.webp",
    edmond_tears:       "./assets/ch01/edmond_tears.webp",
    morrel_neutral:     "./assets/ch01/morrel_neutral.webp",
    morrel_anxious:     "./assets/ch01/morrel_anxious.webp",
    morrel_joy:         "./assets/ch01/morrel_joy.webp",
    morrel_suspicious:  "./assets/ch01/morrel_suspicious.webp",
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
    caderousse_angry:   "./assets/ch02/caderousse_angry.webp",
    mercedes_neutral:   "./assets/ch03/mercedes_neutral.webp",
    mercedes_tender:    "./assets/ch03/mercedes_tender.webp",
    mercedes_firm:      "./assets/ch03/mercedes_firm.webp",
    mercedes_joy:       "./assets/ch03/mercedes_joy.webp",
    fernand_neutral:    "./assets/ch03/fernand_neutral.webp",
    fernand_pleading:   "./assets/ch03/fernand_pleading.webp",
    fernand_jealous:    "./assets/ch03/fernand_jealous.webp",
    fernand_dark:       "./assets/ch03/fernand_dark.webp",
    commissary_neutral: "./assets/ch05/commissary_neutral.webp",
    commissary_stern:   "./assets/ch05/commissary_stern.webp",
    commissary_gentle:  "./assets/ch05/commissary_gentle.webp"
  },

  FACT_MANIFEST: [
    { id: "F05_01", act: 1, mode: "主线", label: "红宝石晨浪、名城金字窗与莫雷尔莅临", detail: "朝阳将浪花染成红宝石光网；拉雷泽尔沃二楼宴厅窗楣金字题写法国名城、木质长阳台提前一小时站满法老号船员与亲友；船东莫雷尔亲临引爆欢呼，遣唐格拉尔与卡德鲁斯迎新郎。" },
    { id: "F05_02", act: 1, mode: "主线+热点", label: "1796老派绅士喜装与新人风采", detail: "老唐泰斯穿波纹绸礼服、抛光钢扣、英制绣花袜、蓝白飘带三角帽拄雕花手杖，宛如1796年卢森堡与杜伊勒里花园绅士；爱德蒙着商船礼服，梅塞苔丝如塞浦路斯或希俄斯少女般不遮面纱；卡德鲁斯宿醉存梦影；费尔南殿后惨白频望马赛。" },
    { id: "F05_03", act: 1, mode: "主线", label: "尊贵座次与阿尔勒腊肠“海之果”", detail: "莫雷尔重申由爱德蒙接替勒克莱尔船长，挽梅塞苔丝登吱呀作响的木梯；梅塞苔丝请老父坐右、称费尔南如兄长请其坐左，对面爱德蒙右莫雷尔、左唐格拉尔；席间奉上阿尔勒辣肠、赤甲龙虾、大明虾、海胆与鲜蛤（“海之果”）。" },
    { id: "F05_04", act: 2, mode: "主线", label: "黄玉色美酒与“恶龙古堡”寓言", detail: "老唐泰斯端黄玉色美酒打趣席间过静；爱德蒙坦言太幸福反沉重如悲，更心怀畏惧——幸福如童年魔幻宫殿，入口盘踞喷火恶龙与怪兽，自叹何德何能配娶梅塞苔丝。" },
    { id: "F05_05", act: 2, mode: "主线", label: "掏表急婚：下午两点半市政厅完婚", detail: "卡德鲁斯打趣她尚未过门；爱德蒙掏怀表宣布一点一刻已过，承莫雷尔周旋买通免公示等待期，两点半马赛市长将在市政厅证婚；老父露白牙大笑，唐格拉尔发白追问，费尔南死攥餐刀柄发出一声沉重呻吟。" },
    { id: "F05_06", act: 2, mode: "主线", label: "无产婚约趣谈与三月二日大婚宴", detail: "老父赞水手办事迅捷“昨晨抵港今午三点成婚”；唐格拉尔探问婚约财产契据，爱德蒙朗笑两人都无家产故又快又省，并宣告明晨赴巴黎四去四返加一日办差，三月一日返马赛、三月二日摆真正大婚宴。" },
    { id: "F05_07", act: 2, mode: "主线", label: "厅角试探与两点整银铃催行", detail: "费尔南煎熬难忍离席踱至厅角；卡德鲁斯酒酣称赞爱德蒙、庆幸昨夜恶作剧未行；唐格拉尔假意称赞费尔南克己当傧相，又暗戳“未来船长真幸运”；梅塞苔丝清脆报时两点整，一刻钟后即刻赴约，全席欢呼起身。" },
    { id: "F05_08", act: 3, mode: "主线+证物", label: "军靴三叩门与佩绶带警务专员闯入", detail: "费尔南痉挛跌坐窗边椅上，楼梯骤响军靴声与刀剑铿锵，三声叩门后佩官方绶带的警务专员率一名班长与四名持枪士兵“以法律名义”踏入宴厅；莫雷尔出面猜系误会。" },
    { id: "F05_09", act: 3, mode: "主线+证物", label: "王室拘捕令与秘不宣示的案由", detail: "警务专员亮出拘捕令点名爱德蒙·唐泰斯；爱德蒙镇定迈步应承，专员以法律名义宣布逮捕，并答案由无可奉告，须俟初审讯问时由官府告知。" },
    { id: "F05_10", act: 3, mode: "选择+主线", label: "冷若大理石像与老父哀求动容", detail: "莫雷尔深知向佩绶带官员求情犹如哀求冰冷大理石像；老唐泰斯扑上前涕泪哀求却打动专员，专员温言宽慰多半是船货登记、船员健康或货值申报疏漏，说明即可获释。" },
    { id: "F05_11", act: 3, mode: "主线", label: "卡德鲁斯骤醒当面拆穿“没撕信”", detail: "卡德鲁斯见费尔南失踪，昨夜记忆骤然清晰，嘶哑斥责昨夜阴谋活该遭双倍报应；唐格拉尔撒谎已将信撕碎，被卡德鲁斯当面揭穿“你只扔在了角落”，唐格拉尔反骂他昨晚醉透。" },
    { id: "F05_12", act: 3, mode: "主线", label: "爱德蒙镇定握手与唐格拉尔假意附和", detail: "爱德蒙神情坦然与亲友逐一握手道别，安慰众人不过小误会、未必进牢房就能澄清；唐格拉尔凑上前满口附和“定是场误会”。" },
    { id: "F05_13", act: 4, mode: "主线+热点", label: "阳台泣别、圣尼古拉堡拐角与莫雷尔追询", detail: "爱德蒙随专员与两名士兵登门外马车驶向马赛；梅塞苔丝冲上阳台伸臂哭喊“别了，最亲爱的爱德蒙！”，爱德蒙探身呼应“很快重逢”，马车消失于圣尼古拉堡拐角；莫雷尔急雇车赶赴马赛打探。" },
    { id: "F05_14", act: 4, mode: "主线+热点", label: "老父新娘相拥与费尔南颤手倒水移椅", detail: "大厅死寂良久，老父与梅塞苔丝猛然相拥痛哭；费尔南现身颤手倒水一饮而尽，落座空椅恰在半晕厥的梅塞苔丝身旁，竟本能地把椅子向后抽开。" },
    { id: "F05_15", act: 4, mode: "主线", label: "“空中射箭”诡辩与“箭尖朝下”反击", detail: "卡德鲁斯咬定祸根就是费尔南；唐格拉尔装傻贬低费尔南太蠢，卡德鲁斯冷讽不提帮凶；唐格拉尔狡辩向空中随手射箭岂能担责，卡德鲁斯反击“箭尖朝下扎到人头就得担责”。" },
    { id: "F05_16", act: 4, mode: "主线", label: "海关私货烟雾弹与咖啡烟草误会", detail: "唐格拉尔向宾客抛出海关查出小宗违禁品烟雾弹，称身为管账员只知亚历山大港帕斯特雷栈房与士麦那帕斯卡尔栈房的棉货；老唐泰斯想起儿子捎了一小箱咖啡和一小箱烟草，梅塞苔丝却完全不信崩溃痛哭，费尔南喃喃“希望”面容抽搐。" },
    { id: "F05_17", act: 5, mode: "主线", label: "莫雷尔惨白归来：波拿巴党派密探", detail: "阳台望风者呼喊莫雷尔归来，船东却面色惨白地宣布事态远比想象严重——爱德蒙被控为“波拿巴党派密探”；梅塞苔丝绝望悲鸣，老唐泰斯瘫跌椅中。" },
    { id: "F05_18", act: 5, mode: "选择+主线", label: "卡德鲁斯欲吐真相与厄尔巴岛共犯威吓", detail: "卡德鲁斯不忍老幼悲痛欲死决意和盘托出，唐格拉尔攥臂严厉威吓：法老号确实在厄尔巴岛靠岸、爱德蒙登岛一整日，一旦搜出密信，替他鸣冤者一律视同共犯！" },
    { id: "F05_19", act: 5, mode: "主线", label: "自私压倒良知、二人抽身与护送回家", detail: "自私本能顷刻压倒良心，卡德鲁斯退缩提议“暂且观望”，随唐格拉尔抽身离开；费尔南随即重披保护者外衣送梅塞苔丝回家，亲友扶着几乎气息奄奄的老唐泰斯回梅扬林荫道。" },
    { id: "F05_20", act: 6, mode: "主线", label: "旧港巧遇、波利卡尔叔叔旧朝示好与“伪君子”", detail: "逮捕风声传遍马赛，莫雷尔赴代理国王检察官维尔福处探信途中追上二人；唐格拉尔借莫雷尔叔叔波利卡尔曾仕前朝、恐连累船东为由表忠守口；莫雷尔感动转述爱德蒙曾宽厚承诺留用船东信任之人，唐格拉尔暗骂“伪君子”。" },
    { id: "F05_21", act: 6, mode: "主线", label: "暂代法老号船长与赴司法宫评维尔福", detail: "法老号三个月内不出港却群龙无首，唐格拉尔顺势请缨暂管以便日后物归原主；莫雷尔当场正式授权其暂代船长兼理卸货，动身往司法宫求见维尔福（称其狂热保王但人不坏），唐格拉尔补刀“听说他颇具野心”。" },
    { id: "F05_22", act: 6, mode: "主线+推理", label: "彻底嫁祸费尔南、阿门独行与跃舟登船", detail: "唐格拉尔将投信之责尽推费尔南，庆幸笔迹已伪装且诡称误打误撞猜中真相，叮嘱死守沉默；卡德鲁斯念声“阿门”心事重重走向梅扬林荫道；唐格拉尔暗喜代理船长到手、“落入司法女神掌心自会料理”，含笑跃入小舟划向法老号。" }
  ],

  ENTITIES: {
    edmond: {
      kind: "char", name: "爱德蒙·唐泰斯", en: "Edmond Dantès",
      tier: "核心主角 · 订婚新郎", meta: "男 · 19岁 · 法老号大副",
      portrait: "edmond_neutral", aliases: ["爱德蒙·唐泰斯", "爱德蒙", "唐泰斯", "新郎"],
      bioByAct: [
        { minAct: 1, bio: "十九岁的法老号大副，身穿合体商船礼服，满面幸福光彩地率迎亲行列登上拉雷泽尔沃二楼宴厅，深受全船水手爱戴。", rel: "盛筵之上意气风发的年轻新郎" },
        { minAct: 2, bio: "承莫雷尔周旋买通免公示等待期，掏怀表宣告下午两点半将在马赛市政厅完婚、明早赴巴黎办差；面对极致幸福却联想到恶龙守卫的魔幻宫殿。", rel: "站在幸福巅峰却隐隐心悸的年轻新郎" },
        { minAct: 3, bio: "就在起身奔赴市政厅的刹那，马赛警务专员持王室拘捕令以法律名义将他逮捕；他仍神态镇定、与亲友逐一握手道别，以为仅是小误会。", rel: "骤然身陷囹圄却仍坦荡赤诚的新郎" },
        { minAct: 4, bio: "乘黑篷马车被士兵押解离去，探身窗口朝阳台上的梅塞苔丝高喊“咱们很快就会重逢”，随囚车消失在圣尼古拉堡拐角。", rel: "逆风呼喊“很快重逢”的囚车青年" },
        { minAct: 5, bio: "莫雷尔进城打探后带回骇人噩耗——他并非涉税关疏漏，而是被控为“波拿巴党派的密探”。", rel: "突遭政治重罪指控的青年水手" }
      ]
    },
    mercedes: {
      kind: "char", name: "梅塞苔丝", en: "Mercédès",
      tier: "主要女主 · 订婚新娘", meta: "女 · 17岁 · 加泰罗尼亚孤女",
      portrait: "mercedes_neutral", aliases: ["梅塞苔丝小姐", "唐泰斯夫人", "梅塞苔丝", "新娘"],
      bioByAct: [
        { minAct: 1, bio: "十七岁的加泰罗尼亚少女，明眸皓齿如塞浦路斯与希俄斯希腊美人。她坦然微笑、不垂面纱，将老唐泰斯请至右首、视表哥费尔南如兄长请至左首。", rel: "坦然绽放幸福光华的新娘" },
        { minAct: 2, bio: "沉浸于即将成为唐泰斯夫人的喜悦中，两点整清脆如银铃地提醒大家即刻动身赴马赛市政厅证婚。", rel: "满心期盼奔赴市政厅的新娘" },
        { minAct: 4, bio: "目睹爱人被武装士兵押上囚车，冲上木质阳台张开双臂泣喊“别了，最亲爱的爱德蒙！”对唐格拉尔编造的海关违禁品借口充耳不闻，崩溃痛哭。", rel: "在盛筵巅峰骤遭生离的悲恸新娘" },
        { minAct: 5, bio: "听闻莫雷尔带回“波拿巴党派密探”的政治噩耗，惨白唇间迸出绝望悲鸣，随后由重披保护者外衣的费尔南护送归家。", rel: "闻听政治重罪惊雷而绝望的新娘" }
      ]
    },
    father: {
      kind: "char", name: "路易·唐泰斯", en: "Louis Dantès",
      tier: "关键人物 · 新郎之父", meta: "男 · 64岁 · 梅扬林荫道清贫老者",
      portrait: "father_neutral", aliases: ["路易·唐泰斯", "老唐泰斯", "老父亲", "老人家", "老父"],
      bioByAct: [
        { minAct: 1, bio: "爱德蒙六十四岁的老父。为儿子的订婚宴特穿波纹绸礼服、抛光钢扣、英制绣花袜与蓝白飘带三角帽，拄雕花手杖风度翩翩，宛如1796年漫步卢森堡与杜伊勒里花园的老派绅士。", rel: "盛装出席爱子喜宴的慈祥老父" },
        { minAct: 3, bio: "见官兵抓走独子，猛扑上前涕泪哀求，慈父之情竟打动铁面警务专员，令其温言以“船货申报手续疏漏”宽慰老人。", rel: "涕泪哀求打动执法官的慈父" },
        { minAct: 4, bio: "与梅塞苔丝在残席间相拥痛哭，又因想起儿子昨言捎来一小箱咖啡和一小箱烟草，一度轻信唐格拉尔编造的海关缉私借口，轻声哄劝“还有希望”。", rel: "死死抓住一丝“希望”的悲恸老父" },
        { minAct: 5, bio: "听闻“波拿巴党派密探”的晴天霹雳后一屁股瘫倒椅中，终被爱德蒙几位挚友扶着几乎气息奄奄地送回梅扬林荫道。", rel: "遭政治惊雷击垮的孤苦老父" }
      ]
    },
    morrel: {
      kind: "char", name: "皮埃尔·莫雷尔", en: "Pierre Morrel",
      tier: "关键人物 · 法老号船东", meta: "男 · 48岁 · 莫雷尔商行船东",
      portrait: "morrel_neutral", aliases: ["莫雷尔先生", "皮埃尔·莫雷尔", "莫雷尔", "船东"],
      bioByAct: [
        { minAct: 1, bio: "马赛莫雷尔商行船东，屈尊亲临拉雷泽尔沃喜宴，当众重申由爱德蒙接替亡故的勒克莱尔船长，赢得全船水手雷鸣欢呼。", rel: "爱才护短、亲临贺喜的忠厚船东" },
        { minAct: 2, bio: "不仅亲临喜宴贺喜，更动用人脉为爱德蒙买通免除常规公示等待期的特许，让一对新人得以在下午两点半即刻于市政厅完婚。", rel: "倾力成全爱德蒙婚事的恩主" },
        { minAct: 3, bio: "见警务专员佩带官方绶带闯入，第一时间出面交涉猜系误会，但深知向佩绶带官员求情犹如哀求冰冷大理石像，只得强压焦灼隐忍退让。", rel: "审时度势、强忍焦灼的忠厚船东" },
        { minAct: 4, bio: "囚车刚消失在圣尼古拉堡拐角，便高呼众人原地等候，立雇第一辆快车疾驰马赛城打探爱德蒙消息。", rel: "疾驰进城打探消息的恩主" },
        { minAct: 5, bio: "惨白着脸赶回拉雷泽尔沃，沉痛宣布事态远比想象严重——爱德蒙竟被控为“波拿巴党派的密探”。", rel: "惊闻政治重罪、沉痛报讯的船东" },
        { minAct: 6, bio: "忧虑法老号三个月内不出港却群龙无首，被唐格拉尔贴耳表忠打动后正式授权其暂代船长兼理卸货，随即孤身赴马赛司法宫求见代理国王检察官维尔福替爱德蒙说情。", rel: "兼顾商行与情义、孤身赴司法宫求情的船东" }
      ]
    },
    commissary: {
      kind: "char", name: "马赛警务专员", en: "Commissary of Police / Magistrate",
      tier: "关键执法官 · 依法拘捕", meta: "男 · 42岁 · 佩官方绶带的马赛警务官",
      portrait: "commissary_neutral", aliases: ["马赛警务专员", "警务专员", "警务官员", "司法官", "执法官"],
      bioByAct: [
        { minAct: 3, bio: "佩带波旁复辟王朝官方绶带的马赛警务专员，率一名班长与四名持枪士兵手持王室拘捕令闯入拉雷泽尔沃宴厅，以法律名义依法逮捕爱德蒙。铁面无私却存仁厚，被老父涕泪打动后温言以“船货申报疏漏”宽慰。", rel: "冷面奉命执法却对老父心存恻隐的马赛官吏" }
      ]
    },
    danglars: {
      kind: "char", name: "唐格拉尔", en: "Danglars",
      tier: "主要反派 · 幕后主谋", meta: "男 · 26岁 · 法老号随船会计",
      portrait: "danglars_neutral", aliases: ["唐格拉尔", "随船会计", "管账员"],
      bioByAct: [
        { minAct: 1, bio: "法老号随船会计，先替莫雷尔证实莅临喜讯，入席后端坐爱德蒙左手边满面贺喜，暗中却朝尾随队尾的费尔南递去深意目光。", rel: "笑脸赴宴、暗观风向的冷血会计" },
        { minAct: 2, bio: "听闻下午两点半即刻于市政厅完婚，脸色骤然发白；离席后在厅角明赞费尔南克己当傧相，暗中步步刺探脸色惨白的情敌。", rel: "唯恐毒信来迟、暗中刺探情敌的会计" },
        { minAct: 3, bio: "拘捕突发时佯装大吃一惊，对卡德鲁斯的当面揭穿矢口否认、反咬其昨夜醉透，转头又凑近爱德蒙满口附和“定是场误会”。", rel: "装傻撇清、当面演戏的幕后主谋" },
        { minAct: 4, bio: "先以“向半空随手射箭”替自己诡辩，随即借亚历山大港与士麦那棉货清单抛出“海关缉私查出违禁品”烟雾弹，稳住一众宾客。", rel: "抛撒海关烟雾弹、混淆视听的阴谋家" },
        { minAct: 5, bio: "见卡德鲁斯闻听政治罪名良心剧痛欲和盘托出，一把攥紧其臂，拿厄尔巴岛登岛一整日的共犯株连彻底封死裁缝嘴唇，顺势抽身离场。", rel: "借政治株连扼住同伙咽喉的冷酷主谋" },
        { minAct: 6, bio: "在旧港巧遇莫雷尔，先借波利卡尔叔叔旧朝嫌疑卖好表忠，顺理成章拿下法老号代理船长之位；再把投信罪责尽推费尔南，含笑跃入小舟划向商船。", rel: "双手干净、趁乱篡夺代理船长之位的赢家" }
      ]
    },
    fernand: {
      kind: "char", name: "费尔南·蒙代戈", en: "Fernand Mondego",
      tier: "主要人物 · 投信情敌", meta: "男 · 21岁 · 加泰罗尼亚渔夫",
      portrait: "fernand_neutral", aliases: ["费尔南·蒙代戈", "费尔南"],
      bioByAct: [
        { minAct: 1, bio: "二十一岁的加泰罗尼亚渔夫，脸色惨白、五官时而抽搐地尾随迎亲行列，频频躁动回望马赛城方向；梅塞苔丝一句“如亲兄长”请其坐左首，刺得他血色尽褪。", rel: "满怀煎熬、频望城关的阴郁表哥" },
        { minAct: 2, bio: "闻听下午两点半即刻完婚，痉挛死攥餐刀柄并压抑出一声被欢呼淹没的沉重呻吟；如受地狱酷刑般率先离席，独自在厅角沉默踱步。", rel: "坐立难安、静候恶果降临的投信人" },
        { minAct: 3, bio: "楼梯刚响军靴声便痉挛跌坐窗边椅上，趁着官兵拿人的混乱悄然避席消失不见。", rel: "心虚战栗、趁乱避席的投信人" },
        { minAct: 4, bio: "囚车远去后再度现身，颤抖双手倒了满杯清水急饮压惊，落座空椅恰在半晕厥的梅塞苔丝身旁，竟本能将椅子往后一挪；口中吐出“希望”二字时面容抽搐。", rel: "颤手饮水、亏心移椅的执念者" },
        { minAct: 5, bio: "待唐格拉尔与卡德鲁斯抽身离场后，重新披上好友兼保护者的外衣，扶着绝望的梅塞苔丝护送回家。", rel: "趁虚重新回到梅塞苔丝身边的执念者" }
      ]
    },
    caderousse: {
      kind: "char", name: "加斯帕尔·卡德鲁斯", en: "Gaspard Caderousse",
      tier: "主要人物 · 懦弱见证者", meta: "男 · 26岁 · 马赛裁缝邻居",
      portrait: "caderousse_neutral", aliases: ["加斯帕尔·卡德鲁斯", "卡德鲁斯", "裁缝"],
      bioByAct: [
        { minAct: 1, bio: "梅扬林荫道楼下的裁缝邻居，贪图婚宴佳肴美酒与父子和好，脑中只存昨夜花棚朦胧模糊的梦影。", rel: "宿醉未清、贪赴喜宴的邻居" },
        { minAct: 2, bio: "席间先打趣梅塞苔丝尚非其妻，几杯佳酿下肚后嫉意全消，在厅角衷心称赞爱德蒙是好小伙、暗幸昨夜恶作剧没做成。", rel: "酒酣耳热、尚存一丝善念的邻居" },
        { minAct: 3, bio: "亲眼目睹官兵抓走新郎、四下不见费尔南，宿醉之雾顷刻撕碎！他嘶哑斥责这手棋缺德，更当场揭穿唐格拉尔“没撕信、只是顺手扔进了角落”。", rel: "骤然酒醒、当场揭穿谎言的见证者" },
        { minAct: 4, bio: "死死盯住颤手倒水的费尔南，一口咬定祸根就是他，更以“箭尖朝下扎到人头就得担责”冷冷刺穿唐格拉尔的诡辩。", rel: "怒指真凶、针锋相对的见证者" },
        { minAct: 5, bio: "听闻“波拿巴党派密探”惊雷一度决意和盘托出救人，却被唐格拉尔一句“厄尔巴岛共犯株连”吓得自私压倒良知，退缩提议“先等等看”并抽身离场。", rel: "被共犯威吓击溃良知的懦弱旁观者" },
        { minAct: 6, bio: "虽在旧港叹赞爱德蒙高尚、忧惧晦气临头，终究接受了严守沉默的封口令，念着“阿门”频频摇头、喃喃自语独行回梅扬林荫道。", rel: "明哲保身、在愧疚中沉默退场的旁观者" }
      ]
    },
    villefort: {
      kind: "char", name: "维尔福先生", en: "M. de Villefort",
      tier: "初现名讳 · 代理国王检察官", meta: "马赛王室法院代理国王检察官",
      portrait: null, badge: "⚖", aliases: ["维尔福先生", "维尔福", "代理国王检察官"],
      bioByAct: [
        { minAct: 6, bio: "任职于马赛司法宫的代理国王检察官（assistant procureur）。莫雷尔赶去向他替爱德蒙说情，评价他“虽是狂热保王党人但心肠不算坏”；唐格拉尔却意味深长地补了一句“听说他颇具野心，这点可不大妙”。", rel: "眼下掌握爱德蒙命运初审的马赛王室检察官" }
      ]
    },
    policar_morrel: {
      kind: "char", name: "波利卡尔·莫雷尔", en: "M. Policar Morrel",
      tier: "关键背景 · 船东之叔", meta: "曾仕前朝政府的莫雷尔家族长辈",
      portrait: null, badge: "🎖", aliases: ["波利卡尔·莫雷尔先生", "波利卡尔·莫雷尔", "波利卡尔"],
      bioByAct: [
        { minAct: 6, bio: "船东皮埃尔·莫雷尔的叔叔，曾在拿破仑执政的前朝政府任职，且平日不大掩饰对旧朝的立场。正因这层家族背景，城中颇疑莫雷尔惋惜拿破仑退位——精明的唐格拉尔在旧港恰好拿这一点向船东卖好表忠。", rel: "令莫雷尔在复辟年代投鼠忌器的家族隐忧" }
      ]
    },
    leclere: {
      kind: "char", name: "勒克莱尔船长", en: "Captain Leclère",
      tier: "已故前任 · 法老号船长", meta: "男 · 已故 · 病逝于奇维塔韦基亚外海（海葬吉廖岛）",
      portrait: null, badge: "⚓", aliases: ["勒克莱尔船长", "勒克莱尔"],
      bioByAct: [
        { minAct: 1, bio: "“法老号”已故老船长，返航途中突患脑热病逝，临终将船务托付大副爱德蒙。莫雷尔亲临订婚宴，当众向水手重申由爱德蒙正式接替其船长之位。", rel: "原法老号船长，爱德蒙拟接替的前任" }
      ]
    },
    reserve_feast: {
      kind: "lore", name: "拉雷泽尔沃二楼宴厅", en: "La Réserve Banquet Hall",
      tier: "马赛实景舞台", meta: "窗楣题写法国名城的临海喜宴厅",
      portrait: null, badge: "🏛", aliases: ["拉雷泽尔沃", "二楼宴厅", "木质长阳台"],
      bioByAct: [
        { minAct: 1, bio: "坐落于马赛老港南岸峭壁旁的著名临海酒馆二楼。宽敞大厅四壁窗楣以金字题写法国各大名城，窗外贯通木质长阳台，正是爱德蒙与梅塞苔丝举办订婚盛筵之地。", rel: "俯瞰地中海浪花的盛筵喜厅" },
        { minAct: 3, bio: "昨日楼下花棚诞生的匿名毒信，今日竟在这座欢歌未歇的二楼宴厅骤然兑现，化作三声叩门与武装拘捕的冰冷现场。", rel: "从盛筵欢歌直坠生离的悲剧舞台" }
      ]
    },
    fort_st_nicolas: {
      kind: "lore", name: "圣尼古拉堡", en: "Fort Saint-Nicolas",
      tier: "马赛要塞地标", meta: "马赛老港南岸星形石砌要塞",
      portrait: null, badge: "🏰", aliases: ["圣尼古拉堡"],
      bioByAct: [
        { minAct: 1, bio: "耸立于马赛老港南口峭壁的星形石砌要塞，紧邻拉雷泽尔沃通往马赛市区的海滨道路。昨日爱德蒙与梅塞苔丝正是携手转过它的石墙拐角进城筹备婚事。", rel: "俯瞰马赛老港南口的冷峻石堡" },
        { minAct: 4, bio: "昨日恋人携手转过的同一道石墙拐角，今日却成了载着爱德蒙的黑篷囚车消失在梅塞苔丝泪眼中的生离界碑。", rel: "见证恋人从携手到生离的冷峻石堡" }
      ]
    },
    pharaon: {
      kind: "lore", name: "法老号", en: "Le Pharaon",
      tier: "核心筹码 · 三桅商船", meta: "莫雷尔商行主力三桅远洋商船",
      portrait: null, badge: "⛵", aliases: ["法老号"],
      bioByAct: [
        { minAct: 1, bio: "莫雷尔商行主力三桅远洋商船，原定由深受全船爱戴的爱德蒙正式接替亡故的勒克莱尔船长。", rel: "水手衷心拥戴爱德蒙执掌的远洋商船" },
        { minAct: 6, bio: "爱德蒙被捕后船只三个月内留在马赛港卸货不出海，唐格拉尔借“暂代船长、日后物归原主”之名如愿登上船长之位。", rel: "唐格拉尔处心积虑终究攥进掌心的帅印" }
      ]
    },
    fruits_of_sea: {
      kind: "lore", name: "阿尔勒腊肠与“海之果”", en: "Arlesian Sausages & Fruits of the Sea",
      tier: "普罗旺斯饮食风物", meta: "马赛渔民与南法婚宴珍馐",
      portrait: null, badge: "🦞", aliases: ["海之果", "阿尔勒腊肠", "阿尔勒辣肠"],
      bioByAct: [
        { minAct: 1, bio: "19世纪普罗旺斯盛筵代表珍馐：色泽深暗辛香扑鼻的阿尔勒腊肠，加上赤甲龙虾、大明虾、刺壳海胆以及被南法老饕赞胜过北方生蚝的鲜蛤（clovis），渔民感恩统称为“海之果（fruits of the sea）”。", rel: "大仲马笔下鲜活醇厚的马赛海港烟火气" }
      ]
    },
    levant_houses: {
      kind: "lore", name: "帕斯特雷与帕斯卡尔栈房", en: "Pastret (Alexandria) & Pascal (Smyrna)",
      tier: "黎凡特棉货商行", meta: "法老号东地中海货源栈房",
      portrait: null, badge: "📦", aliases: ["亚历山大港帕斯特雷栈房", "士麦那帕斯卡尔栈房", "帕斯特雷栈房", "帕斯卡尔栈房"],
      bioByAct: [
        { minAct: 4, bio: "法老号本趟东地中海航线在亚历山大港与士麦那提取棉货的两家商行栈房。唐格拉尔当众报出这两笔正经货单，意在撇清管账失察，顺势把拘捕原因往“小宗海关私货”上引。", rel: "唐格拉尔用来抛撒海关烟雾弹的真实商行账目" }
      ]
    },
    elba: {
      kind: "lore", name: "厄尔巴岛", en: "Island of Elba",
      tier: "1815年政治敏感地标", meta: "意大利外海 · 流放拿破仑的孤岛",
      portrait: null, badge: "🏝", aliases: ["厄尔巴岛"],
      bioByAct: [
        { minAct: 5, bio: "意大利外海流放拿破仑的孤岛。第一章中爱德蒙遵亡故船长遗命在此停靠登岛，如今却成了唐格拉尔威吓卡德鲁斯“若搜出密信、替他鸣冤都算共犯”的致命政治筹码。", rel: "击溃卡德鲁斯良知、牵动全案生死的敏感孤岛" }
      ]
    },
    bonapartist_charge: {
      kind: "lore", name: "波拿巴党派密探", en: "Agent of the Bonapartist Faction",
      tier: "1815年政治死罪", meta: "复辟王朝最严酷的谋逆指控",
      portrait: null, badge: "⚠", aliases: ["波拿巴党派的密探", "波拿巴党派密探", "波拿巴党密探", "波拿巴党派", "波拿巴党"],
      bioByAct: [
        { minAct: 5, bio: "1815年2月底波旁王朝草木皆兵之际，流放厄尔巴岛的拿破仑随时可能卷土重来。一旦背上“波拿巴党派密探”之罪，不仅本人难逃严惩，连出面求情辩护的亲友都可能被牵连为谋逆共犯。", rel: "震碎全席希望、彻底封死卡德鲁斯嘴唇的政治惊雷" }
      ]
    },
    palais_justice: {
      kind: "lore", name: "马赛司法宫", en: "Palais de Justice",
      tier: "马赛司法中枢", meta: "地方法院与国王检察署所在",
      portrait: null, badge: "🏛", aliases: ["司法宫", "马赛司法宫"],
      bioByAct: [
        { minAct: 6, bio: "马赛王室地方法院与检察署所在地。旧港街头将法老号暂托给唐格拉尔后，焦急的莫雷尔径直奔赴司法宫求见代理国王检察官维尔福。", rel: "爱德蒙命运走向下一重审判的权力殿堂" }
      ]
    },
    allees_meilhan: {
      kind: "lore", name: "梅扬林荫道", en: "Allées de Meilhan",
      tier: "马赛街区地标", meta: "老唐泰斯与卡德鲁斯所居旧街",
      portrait: null, badge: "🌳", aliases: ["梅扬林荫道"],
      bioByAct: [
        { minAct: 5, bio: "老唐泰斯租居的清贫老街，楼下便是卡德鲁斯的裁缝铺。政治噩耗传来后，爱德蒙的几位挚友一路扶着几乎气息奄奄的老父亲返回此处。", rel: "笼罩在剧变阴影下的病父归途" },
        { minAct: 6, bio: "既是悲痛病倒的老父亲归处，也是旧港分手后惶惶不安的卡德鲁斯念着“阿门”、一路摇头喃喃自语独自迈回的旧街。", rel: "老父与愧疚邻居各自归返的阴影旧街" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral: "常态", grief: "悲怆", serious: "镇定", tears: "含泪",
    tender: "柔情", firm: "刚毅", joy: "喜悦", weak: "哀恸",
    anxious: "忧急", suspicious: "凝重", stern: "严峻", gentle: "仁厚",
    fawn: "谄媚", venom: "阴鸷", blush: "失色",
    pleading: "煎熬", jealous: "抽搐", dark: "惨白",
    greedy: "贪杯", sneer: "懊恼", angry: "愤激"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "独立叙事声优 · 1815年马赛", tier: "独立旁白",
      gender: "male", age: "沉稳中低音", ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，从红宝石海面盛筵急转至三声叩门与旧港暗算"
    },
    edmond: {
      name: "爱德蒙·唐泰斯", role: "19岁 · 订婚新郎 / 法老号大副", tier: "专属声优",
      gender: "male", age: "清亮坦荡青年男声", ring: "ring-edmond", ringColor: "#d95b5b", entityId: "edmond",
      defaultPitch: 1.12, defaultRate: 1.06,
      voiceNote: "沿用前作专属声线，喜宴时爽朗热切，遇捕时沉静磊落"
    },
    mercedes: {
      name: "梅塞苔丝", role: "17岁 · 加泰罗尼亚新娘", tier: "专属声优",
      gender: "female", age: "清澈刚柔少女女声", ring: "ring-mercedes", ringColor: "#3ba89c", entityId: "mercedes",
      defaultPitch: 1.14, defaultRate: 0.98,
      voiceNote: "沿用第三章专属声线，报时如银铃清脆，阳台诀别撕心裂肺"
    },
    father: {
      name: "路易·唐泰斯", role: "64岁 · 爱德蒙之父", tier: "专属声优",
      gender: "male", age: "温厚苍老长者男声", ring: "ring-morrel", ringColor: "#c7b292", entityId: "father",
      defaultPitch: 0.80, defaultRate: 0.86,
      voiceNote: "沿用第二章专属声线，盛装赴宴时欣喜朗笑，爱子被捕时悲切哀求"
    },
    morrel: {
      name: "皮埃尔·莫雷尔", role: "48岁 · 莫雷尔商行船东", tier: "专属声优",
      gender: "male", age: "宽厚沉稳中年男声", ring: "ring-morrel", ringColor: "#d9a452", entityId: "morrel",
      defaultPitch: 0.84, defaultRate: 0.95,
      voiceNote: "沿用第一章专属声线，由喜宴贺喜转为忧急奔走、沉痛报丧"
    },
    commissary: {
      name: "马赛警务专员", role: "42岁 · 佩官方绶带执法官", tier: "专属声优",
      gender: "male", age: "冷峻威严中年官声", ring: "ring-narrator", ringColor: "#7e8ea8", entityId: "commissary",
      defaultPitch: 0.88, defaultRate: 0.92,
      sampleLine: "爱德蒙·唐泰斯，我以法律的名义逮捕你！",
      voiceNote: "本章新登场冷面执法官，宣读拘捕令字字如铁，抚慰老父时却藏一丝温厚"
    },
    danglars: {
      name: "唐格拉尔", role: "26岁 · 法老号随船会计", tier: "专属声优",
      gender: "male", age: "冷涩阴滑青年男声", ring: "ring-danglars", ringColor: "#6b9e8d", entityId: "danglars",
      defaultPitch: 0.96, defaultRate: 0.90,
      voiceNote: "沿用前作专属声线，惊慌失色一瞬后迅速恢复滴水不漏的阴险算计"
    },
    fernand: {
      name: "费尔南·蒙代戈", role: "21岁 · 加泰罗尼亚渔夫", tier: "专属声优",
      gender: "male", age: "低哑紧绷青年男声", ring: "ring-fernand", ringColor: "#a8425c", entityId: "fernand",
      defaultPitch: 0.90, defaultRate: 1.02,
      voiceNote: "沿用前作专属声线，全程如受煎熬、几近失声"
    },
    caderousse: {
      name: "加斯帕尔·卡德鲁斯", role: "26岁 · 马赛裁缝邻居", tier: "专属声优",
      gender: "male", age: "粗犷急躁市井男声", ring: "ring-danglars", ringColor: "#d48a42", entityId: "caderousse",
      defaultPitch: 1.00, defaultRate: 1.08,
      voiceNote: "沿用前作专属声线，由宿醉打趣急转为酒醒揭短，终归惶惑退缩"
    }
  },

  STAGE_ANCHORS: {
    bg_feast_hall: {
      chars: {
        fernand:  { x: 18, y: 74, w: 30, h: 36, label: "费尔南", aliases: ["费尔南", "加泰罗尼亚", "表哥", "兄长", "傧相"] },
        father:   { x: 29, y: 60, w: 22, h: 28, label: "老唐泰斯", aliases: ["老唐泰斯", "老父", "老人", "父亲", "1796"] },
        mercedes: { x: 41, y: 55, w: 20, h: 22, label: "梅塞苔丝", aliases: ["梅塞苔丝", "新娘", "唐泰斯夫人", "姑娘"] },
        edmond:   { x: 62, y: 53, w: 24, h: 22, label: "爱德蒙", aliases: ["爱德蒙", "唐泰斯", "新郎", "船长", "水手"] },
        morrel:   { x: 84, y: 57, w: 24, h: 26, label: "莫雷尔", aliases: ["莫雷尔", "船东", "恩主"] },
        danglars: { x: 83, y: 78, w: 28, h: 36, label: "唐格拉尔", aliases: ["唐格拉尔", "会计", "卡德鲁斯"] }
      },
      props: [
        { id: "tricorne_hat", x: 11, y: 56, w: 16, h: 10, label: "蓝白飘带三角帽", keywords: ["三角帽", "丝带", "波纹绸", "钢扣", "礼服"] },
        { id: "feast_spread", x: 52, y: 76, w: 40, h: 28, label: "阿尔勒腊肠与海之果", keywords: ["腊肠", "辣肠", "龙虾", "海胆", "鲜蛤", "海之果", "黄玉", "佳肴"] },
        { id: "pocket_watch", x: 52, y: 55, w: 10, h: 9, label: "怀表 · 两点半急婚", keywords: ["怀表", "一点一刻", "两点半", "一点", "两点", "钟头", "市政厅", "市长"] },
        { id: "balcony_fort", x: 70, y: 37, w: 28, h: 18, label: "海湾与拉雷泽尔沃长阳台", keywords: ["阳台", "红宝石", "浪花", "名城", "拉雷泽尔沃", "二楼", "巴黎", "三月"] }
      ]
    },
    cg_feast_arrest: {
      chars: {
        commissary: { x: 27, y: 53, w: 24, h: 48, label: "警务专员", aliases: ["专员", "警务", "官员", "绶带", "大理石像", "法律"] },
        morrel:     { x: 52, y: 55, w: 20, h: 38, label: "莫雷尔", aliases: ["莫雷尔", "船东"] },
        edmond:     { x: 65, y: 52, w: 18, h: 34, label: "爱德蒙", aliases: ["爱德蒙", "唐泰斯", "新郎", "令郎"] },
        father:     { x: 79, y: 53, w: 18, h: 32, label: "老唐泰斯", aliases: ["老唐泰斯", "老父", "老人", "父母"] },
        danglars:   { x: 63, y: 76, w: 28, h: 28, label: "唐格拉尔", aliases: ["唐格拉尔", "会计"] },
        caderousse: { x: 86, y: 73, w: 24, h: 26, label: "卡德鲁斯", aliases: ["卡德鲁斯", "裁缝", "费尔南"] }
      },
      props: [
        { id: "soldiers", x: 24, y: 48, w: 32, h: 42, label: "班长与四名武装士兵", keywords: ["士兵", "班长", "军靴", "刀剑", "叩门", "开门"] },
        { id: "warrant_scroll", x: 31, y: 50, w: 14, h: 14, label: "火漆王室拘捕令", keywords: ["拘捕令", "案由", "初审", "逮捕", "货值", "手续"] },
        { id: "feast_chaos", x: 20, y: 88, w: 32, h: 18, label: "掀翻的喜宴残席", keywords: ["翻倒", "纸", "角落", "撕", "误会", "牢房"] }
      ]
    },
    bg_balcony_grief: {
      chars: {
        mercedes: { x: 41, y: 54, w: 34, h: 44, label: "梅塞苔丝", aliases: ["梅塞苔丝", "新娘", "姑娘", "悲鸣", "痛哭"] },
        father:   { x: 54, y: 53, w: 20, h: 44, label: "老唐泰斯", aliases: ["老唐泰斯", "老父", "老人", "咖啡", "烟草", "莫雷尔"] },
        fernand:  { x: 75, y: 58, w: 32, h: 42, label: "费尔南", aliases: ["费尔南", "唐格拉尔", "卡德鲁斯", "椅子", "护送"] }
      },
      props: [
        { id: "police_carriage", x: 56, y: 27, w: 14, h: 11, label: "押解囚车", keywords: ["马车", "囚车", "爱德蒙", "唐泰斯", "押", "别了", "重逢", "赶往"] },
        { id: "fort_st_nicolas", x: 52, y: 18, w: 22, h: 14, label: "圣尼古拉堡拐角", keywords: ["圣尼古拉堡", "拐角", "阳台", "望风", "马赛", "波拿巴", "厄尔巴"] },
        { id: "water_glass", x: 74, y: 76, w: 22, h: 15, label: "颤手倒出的清水", keywords: ["清水", "倒水", "移椅", "暗箭", "违禁", "棉花", "帕斯特雷", "希望"] },
        { id: "tricorne_hat", x: 19, y: 80, w: 18, h: 12, label: "孤落椅上的三角帽", keywords: ["三角帽", "梅扬林荫道", "共犯", "观望", "回家"] }
      ]
    },
    bg_port_bargain: {
      chars: {
        morrel:     { x: 37, y: 55, w: 20, h: 32, label: "莫雷尔", aliases: ["莫雷尔", "船东", "波利卡尔", "叔叔"] },
        danglars:   { x: 52, y: 55, w: 20, h: 32, label: "唐格拉尔", aliases: ["唐格拉尔", "会计", "代理船长", "伪君子", "司法女神"] },
        caderousse: { x: 73, y: 52, w: 18, h: 28, label: "卡德鲁斯", aliases: ["卡德鲁斯", "裁缝", "阿门", "费尔南", "沉默"] }
      },
      props: [
        { id: "palais_justice", x: 24, y: 16, w: 22, h: 16, label: "马赛司法宫", keywords: ["司法宫", "维尔福", "保王党", "野心", "探望", "检察官"] },
        { id: "pharaon", x: 61, y: 24, w: 38, h: 28, label: "系泊港中的法老号", keywords: ["法老号", "三个月", "卸货", "船长", "厄尔巴", "爱德蒙", "唐泰斯"] },
        { id: "harbor_skiff", x: 68, y: 80, w: 50, h: 26, label: "候客港湾小舟", keywords: ["小舟", "划", "跃入", "梅扬林荫道", "笔迹", "玩笑"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "拉雷泽尔沃盛筵" },
    { id: 2, label: "第二幕", title: "恶龙古堡与急婚" },
    { id: 3, label: "第三幕", title: "三声叩门依法捕" },
    { id: 4, label: "第四幕", title: "阳台泣别与烟雾" },
    { id: 5, label: "第五幕", title: "波拿巴密探惊雷" },
    { id: 6, label: "第六幕", title: "旧港夺位跃舟去" }
  ],

  SCRIPT: [
    /* ==================== ACT 1: 拉雷泽尔沃二楼盛筵与群像入席 ==================== */
    {
      id: "c5_01", act: 1, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 正午 · 拉雷泽尔沃二楼", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "晨光明丽，红宝石海浪",
      text: "清晨朝阳把翻涌浪花点染成红宝石光网，订婚宴就设在拉雷泽尔沃二楼宽敞大厅。",
      covers: ["F05_01"], sourceIdx: 0
    },
    {
      id: "c5_02", act: 1, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 正午 · 拉雷泽尔沃二楼", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "名城金字窗与长阳台",
      text: "大厅每扇窗楣都用金字题写着法国大城名；提前整整一小时，木质长阳台便站满盛装船员与亲友。",
      covers: ["F05_01"], sourceIdx: 0
    },
    {
      id: "c5_03", act: 1, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 正午 · 拉雷泽尔沃二楼", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "莫雷尔莅临，全船沸腾",
      text: "唐格拉尔证实传闻后，船东莫雷尔果然亲临——全船水手顿时欢呼雷动，认定新郎必将接掌法老号！",
      covers: ["F05_01"], sourceIdx: 0
    },
    {
      id: "c5_04", act: 1, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 正午 · 迎亲行列", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "1796年老派绅士盛装",
      text: "迎亲行列款款走来：老唐泰斯穿闪光波纹绸礼服配抛光钢扣、英制绣花袜与蓝白丝带三角帽，拄雕花手杖。",
      covers: ["F05_02"], sourceIdx: 0,
      unlockNote: "note_1796_dandy"
    },
    {
      id: "c5_05", act: 1, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 正午 · 迎亲行列", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "喜气盈面与暗影尾随",
      text: "他活像1796年漫步卢森堡与杜伊勒里花园的老绅士；身旁卡德鲁斯宿醉未清，脑海只剩昨夜朦胧梦影。",
      covers: ["F05_02"], sourceIdx: 0
    },
    {
      id: "c5_06", act: 1, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 正午 · 迎亲行列", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "佳偶耀目，灿然坦荡",
      text: "爱德蒙着商船礼服英姿焕发；梅塞苔丝如希腊少女明眸朱唇、不遮面纱，灿然邀众同喜。",
      covers: ["F05_02"], sourceIdx: 0
    },
    {
      id: "c5_06b", act: 1, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 正午 · 迎亲行列", pov: "暗流视角：费尔南",
      speaker: "narrator", emotion: "neutral", tone: "情敌殿后，频望城关",
      text: "唯独殿后的费尔南脸色惨白，五官时而抽搐，躁动眼神频频望向马赛城方向。",
      covers: ["F05_02"], sourceIdx: 0
    },
    {
      id: "c5_07", act: 1, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 正午 · 登阶入席", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "木梯吱呀，莫雷尔重申委任",
      text: "莫雷尔向水手与士兵重申由爱德蒙接替勒克莱尔船长，挽梅塞苔丝登上吱呀作响的木梯。",
      covers: ["F05_03"], sourceIdx: 0
    },
    {
      id: "c5_08", act: 1, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 正午 · 长桌座次", pov: "新人视角",
      speaker: "mercedes", emotion: "joy", tone: "温柔微笑，排定主宾座次",
      text: "父亲，请您坐我右边；至于我左边，我要留给这位向来如亲兄长般待我的费尔南！",
      covers: ["F05_03"], sourceIdx: 0
    },
    {
      id: "c5_09", act: 1, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 正午 · 长桌座次", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "暗痛难忍，宾主落座",
      text: "费尔南闻言血色尽褪。对面爱德蒙右迎莫雷尔、左邀唐格拉尔，满席宾客各自落座。",
      covers: ["F05_03"], sourceIdx: 0
    },
    {
      id: "c5_09b", act: 1, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 正午 · 普罗旺斯珍馐", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "海之果珍馐满席",
      text: "席间轮番传菜：阿尔勒辣肠、赤甲龙虾、大明虾、海胆与鲜蛤——渔民赞为“海之果”。",
      covers: ["F05_03"], sourceIdx: 0
    },

    /* ==================== ACT 2: “恶龙古堡”寓言与两点半急婚 ==================== */
    {
      id: "c5_10", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 黄玉美酒", pov: "亲情视角",
      speaker: "father", emotion: "joy", tone: "举起黄玉色美酒，眉开眼笑",
      text: "这安静得可真够体面啊！谁能想到这满屋子竟是一群恨不得欢笑起舞的快活人呢？",
      covers: ["F05_04"], sourceIdx: 1
    },
    {
      id: "c5_11", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 黄玉美酒", pov: "宾客视角",
      speaker: "caderousse", emotion: "neutral", tone: "轻叹一口气，似有所感",
      text: "唉，一个人快要结婚了，未必事事都能觉得舒坦快活呀。",
      covers: ["F05_04"], sourceIdx: 1
    },
    {
      id: "c5_12", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 恶龙古堡寓言", pov: "主角视角",
      speaker: "edmond", emotion: "serious", tone: "神情真挚，隐隐心悸",
      text: "老朋友说得没错——我实在太幸福了，喜悦有时沉甸甸地压在心头，简直跟悲伤一样。",
      covers: ["F05_04"], sourceIdx: 1
    },
    {
      id: "c5_13", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 恶龙古堡寓言", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "fawn", tone: "瞟过费尔南，故作关切试探",
      text: "哎呀，你怎么了？难道怕什么灾祸临头吗？你此刻分明是普天之下最幸福的人呐。",
      covers: ["F05_04"], sourceIdx: 1
    },
    {
      id: "c5_14", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 恶龙古堡寓言", pov: "主角视角",
      speaker: "edmond", emotion: "serious", tone: "语调低沉，道出宿命预感",
      text: "恰恰就是这点让我发慌！幸福就像童年读过的魔幻宫殿，入口盘踞着喷火恶龙与千般怪兽。",
      covers: ["F05_04"], sourceIdx: 1
    },
    {
      id: "c5_15", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 怀表报时", pov: "宾客视角",
      speaker: "caderousse", emotion: "greedy", tone: "听他自叹配不上新娘，大笑打趣",
      text: "得了吧！梅塞苔丝现在还不是你妻子呢，摆丈夫架子小心她提醒你时辰没到！",
      covers: ["F05_05"], sourceIdx: 1
    },
    {
      id: "c5_16", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 怀表报时", pov: "主角视角",
      speaker: "edmond", emotion: "neutral", tone: "从容掏出怀表，满面春风",
      text: "眼下她的确还不是我正式妻子——可是瞧这怀表，再过一个半钟头，她就是了！",
      covers: ["F05_05"], sourceIdx: 1
    },
    {
      id: "c5_17", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 两点半急婚", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "blush", tone: "脸色骤然发白，惊疑追问",
      text: "一个钟头之后？这是怎么回事，我的朋友？",
      subtext: {
        label: "掀开面具 · 唯恐毒信来迟的刹那惊慌",
        text: "满座都在替新人欢呼，唯独老唐泰斯露白牙大笑、费尔南死攥餐刀柄、唐格拉尔脸色陡变——他骤然害怕下午两点半之前官府尚未动手，让爱德蒙抢先完婚！"
      },
      covers: ["F05_05"], sourceIdx: 1
    },
    {
      id: "c5_18", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 两点半急婚", pov: "主角视角",
      speaker: "edmond", emotion: "neutral", tone: "感念恩主，朗声揭晓安排",
      text: "多亏莫雷尔先生周旋，我们买通了免公示等待期；两点半马赛市长就在市政厅等候证婚！",
      covers: ["F05_05"], sourceIdx: 1
    },
    {
      id: "c5_19", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 两点半急婚", pov: "主角视角",
      speaker: "edmond", emotion: "neutral", tone: "笑望怀表，计算分秒",
      text: "时钟刚敲过一点一刻，再过一个半钟头，梅塞苔丝就要正式成为唐泰斯夫人啦！",
      covers: ["F05_05"], sourceIdx: 1
    },
    {
      id: "c5_20", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 两点半急婚", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "喜宴欢呼掩盖一声呻吟",
      text: "满桌惊呼喝彩，老父露白牙大笑；费尔南却死攥餐刀柄闭目扶桌，喉间滚出一声被欢呼淹没的呻吟。",
      covers: ["F05_05"], sourceIdx: 1
    },
    {
      id: "c5_21", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 无产婚约", pov: "亲情视角",
      speaker: "father", emotion: "joy", tone: "连声赞叹，喜形于色",
      text: "真有你的！昨晨才抵港，今午三点就成亲——论雷厉风行，还得服你们水手！",
      covers: ["F05_06"], sourceIdx: 1
    },
    {
      id: "c5_22", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 无产婚约", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "neutral", tone: "压低嗓音，故作怯怯试探",
      text: "不过，其余手续怎么打理的？比方说婚约契据、财产公证……今儿就成正式喜宴了吗？",
      covers: ["F05_06"], sourceIdx: 1
    },
    {
      id: "c5_23", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 三月二日大宴", pov: "主角视角",
      speaker: "edmond", emotion: "neutral", tone: "爽朗大笑，毫不在意清贫",
      text: "梅塞苔丝没家产，我也没家私可过户，婚约几笔写完又快又省！明早我动身赴巴黎办差。",
      covers: ["F05_06"], sourceIdx: 1
    },
    {
      id: "c5_24", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 三月二日大宴", pov: "主角视角",
      speaker: "edmond", emotion: "neutral", tone: "许下三月二日真正大宴",
      text: "去四天、返四天，加一天办妥托付差事；三月一日归港，三月二日再请诸位赴真正大婚宴！",
      covers: ["F05_06"], sourceIdx: 1
    },
    {
      id: "c5_25", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 厅角冷语", pov: "暗流视角：厅角",
      speaker: "caderousse", emotion: "neutral", tone: "酒酣耳热，追到踱步的费尔南身旁",
      text: "唐泰斯真是十足好小伙！瞧他配着俏新娘，真庆幸没使出你们昨夜盘算的恶作剧！",
      covers: ["F05_07"], sourceIdx: 1
    },
    {
      id: "c5_26", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 午后 · 厅角冷语", pov: "暗流视角：厅角",
      speaker: "danglars", emotion: "venom", tone: "盯住惨白的费尔南，句句挑衅",
      text: "见费尔南克己当傧相，我就放心了。我那未来船长真是幸运儿，恨不能替他坐那位子呢！",
      subtext: {
        label: "掀开面具 · 试探投信的毒蛇回眸",
        text: "卡德鲁斯直视着惨白如鬼的费尔南；唐格拉尔故意盛赞新娘美貌与船长美差，既戳痛情敌神经，也在暗中印证费尔南昨夜确已将匿信送进马赛城。"
      },
      covers: ["F05_07"], sourceIdx: 1
    },
    {
      id: "c5_27", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 两点整 · 催行赴约", pov: "新人视角",
      speaker: "mercedes", emotion: "joy", tone: "清脆如银铃，轻声催促",
      text: "咱们还不出发吗？两点整刚敲过，你知道人家一刻钟后就等着咱们呢。",
      covers: ["F05_07"], sourceIdx: 1
    },
    {
      id: "c5_28", act: 2, type: "BEAT", stage: "bg_feast_hall", cam: "cam-wide",
      location: "1815.2.25 两点整 · 催行赴约", pov: "主角视角",
      speaker: "edmond", emotion: "neutral", tone: "迫不及待起身，满堂齐呼",
      text: "那是自然！那是自然！咱们立刻动身！",
      covers: ["F05_07"], sourceIdx: 1
    },

    /* ==================== ACT 3: 三声叩门、王室拘捕令与醉梦初醒 ==================== */
    {
      id: "c5_29", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 骤变降临", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "军靴铿锵，满厅骤寂",
      text: "费尔南突然痉挛跌坐窗边椅上。楼梯骤响整齐军靴与刀剑铿锵，满厅喧闹刹那化作死寂。",
      covers: ["F05_08"], sourceIdx: 2
    },
    {
      id: "c5_30", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 三声叩门", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "三声重叩，门外厉喝",
      text: "门板重响三声叩击，满座宾客惊骇相顾；门外骤然响起一声洪亮威严的喝令——",
      covers: ["F05_08"], sourceIdx: 2
    },
    {
      id: "c5_31", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 门外喝令", pov: "执法视角",
      speaker: "commissary", emotion: "stern", tone: "门外洪亮威严，震慑满厅",
      text: "以法律的名义，我命令开门！",
      covers: ["F05_08"], sourceIdx: 2
    },
    {
      id: "c5_31b", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 武装闯入", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "房门推开，兵锋毕露",
      text: "厅内无人阻拦，房门随即推开，佩官方绶带的马赛警务专员率一名班长与四名持枪士兵冷然踏入。",
      covers: ["F05_08"], sourceIdx: 2,
      unlockNote: "note_scarf_magistrate"
    },
    {
      id: "c5_32", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 船东交涉", pov: "船东视角",
      speaker: "morrel", emotion: "anxious", tone: "迎向熟识官员，力持镇定",
      text: "请问大人此番突然驾临有何贵干？其中定然有什么容易说清的误会。",
      covers: ["F05_08"], sourceIdx: 2
    },
    {
      id: "c5_33", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 亮出拘捕令", pov: "执法视角",
      speaker: "commissary", emotion: "neutral", tone: "肃然展开红漆火印公文",
      text: "若确系误会，自会妥善昭雪；但我身携拘捕令，职责所在仍须奉行——哪位是爱德蒙·唐泰斯？",
      covers: ["F05_09"], sourceIdx: 2
    },
    {
      id: "c5_34", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 坦然迈步", pov: "主角视角",
      speaker: "edmond", emotion: "serious", tone: "众目睽睽下端庄迈步，声音沉稳",
      text: "在下便是；不知大人有何吩咐？",
      covers: ["F05_09"], sourceIdx: 2
    },
    {
      id: "c5_35", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 依法逮捕", pov: "执法视角",
      speaker: "commissary", emotion: "stern", tone: "字字如铁，公事公办",
      text: "爱德蒙·唐泰斯，我以法律的名义逮捕你！",
      covers: ["F05_09"], sourceIdx: 2,
      unlockRel: "rel_arrest_strike"
    },
    {
      id: "c5_36", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 追问案由", pov: "主角视角",
      speaker: "edmond", emotion: "serious", tone: "微一变色，沉声反问",
      text: "抓我？敢问大人所为何事？",
      covers: ["F05_09"], sourceIdx: 2
    },
    {
      id: "c5_37", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 案由封缄", pov: "执法视角",
      speaker: "commissary", emotion: "neutral", tone: "冷峻封口，不露分毫",
      text: "案由我无可奉告；但在初审讯问之时，官府自会如实告知你原委。",
      covers: ["F05_09"], sourceIdx: 2
    },
    {
      id: "c5_38", act: 3, type: "DOCUMENT_INSPECT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 证物亲检", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "展开火漆拘捕令，细查三项铁律",
      text: "警务专员手中火漆公文寒光刺目。请亲手展开这份王室拘捕令，逐项点查其中三处冰冷铁令。",
      covers: ["F05_08", "F05_09"], sourceIdx: 2,
      document: {
        eyebrow: "✉️ 证物亲检 · 1815年2月25日王室司法文书",
        title: "马赛王室法院拘捕令（Order of Arrest）",
        subtitle: "点击公文上带暗红虚线标记的 3 处关键条文，还原这场突发拘捕的铁面程序",
        envelope: "执行令 · 呈马赛警务专员即刻奉行（In the name of the law）",
        dateLine: "马赛 · 1815年2月25日午后（火漆钤印 · 急件密执）",
        salutation: "奉国王与法律名义，特颁拘捕令如左：",
        handwritingStyle: "formal-serif",
        waxSeal: "法",
        paragraphs: [
          [
            "兹命马赛警务专员即刻前往拉雷泽尔沃，",
            { markId: "m_c5_order", text: "以法律之名义当场拘捕“法老号”商船大副爱德蒙·唐泰斯。" }
          ],
          [
            "着",
            { markId: "m_c5_escort", text: "派班长一名、持枪士兵四名随行押解，即刻乘马车解送马赛城收审，" },
            "沿途严防滋事脱逃。"
          ],
          [
            "本案情由事涉机密，",
            { markId: "m_c5_secret", text: "执行官不得当场宣示罪名，所有原委均俟初审讯问时由王室检察官当庭讯明。" }
          ]
        ],
        enExcerpt: "“I am the bearer of an order of arrest, and although I most reluctantly perform the task assigned me, it must, nevertheless, be fulfilled… Edmond Dantès, I arrest you in the name of the law!”",
        marks: [
          {
            id: "m_c5_order",
            label: "铁令 ① · 直指新郎的实名拘捕令",
            tag: "依法拿人",
            body: "昨夜花棚下写就的左手匿名信，不到二十四小时便已化作加盖红蜡火漆的正式王室拘捕令，精准截击在爱德蒙动身赴约前最后十五分钟。",
            quote: "“爱德蒙·唐泰斯，我以法律的名义逮捕你！”",
            unlockClue: "王室火漆拘捕令",
            covers: ["F05_09"]
          },
          {
            id: "m_c5_escort",
            label: "铁令 ② · 一名班长与四名持枪士兵武装押解",
            tag: "重兵截宴",
            body: "普通商船税关纠纷断不会动用整队持枪士兵与佩绶带警务专员突袭喜宴；明眼船东莫雷尔一望便知，面对官方绶带任何抗拒都徒劳无功。",
            quote: "“一位佩带官方绶带的警务官员现身门前，身后跟着四名士兵与一名班长。”",
            unlockClue: "武装士兵突袭喜宴",
            unlockNote: "note_scarf_magistrate",
            covers: ["F05_08"]
          },
          {
            id: "m_c5_secret",
            label: "铁令 ③ · 秘不宣示案由，静候初审讯问",
            tag: "隐秘罪名",
            body: "警务专员只奉命拿人却对罪名守口如瓶，连告密信中的政治指控半字不露——这份不透明的秘密程序令满厅宾客摸不着头脑，也让坦荡的爱德蒙深信不过是场易于澄清的小误会。",
            quote: "“案由我无可奉告，但在初审讯问之时，官府自会如实告知原委。”",
            unlockClue: "秘不宣示的秘密案由",
            covers: ["F05_09"]
          }
        ],
        doneButtonLabel: "合上拘捕令 · 继续剧情 ▶"
      }
    },
    {
      id: "c5_39", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 大理石像与慈父", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "莫雷尔暗叹，老父扑上前",
      text: "莫雷尔深知向佩绶带官员求情犹如哀求冰冷大理石像；唯有老唐泰斯猛扑上前，声泪俱下苦苦哀求。",
      covers: ["F05_10"], sourceIdx: 2
    },
    {
      id: "c5_40", act: 3, type: "ECHO_CHOICE", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 抗法抑或顺从", pov: "船东视角",
      speaker: "commissary", emotion: "gentle", tone: "为慈父悲切动容，语气温和许多",
      text: "可敬的老人家请宽心，令郎多半是申报船员健康或货值时疏漏了手续，问明便会立刻获释。",
      covers: ["F05_10"], sourceIdx: 2,
      choice: {
        eyebrow: "命运回响 · 面对武装拘捕",
        title: "满厅都是爱戴爱德蒙的法老号水手——此刻莫雷尔会顺从执法，还是鼓动众人拦阻？",
        desc: "眼前是佩官方绶带的警务专员与四名持枪士兵。看看原著正史的隐忍克制，或推演假如船东率众硬拦的“假如”后果。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】深知抗法无益，默默退让、静待进城营救",
            sub: "向佩绶带官员求情犹如哀求大理石像，硬抗只会坐实拒捕重罪",
            covers: ["F05_10"]
          },
          {
            isCanon: false,
            label: "【命运回响】莫雷尔拍案号召水手堵门，逼官员当场放人",
            sub: "推演假如法老号船员群起堵门抗拒拘捕会发生什么",
            covers: ["F05_10"],
            echoBeats: [
              { speaker: "morrel", emotion: "anxious", tone: "怒拍木桌，护犊心切", text: "法老号的弟兄们拦住楼梯！大喜日子凭空拿人，绝不能让他就这么被带走！" },
              { speaker: "commissary", emotion: "stern", tone: "冷然抬手，士兵齐刷刷平端刺刀", text: "莫雷尔先生请三思！武装抗拒王室拘捕令，只会立刻把您全船人送进军事法庭！" },
              { speaker: "narrator", emotion: "neutral", tone: "回响收束回正史", text: "老练的莫雷尔深知抗法只会害死爱德蒙——原著正史中他强压焦灼隐忍退让，静候进城设法营救。" }
            ]
          }
        ]
      }
    },
    {
      id: "c5_41", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 醉雾撕碎", pov: "暗流视角：卡德鲁斯",
      speaker: "caderousse", emotion: "angry", tone: "皱眉逼问，四下不见费尔南，记忆豁然清醒",
      text: "好啊，费尔南不见了！这就是你们昨夜合谋的恶作剧吧？太缺德了，活该遭双倍报应！",
      covers: ["F05_11"], sourceIdx: 2
    },
    {
      id: "c5_42", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 当面拆穿", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "fawn", tone: "佯装大吃一惊，极力撇清",
      text: "胡说八道！这事跟我半点干系没有——再说你明明看见我把那张纸撕得粉碎了！",
      covers: ["F05_11"], sourceIdx: 2
    },
    {
      id: "c5_43", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 当面拆穿", pov: "暗流视角：卡德鲁斯",
      speaker: "caderousse", emotion: "angry", tone: "嘶哑反驳，字字钉死",
      text: "不，你没撕！你只是顺手把它扔到了一边——我亲眼瞧见它躺在花棚角落里！",
      callback: {
        fromLabel: "呼应 · 第四章第4幕",
        title: "揉团掷角却未撕毁的毒信",
        quote: "“他拿起那封毒信，在掌中揉成一团，随手掷进了花棚的阴暗角落。”",
        note: "昨夜在拉雷泽尔沃花棚，唐格拉尔故意既不撕碎也不焚毁，而是揉成纸团丢进角落——此刻剧变撕碎醉雾，卡德鲁斯终于回忆起这一致命破绽。"
      },
      covers: ["F05_11"], sourceIdx: 2
    },
    {
      id: "c5_44", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 倒打一耙", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "venom", tone: "冷笑压低嗓音，借醉封口",
      text: "闭嘴吧蠢货，昨晚你醉成一滩泥懂什么？费尔南八成办私事去了，先过去安慰朋友吧！",
      covers: ["F05_11"], sourceIdx: 2
    },
    {
      id: "c5_45", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 坦然握手", pov: "主角视角",
      speaker: "edmond", emotion: "serious", tone: "与亲友逐一握手，强自宽慰",
      text: "好兄弟们放宽心，准是点小误会要解释清楚，十有八九连牢房都不用进就能回来！",
      covers: ["F05_12"], sourceIdx: 2
    },
    {
      id: "c5_46", act: 3, type: "BEAT", stage: "cg_feast_arrest", cam: "cam-wide",
      location: "1815.2.25 两点整 · 虚情附和", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "fawn", tone: "凑到人群前，满面笃定",
      text: "哎，那是自然！准是场误会，我心里笃定得很。",
      subtext: {
        label: "掀开面具 · 亲手推入深渊的温柔安慰",
        text: "这封致国王检察官的匿名信正是唐格拉尔亲手用左手写就的；此刻他凑在爱德蒙身旁笑言“定是误会”，冷血伪装令人不寒而栗。"
      },
      covers: ["F05_12"], sourceIdx: 2
    },

    /* ==================== ACT 4: 阳台诀别、颤手倒水与海关烟雾弹 ==================== */
    {
      id: "c5_47", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 阳台泣别", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "囚车疾驰，撕心一呼",
      text: "爱德蒙随警务专员与两名士兵登上马车驶向马赛；梅塞苔丝冲上木质阳台张开双臂泣喊——",
      covers: ["F05_13"], sourceIdx: 3
    },
    {
      id: "c5_48", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 阳台泣别", pov: "新娘视角",
      speaker: "mercedes", emotion: "firm", tone: "宛若心碎断肠的哭喊",
      text: "别了，别了，最亲爱的爱德蒙！",
      covers: ["F05_13"], sourceIdx: 3
    },
    {
      id: "c5_49", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 圣尼古拉堡拐角", pov: "主角视角",
      speaker: "edmond", emotion: "tears", tone: "探身囚车窗口，逆风高喊",
      text: "再见，梅塞苔丝——咱们很快就会重逢！",
      covers: ["F05_13"], sourceIdx: 3
    },
    {
      id: "c5_50", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 船东急追", pov: "船东视角",
      speaker: "morrel", emotion: "anxious", tone: "目送马车消失在圣尼古拉堡拐角，扬声吩咐",
      text: "诸位都在这儿等我！我搭第一辆雇得到的车赶往马赛，一有进展立刻回来报信！",
      covers: ["F05_13"], sourceIdx: 3
    },
    {
      id: "c5_51", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 颤手倒水", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "悲恸相拥与心虚移椅",
      text: "老父与梅塞苔丝猛然相拥痛哭。费尔南现身颤手倒水一饮而尽，落座紧挨半晕厥的新娘，竟本能移开椅子。",
      covers: ["F05_14"], sourceIdx: 3
    },
    {
      id: "c5_52", act: 4, type: "INSPECT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 阳台残席勘查", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "定格生离残席，细察四处细节",
      text: "囚车已绕过圣尼古拉堡，残席仍留余温。请点击画面中四处细节，收齐这场生离与心虚的铁证。",
      sourceIdx: 3,
      hotspots: [
        {
          id: "hs_c5_carriage", x: 55, y: 27,
          tag: "黑篷囚车", title: "圣尼古拉堡拐角 · 疾驰而去的囚车",
          body: "昨日爱德蒙与梅塞苔丝携手转过圣尼古拉堡去筹备婚事；不到一天，载着新郎、警务专员与两名士兵的黑篷马车便在同一个石墙拐角消失。",
          quote: "“再见，梅塞苔丝——咱们很快就会重逢！随后马车拐过圣尼古拉堡的一处转角，消失不见。”",
          unlockClue: "圣尼古拉堡囚车诀别",
          covers: ["F05_13"]
        },
        {
          id: "hs_c5_mercedes", x: 39, y: 44,
          tag: "阳台泣别", title: "木质长阳台 · 伸臂呼喊的梅塞苔丝",
          body: "喜宴前她曾在这里接受全船水手的祝福；此刻她攀着栏杆向渐远的马车伸出双臂，哭喊声像一颗破碎的心发出的啜泣。",
          quote: "“别了，别了，最亲爱的爱德蒙！”",
          unlockClue: "木质阳台泣别呼喊",
          covers: ["F05_13"]
        },
        {
          id: "hs_c5_hat", x: 20, y: 79,
          tag: "孤帽遗席", title: "蓝白飘带三角帽 · 跌落椅上的喜装",
          body: "今晨老唐泰斯还戴着这顶缀有蓝白长丝带的三角帽，如1796年绅士般神采奕奕地来喝喜酒；转眼间只剩老父在阳台上死死扶着痛哭的未来儿媳。",
          quote: "“老人从三棱礼帽上垂落着一束长长飘拂的蓝白双色丝带结……此刻老父与梅塞苔丝猛然扑进彼此怀中放声痛哭。”",
          unlockClue: "孤落椅上的喜装三角帽",
          covers: ["F05_02", "F05_14"]
        },
        {
          id: "hs_c5_water", x: 76, y: 77,
          tag: "颤手清水", title: "冰水玻璃杯 · 费尔南本能移椅",
          body: "拘捕发生时避席消失的费尔南再度现身，双手发抖给自己倒了满杯清水急饮压惊；发现空椅紧挨半晕厥的梅塞苔丝时，亏心令他本能地把椅子往后一挪。",
          quote: "“费尔南颤抖着双手给自己倒了满满一杯清水一饮而尽……本能地把自己的椅子往后一挪。”",
          unlockClue: "费尔南颤手倒水与本能移椅",
          covers: ["F05_14"]
        }
      ]
    },
    {
      id: "c5_53", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 箭尖朝下", pov: "暗流视角：卡德鲁斯",
      speaker: "caderousse", emotion: "angry", tone: "目光紧锁费尔南，压低嗓音",
      text: "这一切灾祸全是费尔南惹出来的——我敢打包票！",
      covers: ["F05_15"], sourceIdx: 3
    },
    {
      id: "c5_54", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 箭尖朝下", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "neutral", tone: "装傻摊手，顺口贬低同伙",
      text: "我倒不信，他脑袋太蠢，想不出这计策。只盼祸事落到真正主使头上吧。",
      covers: ["F05_15"], sourceIdx: 3
    },
    {
      id: "c5_55", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 箭尖朝下", pov: "暗流视角：卡德鲁斯",
      speaker: "caderousse", emotion: "sneer", tone: "冷笑直戳心窝",
      text: "你倒只字不提帮腔纵容的帮凶啊！",
      covers: ["F05_15"], sourceIdx: 3
    },
    {
      id: "c5_56", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 箭尖朝下", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "venom", tone: "巧言诡辩，故作轻松",
      text: "向半空随手射出一支暗箭，总不能叫人替每一支流矢担责吧。",
      covers: ["F05_15"], sourceIdx: 3
    },
    {
      id: "c5_57", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 箭尖朝下", pov: "暗流视角：卡德鲁斯",
      speaker: "caderousse", emotion: "angry", tone: "一针见血，毫不退让",
      text: "那可担得起——只要那支箭箭尖朝下，结结实实扎在了旁人脑袋上！",
      covers: ["F05_15"], sourceIdx: 3
    },
    {
      id: "c5_58", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 海关烟雾弹", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "fawn", tone: "回应宾客议论，佯作内行撇清",
      text: "多半是夹带了小宗违禁品。我只管亚历山大港帕斯特雷栈房与士麦那帕斯卡尔栈房的棉货，余情一概不知。",
      subtext: {
        label: "掀开面具 · 专业账目掩护下的烟雾弹",
        text: "故意报出两座地中海真实商行栈房名号，把宾客注意力从“谁告的密”引向“小宗海关走私”——既洗清自己管账失察，又引老唐泰斯自行入套。"
      },
      covers: ["F05_16"], sourceIdx: 3
    },
    {
      id: "c5_59", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 咖啡与烟草", pov: "亲情视角",
      speaker: "father", emotion: "weak", tone: "信以为真，恍然脱口",
      text: "哎呀，我想起来了！我那可怜孩子昨天还说，他给我捎了一小箱咖啡和一小箱烟草！",
      covers: ["F05_16"], sourceIdx: 3
    },
    {
      id: "c5_60", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 海关烟雾弹", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "fawn", tone: "顺坡下驴，高声坐实缉私借口",
      text: "喏，真相大白了！准是海关缉私趁咱们不在搜船翻找，查出了可怜的唐泰斯藏起来的宝贝！",
      covers: ["F05_16"], sourceIdx: 3,
      unlockNote: "note_levant_cotton"
    },
    {
      id: "c5_61", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 窒息的“希望”", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "新娘全然不信，悲恸决堤",
      text: "梅塞苔丝对这番借口充耳不闻，压抑的悲恸骤然决堤，放声崩溃痛哭。",
      covers: ["F05_16"], sourceIdx: 3
    },
    {
      id: "c5_61b", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 三声“希望”", pov: "亲情视角",
      speaker: "father", emotion: "weak", tone: "强忍悲恸，轻声哄劝",
      text: "好了，好了，放宽心吧，我可怜的孩子——咱们还有希望呢！",
      covers: ["F05_16"], sourceIdx: 3
    },
    {
      id: "c5_61c", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 三声“希望”", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "fawn", tone: "干巴巴随口附和",
      text: "希望！",
      covers: ["F05_16"], sourceIdx: 3
    },
    {
      id: "c5_61d", act: 4, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 午后 · 三声“希望”", pov: "暗流视角：费尔南",
      speaker: "fernand", emotion: "dark", tone: "惨白颤抖嘴唇喃喃吐出二字，一阵抽搐掠过扭曲面庞",
      text: "希望……",
      covers: ["F05_16"], sourceIdx: 3
    },

    /* ==================== ACT 5: “波拿巴党派密探”惊雷与懦弱退场 ==================== */
    {
      id: "c5_61e", act: 5, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 望风报喜转悲", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "希望刹那坠入冰窟",
      text: "阳台望风者忽呼莫雷尔归来，老父与梅塞苔丝喜迎出门，却见船东面色惨白，新娘泣呼他清白！",
      covers: ["F05_17"], sourceIdx: 4
    },
    {
      id: "c5_62", act: 5, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 噩耗归来", pov: "船东视角",
      speaker: "morrel", emotion: "suspicious", tone: "面色惨白步入厅门，沉痛摇头",
      text: "唉，朋友们，事态远比我想的严重——我也信他清白，可他竟被控是波拿巴党派的密探！",
      covers: ["F05_17"], sourceIdx: 4,
      unlockNote: "note_bonapartist_terror",
      unlockRel: "rel_bonapartist_charge"
    },
    {
      id: "c5_63", act: 5, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 良心剧痛", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "晴天霹雳，满席崩塌",
      text: "梅塞苔丝惨白唇间迸出绝望悲鸣，老唐泰斯一屁股瘫倒椅中——这一政治罪名在1815年骇人听闻。",
      covers: ["F05_17"], sourceIdx: 4
    },
    {
      id: "c5_64", act: 5, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 欲吐真相", pov: "暗流视角：卡德鲁斯",
      speaker: "caderousse", emotion: "angry", tone: "低声急呼，良心翻涌",
      text: "唐格拉尔，你骗了我！我绝不能眼看可怜老人和无辜姑娘悲痛而死，我要把实情全说出来！",
      covers: ["F05_18"], sourceIdx: 4
    },
    {
      id: "c5_65", act: 5, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 共犯威吓", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "venom", tone: "一把死攥裁缝手臂，冷言威吓",
      text: "闭嘴，傻瓜！船确实在厄尔巴岛靠岸，他也登岛一整天——若搜出密信，替他鸣冤的都算共犯！",
      callback: {
        fromLabel: "呼应 · 第一章第3幕",
        title: "甲板初射的厄尔巴岛冷箭",
        quote: "“是啊，年少轻狂嘛。老船长刚死便擅自掌权，还在厄尔巴岛白白耽搁了一天半！”",
        note: "早在第一章法老号抵港甲板上，唐格拉尔便把厄尔巴岛停靠死死攥成政治底牌；此刻他精准亮出这枚杀招，一击击溃卡德鲁斯最后一点良知。"
      },
      covers: ["F05_18"], sourceIdx: 4
    },
    {
      id: "c5_66", act: 5, type: "ECHO_CHOICE", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 良知与自私的十字路口", pov: "暗流视角：卡德鲁斯",
      speaker: "caderousse", emotion: "sneer", tone: "神色茫然，自私本能瞬间压倒良知",
      text: "那……不如咱们先等等看，瞧瞧风向再说吧。",
      covers: ["F05_18", "F05_19"], sourceIdx: 4,
      choice: {
        eyebrow: "命运回响 · 良知与自私的拔河",
        title: "听闻“替他鸣冤都算谋逆共犯”，卡德鲁斯是就此退缩，还是挣脱手臂当众说出花棚匿名信？",
        desc: "这是能替爱德蒙撕开真相的第一道缺口。看原著正史的懦弱妥协，或推演假如卡德鲁斯豁出去大喊真相的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】自私压倒良知，低声提议“先等等看”抽身离场",
            sub: "明哲保身的本能终究胜过良心，两人借故离开宴厅",
            covers: ["F05_18", "F05_19"]
          },
          {
            isCanon: false,
            label: "【命运回响】甩开唐格拉尔手臂，当着莫雷尔面高喊昨夜花棚写信真相",
            sub: "推演假如懦弱裁缝突然鼓起勇气当场揭发，能否救回爱德蒙",
            covers: ["F05_18", "F05_19"],
            echoBeats: [
              { speaker: "caderousse", emotion: "angry", tone: "一把甩开手臂，扯嗓嘶喊", text: "莫雷尔先生！昨晚在楼下花棚，唐格拉尔亲手用左手写了告密信，定是费尔南寄的！" },
              { speaker: "danglars", emotion: "neutral", tone: "丝毫不乱，冷笑耸肩", text: "莫雷尔先生瞧见了？他昨晚喝烂醉把玩笑当真——厄尔巴岛若没密信，官府自会放人！" },
              { speaker: "narrator", emotion: "neutral", tone: "回响收束回正史", text: "缺少物证，醉汉控诉难敌政治重案——原著正史中卡德鲁斯并未开口，自私本能顷刻压倒了良知。" }
            ]
          }
        ]
      }
    },
    {
      id: "c5_67", act: 5, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 抽身与护送", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "二人抽身，情敌趁虚护归",
      text: "唐格拉尔如愿带卡德鲁斯抽身离场；费尔南随即重披保护者外衣，护送悲痛的梅塞苔丝回家。",
      covers: ["F05_19"], sourceIdx: 4,
      unlockRel: "rel_caderousse_silent"
    },
    {
      id: "c5_67b", act: 5, type: "BEAT", stage: "bg_balcony_grief", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 归途梅扬林荫道", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "老父几乎气息奄奄",
      text: "爱德蒙的几位挚友，则一路扶着几乎气息奄奄的老父亲返回梅扬林荫道。",
      covers: ["F05_19"], sourceIdx: 4
    },

    /* ==================== ACT 6: 旧港权谋交易、代理船长与小舟登船 ==================== */
    {
      id: "c5_68", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 马赛旧港码头", pov: "船东视角",
      speaker: "morrel", emotion: "anxious", tone: "赴维尔福处探信途中追上二人，难以置信",
      text: "我亲爱的唐格拉尔，你简直难以相信吧！我正要去向代理国王检察官维尔福打探消息。",
      covers: ["F05_20"], sourceIdx: 5
    },
    {
      id: "c5_69", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 波利卡尔叔叔", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "fawn", tone: "贴耳压低嗓音，故作忠肝义胆",
      text: "您知道我早觉厄尔巴岛抛锚可疑，却绝未对旁人提半字——因令叔波利卡尔曾仕前朝，恐连累您啊！",
      subtext: {
        label: "掀开面具 · 拿船东软肋献忠的权谋毒术",
        text: "莫雷尔因叔叔波利卡尔·莫雷尔曾仕拿破仑旧朝且不讳言，本就遭城中猜忌；唐格拉尔故意点破这层隐忧以示“替您遮丑”，瞬间博得船东深厚信赖。"
      },
      covers: ["F05_20"], sourceIdx: 5,
      unlockNote: "note_policar_morrel"
    },
    {
      id: "c5_70", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 恩义反讽", pov: "船东视角",
      speaker: "morrel", emotion: "neutral", tone: "大为感动，拍肩吐露旧事",
      text: "你真忠厚！先前拟定爱德蒙任船长时，我特意问他愿不愿留用你——他大度得很呢！",
      covers: ["F05_20"], sourceIdx: 5
    },
    {
      id: "c5_71", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 恩义反讽", pov: "船东视角",
      speaker: "morrel", emotion: "neutral", tone: "转述爱德蒙宽厚肺腑之言",
      text: "他坦言有桩旧事自忖曾得罪你，但只要是船东信赖之人，他也定会器重优先留用。",
      callback: {
        fromLabel: "呼应 · 第一章第5幕",
        title: "爱德蒙不计前嫌的宽厚回应",
        quote: "“但论账目唐格拉尔无可挑剔。无论当船长还是大副，我都会敬重船东信任的人！”",
        note: "仅仅一天前在法老号甲板上，爱德蒙还坦荡替唐格拉尔说话；如今恩将仇报的唐格拉尔闻言，竟只冷冷挤出一句“伪君子”。"
      },
      covers: ["F05_20"], sourceIdx: 5
    },
    {
      id: "c5_72", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 恩义反讽", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "venom", tone: "喉间冷冷咕哝，毫不领情",
      text: "（低语）真是伪君子！",
      covers: ["F05_20"], sourceIdx: 5
    },
    {
      id: "c5_72b", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 恩义反讽", pov: "暗流视角：卡德鲁斯",
      speaker: "caderousse", emotion: "sneer", tone: "脱口叹息，心生愧意",
      text: "可怜的唐泰斯！谁也不能否认，他真是个心胸磊落的高尚小伙子。",
      covers: ["F05_20"], sourceIdx: 5
    },
    {
      id: "c5_73", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 顺势请缨", pov: "船东视角",
      speaker: "morrel", emotion: "anxious", tone: "话锋一转，忧虑商船无人统领",
      text: "可眼下这艘法老号群龙无首、没了船长，在这段空档里该怎么办呢？",
      covers: ["F05_21"], sourceIdx: 5
    },
    {
      id: "c5_74", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 顺势请缨", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "fawn", tone: "垂眸躬身，步步紧逼核心目标",
      text: "船三个月不出港，在下全凭差遣——待他获释，咱俩只需各自归位，对您岂不最省事？",
      covers: ["F05_21"], sourceIdx: 5
    },
    {
      id: "c5_75", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 代理船长到手", pov: "船东视角",
      speaker: "morrel", emotion: "neutral", tone: "解忧握手，正式授权",
      text: "多谢你！我正式授权你暂代法老号船长兼理卸货——私人不幸绝不能耽误商行正事。",
      covers: ["F05_21"], sourceIdx: 5
    },
    {
      id: "c5_76", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 司法宫与维尔福", pov: "船东视角",
      speaker: "morrel", emotion: "anxious", tone: "动身赴司法宫，宽慰自己",
      text: "我去司法宫见维尔福说情，看能否探望。他虽是狂热保王党，终究也是活人，心肠不算坏。",
      covers: ["F05_21"], sourceIdx: 5
    },
    {
      id: "c5_77", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 司法宫与维尔福", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "venom", tone: "意味深长地补上一刀",
      text: "兴许吧——不过我听说维尔福先生颇具野心，这点对他而言可不大妙。",
      covers: ["F05_21"], sourceIdx: 5
    },
    {
      id: "c5_78", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 彻底甩锅", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "neutral", tone: "莫雷尔刚赴司法宫，立刻向裁缝彻底甩锅",
      text: "瞧见没？定是费尔南捡去寄了！幸好笔迹伪装过，我也不过误打误撞猜中了真相罢了。",
      covers: ["F05_22"], sourceIdx: 5
    },
    {
      id: "c5_79", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 封口令", pov: "暗流视角：唐格拉尔",
      speaker: "danglars", emotion: "venom", tone: "见裁缝忧惧招晦气，冷冷定调",
      text: "报应也该落真凶费尔南头上！咱俩只需严守沉默，对活人不吐半字，风暴绝伤不到咱！",
      covers: ["F05_22"], sourceIdx: 5
    },
    {
      id: "c5_80", act: 6, type: "BEAT", stage: "bg_port_bargain", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 阿门独行", pov: "暗流视角：卡德鲁斯",
      speaker: "caderousse", emotion: "sneer", tone: "挥手道别，频频摇头迈向梅扬林荫道",
      text: "阿门！……但愿真别给咱俩招来什么晦气才好……",
      covers: ["F05_22"], sourceIdx: 5
    },
    {
      id: "c5_81", act: 6, type: "DEDUCE", stage: "bg_port_bargain", cam: "cam-wide",
      location: "第五章终幕 · 跃舟登法老号", pov: "读者洞察",
      speaker: "danglars", emotion: "venom", tone: "嘴角含笑纵身跃入小舟，冷酷暗忖",
      text: "（暗忖）代理船长已到手，只要蠢裁缝闭嘴便是永久船长——他落入司法女神掌心，自会料理！",
      covers: ["F05_22"], sourceIdx: 5,
      deduce: {
        mode: "link",
        unlockRel: "rel_danglars_captain",
        eyebrow: "章末洞察推理 · 拆解趁乱篡位链",
        title: "红线连结：半日之内法老号如何易主？",
        desc: "点选左侧事件卡片，再点击右侧对应人物，用红线还原订婚宴骤变后短短几小时内的权力易手链：",
        clues: ["海关咖啡烟草烟雾弹", "借波利卡尔叔叔向船东表忠", "顺势请缨暂代法老号船长"],
        suspectOrder: [2, 0, 1],
        linkPairs: [
          {
            id: "p_commissary",
            tag: "依法拘捕",
            clueTitle: "率四名士兵破席宣读拘捕令",
            clueDesc: "冷面执行司法命令带走爱德蒙，绝不透露密报内情，骤然撕出权力真空",
            suspectName: "警务专员",
            suspectRole: "马赛司法执令官",
            avatarKey: "commissary_stern",
            wrongHint: "是谁带队踏入拉雷泽尔沃二楼大厅、依法押走新郎？"
          },
          {
            id: "p_danglars",
            tag: "烟雾篡位",
            clueTitle: "海关违禁品烟雾弹＋三个月暂代请缨",
            clueDesc: "先在残席威吓卡德鲁斯封口，再到码头顺势请缨接过法老号帅印",
            suspectName: "唐格拉尔",
            suspectRole: "新任代理船长",
            avatarKey: "danglars_fawn",
            wrongHint: "是谁在残席上编出咖啡烟草走私托词，又在码头顺手拿下了代理船长？"
          },
          {
            id: "p_morrel",
            tag: "政治顾忌",
            clueTitle: "忌惮波利卡尔叔叔往事与商号声誉",
            clueDesc: "唯恐牵涉厄尔巴岛风波连累商行，反倒对“忠心遮掩”的会计深信不疑",
            suspectName: "莫雷尔",
            suspectRole: "法老号船东",
            avatarKey: "morrel_anxious",
            wrongHint: "谁因忌惮家族的波拿巴旧嫌、急于稳定船队，亲手把帅印暂托给了唐格拉尔？"
          }
        ],
        successFeedback: "完全正确！从拉雷泽尔沃的烟雾弹与封口威吓，到旧港码头的贴耳表忠与“暂代卸货”，唐格拉尔没留丝毫把柄，不到半天便把爱德蒙的船长之位稳稳攥进自己掌心。",
        options: [
          {
            correct: false,
            label: "A. 唐格拉尔向莫雷尔坦白了匿名信来龙去脉，靠检举费尔南换来船长嘉奖",
            feedback: "不对！唐格拉尔至始至终矢口否认与匿名信有关，甚至向莫雷尔吹嘘自己连对厄尔巴岛的疑心都没告诉过任何人。"
          },
          {
            correct: true,
            label: "B. 先用海关违禁品与共犯威吓稳住宴厅与卡德鲁斯，再借波利卡尔叔叔的政治隐忧赢得莫雷尔死心信赖，顺势以“三个月暂代”名正言顺夺得代理船长帅印",
            feedback: "完全正确！从拉雷泽尔沃的烟雾弹与封口威吓，到旧港码头的贴耳表忠与“暂代卸货”，唐格拉尔没留丝毫把柄，不到半天便把爱德蒙的船长之位稳稳攥进自己掌心。"
          },
          {
            correct: false,
            label: "C. 唐格拉尔买通了马赛警务专员，由官府直接下令把法老号交给他接管",
            feedback: "不对！警务专员只是依法执行拘捕令的冷面官吏，并不涉足商船人事；法老号代理船长一职，完全是唐格拉尔在旧港码头用精准话术从船东莫雷尔手里亲自拿下的。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_la_reserve_feast",
      title: "拉雷泽尔沃二楼名城金字窗与“海之果”",
      body: "拉雷泽尔沃（La Réserve）是19世纪马赛真实存在的老港南岸临海名馆，二楼大厅俯瞰海湾与圣尼古拉堡，窗楣金字题写法国各大名城。大仲马细致铺陈阿尔勒辣肠、赤甲龙虾、大明虾、海胆与被南法老饕赞胜过北方生蚝的鲜蛤（clovis，渔民感恩称为“海之果 / fruits of the sea”），尽显马赛海港醇厚鲜活的婚宴烟火气。"
    },
    {
      id: "note_1796_dandy",
      title: "1796年督政府绅士装与“卢森堡·杜伊勒里”记忆",
      body: "大仲马用充满历史沧桑的笔触描写老唐泰斯的喜装：闪光波纹绸礼服、抛光钢扣、英制绣花长袜、蓝白飘带三角帽与雕花手杖——那是1796年法国大革命恐怖时期刚结束、巴黎卢森堡花园与杜伊勒里花园重新向市民开放时的风雅装束。清贫老人把压箱底二十年的体面全都穿了出来，只为儿子的订婚宴。"
    },
    {
      id: "note_scarf_magistrate",
      title: "佩官方绶带的警务专员与“大理石像”之喻",
      body: "1815年波旁复辟王朝时期，马赛警务官员（magistrate wearing his official scarf）执行拘捕必斜佩官方绶带以象征王室与法律权威。船东莫雷尔明白“向佩绶带的官员求情犹如哀求大理石像”，但老唐泰斯的舐犊之情仍触动了执法官最后一点人性，以“船货申报疏漏”善意宽慰老人。"
    },
    {
      id: "note_levant_cotton",
      title: "地中海黎凡特棉货贸易：帕斯特雷与帕斯卡尔栈房",
      body: "19世纪初马赛是法国通往地中海东岸（黎凡特）棉花、咖啡与烟草贸易的核心港。唐格拉尔面对宾客质疑，随口报出亚历山大港帕斯特雷栈房（Pastret）与士麦那帕斯卡尔栈房（Pascal）的装货账目，既展示老练随船会计的专业威信，又成功把众人思路引向老唐泰斯那一小箱咖啡与烟草的“海关缉私”误会。"
    },
    {
      id: "note_bonapartist_terror",
      title: "1815年2月“波拿巴党派密探”的致命分量",
      body: "1815年2月25日正是拿破仑自厄尔巴岛秘密启航重返法国（2月26日）的前夜！马赛当时是法国保王势力最狂热的港口城市之一，“波拿巴党派密探（agent of the Bonapartist faction）”足以让满厅宾客魂飞魄散，也让莫雷尔、卡德鲁斯人人自危。"
    },
    {
      id: "note_policar_morrel",
      title: "波利卡尔·莫雷尔：复辟年代商人的政治软肋",
      body: "波旁王朝复辟后，凡亲属曾在拿破仑帝国任职的商人皆遭严密监视。船东莫雷尔的叔叔波利卡尔·莫雷尔曾仕前朝且性情耿直不讳言，这一家族软肋被唐格拉尔一眼看穿并精准用来卖好表忠，为自己撬开了暂代法老号船长的大门。"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段：拉雷泽尔沃盛筵、1796年绅士礼服与“海之果”",
      cn: "朝阳将浪花染成红宝石光网，拉雷泽尔沃二楼大厅窗楣金字题写法国名城、木质长阳台提前一小时站满盛装船员。船东莫雷尔亲临引爆欢呼，重申爱德蒙接替勒克莱尔船长。迎亲队伍中老唐泰斯身着波纹绸钢扣礼服、英制绣花袜与蓝白丝带三角帽，宛如1796年卢森堡与杜伊勒里花园绅士；爱德蒙着商船礼服，梅塞苔丝明眸朱唇不遮面纱，费尔南殿后脸色惨白频望马赛。入席后梅塞苔丝请老父坐右、费尔南坐左，爱德蒙右莫雷尔、左唐格拉尔，席间传遍阿尔勒腊肠、龙虾、明虾、海胆与鲜蛤等“海之果”。",
      en: "The morning’s sun rose clear and resplendent, touching the foamy waves into a network of ruby-tinted light. The feast had been made ready on the second floor at La Réserve… The old man was attired in a suit of glistening watered silk, trimmed with steel buttons… Then they began to pass around the dusky, piquant, Arlesian sausages, and lobsters in their dazzling red cuirasses, prawns… the echinus… the clovis… styled by the grateful fishermen “fruits of the sea.”"
    },
    {
      act: 2, title: "第二段：“恶龙古堡”寓言、两点半急婚与三月二日大宴",
      cn: "老唐泰斯举黄玉色美酒打趣席间过静；爱德蒙坦言大喜沉重如悲，更畏惧幸福恰如童年魔幻宫殿，入口盘踞喷火恶龙与怪兽。卡德鲁斯笑称梅塞苔丝尚未过门，爱德蒙掏出怀表宣告承莫雷尔周旋买通免公示等待期，现已一点一刻，两点半马赛市长将在市政厅证婚。唐格拉尔发白追问，费尔南死攥餐刀柄发出沉重呻吟。爱德蒙又朗笑无产婚约又快又省，明早赴巴黎四去四返加一日办差，三月一日返马赛、三月二日摆真正大婚宴。厅角卡德鲁斯庆幸昨夜恶作剧未行，两点整梅塞苔丝银铃催行，全席欢呼起身。",
      en: "“Happiness is like the enchanted palaces we read of in our childhood, where fierce, fiery dragons defend the entrance and approach…” “’Tis true that Mercédès is not actually my wife; but,” added he, drawing out his watch, “in an hour and a half she will be.” … “At half-past two o’clock the Mayor of Marseilles will be waiting for us at the city hall.” … “Shall we not set forth?” asked the sweet, silvery voice of Mercédès; “two o’clock has just struck.”"
    },
    {
      act: 3, title: "第三段：三声叩门、佩绶带专员拘捕与醉梦初醒",
      cn: "费尔南痉挛跌坐窗椅，楼梯骤响军靴声与刀剑铿锵，三声叩门后佩官方绶带的马赛警务专员率一名班长与四名持枪士兵踏入大厅，亮出拘捕令以法律名义逮捕爱德蒙·唐泰斯，并答案由无可奉告、俟初审告知。莫雷尔深知向佩绶带官员求情犹如哀求大理石像；老唐泰斯涕泪哀求竟打动铁面官员，温言安慰多半是船货健康或货值登记疏漏。卡德鲁斯不见费尔南，昨夜记忆豁然清醒，当面拆穿唐格拉尔“没撕信只扔角落”；爱德蒙则镇定与众人握手道别。",
      en: "Three blows were struck upon the panel of the door… “I demand admittance,” said a loud voice outside the room, “in the name of the law!” … “Edmond Dantès,” replied the magistrate, “I arrest you in the name of the law!” … “No, you did not!” answered Caderousse, “you merely threw it by—I saw it lying in a corner.”"
    },
    {
      act: 4, title: "第四段：阳台诀别、颤手倒水与海关咖啡烟草烟雾弹",
      cn: "爱德蒙随专员与两名士兵登马车驶向马赛；梅塞苔丝冲上阳台伸臂哭喊“别了，最亲爱的爱德蒙！”，爱德蒙探身呼应“很快重逢”，马车消失在圣尼古拉堡拐角；莫雷尔急赴马赛打探。大厅死寂中老父与梅塞苔丝相拥痛哭，费尔南现身颤手倒水一饮而尽，落座紧挨半晕厥的梅塞苔丝时本能移椅。卡德鲁斯痛指费尔南，并反击唐格拉尔“空中射箭”诡辩。唐格拉尔借亚历山大港帕斯特雷栈房与士麦那帕斯卡尔栈房的棉货账目编造海关缉私烟雾弹，引出老唐泰斯咖啡烟草之说，梅塞苔丝却崩溃痛哭，费尔南吐出“希望”二字面容抽搐。",
      en: "“Adieu, adieu, dearest Edmond!” cried Mercédès, stretching out her arms to him from the balcony… “Good-bye, Mercédès—we shall soon meet again!” Then the vehicle disappeared round one of the turnings of Fort Saint Nicholas… Meanwhile Fernand made his appearance, poured out for himself a glass of water with a trembling hand… “You can, indeed, when the arrow lights point downward on somebody’s head.”"
    },
    {
      act: 5, title: "第五段：“波拿巴党派密探”惊雷与厄尔巴岛共犯威吓",
      cn: "阳台望风者呼喊莫雷尔归来，船东却面色惨白地宣布爱德蒙被控为“波拿巴党派密探”。梅塞苔丝发出绝望悲鸣，老唐泰斯瘫跌椅中。卡德鲁斯良心剧痛决意和盘托出，唐格拉尔一把攥紧其手臂冷酷威吓：船确实停靠厄尔巴岛且爱德蒙登岛一整日，一旦搜出密信，所有替他鸣冤者皆视同共犯！自私本能顷刻压倒良心，卡德鲁斯退缩提议“暂且观望”，随唐格拉尔抽身离开；费尔南重以保护者之姿护送梅塞苔丝回家，亲友扶几乎气息奄奄的老父回梅扬林荫道。",
      en: "“With being an agent of the Bonapartist faction!” … A despairing cry escaped the pale lips of Mercédès; the old man sank into a chair… “Be silent, you simpleton!” cried Danglars, grasping him by the arm… “will it not be taken for granted that all who uphold him are his accomplices?” … With the rapid instinct of selfishness… caution supplanted generosity."
    },
    {
      act: 6, title: "第六段：旧港权谋、代理船长与跃舟登法老号",
      cn: "逮捕风声传遍马赛，莫雷尔赴代理国王检察官维尔福处探信途中追上二人。唐格拉尔借船东叔叔波利卡尔·莫雷尔曾仕旧朝之隐忧卖好表忠；莫雷尔大为感动，转述爱德蒙曾宽厚承诺留用船东信赖之人，唐格拉尔暗骂“伪君子”。见法老号三个月不出港却群龙无首，唐格拉尔顺势请缨暂代船长兼理卸货并获莫雷尔正式授权；莫雷尔动身赴司法宫见维尔福，唐格拉尔意味深长补刀“听说他颇具野心”。随后唐格拉尔彻底把投信之责甩给费尔南并嘱死守沉默，卡德鲁斯念声“阿门”独行梅扬林荫道；唐格拉尔暗忖“代理船长已到手，落入司法女神掌心自会料理”，含笑跃入小舟划向法老号。",
      en: "“I fully authorize you at once to assume the command of the Pharaon, and look carefully to the unloading of her freight…” “Perhaps not,” replied Danglars; “but I hear that he is ambitious, and that’s rather against him.” … “So far, then,” said Danglars, mentally, “all has gone as I would have it. I am, temporarily, commander of the Pharaon… he is in the hands of Justice; and,” added he with a smile, “she will take her own.” So saying, he leaped into a boat, desiring to be rowed on board the Pharaon."
    }
  ],

  QA_PRESETS: [
    {
      q: "为什么爱德蒙在最幸福的订婚宴上反而说“幸福像恶龙守卫的魔幻宫殿”？",
      keywords: ["恶龙", "宫殿", "幸福", "害怕", "预感"],
      a: "这是大仲马极富悲剧反讽的笔法！爱德蒙十九岁便赢得船东赏识、即将升任船长又抱得挚爱美人，顺遂得连他自己都觉得“超出凡人应得之福”。他口中守在幸福宫殿入口的“喷火恶龙与百般怪兽”，其实此刻就坐在长桌两侧——脸白如鬼的费尔南、冷眼旁观的唐格拉尔，以及正迈上楼梯的武装士兵。"
    },
    {
      q: "老唐泰斯的盛装礼服为什么被比作“1796年的老派绅士”？",
      keywords: ["1796", "波纹绸", "三角帽", "老唐泰斯", "礼服"],
      a: "1796年法国正值大革命动荡后的督政府时期，巴黎卢森堡花园与杜伊勒里花园刚刚重新开放。清贫一生的老唐泰斯为了儿子订婚，把压箱底二十年前最体面的波纹绸钢扣礼服、英制绣花袜与蓝白丝带三角帽全穿了出来——这份竭尽全力的庄重，更衬得片刻后他瘫倒椅中、被气息奄奄扶回梅扬林荫道的惨痛。"
    },
    {
      q: "卡德鲁斯明明已当场揭穿“你没撕信”，为什么最后还是退缩保持沉默了？",
      keywords: ["卡德鲁斯", "沉默", "共犯", "为什么", "阿门"],
      a: "因为唐格拉尔精准掐住了他的七寸！卡德鲁斯虽有良心，却极度贪生怕死。当莫雷尔带回“波拿巴党派密探”这项谋逆重罪后，唐格拉尔立刻拿“法老号确实停靠厄尔巴岛”相逼，指出一旦搜出密信、凡出面鸣冤者一律算谋逆共犯——自私自保的本能顷刻便压倒了良知，令他念着“阿门”逃离现场。"
    },
    {
      q: "唐格拉尔在旧港街头提“波利卡尔·莫雷尔叔叔”有什么深意？",
      keywords: ["波利卡尔", "叔叔", "莫雷尔", "代理船长", "维尔福"],
      a: "高明到令人发指的心理攻防！莫雷尔的叔叔波利卡尔曾在拿破仑旧朝任职且不讳言，复辟年代城中本就猜忌莫雷尔家族。唐格拉尔故意低声说“我早疑厄尔巴岛停靠，却怕连累您和爱德蒙才对世人守口如瓶”——既提前堵死莫雷尔怀疑自己告密的可能，又卖足忠心，三言两语便顺理成章夺走了法老号代理船长帅印。"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c5_01": "./assets/ch05/audio/c5_01.m4a",
    "c5_02": "./assets/ch05/audio/c5_02.m4a",
    "c5_03": "./assets/ch05/audio/c5_03.m4a",
    "c5_04": "./assets/ch05/audio/c5_04.m4a",
    "c5_05": "./assets/ch05/audio/c5_05.m4a",
    "c5_06": "./assets/ch05/audio/c5_06.m4a",
    "c5_06b": "./assets/ch05/audio/c5_06b.m4a",
    "c5_07": "./assets/ch05/audio/c5_07.m4a",
    "c5_08": "./assets/ch05/audio/c5_08.m4a",
    "c5_09": "./assets/ch05/audio/c5_09.m4a",
    "c5_09b": "./assets/ch05/audio/c5_09b.m4a",
    "c5_10": "./assets/ch05/audio/c5_10.m4a",
    "c5_11": "./assets/ch05/audio/c5_11.m4a",
    "c5_12": "./assets/ch05/audio/c5_12.m4a",
    "c5_13": "./assets/ch05/audio/c5_13.m4a",
    "c5_14": "./assets/ch05/audio/c5_14.m4a",
    "c5_15": "./assets/ch05/audio/c5_15.m4a",
    "c5_16": "./assets/ch05/audio/c5_16.m4a",
    "c5_17": "./assets/ch05/audio/c5_17.m4a",
    "c5_18": "./assets/ch05/audio/c5_18.m4a",
    "c5_19": "./assets/ch05/audio/c5_19.m4a",
    "c5_20": "./assets/ch05/audio/c5_20.m4a",
    "c5_21": "./assets/ch05/audio/c5_21.m4a",
    "c5_22": "./assets/ch05/audio/c5_22.m4a",
    "c5_23": "./assets/ch05/audio/c5_23.m4a",
    "c5_24": "./assets/ch05/audio/c5_24.m4a",
    "c5_25": "./assets/ch05/audio/c5_25.m4a",
    "c5_26": "./assets/ch05/audio/c5_26.m4a",
    "c5_27": "./assets/ch05/audio/c5_27.m4a",
    "c5_28": "./assets/ch05/audio/c5_28.m4a",
    "c5_29": "./assets/ch05/audio/c5_29.m4a",
    "c5_30": "./assets/ch05/audio/c5_30.m4a",
    "c5_31": "./assets/ch05/audio/c5_31.m4a",
    "c5_31b": "./assets/ch05/audio/c5_31b.m4a",
    "c5_32": "./assets/ch05/audio/c5_32.m4a",
    "c5_33": "./assets/ch05/audio/c5_33.m4a",
    "c5_34": "./assets/ch05/audio/c5_34.m4a",
    "c5_35": "./assets/ch05/audio/c5_35.m4a",
    "c5_36": "./assets/ch05/audio/c5_36.m4a",
    "c5_37": "./assets/ch05/audio/c5_37.m4a",
    "c5_38": "./assets/ch05/audio/c5_38.m4a",
    "c5_39": "./assets/ch05/audio/c5_39.m4a",
    "c5_40": "./assets/ch05/audio/c5_40.m4a",
    "c5_40__e1_0": "./assets/ch05/audio/c5_40__e1_0.m4a",
    "c5_40__e1_1": "./assets/ch05/audio/c5_40__e1_1.m4a",
    "c5_40__e1_2": "./assets/ch05/audio/c5_40__e1_2.m4a",
    "c5_41": "./assets/ch05/audio/c5_41.m4a",
    "c5_42": "./assets/ch05/audio/c5_42.m4a",
    "c5_43": "./assets/ch05/audio/c5_43.m4a",
    "c5_44": "./assets/ch05/audio/c5_44.m4a",
    "c5_45": "./assets/ch05/audio/c5_45.m4a",
    "c5_46": "./assets/ch05/audio/c5_46.m4a",
    "c5_47": "./assets/ch05/audio/c5_47.m4a",
    "c5_48": "./assets/ch05/audio/c5_48.m4a",
    "c5_49": "./assets/ch05/audio/c5_49.m4a",
    "c5_50": "./assets/ch05/audio/c5_50.m4a",
    "c5_51": "./assets/ch05/audio/c5_51.m4a",
    "c5_53": "./assets/ch05/audio/c5_53.m4a",
    "c5_54": "./assets/ch05/audio/c5_54.m4a",
    "c5_55": "./assets/ch05/audio/c5_55.m4a",
    "c5_56": "./assets/ch05/audio/c5_56.m4a",
    "c5_57": "./assets/ch05/audio/c5_57.m4a",
    "c5_58": "./assets/ch05/audio/c5_58.m4a",
    "c5_59": "./assets/ch05/audio/c5_59.m4a",
    "c5_60": "./assets/ch05/audio/c5_60.m4a",
    "c5_61": "./assets/ch05/audio/c5_61.m4a",
    "c5_61b": "./assets/ch05/audio/c5_61b.m4a",
    "c5_61c": "./assets/ch05/audio/c5_61c.m4a",
    "c5_61d": "./assets/ch05/audio/c5_61d.m4a",
    "c5_61e": "./assets/ch05/audio/c5_61e.m4a",
    "c5_62": "./assets/ch05/audio/c5_62.m4a",
    "c5_63": "./assets/ch05/audio/c5_63.m4a",
    "c5_64": "./assets/ch05/audio/c5_64.m4a",
    "c5_65": "./assets/ch05/audio/c5_65.m4a",
    "c5_66": "./assets/ch05/audio/c5_66.m4a",
    "c5_66__e1_0": "./assets/ch05/audio/c5_66__e1_0.m4a",
    "c5_66__e1_1": "./assets/ch05/audio/c5_66__e1_1.m4a",
    "c5_66__e1_2": "./assets/ch05/audio/c5_66__e1_2.m4a",
    "c5_67": "./assets/ch05/audio/c5_67.m4a",
    "c5_67b": "./assets/ch05/audio/c5_67b.m4a",
    "c5_68": "./assets/ch05/audio/c5_68.m4a",
    "c5_69": "./assets/ch05/audio/c5_69.m4a",
    "c5_70": "./assets/ch05/audio/c5_70.m4a",
    "c5_71": "./assets/ch05/audio/c5_71.m4a",
    "c5_72": "./assets/ch05/audio/c5_72.m4a",
    "c5_72b": "./assets/ch05/audio/c5_72b.m4a",
    "c5_73": "./assets/ch05/audio/c5_73.m4a",
    "c5_74": "./assets/ch05/audio/c5_74.m4a",
    "c5_75": "./assets/ch05/audio/c5_75.m4a",
    "c5_76": "./assets/ch05/audio/c5_76.m4a",
    "c5_77": "./assets/ch05/audio/c5_77.m4a",
    "c5_78": "./assets/ch05/audio/c5_78.m4a",
    "c5_79": "./assets/ch05/audio/c5_79.m4a",
    "c5_80": "./assets/ch05/audio/c5_80.m4a",
    "c5_81": "./assets/ch05/audio/c5_81.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_danglars_captain",

  RELATION_GRAPH: {
    viewBox: "0 0 440 340",
    nodes: [
      { id: "edmond", x: 112, y: 78, r: 33, fill: "#1e2a38", stroke: "#d95b5b", strokeWidth: 2.2, name: "爱德蒙", nameSize: 12.5, nameColor: "#f7f0e2", sub: "19岁订婚新郎", subSize: 9.5, subColor: "#f2a4a4", subOffset: 12, states: [{ whenRel: "rel_bonapartist_charge", stroke: "#ff5f67", sub: "遭控政治密探" }, { whenRel: "rel_arrest_strike", stroke: "#e6b85c", sub: "喜宴突遭拘捕" }] },
      { id: "mercedes", x: 328, y: 78, r: 33, fill: "#142729", stroke: "#3ba89c", strokeWidth: 2.2, name: "梅塞苔丝", nameSize: 12.5, nameColor: "#f7f0e2", sub: "17岁订婚新娘", subSize: 9.5, subColor: "#7fd4c9", subOffset: 12, states: [{ whenRel: "rel_bonapartist_charge", sub: "绝望悲鸣新娘" }, { whenRel: "rel_arrest_strike", sub: "惊变失色新娘" }] },
      { id: "commissary", x: 220, y: 158, r: 32, fill: "#191f2a", stroke: "#7e8ea8", strokeWidth: 2, dash: "4 3", name: "警务专员", nameSize: 11.5, nameColor: "#f4ecdc", sub: "马赛王室官吏", subSize: 9.5, subColor: "#aebdd4", subOffset: 12, states: [{ whenRel: "rel_arrest_strike", stroke: "#e6b85c", dash: "", sub: "持令依法拿人" }] },
      { id: "morrel", x: 92, y: 264, r: 32, fill: "#261f14", stroke: "#d9a452", strokeWidth: 2, name: "莫雷尔", nameSize: 12, nameColor: "#f7f0e2", sub: "亲临赴宴船东", subSize: 9.5, subColor: "#ebd08c", subOffset: 12, states: [{ whenRel: "rel_danglars_captain", sub: "赴司法宫求情" }, { whenRel: "rel_bonapartist_charge", sub: "奔走探讯船东" }] },
      { id: "danglars", x: 220, y: 274, r: 34, fill: "#26181c", stroke: "#6b9e8d", strokeWidth: 2.2, name: "唐格拉尔", nameSize: 12.5, nameColor: "#f7f0e2", sub: "笑脸赴宴会计", subSize: 9.5, subColor: "#92c4b4", subOffset: 12, states: [{ whenRel: "rel_danglars_captain", stroke: "#ff5f67", sub: "代理船长篡位", subColor: "#ff9ea3" }, { whenRel: "rel_caderousse_silent", stroke: "#e05a60", sub: "威吓封口退场" }] },
      { id: "fernand", x: 350, y: 264, r: 32, fill: "#27141b", stroke: "#a8425c", strokeWidth: 2, name: "费尔南", nameSize: 12, nameColor: "#f7f0e2", sub: "阴郁尾随表哥", subSize: 9.5, subColor: "#eba0b2", subOffset: 12, states: [{ whenRel: "rel_caderousse_silent", sub: "趁虚护送归家" }, { whenRel: "rel_arrest_strike", sub: "悄然避席心虚" }] }
    ],
    edges: [
      {
        from: "edmond", to: "mercedes", stroke: "#3ba89c", strokeWidth: 2.2, dash: "",
        pill: { x: 162, y: 66, w: 116, fill: "#102022", stroke: "#3ba89c", strokeOpacity: 0.75, textColor: "#7fd4c9", fontSize: 10, label: "拉雷泽尔沃喜宴" },
        states: [
          { whenRel: "rel_bonapartist_charge", stroke: "#d95b5b", strokeWidth: 2.4, dash: "5 3", pill: { stroke: "#d95b5b", textColor: "#ff9ea3", label: "圣尼古拉堡生离" } },
          { whenRel: "rel_arrest_strike", stroke: "#e6b85c", strokeWidth: 2.2, dash: "5 3", pill: { stroke: "#e6b85c", textColor: "#ebd08c", label: "喜宴骤遭拆散" } }
        ]
      },
      {
        from: "commissary", to: "edmond", stroke: "#555d66", strokeWidth: 1.6, dash: "2 4",
        pill: { x: 108, y: 120, w: 108, fill: "#161a24", stroke: "#555d66", strokeOpacity: 0.6, textColor: "#8c96a6", fontSize: 10, label: "马赛暗流将至" },
        states: [
          { whenRel: "rel_bonapartist_charge", stroke: "#ff5f67", strokeWidth: 2.4, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "波拿巴党派密探" } },
          { whenRel: "rel_arrest_strike", stroke: "#e6b85c", strokeWidth: 2.1, dash: "4 3", pill: { stroke: "#e6b85c", textColor: "#ebd08c", label: "火漆王室拘捕令" } }
        ]
      },
      {
        from: "morrel", to: "edmond", stroke: "#d9a452", strokeWidth: 1.8, dash: "",
        pill: { x: 20, y: 170, w: 98, fill: "#1e1810", stroke: "#d9a452", strokeOpacity: 0.7, textColor: "#ebd08c", fontSize: 10, label: "力荐船长恩主" },
        states: [
          { whenRel: "rel_danglars_captain", stroke: "#d9a452", strokeWidth: 2.2, pill: { label: "赴司法宫营救" } },
          { whenRel: "rel_bonapartist_charge", stroke: "#d9a452", strokeWidth: 2.1, pill: { label: "进城探讯归来" } },
          { whenRel: "rel_arrest_strike", stroke: "#d9a452", strokeWidth: 2, pill: { label: "出面交涉恩主" } }
        ]
      },
      {
        from: "morrel", to: "danglars", stroke: "#6b9e8d", strokeWidth: 1.8, dash: "4 3",
        pill: { x: 96, y: 294, w: 112, fill: "#151e1c", stroke: "#6b9e8d", strokeOpacity: 0.7, textColor: "#92c4b4", fontSize: 10, label: "船东与随船会计" },
        states: [
          { whenRel: "rel_danglars_captain", stroke: "#ff5f67", strokeWidth: 2.8, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "正式授权代理船长" } }
        ]
      },
      {
        from: "danglars", to: "fernand", stroke: "#a8425c", strokeWidth: 1.8, dash: "4 4",
        pill: { x: 242, y: 294, w: 108, fill: "#241016", stroke: "#a8425c", strokeOpacity: 0.7, textColor: "#eba0b2", fontSize: 10, label: "花棚昨夜旧密谋" },
        states: [
          { whenRel: "rel_danglars_captain", stroke: "#ff5f67", strokeWidth: 2.4, dash: "6 3", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "独吞船长·嫁祸情敌" } },
          { whenRel: "rel_caderousse_silent", stroke: "#e05a60", strokeWidth: 2.1, dash: "5 3", pill: { stroke: "#e05a60", textColor: "#f4a2a6", label: "威吓封口·抽身退场" } }
        ]
      },
      {
        from: "fernand", to: "mercedes", stroke: "#a8425c", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 302, y: 170, w: 108, fill: "#231218", stroke: "#a8425c", strokeOpacity: 0.7, textColor: "#eba0b2", fontSize: 10, label: "称兄道妹刺心肺" },
        states: [
          { whenRel: "rel_caderousse_silent", stroke: "#e05a60", strokeWidth: 2.1, dash: "5 3", pill: { stroke: "#e05a60", textColor: "#ff9ea3", label: "心虚移椅·趁虚护归" } }
        ]
      }
    ]
  }
});
