/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第七章：审讯
   基于 1846 年英文公版全译本（Project Gutenberg #1184, Chapter 7: The Examination）
   全章 20 条原子事实 100% 无损覆盖 · 零超前剧透
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch07",
  number: 7,
  shortLabel: "第七章",
  title: "审讯",
  fullTitle: "第一卷 第七章：审讯",
  cover: "./assets/ch07/bg_villefort_study.webp",
  sizeLabel: "2.1MB",
  summary: "维尔福怀着五万埃居嫁妆的春风得意步出客厅，议政街角冷拒船东莫雷尔求情，随即在毗邻司法宫的书房独审爱德蒙。年轻人坦荡赤诚的三句真言令他动容，甚至破例出示匿名信、眼看就要当场放人——直到听见厄尔巴岛密信收信人竟是“巴黎雄鸡街十三号诺瓦蒂埃先生”！晴天霹雳下，维尔福冷汗涔涔把密信投入壁炉化灰，诱骗爱德蒙发誓矢口否认，旋即摇铃附耳密令警探押人，露出一抹冰冷笑意：“就凭这封险些毁我的密信，我要反手挣来泼天富贵！”",
  castPreview: [
    { name: "维尔福", meta: "27岁代理检察官", src: "./assets/ch06/villefort_neutral.webp", border: "#5c7ca8" },
    { name: "爱德蒙", meta: "19岁法老号大副", src: "./assets/ch01/edmond_neutral.webp", border: "#d95b5b" },
    { name: "莫雷尔", meta: "法老号船东", src: "./assets/ch01/morrel_neutral.webp", border: "#d9a452" },
    { name: "警务专员", meta: "马赛执法警官", src: "./assets/ch05/commissary_neutral.webp", border: "#7e8ea8" }
  ],
  nextChapterId: "ch08",
  nextChapterPreview: "第八章《伊夫堡》已上线：密信已化灰烬，警探领受维尔福附耳密令带走爱德蒙——夜幕降临后，这位代理检察官“仁慈微笑”背后的真实去处即将揭晓……",
  endingTitle: "第七章终 · 灰烬与毒计",
  endingQuote: "“就凭这封险些毁我的密信，我要反手挣来泼天富贵！”",
  deduceSummary: "看穿维尔福焚信真意：毁亲父铁证、封爱德蒙口、借祸攀龙",
  endingPlate: "cg_noirtier_letter_fire",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第七章《审讯》全部 20 处原著关键情节：从维尔福怀着五万埃居嫁妆的春风得意步出客厅、议政街角冷拒船东莫雷尔求情并因“交还给我们”疑及烧炭党，到司法书房内被十九岁爱德蒙同日订婚与三句肺腑真言打动、破例示信险些当场放人，直至听闻“巴黎雄鸡街十三号诺瓦蒂埃先生”如遭雷劈、冷汗涔涔三度读信后当庭投火焚灰、诱骗爱德蒙发誓否认并摇铃附耳密令警探押走人犯，最终冷笑定计借祸发迹、匆匆奔回未婚妻府邸。",
  endingHighlights: [
    { label: "已收录关键线索", value: "烧炭党之疑 · 三句肺腑真言 · 雄鸡街13号诺瓦蒂埃 · 壁炉焚信灭口" },
    { label: "核心演出与互动", value: "司法书房勘查 · 厄尔巴岛密信亲检 · 潜台词透视 · 跨章伏笔回收" }
  ],
  defaultStage: "bg_street_morrel_plea",
  defaultUnlockedChars: ["villefort", "edmond", "morrel", "commissary"],
  defaultUnlockedNotes: ["note_palais_justice"],
  defaultUnlockedRels: [],
  characterOrder: ["villefort", "edmond", "morrel", "commissary", "noirtier", "renee", "mercedes", "leclere", "grand_marshal"],
  emotionSets: {
    villefort:  [["neutral","从容"],["charm","温雅"],["stern","凛冽"],["panic","惊惶"]],
    edmond:     [["neutral","坦荡"],["serious","郑重"],["grief","悲愤"],["tears","动容"]],
    morrel:     [["neutral","沉稳"],["anxious","焦急"]],
    commissary: [["neutral","干练"],["stern","冷峻"]]
  },

  ASSETS: {
    villefort_neutral: "./assets/ch06/villefort_neutral.webp",
    villefort_charm: "./assets/ch06/villefort_charm.webp",
    villefort_stern: "./assets/ch06/villefort_stern.webp",
    villefort_panic: "./assets/ch06/villefort_panic.webp",
    edmond_neutral: "./assets/ch01/edmond_neutral.webp",
    edmond_serious: "./assets/ch01/edmond_serious.webp",
    edmond_grief: "./assets/ch01/edmond_grief.webp",
    edmond_tears: "./assets/ch01/edmond_tears.webp",
    morrel_neutral: "./assets/ch01/morrel_neutral.webp",
    morrel_anxious: "./assets/ch01/morrel_anxious.webp",
    commissary_neutral: "./assets/ch05/commissary_neutral.webp",
    commissary_stern: "./assets/ch05/commissary_stern.webp",
    bg_street_morrel_plea: "./assets/ch07/bg_street_morrel_plea.webp",
    bg_villefort_study: "./assets/ch07/bg_villefort_study.webp",
    cg_noirtier_letter_fire: "./assets/ch07/cg_noirtier_letter_fire.webp"
  },

  FACT_MANIFEST: [
    { id: "F07_01", act: 1, mode: "主线", label: "镜前演技、五万埃居嫁妆与五十万法郎前景", detail: "维尔福走出客厅立刻像老练演员在镜前演练过般摆出司法威严；年仅二十七岁已家资丰厚、身居要职，除担忧生父政治旧账外幸福满溢——未婚妻勒内嫁妆五万埃居，岳父百年后更有望增至五十万法郎。" },
    { id: "F07_02", act: 1, mode: "主线", label: "警务专员汇报：火漆封存文件与法老号棉花贸易", detail: "门口候命的警务专员汇报：尚未知阴谋详情，查获文件皆已加盖火漆置于书案；人犯爱德蒙·唐泰斯系莫雷尔父子公司棉花商船法老号大副（跑亚历山大港与士麦那），未曾服过海军，顶多十九或二十岁。" },
    { id: "F07_03", act: 1, mode: "主线", label: "议政街角莫雷尔拦截求情", detail: "议政街拐角处莫雷尔迎上呼喊手下抓错了人，力保爱德蒙是世上最值得敬重、忠实可靠的小伙，整个商船界最出色的海员，恳请维尔福网开一面。" },
    { id: "F07_04", act: 1, mode: "主线", label: "保王贵族敲打与“交还给我们”惹烧炭党之疑", detail: "保王贵族维尔福冷刺平民派且素有亲波拿巴嫌隙的莫雷尔“私德高尚却可能是政治重犯”，令莫雷尔因想起皇帝问话而脸红；莫雷尔一句“交还给我们”触发维尔福暗疑其涉烧炭党秘密结社，冷言依法秉公办理后撇下石化的船东入宅。" },
    { id: "F07_05", act: 2, mode: "主线+勘查", label: "毗邻司法宫宅邸前厅与镇定微笑的爱德蒙", detail: "维尔福宅邸毗邻司法宫，前厅挤满警探与宪兵；身处严密看守中的爱德蒙却镇定微笑。维尔福顺手接过宪兵递来的文件包，命带进人犯。" },
    { id: "F07_06", act: 2, mode: "主线", label: "闪电好感被掐灭：错把“第一印象”当“第一冲动”", detail: "维尔福侧目一瞥便从宽额读出聪慧、黑眸剑眉读出勇气、厚唇珠齿读出坦诚，第一印象甚佳；却因牢记勿信“第一冲动”而混淆了印象与冲动，硬掐灭怜悯，端出洞彻他人却深藏不露的法官目光。" },
    { id: "F07_07", act: 2, mode: "主线+勘查", label: "一小时堆起的腐败密探卷宗", detail: "维尔福翻检警探递上的厚厚案卷——才不过短短一小时，借着被告难逃其害的腐败告密罗织术，材料竟已堆成厚叠。爱德蒙脸色略白却从容行礼、环顾找座，宛若身处莫雷尔客厅。" },
    { id: "F07_08", act: 2, mode: "主线", label: "十九岁、订婚喜宴巧合与沙龙演说对偶", detail: "核实姓名与十九岁年龄后，爱德蒙声音微颤答道被捕于订婚喜宴、与未婚妻相爱三年。同在订婚日被唤走拆散他人幸福的巧合令维尔福一震，竟顺手在脑中编排起拿回圣梅朗府博满堂喝彩的对偶排比。" },
    { id: "F07_09", act: 2, mode: "主线", label: "未效力篡位者与凭空试探“政见激进”", detail: "爱德蒙澄清拿破仑垮台时自己正待征召皇家海军陆战队；维尔福明明从未听过风声，却故意抛出“有人举报你政见极为激进”当作指控试探。" },
    { id: "F07_10", act: 2, mode: "主线", label: "三句肺腑真言动容与暗喜博勒内香吻", detail: "爱德蒙赤诚坦言自己毫无政见，全部信条唯有“爱父亲、敬莫雷尔、深爱梅塞苔丝”。维尔福忆起勒内求情，确信其无辜，暗喜顺从勒内头一道命令定能换来当众轻握玉手与私下香吻，眉宇展笑令爱德蒙也跟着笑了。" },
    { id: "F07_11", act: 3, mode: "主线", label: "十九岁船长招嫉与“宁可不知仇人免得去恨”", detail: "维尔福指出十九岁将任船长兼娶佳人极易惹人嫉恨；爱德蒙自认脾气偶急但十来名水手待己如兄长，更坦言若嫉妒者在熟人之中，宁可不知其名免得被迫恨人。" },
    { id: "F07_12", act: 3, mode: "选择+主线", label: "破例出示匿名信、双眸锐光与“再不被唤砍头官”", detail: "维尔福破例掏出匿名信递给爱德蒙辨认笔迹；爱德蒙不识这手端正清秀的好字，但眼神倏然迸出刚毅锐光，起誓以海员荣誉、对梅塞苔丝之爱与父亲性命坦陈实情；维尔福暗喜勒内若见此景定不再唤己“砍头官”。" },
    { id: "F07_13", act: 4, mode: "主线", label: "勒克莱尔船长脑热病逝与临终戒指遗命", detail: "爱德蒙详述离那不勒斯后勒克莱尔船长突发脑热病，船上无医且执意不停他港直奔厄尔巴岛，第三日临终托付大副接掌船只驶抵费拉约港、凭其所赠戒指求见大元帅转交书信；两小时后谵妄，次日病逝。" },
    { id: "F07_14", act: 4, mode: "主线", label: "独登厄尔巴岛见大元帅接巴黎密信与次日行程", detail: "爱德蒙遵循水手以长官遗命为军令的信条，命船员留船独自登岛，凭戒指获准晋见大元帅并领受一封转送巴黎的信件；返马赛后借莫雷尔相助办妥婚期手续，原定一小时后完婚、明日动身赴巴黎。" },
    { id: "F07_15", act: 4, mode: "主线", label: "认定欠妥准予释放：密信就在桌角文件包", detail: "维尔福认为仅系服从船长遗命欠妥，索回厄尔巴岛密信并立誓随传随到便可放行；爱德蒙欢呼“我自由了”，指明密信连同他信已被搜走就在桌角文件包里。" },
    { id: "F07_16", act: 5, mode: "主线+证物", label: "晴天霹雳：巴黎雄鸡街十三号诺瓦蒂埃先生", detail: "维尔福在爱德蒙拿起帽子手套时突然追问收信人——听到“巴黎雄鸡街诺瓦蒂埃先生”如遭雷击跌坐椅中，慌忙抽出密信低念“雄鸡街十三号诺瓦蒂埃先生”，脸色惨白断然否认结交阴谋分子。" },
    { id: "F07_17", act: 5, mode: "主线+证物", label: "盘问知情者、厉喝勿摇铃与冷汗三度读信", detail: "确认除大元帅外无人看过此信后，维尔福掩面拆读、厉声喝止欲替他摇铃唤人的爱德蒙（“在这屋里发号施令的是我”），抹去满额冷汗三度读信，惊恐暗忖“倘若他知信中内容又知诺瓦蒂埃是我生父，我就全完了”。" },
    { id: "F07_18", act: 6, mode: "选择+主线", label: "改口须商预审法官、当面焚信入壁炉", detail: "维尔福强装镇定改口须先商议预审法官暂留一阵，大步上前把致命密信投入壁炉烈焰直至彻底化灰；蒙在鼓里的爱德蒙感激涕零，盛赞他胜似挚友、简直是仁慈的化身。" },
    { id: "F07_19", act: 6, mode: "主线", label: "诱誓矢口否认、仅此一信与摇铃密令警探", detail: "维尔福反如囚犯般苦苦叮嘱：暂押司法宫至今晚，若另有审讯切莫吐露此信半个字、只管大胆否认便可得救；逼爱德蒙起誓仅此一信后，摇铃召入警探附耳低语密令，打发爱德蒙随其离去。" },
    { id: "F07_20", act: 6, mode: "主线+推理", label: "瘫椅庆幸、怨父旧账与“借祸发迹”奔赴未婚妻府", detail: "门刚合上维尔福便瘫软如昏，庆幸国王检察官不在马赛、怨恨父亲旧业挡路；忽然寒光掠面泛起冷笑，断定“就凭这封险些毁了我的密信，我要反手挣来泼天富贵”，确认人犯押走后匆匆奔回圣梅朗府。" }
  ],

  ENTITIES: {
    villefort: {
      kind: "char", name: "热拉尔·德·维尔福", en: "Gérard de Villefort",
      tier: "核心人物 · 代理国王检察官", meta: "男 · 27岁 · 马赛代理国王检察官",
      portrait: "villefort_neutral", aliases: ["热拉尔·德·维尔福", "德·维尔福先生", "德·维尔福", "维尔福先生", "代理国王检察官", "代理检察官", "维尔福"],
      bioByAct: [
        { minAct: 1, bio: "二十七岁的马赛代理国王检察官，家资丰厚、即将迎娶带来五万埃居嫁妆的圣梅朗小姐。步出客厅后在议政街角冷拒莫雷尔求情，更因一句“交还给我们”疑心烧炭党结社。", rel: "意气风发、严守保王立场的年轻司法官" },
        { minAct: 2, bio: "审讯室内先压下对爱德蒙的良好第一印象，却终被年轻人同日订婚的巧合与三句肺腑真言彻底打动；念及勒内求情，满心欢喜打算顺从未婚妻的心愿。", rel: "被赤诚打动、悄然起意施仁的审讯官" },
        { minAct: 3, bio: "察觉爱德蒙因十九岁升任船长与婚约遭人嫉妒，破例掏出匿名告密信让他当面辨认笔迹，更暗喜若勒内见自己温和审案定不再唤“砍头官”。", rel: "破例出示匿名信、温言交心的审讯官" },
        { minAct: 4, bio: "听完勒克莱尔船长临终托付戒指与费拉约港送函的前因后果后，认定纯属服从遗命欠妥，索回密信便准备放爱德蒙回去团聚。", rel: "已决意放行爱德蒙的宽和审讯官" },
        { minAct: 5, bio: "骤闻厄尔巴岛密信收信人竟是生父“巴黎雄鸡街十三号诺瓦蒂埃先生”后如遭雷劈！脸色惨白、冷汗涔涔三度拆读密信，厉声喝止爱德蒙唤人，满心唯恐血缘败露身败名裂。", rel: "被生父密信劈中死穴、冷汗失色的惊惶政客" },
        { minAct: 6, bio: "借口救人亲手把致命密信投入壁炉焚成灰烬，诱骗爱德蒙起誓矢口否认，随即摇铃附耳密令警探带人离去；门一合上便从瘫软中猛然冷笑，决意借这封险些毁己的密信反手挣来泼天富贵。", rel: "焚信灭口、借祸攀龙的冷血野心家" }
      ]
    },
    edmond: {
      kind: "char", name: "爱德蒙·唐泰斯", en: "Edmond Dantès",
      tier: "核心主角 · 候审被告", meta: "男 · 19岁 · 法老号大副",
      portrait: "edmond_neutral", aliases: ["爱德蒙·唐泰斯", "爱德蒙", "唐泰斯"],
      bioByAct: [
        { minAct: 1, bio: "十九岁的莫雷尔父子公司法老号大副，从拉雷泽尔沃订婚宴上被捕后押抵维尔福宅邸候审，由警务专员搜封了随身全部书信。", rel: "喜宴骤遭拘捕、静候初审的年轻大副" },
        { minAct: 2, bio: "面对阴沉审讯官毫不畏缩，坦陈自己毫无政见，全部心意唯在爱父亲、敬莫雷尔、深爱相恋三年的梅塞苔丝；字字出自赤子之心，令审讯官面露喜色。", rel: "坦荡赤诚、以真心感化法官的青年" },
        { minAct: 4, bio: "如实交代那不勒斯起航后勒克莱尔船长突发脑热病逝、凭临终戒指独登厄尔巴岛谒见大元帅并接下巴黎密信的前因后果；听闻法官应允交信便可放行，满怀喜悦准备重返喜宴。", rel: "谨守长官遗命、欢喜盼归的赤诚海员" },
        { minAct: 5, bio: "一句如实供出的收信地址“巴黎雄鸡街诺瓦蒂埃先生”，瞬间把温和法官吓得魂飞魄散；他却还天真地担心法官身体不适、想摇铃替他叫人。", rel: "无心道破致命姓名却仍浑然不觉的单纯囚徒" },
        { minAct: 6, bio: "亲眼见维尔福将密信投入壁炉焚毁，感激涕零地盛赞法官是“仁慈的化身”，更郑重发誓遇审必矢口否认此信，丝毫不知自己已随警探踏入深不可测的暗局。", rel: "错把毁证灭口当救命恩情的悲剧囚徒" }
      ]
    },
    morrel: {
      kind: "char", name: "皮埃尔·莫雷尔", en: "Monsieur Morrel",
      tier: "主要人物 · 法老号船东", meta: "男 · 48岁 · 马赛莫雷尔父子公司老板",
      portrait: "morrel_neutral", aliases: ["莫雷尔父子公司", "莫雷尔先生", "莫雷尔"],
      bioByAct: [
        { minAct: 1, bio: "法老号船东，因与爱德蒙情谊深重而守候在议政街角苦苦向维尔福求情。因隶属马赛平民派且知晓爱德蒙见大元帅与皇帝问话的内情，被维尔福一番政治敲打逼得涨红脸，更因一句“交还给我们”惹起烧炭党疑云，最终石化般呆立门外。", rel: "冒政治风险替爱德蒙奔走却碰壁的仁厚船东" }
      ]
    },
    commissary: {
      kind: "char", name: "马赛警务专员", en: "Commissary of Police",
      tier: "执法警官 · 拘捕执行人", meta: "男 · 42岁 · 佩官方绶带警务专员",
      portrait: "commissary_neutral", aliases: ["警务专员", "专员"],
      bioByAct: [
        { minAct: 1, bio: "在维尔福宅邸门外候命汇报的马赛警务专员，已将自爱德蒙身上搜获的全部文件加盖火漆封存置于代理检察官书案之上。", rel: "奉命封存人犯书信并移交审讯的冷面警官" }
      ]
    },
    noirtier: {
      kind: "char", name: "诺瓦蒂埃先生", en: "Monsieur Noirtier",
      tier: "致命收信人 · 维尔福生父", meta: "巴黎雄鸡街十三号 · 昔日吉伦特派与帝国参议员",
      portrait: null, badge: "⚜", aliases: ["诺瓦蒂埃先生", "诺瓦蒂埃"],
      bioByAct: [
        { minAct: 5, bio: "维尔福在第六章竭力弃姓切割的亲生父亲。谁料爱德蒙从厄尔巴岛大元帅手中接过、准备明日带赴巴黎的密信，信封上白纸黑字写着的收信人正是“巴黎雄鸡街十三号诺瓦蒂埃先生”！这一行地址瞬间令维尔福如遭雷击。", rel: "厄尔巴岛密信的真实收信人、维尔福最致命的政治死穴" }
      ]
    },
    renee: {
      kind: "char", name: "勒内·德·圣梅朗", en: "Renée de Saint-Méran",
      tier: "贵族未婚妻 · 联姻筹码", meta: "女 · 19岁 · 圣梅朗侯爵独女 · 五万埃居嫁妆",
      portrait: null, badge: "💐", aliases: ["圣梅朗小姐", "勒内"],
      bioByAct: [
        { minAct: 1, bio: "维尔福十九岁的贵族未婚妻，姿容出众，携五万埃居丰厚嫁妆与未来五十万法郎家产前景，母家更具显赫政治权势。维尔福对她的爱理性得体，正合代理国王检察官身份。", rel: "姿容出众、系着维尔福豪门前程的未婚妻" },
        { minAct: 2, bio: "审讯室内，维尔福忆起她先前替陌生被告的恳切求情，确信爱德蒙清白后暗喜顺从她的头一道吩咐定能换来当众轻握玉手与私下香吻。", rel: "以一句求情牵动维尔福短暂仁心的未婚妻" }
      ]
    },
    mercedes: {
      kind: "char", name: "梅塞苔丝", en: "Mercédès",
      tier: "爱德蒙未婚妻", meta: "女 · 17岁 · 与爱德蒙相恋三年",
      portrait: null, badge: "🌹", aliases: ["梅塞苔丝"],
      bioByAct: [
        { minAct: 2, bio: "与爱德蒙相爱三年的加泰罗尼亚少女。审讯室里，她明媚的笑颜与维尔福阴沉的法官脸形成刺心对比，成为爱德蒙三句肺腑真言中最炽热的誓言。", rel: "身陷审讯的爱德蒙最牵挂的未婚妻" }
      ]
    },
    leclere: {
      kind: "char", name: "勒克莱尔船长", en: "Captain Leclère",
      tier: "已故船长 · 临终托孤者", meta: "法老号前船长 · 离那不勒斯后脑热病逝",
      portrait: null, badge: "⚓", aliases: ["勒克莱尔船长", "勒克莱尔"],
      bioByAct: [
        { minAct: 4, bio: "法老号已故老船长。离那不勒斯后突发脑热病，因船上无医又急奔厄尔巴岛拒绝停靠他港，第三日临终前把象征信物的戒指与密信托付大副爱德蒙，两小时后谵妄，次日辞世。", rel: "以临终戒指与遗命无意将爱德蒙推入风暴的已故长官" }
      ]
    },
    grand_marshal: {
      kind: "char", name: "贝特朗大元帅", en: "Grand-Marshal Bertrand",
      tier: "厄尔巴岛宫廷重臣", meta: "追随拿破仑流放厄尔巴岛的大元帅",
      portrait: null, badge: "🦅", aliases: ["大元帅", "贝特朗"],
      bioByAct: [
        { minAct: 1, bio: "追随拿破仑驻留厄尔巴岛的帝国宫廷大元帅。莫雷尔先前听闻爱德蒙谒见大元帅便暗感局促，生怕牵连商行。", rel: "令莫雷尔心有顾忌的厄尔巴岛帝国重臣" },
        { minAct: 4, bio: "爱德蒙独登费拉约港后，凭勒克莱尔船长临终戒指立刻获其接见；大元帅垂询老船长死讯后，亲手将那封寄往巴黎的致命密信托付给了爱德蒙。", rel: "把致命巴黎密信交到爱德蒙手中的幕后枢纽" }
      ]
    },
    usurper: {
      kind: "lore", name: "拿破仑（流放皇帝）", en: "Napoleon Bonaparte",
      tier: "时代风云核心", meta: "保王派口中的“篡位者” · 驻厄尔巴岛",
      portrait: null, badge: "👑", aliases: ["篡位者", "皇帝"],
      bioByAct: [
        { minAct: 1, bio: "1814年退位后流放厄尔巴岛的法兰西前皇帝。在保王派口中被称为“篡位者”，而莫雷尔父子公司与海员私下仍尊称其为“皇帝”——一词之差，便是1815年马赛最敏感的政治鸿沟。", rel: "横亘于保王司法官与平民海员之间的政治禁忌" }
      ]
    },
    palais_justice: {
      kind: "lore", name: "马赛司法宫与议政街", en: "Palais de Justice & Rue des Conseils",
      tier: "1815年马赛司法中枢", meta: "毗邻维尔福宅邸 · 审讯与羁押所在",
      portrait: null, badge: "🏛", aliases: ["司法宫", "议政街"],
      bioByAct: [
        { minAct: 1, bio: "维尔福的私人宅邸紧邻马赛司法宫，步行片刻即至议政街拐角，便于代理检察官随时提审人犯并移交司法宫羁押。", rel: "掌控马赛生杀大权的司法禁地" }
      ]
    },
    carbonari: {
      kind: "lore", name: "烧炭党秘密结社", en: "Carbonari Society",
      tier: "19世纪欧洲地下反抗组织", meta: "复辟政权严密防范的秘密政治结社",
      portrait: null, badge: "🕯", aliases: ["烧炭党"],
      bioByAct: [
        { minAct: 1, bio: "19世纪初活跃于意大利与法国的秘密政治结社，主张自由宪政、反对封建复辟君主。莫雷尔求情时一句无心的“交还给我们”，立刻让神经高度紧绷的维尔福联想到烧炭党秘密集会。", rel: "令复辟司法官草木皆兵的地下结社之名" }
      ]
    },
    pharaon_cotton: {
      kind: "lore", name: "法老号与棉花航线", en: "The Pharaon",
      tier: "海事背景", meta: "亚历山大港—士麦那棉花商船",
      portrait: null, badge: "⛵", aliases: ["法老号", "亚历山大港", "士麦那", "皇家海军陆战队"],
      bioByAct: [
        { minAct: 1, bio: "莫雷尔父子公司旗下专营亚历山大港与士麦那棉花贸易的三桅商船，爱德蒙担任该船大副。", rel: "莫雷尔父子公司旗下的地中海棉花商船" },
        { minAct: 2, bio: "审讯中爱德蒙进一步澄清：拿破仑垮台时自己尚未入伍，原本正快被征召进入皇家海军陆战队，从未替篡位者服役。", rel: "印证爱德蒙清白海员履历的商船与兵役事实" }
      ]
    },
    elba_porto_ferrajo: {
      kind: "lore", name: "厄尔巴岛与费拉约港", en: "Island of Elba & Porto-Ferrajo",
      tier: "地中海敏感坐标", meta: "拿破仑流放地 · 费拉约港",
      portrait: null, badge: "🗺", aliases: ["厄尔巴岛", "费拉约港", "那不勒斯"],
      bioByAct: [
        { minAct: 1, bio: "地中海上的流放孤岛，退位皇帝拿破仑驻留于此，是1815年马赛保王政权最为忌惮的敏感坐标。", rel: "1815年令马赛司法官高度戒备的敏感海岛" },
        { minAct: 4, bio: "法老号离开那不勒斯后因勒克莱尔船长脑热病逝，爱德蒙奉临终遗命直驶厄尔巴岛首府费拉约港，令全船水手留舱、独自登岸凭戒指求见大元帅。", rel: "爱德蒙奉遗命独行、却种下大祸的敏感港湾" }
      ]
    },
    rue_coq_heron: {
      kind: "lore", name: "巴黎雄鸡街十三号", en: "Rue Coq-Héron, No. 13, Paris",
      tier: "致命密信地址", meta: "巴黎市中心街道 · 诺瓦蒂埃寓所",
      portrait: null, badge: "✉", aliases: ["雄鸡街十三号", "雄鸡街"],
      bioByAct: [
        { minAct: 5, bio: "位于巴黎皇家宫殿与卢浮宫北侧的真实历史街道。厄尔巴岛大元帅密信信封上赫然写着“巴黎雄鸡街十三号诺瓦蒂埃先生”，正是维尔福生父在巴黎的隐秘居所。", rel: "如晴天霹雳般击穿维尔福全部冷静的致命门牌" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral: "从容", charm: "温雅", stern: "凛冽", panic: "惊惶",
    serious: "郑重", grief: "悲愤", tears: "动容", anxious: "焦急"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "独立叙事声优 · 1815年马赛", tier: "独立旁白",
      gender: "male", age: "沉稳中低音", ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，以冷峻精准的笔触解剖司法书房里的剧变与反转"
    },
    villefort: {
      name: "热拉尔·德·维尔福", role: "27岁 · 马赛代理国王检察官", tier: "专属声优",
      gender: "male", age: "清冷儒雅野心男声", ring: "ring-narrator", ringColor: "#5c7ca8", entityId: "villefort",
      defaultPitch: 1.02, defaultRate: 0.96,
      sampleLine: "武备须让位于法袍——若盼我扶正为国王检察官，便须盼我碰上几桩凶险顽疾！",
      voiceNote: "沿用第六章固定声线，自傲冷峻→动容温雅→雷击惊惶→焚信毒计四重声色渐变"
    },
    edmond: {
      name: "爱德蒙·唐泰斯", role: "19岁 · 法老号大副", tier: "专属声优",
      gender: "male", age: "清亮坦荡青年男声", ring: "ring-edmond", entityId: "edmond",
      defaultPitch: 1.12, defaultRate: 1.06,
      sampleLine: "我爱我的父亲，我敬重莫雷尔先生，我深爱梅塞苔丝。",
      voiceNote: "沿用第一章以来固定主角声线，坦诚质朴、情感滚烫"
    },
    morrel: {
      name: "皮埃尔·莫雷尔", role: "48岁 · 法老号船东", tier: "专属声优",
      gender: "male", age: "浑厚热忱中年男声", ring: "ring-morrel", entityId: "morrel",
      defaultPitch: 0.84, defaultRate: 0.95,
      sampleLine: "德·维尔福先生，恳请您对爱德蒙网开一面，早日把他交还给我们！",
      voiceNote: "沿用第一章与第五章固定声线，恳切重情义"
    },
    commissary: {
      name: "马赛警务专员", role: "42岁 · 佩官方绶带执法官", tier: "专属声优",
      gender: "male", age: "冷峻威严中年官声", ring: "ring-narrator", ringColor: "#7e8ea8", entityId: "commissary",
      defaultPitch: 0.88, defaultRate: 0.92,
      sampleLine: "爱德蒙·唐泰斯，我以法律的名义逮捕你！",
      voiceNote: "沿用第五章固定声线，干练克制"
    }
  },

  STAGE_ANCHORS: {
    bg_street_morrel_plea: {
      chars: {
        morrel: { x: 26, y: 66, w: 30, h: 52, label: "苦苦求情的莫雷尔" },
        villefort: { x: 52, y: 63, w: 28, h: 56, label: "冷峻倨傲的维尔福" },
        commissary: { x: 86, y: 63, w: 24, h: 52, label: "候命的警务专员" }
      },
      props: [
        { id: "sealed_packet", x: 85, y: 56, w: 12, h: 12, label: "火漆封缄的查获文件", keywords: ["火漆", "封存", "文件", "书案", "棉花", "法老号"] },
        { id: "gendarmes", x: 75, y: 55, w: 14, h: 25, label: "前厅严阵以待的宪兵", keywords: ["前厅", "宪兵", "密探", "司法宫", "宅邸", "人犯"] },
        { id: "lantern", x: 33, y: 26, w: 14, h: 16, label: "议政街角法院灯火", keywords: ["议政街", "嫁妆", "埃居", "五十万", "烧炭党", "客厅", "演员", "镜"] }
      ]
    },
    bg_villefort_study: {
      chars: {
        villefort: { x: 31, y: 56, w: 36, h: 34, label: "书案后审讯的维尔福" },
        edmond: { x: 73, y: 64, w: 24, h: 62, label: "神色坦然的爱德蒙" }
      },
      props: [
        { id: "anon_letter", x: 50, y: 59, w: 14, h: 10, label: "桌前展开的匿名告密信", keywords: ["匿名信", "笔迹", "控告", "告密", "仇敌"] },
        { id: "confiscated_packet", x: 20, y: 70, w: 18, h: 12, label: "火漆封存的查获文件包", keywords: ["文件包", "搜走", "那封信", "雄鸡街", "诺瓦蒂埃", "巴黎"] },
        { id: "dossiers", x: 10, y: 67, w: 18, h: 12, label: "一小时堆起的密探卷宗", keywords: ["案卷", "一小时", "密探", "第一印象", "冲动"] },
        { id: "hat_gloves", x: 78, y: 71, w: 12, h: 14, label: "水手礼帽与手套", keywords: ["帽子", "手套", "自由", "订婚", "梅塞苔丝", "戒指", "大元帅"] },
        { id: "fireplace", x: 93, y: 62, w: 14, h: 28, label: "熊熊燃烧的壁炉炉火", keywords: ["壁炉", "烈焰", "火", "冷汗", "摇铃"] },
        { id: "bourbon_crest", x: 36, y: 18, w: 16, h: 16, label: "波旁王室纹章", keywords: ["国王", "篡位者", "政治", "皇家海军"] }
      ]
    },
    cg_noirtier_letter_fire: {
      chars: {
        villefort: { x: 46, y: 56, w: 46, h: 72, label: "冷汗涔涔焚信的维尔福" },
        edmond: { x: 77, y: 53, w: 26, h: 60, label: "满怀感激的爱德蒙" }
      },
      props: [
        { id: "elba_letter", x: 21, y: 63, w: 16, h: 14, label: "投入烈焰的厄尔巴岛密信", keywords: ["密信", "信", "毁掉", "烧", "罪证", "发誓", "否认"] },
        { id: "burning_ashes", x: 16, y: 75, w: 22, h: 20, label: "壁炉铁栅内飞舞的纸灰", keywords: ["壁炉", "铁栅", "烈焰", "灰烬", "残纸", "仁慈"] },
        { id: "desk_bell", x: 92, y: 52, w: 14, h: 14, label: "书案与召警铜铃", keywords: ["铜铃", "摇铃", "警探", "附耳", "司法宫", "富贵", "圣梅朗"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "议政街角拒求情" },
    { id: 2, label: "第二幕", title: "初审赤诚动法官" },
    { id: 3, label: "第三幕", title: "破例当面示毒信" },
    { id: 4, label: "第四幕", title: "厄尔巴岛临终命" },
    { id: 5, label: "第五幕", title: "晴天霹雳诺瓦蒂埃" },
    { id: 6, label: "第六幕", title: "焚信灭口谋富贵" }
  ],

  SCRIPT: [
    /* ==================== ACT 1: 五万埃居嫁妆、警务专员汇报与议政街角莫雷尔求情 ==================== */
    {
      id: "c7_01", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 皮热府邸门外", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "一离开客厅，便戴上司法官威严面具",
      text: "维尔福刚走出客厅，便像在镜前练过无数遍的老练演员般，强端出执掌生杀的威严神色。",
      covers: ["F07_01"], sourceIdx: 0
    },
    {
      id: "c7_02", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 五万埃居春风得意", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "细数年轻检察官眩目的富贵筹码",
      text: "除生父旧账偶掠心头，二十七岁的他已名利双收：勒内嫁妆五万埃居，未来更有望增至五十万法郎。",
      covers: ["F07_01"], sourceIdx: 0,
      unlockChars: ["renee"]
    },
    {
      id: "c7_03", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 门口遇警务专员", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "见候命专员瞬间落回凡尘，肃容垂询",
      text: "那封信我已经看过了，先生，你拘捕此人办得很对；关于他本人与这桩阴谋，你们查明了什么？",
      covers: ["F07_02"], sourceIdx: 0
    },
    {
      id: "c7_04", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 封存文件汇报", pov: "执法视角",
      speaker: "commissary", emotion: "neutral", tone: "干练禀报，点出查获书信已封存",
      text: "阴谋详情尚一无所知；查获文件皆已加盖火漆放在您书案上。人犯爱德蒙·唐泰斯，乃法老号大副。",
      covers: ["F07_02"], sourceIdx: 0
    },
    {
      id: "c7_05", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 棉花商船与年纪", pov: "执法视角",
      speaker: "commissary", emotion: "neutral", tone: "答复船务与服役履历",
      text: "船归马赛莫雷尔父子公司，跑亚历山大港与士麦那棉花贸易。他从未服过海军，顶多十九或二十岁。",
      covers: ["F07_02"], sourceIdx: 0
    },
    {
      id: "c7_06", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 议政街拐角拦截", pov: "船东视角",
      speaker: "morrel", emotion: "anxious", tone: "守候议政街角已久，急忙迎上前高呼",
      text: "啊，德·维尔福先生！我在议政街角等您许久——您手下闹大误会，竟抓走了我的大副唐泰斯！",
      covers: ["F07_03"], sourceIdx: 0
    },
    {
      id: "c7_07", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 议政街角求情", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "语气平淡冰冷，不露丝毫热络",
      text: "我知道此事，先生；我现在正要去审讯他。",
      covers: ["F07_03"], sourceIdx: 0
    },
    {
      id: "c7_08", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 船东倾力担保", pov: "船东视角",
      speaker: "morrel", emotion: "anxious", tone: "情谊深重，双手合恳",
      text: "您不了解他！他是世上最忠实可靠的好小伙，商船界找不出更出色的海员——求您网开一面！",
      covers: ["F07_03"], sourceIdx: 0
    },
    {
      id: "c7_09", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 贵族保王派的冷刺", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "轻蔑打量平民派船东，锐眼直刺其心",
      text: "先生想必清楚，一个人私下再忠厚、再会行船，在政治上却照样可能是十恶不赦的重犯，对吗？",
      covers: ["F07_04"], sourceIdx: 0
    },
    {
      id: "c7_10", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 船东脸红局促", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "点破莫雷尔素有亲波拿巴嫌隙",
      text: "莫雷尔顿时涨红了脸——他本就政治心虚，又想起爱德蒙曾提过谒见大元帅与皇帝问话的经过。",
      callback: {
        fromLabel: "呼应 · 第一章第4幕",
        title: "法老号舱室里皇帝问起莫雷尔之名",
        quote: "“听说船归莫雷尔父子公司，皇帝竟脱口而出：当年驻防瓦朗斯，有位莫雷尔与他同团！”",
        note: "第一章刚靠港时，爱德蒙曾满怀热忱把厄尔巴岛见大元帅与皇帝问候波利卡尔叔叔的事告诉了莫雷尔，此刻反成老船东心头隐隐发虚的软肋。"
      },
      covers: ["F07_04"], sourceIdx: 0,
      unlockChars: ["grand_marshal"]
    },
    {
      id: "c7_11", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 失言惹疑", pov: "船东视角",
      speaker: "morrel", emotion: "anxious", tone: "仍按捺不住关切，脱口恳求",
      text: "我恳求您，德·维尔福先生，请一如既往仁慈公允，早日把他交还给我们吧！",
      covers: ["F07_04"], sourceIdx: 0
    },
    {
      id: "c7_11b", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 烧炭党警报", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "一句集体称谓触动保王官敏感神经",
      text: "莫雷尔这句“交还给我们”落进维尔福耳中透着革命腔调，他暗疑爱德蒙涉入烧炭党秘密结社。",
      covers: ["F07_04"], sourceIdx: 0
    },
    {
      id: "c7_12", act: 1, type: "BEAT", stage: "bg_street_morrel_plea", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 疑心烧炭党", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "压下心中疑云，冷峻表态",
      text: "先生放心，我定秉公履职：清白自会放行；但若有罪，当下时局纵容不得，我唯有铁面尽责！",
      subtext: {
        label: "掀开面具 · “交还给我们”触动烧炭党警报",
        text: "莫雷尔一句满怀温情的“交还给我们”，落进保王派司法官耳里竟成了革命暗号！维尔福暗自嘀咕：“莫非唐泰斯加入了什么烧炭党秘密结社？他正是在酒馆聚众时被捕的！”"
      },
      covers: ["F07_04"], sourceIdx: 0,
      unlockNote: "note_carbonari",
      unlockRel: "rel_morrel_suspect"
    },

    /* ==================== ACT 2: 毗邻司法宫宅邸、压抑第一印象与三句肺腑真言 ==================== */
    {
      id: "c7_13", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 毗邻司法宫的宅邸", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "留下石化的船东，步入戒备森严前厅",
      text: "维尔福冷冷撇下如遭石化的莫雷尔，步入毗邻司法宫的宅邸。前厅宪兵密探环伺，爱德蒙却微笑镇定。",
      covers: ["F07_05"], sourceIdx: 1
    },
    {
      id: "c7_14", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 掐灭良好第一印象", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "闪电一瞥本生好感，却生搬硬套箴言",
      text: "闪电一瞥见其宽额聪慧、剑眉勇气与珠齿坦诚；维尔福却错把“勿信冲动”套在第一印象上，硬掐灭怜悯。",
      covers: ["F07_06"], sourceIdx: 1
    },
    {
      id: "c7_15", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 书房初审对峙", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "密探案卷一小时成山，法官目光如刀",
      text: "爱德蒙从容行礼如入客厅，迎上法官洞彻他人却深藏不露的目光；桌前不过一小时已堆起厚厚密探卷宗。",
      covers: ["F07_07"], sourceIdx: 1
    },
    {
      id: "c7_16", act: 2, type: "INSPECT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 代理检察官书房勘查", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "审讯将启，细察书房四处关键陈设",
      text: "维尔福书房毗邻司法宫，烛光与炉火映照着生杀权柄。请点击画面中四处细节，体察这场初审的氛围。",
      sourceIdx: 1,
      hotspots: [
        {
          id: "hs_c7_dossiers", x: 14, y: 66,
          tag: "密探卷宗", title: "密探案卷 · 一小时成山",
          body: "爱德蒙才被捕短短一小时，借着告密罗织之术，书案上有关他的所谓案卷竟已厚厚一叠——大仲马辛辣讽刺了复辟时期的腐败侦讯体系。",
          quote: "“不过短短一小时，借着‘被告’向来难逃其害的腐败告密罗织之术，这叠材料竟已迅速膨胀得厚厚一沓。”",
          unlockClue: "一小时堆起的腐败密探卷宗",
          covers: ["F07_07"]
        },
        {
          id: "hs_c7_packet", x: 23, y: 72,
          tag: "火漆文件包", title: "火漆封包 · 查获书信",
          body: "警务专员从爱德蒙身上搜获并加盖火漆封存的文件包就静静躺在书案左角——此刻维尔福尚未拆看，审讯才刚刚拉开序幕。",
          quote: "“查获的全部文件都已经加盖火漆封存，放在您的书案上了。”",
          unlockClue: "书案左角未拆封的火漆文件包",
          covers: ["F07_02", "F07_05"]
        },
        {
          id: "hs_c7_crest", x: 36, y: 18,
          tag: "波旁纹章", title: "波旁纹章 · 保王立场",
          body: "高悬书架之上的波旁百合纹章时刻昭示着这间书房的政治立场：在1815年的马赛，保王贵族与平民派之间的鸿沟泾渭分明。",
          quote: "“如我们所见，维尔福属于马赛的贵族保王派，莫雷尔则归于平民一派；前者是忠贞保王党，后者却素有亲波拿巴党之嫌。”",
          unlockClue: "司法官书房的波旁王室威严",
          covers: ["F07_04"]
        },
        {
          id: "hs_c7_hearth", x: 93, y: 62,
          tag: "冬末壁炉", title: "冬末炉火 · 阴沉书房",
          body: "二月末马赛傍晚犹带寒意，书房右侧大理石壁炉里的木柴燃得正旺；维尔福却刻意板起阴沉严峻的法官神情，将心头一丝怜悯压得密不透风。",
          quote: "“于是他硬生生掐灭心头刚刚萌发的怜悯，收敛神色，板起阴沉严峻的脸坐在书案之后。”",
          unlockClue: "阴沉威严的代理检察官书房",
          covers: ["F07_06"]
        }
      ]
    },
    {
      id: "c7_17", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 例行讯问", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "翻动卷宗，沉声发问",
      text: "你叫什么名字，干什么营生？多大年纪？",
      covers: ["F07_07", "F07_08"], sourceIdx: 1
    },
    {
      id: "c7_18", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 平静应答", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "neutral", tone: "不卑不亢，吐字清晰",
      text: "我叫爱德蒙·唐泰斯，莫雷尔父子公司旗下法老号的大副，今年十九岁。",
      covers: ["F07_08"], sourceIdx: 1
    },
    {
      id: "c7_19", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 被捕时刻", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "目光紧锁，直击被捕场景",
      text: "你被捕的那一刻，正在做什么？",
      covers: ["F07_08"], sourceIdx: 1
    },
    {
      id: "c7_20", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 同日订婚之颤", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "嗓音微微发颤，眼前浮现梅塞苔丝笑颜",
      text: "我正在举行我的订婚喜宴，先生——眼看就要娶一位我深爱了三年的姑娘。",
      covers: ["F07_08"], sourceIdx: 1,
      unlockChars: ["mercedes"]
    },
    {
      id: "c7_21", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 同命一震", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "不由自主浑身一震，略顿片刻",
      text: "你正在举行你的订婚喜宴？……说下去，先生，把你所知道的一切都交代出来。",
      subtext: {
        label: "掀开面具 · 震动之余竟先排练沙龙演说词",
        text: "同在订婚喜宴上被唤走、亲手拆散另一个新郎的幸福，这一巧合确实拨动了维尔福心弦——可他紧接着冒出的念头却是：“这番哲思感慨拿回圣梅朗府上讲，定会大获满堂喝彩！”他甚至趁空档在脑中排练好了对偶排比。"
      },
      covers: ["F07_08"], sourceIdx: 1
    },
    {
      id: "c7_22", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 微笑坦白", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "neutral", tone: "温和一笑，坦然摊手",
      text: "请指明您想问哪一件，我定知无不言；只是先得提醒您，我知道的事儿实在少得很。",
      covers: ["F07_09"], sourceIdx: 1
    },
    {
      id: "c7_23", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 凭空试探", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "从未听过风声，却故意抛出指控试探",
      text: "你可曾在篡位者手下服役？有人举报你的政治观点极为激进！",
      covers: ["F07_09"], sourceIdx: 1
    },
    {
      id: "c7_24", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 否认政见", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "愕然失笑，敞开心扉",
      text: "篡位者垮台时我正快征召进皇家海军陆战队！我才十九岁，什么都不懂，哪有什么政治观点？",
      covers: ["F07_09", "F07_10"], sourceIdx: 1
    },
    {
      id: "c7_25", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 三句肺腑真言", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "tears", tone: "赤子肺腑，句句发自真心",
      text: "我能谋得前程全靠莫雷尔先生栽培。我的全部信条只有三句：我爱父亲，敬重莫雷尔，深爱梅塞苔丝！",
      covers: ["F07_10"], sourceIdx: 1
    },
    {
      id: "c7_26", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 审讯官动容展颜", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "铁石心肠也融化，想起勒内温柔叮嘱",
      text: "听着这番绝非雕琢所能伪造的肺腑之言，维尔福想起勒内的求情，愈发确信眼前少年清白无辜。",
      callback: {
        fromLabel: "呼应 · 第六章第6幕",
        title: "勒内合十替陌生被告求情",
        quote: "“哦，维尔福！看在今天是咱们订婚吉日的份上，请您法外施恩吧！”",
        note: "方才在皮热贵族府邸，勒内甚至还不知道人犯姓甚名谁，便合十恳求未婚夫看在订婚吉日法外施恩——此刻这番叮嘱竟成了爱德蒙一线生机。"
      },
      covers: ["F07_10"], sourceIdx: 1,
      unlockRel: "rel_compassion"
    },
    {
      id: "c7_27", act: 2, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 暗喜佳人香吻", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "眉宇舒展，脸上泛起盎然喜色",
      text: "（暗忖）真是个高尚小伙！照着勒内头一道吩咐放了他，当众定能换来一握玉手，私下更得甜蜜香吻！",
      covers: ["F07_10"], sourceIdx: 1
    },

    /* ==================== ACT 3: 破例示信、不识笔迹与刚毅锐光 ==================== */
    {
      id: "c7_28", act: 3, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 追问仇家", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "见爱德蒙也跟着笑起来，语气温和",
      text: "先生，据你所知，你可曾得罪过什么仇家？",
      covers: ["F07_11"], sourceIdx: 2
    },
    {
      id: "c7_29", act: 3, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 水手兄长", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "neutral", tone: "坦率自省，信心满满",
      text: "我哪够格招惹仇家？我脾气偶有急躁但极力克制，手下十来名水手都敬爱我像敬爱兄长一般。",
      covers: ["F07_11"], sourceIdx: 2
    },
    {
      id: "c7_30", act: 3, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 十九岁高位的嫉妒", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "一针见血点破人心幽暗",
      text: "可你十九岁便将任船长，又迎娶深爱你的美丽姑娘——这两件大喜事，极可能招来旁人眼红嫉妒！",
      covers: ["F07_11"], sourceIdx: 2
    },
    {
      id: "c7_31", act: 3, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 宁可不知仇人", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "neutral", tone: "略作沉思，吐露宽厚心肠",
      text: "您比我更懂人心，或许真有此事；但倘若那人就在熟人之中，我宁可不知道，免得被迫去恨他。",
      covers: ["F07_11"], sourceIdx: 2
    },
    {
      id: "c7_32", act: 3, type: "ECHO_CHOICE", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 是否破例出示告密信", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "手探入衣袋，握住那封匿名告密信",
      text: "你错了，人总该看清身边的是非——你看来是个正派小伙，我愿破一次例帮你查出控告者！",
      covers: ["F07_12"], sourceIdx: 2,
      choice: {
        eyebrow: "命运回响 · 破例示信抑或严守密档",
        title: "审讯官动了恻隐之心——他是否该违背常规，把匿名告密信直接交到被告手里辨认笔迹？",
        desc: "在法理上，审讯官通常严禁向被告出示密报原件。选择原著正史里的破例示信，或推演他严守规矩藏匿来信的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】破例掏出匿名信递给爱德蒙，让他当面辨认笔迹",
            sub: "爱德蒙不识左手伪迹，但眼中闪过的刚毅锐光令维尔福刮目相看",
            covers: ["F07_12"]
          },
          {
            isCanon: false,
            label: "【命运回响】严守司法密档规矩，只口头盘问绝不示信",
            sub: "推演假如维尔福从头到尾坚持冷酷公堂程序、不露半点温情",
            covers: ["F07_12"],
            echoBeats: [
              { speaker: "villefort", emotion: "stern", tone: "收回探入衣袋的手，神情微肃", text: "依法匿名告密原件恕难出示——你只需如实交代，法老号为何偏偏停靠厄尔巴岛！" },
              { speaker: "edmond", emotion: "serious", tone: "虽心头一紧，仍坦然抬头直视", text: "先生，我行得正坐得端！哪怕见不着那封暗箭信，我照样把那不勒斯之后的实情一五一十奉告！" },
              { speaker: "narrator", emotion: "neutral", tone: "回响收束回正史", text: "无论示信与否，坦荡的爱德蒙都会吐露实情——原著正史里，动了仁心的维尔福亲自递上了信纸。" }
            ]
          }
        ]
      }
    },
    {
      id: "c7_33", act: 3, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 当面辨认笔迹", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "接信细读，眉间掠过阴云，双眸倏迸锐光",
      text: "我不认得这笔迹，可字写得清秀端正。真幸运碰上您这样的好法官——写信这人确是个狠毒仇敌！",
      covers: ["F07_12"], sourceIdx: 2
    },
    {
      id: "c7_34", act: 3, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 以平人相谈", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "将信轻蔑扔回书案，语气温和如友",
      text: "好了，此刻不是囚犯对法官，而是两个普通人交心：这封匿名信里的指控，究竟有几分属实？",
      covers: ["F07_12"], sourceIdx: 2
    },
    {
      id: "c7_35", act: 3, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 三重起誓", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "昂首起誓，句句铿锵",
      text: "半点也不属实！我以海员荣誉、以对梅塞苔丝的爱、以父亲的性命起誓，把真相一五一十告诉您！",
      covers: ["F07_12"], sourceIdx: 2
    },
    {
      id: "c7_36", act: 3, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 暗自得意", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "含笑点头示意，心中美滋滋自赏",
      text: "说吧，先生。",
      subtext: {
        label: "掀开面具 · “勒内再也不会喊我砍头官了吧”",
        text: "听见爱德蒙真挚起誓，维尔福心里竟飘飘然暗喜：“倘若勒内能瞧见我此刻何等温和仁厚，想必会大为满意，再也不会喊我‘砍头官’了！”"
      },
      covers: ["F07_12"], sourceIdx: 2
    },

    /* ==================== ACT 4: 勒克莱尔临终戒指、独登厄尔巴岛与“我自由了” ==================== */
    {
      id: "c7_37", act: 4, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 离开那不勒斯的脑热病", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "神色肃穆，追述海上传奇变故",
      text: "离开那不勒斯后，勒克莱尔船长突发脑热病；船上无医，他又急奔厄尔巴岛不肯停靠任何别港。",
      covers: ["F07_13"], sourceIdx: 3,
      unlockChars: ["leclere"]
    },
    {
      id: "c7_38", act: 4, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 临终托付费拉约港之行", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "重述老船长第三天傍晚的临终遗命",
      text: "第三天傍晚他自觉大限将至，要我发誓接掌法老号直驶厄尔巴岛费拉约港，亲手送信给大元帅。",
      covers: ["F07_13"], sourceIdx: 3
    },
    {
      id: "c7_39", act: 4, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 通关戒指与噩耗", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "声音低沉，犹感生死一瞬",
      text: "我怕求见不易，船长便递给我一枚能扫清一切阻碍的戒指——两小时后他陷入谵妄，次日便辞世了。",
      covers: ["F07_13"], sourceIdx: 3
    },
    {
      id: "c7_40", act: 4, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 独登厄尔巴岛", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "坦荡陈述水手天职",
      text: "海员视长官遗命如军令！次日抵岸后，我命全船水手留船，独自登岸呈上戒指，立刻获准晋见大元帅。",
      covers: ["F07_14"], sourceIdx: 3
    },
    {
      id: "c7_41", act: 4, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 巴黎密信与明晨启程", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "neutral", tone: "一五一十交代返港与婚期",
      text: "大元帅问完死讯，托我带一封信给巴黎某人。我返港办妥婚约，原定一小时后完婚、明晨便赴巴黎！",
      covers: ["F07_14"], sourceIdx: 3
    },
    {
      id: "c7_42", act: 4, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 准予释放", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "释然颔首，俨然要当场结案放人",
      text: "听来确系实情，纵有欠妥也仅因服从遗命。交出厄尔巴岛那封信、立誓随传随到，你便可回去团聚了。",
      covers: ["F07_15"], sourceIdx: 3
    },
    {
      id: "c7_43", act: 4, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 喜出望外", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "tears", tone: "喜出望外，起身伸手拿起帽子手套",
      text: "那么说，先生，我自由了？那封信您已经有了——它连同别的信被搜走，就在您桌角那个文件包里！",
      covers: ["F07_15"], sourceIdx: 3
    },

    /* ==================== ACT 5: 晴天霹雳——巴黎雄鸡街十三号诺瓦蒂埃先生 ==================== */
    {
      id: "c7_44", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 临门一问", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "见爱德蒙已拿稳帽子手套，随口多问一句",
      text: "等一等——那封信，是写给谁的？",
      covers: ["F07_16"], sourceIdx: 4
    },
    {
      id: "c7_45", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 晴天霹雳", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "neutral", tone: "浑然不觉，清晰报出信封地址",
      text: "写给巴黎雄鸡街诺瓦蒂埃先生的。",
      covers: ["F07_16"], sourceIdx: 4,
      unlockChars: ["noirtier"]
    },
    {
      id: "c7_46", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 魂飞魄散", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "如晴天霹雳劈入屋中，一瞬间天地倒悬",
      text: "纵然一道晴天霹雳劈进屋里，维尔福也不至更惊骇！他跌坐椅中，手忙脚乱翻包一把抽出那封致命密信。",
      callback: {
        fromLabel: "呼应 · 第六章第2幕",
        title: "皮热府邸席间刚立下的切割重誓",
        quote: "“我早已弃用父姓、屏弃其信条：他多半仍是波拿巴党诺瓦蒂埃，而我乃坚定保王党德·维尔福！”",
        note: "不到两小时前，维尔福才在岳母与满座保王显贵面前发誓已与前帝国参议员生父诺瓦蒂埃彻底切割——谁料这封从厄尔巴岛寄出的通敌密信，收信人正是他的亲生父亲！"
      },
      covers: ["F07_16"], sourceIdx: 4,
      unlockNote: "note_rue_coq_heron"
    },
    {
      id: "c7_47", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 脸色惨白如纸", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "血色褪尽，嘴唇发白低声呢喃",
      text: "巴黎雄鸡街十三号，诺瓦蒂埃先生……",
      covers: ["F07_16"], sourceIdx: 4
    },
    {
      id: "c7_47b", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 无心反问", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "neutral", tone: "神色坦然，顺口询问",
      text: "正是。您认识他吗？",
      covers: ["F07_16"], sourceIdx: 4
    },
    {
      id: "c7_48", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 急切否认", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "脸色铁青，脱口断然切割",
      text: "不认识！国王忠贞的臣仆绝不结交阴谋分子！",
      covers: ["F07_16"], sourceIdx: 4
    },
    {
      id: "c7_49", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 十倍惊惶", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "刚以为重获自由，陡生十倍恐慌",
      text: "这么说真是一场阴谋？可我早已告诉您，我只是为投递才念了地址，对信里的内容一概不知啊！",
      covers: ["F07_16", "F07_17"], sourceIdx: 4
    },
    {
      id: "c7_50", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 连声追逼知情者", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "脸色越发惨白，字字紧逼",
      text: "这封厄尔巴岛寄给诺瓦蒂埃先生的信，你给旁人看过吗？旁人全不知情吗？",
      covers: ["F07_17"], sourceIdx: 4
    },
    {
      id: "c7_51", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 仅大元帅知情", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "诚恳举手起誓",
      text: "没有给任何人看过，我以荣誉担保！除了把信交给我的人之外，世上再无别人知晓！",
      covers: ["F07_17"], sourceIdx: 4
    },
    {
      id: "c7_52", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 双手掩面拆读", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "嘴唇惨白、牙关紧咬，拆信读罢双手掩面",
      text: "那就已经太多、实在太多了……",
      covers: ["F07_17"], sourceIdx: 4
    },
    {
      id: "c7_54", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 欲摇铃唤人", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "见法官惨白失态，诚恳关切",
      text: "我以荣誉起誓真不知信里写着什么！您怎么了？身子不适吗——要我替您摇铃叫人照顾吗？",
      covers: ["F07_17"], sourceIdx: 4
    },
    {
      id: "c7_55", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 厉声喝止", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "霍地起身，惊怒交加喝断",
      text: "不准！站在原地别动！在这间屋里，发号施令的人是我，不是你！",
      covers: ["F07_17"], sourceIdx: 4
    },
    {
      id: "c7_56", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 傲骨回敬与三度读信", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "爱德蒙傲然自辩；维尔福颓然跌坐抹冷汗",
      text: "爱德蒙傲然回道只是想替他叫人；维尔福叱退称仅短暂不适，跌回椅中抹去满额冷汗，第三次细读那封信。",
      covers: ["F07_17"], sourceIdx: 4
    },
    {
      id: "c7_57", act: 5, type: "BEAT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 致命独白与失声断定", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "先压低嗓音惊恐自语，继而猛抬头失声喊出",
      text: "（低语）若他知内容又知诺瓦蒂埃是我亲父，我就全完了！（失声）哦，绝不可能还有疑虑了！",
      covers: ["F07_17"], sourceIdx: 4
    },
    {
      id: "c7_53", act: 5, type: "DOCUMENT_INSPECT", stage: "bg_villefort_study", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 查获封袋与密信封套亲检", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "三度冷汗细读，命运闸门轰然闭合",
      text: "维尔福颤手握紧查获封袋与费拉约港密信。请点查三处致命要害，看清为何审讯瞬间惊天逆转。",
      covers: ["F07_16", "F07_17"], sourceIdx: 4,
      document: {
        eyebrow: "✉️ 证物亲检 · 1815年2月25日马赛警务查获封袋与厄尔巴岛密信封套",
        title: "马赛警务查获封袋 × 厄尔巴岛密信封套",
        subtitle: "点击封袋签条与密信封套上带暗红虚线标记的 3 处致命要害，透视维尔福为何瞬间脸色惨白",
        envelope: "马赛警务专员查获物证袋 · 呈代理国王检察官维尔福先生案头",
        dateLine: "查获日期：1815年2月25日 · 拆封于维尔福司法书房",
        salutation: "火漆查获签条与内附厄尔巴岛来函封套：",
        handwritingStyle: "formal-serif",
        waxSeal: "密",
        paragraphs: [
          [
            "信封正面题字：",
            { markId: "m_c7_noirtier", text: "致巴黎雄鸡街十三号（Rue Coq-Héron, No. 13）诺瓦蒂埃先生亲启。" }
          ],
          [
            "警务查获签条：",
            { markId: "m_c7_elba_origin", text: "搜自法老号大副爱德蒙·唐泰斯随身衣物，原件火漆完好，系自厄尔巴岛费拉约港携回马赛。" }
          ],
          [
            "启封内页（被维尔福冷汗湿手紧遮，连读三遍）：",
            { markId: "m_c7_ruin_risk", text: "费拉约港密札墨迹犹新，寥寥数行机密字句已被压在颤抖的掌下，唯余冷汗滴落纸角。" }
          ]
        ],
        enExcerpt: "“To Monsieur Noirtier, Rue Coq-Héron, Paris.” Had a thunderbolt fallen into the room, Villefort could not have been more stupefied.",
        marks: [
          {
            id: "m_c7_noirtier",
            label: "死穴 ① · 巴黎雄鸡街十三号诺瓦蒂埃先生",
            tag: "血脉死劫",
            body: "维尔福两小时前才在圣梅朗府当众弃用父姓、发誓与亲父彻底划清界限；谁料厄尔巴岛寄出的政治密信收信人，赫然正是他的亲生父亲诺瓦蒂埃！",
            quote: "“巴黎雄鸡街十三号，诺瓦蒂埃先生。”他喃喃低语，脸色惨白得更无一丝血色。",
            unlockClue: "密信收信人竟是维尔福生父诺瓦蒂埃",
            covers: ["F07_16"]
          },
          {
            id: "m_c7_elba_origin",
            label: "死穴 ② · 唯独爱德蒙知道这行致命姓名",
            tag: "唯一活口",
            body: "警务专员封存前未曾拆看，马赛无人知晓收信人姓名——唯有爱德蒙亲眼念过“雄鸡街诺瓦蒂埃先生”！只要保住信不外泄并堵死爱德蒙的嘴，马赛便再无旁人知情。",
            quote: "“除了把信交给我的人之外，世上再无别人知晓。”“那就已经太多、实在太多了。”",
            unlockClue: "爱德蒙是马赛唯一知晓收信人者",
            covers: ["F07_17"]
          },
          {
            id: "m_c7_ruin_risk",
            label: "死穴 ③ · 三度冷汗重读背后的灭顶恐慌",
            tag: "前程存亡",
            body: "信中暗藏的惊天机密令维尔福冷汗湿透额头、接连细读三遍：一旦这封直指生父诺瓦蒂埃的密信走漏风声，他的豪门婚约、五万埃居嫁妆、五十万法郎前景与路易十八圣眷便会顷刻灰飞烟灭！",
            quote: "“天哪，倘若他知晓信里的内容，又知道诺瓦蒂埃正是维尔福的亲生父亲，我就全完了！”",
            unlockClue: "密信足以瞬间摧毁维尔福仕途与婚约",
            covers: ["F07_17"]
          }
        ],
        doneButtonLabel: "合上封袋 · 继续剧情 ▶"
      }
    },

    /* ==================== ACT 6: 壁炉焚信、诱誓隐瞒、摇铃密令与“借祸发迹” ==================== */
    {
      id: "c7_58", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 急切自辩", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "grief", tone: "听见法官失声喊出疑虑，急切呼喊",
      text: "看在上帝的份上！倘若您还怀疑我，就尽管审问吧，我一定如实作答！",
      covers: ["F07_18"], sourceIdx: 5
    },
    {
      id: "c7_59", act: 6, type: "ECHO_CHOICE", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 良知与仕途的生死十字路口", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "强压惊涛骇浪，把嗓音压得低沉平稳",
      text: "先生，我已无法立刻放你自由，须先商议预审法官；至于我对你的观感，你早已心知肚明。",
      covers: ["F07_18"], sourceIdx: 5,
      choice: {
        eyebrow: "命运回响 · 毁证自保抑或秉公呈交",
        title: "手里捏着牵连亲父诺瓦蒂埃的致命密信——面对清白无辜的爱德蒙，维尔福将如何抉择？",
        desc: "一边是爱德蒙的清白与婚约，一边是维尔福自己的前程、五万埃居嫁妆、五十万法郎家产前景与王室圣眷。选择原著正史的壁炉焚信抉择，或推演他秉公呈报的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】假装替爱德蒙开脱，当面把致命密信投入壁炉化灰",
            sub: "借“毁证救人”骗取信任，将这个唯一知情者锁入自己的掌控",
            covers: ["F07_18"]
          },
          {
            isCanon: false,
            label: "【命运回响】守住司法底线，将密信原封不动呈交法庭、还爱德蒙清白",
            sub: "推演假如维尔福不愿牺牲无辜者，宁可承受牵连亲父的代价",
            covers: ["F07_18"],
            echoBeats: [
              { speaker: "villefort", emotion: "panic", tone: "颤抖合上信笺，声音沙哑", text: "唐泰斯先生，收信人正是我生父——但你清白无辜，我宁可呈交此信断送官位，也绝不构陷无罪之人！" },
              { speaker: "edmond", emotion: "serious", tone: "大吃一惊，肃然起敬", text: "您竟如此光明磊落？先生，我绝不连累您，今晚回船便替您作证！" },
              { speaker: "narrator", emotion: "neutral", tone: "回响收束回正史", text: "可野心早已压倒良知，视官运如命的维尔福绝不会自毁前程——原著正史里，他大步走向了熊熊壁炉。" }
            ]
          }
        ]
      }
    },
    {
      id: "c7_60", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 错认挚友", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "tears", tone: "满怀信赖，由衷感动",
      text: "哦，先生，您待我简直不像法官，倒像一位挚友！",
      covers: ["F07_18"], sourceIdx: 5
    },
    {
      id: "c7_61", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 投信入壁炉", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "大步上前将密信投入熊熊烈焰，盯至化灰",
      text: "我须多留你一阵，但会尽量缩短。指控你最致命的罪证便是这封信——你瞧，我亲手毁掉它了！",
      subtext: {
        label: "掀开面具 · 世间最毒辣的一出苦肉计",
        text: "爱德蒙以为仁慈的法官在帮自己销毁罪证；其实维尔福毁掉的是能将他亲父诺瓦蒂埃送上断头台、顺带埋葬自己官运与婚约的唯一物证！"
      },
      covers: ["F07_18"], sourceIdx: 5,
      unlockRel: "rel_noirtier_bolt",
      ritual: {
        id: "ch07_burn_letter",
        kind: "hold_burn",
        eyebrow: "TACTILE RITUAL · 亲历壁炉焚信",
        title: "将厄尔巴岛密信投入烈焰",
        desc: "维尔福盯着收信人“巴黎雄鸡街十三号诺瓦蒂埃先生”心胆俱裂。长按下方火印，亲眼看这封致命密信在壁炉铁栅内化为焦灰：",
        letterHeader: "A MONSIEUR NOIRTIER · RUE COQ-HÉRON, 13, PARIS",
        letterBody: "厄尔巴岛贝特朗元帅托付之绝密来函——全马赛唯一知晓收信人地址的青年，正站在壁炉三步之外。",
        hint: "长按“长按焚信”直至信纸化灰，或点击右下角无障碍一键完成",
        skipLabel: "一键焚毁 →",
        doneLabel: "目睹化灰 · 继续剧情 →",
        successNote: "焦黑纸灰卷入烟囱——在爱德蒙眼中这是法官的慈悲，在维尔福心中这是埋葬活口的序幕。",
        covers: ["F07_18"]
      }
    },
    {
      id: "c7_62", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 仁慈的化身", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "tears", tone: "眼眶湿润，彻底交出全部信任",
      text: "哦，您简直是仁慈的化身！经过您方才为我所做的一切，您尽管吩咐，我无不遵从！",
      covers: ["F07_18", "F07_19"], sourceIdx: 5
    },
    {
      id: "c7_63", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 假忠告实封口", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "压低嗓音，反倒像是在苦苦央求囚犯",
      text: "这不是命令，是我给你的忠告：暂押司法宫至今晚，若另有旁人提审，绝不可吐露此信半个字！",
      covers: ["F07_19"], sourceIdx: 5
    },
    {
      id: "c7_64", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 纸灰前的诱誓", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "瞥向壁炉铁栅内飞舞的焦黑残纸，再三叮嘱",
      text: "你看，信已成灰，世上唯你我知其存在；倘若有人盘问，只管大胆矢口否认，你便得救了！",
      covers: ["F07_19"], sourceIdx: 5
    },
    {
      id: "c7_65", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 囚犯安抚法官", pov: "爱德蒙视角",
      speaker: "edmond", emotion: "serious", tone: "诚恳宽慰，一诺千金",
      text: "您尽管放心，我保证矢口否认！这就是我身上仅有的那封信——我发誓！",
      covers: ["F07_19"], sourceIdx: 5
    },
    {
      id: "c7_66", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 摇铃与附耳密令", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "铜铃脆响，无声死令落下",
      text: "维尔福摇响铜铃。一名警探应声而入；维尔福附耳低语数句，警探微微点头领命。",
      covers: ["F07_19"], sourceIdx: 5
    },
    {
      id: "c7_67", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 恭敬退场", pov: "维尔福视角",
      speaker: "villefort", emotion: "neutral", tone: "语调平静如常，目送爱德蒙恭敬致意退去",
      text: "跟他走吧。",
      covers: ["F07_19"], sourceIdx: 5
    },
    {
      id: "c7_68", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 门合瘫椅", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "房门刚合，强撑的威严轰然崩塌",
      text: "房门刚一合上，维尔福便浑身瘫软、几近昏厥地跌进椅中，冷汗顺着双鬓淌落。",
      covers: ["F07_20"], sourceIdx: 5
    },
    {
      id: "c7_69", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 怨父旧账", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "低声呻吟，后怕交织怨毒",
      text: "天哪！若国王检察官此刻在马赛，我早就身败名裂！父亲啊，难道您的旧账注定一辈子挡我前程？",
      covers: ["F07_20"], sourceIdx: 5
    },
    {
      id: "c7_70", act: 6, type: "BEAT", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "1815.2.25 傍晚 · 寒光毒计", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "忽然寒光掠面，冷笑爬上嘴角，目光如铁",
      text: "这法子行得通！就凭这封险些毁了我的密信，我要反手挣来一场泼天富贵！刻不容缓，赶紧动手！",
      covers: ["F07_20"], sourceIdx: 5
    },
    {
      id: "c7_71", act: 6, type: "DEDUCE", stage: "cg_noirtier_letter_fire", cam: "cam-wide",
      location: "第七章终幕 · 奔赴圣梅朗府", pov: "读者洞察",
      speaker: "narrator", emotion: "neutral", tone: "确认人犯押走，转身奔回未婚妻府邸",
      text: "确认人犯已被押走之后，这位代理国王检察官整了整衣领，匆匆奔回未婚妻圣梅朗小姐的府邸。",
      covers: ["F07_20"], sourceIdx: 5,
      deduce: {
        mode: "contradict",
        unlockRel: "rel_fortune_scheme",
        eyebrow: "章末洞察推理 · 审讯笔录对质",
        title: "原著对质：指出壁炉焚信前后最虚伪矛盾的一句",
        desc: "下面摘录了第七章预审室的四句原著对话。请点选其中最自相矛盾、彻底暴露维尔福冷酷算计的一句：",
        clues: ["密信收信人竟是维尔福生父诺瓦蒂埃", "爱德蒙是马赛唯一知晓收信人者", "密信足以瞬间摧毁维尔福仕途与婚约"],
        transcriptHeader: "1815.2.25 傍晚 · 代理国王检察官预审实录（点击最虚伪自相矛盾的一句）",
        clauses: [
          {
            speakerLabel: "爱德蒙·唐泰斯 · 供述经过",
            text: "“大元帅问完死讯，托我带一封信给巴黎某人。我返港办妥婚约，原定一小时后完婚、明晨便赴巴黎！”",
            isContradiction: false,
            feedback: "这是爱德蒙坦荡无隐的实情供述，连维尔福起初听完都判定他清白无辜。"
          },
          {
            speakerLabel: "爱德蒙·唐泰斯 · 交付物证",
            text: "“那封信您已经有了——它连同别的信被搜走，就在您桌角那个文件包里！写给巴黎雄鸡街诺瓦蒂埃先生的。”",
            isContradiction: false,
            feedback: "爱德蒙毫无心机地主动指明物证去向与收信地址，句句属实、毫无隐瞒。"
          },
          {
            speakerLabel: "德·维尔福 · 投信入壁炉",
            text: "“指控你最致命的罪证便是这封信——你瞧，我亲手毁掉它了！若另有旁人提审，绝不可吐露此信半个字！”",
            isContradiction: true,
            feedback: "一针见血！维尔福口口声声称烧信是为了替爱德蒙销毁“致命罪证”，转头却附耳密令警探秘密押走，并在门合后冷笑宣称要凭这封险些毁了自己的密信“反手挣来泼天富贵”——他毁掉的是牵连自己亲父诺瓦蒂埃的唯一死穴，顺手把清白活口推进深渊！"
          },
          {
            speakerLabel: "爱德蒙·唐泰斯 · 临别起誓",
            text: "“您尽管放心，我保证矢口否认！这就是我身上仅有的那封信——我发誓！”",
            isContradiction: false,
            feedback: "爱德蒙彻底信以为真，把伪善法官当成了救命恩人——虽令人扼腕，却毫无虚伪。"
          }
        ],
        successFeedback: "完全正确！爱德蒙最致命的“罪行”并非通敌，而是他无意间念出了“巴黎雄鸡街十三号诺瓦蒂埃先生”这行地址——为了抹去自己的死穴并独吞密信情报的泼天功劳，维尔福毫不犹豫把清白青年推入了深渊。",
        options: [
          {
            correct: false,
            label: "A. 维尔福真心被爱德蒙感动，烧信是为了帮他毁灭罪证、今晚就放他回去完婚",
            feedback: "不对！如果真要放人，何必在爱德蒙离去后瘫软惊恐、又冷笑宣称“要借这封密信反手挣来泼天富贵”？烧信根本不是救爱德蒙，而是救维尔福自己！"
          },
          {
            correct: true,
            label: "B. 密信收信人正是他的亲父诺瓦蒂埃——他烧信销毁牵连父子的物证，诱骗爱德蒙闭口并密令严密隔离这个唯一知情的活口，以便独占信中情报、反手化祸为福攀登权梯",
            feedback: "完全正确！爱德蒙最致命的“罪行”并非通敌，而是他无意间念出了“巴黎雄鸡街十三号诺瓦蒂埃先生”这行地址——为了抹去自己的死穴并独吞密信情报的泼天功劳，维尔福毫不犹豫把清白青年推入了深渊。"
          },
          {
            correct: false,
            label: "C. 维尔福怀疑莫雷尔是烧炭党首领，故意放长线钓大鱼等莫雷尔自投罗网",
            feedback: "不对！虽然议政街角莫雷尔那句“交还给我们”曾惹他起疑，但真正让审讯从“准予释放”180度急转直下的导火索，是听见收信人“诺瓦蒂埃”那一刻的晴天霹雳。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_palais_justice",
      title: "1815年马赛司法宫与预审制度",
      body: "19世纪初法国实行拿破仑法典确立的纠问式预审制度：国王检察官（procureur）及其代理国王检察官（deputy procureur / deputy attorney of the king）掌握初步侦讯与签发羁押令的巨大实权，且初审秘密进行、不许辩护律师在场。维尔福宅邸毗邻司法宫的格局，使他能绕过旁人独揽首轮讯问。"
    },
    {
      id: "note_carbonari",
      title: "复辟时期的“烧炭党”恐慌（Carbonari）",
      body: "烧炭党（Carbonari）原为19世纪初活跃于意大利那不勒斯一带的秘密反抗组织，波旁复辟后传入法国并发展为反对封建王权的地下结社。正因风声鹤唳，莫雷尔求情时一句朴素的“交还给我们（give him back to us）”，立刻触发了维尔福的政治敏感神经。"
    },
    {
      id: "note_rue_coq_heron",
      title: "巴黎雄鸡街（Rue Coq-Héron）与五万埃居嫁妆",
      body: "雄鸡街（Rue Coq-Héron）是巴黎第一区靠近皇家宫殿与卢浮宫的真实古街，诺瓦蒂埃这位前帝国参议员便隐居于十三号。此外，1815年一“埃居（crown）”通常折合三法郎，圣梅朗小姐五万埃居的嫁妆约合十五万法郎，加上日后继承的五十万法郎巨产前景，足以解释维尔福为何宁可牺牲无辜者也绝不肯因亲父毁掉婚约。"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段：五万埃居春风得意、警务专员汇报与议政街角拒莫雷尔",
      cn: "维尔福步出客厅立刻如老练演员在镜前演练过般摆出司法威严。年仅二十七岁已名利双收，未婚妻勒内带来五万埃居嫁妆、日后更有望增至五十万法郎。门口警务专员汇报查获文件皆已火漆封存书案，人犯爱德蒙·唐泰斯系莫雷尔父子公司棉花商船法老号大副、顶多十九二十岁。议政街角莫雷尔拦路力保爱德蒙，保王贵族维尔福冷刺其“私德佳却可能是政治重犯”令心虚的船东涨红脸；莫雷尔一句“交还给我们”反令维尔福疑其涉烧炭党结社，冷言秉公办理后撇下石化的莫雷尔步入宅邸。",
      en: "No sooner had Villefort left the salon, than he assumed the grave air of a man who holds the balance of life and death in his hands… “I entreat you, M. de Villefort, be, as you always are, kind and equitable, and give him back to us soon.” This _give us_ sounded revolutionary in the deputy’s ears."
    },
    {
      act: 2, title: "第二段：毗邻司法宫书房、压抑第一印象与三句肺腑真言",
      cn: "维尔福宅邸毗邻司法宫，前厅宪兵密探环伺，爱德蒙却微笑镇定。维尔福一瞥便见其聪慧勇气与坦诚，却错把勿信“第一冲动”套在“第一印象”上硬掐灭怜悯，对着一小时堆起的腐败密探卷宗展开审讯。听闻十九岁的爱德蒙被捕于订婚喜宴、与恋人相爱三年，同日订婚的巧合令维尔福一震，甚至暗拟起拿回圣梅朗府演讲的对偶排比。爱德蒙澄清未替篡位者效力，更坦诚吐露全部信条唯有“爱父亲、敬莫雷尔、深爱梅塞苔丝”，令想起勒内求情的维尔福确信其无辜，暗喜可换勒内轻握玉手与私下香吻。",
      en: "“Thus all my opinions—I will not say public, but private—are confined to these three sentiments,—I love my father, I respect M. Morrel, and I adore Mercédès.” … _“Pardieu!”_ said Villefort, “he is a noble fellow. I hope I shall gain Renée’s favor easily by obeying the first command she ever imposed on me.”"
    },
    {
      act: 3, title: "第三段：破例出示匿名信与温和外表下的刚毅锐光",
      cn: "维尔福追问仇家，指出十九岁任船长兼娶佳人极易惹人嫉妒；爱德蒙宽厚坦言宁可不知仇人免得被迫去恨。维尔福破例掏出匿名告密信递给爱德蒙辨认；爱德蒙不识这手端正清秀的好字，眼底却闪过惊人刚毅锐光，起誓以海员荣誉、对梅塞苔丝之爱与父亲性命坦陈真相。维尔福暗喜勒内若见此景再不会喊他“砍头官”。",
      en: "“You seem a worthy young man; I will depart from the strict line of my duty to aid you in discovering the author of this accusation. Here is the paper; do you know the writing?” … Then, internally, “If Renée could see me, I hope she would be satisfied, and would no longer call me a decapitator.”"
    },
    {
      act: 4, title: "第四段：勒克莱尔临终戒指、独登费拉约港与“我自由了”",
      cn: "爱德蒙详述离开那不勒斯后勒克莱尔船长突发脑热病，无医且执意不停他港直奔厄尔巴岛，第三天临终授以通关戒指嘱其接掌法老号赴费拉约港求见大元帅，次日病逝。爱德蒙独登厄尔巴岛凭戒指获准晋见大元帅，接下转送巴黎密信的遗命；返马赛办妥手续原定一小时后完婚、明日赴巴黎。维尔福认定纯属服从长官遗命欠妥，索回密信即准释放；爱德蒙喜出望外，指出密信连同他信就在桌角文件包里。",
      en: "“Give up this letter you have brought from Elba, and pass your word you will appear should you be required, and go and rejoin your friends.” “I am free, then, sir?” cried Dantès joyfully. “Yes; but first give me this letter.”"
    },
    {
      act: 5, title: "第五段：晴天霹雳——巴黎雄鸡街十三号诺瓦蒂埃先生",
      cn: "爱德蒙刚拿起帽子手套，维尔福突然追问收信人。一句“巴黎雄鸡街诺瓦蒂埃先生”如晴天霹雳劈进屋中！维尔福跌坐失色，翻包抽出密信惨白呢喃“雄鸡街十三号诺瓦蒂埃先生”，断然否认结交阴谋分子；盘问确认除发信者外无人看过此信后，拆信双手掩面，厉声喝止关切想摇铃叫人的爱德蒙，抹去满额冷汗三度细读密信，惊恐自语：“倘若他知信中内容，又知诺瓦蒂埃是维尔福生父，我就全完了！”",
      en: "_“To Monsieur Noirtier, Rue Coq-Héron, Paris.”_ Had a thunderbolt fallen into the room, Villefort could not have been more stupefied… “Oh, if he knows the contents of this!” murmured he, “and that Noirtier is the father of Villefort, I am lost!”"
    },
    {
      act: 6, title: "第六段：壁炉焚信、诱誓隐瞒、摇铃密令与“借祸发迹”",
      cn: "维尔福强装镇定改口须商议预审法官暂留，大步将致命密信投入壁炉烈焰烧成灰烬，骗得爱德蒙热泪盛赞其为挚友与“仁慈的化身”；维尔福反似央求般嘱咐爱德蒙暂押司法宫至今晚，若遇他审切莫提半个字、只管大胆否认，逼其起誓仅此一信后摇铃召入警探附耳密令。门刚合上，维尔福瘫软险些昏厥，庆幸国王检察官不在马赛、怨父旧账挡路；旋即寒光冷笑定计：“就凭这封险些毁了我的密信，我要反手挣来一场泼天富贵！”确认人犯押走后匆匆奔回未婚妻府邸。",
      en: "Villefort approached the fire, cast it in, and waited until it was entirely consumed. “You see, I destroy it?” “Oh,” exclaimed Dantès, “you are goodness itself.” … “This will do,” said he, “and from this letter, which might have ruined me, I will make my fortune.”"
    }
  ],

  QA_PRESETS: [
    {
      q: "维尔福本来都要当场释放爱德蒙了，为什么最后一秒突然彻底变脸？",
      keywords: ["变脸", "释放", "诺瓦蒂埃", "雄鸡街", "晴天霹雳"],
      a: "审讯前半段爱德蒙的赤诚早已打动维尔福，他甚至盘算着放人回去讨未婚妻勒内欢心。直到爱德蒙拿起帽子准备离开，随口答出厄尔巴岛密信收信人是“巴黎雄鸡街十三号诺瓦蒂埃先生”——那正是维尔福竭力弃姓切割的亲生父亲！一旦密信曝光，不仅亲父涉谋逆，维尔福的豪门婚约、五十万法郎前景与仕途全都会瞬间灰飞烟灭。"
    },
    {
      q: "莫雷尔在议政街角替爱德蒙求情，为什么反倒弄巧成拙惹了维尔福起疑？",
      keywords: ["莫雷尔", "求情", "给我们", "烧炭党", "弄巧成拙"],
      a: "一是马赛阶层与政党对立：维尔福属保王贵族，莫雷尔属平民派且素有亲波拿巴党之嫌（提起皇帝问话时自己也脸红心虚）；二是莫雷尔脱口而出“早日把他交还给我们”，这句集体称谓落在多疑的维尔福耳里竟像革命暗号，令他联想到爱德蒙在酒馆聚众被捕、怀疑他加入了烧炭党秘密结社。"
    },
    {
      q: "维尔福把密信丢进壁炉烧掉，真的是为了保护爱德蒙吗？",
      keywords: ["烧信", "壁炉", "毁掉", "保护", "灭口"],
      a: "恰恰相反，这是全书最残忍的一出苦肉计！烧毁密信真正保护的是维尔福自己的亲父诺瓦蒂埃与他的仕途前程；他特意当着爱德蒙的面演成“恩人销毁罪证”，是为了骗取爱德蒙的绝对信任与誓言——让爱德蒙以为只需闭口否认此信便能得救，从而在毫无防备中被警探带走。"
    },
    {
      q: "维尔福最后冷笑说“就凭这封险些毁了我的密信，我要反手挣来一场泼天富贵”，是什么意思？",
      keywords: ["泼天富贵", "冷笑", "计策", "密信", "圣梅朗"],
      a: "维尔福一连三遍冷汗读完那封来自厄尔巴岛的密信后，不仅毁掉了证明收信人是亲父诺瓦蒂埃的唯一原件、并封住唯一知情者爱德蒙的嘴，更把信里那桩足以震动朝野的惊天机密牢牢记在了自己脑中——他决定独占这份绝密情报，反手化祸为功，踏着爱德蒙的命运直奔青云！"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c7_01": "./assets/ch07/audio/c7_01.m4a",
    "c7_02": "./assets/ch07/audio/c7_02.m4a",
    "c7_03": "./assets/ch07/audio/c7_03.m4a",
    "c7_04": "./assets/ch07/audio/c7_04.m4a",
    "c7_05": "./assets/ch07/audio/c7_05.m4a",
    "c7_06": "./assets/ch07/audio/c7_06.m4a",
    "c7_07": "./assets/ch07/audio/c7_07.m4a",
    "c7_08": "./assets/ch07/audio/c7_08.m4a",
    "c7_09": "./assets/ch07/audio/c7_09.m4a",
    "c7_10": "./assets/ch07/audio/c7_10.m4a",
    "c7_11": "./assets/ch07/audio/c7_11.m4a",
    "c7_11b": "./assets/ch07/audio/c7_11b.m4a",
    "c7_12": "./assets/ch07/audio/c7_12.m4a",
    "c7_13": "./assets/ch07/audio/c7_13.m4a",
    "c7_14": "./assets/ch07/audio/c7_14.m4a",
    "c7_15": "./assets/ch07/audio/c7_15.m4a",
    "c7_17": "./assets/ch07/audio/c7_17.m4a",
    "c7_18": "./assets/ch07/audio/c7_18.m4a",
    "c7_19": "./assets/ch07/audio/c7_19.m4a",
    "c7_20": "./assets/ch07/audio/c7_20.m4a",
    "c7_21": "./assets/ch07/audio/c7_21.m4a",
    "c7_22": "./assets/ch07/audio/c7_22.m4a",
    "c7_23": "./assets/ch07/audio/c7_23.m4a",
    "c7_24": "./assets/ch07/audio/c7_24.m4a",
    "c7_25": "./assets/ch07/audio/c7_25.m4a",
    "c7_26": "./assets/ch07/audio/c7_26.m4a",
    "c7_27": "./assets/ch07/audio/c7_27.m4a",
    "c7_28": "./assets/ch07/audio/c7_28.m4a",
    "c7_29": "./assets/ch07/audio/c7_29.m4a",
    "c7_30": "./assets/ch07/audio/c7_30.m4a",
    "c7_31": "./assets/ch07/audio/c7_31.m4a",
    "c7_32": "./assets/ch07/audio/c7_32.m4a",
    "c7_32__e1_0": "./assets/ch07/audio/c7_32__e1_0.m4a",
    "c7_32__e1_1": "./assets/ch07/audio/c7_32__e1_1.m4a",
    "c7_32__e1_2": "./assets/ch07/audio/c7_32__e1_2.m4a",
    "c7_33": "./assets/ch07/audio/c7_33.m4a",
    "c7_34": "./assets/ch07/audio/c7_34.m4a",
    "c7_35": "./assets/ch07/audio/c7_35.m4a",
    "c7_36": "./assets/ch07/audio/c7_36.m4a",
    "c7_37": "./assets/ch07/audio/c7_37.m4a",
    "c7_38": "./assets/ch07/audio/c7_38.m4a",
    "c7_39": "./assets/ch07/audio/c7_39.m4a",
    "c7_40": "./assets/ch07/audio/c7_40.m4a",
    "c7_41": "./assets/ch07/audio/c7_41.m4a",
    "c7_42": "./assets/ch07/audio/c7_42.m4a",
    "c7_43": "./assets/ch07/audio/c7_43.m4a",
    "c7_44": "./assets/ch07/audio/c7_44.m4a",
    "c7_45": "./assets/ch07/audio/c7_45.m4a",
    "c7_46": "./assets/ch07/audio/c7_46.m4a",
    "c7_47": "./assets/ch07/audio/c7_47.m4a",
    "c7_47b": "./assets/ch07/audio/c7_47b.m4a",
    "c7_48": "./assets/ch07/audio/c7_48.m4a",
    "c7_49": "./assets/ch07/audio/c7_49.m4a",
    "c7_50": "./assets/ch07/audio/c7_50.m4a",
    "c7_51": "./assets/ch07/audio/c7_51.m4a",
    "c7_52": "./assets/ch07/audio/c7_52.m4a",
    "c7_54": "./assets/ch07/audio/c7_54.m4a",
    "c7_55": "./assets/ch07/audio/c7_55.m4a",
    "c7_56": "./assets/ch07/audio/c7_56.m4a",
    "c7_57": "./assets/ch07/audio/c7_57.m4a",
    "c7_53": "./assets/ch07/audio/c7_53.m4a",
    "c7_58": "./assets/ch07/audio/c7_58.m4a",
    "c7_59": "./assets/ch07/audio/c7_59.m4a",
    "c7_59__e1_0": "./assets/ch07/audio/c7_59__e1_0.m4a",
    "c7_59__e1_1": "./assets/ch07/audio/c7_59__e1_1.m4a",
    "c7_59__e1_2": "./assets/ch07/audio/c7_59__e1_2.m4a",
    "c7_60": "./assets/ch07/audio/c7_60.m4a",
    "c7_61": "./assets/ch07/audio/c7_61.m4a",
    "c7_62": "./assets/ch07/audio/c7_62.m4a",
    "c7_63": "./assets/ch07/audio/c7_63.m4a",
    "c7_64": "./assets/ch07/audio/c7_64.m4a",
    "c7_65": "./assets/ch07/audio/c7_65.m4a",
    "c7_66": "./assets/ch07/audio/c7_66.m4a",
    "c7_67": "./assets/ch07/audio/c7_67.m4a",
    "c7_68": "./assets/ch07/audio/c7_68.m4a",
    "c7_69": "./assets/ch07/audio/c7_69.m4a",
    "c7_70": "./assets/ch07/audio/c7_70.m4a",
    "c7_71": "./assets/ch07/audio/c7_71.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_fortune_scheme",

  RELATION_GRAPH: {
    viewBox: "0 0 440 340",
    nodes: [
      { id: "villefort", x: 220, y: 158, r: 35, fill: "#182233", stroke: "#5c7ca8", strokeWidth: 2.4, name: "维尔福", nameSize: 12.5, nameColor: "#f7f0e2", sub: "27岁代理检察官", subSize: 9.5, subColor: "#9ebce6", subOffset: 12, states: [{ whenRel: "rel_fortune_scheme", stroke: "#ff5f67", sub: "借祸谋泼天富贵", subColor: "#ff9ea3" }, { whenRel: "rel_noirtier_bolt", stroke: "#e05a60", sub: "惊骇焚信灭口", subColor: "#f4a2a6" }, { whenRel: "rel_compassion", stroke: "#69b89c", sub: "动容一度欲放人", subColor: "#a8e0cc" }] },
      { id: "edmond", x: 220, y: 282, r: 32, fill: "#28191e", stroke: "#d95b5b", strokeWidth: 2.2, name: "爱德蒙", nameSize: 12, nameColor: "#f7f0e2", sub: "19岁候审大副", subSize: 9.5, subColor: "#f2a4a4", subOffset: 12, states: [{ whenRel: "rel_fortune_scheme", stroke: "#ff5f67", sub: "立誓封口入死局", subColor: "#ff9ea3" }, { whenRel: "rel_noirtier_bolt", stroke: "#e6b85c", sub: "错把毒蛇当恩人", subColor: "#f5d790" }, { whenRel: "rel_compassion", stroke: "#69b89c", sub: "三句真言动法官", subColor: "#a8e0cc" }] },
      { id: "morrel", x: 90, y: 82, r: 31, fill: "#261f12", stroke: "#d9a452", strokeWidth: 2, name: "莫雷尔", nameSize: 11.5, nameColor: "#f7f0e2", sub: "法老号船东", subSize: 9.5, subColor: "#f0cb8b", subOffset: 12, states: [{ whenRel: "rel_morrel_suspect", stroke: "#d48a42", sub: "街角求情反惹疑" }] },
      { id: "commissary", x: 350, y: 82, r: 31, fill: "#1a202c", stroke: "#7e8ea8", strokeWidth: 2, name: "警务专员", nameSize: 11, nameColor: "#f7f0e2", sub: "火漆封存书信", subSize: 9.5, subColor: "#b8c4d9", subOffset: 12 },
      { id: "renee", x: 350, y: 256, r: 30, fill: "#281922", stroke: "#d69eb8", strokeWidth: 1.9, name: "勒内", nameSize: 11.5, nameColor: "#f7f0e2", sub: "五万埃居嫁妆", subSize: 9.5, subColor: "#f0c4d9", subOffset: 12, states: [{ whenRel: "rel_compassion", sub: "曾求订婚日施恩" }] },
      { id: "noirtier", x: 90, y: 256, r: 32, fill: "#1e1a18", stroke: "#7d7268", strokeWidth: 1.8, dash: "4 3", name: "讳莫家世", nameSize: 11.5, nameColor: "#f4ecdc", sub: "唯恐累及仕途", subSize: 9.5, subColor: "#b8aea4", subOffset: 12, states: [{ whenRel: "rel_noirtier_bolt", name: "诺瓦蒂埃", stroke: "#ff5f67", dash: "", sub: "雄鸡街13号收信人", subColor: "#ff9ea3" }] }
    ],
    edges: [
      {
        from: "villefort", to: "edmond", stroke: "#5c7ca8", strokeWidth: 2.2, dash: "4 3",
        pill: { x: 164, y: 214, w: 112, fill: "#151d2b", stroke: "#5c7ca8", strokeOpacity: 0.75, textColor: "#9ebce6", fontSize: 10, label: "书房闭门初审" },
        states: [
          { whenRel: "rel_fortune_scheme", stroke: "#ff5f67", strokeWidth: 2.8, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "焚信封口·密令押离" } },
          { whenRel: "rel_noirtier_bolt", stroke: "#e6b85c", strokeWidth: 2.4, dash: "5 3", pill: { stroke: "#e6b85c", textColor: "#f5d790", label: "假意救人·真毁物证" } },
          { whenRel: "rel_compassion", stroke: "#69b89c", strokeWidth: 2.2, dash: "", pill: { stroke: "#69b89c", textColor: "#a8e0cc", label: "赤诚动容·萌生放意" } }
        ]
      },
      {
        from: "villefort", to: "morrel", stroke: "#d9a452", strokeWidth: 1.9, dash: "4 3",
        pill: { x: 96, y: 118, w: 106, fill: "#211b10", stroke: "#d9a452", strokeOpacity: 0.7, textColor: "#f0cb8b", fontSize: 10, label: "议政街角拦截" },
        states: [
          { whenRel: "rel_morrel_suspect", stroke: "#d48a42", strokeWidth: 2.2, pill: { stroke: "#d48a42", textColor: "#f2ba7e", label: "“给我们”疑烧炭党" } }
        ]
      },
      {
        from: "villefort", to: "commissary", stroke: "#7e8ea8", strokeWidth: 1.8, dash: "",
        pill: { x: 244, y: 118, w: 106, fill: "#161c26", stroke: "#7e8ea8", strokeOpacity: 0.7, textColor: "#b8c4d9", fontSize: 10, label: "移交火漆书信包" }
      },
      {
        from: "villefort", to: "renee", stroke: "#d69eb8", strokeWidth: 1.8, dash: "4 3",
        pill: { x: 248, y: 204, w: 104, fill: "#21151c", stroke: "#d69eb8", strokeOpacity: 0.7, textColor: "#f0c4d9", fontSize: 10, label: "豪门联姻筹码" },
        states: [
          { whenRel: "rel_fortune_scheme", stroke: "#d69eb8", strokeWidth: 2.2, dash: "", pill: { label: "焚信后急奔其府" } }
        ]
      },
      {
        from: "villefort", to: "noirtier", stroke: "#6e655c", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 46, y: 204, w: 108, fill: "#1b1815", stroke: "#7d7268", strokeOpacity: 0.65, textColor: "#b8aea4", fontSize: 10, label: "唯恐累及之父姓" },
        states: [
          { whenRel: "rel_noirtier_bolt", stroke: "#ff5f67", strokeWidth: 2.6, dash: "", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "晴天霹雳·密信死穴" } }
        ]
      }
    ]
  }
});
