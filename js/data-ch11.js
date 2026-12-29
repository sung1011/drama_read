/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第十一章：科西嘉食人魔
   基于 1846 年英文公版全译本（Project Gutenberg #1184, Chapter 11: The Corsican Ogre）
   全章 20 条原子事实 100% 无损覆盖 · 零超前剧透
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch11",
  number: 11,
  shortLabel: "第十一章",
  title: "科西嘉食人魔",
  fullTitle: "第一卷 第十一章：科西嘉食人魔",
  cover: "./assets/ch11/bg_tuileries_crisis.webp",
  sizeLabel: "2.3MB",
  summary: "1815年3月3日，杜伊勒里宫密室骤起惊雷：警务大臣当德雷惨然禀报，拿破仑已于二月二十六日离开厄尔巴岛，三月一日在距巴黎两百五十法里的昂蒂布附近胡安湾登陆，正经由加普、西斯特龙直取多菲内北进，且急报竟是通过臂板电报传来。路易十八震怒痛斥诸臣“什么也没学到，什么都没忘掉”，宁登兄长路易十六断头台也不愿在满城哄笑中被赶下台阶，盛赞维尔福而怒贬坐拥一百五十万法郎经费的当德雷；维尔福生怕垮台大臣提审唐泰斯抖出隐情，反手救下当德雷既保圣眷又得盟友。话锋突转圣雅克街凯斯内尔将军暗杀案，当德雷报出目击体貌——五十至五十二岁、黑眉黑眼、紧扣蓝色大礼服佩荣誉军团军官级红花结，昨日在雄鸡街拐角跟丢——令维尔福双腿发软！国王含笑试探其与生父诺瓦蒂埃素来不睦后，亲手解下胸前军官级荣誉军团十字勋章赐予维尔福并命其速返马赛。维尔福怀揣青云美梦赶回图尔农街马德里旅馆，门铃急响，男仆热尔曼刚报出那套分毫不差的体貌特征——父亲诺瓦蒂埃已径直推门步入！",
  castPreview: [
    { name: "路易十八", meta: "法兰西复辟国王", src: "./assets/ch10/louis18_neutral.webp", border: "#3e64a8" },
    { name: "维尔福", meta: "27岁代理检察官", src: "./assets/ch06/villefort_neutral.webp", border: "#5c7ca8" },
    { name: "诺瓦蒂埃", meta: "前帝国参议员", src: "./assets/ch11/noirtier_neutral.webp", border: "#4a5d78" },
    { name: "当德雷男爵", meta: "波旁警务大臣", src: "./assets/ch10/dandre_neutral.webp", border: "#6b737d" }
  ],
  nextChapterId: "ch12",
  nextChapterPreview: "第十二章《父与子·诺瓦蒂埃》已解锁：男仆退下之后，马德里旅馆套房门栓骤落——保王新贵与前帝国参议员这对政见水火不容的父子，终于要在密室里展开正面交锋！",
  endingTitle: "第十一章终 · 推门而入",
  endingQuote: "“难道马赛的规矩是让儿子把老子晾在前厅干等吗？”",
  deduceSummary: "看穿惊雷背后的双面杀机：反手救敌、雄鸡街暗影与推门父子",
  endingPlate: "bg_hotel_madrid_door",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第十一章《科西嘉食人魔》全部 20 处原著关键情节：从路易十八猛推书桌逼出“二月二十六日离厄尔巴、三月一日登陆昂蒂布胡安湾、经加普与西斯特龙直插波拿巴党多菲内”的臂板电报惊雷，到君主交叉双臂宛如拿破仑般震怒自嘲“我们什么也没学到，也什么都没忘掉”、痛斥坐拥一百五十万法郎经费却失明于六十法里之外的当德雷；再到维尔福忌惮绝望大臣提审爱德蒙、顺势谦辞反手救下当德雷的精明权术；继而画风骤冷，圣雅克街凯斯内尔将军暗杀案的体貌特征与雄鸡街拐角踪迹令维尔福几乎跪倒，国王却含笑试探父子裂痕并亲解军官级荣誉军团十字勋章相赐——最终，在图尔农街马德里旅馆那声尖锐门铃之后，男仆热尔曼逐字复述出完全一致的体貌，父亲诺瓦蒂埃把拐杖靠进墙角、帽子搁在椅上笑责儿子，将全章推至窒息悬崖。",
  endingHighlights: [
    { label: "已收录关键线索", value: "胡安湾臂板电报 · 反手救当德雷 · 雄鸡街黑眉蓝衣人 · 御赐军官级十字勋章" },
    { label: "核心演出与互动", value: "杜伊勒里风暴勘查 · 御前急报与案卷亲检 · 潜台词透视 · 跨章伏笔回收" }
  ],
  defaultStage: "bg_tuileries_crisis",
  defaultUnlockedChars: ["louis18", "blacas", "dandre", "villefort"],
  defaultUnlockedNotes: ["note_tuileries_bourbon"],
  defaultUnlockedRels: [],
  characterOrder: ["louis18", "blacas", "dandre", "villefort", "noirtier", "germain", "quesnel", "edmond"],
  emotionSets: {
    louis18:   [["neutral","沉静"],["amused","诙谐"],["shrewd","冷峭"],["serious","震怒"]],
    blacas:    [["neutral","沉稳"],["anxious","忧切"],["shocked","惊愕"]],
    dandre:    [["neutral","恭谨"],["panic","失色"]],
    villefort: [["neutral","恭谨"],["charm","谦雅"],["stern","决断"],["panic","惊悸"]],
    noirtier:  [["neutral","沉着"],["amused","冷哂"],["stern","凛冽"]],
    germain:   [["neutral","拘谨"]]
  },

  ASSETS: {
    louis18_neutral:      "./assets/ch10/louis18_neutral.webp",
    louis18_amused:       "./assets/ch10/louis18_amused.webp",
    louis18_shrewd:       "./assets/ch10/louis18_shrewd.webp",
    louis18_serious:      "./assets/ch10/louis18_serious.webp",
    blacas_neutral:       "./assets/ch10/blacas_neutral.webp",
    blacas_anxious:       "./assets/ch10/blacas_anxious.webp",
    blacas_shocked:       "./assets/ch10/blacas_shocked.webp",
    dandre_neutral:       "./assets/ch10/dandre_neutral.webp",
    dandre_panic:         "./assets/ch10/dandre_panic.webp",
    villefort_neutral:    "./assets/ch06/villefort_neutral.webp",
    villefort_charm:      "./assets/ch06/villefort_charm.webp",
    villefort_stern:      "./assets/ch06/villefort_stern.webp",
    villefort_panic:      "./assets/ch06/villefort_panic.webp",
    noirtier_neutral:     "./assets/ch11/noirtier_neutral.webp",
    noirtier_amused:      "./assets/ch11/noirtier_amused.webp",
    noirtier_stern:       "./assets/ch11/noirtier_stern.webp",
    germain_neutral:      "./assets/ch11/germain_neutral.webp",
    bg_tuileries_crisis:  "./assets/ch11/bg_tuileries_crisis.webp",
    cg_legion_cross:      "./assets/ch11/cg_legion_cross.webp",
    bg_hotel_madrid_door: "./assets/ch11/bg_hotel_madrid_door.webp"
  },

  FACT_MANIFEST: [
    { id: "F11_01", act: 1, mode: "主线+勘查", label: "路易十八猛推书桌、布拉卡斯护僚与当德雷险扑御前", detail: "见当德雷惊惶失措，路易十八猛推面前书桌厉声追问；布拉卡斯迈近一步（此时让警务大臣压倒自己反比羞辱他更有利）；当德雷险些扑倒国王脚下，路易十八退步皱眉下旨命其开口。" },
    { id: "F11_02", act: 1, mode: "主线+勘查+证物", label: "二月二十六日离厄尔巴、三月一日昂蒂布胡安湾登陆", detail: "当德雷禀报篡位者已于二月二十六日离开厄尔巴岛，三月一日在距巴黎两百五十法里的法兰西昂蒂布附近胡安湾小港登陆，直到今日三月三日方才得知。" },
    { id: "F11_03", act: 1, mode: "主线", label: "疑手下暗通款曲、布拉卡斯辩称“大家都瞎了眼”", detail: "路易十八怒斥荒谬、怀疑有人根本未严加监视甚至暗通款曲；布拉卡斯高声为当德雷开脱，称不可控以叛国罪，大家全都瞎了眼，警务大臣不过同众人一样蒙在鼓里。" },
    { id: "F11_04", act: 1, mode: "主线", label: "维尔福躬身建言：南方痛恨、易发动朗格多克与普罗旺斯", detail: "维尔福脱口插话旋即躬身谢罪，获路易十八嘉许“唯独您提前预警”并准其大胆献策；维尔福称篡位者在南方素为百姓痛恨，极易发动朗格多克与普罗旺斯群起抗击。" },
    { id: "F11_05", act: 1, mode: "主线+证物", label: "经加普与西斯特龙北进巴黎、多菲内山民尽系波拿巴党", detail: "当德雷答称拿破仑正经由加普（Gap）与西斯特龙（Sisteron）一路北进，以沉默承认其直扑巴黎；维尔福禀报残酷事实：多菲内民心与普罗旺斯、朗格多克截然相反，那里的山民都是波拿巴党人。" },
    { id: "F11_06", act: 1, mode: "主线+勘查+证物", label: "不知人马数目、臂板电报传来与国王拿破仑式抱臂", detail: "当德雷答不知随行兵力，急报仅写明登陆事实与行进路线，并满颊通红结巴承认急报系“通过臂板电报”送抵；路易十八向前迈步，宛如拿破仑惯常姿态般双臂交叉抱胸。" },
    { id: "F11_07", act: 2, mode: "主线", label: "七支同盟大军、流亡二十五年与权柄轰然炸裂", detail: "路易十八气得脸色发白，痛陈七支联合同盟大军才推翻那人、上天奇迹令朕流亡二十五年后重登先祖大位并苦心体察民情，眼看夙愿将成，手中权柄却轰然炸裂粉碎。" },
    { id: "F11_08", act: 2, mode: "主线+勘查", label: "“什么也没学到，什么都没忘掉”与君臣三态", detail: "当德雷低叹“天意注定”；路易十八冷讽敌人说中“我们什么也没学到，也什么都没忘掉”，宁可遭背叛也不愿毁于亲手提拔诸臣的无能与昏庸；当德雷瑟缩、布拉卡斯擦汗、维尔福暗笑身价倍增。" },
    { id: "F11_09", act: 2, mode: "主线", label: "靠电报知覆灭、宁登路易十六断头台不愿满城哄笑下阶", detail: "路易十八一眼看透王权悬临深渊，痛斥“覆灭，且靠电报得知覆灭！朕宁可登上兄长路易十六的断头台，也不愿在满城哄笑中被赶下杜伊勒里宫的台阶——您竟不知哄笑在法国有多大威力！”" },
    { id: "F11_10", act: 2, mode: "主线+勘查", label: "一百五十万秘密经费失明于六十法里与盛赞普通司法官", detail: "国王召维尔福上前，痛斥掌管衙门、密探、线人与一百五十万法郎秘密经费的当德雷竟不知距法国海岸区区六十法里之事，盛赞一介普通司法官若能调动臂板电报早就保住王冠，又借赞布拉卡斯坚持怀疑暗讽当德雷一小时前贬言。" },
    { id: "F11_11", act: 2, mode: "选择+主线", label: "惧提审唐泰斯抖出动机：维尔福谦辞反手救当德雷", detail: "维尔福虽见当德雷彻底完蛋，却怕绝望垮台的警务大臣提审唐泰斯把整盘阴谋动机抖个底朝天，遂反手相救，归功天意与机缘巧合、谦辞过誉，既保君王恩宠又赢得当德雷感激深意一眼。" },
    { id: "F11_12", act: 3, mode: "主线", label: "移交陆军大臣、嗤笑军情呈报与追问圣雅克街案", detail: "路易十八命布拉卡斯与当德雷退下称后续归陆军大臣职权；公爵称呈报证实军队忠心，国王嗤笑再不信呈报，却顺势追问圣雅克街那桩案子；维尔福失声惊呼旋即谢罪，获国王赐予发问资格。" },
    { id: "F11_13", act: 3, mode: "主线+证物", label: "凯斯内尔将军遭暗杀而非自杀、男仆梳头闻街名未闻门牌", detail: "路易十八断定效忠王室的凯斯内尔将军（General Quesnel）之死关联国内大阴谋（维尔福闻其名浑身一颤）；当德雷禀称将军离开波拿巴党俱乐部后遭暗杀，当日上午有陌生人约其圣雅克街相见，贴身男仆梳头时只听见街名未听清门牌号。" },
    { id: "F11_14", act: 3, mode: "主线+证物", label: "凶嫌体貌：五十至五十二岁、黑眉黑眼蓝礼服红花结", detail: "维尔福脸色阵红阵白，闻警方已追踪到约见者更惊魂失色；当德雷宣读男仆所报体貌：五十至五十二岁、肤黑、浓密杂乱粗黑眉下黑眼、厚胡须、扣到下巴的蓝色大礼服、扣眼别荣誉军团军官级红花结。" },
    { id: "F11_15", act: 3, mode: "主线+证物", label: "朱西耶纳街与雄鸡街拐角跟丢、扶椅喘息与严旨极刑", detail: "密探昨日盯上完全符合此描述的男子，却在朱西耶纳街（Rue de la Jussienne）与雄鸡街（Rue Coq-Héron）拐角跟丢；维尔福双腿发软急扶扶手椅背，闻其脱身才喘出一口气；国王严旨追捕凶手施以严酷极刑并讥警方空言“已盯上踪迹”。" },
    { id: "F11_16", act: 4, mode: "选择+主线", label: "国王含笑三连试探：图尔农街马德里旅馆与父子不睦", detail: "国王放维尔福歇息并连番试探：“当然下榻令尊府上吧？”（答图尔农街马德里旅馆）“已见过吧？”（答直奔布拉卡斯府）“接下来总要见吧？”（答想不会）；路易十八笑称忘了其与诺瓦蒂埃父子素来不睦，赞为献给王室的又一份牺牲。" },
    { id: "F11_17", act: 4, mode: "主线", label: "御解军官级荣誉军团十字勋章、布拉卡斯发委任状与虔吻", detail: "路易十八从蓝色礼服上（圣路易十字勋章旁、加尔默罗圣母与圣拉扎尔勋章之上）亲手解下荣誉军团十字勋章赐予维尔福；维尔福提醒乃军官级，国王笑叹“天哪（Ma foi）！无暇另觅，按原样收着”，命布拉卡斯寄委任状，维尔福含喜泪虔吻勋章。" },
    { id: "F11_18", act: 4, mode: "主线", label: "一小时离京返马赛、“鸿运之门”道别与出租马车美梦", detail: "国王谕令维尔福赴马赛立功、勿怕主动提醒记性短暂的君王，遣当德雷传陆军大臣、留布拉卡斯；走出杜伊勒里宫时当德雷赞“您迈进了鸿运之门，锦绣前程稳了”，维尔福低问“那还得等多久”，别过仕途终结的大臣搭出租马车驰入野心美梦。" },
    { id: "F11_19", act: 5, mode: "主线", label: "十分钟抵马德里旅馆、尖锐门铃与热尔曼逐字复述体貌", detail: "十分钟后维尔福回旅馆吩咐两小时备驿马并上早餐，正欲动叉门铃尖锐急响；男仆热尔曼禀称不肯通名陌生人点名求见，逐一答出体貌：约五十岁、同高、漆黑黑眼黑发黑眉、紧扣蓝色大礼服佩荣誉军团勋章——维尔福惨白失声“正是他！”。" },
    { id: "F11_20", act: 5, mode: "主线+推理", label: "诺瓦蒂埃径直推门、靠杖搁帽笑责与喝退惊愕热尔曼", detail: "那位两度被描绘的来人径直推门笑喝“哈，见鬼（pardieu）！难道马赛规矩是让儿子把老子晾在前厅干等吗？”；维尔福失声呼“父亲！”，诺瓦蒂埃把拐杖靠墙角、帽子搁椅上，笑责亲爱的热拉尔不够孝顺；维尔福喝退满脸惊愕的男仆热尔曼。" }
  ],

  ENTITIES: {
    louis18: {
      kind: "char", name: "国王路易十八", en: "King Louis XVIII",
      tier: "核心人物 · 法兰西波旁复辟国王", meta: "男 · 波旁王朝复辟君主 · 杜伊勒里宫",
      portrait: "louis18_neutral", aliases: ["路易十八", "国王陛下", "国王", "陛下"],
      bioByAct: [
        { minAct: 1, bio: "见当德雷惊惶失措猛地推开书桌厉声逼问；听闻拿破仑已于三月一日登陆法国昂蒂布附近胡安湾并正北进巴黎，骤然挺直身躯、宛如拿破仑般双臂交叉抱胸。", rel: "骤闻门廊惊变、推桌震怒的波旁君主" },
        { minAct: 2, bio: "痛陈七支同盟大军与二十五年流亡方得重登大位，一针见血痛斥朝臣“我们什么也没学到，也什么都没忘掉”，直言宁登兄长路易十六断头台也不愿在满城哄笑中被赶下杜伊勒里台阶，怒责当德雷坐拥一百五十万法郎经费却失明于六十法里之外。", rel: "痛切自省又冷峻问责诸臣的失势君王" },
        { minAct: 3, bio: "对呈报彻底失望之余，仍敏锐追问圣雅克街凯斯内尔将军一案，严旨追捕凶手施以严酷极刑。", rel: "从圣雅克街血案嗅出国内大阴谋的敏锐君主" },
        { minAct: 4, bio: "含笑连番试探维尔福与诺瓦蒂埃父子不睦后，随手从自己蓝色礼服上解下军官级荣誉军团十字勋章相赐，谕令维尔福火速返马赛效劳并提醒“君王记性向来短暂”。", rel: "边试探父子裂痕边亲解御勋笼络干吏的权谋君主" }
      ]
    },
    blacas: {
      kind: "char", name: "德·布拉卡斯公爵", en: "Duc de Blacas",
      tier: "核心人物 · 国王近臣公爵", meta: "男 · 50至52岁 · 灰发考究保王公爵",
      portrait: "blacas_neutral", aliases: ["德·布拉卡斯公爵", "布拉卡斯公爵", "德·布拉卡斯先生", "布拉卡斯", "公爵"],
      bioByAct: [
        { minAct: 1, bio: "见当德雷惊惧欲绝，猛地迈近一步代为求情辩解“我们大家都瞎了眼”——事到如今，让警务大臣压倒自己反比羞辱他于公爵更有利。", rel: "大难临头反替同僚当德雷求情的老练廷臣" },
        { minAct: 2, bio: "在路易十八辛辣讥讽诸臣无能昏庸时掏出手帕擦拭额汗，却获国王网开一面嘉许其“至少明智地坚持了怀疑”。", rel: "拭汗受赦、获君主肯定警觉之心的近臣" },
        { minAct: 4, bio: "在国王亲解军官级荣誉军团十字勋章赐予维尔福后，奉旨负责办妥并寄发委任状，并受命独自留在密室陪侍国王。", rel: "奉旨操办御赐勋章委任状、留侍君侧的心腹公爵" }
      ]
    },
    dandre: {
      kind: "char", name: "当德雷男爵", en: "Baron Dandré",
      tier: "主要人物 · 法国警务大臣", meta: "男 · 波旁王朝警务大臣（男爵）",
      portrait: "dandre_neutral", aliases: ["当德雷男爵", "当德雷先生", "警务大臣", "当德雷", "男爵"],
      bioByAct: [
        { minAct: 1, bio: "陷入绝望冲动险些扑倒在路易十八脚下，奉旨结巴禀报拿破仑二月二十六日离厄尔巴、三月一日登陆胡安湾并经加普与西斯特龙北进，满颊通红承认急报竟由臂板电报传来。", rel: "被臂板电报惊雷击垮、魂飞魄散的警务大臣" },
        { minAct: 2, bio: "在路易十八痛斥其坐拥一百五十万法郎秘密经费却盲于六十法里之外时瑟瑟发抖，向维尔福射出怨毒目光，却在维尔福反手谦辞相救后投去感激涕零的深意一眼。", rel: "仕途崩塌之际骤获维尔福伸手相扶的落难大臣" },
        { minAct: 3, bio: "禀明圣雅克街凯斯内尔将军遭蓄意暗杀，当庭宣读男仆所报五十至五十二岁黑眉黑眼蓝衣凶嫌体貌，以及昨日在朱西耶纳街与雄鸡街拐角跟丢的密探回报。", rel: "无意间在御前吐出逼近诺瓦蒂埃致命线索的警务大臣" },
        { minAct: 4, bio: "奉命去传唤陆军大臣，与维尔福一同走出杜伊勒里宫时诚恳感叹“您迈进了鸿运之门，锦绣前程稳了”，自己则仕途业已终结。", rel: "仕途告终却仍感念维尔福相救之情的落幕高官" }
      ]
    },
    villefort: {
      kind: "char", name: "热拉尔·德·维尔福", en: "Gérard de Villefort",
      tier: "核心人物 · 代理国王检察官", meta: "男 · 27岁 · 马赛代理国王检察官",
      portrait: "villefort_neutral", aliases: ["热拉尔·德·维尔福", "德·维尔福先生", "德·维尔福", "维尔福", "热拉尔"],
      bioByAct: [
        { minAct: 1, bio: "二十七岁的马赛代理国王检察官，在密室风暴中冷静建言可发动朗格多克与普罗旺斯抗敌，同时如实禀报多菲内山民尽系波拿巴党人。", rel: "在御前惊雷中沉着献策、获国王垂询的年轻司法官" },
        { minAct: 2, bio: "听国王盛赞自己胜过坐拥一百五十万法郎经费的警务部，内心暗笑却保持极度清醒：生怕绝望垮台的当德雷提审唐泰斯抖出全盘隐情，遂反手谦辞救下当德雷，赢得君宠又结盟友。", rel: "唯恐冤案败露而反手扶助政敌的冷酷算计者" },
        { minAct: 3, bio: "一闻“圣雅克街”与“凯斯内尔将军”便失声惊呼、浑身发颤；待听见黑眉蓝衣红花结体貌及雄鸡街拐角踪迹，更双腿发软急扶扶手椅背，闻其脱身才勉强喘过一口气。", rel: "被圣雅克街凶嫌体貌吓得魂飞魄散的隐秘知情人" },
        { minAct: 4, bio: "从容答过国王关于父亲的连环试探，含喜泪虔诚吻下路易十八亲解的军官级荣誉军团十字勋章，誓言一小时内离京返马赛，坐上出租马车沉入青云美梦。", rel: "胸佩御赐军官级十字勋章、春风得意的王室新贵" },
        { minAct: 5, bio: "回到图尔农街马德里旅馆正欲用早餐，听男仆热尔曼逐字报出与圣雅克街凶嫌分毫不差的来客体貌，脸色惨白失声喊出“正是他！”，随即迎面撞见径直推门而入的亲父诺瓦蒂埃。", rel: "美梦未醒便被亲父直闯房门堵个正着的狼狈儿子" }
      ]
    },
    noirtier: {
      kind: "char", name: "诺瓦蒂埃", en: "Monsieur Noirtier",
      tier: "核心人物 · 维尔福生父", meta: "男 · 50至52岁 · 前帝国参议员",
      portrait: "noirtier_neutral", aliases: ["诺瓦蒂埃先生", "诺瓦蒂埃", "父亲"],
      bioByAct: [
        { minAct: 4, bio: "维尔福极力切割的亲生父亲、前帝国参议员。路易十八含笑试探维尔福既未下榻父宅亦未登门拜见，特意将这段父子不睦夸赞为维尔福献给波旁王室的“又一份牺牲”。", rel: "在杜伊勒里宫被国王含笑提及的维尔福生父" },
        { minAct: 5, bio: "五十来岁、黑发黑眉黑眼，身着紧扣至下巴的蓝色大礼服、胸佩荣誉军团勋章——与警方追捕的圣雅克街凶嫌体貌丝毫不差。他不肯通报姓名，径直推门步入马德里旅馆套房，把拐杖靠进墙角、帽子搁在椅上，笑责“亲爱的热拉尔”把老子晾在前厅不够孝顺。", rel: "无视通报礼数、径直推门直面亲子的铁腕老革命家" }
      ]
    },
    germain: {
      kind: "char", name: "热尔曼", en: "Germain",
      tier: "次要人物 · 维尔福贴身男仆", meta: "男 · 维尔福贴身男仆 · 随侍旅馆",
      portrait: "germain_neutral", aliases: ["热尔曼"],
      bioByAct: [
        { minAct: 5, bio: "随维尔福下榻图尔农街马德里旅馆的贴身男仆。听见尖锐门铃后开门迎客，面对不肯报名的黑发蓝衣陌生人一一回答主人急促盘问；见陌生人径直推门被老爷唤作“父亲”，满脸藏不住的惊愕奉命退下。", rel: "见证惊天父子骤然相逢、满脸惊愕退下的男仆" }
      ]
    },
    quesnel: {
      kind: "char", name: "凯斯内尔将军", en: "General Quesnel",
      tier: "谜案焦点 · 圣雅克街遇害将军", meta: "男 · 外传亲帝实则效忠国王之将军",
      portrait: null, badge: "⚔", aliases: ["凯斯内尔将军", "凯斯内尔"],
      bioByAct: [
        { minAct: 3, bio: "外界以为效忠拿破仑、路易十八却断定实则效忠王室的将军。离开一家波拿巴党俱乐部后离奇死亡，警方查明绝非自杀而是蓄意暗杀；遇害当日上午曾有一名蓝衣黑眉男子约其赴圣雅克街会面。", rel: "离奇丧命于圣雅克街暗算、震动王宫与维尔福的将军" }
      ]
    },
    edmond: {
      kind: "char", name: "爱德蒙·唐泰斯", en: "Edmond Dantès",
      tier: "幕后隐患 · 维尔福心头暗刺", meta: "男 · 19岁 · 羁押狱中的法老号大副",
      portrait: null, badge: "⚓", aliases: ["爱德蒙·唐泰斯", "唐泰斯", "爱德蒙"],
      bioByAct: [
        { minAct: 2, bio: "此刻正身陷马赛伊夫堡深牢，连自己都不知早已化作杜伊勒里宫暗斗的隐秘筹码——维尔福之所以在御前反手救下濒临垮台的当德雷，正是生怕绝望的警务大臣一怒之下提审唐泰斯，把维尔福整盘阴谋动机抖个底朝天。", rel: "远在伊夫堡却仍令维尔福忌惮万分的冤狱活口" }
      ]
    },
    gulf_juan_route: {
      kind: "lore", name: "1815年法兰西政局与南法军情", en: "1815 France & Southern Military Route",
      tier: "1815年3月政局与地理", meta: "杜伊勒里宫 · 厄尔巴岛 · 南法三省与电报",
      portrait: null, badge: "🗺", aliases: ["杜伊勒里宫", "波拿巴党", "篡位者", "拿破仑", "厄尔巴岛", "胡安湾", "昂蒂布", "两百五十法里", "加普", "西斯特龙", "多菲内", "朗格多克", "普罗旺斯", "臂板电报", "六十法里", "路易十六", "断头台", "一百五十万法郎"],
      bioByAct: [
        { minAct: 1, bio: "1815年2月26日拿破仑离开厄尔巴岛，3月1日在距巴黎约两百五十法里的法国昂蒂布（Antibes）附近胡安湾（Gulf of Juan）小港登陆。为避开亲王室的普罗旺斯与朗格多克沿海，他取道阿尔卑斯山麓的加普（Gap）与西斯特龙（Sisteron），直插波拿巴党山民云集的多菲内（Dauphiné）省北进；急报经光学臂板电报送抵杜伊勒里宫。", rel: "震碎波旁复辟幻梦的南法登陆与北进路线" },
        { minAct: 2, bio: "路易十八在杜伊勒里宫震怒中提及兄长路易十六1793年所登断头台，宁登断头台也不愿被满城哄笑赶下王宫台阶；又痛斥警务大臣掌管每年一百五十万法郎秘密经费，竟盲于距法国海岸区区六十法里之外。", rel: "波旁王朝的历史创伤与高昂警务暗账" }
      ]
    },
    rue_saint_jacques_case: {
      kind: "lore", name: "圣雅克街与巴黎雄鸡街拐角", en: "Rue Saint-Jacques & Rue Coq-Héron",
      tier: "1815年巴黎警务密案坐标", meta: "圣雅克街 · 朱西耶纳街 · 雄鸡街",
      portrait: null, badge: "🕯", aliases: ["圣雅克街", "朱西耶纳街", "雄鸡街", "波拿巴党俱乐部"],
      bioByAct: [
        { minAct: 3, bio: "凯斯内尔将军在巴黎左岸圣雅克街（Rue Saint-Jacques）波拿巴党俱乐部外遭暗算；警方密探追踪那名约见将军的蓝衣红花结男子，却在巴黎右岸朱西耶纳街（Rue de la Jussienne）与雄鸡街（Rue Coq-Héron）拐角跟丢——而雄鸡街十三号正是维尔福在马赛烧毁的那封大元帅密信的收信地址！", rel: "把巴黎血案与维尔福亲父死死缠在一起的街角坐标" }
      ]
    },
    legion_honor_order: {
      kind: "lore", name: "荣誉军团与波旁王室勋衔", en: "Legion of Honor & Royal Orders",
      tier: "1815年法兰西勋衔制度", meta: "荣誉军团军官级 · 圣路易与圣拉扎尔勋章",
      portrait: null, badge: "🎖", aliases: ["荣誉军团", "军官级十字勋章", "十字勋章", "红花结", "圣路易十字勋章", "加尔默罗圣母与圣拉扎尔勋章", "委任状"],
      bioByAct: [
        { minAct: 3, bio: "荣誉军团勋章（Legion of Honor）由拿破仑创立、复辟后仍获保留；其中“军官级（Officer）”比普通骑士级高出一阶，常服可在礼服扣眼佩戴鲜红丝绸花结（rosette）。", rel: "令维尔福浑身发冷的军官级红花结标识" },
        { minAct: 4, bio: "路易十八常在蓝色礼服上将荣誉军团十字勋章佩于圣路易十字勋章（Cross of St. Louis）旁、加尔默罗圣母与圣拉扎尔勋章（Order of Notre-Dame-du-Mont-Carmel and St. Lazare）之上，竟随手解下这枚军官级御勋赐予维尔福，并命布拉卡斯补发委任状。", rel: "波旁君主破例亲解赐予维尔福的高阶御勋" }
      ]
    },
    hotel_madrid_tournon: {
      kind: "lore", name: "图尔农街与马德里旅馆", en: "Rue de Tournon & Hotel de Madrid",
      tier: "1815年巴黎左岸地标", meta: "卢森堡宫北侧 · 图尔农街马德里旅馆",
      portrait: null, badge: "🏛", aliases: ["图尔农街", "马德里旅馆"],
      bioByAct: [
        { minAct: 4, bio: "图尔农街（Rue de Tournon）位于巴黎左岸卢森堡宫正北，马德里旅馆（Hotel de Madrid）是外省体面官员常驻之地。维尔福抵京后刻意避开雄鸡街父宅，独自下榻此间旅馆。", rel: "维尔福进京刻意避开父宅所选的左岸旅馆" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral: "沉静", amused: "诙谐", shrewd: "冷峭", serious: "震怒",
    anxious: "忧切", shocked: "惊愕", panic: "失色", charm: "谦雅", stern: "决断"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "独立叙事声优 · 杜伊勒里与马德里旅馆", tier: "独立旁白",
      gender: "male", age: "沉稳中低音", ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，穿针引线展现王室惊雷与旅馆推门悬崖"
    },
    louis18: {
      name: "国王路易十八", role: "波旁复辟国王 · 杜伊勒里密室", tier: "专属声优",
      gender: "male", age: "威严沧桑帝王男声", ring: "ring-morrel", ringColor: "#3e64a8", entityId: "louis18",
      defaultPitch: 0.84, defaultRate: 0.90,
      sampleLine: "我们什么也没学到，也什么都没忘掉！",
      voiceNote: "沿用第十章固定君主声线，由震怒斥臣转为冷笑试探与亲解御勋"
    },
    blacas: {
      name: "德·布拉卡斯公爵", role: "约50岁 · 国王近臣公爵", tier: "专属声优",
      gender: "male", age: "忧切老练贵族男声", ring: "ring-fernand", ringColor: "#8a4b68", entityId: "blacas",
      defaultPitch: 0.88, defaultRate: 0.94,
      sampleLine: "陛下，我们大家都瞎了眼，警务大臣不过同众人一样蒙在鼓里！",
      voiceNote: "沿用第十章固定公爵声线，惊涛骇浪中护僚稳局"
    },
    dandre: {
      name: "当德雷男爵", role: "法国警务大臣", tier: "专属声优",
      gender: "male", age: "颤抖惶恐官僚男声", ring: "ring-danglars", ringColor: "#6b737d", entityId: "dandre",
      defaultPitch: 0.92, defaultRate: 0.96,
      sampleLine: "陛下，那篡位者已于二月二十六日离开厄尔巴岛，并于三月一日登陆了！",
      voiceNote: "沿用第十章固定警务大臣声线，绝望颤抖中吐露胡安湾与圣雅克街密情"
    },
    villefort: {
      name: "热拉尔·德·维尔福", role: "27岁 · 马赛代理国王检察官", tier: "专属声优",
      gender: "male", age: "清冷圆滑野心男声", ring: "ring-narrator", ringColor: "#5c7ca8", entityId: "villefort",
      defaultPitch: 1.02, defaultRate: 0.96,
      sampleLine: "一小时之内臣便动身离开巴黎！",
      voiceNote: "沿用第六至十章固定声线，危局救敌、闻父惊悸、受勋狂喜收放自如"
    },
    noirtier: {
      name: "诺瓦蒂埃", role: "50至52岁 · 维尔福生父", tier: "专属声优",
      gender: "male", age: "深沉威严铁血中低音", ring: "ring-narrator", ringColor: "#4a5d78", entityId: "noirtier",
      defaultPitch: 0.80, defaultRate: 0.88,
      sampleLine: "难道马赛的规矩是让儿子把老子晾在前厅干等吗？",
      voiceNote: "第十一章重磅登场新声线，低沉从容、带着老派革命家的锐利嘲讽与压迫感"
    },
    germain: {
      name: "热尔曼", role: "维尔福贴身男仆", tier: "次要声优",
      gender: "male", age: "拘谨恭顺仆役男声", ring: "ring-narrator", ringColor: "#8a8578", entityId: "germain",
      defaultPitch: 1.04, defaultRate: 1.02,
      sampleLine: "一件扣得严严实实的蓝色大礼服，胸前佩着荣誉军团勋章。",
      voiceNote: "第十一章旅馆男仆声线，语速略快、毕恭毕敬又掩不住惊愕"
    }
  },

  STAGE_ANCHORS: {
    bg_tuileries_crisis: {
      chars: {
        villefort: { x: 16, y: 62, w: 22, h: 52, label: "手扶椅背暗察风云的代理检察官维尔福" },
        louis18:   { x: 40, y: 60, w: 26, h: 48, label: "推桌而起、抱臂震怒的国王路易十八" },
        dandre:    { x: 70, y: 73, w: 34, h: 36, label: "惊惶失措几欲跪倒的警务大臣当德雷" },
        blacas:    { x: 84, y: 60, w: 24, h: 50, label: "迈步护僚拭汗的布拉卡斯公爵" }
      },
      props: [
        { id: "telegraph_slip", x: 60, y: 70, w: 14, h: 12, label: "传自胡安湾的臂板电报急件", keywords: ["电报", "急报", "胡安湾", "昂蒂布", "加普", "西斯特龙", "两百五十法里", "二月二十六日", "三月一日", "三月三日"] },
        { id: "walnut_desk", x: 60, y: 61, w: 28, h: 16, label: "被国王猛地推开的胡桃木书桌", keywords: ["书桌", "经费", "一百五十万", "呈报", "六十法里", "天意", "无能"] },
        { id: "gilded_armchair", x: 14, y: 76, w: 26, h: 34, label: "维尔福双腿发软急忙扶住的鎏金扶手椅", keywords: ["扶手椅", "凯斯内尔", "圣雅克街", "雄鸡街", "朱西耶纳街", "红花结", "胡须", "蓝色"] },
        { id: "arched_window", x: 20, y: 24, w: 24, h: 36, label: "杜伊勒里宫拱形高窗与多菲内风暴", keywords: ["杜伊勒里", "断头台", "路易十六", "台阶", "多菲内", "朗格多克", "普罗旺斯", "同盟", "流亡"] }
      ]
    },
    cg_legion_cross: {
      chars: {
        louis18:   { x: 24, y: 66, w: 42, h: 56, label: "亲解御勋含笑试探的路易十八" },
        villefort: { x: 68, y: 66, w: 40, h: 64, label: "含喜泪虔诚受勋的维尔福" },
        blacas:    { x: 89, y: 61, w: 20, h: 54, label: "奉旨操办委任状的布拉卡斯公爵" }
      },
      props: [
        { id: "legion_cross", x: 51, y: 58, w: 14, h: 16, label: "国王亲解的军官级荣誉军团十字勋章", keywords: ["勋章", "十字", "军官级", "圣路易", "委任状", "吻", "圣拉扎尔", "加尔默罗圣母"] },
        { id: "royal_desk", x: 40, y: 73, w: 44, h: 16, label: "王宫御案与马赛急召圣谕", keywords: ["父亲", "令尊", "诺瓦蒂埃", "马德里旅馆", "图尔农街", "马赛", "一小时", "记性"] },
        { id: "arched_window", x: 82, y: 27, w: 24, h: 38, label: "杜伊勒里宫高窗与鸿运之门", keywords: ["杜伊勒里", "鸿运", "前程", "陆军大臣", "马车", "美梦", "野心"] }
      ]
    },
    bg_hotel_madrid_door: {
      chars: {
        villefort: { x: 29, y: 57, w: 24, h: 32, label: "僵立餐桌旁脸色惨白的维尔福" },
        noirtier:  { x: 68, y: 62, w: 24, h: 46, label: "不请自入、径直推门的父亲诺瓦蒂埃" },
        germain:   { x: 82, y: 59, w: 14, h: 36, label: "门侧满脸惊愕的男仆热尔曼" }
      },
      props: [
        { id: "breakfast_table", x: 36, y: 72, w: 32, h: 16, label: "刚摆上却未动叉的旅馆早餐桌", keywords: ["早餐", "动叉", "驿马", "两小时", "十分钟", "旅馆"] },
        { id: "red_rosette_coat", x: 69, y: 50, w: 14, h: 14, label: "紧扣蓝色大礼服与荣誉军团红花结", keywords: ["礼服", "蓝色", "勋章", "黑眉", "黑眼", "五十", "陌生人"] },
        { id: "cane_hat", x: 67, y: 68, w: 24, h: 20, label: "靠进墙角的拐杖与搁在椅上的礼帽", keywords: ["拐杖", "帽子", "墙角", "椅上", "孝顺", "热拉尔"] },
        { id: "suite_doorway", x: 74, y: 48, w: 36, h: 56, label: "被径直推开的马德里旅馆套房大门", keywords: ["门铃", "推门", "前厅", "门外", "退下", "惊愕"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "胡安湾惊雷 · 臂板电报" },
    { id: 2, label: "第二幕", title: "断头台与哄笑 · 反手救敌" },
    { id: 3, label: "第三幕", title: "圣雅克街暗杀 · 雄鸡街魅影" },
    { id: 4, label: "第四幕", title: "试探父子 · 御赐军官勋章" },
    { id: 5, label: "第五幕", title: "马德里旅馆 · 父亲径直推门" }
  ],

  SCRIPT: [
    /* ==================== ACT 1: 胡安湾登陆惊雷 · 臂板电报震动杜伊勒里 ==================== */
    {
      id: "c11_01", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 巴黎杜伊勒里宫国王密室", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "门廊剧变瞬间，国王猛地推开书桌",
      text: "见当德雷惊惶失措，路易十八猛地推开面前书桌！布拉卡斯骤然迈近一步，心中暗觉此刻护僚反更有利。",
      covers: ["F11_01"], sourceIdx: 0
    },
    {
      id: "c11_02", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 厉声喝问魂飞魄散的大臣", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "目光如电，直逼惊惶欲绝的当德雷",
      text: "男爵，您这是怎么了？魂飞魄散的——莫非正与布拉卡斯禀告、德·维尔福方才证实的事有关？",
      callback: {
        fromLabel: "承接 · 第十章第6幕",
        title: "十分钟前当德雷回署查报，折返门廊惨白剧颤",
        quote: "“啊，当德雷先生回来了！”德·布拉卡斯脱口惊呼。就在这一瞬间，警务大臣现身门廊，面无人色、浑身剧颤，几乎随时要晕厥过去。",
        note: "上一章末尾门廊凝固的死寂，在这一声推桌厉喝中轰然炸裂。"
      },
      covers: ["F11_01"], sourceIdx: 0
    },
    {
      id: "c11_03", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 绝望冲动险扑御前", pov: "当德雷视角",
      speaker: "dandre", emotion: "panic", tone: "双膝发软险些扑倒脚下，哀声结巴",
      text: "哦，陛下——天大的灾祸！臣实在可怜透顶，臣永远也无法原谅自己！",
      covers: ["F11_01"], sourceIdx: 0
    },
    {
      id: "c11_04", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 退步皱眉下旨逼问", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "后退一步皱紧眉头，威严下旨",
      text: "先生，朕命令您说！究竟出了什么事？",
      covers: ["F11_01"], sourceIdx: 0
    },
    {
      id: "c11_05", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 二月二十六日离厄尔巴，三月一日登陆", pov: "当德雷视角",
      speaker: "dandre", emotion: "panic", tone: "惨白着脸吐出晴天霹雳",
      text: "陛下，那篡位者已于二月二十六日离开厄尔巴岛，并于三月一日登陆了！",
      covers: ["F11_02"], sourceIdx: 0
    },
    {
      id: "c11_06", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 急切追问登陆地", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "仍抱最后一线侥幸，急声追问",
      text: "在哪儿登陆？在意大利吗？",
      covers: ["F11_02"], sourceIdx: 0
    },
    {
      id: "c11_07", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 法兰西昂蒂布附近胡安湾", pov: "当德雷视角",
      speaker: "dandre", emotion: "panic", tone: "每个地名都似重锤砸落御前",
      text: "在法兰西，陛下——就在昂蒂布附近、胡安湾的一处小港口！",
      covers: ["F11_02"], sourceIdx: 0
    },
    {
      id: "c11_08", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 两百五十法里外，迟至三月三日方知", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "惊怒交加，斥其荒谬绝伦",
      text: "三月一日就在距巴黎两百五十法里的胡安湾登陆，您今天三月三日才知？您非收假报便是疯了！",
      covers: ["F11_02"], sourceIdx: 0
    },
    {
      id: "c11_09", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 疑手下暗通款曲", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "闻确凿无疑，挺直身躯震怒大喊",
      text: "在法兰西！篡位者踏上了法兰西土地！他们根本没监视此人——说不定原本就与他暗通款曲！",
      covers: ["F11_03"], sourceIdx: 0
    },
    {
      id: "c11_10", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 布拉卡斯高声护僚", pov: "布拉卡斯视角",
      speaker: "blacas", emotion: "anxious", tone: "廷臣惊惧胜过党争，急替当德雷开脱",
      text: "陛下，当德雷先生绝非叛国之人！我们大家都瞎了眼，警务大臣不过同众人一样蒙在鼓里罢了！",
      subtext: {
        label: "掀开面具 · 廷臣为何反替死对头求情",
        text: "布拉卡斯心里飞快盘算：事已至此，羞辱警务大臣毫无益处，反倒是拉着同僚共担“大家都瞎了眼”的失察之责，对自己的政治前途更有利。"
      },
      covers: ["F11_03"], sourceIdx: 0
    },
    {
      id: "c11_11", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 维尔福欲言又止赢御准", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "脱口欲言又立刻顿住躬身，深谙进退",
      text: "可是——请陛下恕罪，臣一时忠心切切失了分寸。恳请陛下宽宥！",
      covers: ["F11_04"], sourceIdx: 0
    },
    {
      id: "c11_12", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 唯独您提前预警，请献补救之策", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "转向维尔福，特许其大胆直陈",
      text: "说吧，先生，尽管大胆说！唯独您提前向我们预警了这场灾祸；眼下也请帮我们想想补救之策。",
      covers: ["F11_04"], sourceIdx: 0
    },
    {
      id: "c11_13", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 朗格多克与普罗旺斯皆恨篡位者", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "不卑不亢剖析南方民心",
      text: "陛下，篡位者在南方素为百姓痛恨；他若贸然深入南方，发动朗格多克与普罗旺斯抗击实属易事！",
      covers: ["F11_04"], sourceIdx: 0
    },
    {
      id: "c11_14", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 经加普与西斯特龙北进", pov: "当德雷视角",
      speaker: "dandre", emotion: "panic", tone: "面如死灰补出拿破仑真实路线",
      text: "那自然不假——可他眼下正经由加普与西斯特龙一路北进！",
      covers: ["F11_05"], sourceIdx: 0
    },
    {
      id: "c11_15", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 沉默等同承认直扑巴黎", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "见当德雷沉默默认，立刻转向维尔福急问",
      text: "莫非他正朝巴黎挺进？那多菲内呢，先生——您觉得能像发动普罗旺斯那样发动多菲内吗？",
      covers: ["F11_05"], sourceIdx: 0
    },
    {
      id: "c11_16", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 残酷事实：多菲内山民都是波拿巴党", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "语气沉痛却字字如冰锥刺骨",
      text: "陛下，臣痛心不得不禀告残酷事实：多菲内与普罗旺斯截然相反——那里的山民都是波拿巴党人！",
      covers: ["F11_05"], sourceIdx: 0
    },
    {
      id: "c11_17", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 追问兵力与刻薄冷笑", pov: "路易十八视角",
      speaker: "louis18", emotion: "shrewd", tone: "低喃他消息灵通，闻当德雷答不知便挂起冷笑",
      text: "手下带了多少人马？您竟不知道！当然咯，这点军情想必无关紧要吧？",
      covers: ["F11_06"], sourceIdx: 0
    },
    {
      id: "c11_18", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 双颊通红承认臂板电报", pov: "当德雷视角",
      speaker: "dandre", emotion: "panic", tone: "低头满颊泛红，结结巴巴吐出电报二字",
      text: "急报只写了登陆事实和路线，实在无从得知兵力……急报是……通过臂板电报送到臣手里的，陛下。",
      covers: ["F11_06"], sourceIdx: 0
    },
    {
      id: "c11_19", act: 1, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 拿破仑式交叉抱臂", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "极具讽刺的一步，君主竟摆出宿敌姿态",
      text: "听闻竟靠臂板电报才得知惊变，路易十八向前迈出一步，宛如拿破仑惯常姿态般把双臂交叉抱在胸前！",
      covers: ["F11_06"], sourceIdx: 0,
      unlockRel: "rel_gulf_juan",
      unlockNote: "note_gulf_juan_route"
    },

    /* ==================== ACT 2: 什么也没学到，什么都没忘掉 · 维尔福反手救当德雷 ==================== */
    {
      id: "c11_20", act: 2, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 七支同盟大军与二十五年流亡", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "气得脸色发白，字字痛彻心扉",
      text: "七支同盟大军才推翻那人！上天奇迹令朕流亡二十五年重登大位，如今夙愿将成，权柄竟轰然粉碎！",
      covers: ["F11_07"], sourceIdx: 1
    },
    {
      id: "c11_21", act: 2, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 哀叹天意注定", pov: "当德雷视角",
      speaker: "dandre", emotion: "panic", tone: "在时势重压下颤抖嘟囔",
      text: "陛下，这是天意注定啊！",
      covers: ["F11_08"], sourceIdx: 1
    },
    {
      id: "c11_22", act: 2, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 千古名句：什么也没学到，什么都没忘掉", pov: "路易十八视角",
      speaker: "louis18", emotion: "shrewd", tone: "辛辣讽刺直刺满朝亲信，字字见血",
      text: "敌人的讥讽一语中的：我们什么也没学到，也什么都没忘掉！朕竟不是遭背叛，而是毁于诸臣的无能昏庸！",
      covers: ["F11_08"], sourceIdx: 1
    },
    {
      id: "c11_23", act: 2, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 君臣三态：瑟缩、拭汗与暗笑", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "一场暴怒照出三副截然不同的官场心肠",
      text: "当德雷瑟瑟发抖，布拉卡斯掏帕擦去额汗；唯独维尔福暗暗微笑，切身感到了自己身价倍增！",
      covers: ["F11_08"], sourceIdx: 1
    },
    {
      id: "c11_24", act: 2, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 宁登路易十六断头台，不愿满城哄笑下阶", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "看透王权悬临深渊，厉声痛陈哄笑之毒",
      text: "覆灭，竟靠电报得知！朕宁登兄长路易十六的断头台，也不愿在满城哄笑中被赶下杜伊勒里宫台阶！",
      covers: ["F11_09"], sourceIdx: 1
    },
    {
      id: "c11_25", act: 2, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 召维尔福上前对质", pov: "路易十八视角",
      speaker: "louis18", emotion: "shrewd", tone: "压下当德雷哀求，扬声唤出年轻司法官",
      text: "上前一步，德·维尔福先生！告诉这位大人，事前洞察他一无所知的一切，原来并非不可能！",
      covers: ["F11_10"], sourceIdx: 1
    },
    {
      id: "c11_26", act: 2, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 哀辩实在无从刺探", pov: "当德雷视角",
      speaker: "dandre", emotion: "panic", tone: "做垂死辩白，愈显苍白无力",
      text: "陛下，那人向全世界守口如瓶的机密，臣实在不可能刺探到啊！",
      covers: ["F11_10"], sourceIdx: 1
    },
    {
      id: "c11_27", act: 2, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 痛斥一百五十万秘密经费失明于六十法里", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "字字如鞭，抽打无能警务机器",
      text: "握着衙门、密探和一百五十万法郎秘密经费，竟不知距海岸六十法里之事？一介司法官反倒胜过您！",
      covers: ["F11_10"], sourceIdx: 1
    },
    {
      id: "c11_28", act: 2, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 誉维尔福保王冠、借布拉卡斯暗讽旧言", pov: "路易十八视角",
      speaker: "louis18", emotion: "shrewd", tone: "盛赞维尔福之余，暗讽一小时前当德雷的傲慢",
      text: "他若有权调动臂板电报，早就保住朕的王冠！布拉卡斯，至少您坚持怀疑，没把他斥作贪功妄言！",
      covers: ["F11_10"], sourceIdx: 1
    },
    {
      id: "c11_29", act: 2, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 怨毒目光与维尔福的瞬间警觉", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "警务大臣怨毒瞪来，维尔福却瞬间算清隐忧",
      text: "当德雷射来怨毒目光；维尔福虽知他已完蛋，却怕这大臣绝望之际提审唐泰斯，把阴谋动机抖个底朝天！",
      covers: ["F11_11"], sourceIdx: 1,
      unlockChars: ["edmond"]
    },
    {
      id: "c11_30", act: 2, type: "ECHO_CHOICE", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 落井下石抑或反手相救", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "盛赞如烈酒令人陶醉，却更须提防绝望之敌",
      text: "（暗忖）当德雷已失圣宠，可他临垮台前若提审唐泰斯便会毁了我！我该痛打落水狗，还是伸手扶他一把？",
      covers: ["F11_11"], sourceIdx: 1,
      choice: {
        eyebrow: "命运回响 · 权臣倾覆之际的冷血算术",
        title: "面对已无可挽回却握有狱政余威的当德雷，维尔福会顺势乘胜追击，还是反手替政敌说情？",
        desc: "在杜伊勒里宫，一个绝望的大臣随时可能去提审马赛牢房里的爱德蒙。进入原著的精明权术，或推演落井下石的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】归功天意与巧合，谦辞过誉反手扶住当德雷",
            sub: "不损君王恩宠半分，同时把濒死的警务大臣拉成必要时可倚仗的盟友，免得他提审唐泰斯",
            covers: ["F11_11"]
          },
          {
            isCanon: false,
            label: "【假如推演】趁国王震怒落井下石，痛斥警务部贻误军机并请领密探大权",
            sub: "推演若逼死当德雷，绝望的大臣会在撤职前查出什么致命底细",
            echoBeats: [
              { speaker: "villefort", emotion: "stern", text: "陛下明鉴，警务部十一日不查新报确属渎职，恳请陛下彻查南法全部密案！" },
              { speaker: "dandre", emotion: "panic", text: "好个德·维尔福！既然你非要置我于死地，我倒要立刻提审你关在马赛的那个水手！" },
              { speaker: "narrator", emotion: "neutral", text: "——回响收束：正因算准绝望之敌最危险，正史里维尔福克制住狂喜，反手递出了救命梯子。" }
            ]
          }
        ]
      }
    },
    {
      id: "c11_31", act: 2, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 谦辞过誉，赢得当德雷感激一眼", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "恭顺谦退，把功劳推给天意与机缘",
      text: "陛下，此事结局全凭天意，臣不过凭机缘巧合尽了微末忠心！请莫赐过誉，免得日后收回美意！",
      subtext: {
        label: "掀开面具 · 一箭双雕的官场高招",
        text: "当德雷立刻向维尔福投去感激涕零的深意一眼——维尔福心里雪亮：自己丝毫未损国王恩宠，又稳稳按住了提审唐泰斯的最大隐患。"
      },
      covers: ["F11_11"], sourceIdx: 1,
      unlockRel: "rel_rescue_dandre"
    },
    {
      id: "c11_32", act: 2, type: "INSPECT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 杜伊勒里风暴密室四处细节勘查", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "一纸臂板电报震碎王座幻梦，四人神态尽显危机众生相",
      text: "暴怒与权谋在拱窗密室交织。请点击画面中四处关键细节，细察波旁王宫骤逢惊雷的每一道裂痕。",
      sourceIdx: 1,
      hotspots: [
        {
          id: "hs_c11_telegraph", x: 60, y: 70,
          tag: "臂板电报", title: "胡安湾惊雷 · 三月三日急电",
          body: "急报经光学臂板电报送抵，仅写明二月二十六日离厄尔巴、三月一日登陆昂蒂布胡安湾并经加普与西斯特龙北进，却连随行兵力都无从得知。",
          quote: "“陛下，实在无从得知；急报上仅仅写明了登陆事实以及篡位者行进的路线。”",
          unlockClue: "胡安湾臂板电报",
          covers: ["F11_02", "F11_06"]
        },
        {
          id: "hs_c11_louis", x: 40, y: 58,
          tag: "抱臂君主", title: "拿破仑式抱臂 · 痛陈哄笑之毒",
          body: "路易十八猛推书桌、如拿破仑般交叉双臂，痛斥朝臣“什么也没学到，也什么都没忘掉”，宁登兄长路易十六断头台也不愿被哄笑赶下台阶。",
          quote: "“路易十八向前迈出一步，宛如拿破仑惯常的姿态般把双臂交叉抱在胸前。”",
          unlockClue: "什么也没学到，什么都没忘掉",
          covers: ["F11_06", "F11_08"]
        },
        {
          id: "hs_c11_dandre", x: 73, y: 62,
          tag: "落难大臣", title: "一百五十万法郎经费 · 失明六十法里",
          body: "坐拥衙门、密探、线人与一百五十万法郎秘密经费的当德雷，却在距法国海岸区区六十法里外彻底失明，在国王厉斥下险些扑倒御前。",
          quote: "“一位掌管衙门、密探、线人并握有一百五十万法郎秘密经费的大臣，竟说‘实在不可能’知晓距法国海岸区区六十法里外发生的事！”",
          unlockClue: "一百五十万秘密经费失察",
          covers: ["F11_01", "F11_10"]
        },
        {
          id: "hs_c11_villefort", x: 18, y: 60,
          tag: "维尔福暗笑", title: "反手救敌 · 唯恐提审唐泰斯",
          body: "布拉卡斯擦汗、当德雷发抖之际，维尔福暗暗微笑却克制不落井下石——生怕垮台大臣提审爱德蒙抖出隐情，反手谦辞赢得当德雷感激一眼。",
          quote: "“事实上，这位在权势鼎盛时没能挖出拿破仑机密的大臣，难保不会在垮台绝望之际提审唐泰斯，从而把维尔福整盘阴谋的动机抖个底朝天。”",
          unlockClue: "反手救当德雷",
          covers: ["F11_08", "F11_11"]
        }
      ]
    },

    /* ==================== ACT 3: 圣雅克街暗杀案 · 雄鸡街拐角消失的黑眉蓝衣人 ==================== */
    {
      id: "c11_33", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 移交陆军大臣与嗤笑呈报", pov: "路易十八视角",
      speaker: "louis18", emotion: "shrewd", tone: "打发二臣退下，话锋却陡然转向巴黎血案",
      text: "二位退下吧，余下归陆军大臣管！公爵，别提什么军队忠心呈报——男爵，圣雅克街那桩案子如何了？",
      callback: {
        fromLabel: "呼应 · 第十章第5幕",
        title: "路易十八方才刚在密室提起圣雅克街",
        quote: "“……近来我们也收到风声，称波拿巴党人的俱乐部一直在圣雅克街（Rue Saint-Jacques）秘密集会。”",
        note: "谁料半小时前随口提及的这条街，此刻竟骤然牵出一桩直指巴黎核心的政治谋杀案！"
      },
      covers: ["F11_12"], sourceIdx: 2
    },
    {
      id: "c11_34", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 失声惊呼圣雅克街", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "克制不住脱口惊呼，旋即急忙补救谢罪",
      text: "圣雅克街的案子！请陛下恕罪，臣一片赤诚忘了宫廷礼数——并非忘了铭刻肺腑的敬畏！",
      covers: ["F11_12"], sourceIdx: 2
    },
    {
      id: "c11_35", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 凯斯内尔将军之死关联大阴谋", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "准维尔福发问，驳回当德雷推脱并点出将军之名",
      text: "您今天挣得了发问资格！男爵，凯斯内尔将军之死与大局休戚相关，说不定正能引出国内大阴谋！",
      covers: ["F11_12", "F11_13"], sourceIdx: 2,
      unlockChars: ["quesnel"]
    },
    {
      id: "c11_36", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 闻将军之名浑身一颤", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "名字落地瞬间，维尔福脊背窜起寒意",
      text: "一听“凯斯内尔将军”之名，维尔福浑身猛地一颤！当德雷随即低声禀报了警方刚查获的案情详情。",
      covers: ["F11_13"], sourceIdx: 2
    },
    {
      id: "c11_37", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 并非自杀而是蓄意暗杀", pov: "当德雷视角",
      speaker: "dandre", emotion: "neutral", tone: "按案卷如实禀报波拿巴党俱乐部线索",
      text: "陛下，将军绝非自杀而是蓄意暗杀！他失踪前刚离开波拿巴党俱乐部，上午曾有陌生人约赴圣雅克街。",
      covers: ["F11_13"], sourceIdx: 2
    },
    {
      id: "c11_38", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 男仆梳头听见街名未听清门牌号", pov: "当德雷视角",
      speaker: "dandre", emotion: "neutral", tone: "维尔福听得脸色阵红阵白，性命似悬唇齿",
      text: "可惜将军的贴身男仆当时正替主人梳头，只听见陌生人提起圣雅克街，却没听清门牌号。",
      covers: ["F11_13"], sourceIdx: 2
    },
    {
      id: "c11_39", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 国王垂询与“已追踪到此人”", pov: "路易十八视角",
      speaker: "louis18", emotion: "shrewd", tone: "锐目转向阵红阵白的维尔福试探",
      text: "德·维尔福，凯斯内尔实则对朕忠心耿耿，您不觉得他死于波拿巴党暗算吗？警方已追踪到那人了！",
      covers: ["F11_14"], sourceIdx: 2
    },
    {
      id: "c11_40", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 惊魂失声追问“追踪到他了？”", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "强装镇定应和，闻“追踪到”仍险些失态",
      text: "极有可能，陛下——不过警方查出的就只有这些吗？什么，已经追踪到他了？",
      covers: ["F11_14"], sourceIdx: 2
    },
    {
      id: "c11_41", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 致命体貌：黑眉黑眼蓝礼服红花结", pov: "当德雷视角",
      speaker: "dandre", emotion: "neutral", tone: "逐字念出男仆供述，每字都如冰刃刮骨",
      text: "五十至五十二岁、肤黑、粗黑眉下黑眼、厚胡须，穿扣到下巴蓝色大礼服，别荣誉军团军官级红花结！",
      covers: ["F11_14"], sourceIdx: 2
    },
    {
      id: "c11_42", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 朱西耶纳街与雄鸡街拐角跟丢", pov: "当德雷视角",
      speaker: "dandre", emotion: "neutral", tone: "报出昨日密探盯梢与失踪的街角坐标",
      text: "昨天密探盯上个与此描述丝毫不差的男子，却在朱西耶纳街与雄鸡街拐角跟丢了！",
      callback: {
        fromLabel: "呼应 · 第七章第5幕",
        title: "马赛壁炉中烧毁的那封大元帅密信地址",
        quote: "“巴黎雄鸡街十三号，诺瓦蒂埃先生。”他喃喃低语，脸色惨白得更无一丝血色。",
        note: "雄鸡街拐角、五十余岁、黑眉黑眼、荣誉军团军官红花结——警方追捕的谋杀主嫌，分明直指维尔福的亲生父亲！"
      },
      covers: ["F11_15"], sourceIdx: 2,
      unlockNote: "note_learnt_nothing_quesnel"
    },
    {
      id: "c11_43", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 双腿发软扶住椅背，闻脱身方喘气", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "几乎跪倒御前，直到“跟丢”二字才勉强稳住",
      text: "维尔福双腿发软几欲跪倒，急忙扶住扶手椅背；直到听闻陌生人甩掉跟踪密探，他才勉强透出一口气！",
      covers: ["F11_15"], sourceIdx: 2
    },
    {
      id: "c11_44", act: 3, type: "BEAT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 严旨追捕施以极刑，维尔福强压惊惧", pov: "路易十八视角",
      speaker: "louis18", emotion: "serious", tone: "冷斥警方空言“已盯上踪迹”，下令严酷极刑",
      text: "继续追捕此人！无论凶手是不是波拿巴党，朕都要施以严酷极刑！别光嘴上说“已盯上踪迹”！",
      subtext: {
        label: "掀开面具 · 竭尽全部城府压住的寒栗",
        text: "当德雷信誓旦旦表态“此案定叫陛下彻底满意”；一旁的维尔福用尽毕生城府，才勉强没把国王“严酷极刑”四个字激起的森寒惊惧露在脸上。"
      },
      covers: ["F11_15"], sourceIdx: 2,
      unlockRel: "rel_quesnel_clue"
    },
    {
      id: "c11_45", act: 3, type: "DOCUMENT_INSPECT", stage: "bg_tuileries_crisis", cam: "cam-wide",
      location: "1815.3.3 · 巴黎警务部双份急报御览合卷", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "军情电报与血案体貌并置案头，处处直击维尔福命门",
      text: "警务部当日急报正摊在御前。请点查三处暗红虚线标记，核对震碎王宫与逼近维尔福身世的关键铁证。",
      covers: ["F11_02", "F11_05", "F11_06", "F11_13", "F11_14", "F11_15"], sourceIdx: 2,
      document: {
        eyebrow: "✉️ 证物亲检 · 1815年3月3日法国警务部御前紧急合报",
        title: "警务大臣当德雷亲呈 · 南方臂板急电与圣雅克街案情摘录",
        subtitle: "点击公文上带暗红虚线标记的 3 处关键条目，串起拿破仑登陆路线与雄鸡街凶嫌铁证",
        envelope: "法国警务部绝密急件 · 1815年3月3日呈杜伊勒里宫御览",
        dateLine: "巴黎警务部 · 1815年3月3日",
        salutation: "陛下圣鉴：兹将本日奉召核查之南方急电及圣雅克街案新获线索汇呈如下：",
        handwritingStyle: "formal-serif",
        waxSeal: "急",
        paragraphs: [
          [
            "一、南方军情（由光学臂板电报接力传抵）：",
            { markId: "m_c11_landing", text: "篡位者于2月26日离开厄尔巴岛，3月1日在距巴黎两百五十法里之昂蒂布附近胡安湾小港登陆，现经加普与西斯特龙一路北进；电报未载随行人数。" }
          ],
          [
            "二、圣雅克街凯斯内尔将军命案（查系蓄意暗杀）：",
            { markId: "m_c11_valet", text: "将军失踪前甫离波拿巴党俱乐部。当日上午有陌生男子登门约其赴圣雅克街会面；贴身男仆梳头时闻其街名而未闻门牌号，详供体貌：年五十至五十二岁，肤黑，浓密粗黑眉下生黑眼，蓄厚胡须，身着扣至下巴之蓝色大礼服，扣眼佩荣誉军团军官级红花结。" }
          ],
          [
            "三、密探昨日盯梢回禀：",
            { markId: "m_c11_corner", text: "昨日（3月2日）密探在街头盯上与上述描述丝毫不差之男子，追踪至朱西耶纳街与雄鸡街拐角处失踪，现正全力缉捕。" }
          ]
        ],
        enExcerpt: "“Yesterday a person exactly corresponding with this description was followed, but he was lost sight of at the corner of the Rue de la Jussienne and the Rue Coq-Héron.”",
        marks: [
          {
            id: "m_c11_landing",
            label: "铁证 ① · 胡安湾登陆与加普—西斯特龙北进",
            tag: "军情惊雷",
            body: "二月二十六日离厄尔巴、三月一日登胡安湾、经加普与西斯特龙直插波拿巴党山民云集的多菲内——拿破仑避开保王派重镇普罗旺斯，直扑巴黎。",
            quote: "“陛下，那篡位者已于二月二十六日离开厄尔巴岛，并于三月一日登陆了……在昂蒂布附近、胡安湾的一处小港口……正经由加普与西斯特龙一路北进。”",
            unlockClue: "加普西斯特龙北进路线",
            covers: ["F11_02", "F11_05", "F11_06"]
          },
          {
            id: "m_c11_valet",
            label: "铁证 ② · 男仆详供：黑眉蓝礼服与军官级红花结",
            tag: "体貌画像",
            body: "五十至五十二岁、肤黑、粗黑眉黑眼厚胡须、扣至下巴的蓝色大礼服、扣眼别荣誉军团军官级红花结——这副极具辨识度的画像，让身旁的维尔福瞬间脸色阵红阵白。",
            quote: "“年纪五十至五十二岁，肤色黝黑，浓密杂乱的粗黑眉毛下生着一双黑眼，蓄着浓厚胡须；身穿一件扣到下巴的蓝色大礼服，扣眼里别着荣誉军团军官级红花结。”",
            unlockClue: "黑眉蓝衣红花结画像",
            covers: ["F11_13", "F11_14"]
          },
          {
            id: "m_c11_corner",
            label: "铁证 ③ · 朱西耶纳街与雄鸡街拐角失踪",
            tag: "致命街角",
            body: "密探恰好在朱西耶纳街与雄鸡街拐角跟丢目标——而雄鸡街十三号正是维尔福在马赛亲手焚毁的大元帅密信上写给生父诺瓦蒂埃的地址！维尔福双腿发软急扶扶手椅背。",
            quote: "“昨天密探盯上了一个与这番描述丝毫不差的男子，却在朱西耶纳街（Rue de la Jussienne）与雄鸡街（Rue Coq-Héron）拐角跟丢了。”",
            unlockClue: "雄鸡街黑眉蓝衣人",
            covers: ["F11_15"]
          }
        ],
        doneButtonLabel: "合上急报 · 应对国王试探 ▶"
      }
    },

    /* ==================== ACT 4: 试探父子裂痕 · 亲赐军官级荣誉军团十字勋章 ==================== */
    {
      id: "c11_46", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 一句“下榻令尊府上”激起晕眩", pov: "路易十八视角",
      speaker: "louis18", emotion: "shrewd", tone: "话锋温软却暗藏试探利刃，直问其父",
      text: "德·维尔福，长途奔波疲惫不堪，快回去歇息吧——您当然是下榻在令尊府上吧？",
      covers: ["F11_16"], sourceIdx: 3,
      unlockChars: ["noirtier"]
    },
    {
      id: "c11_47", act: 4, type: "ECHO_CHOICE", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 一阵晕眩袭来，如何应对父子试探", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "心头一阵晕眩，迅速在微笑君主前表态",
      text: "（暗忖）一阵晕眩猛然袭上心头！陛下刚下令严办雄鸡街凶嫌，转头就问我住没住父亲府上！",
      covers: ["F11_16"], sourceIdx: 3,
      choice: {
        eyebrow: "命运回响 · 帝王含笑试探下的父子切割",
        title: "刚听完雄鸡街追捕令，路易十八便含笑追问“下榻令尊府上吧”——维尔福会彻底撇清与生父往来，还是顺口敷衍称稍后去探望？",
        desc: "老练君王的随口一问绝非闲谈。进入原著滴水不漏的冷酷切割，或推演流露一丝父子温情的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】干脆答下榻图尔农街马德里旅馆、直奔布拉卡斯府、不打算见父亲",
            sub: "彻底坐实自己与诺瓦蒂埃政治决裂的清白姿态，迎合国王的试探",
            covers: ["F11_16"]
          },
          {
            isCanon: false,
            label: "【假如推演】含糊答称虽住旅馆，离京前总该尽点礼数去父宅请安",
            sub: "推演在波旁君主面前流露半点父子情分，会招来怎样的猜忌",
            echoBeats: [
              { speaker: "villefort", emotion: "neutral", text: "臣下榻图尔农街马德里旅馆，不过离京前或许还是顺道去给家父请个安。" },
              { speaker: "louis18", emotion: "shrewd", text: "哦？那您可得当心别在雄鸡街拐角撞上警务部的密探——布拉卡斯，替朕记下这番孝心。" },
              { speaker: "narrator", emotion: "neutral", text: "——回响收束：深知君王绝非随口闲谈，正史里维尔福用三声干脆否认与生父划清了界线。" }
            ]
          }
        ]
      }
    },
    {
      id: "c11_48", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 否认住父宅：图尔农街马德里旅馆", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "克制住晕眩，报出巴黎左岸旅馆地址",
      text: "没有，陛下，臣下榻在图尔农街的马德里旅馆。",
      covers: ["F11_16"], sourceIdx: 3
    },
    {
      id: "c11_48b", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 国王步步紧逼连问两句", pov: "路易十八视角",
      speaker: "louis18", emotion: "shrewd", tone: "笑意渐深，一连追问是否见过或打算见令尊",
      text: "不过您已经见过令尊了吧？那么您接下来总要去见他吧？",
      covers: ["F11_16"], sourceIdx: 3
    },
    {
      id: "c11_48c", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 三问三答，彻底划清父子界线", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "滴水不漏地坐实父子隔绝姿态",
      text: "陛下，臣一抵京便直奔布拉卡斯公爵府；至于接下来——臣想不会，陛下。",
      covers: ["F11_16"], sourceIdx: 3
    },
    {
      id: "c11_49", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 含笑赞赏“为王室作出的又一份牺牲”", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "那丝微笑分明透露连番追问绝非闲谈",
      text: "啊，朕倒忘了您与诺瓦蒂埃先生父子素来不睦——这也是您为王室大业作出的又一份牺牲，理当厚赏！",
      callback: {
        fromLabel: "呼应 · 第十章第4幕",
        title: "路易十八传见维尔福前对布拉卡斯的毒辣论断",
        quote: "“……我说过维尔福极富野心——为了满足这份野心，维尔福会牺牲一切，哪怕是他的亲生父亲！”",
        note: "国王亲口试探出三声冷冰冰的否定，彻底验证了自己半小时前看穿维尔福野心的毒辣眼光。"
      },
      covers: ["F11_16"], sourceIdx: 3,
      unlockRel: "rel_father_distance"
    },
    {
      id: "c11_50", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 谦称圣眷已超平生奢望", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "躬身致谢，谦恭表态别无他求",
      text: "陛下对臣垂青至此，这份恩赏早已远远超出臣平生最大奢望，臣别无他求！",
      covers: ["F11_17"], sourceIdx: 3
    },
    {
      id: "c11_50b", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 亲解蓝色礼服上的荣誉军团十字勋章", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "国王抬手解下贴身御勋，举座动容",
      text: "国王笑言绝不相忘，从圣路易十字勋章旁、加尔默罗圣母与圣拉扎尔勋章上解下荣誉军团十字勋章相递！",
      covers: ["F11_17"], sourceIdx: 3
    },
    {
      id: "c11_51", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 提醒“这是一枚军官级十字勋章”", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "既惊且喜，恭敬提醒勋阶超格",
      text: "陛下，陛下弄错了，这是一枚军官级十字勋章呀！",
      covers: ["F11_17"], sourceIdx: 3
    },
    {
      id: "c11_52", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · “天哪！按原样收着”，命布拉卡斯发委任状", pov: "路易十八视角",
      speaker: "louis18", emotion: "amused", tone: "豪迈挥手，随口许下超格破例殊荣",
      text: "天哪（Ma foi）！既如此按原样收着吧，朕没工夫另找了！布拉卡斯，办妥委任状寄给德·维尔福！",
      covers: ["F11_17"], sourceIdx: 3,
      unlockRel: "rel_legion_cross",
      unlockNote: "note_legion_hotel_madrid"
    },
    {
      id: "c11_53", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 喜泪盈眶虔吻御勋、恭请圣谕", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "眼中涌满喜悦与骄傲的泪水，虔诚吻下勋章",
      text: "臣谢陛下隆恩！那么容臣斗胆请问，陛下有何圣谕差遣臣效劳？",
      covers: ["F11_17", "F11_18"], sourceIdx: 3
    },
    {
      id: "c11_54", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 谕令速返马赛立下莫大功劳", pov: "路易十八视角",
      speaker: "louis18", emotion: "neutral", tone: "叮嘱歇足精神，点明马赛才是建功要地",
      text: "好好歇足精神；记住，倘若您在巴黎替朕使不上力，您在马赛却能立下莫大功劳！",
      covers: ["F11_18"], sourceIdx: 3
    },
    {
      id: "c11_55", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 一小时内动身离开巴黎", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "躬身立誓，恨不能即刻飞离险地巴黎",
      text: "陛下，一小时之内臣便动身离开巴黎！",
      subtext: {
        label: "掀开面具 · 急于一小时离京的真实隐情",
        text: "表面是忠勇赴任，实则维尔福巴不得一秒都不在巴黎多留——只要立刻远赴马赛，就能远离雄鸡街血案与随时可能撞见的亲生父亲。"
      },
      covers: ["F11_18"], sourceIdx: 3
    },
    {
      id: "c11_56", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 君王记性短暂，传唤陆军大臣、留布拉卡斯", pov: "路易十八视角",
      speaker: "louis18", emotion: "neutral", tone: "嘱其莫怕主动提醒，旋即传陆军大臣、独留公爵",
      text: "去吧！万一朕忘了您（君王记性向来短暂），别怕提醒朕。男爵，快去传唤陆军大臣。布拉卡斯，您留步！",
      covers: ["F11_18"], sourceIdx: 3
    },
    {
      id: "c11_57", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 步出杜伊勒里宫，当德雷赞“鸿运之门”", pov: "当德雷视角",
      speaker: "dandre", emotion: "neutral", tone: "走出杜伊勒里宫时诚恳叹赞，自己仕途已尽",
      text: "啊，先生，走出杜伊勒里宫我得说一句——您真是迈进了鸿运之门，您的锦绣前程稳了！",
      covers: ["F11_18"], sourceIdx: 3
    },
    {
      id: "c11_58", act: 4, type: "BEAT", stage: "cg_legion_cross", cam: "cam-wide",
      location: "1815.3.3 · 出租马车里的青云美梦", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "别过仕途终结的大臣，野心肆意驰骋",
      text: "维尔福嘀咕着“那还得等多久”，别过仕途终结的大臣招停出租马车跃入，靠上坐垫任野心美梦驰骋。",
      covers: ["F11_18"], sourceIdx: 3,
      unlockRel: "rel_depart_tuileries"
    },

    /* ==================== ACT 5: 图尔农街马德里旅馆 · 父亲径直推门而入 ==================== */
    {
      id: "c11_59", act: 5, type: "BEAT", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "1815.3.3 · 图尔农街马德里旅馆套房", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "十分钟抵旅馆，刚要动叉门铃骤然尖响",
      text: "十分钟后维尔福回旅馆吩咐两小时备驿马并上早餐；正要动叉，门铃尖锐急响，门外竟有人念出他名字！",
      covers: ["F11_19"], sourceIdx: 4,
      unlockChars: ["germain"]
    },
    {
      id: "c11_60", act: 5, type: "BEAT", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "1815.3.3 · 拒报姓名的神秘来客", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "惊疑这么快怎会有人知晓行踪，连声盘问",
      text: "这么快怎么会有人知道我在这儿？怎么了，谁按铃？谁找我？",
      covers: ["F11_19"], sourceIdx: 4
    },
    {
      id: "c11_61", act: 5, type: "BEAT", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "1815.3.3 · 不肯通报姓名的陌生人", pov: "热尔曼视角",
      speaker: "germain", emotion: "neutral", tone: "毕恭毕敬回禀，却不知句句敲响丧钟",
      text: "老爷，是一位不肯通报姓名的陌生人；他提了您的名字，说想跟您面谈。",
      covers: ["F11_19"], sourceIdx: 4
    },
    {
      id: "c11_62", act: 5, type: "BEAT", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "1815.3.3 · 急促连问年龄、身高与发色", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "心跳如擂鼓，语速骤快追问体貌",
      text: "他是什么模样的人？高还是矮？黑发还是金发？穿的什么衣服？",
      covers: ["F11_19"], sourceIdx: 4
    },
    {
      id: "c11_63", act: 5, type: "BEAT", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "1815.3.3 · 逐字吻合圣雅克街凶嫌体貌", pov: "热尔曼视角",
      speaker: "germain", emotion: "neutral", tone: "如实描绘那副令人窒息的容貌衣着",
      text: "约莫五十来岁、跟您差不多高；黑眼黑发黑眉，穿扣得严严实实的蓝色大礼服，胸前佩荣誉军团勋章！",
      covers: ["F11_19"], sourceIdx: 4
    },
    {
      id: "c11_64", act: 5, type: "BEAT", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "1815.3.3 · 惨白失声“正是他！”", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "面如死灰，嗓音骤然发颤",
      text: "正是他！",
      covers: ["F11_19"], sourceIdx: 4
    },
    {
      id: "c11_65", act: 5, type: "BEAT", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "1815.3.3 · 径直推门步入，笑喝“哈，见鬼！”", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "amused", tone: "无视通报礼数径直推门，低沉威严夹着冷哂",
      text: "哈，见鬼（pardieu）！讲这么多繁文缛节干什么？难道马赛规矩是让儿子把老子晾在前厅干等吗？",
      covers: ["F11_20"], sourceIdx: 4
    },
    {
      id: "c11_66", act: 5, type: "BEAT", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "1815.3.3 · 失声唤“父亲！”", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "满腔震惊脱口而出，不敢置信",
      text: "父亲！我果然没猜错，我早料到一定是您！",
      covers: ["F11_20"], sourceIdx: 4
    },
    {
      id: "c11_66b", act: 5, type: "BEAT", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "1815.3.3 · 拐杖靠墙角、帽子搁椅上", pov: "全知巴黎",
      speaker: "narrator", emotion: "neutral", tone: "泰然自若，宛如回到自家厅堂",
      text: "来人从容把拐杖靠进墙角、帽子搁在椅上，向惊魂未定的儿子淡淡开口。",
      covers: ["F11_20"], sourceIdx: 4
    },
    {
      id: "c11_67", act: 5, type: "BEAT", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "1815.3.3 · 笑责“亲爱的热拉尔”不够孝顺", pov: "诺瓦蒂埃视角",
      speaker: "noirtier", emotion: "stern", tone: "目光锐利沉稳，语气带着老派讥诮",
      text: "既然早料到是我，那容我直言，亲爱的热拉尔——把我晾在门外可实在算不上孝顺呀。",
      covers: ["F11_20"], sourceIdx: 4
    },
    {
      id: "c11_68", act: 5, type: "BEAT", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "1815.3.3 · 屏退惊愕男仆", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "强作镇定，压低嗓音屏退男仆",
      text: "退下吧，热尔曼。",
      covers: ["F11_20"], sourceIdx: 4
    },
    {
      id: "c11_69", act: 5, type: "DEDUCE", stage: "bg_hotel_madrid_door", cam: "cam-wide",
      location: "第十一章终幕 · 父子相对、暴风将至", pov: "读者洞察",
      speaker: "narrator", emotion: "neutral", tone: "男仆满脸惊愕退下，套房门阖上，暴风雨一触即发",
      text: "男仆热尔曼满脸藏不住的惊愕退出了房间。套房大门缓缓阖上，波旁新贵与波拿巴党父亲正面相对！",
      covers: ["F11_20"], sourceIdx: 4,
      deduce: {
        mode: "link",
        unlockRel: "rel_father_enters",
        eyebrow: "章末洞察推理 · 透视维尔福两度变色的致命链条",
        title: "红线连结：胡安湾惊雷与旅馆推门的四方棋局",
        desc: "点选左侧关键事件卡片，再点击右侧对应人物，用红线拼齐第十一章里交缠在一起的四重生死暗线：",
        clues: ["反手救当德雷", "雄鸡街黑眉蓝衣人", "胡安湾臂板电报"],
        suspectOrder: [2, 3, 0, 1],
        linkPairs: [
          {
            id: "p_louis18",
            tag: "胡安湾电报",
            clueTitle: "惊闻登陆戛纳急颁荣誉军团军官勋章",
            clueDesc: "面对失控政局急需能臣，把先知般呈警的年轻检察官引为心腹",
            suspectName: "路易十八",
            suspectRole: "法兰西复辟国王",
            avatarKey: "louis18_serious",
            wrongHint: "是谁在读完胡安湾臂板电报后，当场亲授荣誉军团军官十字勋章？"
          },
          {
            id: "p_dandre",
            tag: "反手保位",
            clueTitle: "惨白失魂却意外被维尔福出言救下",
            clueDesc: "维尔福怕他绝望垮台前提审马赛牢房里的唐泰斯，故意反手替他开脱",
            suspectName: "当德雷",
            suspectRole: "王国警务大臣",
            avatarKey: "dandre_panic",
            wrongHint: "是谁拿着惊雷急报踉跄折返门廊、险被撤职却被维尔福反手相救？"
          },
          {
            id: "p_villefort",
            tag: "御前假誓",
            clueTitle: "吻下御赐勋章并发誓绝不探望生父",
            clueDesc: "刚在国王面前大表忠心、又因听见雄鸡街三字两度面无人色",
            suspectName: "德·维尔福",
            suspectRole: "马赛代理国王检察官",
            avatarKey: "villefort_stern",
            wrongHint: "是谁在杜伊勒里宫一面领勋表忠，一面心惊肉跳怕牵连马赛旧案？"
          },
          {
            id: "p_noirtier",
            tag: "雄鸡街凶嫌",
            clueTitle: "圣雅克街案通缉体貌＋径直推开旅馆房门",
            clueDesc: "黑发黑眉蓝礼服踪迹指向雄鸡街，此刻竟不请自来闯入儿子套房",
            suspectName: "诺瓦蒂埃",
            suspectRole: "前帝国参议员 · 维尔福生父",
            avatarKey: "noirtier_stern",
            wrongHint: "警方在雄鸡街拐角跟丢的黑眉蓝衣人、此刻正推门而入的究竟是谁？"
          }
        ],
        successFeedback: "完全正确！大仲马用精密草蛇灰线把两条致命危机死死绞在一起：前脚维尔福才在国王面前发誓“不打算见父亲”并吻下御赐军官勋章，后脚全城通缉的亲父诺瓦蒂埃已径直推开了他的旅馆房门！",
        options: [
          {
            correct: false,
            label: "A. 维尔福其实是暗中效忠拿破仑的波拿巴党人，故意救当德雷是为了放走拿破仑",
            feedback: "不对！维尔福是狂热的功利野心家，他救当德雷完全出于自保——怕绝望垮台的警务大臣提审马赛牢房里的爱德蒙·唐泰斯。"
          },
          {
            correct: true,
            label: "B. 他怕垮台的当德雷绝望提审唐泰斯抖出自己焚信害人隐情，故反手相救；而警方追捕的圣雅克街暗杀凶嫌体貌与雄鸡街拐角踪迹，竟与此刻径直推门的生父诺瓦蒂埃完全吻合！",
            feedback: "完全正确！大仲马用精密草蛇灰线把两条致命危机死死绞在一起：前脚维尔福才在国王面前发誓“不打算见父亲”并吻下御赐军官勋章，后脚全城通缉的亲父诺瓦蒂埃已径直推开了他的旅馆房门！"
          },
          {
            correct: false,
            label: "C. 维尔福担心路易十八错颁军官级荣誉军团十字勋章会遭布拉卡斯公爵弹劾",
            feedback: "不对！路易十八爽快地说“按原样收着吧”并亲命布拉卡斯补发委任状，真正令维尔福双腿发软、面无人色的，是圣雅克街凶嫌的雄鸡街踪迹与直闯房门的父亲。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_tuileries_bourbon",
      title: "1815年波旁复辟宫廷与光学臂板电报网",
      body: "1815年春，复辟不足一年的波旁王朝在巴黎杜伊勒里宫面临剧烈暗流：对外倚仗克劳德·夏普发明的光学臂板电报（telegraph）高塔接力传讯，晴日只需数小时即可由外省传抵京师，却因编码简短常无法附带兵力细目；对内则由掌管巨额秘密经费的警务部严密监控巴黎各派政治俱乐部。"
    },
    {
      id: "note_gulf_juan_route",
      title: "胡安湾登陆与加普—西斯特龙北进路线",
      body: "1815年2月26日拿破仑率部离开厄尔巴岛，3月1日在距巴黎两百五十法里的法国昂蒂布（Antibes）附近胡安湾（Gulf of Juan）登陆，3月3日急报经光学臂板电报传抵杜伊勒里宫。深知沿海普罗旺斯与朗格多克保王势力强盛，他果断改由阿尔卑斯山麓的加普（Gap）与西斯特龙（Sisteron）直插波拿巴党山民云集的多菲内（Dauphiné）。"
    },
    {
      id: "note_learnt_nothing_quesnel",
      title: "复辟名言与巴黎右岸雄鸡街坐标",
      body: "“我们什么也没学到，也什么都没忘掉”（We have learnt nothing, forgotten nothing!）是波旁复辟时期广为流传的政坛名句，讽刺流亡二十五年的旧王朝仍墨守成规；大仲马借路易十八自嘲之口道出，极富悲剧张力。圣雅克街（Rue Saint-Jacques）位于巴黎左岸，而警方密探跟丢蓝衣凶嫌的朱西耶纳街（Rue de la Jussienne）与雄鸡街（Rue Coq-Héron）则位于巴黎右岸，正是维尔福亲父诺瓦蒂埃的住处所在。"
    },
    {
      id: "note_legion_hotel_madrid",
      title: "荣誉军团军官级勋章、王室勋衔与图尔农街",
      body: "荣誉军团勋章（Legion of Honor）由拿破仑创立、波旁复辟后予以保留，其中“军官级（Officer）”高于普通骑士级，日常可在礼服扣眼佩戴鲜红丝绸花结（rosette）。路易十八常在蓝色礼服上将它佩于圣路易十字勋章旁、加尔默罗圣母与圣拉扎尔勋章之上，随手解下“军官级”赐予27岁的维尔福堪称破格殊荣。图尔农街（Rue de Tournon）位于巴黎左岸卢森堡宫正北，马德里旅馆（Hotel de Madrid）是外省官员常驻之所。"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段：胡安湾登陆惊雷、多菲内山民与臂板电报",
      cn: "见当德雷惊惶欲绝，路易十八猛地推开面前书桌厉声逼问；布拉卡斯迈步护僚（此时让警务大臣压倒自己反比羞辱他更有利）。当德雷险些扑倒国王脚下，奉旨结巴禀报：篡位者已于二月二十六日离开厄尔巴岛，三月一日在距巴黎两百五十法里的法兰西昂蒂布附近胡安湾小港登陆，直到今日三月三日方才得知。路易十八怒疑暗通款曲，布拉卡斯高声辩称“我们大家都瞎了眼”；维尔福获御准大胆献策，称极易发动痛恨篡位者的朗格多克与普罗旺斯，却在听闻当德雷答称拿破仑正经由加普与西斯特龙北进巴黎后，痛心禀报多菲内山民尽系波拿巴党人。当德雷不知随行兵力，红着脸承认急报系通过臂板电报传来；路易十八向前迈步，宛如拿破仑般把双臂交叉抱在胸前。",
      en: "At the sight of this agitation Louis XVIII. pushed from him violently the table at which he was sitting… “Well, sire, the usurper left Elba on the 26th February, and landed on the 1st of March… In France, sire,—at a small port, near Antibes, in the Gulf of Juan… advancing by Gap and Sisteron… By the telegraph, sire.” Louis XVIII. advanced a step, and folded his arms over his chest as Napoleon would have done."
    },
    {
      act: 2, title: "第二段：“什么也没学到，什么都没忘掉”与维尔福反手救当德雷",
      cn: "路易十八气得脸色发白，痛陈七支同盟大军推翻那人、上天奇迹令朕流亡二十五年后重登大位，如今手中权柄却轰然粉碎；闻当德雷低叹“天意注定”，更辛辣自嘲“我们什么也没学到，也什么都没忘掉”，宁可登上兄长路易十六的断头台，也不愿靠电报得知覆灭、在满城哄笑中被赶下杜伊勒里台阶。当德雷瑟缩、布拉卡斯擦汗，维尔福却暗笑身价倍增。国王召维尔福上前，怒斥坐拥衙门、密探与一百五十万法郎秘密经费的当德雷竟不知距法国海岸六十法里之事，盛赞一介普通司法官若有权调动臂板电报早已保住王冠，又赞布拉卡斯坚持怀疑以暗讽当德雷一小时前旧言。维尔福深知当德雷已完蛋，却生怕绝望大臣提审唐泰斯抖出全盘阴谋动机，反手以天意机缘谦辞相救，既保君宠又赢得当德雷感激深意一眼。",
      en: "“What our enemies say of us is then true. We have learnt nothing, forgotten nothing!… I would rather mount the scaffold of my brother, Louis XVI., than thus descend the staircase at the Tuileries driven away by ridicule… fifteen hundred thousand francs for secret service money… at sixty leagues from the coast of France!” … Villefort came to the rescue of the crest-fallen minister, instead of aiding to crush him."
    },
    {
      act: 3, title: "第三段：圣雅克街凯斯内尔将军暗杀案与雄鸡街拐角黑眉蓝衣人",
      cn: "路易十八打发二臣退下称后续归陆军大臣职权，嗤笑再不信所谓军队忠心呈报，话锋陡转追问圣雅克街一案。维尔福失声惊呼旋即谢罪，获赐发问资格；路易十八断定效忠王室的凯斯内尔将军之死关联国内大阴谋（维尔福闻其名浑身一颤）。当德雷禀称将军离开波拿巴党俱乐部后遭蓄意暗杀而非自杀，当日上午陌生人约其圣雅克街碰面，贴身男仆梳头时只听见街名未听清门牌号，却供出详尽体貌：五十至五十二岁、肤黑、浓密粗黑眉下黑眼、厚胡须、扣到下巴的蓝色大礼服、扣眼别荣誉军团军官级红花结——昨日密探盯上完全吻合者，却在朱西耶纳街与雄鸡街拐角跟丢！维尔福双腿发软急扶扶手椅背，闻其脱身才勉强喘气；国王严旨追捕凶手施以严酷极刑，维尔福竭尽城府强压寒栗。",
      en: "“Yet, speaking of reports, baron, what have you learned with regard to the affair in the Rue Saint-Jacques?… the death of General Quesnel will, perhaps, put us on the direct track of a great internal conspiracy.” … “He is a man of from fifty to fifty-two years of age, dark, with black eyes covered with shaggy eyebrows, and a thick moustache… blue frock-coat, buttoned up to the chin… rosette of an officer of the Legion of Honor… lost sight of at the corner of the Rue de la Jussienne and the Rue Coq-Héron.”"
    },
    {
      act: 4, title: "第四段：国王含笑试探父子裂痕、亲解军官级十字勋章与赴马赛急谕",
      cn: "路易十八放维尔福歇息，含笑连番试探：“当然下榻令尊府上吧？”一阵晕眩袭来，维尔福干脆答下榻图尔农街马德里旅馆、抵京直奔布拉卡斯府且不打算见父亲。国王微微一笑称忘了其与诺瓦蒂埃父子不睦，赞为献给王室的又一份牺牲，随即亲手从自己常穿蓝色礼服上（圣路易十字勋章旁、加尔默罗圣母与圣拉扎尔勋章之上）解下荣誉军团十字勋章赐予维尔福；维尔福提醒乃军官级十字勋章，国王笑叹“天哪（Ma foi）！无暇另觅，按原样收着”，命布拉卡斯办妥委任状寄送。维尔福喜泪盈眶虔诚吻下勋章，领命速返马赛效力并誓言一小时内离京；国王嘱其莫怕主动提醒记性短暂的君王，遣当德雷传陆军大臣、留布拉卡斯。步出杜伊勒里宫时当德雷感叹“您迈进了鸿运之门，锦绣前程稳了”，维尔福低问“那还得等多久”，别过仕途终结的大臣搭上出租马车，沉入野心美梦。",
      en: "“Of course you stopped at your father’s?” … “No, sire, I alighted at the Hotel de Madrid, in the Rue de Tournon.” … “I forgot you and M. Noirtier are not on the best terms possible…” … “_Ma foi!_ take it, such as it is… Blacas, let it be your care to see that the brevet is made out…” … “you entered by luck’s door—your fortune is made.”"
    },
    {
      act: 5, title: "第五段：图尔农街马德里旅馆门铃急响与父亲诺瓦蒂埃径直推门",
      cn: "十分钟后维尔福回到马德里旅馆，吩咐两小时后备好驿马并端上早餐；刚要动叉，门铃尖锐急响。男仆热尔曼开门禀称一名不肯通报姓名的陌生人点名求见；维尔福急促连问体貌，热尔曼一一答出：约五十来岁、与您同高、漆黑黑眼黑发黑眉、扣得严严实实的蓝色大礼服佩荣誉军团勋章——维尔福脸色惨白脱口而出“正是他！”。话音未落，那位两度被描绘容貌的来人已径直推门步入，笑喝“哈，见鬼（pardieu）！难道马赛的规矩是让儿子把老子晾在前厅干等吗？”。维尔福失声呼喊“父亲！”，诺瓦蒂埃从容把拐杖靠进墙角、帽子搁在椅上，笑责亲爱的热拉尔把父亲晾在门外实在算不上孝顺；维尔福喝声“退下吧，热尔曼”，男仆满脸藏不住的惊愕退出了房间。",
      en: "Ten minutes afterwards Villefort reached his hotel… “In a blue frock-coat, buttoned up close, decorated with the Legion of Honor.” “It is he!” said Villefort, turning pale. “Eh, _pardieu!_… Is it the custom in Marseilles for sons to keep their fathers waiting in their anterooms?” “Father!” cried Villefort… “Leave us, Germain,” said Villefort. The servant quitted the apartment with evident signs of astonishment."
    }
  ],

  QA_PRESETS: [
    {
      q: "拿破仑究竟是什么时候在法国哪里登陆的？行军路线为什么令路易十八绝望？",
      keywords: ["胡安湾", "登陆", "二月二十六日", "三月一日", "加普", "西斯特龙", "多菲内"],
      a: "拿破仑于2月26日离开厄尔巴岛，3月1日在距巴黎250法里的法国昂蒂布附近胡安湾登陆，3月3日经臂板电报传抵巴黎。他巧妙避开痛恨自己的朗格多克与普罗旺斯，改由加普与西斯特龙直插多菲内——而维尔福直言多菲内山民尽是波拿巴党人！"
    },
    {
      q: "维尔福明明看着警务大臣当德雷彻底失宠，为什么反倒在御前伸手替他说情？",
      keywords: ["当德雷", "救", "唐泰斯", "提审", "阴谋"],
      a: "维尔福极其清醒：当德雷虽然注定垮台，但临死反扑最为凶险——这位掌管警狱的大臣万一在绝望之际去提审马赛牢里的爱德蒙·唐泰斯，就会把维尔福焚信害人的整盘阴谋动机抖个底朝天！于是维尔福以天意机缘谦辞相救，既保君宠又稳住了一个潜在盟友。"
    },
    {
      q: "圣雅克街凯斯内尔将军暗杀案，为什么把刚得圣宠的维尔福吓得双腿发软？",
      keywords: ["圣雅克街", "凯斯内尔", "雄鸡街", "蓝", "红花结", "体貌"],
      a: "警方查明凯斯内尔将军遭暗杀，男仆供出约见将军的陌生人五十至五十二岁、黑眉黑眼厚胡须、穿扣到下巴的蓝色大礼服、别荣誉军团军官红花结，且密探昨日恰好在朱西耶纳街与雄鸡街拐角跟丢——而雄鸡街正是维尔福生父诺瓦蒂埃的住处！"
    },
    {
      q: "路易十八为何破例赏给维尔福军官级荣誉军团十字勋章？结尾旅馆发生了什么？",
      keywords: ["勋章", "军官级", "旅馆", "推门", "父亲", "热尔曼"],
      a: "路易十八先连问三句试探维尔福既未住父宅也不打算见诺瓦蒂埃，盛赞父子不睦是为王室作出的又一份牺牲，索性从自己礼服上解下军官级荣誉军团十字勋章相赐并命其速返马赛。谁料维尔福刚回图尔农街马德里旅馆，男仆热尔曼刚报出那套分毫不差的蓝衣红花结体貌，父亲诺瓦蒂埃已径直推门而入！"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c11_01": "./assets/ch11/audio/c11_01.m4a",
    "c11_02": "./assets/ch11/audio/c11_02.m4a",
    "c11_03": "./assets/ch11/audio/c11_03.m4a",
    "c11_04": "./assets/ch11/audio/c11_04.m4a",
    "c11_05": "./assets/ch11/audio/c11_05.m4a",
    "c11_06": "./assets/ch11/audio/c11_06.m4a",
    "c11_07": "./assets/ch11/audio/c11_07.m4a",
    "c11_08": "./assets/ch11/audio/c11_08.m4a",
    "c11_09": "./assets/ch11/audio/c11_09.m4a",
    "c11_10": "./assets/ch11/audio/c11_10.m4a",
    "c11_11": "./assets/ch11/audio/c11_11.m4a",
    "c11_12": "./assets/ch11/audio/c11_12.m4a",
    "c11_13": "./assets/ch11/audio/c11_13.m4a",
    "c11_14": "./assets/ch11/audio/c11_14.m4a",
    "c11_15": "./assets/ch11/audio/c11_15.m4a",
    "c11_16": "./assets/ch11/audio/c11_16.m4a",
    "c11_17": "./assets/ch11/audio/c11_17.m4a",
    "c11_18": "./assets/ch11/audio/c11_18.m4a",
    "c11_19": "./assets/ch11/audio/c11_19.m4a",
    "c11_20": "./assets/ch11/audio/c11_20.m4a",
    "c11_21": "./assets/ch11/audio/c11_21.m4a",
    "c11_22": "./assets/ch11/audio/c11_22.m4a",
    "c11_23": "./assets/ch11/audio/c11_23.m4a",
    "c11_24": "./assets/ch11/audio/c11_24.m4a",
    "c11_25": "./assets/ch11/audio/c11_25.m4a",
    "c11_26": "./assets/ch11/audio/c11_26.m4a",
    "c11_27": "./assets/ch11/audio/c11_27.m4a",
    "c11_28": "./assets/ch11/audio/c11_28.m4a",
    "c11_29": "./assets/ch11/audio/c11_29.m4a",
    "c11_30": "./assets/ch11/audio/c11_30.m4a",
    "c11_30__e1_0": "./assets/ch11/audio/c11_30__e1_0.m4a",
    "c11_30__e1_1": "./assets/ch11/audio/c11_30__e1_1.m4a",
    "c11_30__e1_2": "./assets/ch11/audio/c11_30__e1_2.m4a",
    "c11_31": "./assets/ch11/audio/c11_31.m4a",
    "c11_33": "./assets/ch11/audio/c11_33.m4a",
    "c11_34": "./assets/ch11/audio/c11_34.m4a",
    "c11_35": "./assets/ch11/audio/c11_35.m4a",
    "c11_36": "./assets/ch11/audio/c11_36.m4a",
    "c11_37": "./assets/ch11/audio/c11_37.m4a",
    "c11_38": "./assets/ch11/audio/c11_38.m4a",
    "c11_39": "./assets/ch11/audio/c11_39.m4a",
    "c11_40": "./assets/ch11/audio/c11_40.m4a",
    "c11_41": "./assets/ch11/audio/c11_41.m4a",
    "c11_42": "./assets/ch11/audio/c11_42.m4a",
    "c11_43": "./assets/ch11/audio/c11_43.m4a",
    "c11_44": "./assets/ch11/audio/c11_44.m4a",
    "c11_45": "./assets/ch11/audio/c11_45.m4a",
    "c11_46": "./assets/ch11/audio/c11_46.m4a",
    "c11_47": "./assets/ch11/audio/c11_47.m4a",
    "c11_47__e1_0": "./assets/ch11/audio/c11_47__e1_0.m4a",
    "c11_47__e1_1": "./assets/ch11/audio/c11_47__e1_1.m4a",
    "c11_47__e1_2": "./assets/ch11/audio/c11_47__e1_2.m4a",
    "c11_48": "./assets/ch11/audio/c11_48.m4a",
    "c11_48b": "./assets/ch11/audio/c11_48b.m4a",
    "c11_48c": "./assets/ch11/audio/c11_48c.m4a",
    "c11_49": "./assets/ch11/audio/c11_49.m4a",
    "c11_50": "./assets/ch11/audio/c11_50.m4a",
    "c11_50b": "./assets/ch11/audio/c11_50b.m4a",
    "c11_51": "./assets/ch11/audio/c11_51.m4a",
    "c11_52": "./assets/ch11/audio/c11_52.m4a",
    "c11_53": "./assets/ch11/audio/c11_53.m4a",
    "c11_54": "./assets/ch11/audio/c11_54.m4a",
    "c11_55": "./assets/ch11/audio/c11_55.m4a",
    "c11_56": "./assets/ch11/audio/c11_56.m4a",
    "c11_57": "./assets/ch11/audio/c11_57.m4a",
    "c11_58": "./assets/ch11/audio/c11_58.m4a",
    "c11_59": "./assets/ch11/audio/c11_59.m4a",
    "c11_60": "./assets/ch11/audio/c11_60.m4a",
    "c11_61": "./assets/ch11/audio/c11_61.m4a",
    "c11_62": "./assets/ch11/audio/c11_62.m4a",
    "c11_63": "./assets/ch11/audio/c11_63.m4a",
    "c11_64": "./assets/ch11/audio/c11_64.m4a",
    "c11_65": "./assets/ch11/audio/c11_65.m4a",
    "c11_66": "./assets/ch11/audio/c11_66.m4a",
    "c11_66b": "./assets/ch11/audio/c11_66b.m4a",
    "c11_67": "./assets/ch11/audio/c11_67.m4a",
    "c11_68": "./assets/ch11/audio/c11_68.m4a",
    "c11_69": "./assets/ch11/audio/c11_69.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_father_enters",

  RELATION_GRAPH: {
    viewBox: "0 0 440 340",
    nodes: [
      { id: "louis18", x: 220, y: 152, r: 35, fill: "#162033", stroke: "#3e64a8", strokeWidth: 2.4, name: "路易十八", nameSize: 12.5, nameColor: "#f7f0e2", sub: "推桌厉问·神色严峻", subSize: 9.5, subColor: "#9ebce6", subOffset: 12, states: [{ whenRel: "rel_depart_tuileries", stroke: "#e6b85c", sub: "急遣赴马赛·传陆军大臣", subColor: "#f5d790" }, { whenRel: "rel_legion_cross", stroke: "#e6b85c", sub: "试探父子·亲解军官御勋", subColor: "#f5d790" }, { whenRel: "rel_quesnel_clue", stroke: "#ff5f67", sub: "严旨极刑追捕血案凶手", subColor: "#ff9ea3" }, { whenRel: "rel_rescue_dandre", stroke: "#5c86cf", sub: "怒斥当德雷·盛赞维尔福" }, { whenRel: "rel_gulf_juan", stroke: "#3e64a8", sub: "胡安湾惊雷·抱臂震怒" }] },
      { id: "blacas", x: 86, y: 80, r: 30, fill: "#261620", stroke: "#8a4b68", strokeWidth: 2, name: "布拉卡斯公爵", nameSize: 11, nameColor: "#f7f0e2", sub: "骤然迈步·惊惧难掩", subSize: 9, subColor: "#e6b8cc", subOffset: 12, states: [{ whenRel: "rel_depart_tuileries", stroke: "#d9a452", sub: "独留密室陪侍国王", subColor: "#f0d295" }, { whenRel: "rel_legion_cross", stroke: "#d9a452", sub: "奉旨办妥军官勋委任状", subColor: "#f0d295" }, { whenRel: "rel_rescue_dandre", stroke: "#b8688c", sub: "拭汗受赦·获嘉许警觉" }, { whenRel: "rel_gulf_juan", stroke: "#8a4b68", sub: "代僚辩解·共担失察" }] },
      { id: "dandre", x: 354, y: 80, r: 30, fill: "#1b2026", stroke: "#6b737d", strokeWidth: 2, name: "当德雷男爵", nameSize: 11, nameColor: "#f7f0e2", sub: "魂飞魄散·几欲扑倒", subSize: 9, subColor: "#b8c2cc", subOffset: 12, states: [{ whenRel: "rel_depart_tuileries", stroke: "#8e99a6", sub: "仕途告终·赞鸿运之门" }, { whenRel: "rel_quesnel_clue", stroke: "#c98a5b", sub: "呈报雄鸡街蓝衣凶嫌" }, { whenRel: "rel_rescue_dandre", stroke: "#7eb5a6", sub: "感激维尔福反手相救" }, { whenRel: "rel_gulf_juan", stroke: "#6b737d", sub: "惨报胡安湾与臂板急电" }] },
      { id: "villefort", x: 88, y: 256, r: 32, fill: "#182233", stroke: "#5c7ca8", strokeWidth: 2.2, name: "维尔福", nameSize: 11.5, nameColor: "#f7f0e2", sub: "侍立御前·屏息静观", subSize: 9, subColor: "#9ebce6", subOffset: 12, states: [{ whenRel: "rel_father_enters", stroke: "#ff5f67", sub: "旅馆堵门·惨白唤父", subColor: "#ff9ea3" }, { whenRel: "rel_depart_tuileries", stroke: "#e6b85c", sub: "虔吻御勋·急离巴黎", subColor: "#f5d790" }, { whenRel: "rel_legion_cross", stroke: "#e6b85c", sub: "获赐军官级十字勋章", subColor: "#f5d790" }, { whenRel: "rel_father_distance", stroke: "#7a95ba", sub: "三答割席·博得君王笑赞" }, { whenRel: "rel_quesnel_clue", stroke: "#e05a60", sub: "闻雄鸡街踪·扶椅发软", subColor: "#f4a2a6" }, { whenRel: "rel_rescue_dandre", stroke: "#7eb5a6", sub: "防审唐泰斯·反手救敌" }, { whenRel: "rel_gulf_juan", stroke: "#5c7ca8", sub: "剖析南法与多菲内山民" }] },
      { id: "noirtier", x: 222, y: 290, r: 31, fill: "#1a202b", stroke: "#4a5d78", strokeWidth: 1.9, dash: "4 3", name: "隐秘父影", nameSize: 11, nameColor: "#f0e8da", sub: "尚未点破", subSize: 9, subColor: "#c5d2e3", subOffset: 12, states: [{ whenRel: "rel_father_enters", name: "诺瓦蒂埃", dash: "", stroke: "#ff5f67", sub: "蓝衣红花结·径直推门", subColor: "#ff9ea3" }, { whenRel: "rel_father_distance", name: "诺瓦蒂埃", dash: "", stroke: "#7a95ba", sub: "父子不睦·反成献忠筹码" }, { whenChar: "noirtier", name: "诺瓦蒂埃", dash: "", stroke: "#7a95ba", sub: "国王忽问令尊府上" }] },
      { id: "quesnel", x: 354, y: 256, r: 30, fill: "#241918", stroke: "#8a5a52", strokeWidth: 1.9, dash: "4 3", name: "未启密案", nameSize: 11, nameColor: "#f7f0e2", sub: "尚未提及", subSize: 9, subColor: "#e6c2bc", subOffset: 12, states: [{ whenRel: "rel_quesnel_clue", name: "凯斯内尔将军", dash: "", stroke: "#e05a60", sub: "遇害查系暗杀·疑凶脱身" }, { whenChar: "quesnel", name: "凯斯内尔将军", dash: "", stroke: "#b86b63", sub: "圣雅克街谜案核心人物" }] }
    ],
    edges: [
      {
        from: "louis18", to: "dandre", stroke: "#6b737d", strokeWidth: 2, dash: "4 3",
        pill: { x: 244, y: 112, w: 112, fill: "#181d22", stroke: "#6b737d", strokeOpacity: 0.72, textColor: "#b8c2cc", fontSize: 10, label: "门廊惊变·厉声逼问" },
        states: [
          { whenRel: "rel_depart_tuileries", stroke: "#8e99a6", strokeWidth: 2.1, dash: "", pill: { stroke: "#8e99a6", textColor: "#d3dce6", label: "传陆军大臣·仕途终结" } },
          { whenRel: "rel_quesnel_clue", stroke: "#c98a5b", strokeWidth: 2.2, dash: "", pill: { stroke: "#c98a5b", textColor: "#ebd0b5", label: "严旨缉拿圣雅克街凶" } },
          { whenRel: "rel_rescue_dandre", stroke: "#8e99a6", strokeWidth: 2.1, dash: "", pill: { stroke: "#8e99a6", textColor: "#d3dce6", label: "怒斥百五十万经费失察" } },
          { whenRel: "rel_gulf_juan", stroke: "#6b737d", strokeWidth: 2.1, dash: "", pill: { stroke: "#6b737d", textColor: "#c5cfd9", label: "胡安湾惊报·电报失明" } }
        ]
      },
      {
        from: "villefort", to: "dandre", stroke: "#5c7ca8", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 250, y: 186, w: 110, fill: "#141d29", stroke: "#5c7ca8", strokeOpacity: 0.65, textColor: "#9ebce6", fontSize: 10, label: "御前同席·暗察风云" },
        states: [
          { whenRel: "rel_depart_tuileries", stroke: "#7eb5a6", strokeWidth: 2.2, dash: "", pill: { stroke: "#7eb5a6", textColor: "#b8e6d9", label: "互致恩义·赞鸿运之门" } },
          { whenRel: "rel_rescue_dandre", stroke: "#7eb5a6", strokeWidth: 2.3, dash: "", pill: { stroke: "#7eb5a6", textColor: "#b8e6d9", label: "防审唐泰斯·反手救敌" } }
        ]
      },
      {
        from: "louis18", to: "villefort", stroke: "#5c7ca8", strokeWidth: 2, dash: "4 2",
        pill: { x: 82, y: 196, w: 110, fill: "#121c2b", stroke: "#5c7ca8", strokeOpacity: 0.75, textColor: "#9ebce6", fontSize: 10, label: "御前肃立·静待垂询" },
        states: [
          { whenRel: "rel_depart_tuileries", stroke: "#e6b85c", strokeWidth: 2.5, dash: "", pill: { stroke: "#e6b85c", textColor: "#f5d790", label: "急遣马赛·莫忘提醒朕" } },
          { whenRel: "rel_legion_cross", stroke: "#e6b85c", strokeWidth: 2.4, dash: "", pill: { stroke: "#e6b85c", textColor: "#f5d790", label: "亲解军官级十字勋章" } },
          { whenRel: "rel_rescue_dandre", stroke: "#5c86cf", strokeWidth: 2.2, dash: "", pill: { stroke: "#5c86cf", textColor: "#b8d0f7", label: "盛赞胜警部·宠信日隆" } },
          { whenRel: "rel_gulf_juan", stroke: "#5c7ca8", strokeWidth: 2.1, dash: "", pill: { stroke: "#5c7ca8", textColor: "#9ebce6", label: "预警有功·受命献策" } }
        ]
      },
      {
        from: "villefort", to: "noirtier", stroke: "#4a5d78", strokeWidth: 1.9, dash: "3 4",
        pill: { x: 96, y: 292, w: 100, fill: "#141922", stroke: "#4a5d78", strokeOpacity: 0.68, textColor: "#c5d2e3", fontSize: 10, label: "未明父子暗线" },
        states: [
          { whenRel: "rel_father_enters", stroke: "#ff5f67", strokeWidth: 2.6, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "旅馆推门·父子正面撞" } },
          { whenRel: "rel_father_distance", stroke: "#e6b85c", strokeWidth: 2.2, dash: "", pill: { stroke: "#e6b85c", textColor: "#f5d790", label: "三答不见·割席博宠" } },
          { whenChar: "noirtier", stroke: "#7a95ba", strokeWidth: 2.0, dash: "4 2", pill: { stroke: "#7a95ba", textColor: "#c5d2e3", label: "国王忽问令尊府上" } }
        ]
      },
      {
        from: "noirtier", to: "quesnel", stroke: "#8a5a52", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 248, y: 292, w: 104, fill: "#211615", stroke: "#8a5a52", strokeOpacity: 0.65, textColor: "#e6c2bc", fontSize: 10, label: "血案迷雾未启" },
        states: [
          { whenRel: "rel_father_enters", stroke: "#ff5f67", strokeWidth: 2.5, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "体貌全合·雄鸡街归客" } },
          { whenRel: "rel_quesnel_clue", stroke: "#e05a60", strokeWidth: 2.2, dash: "4 2", pill: { stroke: "#e05a60", textColor: "#f4a2a6", label: "蓝衣红花结·失雄鸡街" } }
        ]
      }
    ]
  }
});
