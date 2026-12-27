/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第八章：伊夫堡
   基于 1846 年英文公版全译本（Project Gutenberg #1184, Chapter 8: The Château d’If）
   全章 20 条原子事实 100% 无损覆盖 · 零超前剧透
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch08",
  number: 8,
  shortLabel: "第八章",
  title: "伊夫堡",
  fullTitle: "第一卷 第八章：伊夫堡",
  cover: "./assets/ch08/bg_night_boat_dif.webp",
  sizeLabel: "2.2MB",
  summary: "铁槌三叩司法宫暗门，十九岁的爱德蒙仍笃信维尔福的获释诺言，直至深夜十点被四名持枪宪兵押上铁栅马车、送上驶出弗里乌尔外港的夜航小船。擦过灯火欢闹的拉雷泽尔沃与三百码外梅塞苔丝唯一亮灯的孤窗，迎面耸起乌黑断头台般的伊夫堡巨岩！纵海未遂被卡宾枪抵住太阳穴，他在湿冷石室彻夜立哭、痛悔轻信维尔福；听闻前任疯神父许诺一百万法郎换自由却被迁入地牢，又因百埃居带信遭拒抡凳相逼，终被下士与四名士兵押下十五级石阶，推入无尽漆黑的下层地牢。",
  castPreview: [
    { name: "爱德蒙", meta: "19岁阶下囚", src: "./assets/ch01/edmond_neutral.webp", border: "#d95b5b" },
    { name: "押解宪兵", meta: "持卡宾枪护卫", src: "./assets/ch08/gendarme_neutral.webp", border: "#6d88a8" },
    { name: "伊夫堡副狱卒", meta: "阴郁守门狱吏", src: "./assets/ch08/jailer_neutral.webp", border: "#8f816d" }
  ],
  nextChapterId: "ch09",
  nextChapterPreview: "第九章《订婚之夜》已上线：铁门轰然锁死，爱德蒙沉入十五级石阶下的漆黑地牢——而在灯火未熄的马赛城中，急奔圣梅朗府的维尔福、守在孤窗前的梅塞苔丝与暗处窃喜的构陷者们，正步入这个漫长而焦灼的订婚之夜……",
  endingTitle: "第八章终 · 十五级石阶之下",
  endingQuote: "“对；咱们得把疯子跟疯子关在一块儿。”",
  deduceSummary: "看清活埋逻辑：借政治黑牢彻底封死唯一活口",
  endingPlate: "bg_dif_cell_dungeon",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第八章《伊夫堡》全部 20 处原著关键情节：从司法宫阴森走廊铁槌三叩入狱、三月一日夜十点四名持枪宪兵提人登铁栅马车经检疫所下船出海，到过拉雷泽尔沃舞会欢笑与三百码外梅塞苔丝孤灯强忍未喊、初见乌黑巨岩伊夫堡惊呼纵海却被卡宾枪抵住太阳穴；再到被押入几乎地下的湿冷石室立哭彻夜、痛悔放弃托斯卡纳与西班牙语逃生良机，以及第三日因十苏进项逼出狱卒软语、听闻两年前许诺一百万法郎换自由的疯神父传说，直至开价百埃居带信遭拒抡凳相逼、被押下十五级石阶锁入无尽黑暗的下层地牢。",
  endingHighlights: [
    { label: "已收录关键线索", value: "审讯早已结束 · 三百码外孤灯 · 每日十苏进项 · 百万法郎疯神父传说" },
    { label: "核心演出与互动", value: "夜航伊夫堡勘查 · 收押签条亲检 · 潜台词透视 · 跨章伏笔回收" }
  ],
  defaultStage: "bg_night_boat_dif",
  defaultUnlockedChars: ["edmond", "gendarme"],
  defaultUnlockedNotes: ["note_accoules_palais"],
  defaultUnlockedRels: [],
  characterOrder: ["edmond", "gendarme", "jailer", "villefort", "mercedes", "father", "mad_abbe"],
  emotionSets: {
    edmond:   [["neutral","坦荡"],["serious","决绝"],["grief","悲愤"],["tears","泣痛"]],
    gendarme: [["neutral","冷肃"],["wry","讥嘲"],["stern","厉喝"]],
    jailer:   [["neutral","麻木"],["sullen","阴郁"],["alarmed","惊怒"]]
  },

  ASSETS: {
    edmond_neutral: "./assets/ch01/edmond_neutral.webp",
    edmond_serious: "./assets/ch01/edmond_serious.webp",
    edmond_grief: "./assets/ch01/edmond_grief.webp",
    edmond_tears: "./assets/ch01/edmond_tears.webp",
    gendarme_neutral: "./assets/ch08/gendarme_neutral.webp",
    gendarme_stern: "./assets/ch08/gendarme_stern.webp",
    gendarme_wry: "./assets/ch08/gendarme_wry.webp",
    jailer_neutral: "./assets/ch08/jailer_neutral.webp",
    jailer_sullen: "./assets/ch08/jailer_sullen.webp",
    jailer_alarmed: "./assets/ch08/jailer_alarmed.webp",
    bg_night_boat_dif: "./assets/ch08/bg_night_boat_dif.webp",
    cg_boat_carbine: "./assets/ch08/cg_boat_carbine.webp",
    bg_dif_cell_dungeon: "./assets/ch08/bg_dif_cell_dungeon.webp"
  },

  FACT_MANIFEST: [
    { id: "F08_01", act: 1, mode: "主线", label: "司法宫暗廊、阿库勒钟楼与铁槌三叩入狱", detail: "警务专员使眼色令两名宪兵一左一右夹押爱德蒙穿过司法宫阴森长廊，进入透过铁栅可望见阿库勒（Accoules）教堂钟楼的监狱；专员铁槌三叩铁栅小窗如砸心头，重门轰然合拢，污浊空气吞没了他。" },
    { id: "F08_02", act: 1, mode: "主线", label: "三月一日下午四点羁押与夜十点火把宪兵提人", detail: "下午四点（原著记作三月一日）被关进尚算整洁的铁栅囚室，爱德蒙仍信维尔福关切话语，黑暗中听觉敏锐、屡闻声奔门；晚十点绝望之际，门闩钥匙作响，两支火把照亮四名持马刀与卡宾枪的宪兵。" },
    { id: "F08_03", act: 1, mode: "主线", label: "奉代理检察官之命登铁栅马车驶抵检疫所", detail: "宪兵称奉代理检察官之命来接人，爱德蒙疑虑顿消、站到押解中央登上铁栅马车（警官坐车夫旁）；透过铁栅辨出马车穿凯塞里街、沿圣洛朗街与塔拉米斯街驶抵卫生检疫所（La Consigne）灯火处。" },
    { id: "F08_04", act: 1, mode: "主线", label: "滑膛枪夹道登舟、皮隆落链入弗里乌尔外港", detail: "卫兵室涌出十余名持滑膛枪士兵夹道；海关人员解链放船，爱德蒙被按坐船尾四宪兵之间、警官立船头，四名健壮桨手疾划冲向皮隆（Pilon），一声吆喝港链落下，小船驶入弗里乌尔（Frioul）外港。" },
    { id: "F08_05", act: 2, mode: "主线", label: "拉雷泽尔沃舞会欢笑与死人头岩、法罗湾航向", detail: "重吸清冽空气令爱德蒙短暂欣喜，旋即经过今晨订婚的拉雷泽尔沃酒馆——敞窗正飘出舞会喧笑，他合十仰天祈祷；小船过死人头岩（Tête de Mort）与法罗湾（Anse du Pharo）绕向炮台，宪兵以“上峰严禁解释”噤口。" },
    { id: "F08_06", act: 2, mode: "主线", label: "未戴手铐自慰与笃信维尔福焚信诺言", detail: "见未戴手铐且船小难远航，爱德蒙揣测或许放逐偏远海岸；更暗慰自己温和的代理检察官曾叮嘱“只要绝口不提诺瓦蒂埃便无虞”，还当面烧毁了唯一罪证密信。" },
    { id: "F08_07", act: 2, mode: "主线+勘查", label: "拉托诺灯塔、加泰罗尼亚海角与三百码外梅塞苔丝孤灯", detail: "甩开右侧矗立灯塔的拉托诺岛（Ile Ratonneau）驶过加泰罗尼亚海角，全村唯梅塞苔丝闺房亮着一点孤灯、距他不到三百码；他恍见海滩纤影却被自尊勒住未喊，怕被卫兵当作疯子，直至高地遮住灯光。" },
    { id: "F08_08", act: 2, mode: "主线+勘查", label: "收桨扬帆外海、基督徒军人起誓恳问去处", detail: "桨手收桨扬帆借风驶入外海，爱德蒙握紧近旁宪兵之手、以基督徒与军人名义自报“唐泰斯船长”起誓听天由命恳问去处；同伴点头默许后，宪兵连连惊诧马赛海员怎会不知，令他“抬头看看周围”。" },
    { id: "F08_09", act: 2, mode: "主线+勘查", label: "百码外乌黑巨岩：三百年传说阴森要塞伊夫堡", detail: "爱德蒙起身前望，不到一百码外赫然耸立乌黑狰狞巨岩——三百多年来催生无数阴森传说的幽暗要塞伊夫堡盘踞其上，落在他眼中宛如罪犯望见断头台。" },
    { id: "F08_10", act: 3, mode: "主线", label: "政治犯要塞惊呼与“所有程序全都走完了”", detail: "爱德蒙惊呼伊夫堡只关政治犯、追问有无治安官或法官；宪兵冷笑答“只有典狱长、驻军、看守与厚实石墙”，更断然点破“所有程序全都走完了，审讯早已结束”，令维尔福诺言彻底粉碎。" },
    { id: "F08_11", act: 3, mode: "选择+主线", label: "纵身扑舷投海未遂、单膝顶胸与卡宾枪抵太阳穴", detail: "爱德蒙猛然纵身扑向船舷企图投海，双脚刚离船底便被四条铁臂摁倒舱底；宪兵单膝死顶胸口讥其海员信誉，举卡宾枪冰冷枪口直抵太阳穴警告“头一道军令已破例，第二道绝不违抗，再动便轰碎脑袋”。" },
    { id: "F08_12", act: 3, mode: "主线", label: "暂抑寻死之念、小船猛撞石岸系缆泊船", detail: "爱德蒙一度闪过反抗寻死之念，但念及维尔福诺言且不甘窝囊死于宪兵枪下，咬牙绞手僵立不动；小船猛撞石岸，水手跃岸拉动滑轮缆绳吱呀系泊，航程告终。" },
    { id: "F08_13", act: 4, mode: "主线", label: "扯领拖登石阶、铁门落锁与高墙庭院哨兵", detail: "卫兵揪臂扯领拖爱德蒙登上要塞大门石阶，警官端上刺刀滑膛枪断后；他如坠噩梦隔雾穿过铁门、未回望那片绝望大海，在高墙庭院听着哨兵整齐脚步与枪管寒光，干等十余分钟方闻移交命令。" },
    { id: "F08_14", act: 4, mode: "主线", label: "衣衫褴褛阴郁副狱卒、渗泪湿壁与提灯砰锁", detail: "衣衫褴褛、面色阴郁的副狱卒领他入近乎地下的光秃湿冷石室，木凳油灯映照仿佛浸透泪水的石壁；狱卒丢下“典狱长已睡，明日兴许换房，面包清水干稻草都在这儿”，未等他看清便提灯关门离去。" },
    { id: "F08_15", act: 4, mode: "主线", label: "彻夜立哭未眠、连答“我不知道”与执意求见典狱长", detail: "爱德蒙僵立黑暗彻夜未眠、双眼哭肿；次晨微明狱卒奉命将其留置原室，拍肩询问睡否饿否，他麻木连答“我不知道”，只执拗要求“我要见典狱长”；狱卒耸肩锁门离去，他扑地痛哭诘问苍天何罪。" },
    { id: "F08_16", act: 4, mode: "主线", label: "困兽踱步痛悔：好水性、双语逃生路与轻信维尔福", detail: "他粒米未进如困兽狂躁踱步，噬心痛悔押送途中竟有十来次纵海凭好水性逃上热那亚或西班牙商船之机——自己通晓托斯卡纳意大利语与卡斯蒂利亚西班牙语，本可接父与梅塞苔丝团聚，全因轻信维尔福诺言活埋于此。" },
    { id: "F08_17", act: 5, mode: "主线", label: "违背狱规、断食求死与每名囚犯日值十苏进项", detail: "次晨狱卒再至，称求见典狱长违背狱规，只许掏钱加菜、看书与放风；爱德蒙一概拒绝，面对断食威胁更冷言“正好活活饿死”。狱卒惦记每名囚犯日值十苏（ten sous）进项，语气顿时放缓。" },
    { id: "F08_18", act: 5, mode: "主线+证物", label: "偶遇漫长、半月发疯警告与两年前百万法郎疯神父", detail: "狱卒改口称老实放风兴许一个月、半年或一年能碰上典狱长，更警告钻牛角尖不出半月必疯——举前任住客为例：一位神父因整天向典狱长许诺一百万法郎换自由活活逼疯，两年前已被关进下层地牢。" },
    { id: "F08_19", act: 6, mode: "主线", label: "开价一百埃居求带两行字给梅塞苔丝、年薪两千法郎遭拒", detail: "爱德蒙自言眼下未疯，开价一百埃居（三百法郎）请狱卒进马赛城寻加泰罗尼亚村的梅塞苔丝递上两行字；狱卒算计不愿为三百法郎冒丢掉年值两千法郎差事的风险，一口回绝。" },
    { id: "F08_20", act: 6, mode: "选择+主线+推理", label: "抡起木凳威胁砸头、“疯子跟疯子关一起”与十五级石阶入地牢", detail: "爱德蒙寒声威胁改日躲门后拿木凳砸碎其脑袋并举凳挥舞；狱卒惊退称他跟那位神父一样疯了，假意敷衍禀报典狱长，旋即带下士与四名士兵折返，喝令“把疯子跟疯子关在一块儿”，押他走下十五级石阶推入无尽黑暗的下层地牢。" }
  ],

  ENTITIES: {
    edmond: {
      kind: "char", name: "爱德蒙·唐泰斯", en: "Edmond Dantès",
      tier: "核心主角 · 19岁阶下囚", meta: "男 · 19岁 · 法老号大副（深夜密押入狱）",
      portrait: "edmond_neutral", aliases: ["爱德蒙·唐泰斯", "唐泰斯船长", "爱德蒙", "唐泰斯"],
      bioByAct: [
        { minAct: 1, bio: "19岁的法老号大副。下午四点被关进司法宫相连监狱，仍深信代理检察官维尔福的温和诺言；晚十点见四名宪兵自称奉维尔福之命来接，竟坦然登上铁栅马车与离港小船。", rel: "浑然不觉大难临头、仍信维尔福善意的19岁青年" },
        { minAct: 2, bio: "夜航小船擦过拉雷泽尔沃与三百码外梅塞苔丝的孤灯，他凭自尊死死忍住未喊；直到抬头看见百码外断头台般耸立的黑岩伊夫堡，整颗心瞬间坠入冰窟。", rel: "在孤灯与黑岩之间骤然醒悟的惊骇囚徒" },
        { minAct: 3, bio: "听闻“审讯早已结束”后猛然纵身扑向船舷企图投海，却被四名宪兵摁回舱底、太阳穴顶上冰冷卡宾枪口；既不甘窝囊丧命小船，唯咬牙绞手任船靠岸。", rel: "纵海搏命未遂、怒火焚心的阶下囚" },
        { minAct: 4, bio: "被锁进几乎地下的湿冷石室后站立彻夜未眠、双眼哭肿；痛悔途中放弃十余次凭好水性及托斯卡纳语、卡斯蒂利亚语逃生之机，一切只因轻信了维尔福的谎言。", rel: "彻夜痛悔轻信维尔福、困兽般挣扎的囚徒" },
        { minAct: 6, bio: "开价一百埃居托狱卒给梅塞苔丝带两行字遭拒，悲愤交加抡起木凳威胁砸碎狱卒脑袋；旋即被视作疯子，由下士与四士兵押下十五级石阶推入漆黑地牢，距彻底发疯仅一步之遥。", rel: "被贴上疯子标签、打入十五级石阶下地牢的绝望青年" }
      ]
    },
    gendarme: {
      kind: "char", name: "押解宪兵", en: "The Gendarme",
      tier: "铁血执法兵 · 密押护卫", meta: "男 · 约38岁 · 马赛宪兵队持卡宾枪卫兵",
      portrait: "gendarme_neutral", aliases: ["押解宪兵", "宪兵"],
      bioByAct: [
        { minAct: 1, bio: "深夜十点持马刀与卡宾枪进入司法宫监狱提人的四名宪兵之一，严守缄口军令，押送爱德蒙乘铁栅马车至检疫所登船离港。", rel: "奉命严密押解、口风极紧的马赛宪兵" },
        { minAct: 2, bio: "小船驶入外海后，经同伴眼色默许才破例打破头一道缄口军令，惊诧地喝令身为马赛海员的爱德蒙抬头辨认百码外的伊夫堡巨岩。", rel: "破例点破去处、冷眼嘲弄囚徒天真的宪兵" },
        { minAct: 3, bio: "点破“所有程序全都走完了”，并在爱德蒙纵身投海瞬间眼疾手快与同伴将其摁倒，单膝死顶胸口、举卡宾枪直抵太阳穴，厉声宣称第二道军令绝不违抗。", rel: "铁腕制伏爱德蒙、枪口直抵其太阳穴的铁血卫兵" }
      ]
    },
    jailer: {
      kind: "char", name: "伊夫堡副狱卒", en: "The Under-Jailer",
      tier: "要塞守门吏 · 阴郁狱卒", meta: "男 · 约45岁 · 伊夫堡衣衫褴褛的副狱卒",
      portrait: "jailer_neutral", aliases: ["副狱卒", "狱卒"],
      bioByAct: [
        { minAct: 4, bio: "伊夫堡衣衫褴褛、面色阴郁的副狱卒。深夜将爱德蒙丢进湿冷石室，放下粗糙面包、清水与稻草便提灯砰然锁门；次晨对爱德蒙求见典狱长的哀求只是冷漠耸肩。", rel: "麻木冷漠、司空见惯绝望哀嚎的要塞副狱卒" },
        { minAct: 5, bio: "算盘精明的底薪狱吏：一听爱德蒙宁愿饿死，顾念每名囚犯日值十苏进项立刻放缓语气；随口搬出两年前许诺一百万法郎换自由而发疯的前任神父警示爱德蒙。", rel: "惦记每日十苏进项、透露疯神父旧事的精明狱卒" },
        { minAct: 6, bio: "绝不肯为一百埃居（三百法郎）冒丢掉年值两千法郎差事之险；见爱德蒙抡起木凳威吓，嘴上敷衍“去禀报典狱长”，转身便领下士与四士兵将其按“疯子”押入下层地牢。", rel: "冷酷反制、亲手将爱德蒙打入十五级石阶下地牢的狱卒" }
      ]
    },
    villefort: {
      kind: "char", name: "热拉尔·德·维尔福", en: "Gérard de Villefort",
      tier: "幕后推手 · 代理国王检察官", meta: "男 · 27岁 · 马赛代理国王检察官",
      portrait: null, badge: "⚖", aliases: ["代理检察官大人", "代理检察官", "德·维尔福先生", "德·维尔福", "维尔福"],
      bioByAct: [
        { minAct: 1, bio: "爱德蒙在司法宫囚室与夜航小船前半程始终深信不疑的“恩人”。他温言哄骗爱德蒙只要绝口不提诺瓦蒂埃便无虞，实则已在书房附耳密令警探深夜将人秘密押离马赛。", rel: "用温言与焚信骗局把爱德蒙秘密押离马赛的幕后主使" },
        { minAct: 3, bio: "宪兵一句“所有程序全都走完了，审讯早已结束”，彻底撕碎了这位代理检察官的温雅伪装——他直接跳过一切公开审理，将唯一活口押进了专关政治犯的海上黑牢伊夫堡。", rel: "跳过一切审理、密令将活口送入伊夫堡的冷血司法官" },
        { minAct: 4, bio: "直到卡宾枪顶上太阳穴、铁门轰然落锁，爱德蒙才痛彻心扉地明白：自己之所以错失十余次跳海逃生良机、落到活埋地步，全因轻信了维尔福那句温柔诺言。", rel: "令爱德蒙噬心痛悔的虚伪司法官" }
      ]
    },
    mercedes: {
      kind: "char", name: "梅塞苔丝", en: "Mercédès",
      tier: "爱德蒙未婚妻", meta: "女 · 17岁 · 加泰罗尼亚海角孤灯守夜人",
      portrait: null, badge: "🌹", aliases: ["梅塞苔丝"],
      bioByAct: [
        { minAct: 2, bio: "夜航小船经过加泰罗尼亚海角时，整个渔村唯有她的闺房还亮着一点孤灯，与爱德蒙相隔不到三百码；爱德蒙却因自尊怕被卫兵笑作疯子而强忍未喊，眼睁睁看着高地遮灭灯光。", rel: "三百码外独守孤灯却不知爱人擦身而过的未婚妻" },
        { minAct: 6, bio: "爱德蒙身陷湿冷石室后最放不下的牵挂，他愿掏出一百埃居只求狱卒进马赛城替她捎去两行字报平安，却遭狱卒一口回绝。", rel: "令爱德蒙愿倾囊传信、却音讯断绝的挚爱" }
      ]
    },
    father: {
      kind: "char", name: "路易·唐泰斯", en: "Old Dantès",
      tier: "爱德蒙之父", meta: "男 · 64岁 · 梅扬林荫道清贫老父",
      portrait: null, badge: "🕯", aliases: ["父亲"],
      bioByAct: [
        { minAct: 4, bio: "爱德蒙在湿冷石室狂躁踱步时与梅塞苔丝并列心头的最深牵挂——他痛悔若早跳海逃往西班牙或意大利，本可接年迈父亲与未婚妻前去团聚，如今却生死音讯全无。", rel: "让高墙内的爱德蒙生死牵挂的清贫老父" }
      ]
    },
    mad_abbe: {
      kind: "char", name: "前任住客", en: "The Previous Abbé",
      tier: "牢房前任住客", meta: "曾羁押于此石室的神秘前任",
      portrait: null, badge: "⛓", aliases: ["一位神父", "那位神父", "神父"],
      bioByAct: [
        { minAct: 5, bio: "据伊夫堡副狱卒亲口所述，爱德蒙此刻栖身的这间地下石室从前曾关押过一位神父；他因整天向典狱长许诺一百万法郎换取自由被视作发疯，两年前已从此室迁押至更深的下层地牢。", rel: "因“百万法郎换自由”被迁往下层地牢的神秘前任" }
      ]
    },
    chateau_dif_lore: {
      kind: "lore", name: "伊夫堡要塞", en: "Château d’If",
      tier: "马赛外海国家监狱", meta: "马赛外海黑岩孤礁要塞",
      portrait: null, badge: "🏰", aliases: ["伊夫堡"],
      bioByAct: [
        { minAct: 2, bio: "矗立于马赛外海弗里乌尔群岛乌黑狰狞巨岩之上的阴森要塞，三百多年来催生了无数骇人传说，落在骤然望见它的爱德蒙眼中宛如罪犯望见断头台。", rel: "令马赛人闻风丧胆的断头台般黑岩要塞" },
        { minAct: 3, bio: "专事关押政治重犯的国家黑牢——里头没有治安官也没有法官，只有一名典狱长、一队驻军、几个看守与厚实坚固的石墙。", rel: "没有法庭与法官、唯余厚墙与驻军的海上政治牢狱" },
        { minAct: 6, bio: "除近乎地下的湿冷石室外，向下走过十五级石阶更有暗无天日的下层地牢，专门用来收押不服管束或被判定发疯的重犯。", rel: "吞噬爱德蒙自由与理智的深渊地牢" }
      ]
    },
    marseille_night_route: {
      kind: "lore", name: "马赛深夜秘押水陆路线", en: "Night Transfer Route",
      tier: "1815年马赛实景地理", meta: "1815年马赛老城至外海水陆地标",
      portrait: null, badge: "🗺", aliases: ["司法宫", "阿库勒", "凯塞里街", "圣洛朗街", "塔拉米斯街", "卫生检疫所", "检疫所", "皮隆", "弗里乌尔", "拉雷泽尔沃", "死人头岩", "法罗湾", "拉托诺岛", "加泰罗尼亚海角", "加泰罗尼亚村"],
      bioByAct: [
        { minAct: 1, bio: "维尔福密令下的绝密水陆押送路线：自毗邻阿库勒教堂钟楼的司法宫监狱出发，乘铁栅马车穿凯塞里街、圣洛朗街、塔拉米斯街抵旧港口卫生检疫所（La Consigne），登小船经皮隆落链出海入弗里乌尔海域。", rel: "环环相扣、绝不容囚犯外泄行踪的深夜密押路线" },
        { minAct: 2, bio: "离港后小船先掠过灯火欢闹的拉雷泽尔沃酒馆，绕过死人头岩与法罗湾炮台，将矗立灯塔的拉托诺岛甩在右侧，紧贴加泰罗尼亚海角驶向外海。", rel: "步步远离故土与挚爱的夜间海路" }
      ]
    },
    ten_sous_crowns: {
      kind: "lore", name: "1815年伊夫堡狱政货币账", en: "1815 Prison Economy & Currency",
      tier: "1815年法国狱政账本", meta: "法国十进制法郎制 · 苏与埃居",
      portrait: null, badge: "🪙", aliases: ["十苏", "一百万法郎", "一百埃居", "三百法郎", "两千法郎"],
      bioByAct: [
        { minAct: 5, bio: "1815年法国货币换算中，1法郎合20苏，每名囚犯每天为狱卒带来10苏（半法郎）固定进项，这正是狱卒听见爱德蒙甘愿饿死立刻软化语气的原因；而前任神父口中“一百万法郎”在狱卒听来纯属疯话。", rel: "撬动阴郁狱卒态度骤变的小钱与骇人天价" },
        { minAct: 6, bio: "1815年一埃居（crown）合3法郎，爱德蒙愿付的100埃居即300法郎；可狱卒的要塞差事一年值2000法郎，这笔冷冰冰的账断送了爱德蒙向梅塞苔丝报信的最后希望。", rel: "断送带信希望的冰冷金钱账" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral: "从容", serious: "决绝", grief: "悲愤", tears: "泣痛",
    stern: "厉喝", wry: "讥嘲", sullen: "阴郁", alarmed: "惊怒"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "独立叙事声优 · 1815年马赛与伊夫堡", tier: "独立旁白",
      gender: "male", age: "沉稳中低音", ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，以深沉克制的海风夜调勾勒黑岩压顶与铁门落锁"
    },
    edmond: {
      name: "爱德蒙·唐泰斯", role: "19岁 · 阶下囚", tier: "专属声优",
      gender: "male", age: "清亮坦荡青年男声", ring: "ring-edmond", entityId: "edmond",
      defaultPitch: 1.12, defaultRate: 1.06,
      sampleLine: "我不是去那儿坐牢的！那儿只关押政治犯！我没犯过任何罪！",
      voiceNote: "沿用第一章以来固定主角声线，由轻信镇定骤转惊怒、痛哭与濒狂"
    },
    gendarme: {
      name: "押解宪兵", role: "38岁 · 马赛持枪宪兵", tier: "专属声优",
      gender: "male", age: "粗粝冷硬军汉男声", ring: "ring-narrator", ringColor: "#6d88a8", entityId: "gendarme",
      defaultPitch: 0.86, defaultRate: 0.98,
      sampleLine: "头一道军令我已破例违抗，第二道我绝不违抗；敢再动一下，我就一枪轰碎你的脑袋！",
      voiceNote: "低沉干脆的职业军人腔，带着几分冷硬讥嘲与铁血威慑"
    },
    jailer: {
      name: "伊夫堡副狱卒", role: "45岁 · 阴郁守门狱吏", tier: "专属声优",
      gender: "male", age: "沙哑阴郁市侩男声", ring: "ring-danglars", ringColor: "#8f816d", entityId: "jailer",
      defaultPitch: 0.82, defaultRate: 0.90,
      sampleLine: "眼下面包、清水和干稻草都在这儿，囚犯还能指望什么呢？晚安。",
      voiceNote: "迟缓阴沉的老油条嗓音，听见断食骤变精明，受威吓则惊怒反扑"
    }
  },

  STAGE_ANCHORS: {
    bg_night_boat_dif: {
      chars: {
        edmond: { x: 42, y: 69, w: 34, h: 42, label: "船尾凝望黑岩的爱德蒙" },
        gendarme: { x: 68, y: 67, w: 30, h: 44, label: "手握卡宾枪的押解宪兵" }
      },
      props: [
        { id: "chateau_dif", x: 54, y: 31, w: 42, h: 28, label: "百码外乌黑巨岩上的伊夫堡", keywords: ["伊夫堡", "巨岩", "断头台", "要塞", "弗里乌尔", "皮隆", "死人头岩", "法罗湾"] },
        { id: "ratonneau_light", x: 84, y: 35, w: 12, h: 12, label: "右侧拉托诺岛灯塔", keywords: ["拉托诺", "灯塔", "拉雷泽尔沃", "检疫所", "卫生检疫所"] },
        { id: "mercedes_light", x: 94, y: 37, w: 10, h: 10, label: "三百码外梅塞苔丝闺房孤灯", keywords: ["孤灯", "梅塞苔丝", "加泰罗尼亚", "三百码", "高地"] },
        { id: "lateen_sail", x: 22, y: 30, w: 28, h: 40, label: "借风疾驰的三角船帆", keywords: ["风帆", "扬帆", "外海", "桨手", "马车", "铁链"] },
        { id: "boat_lantern", x: 47, y: 86, w: 12, h: 16, label: "船中昏黄防风提灯", keywords: ["火把", "司法宫", "阿库勒", "囚室", "手铐", "维尔福", "诺瓦蒂埃"] }
      ]
    },
    cg_boat_carbine: {
      chars: {
        edmond: { x: 35, y: 73, w: 48, h: 44, label: "被死摁舱底的爱德蒙" },
        gendarme: { x: 56, y: 55, w: 36, h: 48, label: "单膝顶胸举枪的宪兵" }
      },
      props: [
        { id: "carbine_muzzle", x: 48, y: 52, w: 30, h: 14, label: "直抵太阳穴的卡宾枪口", keywords: ["卡宾枪", "枪口", "太阳穴", "脑袋", "军令", "四条铁臂"] },
        { id: "fortress_steps", x: 68, y: 26, w: 46, h: 32, label: "伊夫堡石岸码头与要塞石阶", keywords: ["伊夫堡", "石阶", "大门", "政治犯", "石墙", "典狱长", "审讯"] },
        { id: "mooring_rope", x: 86, y: 49, w: 24, h: 24, label: "吱呀穿过滑轮的泊船缆绳", keywords: ["缆绳", "滑轮", "石岸", "泊船", "靠岸", "码头"] }
      ]
    },
    bg_dif_cell_dungeon: {
      chars: {
        edmond: { x: 32, y: 60, w: 34, h: 56, label: "悲愤绝望的爱德蒙" },
        jailer: { x: 74, y: 60, w: 34, h: 60, label: "衣衫褴褛的阴郁副狱卒" }
      },
      props: [
        { id: "wooden_stool", x: 38, y: 74, w: 20, h: 18, label: "险些砸头的粗糙木凳", keywords: ["木凳", "凳", "砸碎", "挥舞", "百埃居", "一百埃居", "三百法郎"] },
        { id: "bread_water_straw", x: 14, y: 72, w: 24, h: 22, label: "干面包、清水罐与墙角稻草", keywords: ["面包", "清水", "稻草", "饿死", "十苏", "加菜", "粒米未进"] },
        { id: "barred_slit", x: 21, y: 23, w: 18, h: 18, label: "渗泪湿壁上的窄小铁窗", keywords: ["铁门", "湿冷", "石壁", "庭院", "哨兵", "水性", "意大利语", "西班牙语", "梅塞苔丝", "维尔福"] },
        { id: "oil_lamp", x: 85, y: 36, w: 12, h: 16, label: "副狱卒高提的昏暗油灯", keywords: ["油灯", "典狱长", "神父", "一百万", "狱规", "放风"] },
        { id: "dungeon_steps", x: 87, y: 63, w: 14, h: 22, label: "通往下层漆黑地牢的十五级石阶", keywords: ["地牢", "十五级", "石阶", "下士", "疯子", "无尽黑暗"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "司法宫暗廊 · 深夜出海" },
    { id: 2, label: "第二幕", title: "孤灯三百码 · 黑岩伊夫堡" },
    { id: 3, label: "第三幕", title: "纵海未遂 · 枪抵太阳穴" },
    { id: 4, label: "第四幕", title: "湿冷石室 · 痛悔轻信" },
    { id: 5, label: "第五幕", title: "十苏进项 · 百万法郎疯神父" },
    { id: 6, label: "第六幕", title: "百埃居遭拒 · 十五级地牢" }
  ],

  SCRIPT: [
    /* ==================== ACT 1: 司法宫暗廊、三月一日夜十点火把提人、检疫所登舟离港 ==================== */
    {
      id: "c8_01", act: 1, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 下午四点 · 司法宫阴森长廊", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "铁门轰然合拢，纯净空气骤变污浊",
      text: "两名宪兵夹押爱德蒙穿过司法宫暗廊，望见阿库勒钟楼；专员铁槌三叩铁栅小窗，重门轰然落锁。",
      covers: ["F08_01"], sourceIdx: 0
    },
    {
      id: "c8_02", act: 1, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 傍晚至夜十点 · 铁栅囚室", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "黑暗放大了脚步声，也消磨着最后企盼",
      text: "三月一日下午四点他被关进铁栅囚室，仍信维尔福关切之言；黑夜降临，屡闻细响奔门却又颓然坐回。",
      covers: ["F08_02"], sourceIdx: 0,
      unlockChars: ["villefort"]
    },
    {
      id: "c8_03", act: 1, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 晚十点 · 火把与马刀寒光", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "门闩吱呀，橡木门豁然敞开",
      text: "晚十点绝望之际，钥匙转动、橡木门敞开；两支火把骤然照亮四名宪兵手中寒光闪闪的马刀与卡宾枪。",
      covers: ["F08_02"], sourceIdx: 0
    },
    {
      id: "c8_04", act: 1, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 晚十点 · 奉谁之命", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "neutral", tone: "止住脚步，满怀希冀开口发问",
      text: "你们是来接我的吗？是奉代理检察官大人之命？",
      covers: ["F08_02", "F08_03"], sourceIdx: 0
    },
    {
      id: "c8_05", act: 1, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 晚十点 · 简短应答", pov: "宪兵视角",
      speaker: "gendarme", emotion: "neutral", tone: "语调冷硬，不置可否",
      text: "是的，我想是吧。门外停着马车，是接你的——上车！",
      covers: ["F08_03"], sourceIdx: 0
    },
    {
      id: "c8_06", act: 1, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 铁栅马车穿街赴港", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "深信来自维尔福，浑不知从一牢换一牢",
      text: "深信他们来自维尔福，爱德蒙登上警官押车的铁栅马车，经凯塞里街、圣洛朗街与塔拉米斯街抵检疫所。",
      covers: ["F08_03"], sourceIdx: 0
    },
    {
      id: "c8_07", act: 1, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 卫生检疫所码头", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "见十余名持滑膛枪士兵涌出卫兵室，暗自惊疑",
      text: "（暗忖）卫生检疫所灯火通明，十余名士兵端着滑膛枪列队夹道——这么大阵仗，难道全为我一人？",
      covers: ["F08_04"], sourceIdx: 0
    },
    {
      id: "c8_08", act: 1, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 皮隆落链驶入弗里乌尔外港", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "港链应声坠落，彻底离开马赛内港",
      text: "海关人员解链放舟，四宪兵夹坐船尾、警官立船头；四桨手疾划冲向皮隆，港链落下驶入弗里乌尔外港。",
      covers: ["F08_04"], sourceIdx: 0
    },

    /* ==================== ACT 2: 拉雷泽尔沃舞会、梅塞苔丝孤灯三百码、初见黑岩伊夫堡 ==================== */
    {
      id: "c8_09", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 掠过拉雷泽尔沃酒馆", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "清冽空气唤起自由感，旋即被昔日欢笑刺心",
      text: "重吸清冽夜风令爱德蒙心头一喜，旋即长叹：今晨订婚的拉雷泽尔沃敞窗飘出舞会欢笑，他合十仰天祈祷。",
      callback: {
        fromLabel: "呼应 · 第五章第1幕",
        title: "同一座拉雷泽尔沃二楼大厅的订婚喜宴",
        quote: "“清晨朝阳把翻涌浪花点染成红宝石光网，订婚宴就设在拉雷泽尔沃二楼宽敞大厅。”",
        note: "白昼还在二楼欢宴候娶佳人，入夜竟戴罪乘舟擦窗而过——窗内别人舞会正酣，咫尺之间已是天壤之别。"
      },
      covers: ["F08_05"], sourceIdx: 1
    },
    {
      id: "c8_10", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 死人头岩与法罗湾", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "绕过炮台的诡异航向，令海员满腹狐疑",
      text: "小船驶过死人头岩，正经法罗湾准备绕过炮台——这反常航向令老练海员爱德蒙百思不得其解。",
      covers: ["F08_05"], sourceIdx: 1
    },
    {
      id: "c8_11", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 初次追问去处", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "按捺不住疑惑，出声相询",
      text: "你们究竟要把我带到哪儿去？",
      covers: ["F08_05"], sourceIdx: 1
    },
    {
      id: "c8_12", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 严禁解释", pov: "宪兵视角",
      speaker: "gendarme", emotion: "neutral", tone: "公事公办，滴水不漏",
      text: "你很快就会知道了。上峰严禁我们向你作任何解释。",
      subtext: {
        label: "掀开面具 · 爱德蒙的致命误判",
        text: "受过纪律熏陶的爱德蒙立刻住了口，反倒拿未戴手铐、船小不能远航来宽慰自己——以为最多只是放逐到偏远海岸，丝毫未疑这艘小船的终点根本近在马赛外海！"
      },
      covers: ["F08_05", "F08_06"], sourceIdx: 1
    },
    {
      id: "c8_13", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 笃信维尔福焚信之诺", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "neutral", tone: "摸着未遭捆绑的双手，自我宽慰",
      text: "（暗忖）没给我戴手铐是个好兆头——维尔福还当面烧了密信，叮嘱只要不提诺瓦蒂埃便万事无忧！",
      callback: {
        fromLabel: "呼应 · 第七章第6幕",
        title: "壁炉焚信后的温柔陷阱",
        quote: "“你看，信已成灰，世上唯你我知其存在；倘若有人盘问，只管大胆矢口否认，你便得救了！”",
        note: "直到押送小船已滑出马赛外港，爱德蒙仍把维尔福毁灭自家罪证的冷血举动，当作护佑自己脱险的铁证。"
      },
      covers: ["F08_06"], sourceIdx: 1
    },
    {
      id: "c8_14", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 拉托诺灯塔与加泰罗尼亚海角", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "三百码距离，全村唯余一盏不眠孤灯",
      text: "甩开右侧拉托诺岛灯塔驶过加泰罗尼亚海角，全村唯梅塞苔丝闺房亮着一点孤灯，离他竟不到三百码！",
      covers: ["F08_07"], sourceIdx: 1,
      unlockChars: ["mercedes"]
    },
    {
      id: "c8_15", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 自尊勒住呼喊", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "高地遮灭灯光，桨手悄然收桨扬帆",
      text: "他恍见海滩纤影，却因自尊怕卫兵笑作疯子而死死忍住未喊；高地渐遮孤灯，桨手已收桨扬帆直入外海。",
      subtext: {
        label: "掀开面具 · 擦肩而过的三百码",
        text: "只要爱德蒙此刻放声大喊，整个渔村唯一醒着的梅塞苔丝定能听见——可十九岁船长的体面自尊勒住了他的喉咙；当高地吞没那点微光，他与陆上人间就此阴阳相隔。"
      },
      callback: {
        fromLabel: "呼应 · 第五章第4幕",
        title: "囚车转过圣尼古拉堡前的遥遥呼喊",
        quote: "“再见，梅塞苔丝——咱们很快就会重逢！”",
        note: "白昼在阳台下他尚敢高声许诺很快重逢；夜海三百码外，孤灯犹亮，他却连一声呼唤都咽进了夜风。"
      },
      covers: ["F08_07", "F08_08"], sourceIdx: 1
    },
    {
      id: "c8_16", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 以基督徒与军人之名起誓", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "克制屈辱握住近旁宪兵之手，诚挚恳求",
      text: "老兄，我以基督徒与军人之名恳求你！我是法兰西忠良唐泰斯船长，告知去处我以荣誉起誓乖乖认命！",
      covers: ["F08_08"], sourceIdx: 1
    },
    {
      id: "c8_18", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 不可置信的反问", pov: "宪兵视角",
      speaker: "gendarme", emotion: "wry", tone: "同伴默许后冷眼打量，颇感荒唐",
      text: "你土生土长在马赛，又是个海员，居然一点儿也没猜到自己正往哪儿去？",
      covers: ["F08_08"], sourceIdx: 1
    },
    {
      id: "c8_19", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 军令与十分钟真相", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "焦灼恳求，自言插翅难飞",
      text: "我以荣誉发誓半点儿不知！军令总没禁止你告诉我十分钟后必将亲眼看见的事吧？我插翅难飞！",
      covers: ["F08_08"], sourceIdx: 1
    },
    {
      id: "c8_20", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 抬头看看周围", pov: "宪兵视角",
      speaker: "gendarme", emotion: "wry", tone: "下巴一扬，指向漆黑船头前方",
      text: "除非你是瞎子，或压根没出过马赛港——既然真不知道，那就抬头看看周围吧！",
      covers: ["F08_08", "F08_09"], sourceIdx: 1
    },
    {
      id: "c8_21", act: 2, type: "BEAT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 断头台般的伊夫堡", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "乌黑巨岩扑面压来，如临断头台",
      text: "爱德蒙起身前望，不到百码外乌黑巨岩耸立——三百年阴森传说盘踞的伊夫堡，宛如罪犯眼前的断头台。",
      covers: ["F08_09"], sourceIdx: 1,
      unlockNote: "note_chateau_dif",
      unlockRel: "rel_dif_revealed"
    },
    {
      id: "c8_17", act: 2, type: "INSPECT", stage: "bg_night_boat_dif", cam: "cam-wide",
      location: "1815.3.1 深夜 · 弗里乌尔夜海四处关键坐标", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "黑岩巨塞近在百码之内，夜航尽头一览无余",
      text: "黑岩巨塞已逼近百码之内。请点击画面中四处坐标，回看这趟夜航的起点与尽头。",
      sourceIdx: 1,
      hotspots: [
        {
          id: "hs_c8_dif", x: 54, y: 31,
          tag: "黑岩要塞", title: "伊夫堡 · 断头台般的巨岩",
          body: "盘踞在乌黑狰狞巨岩上的阴森国家监狱，距小船已不到一百码——三百多年来催生了无数骇人传说，此刻宛如断头台般逼近眼前。",
          quote: "“只见不到一百码开外，赫然耸立起那座乌黑狰狞的巨岩——伊夫堡就盘踞其上。这座三百多年来催生了无数阴森传说的幽暗要塞，落在唐泰斯眼中简直宛如罪犯望见断头台一般。”",
          unlockClue: "百码外耸起三百年黑岩要塞伊夫堡",
          covers: ["F08_09"]
        },
        {
          id: "hs_c8_mercedes", x: 90, y: 37,
          tag: "三百码孤灯", title: "加泰罗尼亚海角 · 唯一未眠之窗",
          body: "整个渔村早已沉入梦乡，唯独梅塞苔丝的闺房仍亮着一点孤灯；相距不过三百码，爱德蒙却被自尊勒住喉咙，终未喊出口。",
          quote: "“全村唯有一点灯光亮着；唐泰斯一眼认出那光亮来自梅塞苔丝的闺房。整个渔村唯有梅塞苔丝一人仍醒着。”",
          unlockClue: "三百码外梅塞苔丝独守孤灯",
          covers: ["F08_07"]
        },
        {
          id: "hs_c8_ratonneau", x: 82, y: 35,
          tag: "拉托诺灯塔", title: "拉托诺岛灯塔 · 离港坐标",
          body: "矗立着灯塔的拉托诺岛已被甩在右侧，小船绕过法罗湾炮台与加泰罗尼亚海角，彻底告别了马赛内港。",
          quote: "“他们把矗立着灯塔的拉托诺岛（Ile Ratonneau）甩在了右侧，此刻正驶过加泰罗尼亚海角（Point des Catalans）对面。”",
          unlockClue: "绕过拉托诺灯塔驶离内港",
          covers: ["F08_07"]
        },
        {
          id: "hs_c8_sail", x: 22, y: 30,
          tag: "扬帆外海", title: "收桨扬帆 · 乘风直奔绝境",
          body: "趁爱德蒙凝望孤灯出神之际，四名桨手悄然收起船桨、扯起三角帆，借着夜风将小船径直推向外海绝境。",
          quote: "“趁他出神之际，桨手已收起船桨、扬起风帆；小船正乘风破浪疾驰。”",
          unlockClue: "趁其出神收桨扬帆直驶外海",
          covers: ["F08_08"]
        }
      ]
    },

    /* ==================== ACT 3: 审讯早已结束、纵海未遂、卡宾枪抵太阳穴、撞岸系缆 ==================== */
    {
      id: "c8_22", act: 3, type: "BEAT", stage: "cg_boat_carbine", cam: "cam-wide",
      location: "1815.3.1 深夜 · 失声惊呼", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "骇然失声，难以置信连连质问",
      text: "伊夫堡？！咱们去那儿干什么？那儿只关押政治犯！我没犯过罪——里头有治安官还是法官吗？",
      covers: ["F08_10"], sourceIdx: 2
    },
    {
      id: "c8_23", act: 3, type: "BEAT", stage: "cg_boat_carbine", cam: "cam-wide",
      location: "1815.3.1 深夜 · 只有厚实石墙", pov: "宪兵视角",
      speaker: "gendarme", emotion: "wry", tone: "冷冷一笑，逐字击碎幻想",
      text: "那儿只有典狱长、驻军、看守和厚实石墙！别装出惊愕模样，倒像拿我的好心开涮似的。",
      covers: ["F08_10"], sourceIdx: 2
    },
    {
      id: "c8_24", act: 3, type: "BEAT", stage: "cg_boat_carbine", cam: "cam-wide",
      location: "1815.3.1 深夜 · 捏碎手骨的绝望追问", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "死死攥紧宪兵之手，几乎要捏碎",
      text: "这么说他们是押我去伊夫堡坐牢？！不经审理，不走任何司法程序？！",
      covers: ["F08_10"], sourceIdx: 2
    },
    {
      id: "c8_25", act: 3, type: "BEAT", stage: "cg_boat_carbine", cam: "cam-wide",
      location: "1815.3.1 深夜 · 审讯早已结束", pov: "宪兵视角",
      speaker: "gendarme", emotion: "stern", tone: "甩手呵斥，道出最冰冷的现实",
      text: "多半如此，用不着捏得这么狠！所有程序全都走完了，审讯早已结束。",
      covers: ["F08_10"], sourceIdx: 2
    },
    {
      id: "c8_26", act: 3, type: "BEAT", stage: "cg_boat_carbine", cam: "cam-wide",
      location: "1815.3.1 深夜 · 诺言粉碎", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "双目赤红，声音骤然紧绷",
      text: "就这样——罔顾德·维尔福先生的诺言？！",
      covers: ["F08_10"], sourceIdx: 2
    },
    {
      id: "c8_27", act: 3, type: "ECHO_CHOICE", stage: "cg_boat_carbine", cam: "cam-wide",
      location: "1815.3.1 深夜 · 船舷最后一搏", pov: "爱德蒙视角",
      speaker: "gendarme", emotion: "stern", tone: "敏锐察觉异动，大喝呼援",
      text: "我管不着德·维尔福许过什么诺，只知押你去伊夫堡——喂，你想干什么？弟兄们，救命！",
      covers: ["F08_11"], sourceIdx: 2,
      choice: {
        eyebrow: "命运回响 · 纵海搏命抑或屈从认命",
        title: "“审讯早已结束”如惊雷劈顶，伊夫堡石岸已近在咫尺——你会扑向船舷纵身入海，还是强压怒火留在舱内？",
        desc: "身为马赛闻名的游泳健将，船舷外便是墨黑地中海。体验原著中孤注一掷的扑海瞬间，或推演留在舱内申辩的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】猛然纵身扑向船舷企图投海，拼死一搏",
            sub: "双脚刚离船底便被四条铁臂摁回舱底，卡宾枪口冷冰冰抵住太阳穴",
            covers: ["F08_11"]
          },
          {
            isCanon: false,
            label: "【假如推演】强摁怒火不动，苦求宪兵抵岸后代向典狱长呈明冤情",
            sub: "试探对奉命噤口的铁血卫兵诉诸法理，能否改变靠岸命运",
            echoBeats: [
              { speaker: "edmond", emotion: "grief", text: "我不逃！但我恳求你上岸后告诉典狱长，德·维尔福大人亲口许诺今晚查明便放我回家！" },
              { speaker: "gendarme", emotion: "wry", text: "别犯傻了小子，典狱长只认签封押票，不认囚犯嘴里的交情；老实坐着还能少吃几下枪托。" },
              { speaker: "narrator", emotion: "neutral", text: "——回响收束：正史里十九岁的血性不容束手，爱德蒙本能扑向船舷，却瞬间落入铁臂与枪口之下。" }
            ]
          }
        ]
      }
    },
    {
      id: "c8_28", act: 3, type: "BEAT", stage: "cg_boat_carbine", cam: "cam-wide",
      location: "1815.3.1 深夜 · 四条铁臂摁回舱底", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "电光石火，血性扑海瞬间受挫",
      text: "爱德蒙猛然纵身扑向船舷企图投海，双脚刚离船底便被四条铁臂死死摁回舱底，暴怒咒骂不止。",
      covers: ["F08_11"], sourceIdx: 2
    },
    {
      id: "c8_29", act: 3, type: "BEAT", stage: "cg_boat_carbine", cam: "cam-wide",
      location: "1815.3.1 深夜 · 单膝顶胸举枪相抵", pov: "宪兵视角",
      speaker: "gendarme", emotion: "stern", tone: "单膝死顶其胸口，怒斥违诺",
      text: "好啊，这就是你所谓海员的信誉！往后再去轻信满口甜言蜜语的体面老爷吧！",
      covers: ["F08_11"], sourceIdx: 2
    },
    {
      id: "c8_30", act: 3, type: "BEAT", stage: "cg_boat_carbine", cam: "cam-wide",
      location: "1815.3.1 深夜 · 卡宾枪口抵太阳穴", pov: "宪兵视角",
      speaker: "gendarme", emotion: "stern", tone: "冰冷枪口直抵太阳穴，杀意森然",
      text: "头一道军令我已破例违抗，第二道我绝不违抗；只要你敢再动一下，我就一枪轰碎你的脑袋！",
      covers: ["F08_11"], sourceIdx: 2,
      unlockRel: "rel_carbine_truth"
    },
    {
      id: "c8_31", act: 3, type: "BEAT", stage: "cg_boat_carbine", cam: "cam-wide",
      location: "1815.3.1 深夜 · 咬牙绞手暂抑寻死", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "生死一线，不甘窝囊死于小船枪下",
      text: "爱德蒙闪过拼死一搏之念，可又想起维尔福诺言、更不甘窝囊死于宪兵枪下，唯咬牙绞手僵立不动。",
      covers: ["F08_12"], sourceIdx: 2
    },
    {
      id: "c8_32", act: 3, type: "BEAT", stage: "cg_boat_carbine", cam: "cam-wide",
      location: "1815.3.1 深夜 · 猛撞石岸缆绳吱呀", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "滑轮刺耳吱呀，海上航程彻底终结",
      text: "小船轰然撞靠石岸，水手纵身跃岸，缆绳穿过滑轮发出刺耳吱呀声——正在系缆泊船，航程告终。",
      covers: ["F08_12"], sourceIdx: 2
    },

    /* ==================== ACT 4: 扯领登阶、湿冷石室、彻夜立哭与痛悔双语逃生良机 ==================== */
    {
      id: "c8_33", act: 4, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.1 深夜 · 拖登要塞大门石阶", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "刺刀在后，如堕噩梦浓雾",
      text: "卫兵揪臂扯领拖他登上要塞石阶，端刺刀滑膛枪的警官紧随；他如隔浓雾穿过铁门，竟未回望大海。",
      covers: ["F08_13"], sourceIdx: 3
    },
    {
      id: "c8_34", act: 4, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.1 深夜 · 高墙庭院移交", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "高墙哨兵脚步整齐，干等十余分钟",
      text: "高墙庭院里哨兵脚步沉重、灯下枪管闪寒光；干等十多分钟后命令下达，一名声音喝令带人入牢房。",
      covers: ["F08_13"], sourceIdx: 3,
      unlockChars: ["jailer"]
    },
    {
      id: "c8_35", act: 4, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.1 深夜 · 近乎地下的渗泪石室", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "木凳油灯微明，石壁仿佛浸透泪水",
      text: "衣衫褴褛、面色阴郁的副狱卒领他入近乎地下的湿冷石室，木凳油灯幽幽映出仿佛浸透泪水的光秃石壁。",
      covers: ["F08_14"], sourceIdx: 3
    },
    {
      id: "c8_36", act: 4, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.1 深夜 · 面包、清水与稻草", pov: "狱卒视角",
      speaker: "jailer", emotion: "sullen", tone: "冷漠机械，话音未落便伸手提灯",
      text: "这就是你今晚的房间。典狱长已睡，明天兴许换屋子；面包、清水和干稻草都在这儿——晚安。",
      covers: ["F08_14"], sourceIdx: 3
    },
    {
      id: "c8_37", act: 4, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.2 破晓 · 彻夜立哭未眠", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "提灯砰门，彻夜寒寂",
      text: "未等爱德蒙看清稻草与水罐便提灯砰然锁门；次晨微明狱卒奉命留他原室，惊见他站哭彻夜、双眼红肿。",
      covers: ["F08_14", "F08_15"], sourceIdx: 3
    },
    {
      id: "c8_38", act: 4, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.2 清晨 · 拍肩惊醒", pov: "狱卒视角",
      speaker: "jailer", emotion: "neutral", tone: "拍肩见他猛然一惊，愣愣发问",
      text: "你没睡觉？饿了吗？你需要什么吗？",
      covers: ["F08_15"], sourceIdx: 3
    },
    {
      id: "c8_39", act: 4, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.2 清晨 · 唯有一念", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "tears", tone: "先麻木连答不知，随即执拗咬牙",
      text: "我不知道……睡没睡、饿不饿我都不知道！我要见典狱长！",
      covers: ["F08_15"], sourceIdx: 3
    },
    {
      id: "c8_40", act: 4, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.2 白昼 · 扑地痛哭诘问苍天", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "狱卒耸肩锁门，强撑的堤坝轰然决口",
      text: "狱卒耸耸肩转身锁门；爱德蒙朝门伸手却撞上铁板，积压情绪彻底决堤，扑地痛哭诘问苍天究竟何罪！",
      covers: ["F08_15"], sourceIdx: 3
    },
    {
      id: "c8_41", act: 4, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.2 昼夜 · 困兽狂躁痛悔", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "粒米未进，一个念头如毒蛇啃噬心肺",
      text: "他粒米未进、如笼中困兽踱步：押送途中明明有十来次跳海良机，凭他闻名遐迩的好水性早该游回岸边！",
      covers: ["F08_16"], sourceIdx: 3,
      unlockChars: ["father"]
    },
    {
      id: "c8_42", act: 4, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.2 深夜 · 痛悔轻信维尔福", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "愤然倒在稻草堆上，几近发狂",
      text: "我意大利语如托斯卡纳人，西班牙语如卡斯蒂利亚人！本可搭热那亚或西班牙船接走父亲与梅塞苔丝！",
      covers: ["F08_16"], sourceIdx: 3
    },
    {
      id: "c8_43", act: 4, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.2 深夜 · 活埋全因轻信", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "拳砸稻草，悔恨彻骨",
      text: "如今却被活埋进固若金汤的伊夫堡，不知父亲与梅塞苔丝死活——全只因我轻信了维尔福的诺言！",
      covers: ["F08_16"], sourceIdx: 3
    },

    /* ==================== ACT 5: 狱规回绝、十苏进项软化、百万法郎疯神父传说 ==================== */
    {
      id: "c8_44", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 次日再访", pov: "狱卒视角",
      speaker: "jailer", emotion: "neutral", tone: "同一时辰推门而入，略带敷衍打量",
      text: "怎么样，今天明白事理些了吗？振作点儿，有什么我能替你效劳的吗？",
      covers: ["F08_17"], sourceIdx: 4
    },
    {
      id: "c8_45", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 执拗重申", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "先一言不发，旋即固执吐出同一句话",
      text: "我要见典狱长。",
      covers: ["F08_17"], sourceIdx: 4
    },
    {
      id: "c8_46", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 狱规禁提", pov: "狱卒视角",
      speaker: "jailer", emotion: "sullen", tone: "冷脸顶回，搬出要塞成规",
      text: "早说过不可能！触犯狱规，连提都不许提——只许掏钱吃好饭菜、看书，还有出去放风散步。",
      covers: ["F08_17"], sourceIdx: 4
    },
    {
      id: "c8_47", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 一概不要", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "斩钉截铁，寸步不让",
      text: "我不要看书，饭菜我知足，也不想放风；我只要见典狱长！",
      covers: ["F08_17"], sourceIdx: 4
    },
    {
      id: "c8_48", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 断食威吓与一心求死", pov: "狱卒视角",
      speaker: "jailer", emotion: "alarmed", tone: "被磨得不耐烦，冷声威吓",
      text: "你再拿这句话烦我，我就不再给你送饭吃了！",
      covers: ["F08_17"], sourceIdx: 4
    },
    {
      id: "c8_49", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 活活饿死", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "语气平淡死寂，真有一心求死之意",
      text: "那正好——你不送饭，我就活活饿死，仅此而已。",
      subtext: {
        label: "掀开面具 · 每名囚犯每日值十苏进项",
        text: "狱卒之所以瞬间收起凶相、口气大为缓和，绝非动了恻隐之心——按伊夫堡账目，每多活一名囚犯，狱卒每天就能多拿十苏（半法郎）津贴！囚犯真饿死了，他的外快也就断了。"
      },
      covers: ["F08_17"], sourceIdx: 4,
      unlockNote: "note_prison_economy",
      unlockRel: "rel_ten_sous"
    },
    {
      id: "c8_50", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 十苏进项换来的软语", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "掂量每日十苏油水，狱卒顿时放低声调",
      text: "狱卒听出他真有一心求死之意；念及每名囚犯每天值十苏进项，口气顿时缓和下来。",
      covers: ["F08_17"], sourceIdx: 4
    },
    {
      id: "c8_51", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 遥遥无期的偶遇", pov: "狱卒视角",
      speaker: "jailer", emotion: "neutral", tone: "假意安抚，却把期限拉向无底洞",
      text: "老实规矩往后放风，总有一天会碰上典狱长——兴许一个月、半年，或一年，搭不搭理看他心情。",
      covers: ["F08_18"], sourceIdx: 4
    },
    {
      id: "c8_52", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 半月发疯警告", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "焦灼欲裂，岂能等上一年",
      text: "太久了！我要立刻见他！",
      covers: ["F08_18"], sourceIdx: 4
    },
    {
      id: "c8_53", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 百万法郎疯神父旧事", pov: "狱卒视角",
      speaker: "jailer", emotion: "sullen", tone: "撇嘴摇头，顺口吐露这间石室的前任旧事",
      text: "别钻牛角尖，半月准疯！先前住这屋的一位神父，整天许诺一百万法郎换自由，活活逼疯了！",
      covers: ["F08_18"], sourceIdx: 4
    },
    {
      id: "c8_54", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 追问神父下落", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "心头一震，追问那位前任去向",
      text: "他搬出这间屋子多久了？这么说他获释了？",
      covers: ["F08_18"], sourceIdx: 4
    },
    {
      id: "c8_55", act: 5, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 迁入下层地牢", pov: "狱卒视角",
      speaker: "jailer", emotion: "sullen", tone: "冷哼一声，指尖朝阴冷石板下一指",
      text: "两年了。获释？没有——他被关进下层地牢了！",
      covers: ["F08_18"], sourceIdx: 4,
      unlockChars: ["mad_abbe"],
      unlockRel: "rel_mad_abbe"
    },
    {
      id: "c8_56", act: 5, type: "DOCUMENT_INSPECT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 伊夫堡石室收押签条亲检", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "冷冰冰的狱政账目，锁死所有申诉缝隙",
      text: "从夜海押票到石室移监记录，这座国家黑牢的规矩字字噬心。请点查三处要害，看清爱德蒙所陷绝境。",
      covers: ["F08_10", "F08_17", "F08_18"], sourceIdx: 4,
      document: {
        eyebrow: "✉️ 证物亲检 · 1815年3月伊夫堡收押备忘与石室旧档",
        title: "伊夫堡石室收押签条 × 狱卒值班备忘",
        subtitle: "点击羊皮签条上带暗红虚线标记的 3 处冰冷条文，透视国家黑牢如何彻底吞噬活口",
        envelope: "马赛外海伊夫堡要塞司狱处 · 地下石室收押簿",
        dateLine: "入狱日期：1815年3月1日深夜 · 留置复核：3月2日至3日",
        salutation: "新押人犯爱德蒙·唐泰斯收押核注与原室旧录：",
        handwritingStyle: "formal-serif",
        waxSeal: "囚",
        paragraphs: [
          [
            "一、移交批注：",
            { markId: "m_c8_formalities", text: "奉马赛代理国王检察官密令经水路押抵，所有程序全都走完了，审讯早已结束，无需再交法官复核。" }
          ],
          [
            "二、狱规与给养：",
            { markId: "m_c8_ten_sous", text: "囚犯按日配给面包、清水与干稻草，每名在押囚犯计提副狱卒十苏津贴；严禁求见典狱长，违者不予理睬。" }
          ],
          [
            "三、本室前任移监旧录：",
            { markId: "m_c8_mad_abbe", text: "原羁押本室之一名神父，因日夜向典狱长许诺一百万法郎换取自由判定发疯，两年前已迁押至下层地牢。" }
          ]
        ],
        enExcerpt: "“All the formalities have been gone through; the inquiry is already made.” … “No; he was put in a dungeon.”",
        marks: [
          {
            id: "m_c8_formalities",
            label: "铁律 ① · “审讯早已结束”的无声死判",
            tag: "程序终结",
            body: "维尔福口头上让爱德蒙静候预审法官核查，实际却跳过全部公开审理，将他直接定性为政治犯送进只有典狱长、驻军与厚实石墙的伊夫堡。",
            quote: "“所有程序全都走完了，审讯早已结束。”",
            unlockClue: "审讯早已结束",
            covers: ["F08_10"]
          },
          {
            id: "m_c8_ten_sous",
            label: "铁律 ② · 每日十苏进项与严禁求见典狱长",
            tag: "狱政账本",
            body: "伊夫堡视求见典狱长为违背狱规，想偶遇得熬上数月乃至一年；唯独囚犯绝食求死时，狱卒为保每天十苏固定外快才会勉强放软话头。",
            quote: "“狱卒听出他语气里真有一心求死之意；而每名囚犯每天能给狱卒带来十苏（ten sous）进项，他口气顿时缓和下来。”",
            unlockClue: "每日十苏进项",
            covers: ["F08_17"]
          },
          {
            id: "m_c8_mad_abbe",
            label: "铁律 ③ · 两年前迁入地牢的百万法郎疯神父",
            tag: "前任伏笔",
            body: "爱德蒙住进的正是两年前那位神秘神父曾经栖身的石室——因日日许诺一百万法郎换自由被当成疯子，已先一步转押到了更深暗的下层地牢。",
            quote: "“原先住你这间牢房的一位神父，就是因为整天向典狱长许诺一百万法郎换自由，活活逼疯了。”",
            unlockClue: "百万法郎疯神父传说",
            covers: ["F08_18"]
          }
        ],
        doneButtonLabel: "合上收押簿 · 继续剧情 ▶"
      }
    },

    /* ==================== ACT 6: 开价百埃居带信遭拒、抡凳威吓、押下十五级石阶入地牢 ==================== */
    {
      id: "c8_57", act: 6, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 我眼下偏偏没疯", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "压下苦笑，急切提出另一个条件",
      text: "听我说！我不是神父，我也没疯——兴许将来会疯，可眼下偏偏还没疯！我给你开另一个条件。",
      covers: ["F08_19"], sourceIdx: 5
    },
    {
      id: "c8_58", act: 6, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 百埃居求带两行字", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "tears", tone: "倾囊恳求，只盼梅塞苔丝知道自己下落",
      text: "我拿不出一百万，但我愿给你一百埃居！只要你进马赛去加泰罗尼亚村找梅塞苔丝，递给她我两行字！",
      covers: ["F08_19"], sourceIdx: 5
    },
    {
      id: "c8_59", act: 6, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 三百法郎与两千法郎的账", pov: "狱卒视角",
      speaker: "jailer", emotion: "sullen", tone: "冷笑算清账目，一口回绝",
      text: "带信被查出来，我就得丢掉一年值两千法郎的差事！为了三百法郎冒这种险，我岂不是天字第一号大傻瓜？",
      covers: ["F08_19"], sourceIdx: 5
    },
    {
      id: "c8_60", act: 6, type: "ECHO_CHOICE", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 最后一线传信断绝", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "寒意彻骨，双手缓缓握住身边粗糙木凳",
      text: "好吧，你给我记牢了——倘若你连替我告诉梅塞苔丝我关在这里都不肯，我绝不会善罢甘休！",
      covers: ["F08_20"], sourceIdx: 5,
      choice: {
        eyebrow: "命运回响 · 抡凳相逼抑或隐忍待时",
        title: "一百埃居惨遭冷拒，外界彻底音讯断绝——你会拿起木凳威吓狱卒，还是强吞苦果忍气求全？",
        desc: "三日不眠不食的绝望已将十九岁的爱德蒙逼近崩溃边缘。体验原著中抡凳爆发的瞬间，或推演隐忍求全的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】寒声威胁躲门后拿木凳砸碎其脑袋，并举凳挥舞",
            sub: "狱卒惊退高呼其发疯，敷衍禀报典狱长，转头召兵将其押入下层地牢",
            covers: ["F08_20"]
          },
          {
            isCanon: false,
            label: "【假如推演】强忍悲愤放下木凳，按狱卒之言装作顺从等待日后放风",
            sub: "试探彻底低头顺从，能否让维尔福封死的铁门悄然松动",
            echoBeats: [
              { speaker: "edmond", emotion: "tears", text: "……好，我不难为你。只要你每天按时送来面包清水，我会老老实实等着放风那天见到典狱长。" },
              { speaker: "jailer", emotion: "sullen", text: "这就对了嘛，小子；安分守己才活得长，可别指望外头还有谁替你敲开这扇铁门。" },
              { speaker: "narrator", emotion: "neutral", text: "——回响收束：纵使一时隐忍也等不来典狱长仁慈；正史里牵挂挚爱与老父的剧痛终究冲垮理智。" }
            ]
          }
        ]
      }
    },
    {
      id: "c8_61", act: 6, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 拿木凳砸碎脑袋", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "双目喷火，猛然抡起木凳在头顶挥舞",
      text: "总有一天我躲在门后，等你一进来就拿这只木凳砸碎你的脑袋！",
      covers: ["F08_20"], sourceIdx: 5
    },
    {
      id: "c8_62", act: 6, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 惊退断定发疯", pov: "狱卒视角",
      speaker: "jailer", emotion: "alarmed", tone: "骇然连退数步，摆出防卫架势",
      text: "敢威胁我！你分明发疯了！那位神父起初就这德行，三天内非绑起来不可——好在还有地牢！",
      covers: ["F08_20"], sourceIdx: 5
    },
    {
      id: "c8_63", act: 6, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 假意敷衍禀报", pov: "狱卒视角",
      speaker: "jailer", emotion: "alarmed", tone: "见木凳在头顶呼呼生风，连忙嘴上服软脱身",
      text: "行行行，既然你非要这样，我去替你禀报典狱长就是！",
      subtext: {
        label: "掀开面具 · “禀报典狱长”实为调兵押入地牢",
        text: "爱德蒙闻言放下木凳一屁股坐上去，真以为威吓逼出了见典狱长的机会——谁知他坐凳的模样落在狱卒眼里活脱脱像个疯子，转瞬便招来下士与四名士兵押送下层地牢！"
      },
      covers: ["F08_20"], sourceIdx: 5
    },
    {
      id: "c8_64", act: 6, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 下士与四名士兵折返", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "木凳刚落，铁靴声便在石廊骤响",
      text: "爱德蒙放下木凳坐下，模样竟真宛如疯子；狱卒退出眨眼间便带着一名下士与四名士兵折返。",
      covers: ["F08_20"], sourceIdx: 5
    },
    {
      id: "c8_65", act: 6, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 奉典狱长之命移押", pov: "狱卒视角",
      speaker: "jailer", emotion: "sullen", tone: "冷笑喝令，一语定谳",
      text: "奉典狱长之命，把这囚犯押到下面一层去！对——咱们得把疯子跟疯子关在一块儿！",
      covers: ["F08_20"], sourceIdx: 5,
      unlockRel: "rel_dungeon_descent"
    },
    {
      id: "c8_66", act: 6, type: "BEAT", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "1815.3.3 清晨 · 走下十五级石阶", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "十五级冰冷石阶，沉入暗无天日",
      text: "士兵架住麻木的爱德蒙，一级级走下十五级石阶；地牢铁门洞开，他被一把推入，铁门在身后轰然闭锁。",
      covers: ["F08_20"], sourceIdx: 5
    },
    {
      id: "c8_67", act: 6, type: "DEDUCE", stage: "bg_dif_cell_dungeon", cam: "cam-wide",
      location: "第八章终幕 · 无尽黑暗一步之遥", pov: "读者洞察",
      speaker: "narrator", emotion: "neutral", tone: "触壁缩坐墙角，理智悬于一线",
      text: "爱德蒙摸索触及冰冷石壁，缩坐墙角静待适应无尽黑暗；狱卒说得没错——此刻他离彻底发疯仅一步之遥。",
      covers: ["F08_20"], sourceIdx: 5,
      deduce: {
        unlockRel: "rel_buried_alive",
        eyebrow: "章末洞察推理 · 看穿海上黑牢杀机",
        title: "爱德蒙明明没有任何罪行，为何不经公开审理便被星夜密押进专关政治犯的伊夫堡，最后更沉入十五级石阶下的漆黑地牢？",
        desc: "串联维尔福的微笑谎言、夜海“审讯早已结束”与地牢铁门闭锁，厘清这场完美活埋的逻辑：",
        clues: ["审讯早已结束", "百码外耸起三百年黑岩要塞伊夫堡", "三百码外梅塞苔丝独守孤灯"],
        options: [
          {
            correct: false,
            label: "A. 宪兵弄错了押送令，把本应释放回家的爱德蒙错当成马赛另一名波拿巴党重犯押走了",
            feedback: "不对！宪兵明确回答奉代理检察官大人之命且“所有程序全都走完了”；这绝非乌龙，而是维尔福烧信后亲自附耳交办的绝密处置。"
          },
          {
            correct: true,
            label: "B. 维尔福借口“审讯早已结束”跳过一切公开法庭，将唯一知晓生父诺瓦蒂埃收信地址的活口星夜活埋进严禁申诉的政治黑牢，彻底隔绝于马赛亲友之外",
            feedback: "完全正确！温和的微笑与焚信戏码骗得爱德蒙放弃了所有逃生机会，直到卡宾枪顶上太阳穴、铁门隔绝人间，他才沦为既不能见法官也不能给梅塞苔丝捎信的“政治疯人”。"
          },
          {
            correct: false,
            label: "C. 典狱长早就认识唐格拉尔与费尔南，受二人重金贿赂才故意扣押爱德蒙不放",
            feedback: "不对！唐格拉尔和费尔南不过是随船会计与渔夫，根本无力插手国家监狱伊夫堡；真正手握签押生杀大权且急于灭口的，是代理国王检察官维尔福。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_chateau_dif",
      title: "伊夫堡（Château d’If）与弗里乌尔外海",
      body: "伊夫堡（Château d’If）建于1524—1531年法王弗朗索瓦一世时期，矗立在马赛外海弗里乌尔群岛（Frioul）的一块石灰岩孤礁上，距老港卫生检疫所（La Consigne）与加泰罗尼亚海角不过数公里，却因激流险礁环绕、壁厚墙高，三百多年来一直是法国最令人生畏的政治犯国家监狱。书中所写的拉托诺岛（Ile Ratonneau）灯塔、死人头岩（Tête de Mort）与法罗湾（Anse du Pharo）皆为马赛真实海域地标。"
    },
    {
      id: "note_prison_economy",
      title: "1815年法国狱卒津贴（十苏）与货币换算",
      body: "19世纪初法国实行十进制法郎制：1法郎 = 20苏（sous），而旧制一“埃居（crown）”通俗折合3法郎。伊夫堡副狱卒每看管一名囚犯每天可得十苏（ten sous，即半法郎）固定进项，这正是狱卒听闻爱德蒙宁愿饿死立刻放软话头的原因；但副狱卒全年差事价值两千法郎，因此绝不肯为爱德蒙开出的区区一百埃居（三百法郎）冒丢饭碗的风险。"
    },
    {
      id: "note_accoules_palais",
      title: "阿库勒教堂钟楼（Accoules）与马赛旧港铁链",
      body: "1815年马赛司法宫（Palais de Justice）与相连监狱位于老城高地，透过铁栅窗正可望见古老的阿库勒圣母教堂钟楼（Accoules）。而旧港入口在夜间习惯拉起沉重铁链封锁航道，非经口令与卫兵放行不得夜航出海——警官只需在皮隆（Pilon）方向一声吆喝便令港链应声而落，足见此次秘密押送规格之高。"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段：司法宫暗廊、阿库勒钟楼与深夜十点火把提人登舟",
      cn: "警务专员使眼色令两名宪兵夹押爱德蒙穿过司法宫阴森走廊，进入可望见阿库勒教堂钟楼的监狱；铁槌三叩铁栅小窗如砸心头，重门合拢，污浊空气吞没了他。三月一日下午四点他被关进尚算整洁的铁栅囚室，仍信维尔福关切之言，黑暗中屡闻声奔门；晚十点绝望之际，两支火把与四名持马刀卡宾枪的宪兵现身，称奉代理检察官之命接人。爱德蒙疑虑顿消登上铁栅马车，穿凯塞里街、圣洛朗街、塔拉米斯街抵卫生检疫所灯火处，经十余名持滑膛枪士兵夹道登舟，由四桨手疾划冲向皮隆，一声吆喝港链落下，小船驶入弗里乌尔外港。",
      en: "The commissary of police, as he traversed the antechamber, made a sign to two gendarmes, who placed themselves one on Dantès’ right and the other on his left… At a shout from the boat, the chain that closes the mouth of the port was lowered and in a second they were, as Dantès knew, in the Frioul and outside the inner harbor."
    },
    {
      act: 2, title: "第二段：拉雷泽尔沃舞会、三百码外梅塞苔丝孤灯与黑岩伊夫堡",
      cn: "重吸清冽夜风短暂欣喜后，小船掠过今晨订婚的拉雷泽尔沃酒馆，敞窗飘出舞会欢笑，爱德蒙合十祈祷；过死人头岩、法罗湾绕向炮台，宪兵以“上峰严禁解释”缄口。他见未戴手铐且笃信维尔福烧信叮嘱，自我宽慰；甩开右侧拉托诺岛灯塔驶过加泰罗尼亚海角时，全村唯梅塞苔丝闺房亮着一点孤灯、距他不到三百码，他却被自尊勒住未喊，直至高地遮住灯光、桨手收桨扬帆驶入外海。爱德蒙以基督徒与军人之名起誓恳问去处，同伴默许后宪兵令其抬头环顾——不到百码外，三百年阴森传说盘踞的黑岩巨塞伊夫堡如断头台般赫然耸立。",
      en: "One light alone was visible; and Dantès saw that it came from Mercédès’ chamber… Dantès rose and looked forward, when he saw rise within a hundred yards of him the black and frowning rock on which stands the Château d’If."
    },
    {
      act: 3, title: "第三段：“审讯早已结束”、纵海未遂与卡宾枪抵太阳穴",
      cn: "爱德蒙惊呼伊夫堡只关政治犯、追问有无治安官或法官；宪兵冷笑答“只有典狱长、驻军、看守与厚实石墙”，更断然点破“所有程序全都走完了，审讯早已结束”。爱德蒙猛然纵身扑向船舷企图投海，双脚刚离船底便被四条铁臂摁倒舱底；宪兵单膝死顶胸口痛斥其海员信誉，举卡宾枪直抵太阳穴警告第二道军令绝不违抗、再动便轰碎脑袋。爱德蒙暂抑寻死之念咬牙僵立，小船轰然撞靠石岸，缆绳吱呀穿过滑轮系泊，航程告终。",
      en: "“All the formalities have been gone through; the inquiry is already made.” … “Hark ye, my friend, I have disobeyed my first order, but I will not disobey the second; and if you move, I will blow your brains out.” And he levelled his carbine at Dantès, who felt the muzzle against his temple."
    },
    {
      act: 4, title: "第四段：渗泪湿冷石室、彻夜立哭与痛悔双语逃生良机",
      cn: "卫兵揪臂扯领拖他登上要塞大门石阶，警官端刺刀断后；爱德蒙如隔浓雾穿过铁门入高墙庭院，干等十余分钟后由衣衫褴褛、面色阴郁的副狱卒领入近乎地下的光秃湿冷石室。狱卒丢下“典狱长已睡、明日兴许换房，面包清水干稻草都在这儿”便提灯砰然锁门。爱德蒙僵立黑暗彻夜未眠、双眼哭肿；次晨狱卒奉命留他原室，他连答“我不知道”唯求见典狱长，遭冷漠锁门后扑地痛哭。整日粒米未进如困兽踱步，痛悔押送途中竟有十来次跳海逃上热那亚或西班牙商船之机——自己通晓托斯卡纳意大利语与卡斯蒂利亚西班牙语，本可接父与梅塞苔丝团聚，全因轻信维尔福诺言活埋于此。",
      en: "“Here is your chamber for tonight,” said he. “It is late, and the governor is asleep. Tomorrow, perhaps, he may change you. In the meantime there is bread, water, and fresh straw; and that is all a prisoner can wish for. Goodnight.” … He spoke Italian like a Tuscan, and Spanish like a Castilian; he would have been free, and happy with Mercédès and his father, whereas he was now confined in the Château d’If… and all this because he had trusted to Villefort’s promise."
    },
    {
      act: 5, title: "第五段：狱规、十苏进项与两年前百万法郎疯神父传说",
      cn: "次晨狱卒再至，斥责求见典狱长违背狱规，称只许花钱加菜、看书、放风；爱德蒙一概不要，面对断食威吓更淡然回道“那正好活活饿死”。狱卒顾念每名囚犯每日十苏进项，语气顿缓，改口称老实放风兴许一个月、半年或一年能偶遇典狱长，更警告钻牛角尖不出半月必疯——举前任住客为例：一位神父整天向典狱长许诺一百万法郎换自由活活逼疯，两年前已从此室迁往下层地牢。",
      en: "The jailer saw by his tone he would be happy to die; and as every prisoner is worth ten sous a day to his jailer, he replied in a more subdued tone… “it was by always offering a million of francs to the governor for his liberty that an abbé became mad, who was in this chamber before you.” … “No; he was put in a dungeon.”"
    },
    {
      act: 6, title: "第六段：百埃居带信遭拒、抡凳威胁与十五级石阶入地牢",
      cn: "爱德蒙自言未疯、愿出一百埃居请狱卒进马赛城替加泰罗尼亚村的梅塞苔丝捎去两行字；狱卒不愿为三百法郎冒丢掉年值两千法郎差事之险，一口回绝。爱德蒙寒声威胁改日躲门后拿木凳砸碎其脑袋并举凳挥舞；狱卒惊退断定他与那位神父一样发疯，假意敷衍禀报典狱长，转瞬便领下士与四名士兵折返，喝令“把疯子跟疯子关在一块儿”，押他走下十五级石阶推入暗无天日的下层地牢。爱德蒙摸索触壁缩坐墙角，距彻底发疯已仅一步之遥。",
      en: "“If I took them, and were detected, I should lose my place, which is worth two thousand francs a year; so that I should be a great fool to run such a risk for three hundred.” … “Yes; we must put the madman with the madmen.” … He descended fifteen steps, and the door of a dungeon was opened, and he was thrust in… The jailer was right; Dantès wanted but little of being utterly mad."
    }
  ],

  QA_PRESETS: [
    {
      q: "小船擦过加泰罗尼亚海角离梅塞苔丝不到三百码，爱德蒙为什么没有放声大喊？",
      keywords: ["梅塞苔丝", "三百码", "孤灯", "喊", "自尊"],
      a: "那一刻整个渔村唯有梅塞苔丝闺房的灯亮着，只要爱德蒙放声呼喊她定能听见。可一方面他还天真以为维尔福会兑现诺言、押送只是例行过场；另一方面，十九岁年轻船长的自尊心勒住了他——他不愿在押解卫兵面前像疯子般嚎叫失态，直到高地遮灭灯光、驶出外海才追悔莫及。"
    },
    {
      q: "狱卒原本横眉冷对威胁断食，为什么听见爱德蒙说“正好活活饿死”语气反而缓和了？",
      keywords: ["十苏", "狱卒", "饿死", "语气", "进项"],
      a: "绝不是良心发现，而是一笔赤裸裸的狱政账！大仲马一针见血点破：在伊夫堡，每名活着的囚犯每天都能给狱卒带来十苏（半法郎）固定进项。狱卒听出爱德蒙真有一心求死之意，生怕丢掉这笔日常外快，才赶紧放软口气用“老实放风兴许能偶遇典狱长”敷衍他。"
    },
    {
      q: "爱德蒙在湿冷石室里最痛悔的是什么？他原本有多少逃生资本？",
      keywords: ["痛悔", "水性", "意大利语", "西班牙语", "逃生"],
      a: "他最噬心痛悔的，是轻信了维尔福的温言诺言而在押送船上乖乖枯坐！他本是马赛闻名遐迩的游泳健将，途中十来次都有机会跳海游回岸边、搭热那亚或西班牙商船逃往西班牙或意大利，再凭地道如托斯卡纳人的意大利语与卡斯蒂利亚人的西班牙语轻松谋生，接老父与梅塞苔丝团聚。"
    },
    {
      q: "狱卒嘴里提到“两年前搬进下层地牢的那位神父”，在这里埋下了什么重要线索？",
      keywords: ["神父", "一百万", "地牢", "疯子", "前任"],
      a: "按照本章已揭示的信息，爱德蒙住进的这间地下石室两年前曾关押过一位神父，他因整天向典狱长许诺一百万法郎换取自由被视作疯子并迁往更深的下层地牢。而在本章结尾，抡凳反抗的爱德蒙也被狱卒以“把疯子跟疯子关在一块儿”为由，押下了十五级石阶推进同一层下层地牢——黑暗深处正埋着全书的重大伏笔。"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c8_01": "./assets/ch08/audio/c8_01.m4a",
    "c8_02": "./assets/ch08/audio/c8_02.m4a",
    "c8_03": "./assets/ch08/audio/c8_03.m4a",
    "c8_04": "./assets/ch08/audio/c8_04.m4a",
    "c8_05": "./assets/ch08/audio/c8_05.m4a",
    "c8_06": "./assets/ch08/audio/c8_06.m4a",
    "c8_07": "./assets/ch08/audio/c8_07.m4a",
    "c8_08": "./assets/ch08/audio/c8_08.m4a",
    "c8_09": "./assets/ch08/audio/c8_09.m4a",
    "c8_10": "./assets/ch08/audio/c8_10.m4a",
    "c8_11": "./assets/ch08/audio/c8_11.m4a",
    "c8_12": "./assets/ch08/audio/c8_12.m4a",
    "c8_13": "./assets/ch08/audio/c8_13.m4a",
    "c8_14": "./assets/ch08/audio/c8_14.m4a",
    "c8_15": "./assets/ch08/audio/c8_15.m4a",
    "c8_16": "./assets/ch08/audio/c8_16.m4a",
    "c8_18": "./assets/ch08/audio/c8_18.m4a",
    "c8_19": "./assets/ch08/audio/c8_19.m4a",
    "c8_20": "./assets/ch08/audio/c8_20.m4a",
    "c8_21": "./assets/ch08/audio/c8_21.m4a",
    "c8_22": "./assets/ch08/audio/c8_22.m4a",
    "c8_23": "./assets/ch08/audio/c8_23.m4a",
    "c8_24": "./assets/ch08/audio/c8_24.m4a",
    "c8_25": "./assets/ch08/audio/c8_25.m4a",
    "c8_26": "./assets/ch08/audio/c8_26.m4a",
    "c8_27": "./assets/ch08/audio/c8_27.m4a",
    "c8_27__e1_0": "./assets/ch08/audio/c8_27__e1_0.m4a",
    "c8_27__e1_1": "./assets/ch08/audio/c8_27__e1_1.m4a",
    "c8_27__e1_2": "./assets/ch08/audio/c8_27__e1_2.m4a",
    "c8_28": "./assets/ch08/audio/c8_28.m4a",
    "c8_29": "./assets/ch08/audio/c8_29.m4a",
    "c8_30": "./assets/ch08/audio/c8_30.m4a",
    "c8_31": "./assets/ch08/audio/c8_31.m4a",
    "c8_32": "./assets/ch08/audio/c8_32.m4a",
    "c8_33": "./assets/ch08/audio/c8_33.m4a",
    "c8_34": "./assets/ch08/audio/c8_34.m4a",
    "c8_35": "./assets/ch08/audio/c8_35.m4a",
    "c8_36": "./assets/ch08/audio/c8_36.m4a",
    "c8_37": "./assets/ch08/audio/c8_37.m4a",
    "c8_38": "./assets/ch08/audio/c8_38.m4a",
    "c8_39": "./assets/ch08/audio/c8_39.m4a",
    "c8_40": "./assets/ch08/audio/c8_40.m4a",
    "c8_41": "./assets/ch08/audio/c8_41.m4a",
    "c8_42": "./assets/ch08/audio/c8_42.m4a",
    "c8_43": "./assets/ch08/audio/c8_43.m4a",
    "c8_44": "./assets/ch08/audio/c8_44.m4a",
    "c8_45": "./assets/ch08/audio/c8_45.m4a",
    "c8_46": "./assets/ch08/audio/c8_46.m4a",
    "c8_47": "./assets/ch08/audio/c8_47.m4a",
    "c8_48": "./assets/ch08/audio/c8_48.m4a",
    "c8_49": "./assets/ch08/audio/c8_49.m4a",
    "c8_50": "./assets/ch08/audio/c8_50.m4a",
    "c8_51": "./assets/ch08/audio/c8_51.m4a",
    "c8_52": "./assets/ch08/audio/c8_52.m4a",
    "c8_53": "./assets/ch08/audio/c8_53.m4a",
    "c8_54": "./assets/ch08/audio/c8_54.m4a",
    "c8_55": "./assets/ch08/audio/c8_55.m4a",
    "c8_56": "./assets/ch08/audio/c8_56.m4a",
    "c8_57": "./assets/ch08/audio/c8_57.m4a",
    "c8_58": "./assets/ch08/audio/c8_58.m4a",
    "c8_59": "./assets/ch08/audio/c8_59.m4a",
    "c8_60": "./assets/ch08/audio/c8_60.m4a",
    "c8_60__e1_0": "./assets/ch08/audio/c8_60__e1_0.m4a",
    "c8_60__e1_1": "./assets/ch08/audio/c8_60__e1_1.m4a",
    "c8_60__e1_2": "./assets/ch08/audio/c8_60__e1_2.m4a",
    "c8_61": "./assets/ch08/audio/c8_61.m4a",
    "c8_62": "./assets/ch08/audio/c8_62.m4a",
    "c8_63": "./assets/ch08/audio/c8_63.m4a",
    "c8_64": "./assets/ch08/audio/c8_64.m4a",
    "c8_65": "./assets/ch08/audio/c8_65.m4a",
    "c8_66": "./assets/ch08/audio/c8_66.m4a",
    "c8_67": "./assets/ch08/audio/c8_67.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_buried_alive",

  RELATION_GRAPH: {
    viewBox: "0 0 440 340",
    nodes: [
      { id: "edmond", x: 220, y: 158, r: 35, fill: "#28191e", stroke: "#d95b5b", strokeWidth: 2.4, name: "爱德蒙", nameSize: 12.5, nameColor: "#f7f0e2", sub: "19岁阶下囚", subSize: 9.5, subColor: "#f2a4a4", subOffset: 12, states: [{ whenRel: "rel_buried_alive", stroke: "#ff5f67", sub: "十五级地牢濒狂", subColor: "#ff9ea3" }, { whenRel: "rel_dungeon_descent", stroke: "#e05a60", sub: "抡凳被押入地牢", subColor: "#f4a2a6" }, { whenRel: "rel_carbine_truth", stroke: "#e6b85c", sub: "扑海遭枪抵太阳穴", subColor: "#f5d790" }] },
      { id: "gendarme", x: 92, y: 84, r: 31, fill: "#182230", stroke: "#6d88a8", strokeWidth: 2, name: "押解宪兵", nameSize: 11.5, nameColor: "#f7f0e2", sub: "奉命严守噤口", subSize: 9.5, subColor: "#a9c2de", subOffset: 12, states: [{ whenRel: "rel_carbine_truth", stroke: "#e05a60", sub: "枪抵太阳穴破幻象" }, { whenRel: "rel_dif_revealed", sub: "点破百码外伊夫堡" }] },
      { id: "villefort", x: 348, y: 84, r: 31, fill: "#182233", stroke: "#5c7ca8", strokeWidth: 2, name: "维尔福", nameSize: 11.5, nameColor: "#f7f0e2", sub: "尚被错信的恩人", subSize: 9.5, subColor: "#9ebce6", subOffset: 12, states: [{ whenRel: "rel_buried_alive", stroke: "#ff5f67", sub: "跳过审理活埋活口", subColor: "#ff9ea3" }, { whenRel: "rel_carbine_truth", stroke: "#e05a60", sub: "温言诺言轰然粉碎" }] },
      { id: "mercedes", x: 92, y: 262, r: 31, fill: "#142624", stroke: "#3ba89c", strokeWidth: 2, name: "梅塞苔丝", nameSize: 11.5, nameColor: "#f7f0e2", sub: "加泰罗尼亚未婚妻", subSize: 9.5, subColor: "#89dbd1", subOffset: 12, states: [{ whenChar: "mercedes", sub: "三百码外孤灯守夜" }] },
      { id: "jailer", x: 348, y: 262, r: 31, fill: "#231e18", stroke: "#756d63", strokeWidth: 1.9, dash: "4 3", name: "未知看守", nameSize: 11, nameColor: "#f7f0e2", sub: "黑夜尽头", subSize: 9.5, subColor: "#c9bba6", subOffset: 12, states: [{ whenRel: "rel_dungeon_descent", name: "伊夫堡狱吏", dash: "", stroke: "#e05a60", sub: "调兵押入下层地牢" }, { whenRel: "rel_ten_sous", name: "伊夫堡狱吏", dash: "", stroke: "#d9a452", sub: "日赚十苏冷漠副狱卒" }, { whenChar: "jailer", name: "伊夫堡狱吏", dash: "", stroke: "#8f816d", sub: "要塞石室看守" }] },
      { id: "mad_abbe", x: 220, y: 292, r: 29, fill: "#1c1a18", stroke: "#756d63", strokeWidth: 1.8, dash: "4 3", name: "未知暗影", nameSize: 11, nameColor: "#f0e8da", sub: "尚未触及的谜团", subSize: 9, subColor: "#b8aea4", subOffset: 12, states: [{ whenRel: "rel_mad_abbe", name: "疯神父传说", stroke: "#d9a452", dash: "", sub: "百万法郎迁地牢", subColor: "#f0cb8b" }] }
    ],
    edges: [
      {
        from: "edmond", to: "gendarme", stroke: "#6d88a8", strokeWidth: 2, dash: "4 3",
        pill: { x: 94, y: 116, w: 108, fill: "#151d29", stroke: "#6d88a8", strokeOpacity: 0.72, textColor: "#a9c2de", fontSize: 10, label: "深夜武装密押" },
        states: [
          { whenRel: "rel_carbine_truth", stroke: "#e05a60", strokeWidth: 2.5, dash: "", pill: { stroke: "#e05a60", textColor: "#f4a2a6", label: "纵海受制·枪抵太阳穴" } }
        ]
      },
      {
        from: "edmond", to: "villefort", stroke: "#5c7ca8", strokeWidth: 2, dash: "4 3",
        pill: { x: 244, y: 116, w: 108, fill: "#151d2b", stroke: "#5c7ca8", strokeOpacity: 0.72, textColor: "#9ebce6", fontSize: 10, label: "尚信其获释诺言" },
        states: [
          { whenRel: "rel_buried_alive", stroke: "#ff5f67", strokeWidth: 2.6, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "微笑骗局·黑牢活埋" } },
          { whenRel: "rel_carbine_truth", stroke: "#e05a60", strokeWidth: 2.2, dash: "5 3", pill: { stroke: "#e05a60", textColor: "#f4a2a6", label: "审讯早毕·痛悔轻信" } }
        ]
      },
      {
        from: "edmond", to: "mercedes", stroke: "#3ba89c", strokeWidth: 1.9, dash: "4 3",
        pill: { x: 84, y: 206, w: 110, fill: "#10211f", stroke: "#3ba89c", strokeOpacity: 0.72, textColor: "#89dbd1", fontSize: 10, label: "今晨定亲未婚妻" },
        states: [
          { whenRel: "rel_dungeon_descent", stroke: "#3ba89c", strokeWidth: 2, dash: "3 4", pill: { label: "百埃居带信遭拒" } },
          { whenChar: "mercedes", stroke: "#3ba89c", strokeWidth: 2, dash: "4 3", pill: { label: "三百码外孤灯相隔" } }
        ]
      },
      {
        from: "edmond", to: "jailer", stroke: "#756d63", strokeWidth: 1.9, dash: "3 4",
        pill: { x: 248, y: 206, w: 108, fill: "#201b16", stroke: "#756d63", strokeOpacity: 0.7, textColor: "#c9bba6", fontSize: 10, label: "未知押解终点" },
        states: [
          { whenRel: "rel_dungeon_descent", stroke: "#e05a60", strokeWidth: 2.5, dash: "", pill: { stroke: "#e05a60", textColor: "#f4a2a6", label: "抡凳威吓·押入地牢" } },
          { whenRel: "rel_ten_sous", stroke: "#d9a452", strokeWidth: 2.1, dash: "5 3", pill: { stroke: "#d9a452", textColor: "#f0cb8b", label: "绝食触及十苏进项" } },
          { whenChar: "jailer", stroke: "#8f816d", strokeWidth: 2, dash: "4 3", pill: { stroke: "#8f816d", textColor: "#c9bba6", label: "湿冷石室初遇" } }
        ]
      },
      {
        from: "edmond", to: "mad_abbe", stroke: "#756d63", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 164, y: 238, w: 112, fill: "#1b1916", stroke: "#756d63", strokeOpacity: 0.65, textColor: "#b8aea4", fontSize: 10, label: "暗处未解旧事" },
        states: [
          { whenRel: "rel_dungeon_descent", stroke: "#d9a452", strokeWidth: 2.4, dash: "", pill: { stroke: "#d9a452", textColor: "#f0cb8b", label: "“疯子跟疯子关一起”" } },
          { whenRel: "rel_mad_abbe", stroke: "#d9a452", strokeWidth: 2, dash: "4 3", pill: { stroke: "#d9a452", textColor: "#f0cb8b", label: "两年前迁往地牢" } }
        ]
      }
    ]
  }
});
