/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第三章：加泰罗尼亚人
   Compiled losslessly from 1846 public-domain English translation (PG #1184)
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch03",
  number: 3,
  shortLabel: "第三章",
  title: "加泰罗尼亚人",
  fullTitle: "第一卷 第三章：加泰罗尼亚人",
  cover: "./assets/ch03/bg_catalan_cottage.webp",
  sizeLabel: "467KB",
  summary: "半摩尔半西班牙的百年加泰罗尼亚孤村、枯叶色小屋中梅塞苔丝与费尔南的十年苦恋对峙、烈日重逢与阴影按刀、花棚下的毒酒碎杯，以及爱德蒙一句“要去巴黎”瞬间点亮的致命杀机。",
  castPreview: [
    { name: "梅塞苔丝", meta: "17岁未婚妻", src: "./assets/ch03/mercedes_neutral.webp", border: "#3ba89c" },
    { name: "费尔南", meta: "21岁渔夫", src: "./assets/ch03/fernand_neutral.webp", border: "#a8425c" },
    { name: "爱德蒙", meta: "19岁大副", src: "./assets/ch01/edmond_neutral.webp", border: "#d95b5b" },
    { name: "唐格拉尔", meta: "随船会计", src: "./assets/ch01/danglars_neutral.webp", border: "#6b9e8d" },
    { name: "卡德鲁斯", meta: "裁缝邻居", src: "./assets/ch02/caderousse_neutral.webp", border: "#d48a42" }
  ],
  nextChapterId: "ch04",
  nextChapterPreview: "第四章：阴谋（唐格拉尔左手拟就匿名诬告信，杀局正式发动）",
  endingTitle: "加泰罗尼亚人 · 毒计成形",
  endingQuote: "“幸福比骄傲更令人目盲。去巴黎送大元帅那封信——绝妙的主意，唐泰斯，你还没稳稳写进花名册第一号呢！”",
  deduceSummary: "锁定致命导火索：幸福失言暴露巴黎送密信之行",
  endingPlate: "cg_sunlit_reunion",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第三章全部 20 处原著关键情节：从百年孤悬的加泰罗尼亚村落、枯叶色小屋中梅塞苔丝对表哥费尔南的坦诚拒绝与莫尔日翁角跳崖铁誓，到拉雷泽尔沃花棚下费尔南怒碎酒杯、唐格拉尔如斗牛士般冷静挑拨，直至爱德蒙幸福失言说出“替勒克莱尔船长去巴黎”，让唐格拉尔脑中电光石火般拼齐了毁灭他的毒计。",
  endingHighlights: [
    { label: "已收录关键线索", value: "莫尔日翁角铁誓 · 碎杯嫉妒 · 巴黎密信泄密" },
    { label: "剧场声画演出", value: "5 位角色同台飙戏 · 暗流浮出水面" }
  ],
  defaultUnlockedChars: ["mercedes", "fernand"],
  defaultUnlockedNotes: ["note_catalans"],
  defaultUnlockedRels: ["rel_fernand_love"],
  characterOrder: ["mercedes", "fernand", "edmond", "danglars", "caderousse", "leclere"],
  emotionSets: {
    mercedes:   [["neutral","沉静"],["tender","含泪"],["firm","威严"],["joy","欢欣"]],
    fernand:    [["neutral","阴郁"],["pleading","哀求"],["jealous","暴怒"],["dark","惨白"]],
    edmond:     [["neutral","朝气"],["grief","痛悼"],["serious","肃穆"],["tears","热泪"]],
    danglars:   [["neutral","冷眼"],["fawn","谄媚"],["venom","阴鸷"],["blush","脸红"]],
    caderousse: [["neutral","豪爽"],["greedy","贪婪"],["sneer","酸讽"],["angry","怨毒"]]
  },

  ASSETS: {
    bg_catalan_cottage:  "./assets/ch03/bg_catalan_cottage.webp",
    cg_sunlit_reunion:   "./assets/ch03/cg_sunlit_reunion.webp",
    bg_arbor_conspiracy: "./assets/ch03/bg_arbor_conspiracy.webp",
    mercedes_neutral:    "./assets/ch03/mercedes_neutral.webp",
    mercedes_tender:     "./assets/ch03/mercedes_tender.webp",
    mercedes_firm:       "./assets/ch03/mercedes_firm.webp",
    mercedes_joy:        "./assets/ch03/mercedes_joy.webp",
    fernand_neutral:     "./assets/ch03/fernand_neutral.webp",
    fernand_pleading:    "./assets/ch03/fernand_pleading.webp",
    fernand_jealous:     "./assets/ch03/fernand_jealous.webp",
    fernand_dark:        "./assets/ch03/fernand_dark.webp",
    edmond_neutral:      "./assets/ch01/edmond_neutral.webp",
    edmond_grief:        "./assets/ch01/edmond_grief.webp",
    edmond_serious:      "./assets/ch01/edmond_serious.webp",
    edmond_tears:        "./assets/ch01/edmond_tears.webp",
    danglars_neutral:    "./assets/ch01/danglars_neutral.webp",
    danglars_fawn:       "./assets/ch01/danglars_fawn.webp",
    danglars_venom:      "./assets/ch01/danglars_venom.webp",
    danglars_blush:      "./assets/ch01/danglars_blush.webp",
    caderousse_neutral:  "./assets/ch02/caderousse_neutral.webp",
    caderousse_greedy:   "./assets/ch02/caderousse_greedy.webp",
    caderousse_sneer:    "./assets/ch02/caderousse_sneer.webp",
    caderousse_angry:    "./assets/ch02/caderousse_angry.webp"
  },

  FACT_MANIFEST: [
    { id: "F03_01", act: 1, mode: "主线+热点", label: "百年孤岛：加泰罗尼亚村起源", detail: "距拉雷泽尔沃仅百步、越过烈日与密史脱拉风侵蚀的荒丘，便是加泰罗尼亚村：三四百年前一支西班牙神秘移民乘12至15艘船登陆，向马赛市政获准这片荒瘠海角，三个月建起半摩尔半西班牙式村落，世代族内通婚、固守母语与服饰，从不与马赛人混居。" },
    { id: "F03_02", act: 1, mode: "主线+热点", label: "枯叶色小屋与梅塞苔丝初登场", detail: "在村中唯一街道一间外墙呈枯叶色、内壁刷西班牙客栈式白灰的小屋里，梅塞苔丝靠墙而立：漆黑长发、羚羊般丝绒黑眸，古雕般修长手指烦躁地撕碎一枝欧石楠；晒成古铜色如阿尔勒维纳斯的双臂裸至肘部，跺着穿灰蓝花纹红棉袜的弓形足。" },
    { id: "F03_03", act: 1, mode: "主线+热点", label: "费尔南十年苦恋与复活节催婚", detail: "三步外，二十至二十二岁的高大青年费尔南坐在摇晃木椅上、手肘支着虫蛀旧柜，在焦虑与怨怼间逼问：“复活节就要到了，正是办喜事的时候！”哀诉自己苦恋十年且曾获她亡母首肯，却被拒绝百次。" },
    { id: "F03_04", act: 1, mode: "主线", label: "坦诚拒爱与“习惯非法律”", detail: "梅塞苔丝直言从未对他卖弄半分风情，向来只许以兄妹之谊、芳心另属他人；费尔南搬出“加泰罗尼亚人族内通婚的神圣法律”，她犀利点破那不过是习惯而非法律。" },
    { id: "F03_05", act: 1, mode: "主线+热点", label: "征兵中签与孤女的贫寒体面", detail: "梅塞苔丝点出费尔南征兵抽签已中签、随时可能应召入伍；而自己母亲去世刚满一年，孤苦无依仅剩一间破屋与几张旧渔网，连卖他佯装“互助”分来的鱼换钱买麻线纺纱，心里都明白那是表哥顾全她颜面的变相接济。" },
    { id: "F03_06", act: 1, mode: "主线", label: "发誓致富与水手制服讥讽", detail: "费尔南愿为她扩大捕鱼、入商行当伙计甚至从商致富；被劝莫做空梦后，他尖酸讽刺要去当水手，换上“漆皮帽、条纹衫、带锚扣的蓝夹克”，更恶毒诅咒“就算他不变心，大海也会替他无常”。" },
    { id: "F03_07", act: 1, mode: "主线", label: "怒斥恶毒诅咒与短刀警告", detail: "梅塞苔丝怒斥他心术不正、借天灾成全嫉妒，坦然宣告“若他不归，我也只信他死时仍爱我”；看出他想拔加泰罗尼亚短刀找情敌决斗，她冷告“败则失友、胜则成仇”，旋即落泪忧叹爱德蒙已离家四个月、海上风暴频仍。" },
    { id: "F03_08", act: 1, mode: "主线", label: "不为情敌擦泪与生死铁誓", detail: "费尔南愿为她每滴泪献出一杯血，却因泪为他人而流竟冷立不动；他握拳逼问最后决断，梅塞苔丝冷然立誓：“我爱爱德蒙·唐泰斯，此生非他不嫁；他若死了，我便随他死！”话音未落门外忽响起爱德蒙的欢呼。" },
    { id: "F03_09", act: 2, mode: "主线", label: "马赛烈日重逢与阴影按刀", detail: "梅塞苔丝欣喜若狂迎向门外，马赛炙烈阳光倾泻而入将相拥的恋人笼罩在光瀑之中；骤然间，爱德蒙瞥见阴影里惨白如遇毒蛇般退坐椅上的费尔南——右手正下意识死死按在腰间短刀刀柄上。" },
    { id: "F03_10", act: 2, mode: "选择+主线", label: "拒握之手与莫尔日翁角跳崖誓", detail: "梅塞苔丝极力打圆场，爱德蒙左手牵着她、右手友善伸向费尔南，费尔南却如石像般拒绝；爱德蒙一眼看穿敌意，梅塞苔丝震怒立下冷酷毒誓：“爱德蒙若遭不测，我必登上莫尔日翁角一头撞死在礁石上！”" },
    { id: "F03_11", act: 2, mode: "主线", label: "被目光镇服的假握手与狂奔失控", detail: "费尔南骇然惨白，在梅塞苔丝威严目光的压迫下恨意如浪碎裂，只得缓步勉强一触爱德蒙之手，随即夺门发狂奔出，双手狠插乱发哀嚎：“谁来帮我除掉这个男人！我真命苦！”" },
    { id: "F03_12", act: 3, mode: "主线", label: "拉雷泽尔沃花棚拦截与曝光情伤", detail: "在拉雷泽尔沃花棚下守候的卡德鲁斯与唐格拉尔喊住狂奔的费尔南；卡德鲁斯大笑打趣怕他投海喝几品脱海水、直言他活像失恋情郎，更毫无顾忌地把梅塞苔丝爱上法老号大副的内情抖给唐格拉尔。" },
    { id: "F03_13", act: 3, mode: "主线", label: "连灌十杯激将与滴酒未沾的毒眼", detail: "卡德鲁斯边喝边拿“加泰罗尼亚人复仇最狠”激将费尔南，连灌八至十杯烈酒而唐格拉尔几乎滴酒未沾；唐格拉尔假意同情却被卡德鲁斯一句“像爱德蒙当船长一样铁定成婚”意外刺得浑身一震。" },
    { id: "F03_14", act: 3, mode: "主线", label: "碎杯明恨与山丘拥吻刺眼", detail: "唐格拉尔举杯敬“法老号船长爱德蒙及美丽加泰罗尼亚女郎”，卡德鲁斯一饮而尽，费尔南却狠狠把酒杯摔碎在地；恰此时卡德鲁斯远远看见土丘高处爱德蒙与梅塞苔丝并肩牵手、甚至忘情一吻。" },
    { id: "F03_15", act: 4, mode: "选择+主线", label: "斗牛投镖手与誓言拴住的猛兽", detail: "唐格拉尔像斗牛士投镖手般反话刺激费尔南；费尔南已起身蓄势欲扑杀情敌，却见梅塞苔丝笑靥如花、抬首投来清亮目光，猛然记起她跳崖殉情之誓，只得颓然跌回木椅。" },
    { id: "F03_16", act: 4, mode: "主线", label: "冷眼评估：“除非我亲自插手”", detail: "唐格拉尔鄙夷地审视“一个借酒浇愁的蠢嫉妒鬼、一个被情爱拴住的怯懦壮汉（虽长着西班牙复仇者的烈眼与能砸碎牛头的铁拳）”，嘴角泛起惨白冷笑：“看来爱德蒙命势占了上风……除非我亲自插手！”" },
    { id: "F03_17", act: 5, mode: "主线", label: "醉汉戏称与“未嫁不称夫姓”忌讳", detail: "醉醺醺的卡德鲁斯大喊爱德蒙并戏呼梅塞苔丝“唐泰斯夫人”，爱德蒙笑道“幸福比骄傲更令人目盲”；梅塞苔丝庄重行礼纠正：在故乡习俗中，婚前称夫姓会招来厄运，请仍唤她梅塞苔丝。" },
    { id: "F03_18", act: 5, mode: "主线", label: "今日订约、明后设宴与大度邀敌", detail: "爱德蒙宣布今日便在老唐泰斯家谈妥婚约，明后两日在拉雷泽尔沃设订婚宴，邀请唐格拉尔与卡德鲁斯，更诚恳宣告“妻之兄即我之兄”，邀请费尔南同赴喜宴；费尔南喉间窒塞，一字也吐不出。" },
    { id: "F03_19", act: 5, mode: "主线", label: "婉拒“船长”与巴黎密信泄密", detail: "唐格拉尔故意称他“船长”探问为何急着成婚（法老号三个月内不出海），爱德蒙同样婉拒提前称船长以免招厄运，随即脱口坦白自己平生头一回必须赶去巴黎，替亡故的勒克莱尔船长完成神圣遗命。" },
    { id: "F03_20", act: 5, mode: "主线+推理", label: "致命灵光与“登天选民”离去", detail: "唐格拉尔瞬间心头电闪：“去巴黎八成是送大元帅那封信！天哪，绝妙的主意！爱德蒙，你还没稳稳写进法老号花名册第一号呢！”随即高声假祝一路顺风，目送一对恋人如蒙恩升天般安详欢欣远去。" }
  ],

  ENTITIES: {
    mercedes: {
      kind: "char", name: "梅塞苔丝", en: "Mercédès",
      tier: "核心女主", meta: "女 · 17岁 · 加泰罗尼亚孤女",
      portrait: "mercedes_neutral", aliases: ["梅塞苔丝", "唐泰斯夫人", "加泰罗尼亚女郎"],
      bioByAct: [
        { minAct: 1, bio: "居住在马赛加泰罗尼亚村的十七岁绝色少女，漆黑长发插象牙发梳与红石竹、羚羊般丝绒黑眸。母亲去世刚满一年，赤贫却极具骄傲与坦诚，明确告知苦恋十年的表哥费尔南“此生非爱德蒙不嫁”。", rel: "爱德蒙挚爱的未婚妻，视费尔南为兄长" },
        { minAct: 2, bio: "面对费尔南按刀相向的森然杀机，她展现惊人的威严与决绝：当场立誓若爱德蒙遭不测，她必登上莫尔日翁角一头撞死在礁石上——仅凭一道目光便彻底镇服了暴怒的表哥。", rel: "用生命与尊严守护爱德蒙的烈性佳人" },
        { minAct: 5, bio: "途经拉雷泽尔沃酒馆时庄重提醒卡德鲁斯“未正式成婚前不可称夫姓，否则招致厄运”，浑然不知自己最怕的厄运已在花棚暗处成形。", rel: "即将与爱德蒙订婚的准新娘" }
      ]
    },
    fernand: {
      kind: "char", name: "费尔南·蒙代戈", en: "Fernand Mondego",
      tier: "核心反派", meta: "男 · 21岁 · 加泰罗尼亚渔夫",
      portrait: "fernand_neutral", aliases: ["费尔南·蒙代戈", "费尔南", "加泰罗尼亚人", "表哥"],
      bioByAct: [
        { minAct: 1, bio: "高大精悍的二十一岁加泰罗尼亚渔夫，古铜肤色、无须利落颌线、头戴紫红加泰罗尼亚渔夫软帽。已抽中兵役签暂缓入伍，苦恋堂妹梅塞苔丝整整十年，被拒绝百次仍痴狂不放手。", rel: "梅塞苔丝的堂兄，深陷痴恋与嫉妒" },
        { minAct: 2, bio: "见爱德蒙踏着烈日冲入小屋拥抱梅塞苔丝，他惨白退坐椅上、右手下意识按住腰间短刀；却被梅塞苔丝“爱德蒙死我亦跳崖”的毒誓死死镇住，狂奔夺门而出哀嚎“谁来帮我除掉这个男人”。", rel: "视爱德蒙为不共戴天情敌，却不敢亲自动刀" },
        { minAct: 3, bio: "被卡德鲁斯与唐格拉尔拦进拉雷泽尔沃花棚后，亲眼目睹山丘上恋人拥吻并怒碎酒杯；满怀复仇烈火却被誓言缚住手脚，彻底成了唐格拉尔眼中待利用的利刃。", rel: "极度痛苦的失恋者，正坠入唐格拉尔的罗网" }
      ]
    },
    edmond: {
      kind: "char", name: "爱德蒙·唐泰斯", en: "Edmond Dantès",
      tier: "核心主角", meta: "男 · 19岁 · 法老号大副",
      portrait: "edmond_neutral", aliases: ["爱德蒙·唐泰斯", "爱德蒙", "唐泰斯"],
      bioByAct: [
        { minAct: 1, bio: "刚安顿好老父亲便马不停蹄奔向加泰罗尼亚村探望未婚妻梅塞苔丝，离家四个月归来满心欢喜。", rel: "梅塞苔丝深爱并苦等四个月的未婚夫" },
        { minAct: 2, bio: "在小屋中一眼看穿费尔南按刀拒握的敌意，却因深爱梅塞苔丝而坦荡大度；随后敲定今日订约、明后两日在拉雷泽尔沃设订婚宴，甚至真心邀请费尔南同赴喜宴。", rel: "幸福得毫无防备的年轻大副" },
        { minAct: 5, bio: "面对唐格拉尔试探，他虽婉拒提前称“船长”以免招厄运，却毫无戒心地脱口说出自己必须生平头一回赶赴巴黎、完成勒克莱尔船长神圣遗命——亲手递出了致命把柄。", rel: "正与梅塞苔丝如登天选民般欢欣离去" }
      ]
    },
    danglars: {
      kind: "char", name: "唐格拉尔", en: "Danglars",
      tier: "核心反派", meta: "男 · 26岁 · 法老号随船会计",
      portrait: "danglars_neutral", aliases: ["唐格拉尔"],
      bioByAct: [
        { minAct: 3, bio: "坐在拉雷泽尔沃花棚下几乎滴酒未沾，冷眼观察卡德鲁斯醉酒激将与费尔南痛苦碎杯，如斗牛投镖手般精准戳刺费尔南痛处。", rel: "全程冷静控场的幕后毒蛇" },
        { minAct: 4, bio: "见费尔南被誓言压住不敢拔刀，鄙夷地低语“看来除非我亲自插手”；紧接着从爱德蒙口中套出“去巴黎完成船长遗命”的关键拼图，瞬间电光石火想出借厄尔巴岛密信毁掉爱德蒙的绝妙毒计！", rel: "真正的阴谋总设计师，杀局已然成形" }
      ]
    },
    caderousse: {
      kind: "char", name: "加斯帕尔·卡德鲁斯", en: "Gaspard Caderousse",
      tier: "活跃人物", meta: "男 · 26岁 · 马赛裁缝邻居",
      portrait: "caderousse_neutral", aliases: ["加斯帕尔·卡德鲁斯", "卡德鲁斯"],
      bioByAct: [
        { minAct: 3, bio: "在拉雷泽尔沃花棚下连灌八至十杯拉马尔格烈酒，借着酒劲粗鄙大笑打趣失恋的费尔南、拿加泰罗尼亚复仇传说火上浇油，甚至大喊山丘上的恋人过来喝酒。", rel: "耳软嘴碎、无意中推波助澜的醉汉邻居" }
      ]
    },
    leclere: {
      kind: "char", name: "勒克莱尔船长", en: "Captain Leclère",
      tier: "关键已故人物（第一章伏笔）", meta: "法老号前船长 · 航程中病逝",
      badge: "⚓", aliases: ["勒克莱尔船长", "勒克莱尔"],
      bioByAct: [
        { minAct: 1, bio: "法老号已故老船长，临终前托付爱德蒙绕道厄尔巴岛将一包遗物交给贝特朗大元帅，并带回一封送往巴黎的密信。", rel: "爱德蒙口中“必须赴巴黎完成的神圣遗命”源头" }
      ]
    },
    father: {
      kind: "char", name: "路易·唐泰斯", en: "Louis Dantès",
      tier: "重要配角（第二章登场）", meta: "男 · 64岁 · 爱德蒙之父",
      badge: "🌿", aliases: ["老唐泰斯", "唐泰斯老爹"],
      bioByAct: [
        { minAct: 1, bio: "独居在梅扬林荫道四楼的爱德蒙老父。爱德蒙计划今日便带梅塞苔丝回老父家正式敲定婚约。", rel: "翘首盼望儿媳过门的慈爱老人" }
      ]
    },
    catalans: {
      kind: "lore", name: "加泰罗尼亚村", en: "Village of the Catalans",
      tier: "核心地标 · 百年文化孤岛", meta: "距拉雷泽尔沃百步外的海角渔村",
      badge: "🏘", aliases: ["加泰罗尼亚村", "加泰罗尼亚"],
      bioByAct: [
        { minAct: 1, bio: "三四百年前由十二至十五艘西班牙神秘船只的移民建立，经马赛市政允准落脚于荒瘠海角。建筑半摩尔、半西班牙，外墙经烈日晒成枯叶色，村民世代族内通婚，完整保留故国语言与习俗。", rel: "梅塞苔丝与费尔南土生土长的故乡" }
      ]
    },
    morgion: {
      kind: "lore", name: "莫尔日翁角", en: "Cape Morgion",
      tier: "关键地标 · 殉情铁誓", meta: "马赛近郊险峻临海悬崖海角",
      badge: "⛰", aliases: ["莫尔日翁角"],
      bioByAct: [
        { minAct: 2, bio: "马赛东南方险峻陡峭的石灰岩海角悬崖，下临怒涛乱石。梅塞苔丝当面立誓：若爱德蒙惨遭不测，她便登上莫尔日翁角一头撞死在礁石上——这句话瞬间击碎了费尔南拔刀行凶的念头。", rel: "彻底缚住费尔南短刀的生死威慑" }
      ]
    },
    reserve: {
      kind: "lore", name: "拉雷泽尔沃酒馆", en: "La Réserve",
      tier: "关键地标 · 阴谋与订婚宴现场", meta: "加泰罗尼亚村下百步的临海花园酒馆",
      badge: "🍷", aliases: ["拉雷泽尔沃酒馆", "拉雷泽尔沃"],
      bioByAct: [
        { minAct: 1, bio: "紧邻加泰罗尼亚村山脚的马赛著名海滨酒馆。唐格拉尔与卡德鲁斯正是在此棚下拦住费尔南，而爱德蒙也偏偏选定明后两日在此举办订婚喜宴！", rel: "第三章阴谋酝酿地，也是即将举行的订婚宴所在地" }
      ]
    },
    lamalgue: {
      kind: "lore", name: "拉马尔格葡萄酒", en: "La Malgue Wine",
      tier: "时代风物 · 普罗旺斯烈红酒", meta: "法国土伦一带产的浓烈起泡红酒",
      badge: "🍾", aliases: ["拉马尔格酒", "拉马尔格"],
      bioByAct: [
        { minAct: 3, bio: "法国南部普罗旺斯产的浓烈红酒，极易上头。卡德鲁斯连灌八至十杯醉话连篇，费尔南狠狠摔碎酒杯，唯有唐格拉尔滴酒未沾、头脑冰冷如蛇。", rel: "暴露三人性格天壤之别的一面镜子" }
      ]
    },
    pharaon: {
      kind: "lore", name: "法老号", en: "The Pharaon",
      tier: "核心线索 · 莫雷尔商船", meta: "三桅远洋商船 · 三个月内不出海",
      badge: "⛵", aliases: ["法老号"],
      bioByAct: [
        { minAct: 1, bio: "莫雷尔商行的主力远洋三桅船，今晨刚返抵马赛港，三个月内不会再次起航。爱德蒙即将出任它的新船长——而唐格拉尔冷笑：“你还没写进花名册第一号呢！”", rel: "唐格拉尔垂涎与嫉恨的根源" }
      ]
    },
    paris: {
      kind: "lore", name: "巴黎之行（大元帅密信）", en: "Journey to Paris",
      tier: "致命伏笔 · 政治陷阱", meta: "1815年波旁复辟首都 · 拿破仑旧部密信",
      badge: "✉", aliases: ["巴黎", "大元帅"],
      bioByAct: [
        { minAct: 5, bio: "1815年2月波旁王朝正神经紧绷严防厄尔巴岛拿破仑势力复辟。爱德蒙毫无心机地道出“替勒克莱尔船长头一回赶赴巴黎完成神圣遗命”，让目睹过贝特朗大元帅递信的唐格拉尔瞬间找到借刀杀人的绝佳政治武器！", rel: "串联第一章厄尔巴岛密信与第四章诬告阴谋的致命枢纽" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral:  "平静",
    tender:   "含泪柔情",
    firm:     "威严决绝",
    joy:      "喜极生辉",
    pleading: "痴绝哀求",
    jealous:  "妒火暴怒",
    dark:     "惨白怨毒",
    grief:    "沉痛哀悼",
    serious:  "赤诚肃穆",
    tears:    "含泪动容",
    greedy:   "眼露贪婪",
    sneer:    "酸讽戏谑",
    angry:    "醉意激昂",
    fawn:     "假意宽慰",
    venom:    "阴鸷杀意",
    blush:    "心虚微震"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "全书旁白 · 1815年马赛",
      tier: "专属旁白", gender: "male", age: "沉稳中低音",
      ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，描绘加泰罗尼亚异域风情与剑拔弩张的静默暗流"
    },
    mercedes: {
      name: "梅塞苔丝", role: "17岁 · 加泰罗尼亚少女",
      tier: "主角专属声线", gender: "female", age: "清亮坚毅少女女声",
      ring: "ring-mercedes", entityId: "mercedes",
      defaultPitch: 1.14, defaultRate: 0.98,
      voiceNote: "全书首位固定女性专属声优，柔情时清澈动人，立誓斥责时铿锵凛然"
    },
    fernand: {
      name: "费尔南·蒙代戈", role: "21岁 · 加泰罗尼亚渔夫",
      tier: "主角专属声线", gender: "male", age: "炽烈低哑青年男声",
      ring: "ring-fernand", entityId: "fernand",
      defaultPitch: 0.90, defaultRate: 1.02,
      voiceNote: "压抑中藏着地中海火山般的偏执与窒息感，哀求与暴怒反差极强"
    },
    edmond: {
      name: "爱德蒙·唐泰斯", role: "19岁 · 法老号大副",
      tier: "主角专属声线", gender: "male", age: "清朗青年男声",
      ring: "ring-edmond", entityId: "edmond",
      defaultPitch: 1.12, defaultRate: 1.06,
      voiceNote: "沿用前两章专属声线，重逢时明朗欢欣、毫不知身旁暗流"
    },
    caderousse: {
      name: "加斯帕尔·卡德鲁斯", role: "26岁 · 马赛裁缝邻居",
      tier: "主角专属声线", gender: "male", age: "粗犷圆滑醉意男声",
      ring: "ring-danglars", entityId: "caderousse",
      defaultPitch: 1.00, defaultRate: 1.08,
      voiceNote: "沿用第二章专属声线，拉马尔格烈酒下肚后愈发大嗓门、口无遮拦"
    },
    danglars: {
      name: "唐格拉尔", role: "26岁 · 法老号随船会计",
      tier: "主角专属声线", gender: "male", age: "冷涩阴滑青年男声",
      ring: "ring-danglars", entityId: "danglars",
      defaultPitch: 0.96, defaultRate: 0.90,
      voiceNote: "沿用前两章专属声线，滴酒未沾、语速慢而淬毒"
    }
  },

  STAGE_ANCHORS: {
    bg_catalan_cottage: {
      chars: {
        mercedes: { x: 26, y: 60, w: 30, h: 64, label: "梅塞苔丝", aliases: ["梅塞苔丝"] },
        fernand:  { x: 60, y: 68, w: 38, h: 52, label: "费尔南", aliases: ["费尔南"] }
      },
      props: [
        { id: "dagger",   x: 69, y: 69, w: 22, h: 14, label: "腰间短刀", keywords: ["短刀", "拼命"] },
        { id: "nets",     x: 93, y: 48, w: 14, h: 42, label: "旧渔网与绳索", keywords: ["旧网", "破屋", "分来的鱼", "小屋"] },
        { id: "door_sea", x: 72, y: 44, w: 24, h: 32, label: "加泰罗尼亚海角", keywords: ["海角", "小村", "大海", "出海", "西班牙", "荒丘", "拉雷泽尔沃"] }
      ]
    },
    cg_sunlit_reunion: {
      chars: {
        edmond:   { x: 31, y: 52, w: 22, h: 52, label: "爱德蒙", aliases: ["爱德蒙", "唐泰斯"] },
        mercedes: { x: 43, y: 54, w: 22, h: 50, label: "梅塞苔丝", aliases: ["梅塞苔丝"] },
        fernand:  { x: 75, y: 67, w: 40, h: 52, label: "费尔南", aliases: ["费尔南"] }
      },
      props: [
        { id: "fernand_dagger", x: 83, y: 69, w: 20, h: 16, label: "紧按短刀刀柄", keywords: ["短刀", "刀柄", "毒蛇"] },
        { id: "sunlight",       x: 37, y: 52, w: 36, h: 56, label: "烈日光海重逢", keywords: ["炙烈阳光", "光海", "紧紧相拥"] }
      ]
    },
    bg_arbor_conspiracy: {
      chars: {
        fernand:    { x: 26, y: 63, w: 34, h: 46, label: "费尔南", aliases: ["费尔南"] },
        caderousse: { x: 58, y: 54, w: 34, h: 32, label: "卡德鲁斯", aliases: ["卡德鲁斯"] },
        danglars:   { x: 78, y: 64, w: 34, h: 52, label: "唐格拉尔", aliases: ["唐格拉尔"] },
        edmond:     { x: 32, y: 33, w: 15, h: 14, label: "山道上的爱德蒙", aliases: ["爱德蒙", "唐泰斯"] },
        mercedes:   { x: 35, y: 33, w: 15, h: 14, label: "山道上的梅塞苔丝", aliases: ["梅塞苔丝"] }
      },
      props: [
        { id: "hill_lovers",     x: 33, y: 33, w: 18, h: 15, label: "山丘上的恋人", keywords: ["山丘上", "一对恋人", "手拉手", "山坡上", "阳光海", "走远"] },
        { id: "shattered_glass", x: 21, y: 92, w: 24, h: 12, label: "摔碎的红酒杯", keywords: ["摔碎", "红酒如血", "碎玻璃"] },
        { id: "village_hill",    x: 50, y: 27, w: 28, h: 14, label: "远方加泰罗尼亚村", keywords: ["加泰罗尼亚故乡", "加泰罗尼亚人"] },
        { id: "table_wine",      x: 52, y: 60, w: 28, h: 18, label: "拉马尔格红酒", keywords: ["满满一瓶", "斟满酒", "拉马尔格酒"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "枯叶色小屋" },
    { id: 2, label: "第二幕", title: "烈日与按刀" },
    { id: 3, label: "第三幕", title: "花棚碎杯" },
    { id: 4, label: "第四幕", title: "斗牛投镖手" },
    { id: 5, label: "第五幕", title: "巴黎的杀机" }
  ],

  SCRIPT: [
    /* ---------- ACT 1: THE CATALAN VILLAGE & COTTAGE STANDOFF ---------- */
    {
      id: "c3_01", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-wide",
      location: "1815.2.24 · 加泰罗尼亚村", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "异域渔村开幕",
      text: "距拉雷泽尔沃仅百步，越过被烈日与密史脱拉风啃噬的荒丘——",
      covers: ["F03_01"], sourceIdx: 0, unlockNote: "note_catalans"
    },
    {
      id: "c3_01b", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-wide",
      location: "1815.2.24 · 加泰罗尼亚村", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "异域渔村开幕",
      text: "便是三四百年前西班牙移民乘十二至十五艘船建起的加泰罗尼亚村。",
      covers: ["F03_01"], sourceIdx: 0
    },
    {
      id: "c3_02", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-wide",
      location: "1815.2.24 · 加泰罗尼亚村", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "半摩尔半西班牙孤岛",
      text: "马赛市政当年将这片光秃海角划给这些“海上吉普赛人”，三个月建成。",
      covers: ["F03_01"], sourceIdx: 0
    },
    {
      id: "c3_02b", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-wide",
      location: "1815.2.24 · 加泰罗尼亚村", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "半摩尔半西班牙孤岛",
      text: "这座半摩尔半西班牙小村世代族内通婚，至今保留着故国语言、习俗与服饰。",
      covers: ["F03_01"], sourceIdx: 0
    },
    {
      id: "c3_03", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-if",
      location: "1815.2.24 · 梅塞苔丝的枯叶色小屋", pov: "视角：梅塞苔丝",
      speaker: "narrator", emotion: "neutral", tone: "主角定格特写",
      text: "村中唯一街道上，一间外墙晒成枯叶色、内壁刷着西班牙客栈式白灰的小屋里——",
      covers: ["F03_02"], sourceIdx: 0
    },
    {
      id: "c3_03b", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-if",
      location: "1815.2.24 · 梅塞苔丝的枯叶色小屋", pov: "视角：梅塞苔丝",
      speaker: "narrator", emotion: "neutral", tone: "主角定格特写",
      text: "漆黑长发、羚羊般丝绒黑眸的梅塞苔丝靠墙而立，烦躁地撕碎手里一枝欧石楠。",
      covers: ["F03_02"], sourceIdx: 0
    },
    {
      id: "c3_04", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-fort",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "fernand", emotion: "pleading", tone: "焦躁地摇晃木椅，手肘支在虫蛀旧柜上",
      text: "梅塞苔丝，复活节就要到了，正是办喜事的时候！",
      covers: ["F03_03"], sourceIdx: 0
    },
    {
      id: "c3_04b", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-fort",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "fernand", emotion: "pleading", tone: "焦躁地摇晃木椅，手肘支在虫蛀旧柜上",
      text: "我苦恋整整十年、你亡母也首肯的爱，你就真要再拒绝我第一百次吗？",
      covers: ["F03_03"], sourceIdx: 0
    },
    {
      id: "c3_05", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-if",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "neutral", tone: "目光沉静而坚定，直视表哥",
      text: "费尔南，我从未对你卖弄过半分风情。我一向把你当亲哥哥，可我的心早属于别人。",
      covers: ["F03_04"], sourceIdx: 0
    },
    {
      id: "c3_05b", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-if",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "neutral", tone: "目光沉静而坚定，直视表哥",
      text: "至于加泰罗尼亚人族内通婚，那是习惯，不是法律。",
      covers: ["F03_04"], sourceIdx: 0
    },
    {
      id: "c3_06", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-if",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "tender", tone: "语重心长，戳破残酷现实",
      text: "况且你征兵抽签已中签，随时可能入伍；我母亲去世一年，孤女一枚仅剩破屋旧网。",
      covers: ["F03_05"], sourceIdx: 0, unlockNote: "note_conscription"
    },
    {
      id: "c3_06b", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-if",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "tender", tone: "语重心长，戳破残酷现实",
      text: "连我卖掉你分来的鱼去买麻纺纱，我也知道那是你顾全我体面的接济。",
      covers: ["F03_05"], sourceIdx: 0
    },
    {
      id: "c3_07", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-fort",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "fernand", emotion: "jealous", tone: "发誓扩大捕鱼经商遭劝后，骤然冷笑讥讽",
      text: "好啊，你嫌我没前程——那我也去当水手！换下祖辈衣服，戴漆皮帽、穿条纹衫和带锚扣的蓝夹克！",
      covers: ["F03_06"], sourceIdx: 1
    },
    {
      id: "c3_07b", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-fort",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "fernand", emotion: "jealous", tone: "发誓扩大捕鱼经商遭劝后，骤然冷笑讥讽",
      text: "可你苦等的那人或许早就变心；就算他不变，大海也无常！",
      covers: ["F03_06"], sourceIdx: 1
    },
    {
      id: "c3_08", act: 1, type: "INSPECT", stage: "bg_catalan_cottage", cam: "cam-wide",
      location: "1815.2.24 · 枯叶色小屋勘查", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "探索",
      text: "屋内火药味骤起。趁气氛凝滞的刹那，点击小屋内三处原著细节，细察这对表兄妹截然不同的处境与心火。",
      sourceIdx: 0,
      hotspots: [
        {
          id: "hs_c3_heather", x: 28, y: 54,
          tag: "原著风华特写", title: "撕碎的欧石楠与红棉袜",
          body: "梅塞苔丝晒成古铜色、如“阿尔勒维纳斯”般的双臂裸至肘部，古雕般修长手指把无辜的欧石楠扯得花瓣满地，穿灰蓝花纹红棉袜的弓形足焦躁轻跺地面——既流露等待爱人的心焦，也透出面对纠缠的不耐。",
          quote: "“她修长如古雕的手指正烦躁地撕扯着一枝欧石楠，残瓣已散满一地。”",
          covers: ["F03_02"]
        },
        {
          id: "hs_c3_knife", x: 66, y: 69,
          tag: "危险伏笔", title: "虫蛀旧柜与腰间加泰罗尼亚短刀",
          body: "二十一岁的费尔南已抽中拿破仑帝国末期延续的征兵签，全靠暂时休战才留在村里捕鱼。他焦躁摇晃木椅、手肘支在虫蛀旧家具上，腰间束带里那柄加泰罗尼亚短刀，正是梅塞苔丝最担心的凶兆。",
          quote: "“费尔南，我明白你——你会因为我不爱你，拿加泰罗尼亚短刀去和他拼命！”",
          covers: ["F03_03", "F03_05"], unlockClue: "费尔南征兵中签与腰间短刀"
        },
        {
          id: "hs_c3_nets", x: 84, y: 45,
          tag: "孤女家当", title: "破旧渔网与半摩尔式海角村",
          body: "墙上挂着的几张磨损渔网与这间几乎坍塌的白灰石屋，便是父母留给梅塞苔丝的全部遗产。门外便是世代与马赛隔绝的加泰罗尼亚海角与湛蓝地中海。",
          quote: "“拥有的一切不过一间破屋、几张旧渔网，这是父亲留给母亲、母亲又留给我的全部遗产。”",
          covers: ["F03_01", "F03_05"]
        }
      ]
    },
    {
      id: "c3_09", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-if",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "firm", tone: "杏眼圆睁，凛然斥责",
      text: "费尔南，我原以为你心地善良，原来你竟狠心祈求上天降灾来成全嫉妒！",
      covers: ["F03_07"], sourceIdx: 1
    },
    {
      id: "c3_09b", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-if",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "firm", tone: "杏眼圆睁，凛然斥责",
      text: "不错，我爱着并等着他——哪怕他不归来，我也只信他死时仍爱着我！",
      covers: ["F03_07"], sourceIdx: 1
    },
    {
      id: "c3_10", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-if",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "tender", tone: "点破短刀决斗之愚，转而落泪轻叹",
      text: "你拿短刀找他拼命又能怎样？败则失我友谊，胜则化友为仇！",
      covers: ["F03_07"], sourceIdx: 1
    },
    {
      id: "c3_10b", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-if",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "tender", tone: "点破短刀决斗之愚，转而落泪轻叹",
      text: "……等着吧，费尔南，他已出海四个月，这四个月我数过了多少场海上风暴啊。",
      covers: ["F03_07"], sourceIdx: 1
    },
    {
      id: "c3_11", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-fort",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "narrator", emotion: "neutral", tone: "冷酷定格，生死问答",
      text: "费尔南愿为她每滴泪献出一杯热血，却因这泪为别人而流竟纹丝不动。",
      covers: ["F03_08"], sourceIdx: 1
    },
    {
      id: "c3_11b", act: 1, type: "BEAT", stage: "bg_catalan_cottage", cam: "cam-fort",
      location: "1815.2.24 · 梅塞苔丝的小屋", pov: "视角：梅塞苔丝",
      speaker: "narrator", emotion: "neutral", tone: "冷酷定格，生死问答",
      text: "他拳头紧攥逼问：“若他死了？”梅塞苔丝冷然答：“我爱爱德蒙·唐泰斯，他若死，我便随他死！”",
      covers: ["F03_08"], sourceIdx: 1
    },

    /* ---------- ACT 2: SUNLIT REUNION & SHADOW KNIFE ---------- */
    {
      id: "c3_12", act: 2, type: "BEAT", stage: "cg_sunlit_reunion", cam: "cam-wide",
      location: "1815.2.24 · 枯叶色小屋门口", pov: "视角：爱德蒙",
      speaker: "fernand", emotion: "jealous", tone: "咬牙切齿、鼻翼翕张，抛出最后一击",
      text: "可要是他忘了你呢？！——",
      covers: ["F03_08"], sourceIdx: 2
    },
    {
      id: "c3_13", act: 2, type: "BEAT", stage: "cg_sunlit_reunion", cam: "cam-if",
      location: "1815.2.24 · 枯叶色小屋门口", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "neutral", tone: "门外骤然响起明朗欢快的呼唤",
      text: "梅塞苔丝！梅塞苔丝——我回来啦！",
      covers: ["F03_08", "F03_09"], sourceIdx: 2, unlockChars: ["edmond"]
    },
    {
      id: "c3_14", act: 2, type: "BEAT", stage: "cg_sunlit_reunion", cam: "cam-if",
      location: "1815.2.24 · 枯叶色小屋门口", pov: "视角：爱德蒙",
      speaker: "mercedes", emotion: "joy", tone: "喜极欢呼、飞扑向敞开的木门",
      text: "啊！你看，他没有忘了我，他回来了！——爱德蒙，我在这儿！",
      covers: ["F03_09"], sourceIdx: 2
    },
    {
      id: "c3_15", act: 2, type: "BEAT", stage: "cg_sunlit_reunion", cam: "cam-fort",
      location: "1815.2.24 · 枯叶色小屋阴影处", pov: "视角：爱德蒙",
      speaker: "narrator", emotion: "neutral", tone: "光影骤切：天堂光瀑与阴影杀机",
      text: "马赛炙烈阳光涌进房门，将紧紧相拥的恋人笼罩在耀眼光海里。",
      covers: ["F03_09"], sourceIdx: 2
    },
    {
      id: "c3_15b", act: 2, type: "BEAT", stage: "cg_sunlit_reunion", cam: "cam-fort",
      location: "1815.2.24 · 枯叶色小屋阴影处", pov: "视角：爱德蒙",
      speaker: "narrator", emotion: "neutral", tone: "光影骤切：天堂光瀑与阴影杀机",
      text: "骤然间，爱德蒙瞥见暗处如遇毒蛇般惨白跌坐的费尔南——右手正下意识按在腰间短刀刀柄上！",
      covers: ["F03_09"], sourceIdx: 2
    },
    {
      id: "c3_16", act: 2, type: "ECHO_CHOICE", stage: "cg_sunlit_reunion", cam: "cam-wide",
      location: "1815.2.24 · 枯叶色小屋", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "serious", tone: "左手仍牵梅塞苔丝，右手友善伸出，费尔南却僵如石像拒握",
      text: "梅塞苔丝急称费尔南是最亲兄长，你大方伸手相握，他却僵如石像拒握——看穿敌意，你如何表态？",
      covers: ["F03_10"], sourceIdx: 2,
      choice: {
        eyebrow: "男儿气节抉择 · 弹性体验，收束正史",
        title: "面对按刀拒握、目露凶光的费尔南，你当场如何开口？",
        desc: "你只扫视了颤抖的梅塞苔丝与阴鸷的费尔南一眼，便已洞悉全部隐情。怒意瞬间涌上眉梢。",
        options: [
          {
            label: "直言点破怒意：“真没想到我急匆匆赶来你家，却撞见一个敌人！”",
            sub: "符合原著正史 · 逼出梅塞苔丝惊心动魄的莫尔日翁角生死铁誓",
            isCanon: true, covers: ["F03_10"]
          },
          {
            label: "强压不快息事宁人：假装没看见短刀，直接拉着梅塞苔丝出门去见父亲",
            sub: "触发「命运回响」· 若爱德蒙未当场戳破敌意",
            isCanon: false, covers: ["F03_10"],
            echoBeats: [
              { speaker: "edmond", emotion: "neutral", tone: "勉强收手", text: "走吧，梅塞苔丝，别耽搁了，我父亲还等着见你呢。" },
              { speaker: "fernand", emotion: "jealous", tone: "在阴影里反觉被轻视，怒火更炽", text: "（低吼）连正眼都不屑多看我一眼么……真当这间屋子已姓唐泰斯了！" },
              { speaker: "narrator", emotion: "neutral", tone: "回响收束回正史", text: "十九岁血气方刚的爱德蒙绝不会装作看不见敌人的冷眼——时间回拨，正史里他一语刺破了屋中死寂！" }
            ]
          }
        ]
      }
    },
    {
      id: "c3_17", act: 2, type: "BEAT", stage: "cg_sunlit_reunion", cam: "cam-if",
      location: "1815.2.24 · 枯叶色小屋", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "firm", tone: "向表哥投去震怒凌厉的一瞥，字字如铁",
      text: "敌人？爱德蒙，若我家里真有你的敌人，我立刻挽着你去马赛，永不再踏回一步！",
      covers: ["F03_10"], sourceIdx: 2
    },
    {
      id: "c3_17b", act: 2, type: "BEAT", stage: "cg_sunlit_reunion", cam: "cam-if",
      location: "1815.2.24 · 枯叶色小屋", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "firm", tone: "向表哥投去震怒凌厉的一瞥，字字如铁",
      text: "费尔南你听好：爱德蒙若遭不测，我必登上莫尔日翁角，一头撞死在礁石上！",
      covers: ["F03_10"], sourceIdx: 2, unlockClue: "莫尔日翁角跳崖殉情铁誓", unlockRel: "rel_morgion_vow"
    },
    {
      id: "c3_18", act: 2, type: "BEAT", stage: "cg_sunlit_reunion", cam: "cam-fort",
      location: "1815.2.24 · 枯叶色小屋", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "firm", tone: "目光威严如女王，定定锁住骇然失色的表哥",
      text: "爱德蒙，这里没有敌人——只有好哥哥费尔南，他正要像最忠实的朋友一样过来和你握手呢。",
      covers: ["F03_11"], sourceIdx: 2
    },
    {
      id: "c3_19", act: 2, type: "BEAT", stage: "cg_sunlit_reunion", cam: "cam-fort",
      location: "1815.2.24 · 枯叶色小屋", pov: "视角：爱德蒙",
      speaker: "narrator", emotion: "neutral", tone: "如无力海浪撞碎在悬崖",
      text: "费尔南脸色惨白如纸，满腔狂怒恨意在这道威严目光下如无力海浪般碎裂。",
      covers: ["F03_11"], sourceIdx: 2
    },
    {
      id: "c3_19b", act: 2, type: "BEAT", stage: "cg_sunlit_reunion", cam: "cam-fort",
      location: "1815.2.24 · 枯叶色小屋", pov: "视角：爱德蒙",
      speaker: "narrator", emotion: "neutral", tone: "如无力海浪撞碎在悬崖",
      text: "他像被摄魂般缓步上前，指尖刚一触到爱德蒙的手，便再也撑不住，转身夺门狂奔！",
      covers: ["F03_11"], sourceIdx: 2
    },
    {
      id: "c3_20", act: 2, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 山丘小径", pov: "暗流视角：花棚",
      speaker: "fernand", emotion: "dark", tone: "狂奔如疯子，双手狠狠插进乱发哀嚎",
      text: "啊——天哪！谁来帮我除掉这个男人？！我真命苦啊！我真命苦！",
      covers: ["F03_11"], sourceIdx: 2
    },

    /* ---------- ACT 3: LA RESERVE ARBOR, WINE & SHATTERED GLASS ---------- */
    {
      id: "c3_21", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "neutral", tone: "在葡萄叶花棚下大嗓门挥手拦人",
      text: "喂！加泰罗尼亚小子！费尔南！跑这么急干嘛？难道连和老朋友喝一杯拉马尔格酒的工夫都没有啦？",
      callback: {
        fromLabel: "第二章 · 第五幕《拉雷泽尔沃酒馆》",
        title: "初春梧桐树下的设局守候",
        quote: "“走！去拉雷泽尔沃酒馆喝杯拉马尔格酒，我请客！守在路上看他脸色，就全清楚了！”",
        note: "上一章唐格拉尔特意请客把卡德鲁斯按在这座花棚里守株待兔，果然等来了失魂落魄狂奔而过的费尔南。"
      },
      covers: ["F03_12"], sourceIdx: 3, unlockChars: ["caderousse", "danglars"]
    },
    {
      id: "c3_22", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "danglars", emotion: "neutral", tone: "桌下用膝盖暗暗顶了卡德鲁斯一下",
      text: "尤其是朋友桌前还摆着几乎满满一瓶好酒的时候。……他一脸落魄样，莫非唐泰斯真大获全胜了？",
      subtext: {
        label: "读懂桌下暗肘",
        text: "唐格拉尔自己滴酒未沾，却拿满瓶红酒留人、用膝盖暗顶卡德鲁斯，盘算着先借醉汉的嘴撬出费尔南的怒火。"
      },
      covers: ["F03_12"], sourceIdx: 3
    },
    {
      id: "c3_23", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "sneer", tone: "哈哈大笑，市井粗鄙全无顾忌",
      text: "我喊你是怕你疯跑投海喝三四品脱海水！啧啧，你这副德行活脱脱是个失恋情郎！",
      covers: ["F03_12"], sourceIdx: 3
    },
    {
      id: "c3_23b", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "sneer", tone: "哈哈大笑，市井粗鄙全无顾忌",
      text: "唐格拉尔你看，他看上的美人梅塞苔丝偏爱法老号大副，今儿船进港，可怜的费尔南吃闭门羹咯！",
      covers: ["F03_12"], sourceIdx: 3
    },
    {
      id: "c3_24", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "fernand", emotion: "jealous", tone: "猛地抬头怒瞪，仿佛急寻发泄对象",
      text: "那又怎么样？！梅塞苔丝不归任何人管，她愿意爱谁就爱谁！",
      covers: ["F03_13"], sourceIdx: 3
    },
    {
      id: "c3_25", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "已连灌八至十杯烈酒，借醉激将",
      text: "嘿！我还以为你是真加泰罗尼亚汉子呢！都说加泰罗尼亚人绝不让情敌抢走女人，尤其费尔南复仇最狠！",
      covers: ["F03_13"], sourceIdx: 3
    },
    {
      id: "c3_25b", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "已连灌八至十杯烈酒，借醉激将",
      text: "……再说，恨唐泰斯回来的又不止你一个，对吧唐格拉尔？",
      covers: ["F03_13"], sourceIdx: 3
    },
    {
      id: "c3_26", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "danglars", emotion: "blush", tone: "杯中酒几乎未动，却被卡德鲁斯一句“像当船长一样板上钉钉”刺得一震",
      text: "（冷压心惊，假意叹息）可怜的兄弟，定是没料到他骤然归来。",
      subtext: {
        label: "掀开笑里藏刀",
        text: "卡德鲁斯脱口点破他的嫉恨令他暗惊，唐格拉尔立刻借敬酒转移视线，顺手往费尔南伤口上再撒一把滚烫的盐。"
      },
      covers: ["F03_13"], sourceIdx: 3
    },
    {
      id: "c3_26b", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "danglars", emotion: "blush", tone: "举杯冷笑试探，句句带刺",
      text: "既然如此——斟满酒！让我们敬法老号船长爱德蒙·唐泰斯，和美丽的加泰罗尼亚新娘！",
      covers: ["F03_14"], sourceIdx: 3
    },
    {
      id: "c3_27", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "narrator", emotion: "neutral", tone: "清脆炸裂声震碎花棚",
      text: "卡德鲁斯端杯一饮而尽；费尔南却抓起酒杯狠狠摔碎在石地上！红酒如血般在碎玻璃间四溅。",
      covers: ["F03_14"], sourceIdx: 3, unlockClue: "花棚碎杯暴露彻骨嫉恨", unlockRel: "rel_arbor_trap"
    },
    {
      id: "c3_28", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "sneer", tone: "醉眼朦胧指着左上方加泰罗尼亚山丘小径",
      text: "嘿嘿嘿，山丘上那是什么？费尔南你眼神好，帮我瞧瞧——好像一对恋人手拉手走着呢！",
      covers: ["F03_14"], sourceIdx: 3
    },
    {
      id: "c3_28b", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "sneer", tone: "醉眼朦胧指着左上方加泰罗尼亚山丘小径",
      text: "天爷饶恕我，他们压根没看见咱们，居然亲上了！",
      covers: ["F03_14"], sourceIdx: 3
    },
    {
      id: "c3_29", act: 3, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：花棚",
      speaker: "fernand", emotion: "dark", tone: "面色肉眼可见地扭曲惨白，嗓音低哑如砂纸",
      text: "我认识。……那是爱德蒙先生，和梅塞苔丝小姐。",
      covers: ["F03_14"], sourceIdx: 3
    },

    /* ---------- ACT 4: BANDILLEROS & DANGLARS TAKES COMMAND ---------- */
    {
      id: "c3_30", act: 4, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "fawn", tone: "佯装拦住冲山丘乱喊的卡德鲁斯，实则句句如投镖刺牛",
      text: "闭嘴吧卡德鲁斯，别打搅人家小情人恩爱！你瞧瞧费尔南先生，跟他学学——人家多“理智”呀。",
      covers: ["F03_15"], sourceIdx: 3
    },
    {
      id: "c3_30b", act: 4, type: "DOCUMENT_INSPECT", stage: "bg_arbor_conspiracy", cam: "cam-fort",
      location: "1815.2.24 · 加泰罗尼亚村与花棚档案", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "核验加泰罗尼亚婚俗与征兵记事",
      text: "花棚酒桌暗流涌动。请亲检马赛海港关于加泰罗尼亚村与费尔南的三处档案摘录。",
      covers: ["F03_04", "F03_05", "F03_10"], sourceIdx: 3,
      document: {
        eyebrow: "马赛教区与港署见闻 · 1815",
        title: "加泰罗尼亚移民村婚俗与征兵手记",
        subtitle: "1815年2月马赛南郊教区备查——点击三处批注，看清费尔南执念与克制背后的全部隐情",
        envelope: "LES CATALANS · MARSEILLES · 1815",
        dateLine: "1815年2月 · 马赛圣尼古拉堡南郊",
        salutation: "马赛南郊加泰罗尼亚渔村人口与婚俗备录：",
        waxSeal: "俗",
        handwritingStyle: "classic",
        doneButtonLabel: "合上村志备录 · 继续剧情",
        paragraphs: [
          ["加泰罗尼亚移民百年聚居于圣尼古拉堡后孤村，至今沿用故土衣饰与方言。村中虽多行表亲联姻，然教区明载此乃", { markId: "m03_custom", text: "相沿成习之乡俗而非具约束力之法律" }, "，女子仍有择偶自由。"],
          ["本村渔民费尔南·蒙代戈年二十一岁，", { markId: "m03_conscript", text: "已于帝国末年抽中征兵签，仅因暂罢战事获准留乡" }, "，平日以捕鱼为业，寡言而性烈。"],
          ["若涉情仇争执，加泰罗尼亚汉子素以刚烈闻名；然此番其表妹梅塞苔丝", { markId: "m03_vow", text: "当众立下登莫尔日翁角投礁殉情之重誓" }, "，竟令血性青年进退失据、杀念受缚。"]
        ],
        enExcerpt: "“You mistake, Fernand; it is not a law, but merely a custom, and, I pray of you, do not cite this custom in your favor. You are a soldier, and if you remain at the Catalans it is because there is no war.”",
        marks: [
          {
            id: "m03_custom",
            label: "“只是习俗，不是法律”",
            tag: "孤女清骨 · 立场",
            body: "费尔南把族内通婚当成逼婚筹码，却被十七岁的梅塞苔丝一语击碎——她既不虚情吊着表哥，也不肯向守旧偏见妥协半寸。",
            quote: "“你错了，费尔南；那不是法律，只不过是一种习俗，而且我求你，别拿这种习俗来替你自己说话。”",
            covers: ["F03_04"]
          },
          {
            id: "m03_conscript",
            label: "已中征兵签的滞乡渔夫",
            tag: "身份困境 · 伏笔",
            body: "费尔南并非无忧无虑的渔民，他随时可能因战事重燃被征入伍；这种身不由己的焦灼，放大了他对前程似锦的爱德蒙的嫉火。",
            quote: "“你是个已中签的兵，你如今还能留在加泰罗尼亚村，只是因为眼下没有打仗。”",
            covers: ["F03_05"]
          },
          {
            id: "m03_vow",
            label: "莫尔日翁角跳崖殉情铁誓",
            tag: "致命枷锁 · 动刀不能",
            body: "费尔南不是不敢拼命，而是不敢赌梅塞苔丝真的跳崖——正是这副锁死他短刀的铁链，逼出了花棚里最阴暗的“借刀杀人”念头。",
            quote: "“费尔南你听好：爱德蒙若遭不测，我必登上莫尔日翁角，一头撞死在礁石上！”",
            covers: ["F03_10"]
          }
        ]
      }
    },
    {
      id: "c3_31", act: 4, type: "ECHO_CHOICE", stage: "bg_arbor_conspiracy", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "fernand", emotion: "jealous", tone: "如被投镖手刺疯的西班牙公牛，已腾身蓄势欲扑上山丘",
      text: "唐格拉尔的反话刺瞎了费尔南的眼！他绷紧肌肉欲扑向情敌——此时山坡上的梅塞苔丝恰好回眸一笑。",
      covers: ["F03_15"], sourceIdx: 3,
      choice: {
        eyebrow: "人性枷锁体验 · 弹性体验，收束正史",
        title: "被嫉妒逼到悬崖边的费尔南，看见梅塞苔丝清亮的目光后会怎样？",
        desc: "一边是唐格拉尔的冷嘲与情敌在眼前拥吻，一边是梅塞苔丝半小时前“爱德蒙若死，我便跳下莫尔日翁角”的冷酷铁誓。",
        options: [
          {
            label: "骤然记起跳崖殉情之誓，满身杀气一泄如注，颓然跌回木椅",
            sub: "符合原著正史 · 爱她的深情，反而成了束缚他动刀的铁链",
            isCanon: true, covers: ["F03_15"]
          },
          {
            label: "彻底失去理智，拔出腰间短刀朝山丘小径狂冲而去",
            sub: "触发「命运回响」· 若费尔南不顾一切当场行凶",
            isCanon: false, covers: ["F03_15"],
            echoBeats: [
              { speaker: "fernand", emotion: "jealous", tone: "拔刀暴喝", text: "去死吧唐泰斯！我绝不让你把她带走！" },
              { speaker: "mercedes", emotion: "firm", tone: "毫无惧色迎步挡在爱德蒙身前", text: "你尽管刺下来，费尔南——你这一刀下去，明天莫尔日翁角的礁石上就会多出我的尸骨！" },
              { speaker: "narrator", emotion: "neutral", tone: "回响收束回正史", text: "他宁可碎尸万段，也不敢赌梅塞苔丝真跳崖——正史里，那道清亮目光瞬间把他钉回了座椅上。" }
            ]
          }
        ]
      }
    },
    {
      id: "c3_32", act: 4, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "冷眼扫过烂醉的卡德鲁斯与瘫坐的费尔南，心底暗骂",
      text: "（低语）指望这两个蠢货什么都干不成！一个该用毒胆买醉的嫉妒鬼偏拿红酒灌傻自己；",
      covers: ["F03_16"], sourceIdx: 4
    },
    {
      id: "c3_32b", act: 4, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "neutral", tone: "冷眼扫过烂醉的卡德鲁斯与瘫坐的费尔南，心底暗骂",
      text: "另一个长着西班牙复仇者烈眼、一拳能砸碎牛头的壮汉，却像孩子一样哭诉！",
      covers: ["F03_16"], sourceIdx: 4
    },
    {
      id: "c3_33", act: 4, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "惨白薄唇扯出一道令人毛骨悚然的冷笑",
      text: "（低语）看来爱德蒙的命势占了上风——他要娶美人、当船长，还要嘲笑我们……除非，我亲自插手！",
      covers: ["F03_16"], sourceIdx: 4, unlockRel: "rel_danglars_mastermind"
    },
    {
      id: "c3_34", act: 4, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃花棚外", pov: "暗流视角：花棚",
      speaker: "caderousse", emotion: "angry", tone: "半起身双拳撑桌，隔棚大声嚷嚷",
      text: "喂！爱德蒙！看不见老朋友了吗，还是当了大人物就傲气得不肯搭理咱们啦？",
      covers: ["F03_17"], sourceIdx: 4
    },

    /* ---------- ACT 5: ENGAGEMENT FEAST & THE FATAL PARIS SLIP ---------- */
    {
      id: "c3_35", act: 5, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃花棚外", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "neutral", tone: "含笑驻足，光彩照人",
      text: "哪儿的话，好朋友卡德鲁斯！我可不是骄傲，我是太幸福了——幸福大概比骄傲更叫人目盲吧。",
      covers: ["F03_17"], sourceIdx: 4
    },
    {
      id: "c3_36", act: 5, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-if",
      location: "1815.2.24 · 拉雷泽尔沃花棚外", pov: "视角：梅塞苔丝",
      speaker: "mercedes", emotion: "neutral", tone: "听卡德鲁斯戏呼“唐泰斯夫人”，立刻庄重欠身纠正",
      text: "那还不是我的姓。在加泰罗尼亚故乡，婚前拿未婚夫的姓呼唤姑娘会招厄运——请仍叫我梅塞苔丝吧。",
      covers: ["F03_17"], sourceIdx: 4, unlockNote: "note_catalan_taboo"
    },
    {
      id: "c3_37", act: 5, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃花棚外", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "neutral", tone: "喜气洋洋，盛情邀请在座三人",
      text: "今天就在老唐泰斯家定婚约，最迟明后天就在拉雷泽尔沃摆订婚宴！",
      covers: ["F03_18"], sourceIdx: 4
    },
    {
      id: "c3_37b", act: 5, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃花棚外", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "neutral", tone: "喜气洋洋，盛情邀请在座三人",
      text: "唐格拉尔先生、卡德鲁斯，我都请你们来——妻之兄即我之兄，费尔南你一定要来！",
      covers: ["F03_18"], sourceIdx: 4
    },
    {
      id: "c3_38", act: 5, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "fawn", tone: "见费尔南喉间窒塞一字吐不出，立刻微笑下套",
      text: "今天订约，明后天订婚……天哪，船长阁下，您可真够心急的！法老号至少三个月内都不会再出海呀。",
      subtext: {
        label: "识破微笑下套",
        text: "故意夸大“心急”与三个月停泊期，就是为了诱导毫无城府的爱德蒙亲口吐露急着成婚背后的行程秘密。"
      },
      covers: ["F03_18", "F03_19"], sourceIdx: 4
    },
    {
      id: "c3_39", act: 5, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃花棚外", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "serious", tone: "效仿未婚妻婉拒提前称船长以免招厄运，随即坦诚相告",
      text: "别提前叫我船长，免得也招厄运！急着办喜事，一是因为受过苦的人总怕幸福溜走，",
      covers: ["F03_19"], sourceIdx: 4
    },
    {
      id: "c3_39b", act: 5, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃花棚外", pov: "视角：爱德蒙",
      speaker: "edmond", emotion: "serious", tone: "坦诚道出神圣遗命，丝毫不觉危险已至",
      text: "二来我生平头一回得赶去巴黎——替亡故的勒克莱尔船长办一件神圣遗命，办完立刻赶回。",
      covers: ["F03_19"], sourceIdx: 4, unlockChars: ["leclere"], unlockClue: "爱德蒙脱口说出赴巴黎完成船长遗命"
    },
    {
      id: "c3_40", act: 5, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "嘴上温和应诺，心底骤然电光石火闪出致命毒计",
      text: "（暗忖）去巴黎——八成是去送厄尔巴岛大元帅交给他的那封密信！这封信给了我绝妙主意！",
      callback: {
        fromLabel: "第一章 · 第四幕《半开舱门》",
        title: "厄尔巴岛包裹与失踪的密信",
        quote: "“我路过半开的船长室门碰巧瞥见的……许是我看错了！请千万别向唐泰斯提起这事。”",
        note: "第一章唐格拉尔在甲板上窃见的“厄尔巴岛包裹与信”，此刻与爱德蒙随口说出的“赶赴巴黎”瞬间严丝合缝地拼成杀局！"
      },
      covers: ["F03_20"], sourceIdx: 4, unlockRel: "rel_paris_trap"
    },
    {
      id: "c3_40b", act: 5, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-fort",
      location: "1815.2.24 · 拉雷泽尔沃花棚", pov: "暗流视角：密谋",
      speaker: "danglars", emotion: "venom", tone: "毒计已成，冷笑低语",
      text: "好朋友唐泰斯，你还没稳稳写进法老号花名册第一号呢！",
      covers: ["F03_20"], sourceIdx: 4
    },
    {
      id: "c3_41", act: 5, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃海滨小径", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "光明与深渊的终极对照",
      text: "唐格拉尔转身冲走远的爱德蒙高喊“一路顺风！”爱德蒙回头友善挥手致谢。",
      covers: ["F03_20"], sourceIdx: 4
    },
    {
      id: "c3_41b", act: 5, type: "BEAT", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "1815.2.24 · 拉雷泽尔沃海滨小径", pov: "全知海港",
      speaker: "narrator", emotion: "neutral", tone: "光明与深渊的终极对照",
      text: "一对恋人继续沿着阳光海径走去，安详欢欣得宛如两位蒙恩升天的选民。",
      covers: ["F03_20"], sourceIdx: 4
    },
    {
      id: "c3_42", act: 5, type: "DEDUCE", stage: "bg_arbor_conspiracy", cam: "cam-wide",
      location: "第三章终幕 · 暗流推理", pov: "读者洞察",
      speaker: "narrator", emotion: "neutral", tone: "章末收束",
      text: "合上第三章幕布前，把前三章散落的棋子拼在一起——识破唐格拉尔“绝妙主意”的真正杀招！",
      sourceIdx: 4,
      deduce: {
        unlockRel: "rel_paris_trap",
        eyebrow: "第三章终幕推理 · 拼齐三章杀局",
        title: "费尔南因梅塞苔丝的跳崖铁誓不敢拔刀行凶，唐格拉尔却在听完爱德蒙一句“要去巴黎”后大喜过望——他的“绝妙主意”究竟是什么？",
        desc: "串联第一章（厄尔巴岛贝特朗大元帅递密信）、第二章（唐格拉尔寻找出面动手的替罪羊）与第三章（费尔南痛恨爱德蒙却不敢杀他，爱德蒙自曝赴巴黎送信），看穿杀局真相！",
        clues: [
          "线索① 费尔南恨不得除掉爱德蒙，但不敢亲自拿刀杀他（怕梅塞苔丝跳莫尔日翁角）",
          "线索② 爱德蒙亲口证实将带勒克莱尔遗命（厄尔巴岛密信）前往巴黎",
          "线索③ 1815年波旁复辟政府对拿破仑密使恨之入骨，一经举报立刻秘密下狱"
        ],
        options: [
          {
            label: "趁爱德蒙去巴黎的路上，雇卡德鲁斯与费尔南半路伏击抢劫船资",
            correct: false,
            feedback: "唐格拉尔从不干留下血迹的蠢事——而且梅塞苔丝刚立誓“爱德蒙若死我就跳崖”，费尔南绝不会参与谋杀爱德蒙性命的行动！"
          },
          {
            label: "借波旁王朝的政治屠刀“不流血地除掉情敌”：由唐格拉尔策划诬告密信（指控爱德蒙替厄尔巴岛拿破仑送信赴巴黎），借嫉妒绝望的费尔南亲手投递——既让爱德蒙人间蒸发，又不必动刀！",
            correct: true,
            feedback: "彻底洞穿全书最核心的阴谋引擎！唐格拉尔算透了所有人心：拿政治告密把爱德蒙送进暗无天日的地牢，既能让费尔南觉得“我没杀他，梅塞苔丝不会跳崖”，又能让唐格拉尔自己稳坐法老号船长宝座且片叶不沾身！第四章《阴谋》，这封毁掉爱德蒙十四年青春的密告信即将落笔！"
          },
          {
            label: "向船东莫雷尔告发爱德蒙私自挪用船上公款去巴黎旅游",
            correct: false,
            feedback: "莫雷尔在第一章已深知并体谅爱德蒙在厄尔巴岛的经历，普通财务闲话根本动摇不了莫雷尔对爱德蒙的信任。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_catalans", title: "真实的马赛“加泰罗尼亚村”",
      body: "马赛圣尼古拉堡西南海岬确实存在过加泰罗尼亚渔民聚居区（Les Catalans，至今马赛仍有 Plage des Catalans 海滩）。18世纪初加泰罗尼亚渔民迁居至此，长期保持封闭的西班牙语与加泰罗尼亚方言社区、独特红帽与婚俗，是大仲马亲眼见过的马赛奇观。"
    },
    {
      id: "note_conscription", title: "1815 年的“征兵抽签”（Conscription）",
      body: "拿破仑战争末期，法国实行残酷的义务兵役抽签制度。抽中坏签的穷苦青年若出不起高昂的雇人代役费，就随时可能被征上战场。1815年2月波旁王朝虽暂时停战让费尔南留乡打鱼，但“已中签”的阴影仍悬在头顶——而几周后拿破仑重返法国，欧洲战火将瞬间重燃。"
    },
    {
      id: "note_catalan_taboo", title: "双重“厄运预言”的悲剧伏笔",
      body: "大仲马在第三章结尾精巧地埋下了一组镜像伏笔：梅塞苔丝拒绝提前被称为“唐泰斯夫人”，爱德蒙紧接着拒绝提前被称为“船长”，两人异口同声说“那样会招来厄运”——结果不到几句话，真正的厄运就由站在他们面前微笑祝福的唐格拉尔亲手点燃。"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段 · 加泰罗尼亚孤村与枯叶色小屋（对应第一幕上）",
      cn: "距两位朋友目眺远方、侧耳倾听、痛饮拉马尔格起泡酒的酒馆百步之外，一座被烈日与密史脱拉风啃噬的光秃土丘后面，矗立着加泰罗尼亚村。三四百年前，一支不知来历、说着异域语言的神秘移民乘十二至十五艘船从西班牙驶来，向马赛市政请求获准这片光秃荒瘠的海角。三个月后，一座半摩尔式、半西班牙式的奇特小村落拔地而起。世代以来，他们宛如一群落脚海角的海鸟，从不与马赛人混居通婚，完整保留着祖先的语言、习俗与服饰。\n\n穿过小村唯一街道，走进一间外墙经烈日晒成枯叶色、内壁刷着西班牙客栈式白灰的小屋：一位漆黑长发、羚羊般丝绒黑眸的绝色少女靠墙而立，古雕般修长的手指正烦躁地撕扯一枝欧石楠，残瓣散满地面；晒成古铜色、宛如阿尔勒维纳斯般的双臂裸至肘部，穿着灰蓝花纹红棉袜的弓形足轻跺地面。\n\n三步外，一个二十至二十二岁的高大青年费尔南坐在摇晃的木椅上、手肘支着虫蛀旧柜，焦灼哀求：“复活节快到了，正是办喜事的时候！我苦恋十年，连你亡母都赞成……”梅塞苔丝沉静直言自己从未卖弄风情、始终只视他如兄长，更点破族内通婚只是习惯非法律；她提醒他已征兵中签随时可能入伍，而母亲去世一年后自己赤贫如洗仅剩破屋旧网，连卖他分来的鱼买麻纺纱都明白那是变相接济。",
      en: "Beyond a bare, weather-worn wall, about a hundred paces from the spot where the two friends sat looking and listening as they drank their wine, was the village of the Catalans. Long ago this mysterious colony quitted Spain, and settled on the tongue of land on which it is to this day. Whence it came no one knew, and it spoke an unknown tongue. One of its chiefs, who understood Provençal, begged the commune of..."
    },
    {
      act: 1, title: "第二段 · 水手制服讥讽与生死誓言（对应第一幕下）",
      cn: "费尔南发誓愿为她扩大捕鱼、入商行当伙计甚至从商致富；被劝莫做空梦后，他酸讽要去当水手，换下祖辈服饰，戴漆皮帽、穿条纹衫与带锚扣的蓝夹克，更暗咒“你等的那人或许变心，就算他不变，大海也替他无常”。梅塞苔丝凛然怒斥他借天灾成全嫉妒，公开承认深爱那人，“若他不归，我也只信他死时仍爱我！”\n\n见费尔南露出暴怒神色，她一针见血点破他想拔加泰罗尼亚短刀找情敌拼命——“败则失我友谊，胜则化友为仇！”说着眼眶噙泪轻叹：“他已经出海四个月了，这四个月我数过多少场风暴啊！”费尔南愿为她每滴泪献出一杯热血，却因泪为别人而流竟冷立不动。他握紧双拳步步紧逼：“你爱他？若他死了呢？”梅塞苔丝冷然宣告：“我爱爱德蒙·唐泰斯，此生非他不嫁；若他死了，我便随他死！”",
      en: "“I understand,” replied Fernand, “you can endure your own wretchedness patiently, but you are afraid to share mine. Well, Mercédès, beloved by you, I would tempt fortune; you would bring me good luck, and I should become rich. I could extend my occupation as a fisherman, might get a place as clerk in a warehouse, and become in time a dealer myself.” “You could do no such thing, Fernand; you are a soldier, and if..."
    },
    {
      act: 2, title: "第三段 · 烈日重逢、按刀阴影与莫尔日翁角铁誓（对应第二幕）",
      cn: "费尔南咬牙追问“若他忘了你呢？”——恰在此时门外骤然响起欢快的呼唤：“梅塞苔丝！”少女喜极飞扑开门，马赛炙烈阳光涌入将相拥的恋人笼罩在光海里。爱德蒙骤然瞥见阴影中如遇毒蛇般惨白跌坐椅上的费尔南——右手正下意识按在腰间短刀上。\n\n梅塞苔丝急忙打圆场称费尔南是除爱德蒙外最亲的兄长。爱德蒙左手紧握未婚妻、右手友善伸出，费尔南却如石像拒握。爱德蒙一眼看穿全部隐情，怒上眉梢：“我不知道赶来你家竟会撞见一个敌人！”梅塞苔丝震怒立誓：“若爱德蒙遭不测，我必登上莫尔日翁角，一头撞死在礁石上！”费尔南骇然惨白，在她威严目光摄服下勉强一触爱德蒙之手，旋即夺门疯跑而出，双手狠插乱发哀嚎：“谁来帮我除掉这个男人！我真命苦！”",
      en: "“If he has forgotten you——” “Mercédès!” called a joyous voice from without,—“Mercédès!” “Ah,” exclaimed the young girl, blushing with delight, and fairly leaping in excess of love, “you see he has not forgotten me, for here he is!” And rushing towards the door, she opened it, saying, “Here, Edmond, here I am!”"
    },
    {
      act: 3, title: "第四段 · 花棚毒酒、碎杯与斗牛投镖手（对应第三、四幕）",
      cn: "在拉雷泽尔沃花棚下痛饮的卡德鲁斯与唐格拉尔喊住狂奔的费尔南。卡德鲁斯大笑打趣怕他投海、直言他像失恋情郎，把梅塞苔丝恋上法老号大副的内情全抖给唐格拉尔；借着连灌八至十杯拉马尔格酒的醉意，卡德鲁斯拿加泰罗尼亚复仇传统激将费尔南，还脱口道出唐格拉尔也恨爱德蒙回来。唐格拉尔几乎滴酒未沾，却被一句“婚事和当船长一样板上钉钉”刺得心惊，随即举杯敬“法老号船长爱德蒙及加泰罗尼亚美人”。卡德鲁斯一饮而尽，费尔南却狠狠把酒杯摔碎在地！\n\n恰在此时，山丘高处出现爱德蒙与梅塞苔丝手牵手拥吻的身影。唐格拉尔如斗牛投镖手般冷讽火上浇油；费尔南已腾身蓄势欲扑上山坡，却见梅塞苔丝回首投来清亮笑眸，骤然记起跳崖殉情铁誓，颓然跌回座椅。",
      en: "“Hallo, Catalan! Hallo, Fernand! where are you running to?” exclaimed a voice. The young man stopped suddenly, looked around him, and perceived Caderousse sitting at table with Danglars, under an arbor. “Well”, said Caderousse, “why don’t you come? Are you really in such a hurry that you have no time to pass the time of day with your friends?”"
    },
    {
      act: 5, title: "第五段 · 订婚之约与巴黎失言点亮杀机（对应第五幕）",
      cn: "唐格拉尔冷眼鄙视眼前“一个买醉的蠢嫉妒鬼、一个虽具西班牙复仇烈眼与能碎牛头铁拳却被情爱拴住的怯汉”，唇角浮出惨白冷笑：“看来爱德蒙命势占了上风……除非我亲自插手！”半醉的卡德鲁斯大喊爱德蒙并戏称梅塞苔丝“唐泰斯夫人”，爱德蒙笑道幸福比骄傲更令人目盲，梅塞苔丝庄重提醒按故乡习俗婚前称夫姓会招致厄运。\n\n爱德蒙宣布今日便在老父家定妥婚约，明后两日在拉雷泽尔沃设订婚宴，热情邀请唐格拉尔、卡德鲁斯，更大度宣称“妻之兄即我之兄”邀请费尔南；费尔南喉头哽塞一字吐不出。唐格拉尔故意称他“船长”追问为何急于成婚（法老号三个月内不出海），爱德蒙效仿未婚妻婉拒提前称船长以免招厄运，随即坦诚自己生平头一回必须赶去巴黎，替亡故的勒克莱尔船长完成神圣遗命。唐格拉尔心底骤然电闪：“去巴黎，八成是送大元帅那封信！绝妙的主意！唐泰斯，你还没稳稳写进法老号花名册第一号呢！”随即高声假祝一路顺风，目送这对恋人如蒙恩升天般安详远去。",
      en: "“I shall get nothing from these fools,” he muttered; “and I am very much afraid of being here between a drunkard and a coward. Here’s an envious fellow making himself boozy on wine when he ought to be nursing his wrath, and here is a fool who sees the woman he loves stolen from under his nose and takes on like a big baby. Yet this Catalan has eyes that glisten like those of the vengeful Spaniards, Sicilians, and..."
    }
  ],

  QA_PRESETS: [
    {
      q: "费尔南这么暴烈嫉妒、手里又有短刀，为什么两次都没敢刺杀爱德蒙？",
      keywords: ["费尔南", "短刀", "莫尔日翁角", "跳崖", "不敢", "梅塞苔丝"],
      a: "全因梅塞苔丝的铁血性格与莫尔日翁角毒誓！她在小屋里当面冷静宣告“爱德蒙若遭不测，我必登上莫尔日翁角一头撞死在礁石上”。费尔南太了解堂妹言出必行的性子——他宁可自己痛苦发疯，也绝不敢赌她真的殉情，这才被唐格拉尔鄙视为“被情爱拴住的怯汉”。"
    },
    {
      q: "为什么说“加泰罗尼亚人”这一章是整本《基督山伯爵》的命运转折点？",
      keywords: ["转折", "巴黎", "密信", "唐格拉尔", "绝妙主意"],
      a: "因为前两章里，唐格拉尔虽握有“厄尔巴岛密信”线索、卡德鲁斯满怀嫉妒、费尔南满腔情恨，但三股恶意尚未合成致命一击。直到第三章末尾，爱德蒙毫无心机地亲口说出“要去巴黎完成勒克莱尔船长遗命”，瞬间把第一章的政治炸弹与第三章的炽热情敌无缝接通，点亮了唐格拉尔的“绝妙主意”！"
    },
    {
      q: "梅塞苔丝为什么连卖费尔南分来的鱼心里都不踏实？",
      keywords: ["鱼", "渔网", "孤女", "接济", "自尊", "梅塞苔丝"],
      a: "大仲马用这一笔极深地刻画了梅塞苔丝的清高与清醒：母亲去世一年后她家徒四壁，费尔南常假装需要她帮忙分鱼给她去卖，借此换钱买麻纺纱。她接受是因为自幼一起长大的亲情与不忍伤他自尊，却从不因此产生半点感情亏欠，也不肯拿婚姻作为报恩的筹码。"
    },
    {
      q: "“阿尔勒维纳斯”（Vénus d'Arles）与“斗牛投镖手”是什么典故？",
      keywords: ["维纳斯", "阿尔勒", "斗牛", "投镖手", "bandilleros"],
      a: "“阿尔勒维纳斯”是1651年在法国南部普罗旺斯阿尔勒出土的著名古希腊大理石女神像（现藏卢浮宫），大仲马用它盛赞梅塞苔丝兼具古典雕塑美与地中海健康力量；“斗牛投镖手（bandilleros）”指西班牙斗牛中向公牛肩背投掷带刺彩镖、激怒公牛的助手，极其贴切地比喻唐格拉尔冷血挑拨西班牙裔费尔南的手法！"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c3_01": "./assets/ch03/audio/c3_01.m4a",
    "c3_01b": "./assets/ch03/audio/c3_01b.m4a",
    "c3_02": "./assets/ch03/audio/c3_02.m4a",
    "c3_02b": "./assets/ch03/audio/c3_02b.m4a",
    "c3_03": "./assets/ch03/audio/c3_03.m4a",
    "c3_03b": "./assets/ch03/audio/c3_03b.m4a",
    "c3_04": "./assets/ch03/audio/c3_04.m4a",
    "c3_04b": "./assets/ch03/audio/c3_04b.m4a",
    "c3_05": "./assets/ch03/audio/c3_05.m4a",
    "c3_05b": "./assets/ch03/audio/c3_05b.m4a",
    "c3_06": "./assets/ch03/audio/c3_06.m4a",
    "c3_06b": "./assets/ch03/audio/c3_06b.m4a",
    "c3_07": "./assets/ch03/audio/c3_07.m4a",
    "c3_07b": "./assets/ch03/audio/c3_07b.m4a",
    "c3_09": "./assets/ch03/audio/c3_09.m4a",
    "c3_09b": "./assets/ch03/audio/c3_09b.m4a",
    "c3_10": "./assets/ch03/audio/c3_10.m4a",
    "c3_10b": "./assets/ch03/audio/c3_10b.m4a",
    "c3_11": "./assets/ch03/audio/c3_11.m4a",
    "c3_11b": "./assets/ch03/audio/c3_11b.m4a",
    "c3_12": "./assets/ch03/audio/c3_12.m4a",
    "c3_13": "./assets/ch03/audio/c3_13.m4a",
    "c3_14": "./assets/ch03/audio/c3_14.m4a",
    "c3_15": "./assets/ch03/audio/c3_15.m4a",
    "c3_15b": "./assets/ch03/audio/c3_15b.m4a",
    "c3_16": "./assets/ch03/audio/c3_16.m4a",
    "c3_16__e1_0": "./assets/ch03/audio/c3_16__e1_0.m4a",
    "c3_16__e1_1": "./assets/ch03/audio/c3_16__e1_1.m4a",
    "c3_16__e1_2": "./assets/ch03/audio/c3_16__e1_2.m4a",
    "c3_17": "./assets/ch03/audio/c3_17.m4a",
    "c3_17b": "./assets/ch03/audio/c3_17b.m4a",
    "c3_18": "./assets/ch03/audio/c3_18.m4a",
    "c3_19": "./assets/ch03/audio/c3_19.m4a",
    "c3_19b": "./assets/ch03/audio/c3_19b.m4a",
    "c3_20": "./assets/ch03/audio/c3_20.m4a",
    "c3_21": "./assets/ch03/audio/c3_21.m4a",
    "c3_22": "./assets/ch03/audio/c3_22.m4a",
    "c3_23": "./assets/ch03/audio/c3_23.m4a",
    "c3_23b": "./assets/ch03/audio/c3_23b.m4a",
    "c3_24": "./assets/ch03/audio/c3_24.m4a",
    "c3_25": "./assets/ch03/audio/c3_25.m4a",
    "c3_25b": "./assets/ch03/audio/c3_25b.m4a",
    "c3_26": "./assets/ch03/audio/c3_26.m4a",
    "c3_26b": "./assets/ch03/audio/c3_26b.m4a",
    "c3_27": "./assets/ch03/audio/c3_27.m4a",
    "c3_28": "./assets/ch03/audio/c3_28.m4a",
    "c3_28b": "./assets/ch03/audio/c3_28b.m4a",
    "c3_29": "./assets/ch03/audio/c3_29.m4a",
    "c3_30": "./assets/ch03/audio/c3_30.m4a",
    "c3_30b": "./assets/ch03/audio/c3_30b.m4a",
    "c3_31": "./assets/ch03/audio/c3_31.m4a",
    "c3_31__e1_0": "./assets/ch03/audio/c3_31__e1_0.m4a",
    "c3_31__e1_1": "./assets/ch03/audio/c3_31__e1_1.m4a",
    "c3_31__e1_2": "./assets/ch03/audio/c3_31__e1_2.m4a",
    "c3_32": "./assets/ch03/audio/c3_32.m4a",
    "c3_32b": "./assets/ch03/audio/c3_32b.m4a",
    "c3_33": "./assets/ch03/audio/c3_33.m4a",
    "c3_34": "./assets/ch03/audio/c3_34.m4a",
    "c3_35": "./assets/ch03/audio/c3_35.m4a",
    "c3_36": "./assets/ch03/audio/c3_36.m4a",
    "c3_37": "./assets/ch03/audio/c3_37.m4a",
    "c3_37b": "./assets/ch03/audio/c3_37b.m4a",
    "c3_38": "./assets/ch03/audio/c3_38.m4a",
    "c3_39": "./assets/ch03/audio/c3_39.m4a",
    "c3_39b": "./assets/ch03/audio/c3_39b.m4a",
    "c3_40": "./assets/ch03/audio/c3_40.m4a",
    "c3_40b": "./assets/ch03/audio/c3_40b.m4a",
    "c3_41": "./assets/ch03/audio/c3_41.m4a",
    "c3_41b": "./assets/ch03/audio/c3_41b.m4a",
    "c3_42": "./assets/ch03/audio/c3_42.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_paris_trap",

  RELATION_GRAPH: {
    viewBox: "0 0 440 340",
    nodes: [
      { id: "mercedes", x: 90, y: 74, r: 32, fill: "#122626", stroke: "#3ba89c", strokeWidth: 2, name: "梅塞苔丝", nameSize: 12, nameColor: "#f7f0e2", sub: "17岁孤女", subSize: 9.5, subColor: "#8ce0d5", subOffset: 12 },
      { id: "fernand", x: 352, y: 74, r: 32, fill: "#27141b", stroke: "#a8425c", strokeWidth: 2, name: "费尔南", nameSize: 12, nameColor: "#f7f0e2", sub: "21岁渔夫", subSize: 9.5, subColor: "#eba0b2", subOffset: 12 },
      { id: "edmond", x: 220, y: 165, r: 34, fill: "#1e2a38", stroke: "#d95b5b", strokeWidth: 2.2, name: "爱德蒙", nameSize: 13, nameColor: "#f7f0e2", sub: "19岁大副", subSize: 10, subColor: "#e6c67e", subOffset: 13 },
      { id: "caderousse", x: 92, y: 272, r: 31, fill: "#251c14", stroke: "#d48a42", strokeWidth: 1.8, name: "卡德鲁斯", nameSize: 12, nameColor: "#f4ecdc", sub: "醉酒裁缝", subSize: 10, subColor: "#efb474", subOffset: 12 },
      {
        id: "danglars", x: 350, y: 272, r: 32, fill: "#26181c", stroke: "#6b9e8d", strokeWidth: 2.2, name: "唐格拉尔", nameSize: 12, nameColor: "#f4ecdc", sub: "阴谋主使", subSize: 10, subColor: "#f29ea2", subOffset: 12,
        states: [
          { whenRel: "rel_paris_trap", stroke: "#ff5f67" }
        ]
      }
    ],
    edges: [
      {
        from: "mercedes", to: "edmond", stroke: "#7fd4ad", strokeWidth: 2.2,
        pill: { x: 115, y: 110, w: 80, fill: "#0f1816", stroke: "#7fd4ad", strokeOpacity: 0.55, textColor: "#7fd4ad", fontSize: 10.5, label: "生死相许" }
      },
      {
        from: "mercedes", to: "fernand", stroke: "#6c7a89", strokeWidth: 2, dash: "5 3",
        pill: { x: 162, y: 64, w: 118, fill: "#171612", stroke: "#6c7a89", strokeOpacity: 0.65, textColor: "#9e9482", fontSize: 10, label: "苦恋十年·拒爱" },
        states: [
          { whenRel: "rel_morgion_vow", stroke: "#c8a256", pill: { stroke: "#c8a256", textColor: "#f0d48f", label: "莫尔日翁角铁誓镇服" } }
        ]
      },
      {
        from: "edmond", to: "fernand", stroke: "#805a5c", strokeWidth: 1.8, dash: "5 4",
        pill: { x: 242, y: 110, w: 88, fill: "#1f1114", stroke: "#735558", strokeOpacity: 0.65, textColor: "#9e8b8c", fontSize: 10, label: "情敌暗怨" },
        states: [
          { whenRel: "rel_arbor_trap", stroke: "#e05a60", strokeWidth: 2.4, pill: { stroke: "#e05a60", textColor: "#f4a2a6", label: "按刀碎杯·情敌" } }
        ]
      },
      {
        from: "fernand", to: "danglars", stroke: "#555d66", strokeWidth: 1.8, dash: "6 3",
        pill: { x: 293, y: 163, w: 116, fill: "#1f1114", stroke: "#555", strokeOpacity: 0.7, textColor: "#808892", fontSize: 10, label: "花棚冷眼窥伺" },
        states: [
          { whenRel: "rel_danglars_mastermind", stroke: "#e05a60", strokeWidth: 2.4, pill: { stroke: "#e05a60", textColor: "#f49ea2", label: "斗牛投镖·借刀布局" } }
        ]
      },
      {
        from: "caderousse", to: "danglars", stroke: "#d48a42", strokeWidth: 1.8, dash: "4 4",
        pill: { x: 165, y: 262, w: 112, fill: "#1a1410", stroke: "#d48a42", strokeOpacity: 0.6, textColor: "#efb474", fontSize: 10, label: "拉马尔格酒局推波" }
      },
      {
        from: "edmond", to: "danglars", stroke: "#505b66", strokeWidth: 1.6, dash: "2 4",
        pill: { x: 232, y: 211, w: 106, fill: "#241013", stroke: "#555", strokeOpacity: 0.8, textColor: "#808892", fontSize: 10, label: "嫉恨船长之位" },
        states: [
          { whenRel: "rel_paris_trap", stroke: "#ff5f67", strokeWidth: 2.8, dash: "6 3", pill: { stroke: "#ff5f67", textColor: "#ff9ea3", label: "巴黎密信·绝妙毒计" } }
        ]
      }
    ]
  }
});
