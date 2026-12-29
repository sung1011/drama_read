/* ==========================================================================
   剧读 DramaRead — 《基督山伯爵》第一卷 第九章：订婚之夜
   基于 1846 年英文公版全译本（Project Gutenberg #1184, Chapter 9: The Evening of the Betrothal）
   全章 18 条原子事实 100% 无损覆盖 · 零超前剧透
   ========================================================================== */

window.DRAMA_CHAPTERS = window.DRAMA_CHAPTERS || [];

window.DRAMA_CHAPTERS.push({
  id: "ch09",
  number: 9,
  shortLabel: "第九章",
  title: "订婚之夜",
  fullTitle: "第一卷 第九章：订婚之夜",
  cover: "./assets/ch09/bg_saint_meran_library.webp",
  sizeLabel: "1.6MB",
  summary: "维尔福匆匆重返大林荫道广场圣梅朗府，避开客厅关于“科西嘉食人魔”的戏谑，拉准岳父入书房密嘱刻不容缓抛售七八十万法郎公债，更求萨尔维厄代写直达杜伊勒里宫御前的荐信以独揽首功。返宅暗影中，梅塞苔丝如端坐堂上的法官拦门质问爱人死活；重重关门后的客厅里，维吉尔笔下中箭般的噬心悔恨一度令他几乎签下释放令，却终被贴身男仆推门报车惊断。这一漫长订婚之夜，勒内唯怨陌生囚犯拆散爱人，梅塞苔丝在加泰罗尼亚村枯灯彻夜至黎明，莫雷尔处处碰壁，卡德鲁斯醉对黑加仑白兰地与霍夫曼式鬼影，唯独“耳后夹笔、胸藏墨水瓶”的唐格拉尔安眠入梦；维尔福驰上艾克斯大道奔赴巴黎，而老唐泰斯正焦心欲绝。",
  castPreview: [
    { name: "维尔福", meta: "27岁代理检察官", src: "./assets/ch06/villefort_neutral.webp", border: "#5c7ca8" },
    { name: "圣梅朗侯爵", meta: "62岁老贵族", src: "./assets/ch06/marquis_neutral.webp", border: "#c9a86a" },
    { name: "勒内", meta: "19岁贵族未婚妻", src: "./assets/ch06/renee_neutral.webp", border: "#d69eb8" },
    { name: "梅塞苔丝", meta: "17岁孤女未婚妻", src: "./assets/ch03/mercedes_neutral.webp", border: "#3ba89c" },
    { name: "费尔南", meta: "21岁加泰罗尼亚渔夫", src: "./assets/ch03/fernand_neutral.webp", border: "#a8425c" }
  ],
  nextChapterId: "ch10",
  nextChapterPreview: "第十章《杜伊勒里宫的国王密室》已上线：揣着萨尔维厄的御前荐信，维尔福正沿普罗旺斯艾克斯大道星夜驰向巴黎——杜伊勒里宫拱形高窗的国王密室里，路易十八正伏案批注贺拉斯诗集，浑不知风暴已迫近御前……",
  endingTitle: "第九章终 · 众生不眠夜",
  endingQuote: "“从昨天起，我就一步也没离开过你。”",
  deduceSummary: "看穿一夜众生相：野心吞噬良知，无人再为冤者发声",
  endingPlate: "bg_catalans_dawn_vigil",
  endingCopy: "你刚刚零删减读完了大仲马《基督山伯爵》第九章《订婚之夜》全部 18 处原著关键情节：从圣梅朗府客厅戏问“科西嘉食人魔”、书房急劝侯爵抛售七八十万法郎政府公债并绕开掌玺大臣索求萨尔维厄直通御前荐信，到返宅暗影中梅塞苔丝宛如法官临庭般拦门泣问爱人死活、客厅内维吉尔负箭式锥心悔恨与差一步签下释放令的死寂时刻；再到马车候命倾囊扫金令唐泰斯万劫不复、勒内反怨囚犯拆散良缘、梅塞苔丝在加泰罗尼亚村任油灯枯竭坐至天明而费尔南彻夜跪吻双手，以及莫雷尔四处吃闭门羹、卡德鲁斯枯坐两瓶黑加仑白兰地间直面霍夫曼式幻影、耳后挟笔的唐格拉尔安然入睡、维尔福星夜驰赴巴黎与老唐泰斯焦心欲绝的凄惨对照。",
  endingHighlights: [
    { label: "已收录关键线索", value: "抛售七八十万公债 · 绕开掌玺大臣 · 无人发声的一线生机 · 众生不眠夜" },
    { label: "核心演出与互动", value: "书房密谋勘查 · 两封急函亲检 · 潜台词透视 · 跨章伏笔回收" }
  ],
  defaultStage: "bg_saint_meran_library",
  defaultUnlockedChars: ["villefort", "marquis", "marquise", "renee"],
  defaultUnlockedNotes: ["note_grand_cours"],
  defaultUnlockedRels: [],
  characterOrder: ["villefort", "marquis", "marquise", "renee", "salvieux", "mercedes", "edmond", "fernand", "morrel", "caderousse", "danglars", "father"],
  emotionSets: {
    villefort: [["neutral","沉静"],["stern","决断"],["panic","惊惶"],["charm","温雅"]],
    marquis:   [["neutral","儒雅"],["joy","欣慰"]],
    marquise:  [["neutral","威严"],["stern","冷峻"]],
    renee:     [["neutral","温婉"],["alarmed","惊愕"],["tender","柔情"]],
    mercedes:  [["neutral","沉静"],["firm","凛然"],["tender","凄楚"]],
    fernand:   [["neutral","深沉"],["pleading","凄婉"]]
  },

  ASSETS: {
    villefort_neutral: "./assets/ch06/villefort_neutral.webp",
    villefort_charm: "./assets/ch06/villefort_charm.webp",
    villefort_stern: "./assets/ch06/villefort_stern.webp",
    villefort_panic: "./assets/ch06/villefort_panic.webp",
    marquis_neutral: "./assets/ch06/marquis_neutral.webp",
    marquis_joy: "./assets/ch06/marquis_joy.webp",
    marquise_neutral: "./assets/ch06/marquise_neutral.webp",
    marquise_stern: "./assets/ch06/marquise_stern.webp",
    renee_neutral: "./assets/ch06/renee_neutral.webp",
    renee_tender: "./assets/ch06/renee_tender.webp",
    renee_alarmed: "./assets/ch06/renee_alarmed.webp",
    salvieux_neutral: "./assets/ch06/salvieux_neutral.webp",
    mercedes_neutral: "./assets/ch03/mercedes_neutral.webp",
    mercedes_firm: "./assets/ch03/mercedes_firm.webp",
    mercedes_tender: "./assets/ch03/mercedes_tender.webp",
    fernand_neutral: "./assets/ch03/fernand_neutral.webp",
    fernand_pleading: "./assets/ch03/fernand_pleading.webp",
    bg_saint_meran_library: "./assets/ch09/bg_saint_meran_library.webp",
    cg_mercedes_doorway: "./assets/ch09/cg_mercedes_doorway.webp",
    bg_catalans_dawn_vigil: "./assets/ch09/bg_catalans_dawn_vigil.webp"
  },

  FACT_MANIFEST: [
    { id: "F09_01", act: 1, mode: "主线", label: "重返大林荫道广场客厅与“砍头官、布鲁图斯”戏谑", detail: "维尔福匆匆赶回大林荫道广场（Place du Grand Cours）圣梅朗夫人宅邸，宾客正喝咖啡；勒内与众人焦急等候，一进门便响起“砍头官、国家卫士、保王党、布鲁图斯”的满堂惊呼。" },
    { id: "F09_02", act: 1, mode: "主线", label: "戏问“恐怖统治、科西嘉食人魔”与告别数日震动勒内", detail: "宾客接连戏问是否面临新恐怖统治、科西嘉食人魔是否逃出笼子；维尔福向侯爵夫人致歉求见侯爵私谈，并坦言事关重大须告辞数日，令勒内掩饰不住震动失声惊呼。" },
    { id: "F09_03", act: 1, mode: "主线", label: "托辞“朋友今晚赴巴黎”与挽臂移步书房", detail: "面对侯爵夫人追问去向，维尔福以公务机密搪塞，却话里有话称“有位朋友今晚动身赴巴黎，可代办嘱托”，令宾客面面相觑；侯爵随即挽其手臂步入书房私谈。" },
    { id: "F09_04", act: 2, mode: "主线+勘查", label: "七八十万法郎政府公债与“刻不容缓全部抛售”", detail: "书房内维尔福直言必须立刻亲赴巴黎，询问侯爵有无田产；听闻全部家产七八十万法郎皆购政府公债，急催立刻写信给证券经纪人按市价全部抛售，否则血本无归、甚至现在赶去都恐太迟。" },
    { id: "F09_05", act: 2, mode: "主线+证物", label: "收下抛售急函、索求萨尔维厄直通御前荐信", detail: "侯爵立刻写就致经纪人抛售指令交维尔福收进皮夹；维尔福又索第二封信——请萨尔维厄伯爵代笔致国王陛下，助他在杜伊勒里宫免去层层呈请觐见的繁文缛节直达御前。" },
    { id: "F09_06", act: 2, mode: "选择+主线+证物", label: "拒找掌玺大臣分功：“第一个到杜伊勒里宫，前程就稳了”", detail: "侯爵提议找昼夜有权入宫的掌玺大臣；维尔福断然拒绝分润发现之功，露骨指出掌玺大臣必将自己按在幕后独吞荣耀，“只要第一个赶到杜伊勒里宫，锦绣前程就彻底稳了”。" },
    { id: "F09_07", act: 2, mode: "主线+勘查", label: "一刻钟启程、车停门候与摇铃唤萨尔维厄", detail: "维尔福定于一刻钟内上路，岳父嘱其把马车停在门口候着并称母女自会等候当面道别；侯爵摇铃命仆人请萨尔维厄伯爵入书房拟信，维尔福匆匆返家整装。" },
    { id: "F09_08", act: 3, mode: "主线", label: "怕惹全城恐慌放缓步速与暗影中守候的梅塞苔丝", detail: "维尔福离府疾行，转念想到代理检察官当街狂奔足以引发全城恐慌遂放缓步速；刚抵自家门前，便见暗影中一道人影守候——竟是打听不到爱人音讯、趁夜悄悄寻来的梅塞苔丝。" },
    { id: "F09_09", act: 3, mode: "主线", label: "一眼认出未婚妻：她宛如法官，他反成受审罪犯", detail: "维尔福凭爱德蒙先前所提一眼认出梅塞苔丝，惊叹其出众容貌与凛然高贵气度；面对她开口追问未婚夫遭遇，维尔福竟恍惚觉得她是端坐堂上的法官，自己反倒成了受审的罪犯。" },
    { id: "F09_10", act: 3, mode: "主线", label: "诬称“十恶不赦大罪犯”、泣问死活与重门拒痛", detail: "维尔福生硬诬称爱德蒙是“十恶不赦的大罪犯”爱莫能助；梅塞苔丝泪如雨下拦路哀求“至少告诉我他在哪儿，好让我知道他是死是活”，维尔福冷答“我不知道，他已不在我手里”，推开她闪进屋中重重关门。" },
    { id: "F09_11", act: 4, mode: "主线", label: "维吉尔负箭式悔恨：从法官沦为刽子手的缓慢噬心之痛", detail: "关门驱不散悔恨——恰如维吉尔笔下中箭负伤的英雄带箭入室，维尔福回到客厅近乎哽咽跌坐椅中；平生首次尝到缓慢加剧直至临终的煎熬，眼前浮现牵着未婚妻的无辜牺牲品，自知此案自己并非法官而是刽子手。" },
    { id: "F09_12", act: 4, mode: "选择+主线", label: "永不愈合的创伤与“只要一声求情便签释放令”的死寂一刻", detail: "心口这道永不愈合的伤口令他战栗；倘若此刻勒内甜声求情，或梅塞苔丝推门哀求“看在上帝份上把未婚夫还给我”，他冰冷颤抖的手定会当场签下释放令——可满室死寂无人发声。" },
    { id: "F09_13", act: 4, mode: "主线", label: "男仆报马车候命、倾囊扫金币与唐泰斯万劫不复", detail: "推门打破死寂的唯有贴身男仆禀报旅行马车已备妥；维尔福猛然弹起，将书桌抽屉里的金币倾囊倒进衣袋，按额含糊低语片刻，披上仆人搭上的披风跃进马车直驱圣梅朗府——薄命的唐泰斯就此万劫不复。" },
    { id: "F09_14", act: 5, mode: "主线", label: "重返圣梅朗府：勒内不仅未再求情，反倒憎恨那个陌生囚犯", detail: "重返圣梅朗府见母女候别，维尔福一惊生怕勒内再替唐泰斯求情；殊不知深爱他的勒内悲伤全系于新婚前夕的未知离别，不仅未再替人求情，反倒打心底憎恨那个因犯罪拆散她与爱人的陌生囚犯。" },
    { id: "F09_15", act: 5, mode: "主线", label: "洛日街遇费尔南、枯灯彻夜跪吻双手至黎明", detail: "梅塞苔丝在洛日街（Rue de la Loge）拐角遇费尔南，随其返加泰罗尼亚村绝望扑倒卧榻；费尔南跪在身旁遍吻其手她却麻木无觉，任油灯油尽熄灭、黎明破晓皆盲目不见，眼中唯有爱德蒙；良久方觉费尔南仍在，他凄楚答“从昨天起，我就一步也没离开过你”。" },
    { id: "F09_16", act: 6, mode: "主线", label: "莫雷尔四处奔走碰壁：“波拿巴密探”风声下回天乏术", detail: "莫雷尔不甘放弃，打听到爱德蒙入狱后奔走拜访全城友人与权贵名流，无奈“波拿巴党派密探”风声已传遍马赛且无人信拿破仑能重登帝位，处处碰壁后绝望归家，叹事态严重已回天乏术。" },
    { id: "F09_17", act: 6, mode: "主线", label: "卡德鲁斯反锁狂饮两瓶黑加仑白兰地与霍夫曼式残烛鬼影", detail: "卡德鲁斯反锁屋中守着两瓶黑加仑白兰地企图借酒忘忧，却醉得无力再买酒偏偏忘不掉白日事；双肘支桌呆坐两只空瓶间，看久未剪芯的残烛晕里狂舞着宛若霍夫曼潘趣酒书页上漆黑怪诞的幻影。" },
    { id: "F09_18", act: 6, mode: "主线+推理", label: "耳后挟笔的唐格拉尔安眠、艾克斯大道驰京与老唐泰斯急欲垂危", detail: "唯独唐格拉尔志得意满——他天生耳后夹着鹅毛笔、胸口跳动着墨水瓶，视人命不如账本数字，既除仇敌又稳坐法老号，照常按点安眠；维尔福收下萨尔维厄荐信吻别圣梅朗一家，沿艾克斯大道（Aix road）星夜驰往巴黎；老唐泰斯则焦心如焚几乎急死，浑不知爱子境遇。" }
  ],

  ENTITIES: {
    villefort: {
      kind: "char", name: "热拉尔·德·维尔福", en: "Gérard de Villefort",
      tier: "核心人物 · 代理国王检察官", meta: "男 · 27岁 · 马赛代理国王检察官",
      portrait: "villefort_neutral", aliases: ["热拉尔·德·维尔福", "德·维尔福先生", "代理国王检察官", "代理检察官", "维尔福"],
      bioByAct: [
        { minAct: 1, bio: "27岁的马赛代理国王检察官。烧毁密信并处置完爱德蒙后匆匆赶回大林荫道广场圣梅朗府，在宾客调侃声中冷峻宣布须离别数日，邀准岳父移步书房密谈。", rel: "怀揣惊天机密、急于借祸发迹的27岁年轻司法官" },
        { minAct: 2, bio: "书房内先劝圣梅朗侯爵火速抛售七八十万法郎政府公债，又断然拒绝借掌玺大臣入宫以免被分走首功，执意索求萨尔维厄直通御前的荐信抢先抵达杜伊勒里宫。", rel: "精明护岳家财、独揽首功野心毕露的政客" },
        { minAct: 3, bio: "返家门前骤遇暗夜独自探问未婚夫死活的梅塞苔丝，在其凛然气度前竟恍惚觉得对方才是法官、自己成了受审罪犯；仍铁石心肠诬爱德蒙为大罪犯并重重闭门。", rel: "面对无辜者未婚妻心虚失措却仍狠心闭门的冷血官员" },
        { minAct: 4, bio: "客厅内平生首次尝到维吉尔负箭般的锥心悔恨，深知此案自己并非法官而是刽子手；曾有一瞬只要有人发声求情便会签下释放令，却被男仆催车惊断，倾囊扫走金币踏上不归路。", rel: "良知闪现一瞬却终为野心与马车声淹没的刽子手" },
        { minAct: 6, bio: "接过萨尔维厄写就的御前荐信，拥别勒内、吻别侯爵夫人手背并与侯爵握手，随即沿着普罗旺斯艾克斯大道星夜驰往巴黎。", rel: "踏着爱德蒙尸骨星夜奔赴巴黎攀龙附凤的野心家" }
      ]
    },
    marquis: {
      kind: "char", name: "圣梅朗侯爵", en: "Marquis de Saint-Méran",
      tier: "主要人物 · 维尔福准岳父", meta: "男 · 62岁 · 波旁旧贵族",
      portrait: "marquis_neutral", aliases: ["圣梅朗侯爵", "侯爵大人", "侯爵"],
      bioByAct: [
        { minAct: 1, bio: "六十二岁的波旁老贵族，一眼察觉准女婿维尔福重返客厅时眉宇间笼罩的阴云，立刻挽臂随其移步书房密谈。", rel: "敏锐察觉异状、器重女婿的准岳父" },
        { minAct: 2, bio: "全部七八十万法郎家产尽数押在政府公债上；闻维尔福预警即刻提笔致函经纪人按市价抛售，并应女婿所请摇铃请老友萨尔维厄伯爵代写直达杜伊勒里宫御前的荐信。", rel: "深信女婿政治嗅觉、倾力助其直通御前的豪门长辈" }
      ]
    },
    marquise: {
      kind: "char", name: "圣梅朗侯爵夫人", en: "Madame de Saint-Méran",
      tier: "主要人物 · 维尔福准岳母", meta: "女 · 50岁 · 马赛保王派贵妇",
      portrait: "marquise_neutral", aliases: ["圣梅朗夫人", "圣梅朗侯爵夫人", "侯爵夫人"],
      bioByAct: [
        { minAct: 1, bio: "大林荫道广场府邸女主人，听闻维尔福突告离席数日当即肃容追问其去向。", rel: "威严持家、敏锐追问准女婿动向的保王派贵妇" },
        { minAct: 5, bio: "按侯爵所允与独女勒内在客厅等候维尔福归来，接受他临行吻手道别。", rel: "在客厅送别星夜赴京准女婿的豪门主母" }
      ]
    },
    edmond: {
      kind: "char", name: "爱德蒙·唐泰斯", en: "Edmond Dantès",
      tier: "无辜囚徒 · 命运牺牲品", meta: "男 · 19岁 · 法老号大副（身陷伊夫堡）",
      portrait: null, badge: "⚓", aliases: ["爱德蒙·唐泰斯", "爱德蒙", "唐泰斯"],
      bioByAct: [
        { minAct: 1, bio: "十九岁的法老号大副，因厄尔巴岛密信牵涉诺瓦蒂埃而被维尔福秘密押送至伊夫堡；此刻马赛城中的亲友皆不知其确切下落。", rel: "被无情牺牲、与马赛亲友彻底隔绝的十九岁囚徒" },
        { minAct: 4, bio: "维尔福客厅一瞬动摇之际，只要有一声求情，他本可当场获签释放令；却在满室死寂与贴身男仆推门报车之间错失了最后一线生机。", rel: "差一声求情便错失最后生机的无辜牺牲品" },
        { minAct: 6, bio: "这一夜里，梅塞苔丝枯灯熬至天明唯念其名，莫雷尔四处碰壁无力营救，老唐泰斯焦心欲绝——唯有读者清楚他已沉入伊夫堡漆黑地牢。", rel: "牵动整座马赛长夜悲欢却已坠入深渊的年轻人" }
      ]
    },
    renee: {
      kind: "char", name: "勒内·德·圣梅朗", en: "Renée de Saint-Méran",
      tier: "主要人物 · 维尔福未婚妻", meta: "女 · 19岁 · 圣梅朗侯爵独女",
      portrait: "renee_neutral", aliases: ["勒内小姐", "圣梅朗小姐", "勒内"],
      bioByAct: [
        { minAct: 1, bio: "在客厅与众宾客焦急等候未婚夫归来，突闻维尔福在大喜之日不得不告辞数日，掩饰不住满腔震动脱口惊呼。", rel: "满心牵挂未婚夫突然远行的贵族少女" },
        { minAct: 5, bio: "先前曾合十替陌生被告求情的慈悲小姐，此刻因深爱维尔福且痛惜婚前骤别、归期难料，不仅未再替唐泰斯求情，反倒打心底憎恨起那个因犯罪拆散二人的陌生囚犯。", rel: "被离愁占据心房、无意间断送爱德蒙最后生机的未婚妻" }
      ]
    },
    salvieux: {
      kind: "char", name: "萨尔维厄伯爵", en: "Comte de Salvieux",
      tier: "宫廷桥梁 · 王弟侍从官", meta: "男 · 55岁 · 阿图瓦伯爵侍从官",
      portrait: "salvieux_neutral", aliases: ["萨尔维厄伯爵", "萨尔维厄先生", "萨尔维厄"],
      bioByAct: [
        { minAct: 2, bio: "圣梅朗侯爵老友、王弟阿图瓦伯爵侍从官。应侯爵摇铃相召入书房，替维尔福写就一封免去层层繁文缛节、直达杜伊勒里宫国王御前的关键荐信。", rel: "替维尔福打通杜伊勒里宫直达御前通道的宫廷老友" }
      ]
    },
    mercedes: {
      kind: "char", name: "梅塞苔丝", en: "Mercédès",
      tier: "核心人物 · 爱德蒙未婚妻", meta: "女 · 17岁 · 加泰罗尼亚村孤女",
      portrait: "mercedes_neutral", aliases: ["梅塞苔丝"],
      bioByAct: [
        { minAct: 3, bio: "迟迟打听不到未婚夫半点音讯，趁夜悄悄独自守候在维尔福宅邸暗影里；她凛然高贵的气度令代理检察官恍若面对端坐堂上的法官，最终却只换来一声冷漠的“大罪犯”与紧闭大门。", rel: "暗夜孤身拦门泣问爱人死活的刚毅少女" },
        { minAct: 5, bio: "在洛日街拐角遇费尔南并随其返回加泰罗尼亚村，绝望扑倒卧榻彻夜未眠——油灯耗尽灯油熄灭、黎明破晓皆茫然无觉，任费尔南跪吻双手亦毫无知觉，眼中唯有爱德蒙一人。", rel: "枯灯彻夜至天明、悲痛失明的痴情未婚妻" }
      ]
    },
    fernand: {
      kind: "char", name: "费尔南·蒙代戈", en: "Fernand Mondego",
      tier: "核心人物 · 加泰罗尼亚渔夫", meta: "男 · 21岁 · 梅塞苔丝表哥",
      portrait: "fernand_neutral", aliases: ["费尔南"],
      bioByAct: [
        { minAct: 5, bio: "在洛日街拐角接住绝望的梅塞苔丝并护送回加泰罗尼亚村，整夜跪伏在卧榻旁一遍遍亲吻她麻木的双手，直至油灯熄灭、天色破晓，始终一步未离。", rel: "暗藏投信隐秘、却彻夜跪守表妹身畔的偏执爱慕者" }
      ]
    },
    morrel: {
      kind: "char", name: "皮埃尔·莫雷尔", en: "Monsieur Morrel",
      tier: "主要人物 · 法老号船东", meta: "男 · 48岁 · 马赛船东",
      portrait: null, badge: "⚓", aliases: ["莫雷尔先生", "莫雷尔"],
      bioByAct: [
        { minAct: 6, bio: "打听到爱德蒙入狱后绝不轻言放弃，连夜奔走拜访全城所有友人与权贵名流；无奈“波拿巴党派密探”风声已满城皆知、人人避之不及，处处吃闭门羹后只能绝望归家。", rel: "倾力奔走营救却处处碰壁的仁厚船东" }
      ]
    },
    caderousse: {
      kind: "char", name: "加斯帕尔·卡德鲁斯", en: "Gaspard Caderousse",
      tier: "主要人物 · 裁缝邻居", meta: "男 · 26岁 · 梅扬林荫道裁缝",
      portrait: null, badge: "🍷", aliases: ["卡德鲁斯"],
      bioByAct: [
        { minAct: 6, bio: "坐立难安却不敢营救朋友，把自己反锁在屋里灌下两瓶黑加仑白兰地企图忘忧；结果醉得买不了酒却偏偏忘不掉白日罪孽，呆坐两只空瓶间在未剪芯残烛光里看见霍夫曼式漆黑鬼影。", rel: "畏罪酗酒、深陷良心鬼影折磨的懦弱见证者" }
      ]
    },
    danglars: {
      kind: "char", name: "唐格拉尔", en: "Danglars",
      tier: "主要人物 · 法老号暂代船长", meta: "男 · 26岁 · 原随船会计",
      portrait: null, badge: "✒", aliases: ["唐格拉尔"],
      bioByAct: [
        { minAct: 6, bio: "整个订婚之夜唯独志得意满、欢欣雀跃之人——他天生耳后夹着鹅毛笔、胸口跳动着一只墨水瓶，万物皆是乘法减法，既除掉眼中钉又坐稳法老号，按点上床安然甜睡。", rel: "毫无愧疚、把人命折算成私欲数字的冷血赢家" }
      ]
    },
    father: {
      kind: "char", name: "路易·唐泰斯", en: "Old Dantès",
      tier: "主要人物 · 爱德蒙之父", meta: "男 · 64岁 · 梅扬林荫道老人",
      portrait: null, badge: "🕯", aliases: ["老唐泰斯"],
      bioByAct: [
        { minAct: 6, bio: "在订婚之夜的漫长煎熬中焦心如焚、几乎要急死了，满心渴望知道独子爱德蒙究竟下落何方，却对儿子的真实遭遇一无所知。", rel: "在漫漫长夜里焦心欲绝的孤苦老父" }
      ]
    },
    corsican_ogre: {
      kind: "lore", name: "保王沙龙隐喻与政局暗语", en: "Royalist Salon Allusions",
      tier: "1815年复辟政治话语", meta: "布鲁图斯 · 恐怖统治 · 科西嘉食人魔",
      portrait: null, badge: "👑", aliases: ["布鲁图斯", "恐怖统治", "科西嘉食人魔", "大林荫道广场"],
      bioByAct: [
        { minAct: 1, bio: "大林荫道广场圣梅朗府客厅里，保王派贵族们惯用古罗马大义灭亲的“布鲁图斯”、大革命“恐怖统治”与贬称流放拿破仑的“科西嘉食人魔”调侃时局——谁料一句玩笑竟一语成谶。", rel: "看似轻佻却暗合惊天危机的话语暗语" }
      ]
    },
    tuileries_funds: {
      kind: "lore", name: "波旁政经与王宫枢纽", en: "Bourbon Finances & Tuileries",
      tier: "1815年政经与宫廷制度", meta: "政府公债 · 掌玺大臣 · 杜伊勒里宫",
      portrait: null, badge: "🏛", aliases: ["政府公债", "证券经纪人", "掌玺大臣", "杜伊勒里宫", "艾克斯大道"],
      bioByAct: [
        { minAct: 2, bio: "1815年波旁复辟政府发行的国债（funds）行市与政权安危紧密捆绑；而掌玺大臣兼司法部长虽享有昼夜进出巴黎杜伊勒里宫的特权，维尔福却执意绕开顶头上司，借萨尔维厄荐信抢先直达御前独揽首功。", rel: "维尔福保岳家巨资与博取御前首功的双重棋局" },
        { minAct: 6, bio: "怀揣萨尔维厄伯爵写就的御前荐信辞别圣梅朗一家后，维尔福的旅行马车立刻沿着通往巴黎的普罗旺斯艾克斯大道（Aix road）星夜疾驰。", rel: "通往巴黎杜伊勒里宫的星夜驰道" }
      ]
    },
    virgil_hoffmann: {
      kind: "lore", name: "1815年马赛长夜典故与街巷", en: "Marseilles Night Allusions & Landmarks",
      tier: "古典文学与马赛实景", meta: "古典隐喻 · 马赛老城街巷",
      portrait: null, badge: "📜", aliases: ["维吉尔", "洛日街", "黑加仑白兰地", "霍夫曼", "法老号"],
      bioByAct: [
        { minAct: 4, bio: "古罗马诗人维吉尔（Virgil）笔下中箭负伤的英雄逃奔时仍带着箭镞——大仲马以此映照维尔福重重关门也关不住的噬心悔恨。", rel: "映照维尔福平生初尝悔恨的古典喻象" },
        { minAct: 5, bio: "洛日街（Rue de la Loge）是马赛老城通往海港的重要街道；绝望离开维尔福门前的梅塞苔丝正是在此街拐角撞见了费尔南，随其返回加泰罗尼亚村。", rel: "梅塞苔丝绝望返村途经的马赛老城街角" },
        { minAct: 6, bio: "同一长夜里，卡德鲁斯反锁屋中灌下两瓶黑加仑白兰地，在残烛晕里望见德国浪漫派作家霍夫曼（Hoffmann）笔下洒满潘趣酒书页般的漆黑怪诞幻影；唯有唐格拉尔稳坐法老号安然甜睡。", rel: "勾勒订婚之夜畏罪与冷酷众生相的文学注脚" }
      ]
    }
  },

  EMOTION_LABELS: {
    neutral: "沉静", stern: "决断", panic: "惊惶", charm: "温雅",
    joy: "欣慰", alarmed: "惊愕", tender: "柔情", firm: "凛然", pleading: "凄婉"
  },

  SPEAKERS: {
    narrator: {
      name: "全知旁白", role: "独立叙事声优 · 1815年马赛长夜", tier: "独立旁白",
      gender: "male", age: "沉稳中低音", ring: "ring-narrator", entityId: null,
      defaultPitch: 0.94, defaultRate: 0.96,
      voiceNote: "整书唯一独立旁白音色，以冷峻深沉的长夜群像笔调纵览马赛众生相"
    },
    villefort: {
      name: "热拉尔·德·维尔福", role: "27岁 · 马赛代理国王检察官", tier: "专属声优",
      gender: "male", age: "清冷儒雅野心男声", ring: "ring-narrator", ringColor: "#5c7ca8", entityId: "villefort",
      defaultPitch: 1.02, defaultRate: 0.96,
      sampleLine: "只要我第一个抢先赶到杜伊勒里宫，我的锦绣前程就彻底稳了！",
      voiceNote: "沿用第六、七章固定声线，兼顾书房急切算计、门前冷酷强硬与客厅短暂悔颤"
    },
    marquis: {
      name: "圣梅朗侯爵", role: "62岁 · 波旁旧贵族", tier: "专属声优",
      gender: "male", age: "儒雅威严老贵族男声", ring: "ring-morrel", ringColor: "#c9a86a", entityId: "marquis",
      defaultPitch: 0.82, defaultRate: 0.90,
      sampleLine: "我的全部家产都买成了政府公债，足有七八十万法郎。",
      voiceNote: "沿用第六章固定声线，稳重惊觉"
    },
    marquise: {
      name: "圣梅朗侯爵夫人", role: "50岁 · 保王派贵妇", tier: "专属声优",
      gender: "female", age: "威严凛冽贵妇女声", ring: "ring-fernand", ringColor: "#9c5578", entityId: "marquise",
      defaultPitch: 0.92, defaultRate: 0.90,
      sampleLine: "那么，您究竟要去哪里？",
      voiceNote: "沿用第六章固定声线，高傲持重"
    },
    renee: {
      name: "勒内·德·圣梅朗", role: "19岁 · 圣梅朗侯爵独女", tier: "专属声优",
      gender: "female", age: "温婉清脆少女女声", ring: "ring-mercedes", ringColor: "#d69eb8", entityId: "renee",
      defaultPitch: 1.18, defaultRate: 0.94,
      sampleLine: "您要离开我们？",
      voiceNote: "沿用第六章固定声线，娇柔惊惶"
    },
    mercedes: {
      name: "梅塞苔丝", role: "17岁 · 加泰罗尼亚孤女", tier: "专属声优",
      gender: "female", age: "沉静刚毅地中海少女声", ring: "ring-mercedes", ringColor: "#3ba89c", entityId: "mercedes",
      defaultPitch: 1.14, defaultRate: 0.98,
      sampleLine: "可您至少告诉我他在哪儿吧，好让我知道他究竟是死是活！",
      voiceNote: "沿用第三、五章固定声线，哀恸却凛然不可犯"
    },
    fernand: {
      name: "费尔南·蒙代戈", role: "21岁 · 加泰罗尼亚渔夫", tier: "专属声优",
      gender: "male", age: "低沉压抑青年男声", ring: "ring-fernand", ringColor: "#a8425c", entityId: "fernand",
      defaultPitch: 0.90, defaultRate: 1.02,
      sampleLine: "从昨天起，我就一步也没离开过你。",
      voiceNote: "沿用第三、四、五章固定声线，凄楚深沉"
    }
  },

  STAGE_ANCHORS: {
    bg_saint_meran_library: {
      chars: {
        villefort: { x: 22, y: 56, w: 34, h: 48, label: "俯身密嘱抛售公债的维尔福" },
        marquis:   { x: 58, y: 65, w: 38, h: 42, label: "执笔急写卖单的圣梅朗侯爵" },
        salvieux:  { x: 85, y: 60, w: 24, h: 52, label: "应召步入书房的萨尔维厄伯爵" }
      },
      props: [
        { id: "sell_order", x: 48, y: 80, w: 28, h: 14, label: "致经纪人的七八十万公债抛售函", keywords: ["公债", "七八十万", "经纪人", "抛售", "卖掉", "地产", "皮夹"] },
        { id: "candlestick", x: 22, y: 74, w: 18, h: 20, label: "书案三头银烛台", keywords: ["书房", "一刻钟", "马车", "道别", "勒内", "侯爵夫人"] },
        { id: "salon_guests", x: 84, y: 36, w: 22, h: 26, label: "客厅喝咖啡议政的宾客群", keywords: ["客厅", "咖啡", "砍头官", "布鲁图斯", "恐怖统治", "科西嘉食人魔", "大林荫道", "宾客"] },
        { id: "sealed_letter", x: 16, y: 69, w: 14, h: 10, label: "维尔福怀中皮夹与直通御前荐信", keywords: ["国王", "杜伊勒里", "掌玺大臣", "萨尔维厄", "荐信", "巴黎", "前程"] }
      ]
    },
    cg_mercedes_doorway: {
      chars: {
        mercedes:  { x: 37, y: 64, w: 30, h: 50, label: "暗夜拦门宛如法官的梅塞苔丝" },
        villefort: { x: 69, y: 63, w: 34, h: 56, label: "握住门把欲躲避剧痛的维尔福" }
      },
      props: [
        { id: "post_carriage", x: 10, y: 52, w: 18, h: 14, label: "街角套好候命的巴黎旅行马车", keywords: ["马车", "车夫", "金币", "抽屉", "披风", "艾克斯大道", "巴黎"] },
        { id: "street_lantern", x: 42, y: 26, w: 14, h: 16, label: "门前暗影中的昏黄街灯", keywords: ["暗影", "狂奔", "恐慌", "法官", "罪犯", "大罪犯", "死活", "关门"] },
        { id: "valet_doorway", x: 85, y: 57, w: 14, h: 32, label: "门内打破死寂的贴身男仆与客厅", keywords: ["男仆", "维吉尔", "悔恨", "刽子手", "伤口", "释放令", "死寂", "客厅"] }
      ]
    },
    bg_catalans_dawn_vigil: {
      chars: {
        fernand:  { x: 31, y: 70, w: 42, h: 46, label: "彻夜跪吻双手的费尔南" },
        mercedes: { x: 64, y: 64, w: 48, h: 56, label: "扑榻枯灯至天明的梅塞苔丝" }
      },
      props: [
        { id: "dying_lamp", x: 8, y: 46, w: 14, h: 18, label: "油尽熄灭的桌边油灯", keywords: ["油灯", "熄灭", "残烛", "黑加仑白兰地", "卡德鲁斯", "霍夫曼", "唐格拉尔", "墨水瓶", "鹅毛笔"] },
        { id: "aix_road_carriage", x: 32, y: 38, w: 24, h: 16, label: "远方艾克斯大道驰赴巴黎的驿车", keywords: ["艾克斯大道", "巴黎", "维尔福", "萨尔维厄", "勒内", "侯爵"] },
        { id: "dawn_window", x: 34, y: 28, w: 34, h: 36, label: "黎明破晓的加泰罗尼亚木窗", keywords: ["黎明", "破晓", "洛日街", "加泰罗尼亚", "莫雷尔", "闭门羹", "老唐泰斯", "爱德蒙"] }
      ]
    }
  },

  ACTS: [
    { id: 1, label: "第一幕", title: "重返客厅 · 科西嘉食人魔" },
    { id: 2, label: "第二幕", title: "书房密嘱 · 公债与御前信" },
    { id: 3, label: "第三幕", title: "暗夜门前 · 梅塞苔丝临庭" },
    { id: 4, label: "第四幕", title: "维吉尔之箭 · 一线生机断" },
    { id: 5, label: "第五幕", title: "勒内生怨 · 枯灯彻夜破晓" },
    { id: 6, label: "第六幕", title: "众生不眠夜 · 驰赴巴黎道" }
  ],

  SCRIPT: [
    /* ==================== ACT 1: 重返圣梅朗府客厅、宾客戏谑与邀岳父入书房 ==================== */
    {
      id: "c9_01", act: 1, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 大林荫道广场圣梅朗府", pov: "全知马赛",
      timeCut: {
        label: "1815.2.25 深夜 · 同刻异地",
        note: "当夜航渡船将爱德蒙押向伊夫堡黑岩之时，维尔福正重返灯光璀璨的圣梅朗府"
      },
      speaker: "narrator", emotion: "neutral", tone: "满座宾客正喝咖啡，一进门惊呼四起",
      text: "维尔福赶回大林荫道广场圣梅朗府，客厅宾客正喝咖啡，勒内焦急等候，众人齐呼“砍头官、布鲁图斯”！",
      covers: ["F09_01"], sourceIdx: 0
    },
    {
      id: "c9_02", act: 1, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 客厅戏谑一语成谶", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "满堂贵族轻佻玩笑，偏偏戳中惊天危机",
      text: "宾客接连戏问：“国家卫士、保王党，难道要来新恐怖统治？还是科西嘉食人魔逃出笼子了？”",
      callback: {
        fromLabel: "呼应 · 第六章第2幕",
        title: "席间贵族们对“科西嘉人”的刻骨憎恶",
        quote: "“拿破仑竟是平等象征？那您把罗伯斯庇尔称作什么？别把后者的头衔安在那科西嘉人头上！”",
        note: "第六章席间众人还把拿破仑贬称作遥远孤岛上的“科西嘉人”，此刻一句戏问“科西嘉食人魔是否逃出笼子”，竟无意间戳破了维尔福怀里最致命的秘密。"
      },
      covers: ["F09_01", "F09_02"], sourceIdx: 0
    },
    {
      id: "c9_03", act: 1, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 请岳父私谈", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "眉宇笼罩阴云，径直走向准岳母",
      text: "侯爵夫人，方才失礼离席还望海涵。不知侯爵大人能否赏光，与我私下谈几句？",
      covers: ["F09_02"], sourceIdx: 0
    },
    {
      id: "c9_04", act: 1, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 察觉眉宇阴云", pov: "侯爵视角",
      speaker: "marquis", emotion: "neutral", tone: "敏锐读出凝重神色，出声询问",
      text: "啊，看来真是件非同小可的大事？",
      covers: ["F09_02"], sourceIdx: 0
    },
    {
      id: "c9_05", act: 1, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 骤然告辞数日", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "语调郑重，转眸望向震动的未婚妻",
      text: "事关重大，我不得不向诸位告辞几天——勒内，您自己便可想见此事有多紧要了。",
      covers: ["F09_02"], sourceIdx: 0
    },
    {
      id: "c9_06", act: 1, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 佳人惊呼", pov: "勒内视角",
      speaker: "renee", emotion: "alarmed", tone: "猝闻订婚夜别离，掩饰不住内心震动",
      text: "您要离开我们？！",
      covers: ["F09_02"], sourceIdx: 0
    },
    {
      id: "c9_07", act: 1, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 准岳母追问", pov: "侯爵夫人视角",
      speaker: "marquise", emotion: "stern", tone: "维尔福叹称非走不可，贵妇肃容追问",
      text: "唉，您非走不可？那么，您究竟要去哪里？",
      covers: ["F09_02", "F09_03"], sourceIdx: 0
    },
    {
      id: "c9_08", act: 1, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 公务机密与巴黎暗语", pov: "维尔福视角",
      speaker: "villefort", emotion: "charm", tone: "滴水不漏却话里有话，引得满座面面相觑",
      text: "夫人，这属公务机密；但诸位若有事托人带去巴黎，我有位朋友今晚动身赴京，定当乐意效劳。",
      covers: ["F09_03"], sourceIdx: 0
    },
    {
      id: "c9_09", act: 1, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 挽臂步入书房", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "宾客面面相觑，翁婿二人避席入书房",
      text: "宾客们闻言面面相觑；应维尔福所请，侯爵挽起他的手臂离开客厅，步入静谧书房。",
      covers: ["F09_03"], sourceIdx: 0
    },

    /* ==================== ACT 2: 抛售七八十万公债、绕开掌玺大臣索求萨尔维厄御前荐信 ==================== */
    {
      id: "c9_10", act: 2, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 书房直言赴京", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "刚避开旁人，开门见山追问岳父资产",
      text: "一桩极其重大的变故迫使我必须立刻亲赴巴黎。冒昧请问侯爵大人——您名下可购有地产田产？",
      covers: ["F09_04"], sourceIdx: 1
    },
    {
      id: "c9_11", act: 2, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 七八十万法郎公债", pov: "侯爵视角",
      speaker: "marquis", emotion: "neutral", tone: "不解其意，如实相告全部身家",
      text: "我的全部家产都买成了政府公债，足有七八十万法郎。",
      covers: ["F09_04"], sourceIdx: 1
    },
    {
      id: "c9_12", act: 2, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 刻不容缓全部抛售", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "压低嗓音，急如星火厉声叮嘱",
      text: "那就赶紧卖掉——全都卖掉，否则血本无归！立刻写信给您的证券经纪人，说不定眼下赶去都已太迟！",
      covers: ["F09_04"], sourceIdx: 1
    },
    {
      id: "c9_13", act: 2, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 提笔立写抛售急函", pov: "侯爵视角",
      speaker: "marquis", emotion: "neutral", tone: "脸色骤变，立刻坐案执笔按市价悉数抛售",
      text: "天哪，当真如此严重！那咱们一秒也不能耽搁——我这就写信命经纪人按市价全部卖出！",
      covers: ["F09_04", "F09_05"], sourceIdx: 1
    },
    {
      id: "c9_14", act: 2, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 第二封直通御前荐信", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "将卖单收进皮夹，图穷匕见索求第二封信",
      text: "现在我还需要另一封写给国王陛下的信！请萨尔维厄先生代笔，免去层层觐见繁文缛节直达御前！",
      covers: ["F09_05"], sourceIdx: 1,
      unlockChars: ["salvieux"]
    },
    {
      id: "c9_15", act: 2, type: "ECHO_CHOICE", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 掌玺大臣抑或直通御前", pov: "侯爵视角",
      speaker: "marquis", emotion: "neutral", tone: "本能提议循司法体系直找掌玺大臣引见",
      text: "我可不敢贸然上书陛下。您何不直接找掌玺大臣？他昼夜有权进出杜伊勒里宫，随时能替您引见陛下呀！",
      covers: ["F09_06"], sourceIdx: 1,
      choice: {
        eyebrow: "命运回响 · 循章禀报抑或独揽首功",
        title: "岳父提醒掌玺大臣可随时带他进杜伊勒里宫——维尔福会循体系借重上司，还是坚持绕开上司直达御前？",
        desc: "在波旁官场，掌玺大臣是代理检察官的顶头上司。选择原著正史里露骨的抢功算计，或推演循规禀报的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】断然拒绝与掌玺大臣分功，执意抢先第一个面圣独揽荣耀",
            sub: "直白宣告“只要我第一个抢先赶到杜伊勒里宫，锦绣前程就彻底稳了”",
            covers: ["F09_06"]
          },
          {
            isCanon: false,
            label: "【假如推演】先往司法部拜谒掌玺大臣，借其专车一同进宫禀报",
            sub: "推演循规蹈矩借重权贵引见，维尔福最怕的后果会否成真",
            echoBeats: [
              { speaker: "villefort", emotion: "charm", text: "侯爵大人言之有理，掌玺大臣身居高位，有他亲自带路，我进杜伊勒里宫总归稳妥得多。" },
              { speaker: "narrator", emotion: "neutral", text: "可那位老练大臣接过情报便将小地方代理检察官按在前厅候旨，独自步入御书房领走了满堂赞誉。" },
              { speaker: "narrator", emotion: "neutral", text: "——回响收束：正因算透了官场抢功的残酷，正史里维尔福一步也不肯相让，决意单刀直入面圣。" }
            ]
          }
        ]
      }
    },
    {
      id: "c9_16", act: 2, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 独揽首功锦绣前程", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "眸中利芒毕露，毫不遮掩官场野心",
      text: "没必要把发现分他一半功劳！他必把我按在幕后独吞荣耀——只要我第一个到杜伊勒里宫，前程就稳了！",
      subtext: {
        label: "掀开面具 · 护岳家财与抢首功一箭双雕",
        text: "先替准岳父保住七八十万法郎公债（那也是自己未来的遗产），再借岳家老友萨尔维厄跳过顶头上司掌玺大臣直通国王——维尔福把每一分人情与机密都榨干到了极致！"
      },
      callback: {
        fromLabel: "呼应 · 第七章第6幕",
        title: "壁炉焚信后冷笑定下的泼天富贵毒计",
        quote: "“这法子行得通！就凭这封险些毁了我的密信，我要反手挣来一场泼天富贵！刻不容缓，赶紧动手！”",
        note: "第七章尾声他刚在灰烬前立下借祸发迹的毒誓，此刻不到半小时便已在圣梅朗府书房把“抛售公债+抢先面圣”的整盘棋落子成型。"
      },
      covers: ["F09_06"], sourceIdx: 1,
      unlockNote: "note_bourbon_funds",
      unlockRel: "rel_paris_rush"
    },
    {
      id: "c9_17", act: 2, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 一刻钟内启程", pov: "侯爵视角",
      speaker: "marquis", emotion: "joy", tone: "爽快应允，嘱咐车马并摇铃唤客",
      text: "既如此你快去收拾，马车停门候着；我这就唤萨尔维厄写信。夫人和勒内在此等你当面道别！",
      covers: ["F09_07"], sourceIdx: 1
    },
    {
      id: "c9_18", act: 2, type: "BEAT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 摇铃召见萨尔维厄伯爵", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "维尔福约好一刻钟上路、片刻便回",
      text: "维尔福约好一刻钟内上路并致谢离去；侯爵摇铃命仆人请萨尔维厄伯爵相见，萨尔维厄旋即步入书房。",
      covers: ["F09_07"], sourceIdx: 1
    },
    {
      id: "c9_19", act: 2, type: "INSPECT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 圣梅朗府书房四处细节勘查", pov: "画面勘查",
      speaker: "narrator", emotion: "neutral", tone: "书房烛影摇曳，两桩密事已迅速敲定",
      text: "书房短短数分钟内，巨额家产转移与直通御前棋局均已落定。请点击画面中四处细节，细察这场暗夜密谈。",
      sourceIdx: 1,
      hotspots: [
        {
          id: "hs_c9_sell", x: 48, y: 80,
          tag: "公债卖单", title: "七八十万法郎 · 紧急抛售令",
          body: "圣梅朗侯爵全部家产七八十万法郎尽数压在波旁政府公债之上，闻维尔福急警后立时提笔命巴黎证券经纪人按市价悉数抛售。",
          quote: "“说着，他立刻坐下给经纪人写了一封信，命其按市价全部卖出。”",
          unlockClue: "抛售七八十万公债",
          covers: ["F09_04", "F09_05"]
        },
        {
          id: "hs_c9_letter", x: 16, y: 69,
          tag: "怀中皮夹", title: "直通御前 · 跳过掌玺大臣",
          body: "维尔福收好卖单，立刻索求萨尔维厄代笔直达杜伊勒里宫国王御前的荐信——绝不肯让掌玺大臣分走自己一半功劳。",
          quote: "“实话告诉您，侯爵大人，只要我第一个抢先赶到杜伊勒里宫，我的锦绣前程就彻底稳了——国王陛下绝不会忘记我为他立下的大功！”",
          unlockClue: "绕开掌玺大臣",
          covers: ["F09_05", "F09_06"]
        },
        {
          id: "hs_c9_guests", x: 84, y: 36,
          tag: "门外客厅", title: "客厅宾客 · 轻佻议政",
          body: "一墙之隔的客厅里，满座喝咖啡的贵族宾客仍在笑谈“布鲁图斯”与“科西嘉食人魔”，丝毫不知惊天变局已逼近眼前。",
          quote: "“难道科西嘉食人魔逃出笼子了？”第三人高喊道。",
          unlockClue: "客厅戏问科西嘉食人魔",
          covers: ["F09_01", "F09_02"]
        },
        {
          id: "hs_c9_candle", x: 22, y: 74,
          tag: "一刻钟之约", title: "三头银烛台 · 刻不容缓",
          body: "一刻钟内必须启程上路——烛火映照着维尔福分秒必争的野心，连新婚前夜的订婚喜宴也要立刻为巴黎之行让路。",
          quote: "“请务必越快越好，一刻钟内我就必须启程上路。”",
          unlockClue: "一刻钟内星夜启程",
          covers: ["F09_07"]
        }
      ]
    },
    {
      id: "c9_20", act: 2, type: "DOCUMENT_INSPECT", stage: "bg_saint_meran_library", cam: "cam-wide",
      location: "1815.2.25 夜 · 书房两封急函亲检", pov: "证物亲检",
      speaker: "narrator", emotion: "neutral", tone: "一函护财，一函通天，两道筹码已尽入囊中",
      text: "皮夹中揣着抛售公债卖单，书案上正待落墨御前荐信。请点查三处要害，透视维尔福的精准算盘。",
      covers: ["F09_04", "F09_05", "F09_06"], sourceIdx: 1,
      document: {
        eyebrow: "✉️ 证物亲检 · 1815年2月25日夜圣梅朗府书房手札",
        title: "圣梅朗侯爵证券抛售函 × 致萨尔维厄伯爵便笺",
        subtitle: "点击信纸上带暗红虚线标记的 3 处字句，拆解维尔福如何保财夺功",
        envelope: "大林荫道广场圣梅朗府书房急件 · 交代理国王检察官维尔福亲携赴京",
        dateLine: "书写时辰：1815年2月25日夜 · 一刻钟内启程携往巴黎",
        salutation: "一、侯爵致巴黎证券经纪人急函；二、侯爵嘱托萨尔维厄伯爵便笺：",
        handwritingStyle: "formal-serif",
        waxSeal: "急",
        paragraphs: [
          [
            "敬启者：兹托热拉尔·德·维尔福先生亲携此函赴京。务请阁下接信刻不容缓，",
            { markId: "m_c9_sell_funds", text: "即将鄙人名下全部七八十万法郎政府公债按市价悉数抛售，一秒不得耽搁。" }
          ],
          [
            "萨尔维厄老友如晤：德·维尔福刻下有军国急务星夜进京，",
            { markId: "m_c9_salvieux", text: "恳请阁下以王弟侍从官之尊赐一封致国王陛下荐信，助其免去层层呈请觐见之繁文缛节，直达杜伊勒里宫御前。" }
          ],
          [
            "附言：此行分秒必争，维尔福已决意",
            { markId: "m_c9_keeper", text: "不经掌玺大臣府邸转呈，务求抢先第一个面圣陈情，一刻钟内即须整装启程。" }
          ]
        ],
        enExcerpt: "“All my fortune is in the funds; seven or eight hundred thousand francs.” “Then sell out—sell out, marquis, or you will lose it all.”",
        marks: [
          {
            id: "m_c9_sell_funds",
            label: "筹码 ① · 刻不容缓抛售七八十万法郎公债",
            tag: "护财先手",
            body: "维尔福深知厄尔巴岛密信里的变故一旦公开，波旁政府公债必将暴跌——抢先一步替准岳父卖出全部七八十万法郎，既显忠诚又保住了自己未来的豪门继承权。",
            quote: "“那就立刻写封信交给我带给他，命他刻不容缓全部抛售——说不定就算现在动身，我赶到那里也已经太迟了！”",
            unlockClue: "抛售七八十万公债",
            covers: ["F09_04", "F09_05"]
          },
          {
            id: "m_c9_salvieux",
            label: "筹码 ② · 借萨尔维厄荐信直通杜伊勒里宫",
            tag: "直达天听",
            body: "圣梅朗侯爵不敢贸然上书国王，维尔福便精准锁定在场的王弟侍从官萨尔维厄伯爵，绕过一切宫廷候见程序直抵御前。",
            quote: "“我需要一封能让我在杜伊勒里宫直达御前的荐信，免去层层呈请觐见的繁文缛节——那些手续会白白耽误宝贵时间。”",
            unlockClue: "萨尔维厄御前荐信",
            covers: ["F09_05"]
          },
          {
            id: "m_c9_keeper",
            label: "筹码 ③ · 拒与掌玺大臣分润半点首功",
            tag: "官场算计",
            body: "虽明知司法部掌玺大臣昼夜可入杜伊勒里宫，但维尔福决不肯把踏着爱德蒙命运换来的泼天首功拱手分给上司——宁肯绕道也要抢先第一个面圣，免遭其按在幕后独吞荣耀。",
            quote: "“诚然如此；但实在没必要把我的重大发现分给他一半功劳。掌玺大臣肯定会把我按在幕后，把全部荣耀据为己有。”",
            unlockClue: "绕开掌玺大臣",
            covers: ["F09_06"]
          }
        ],
        doneButtonLabel: "收入皮夹 · 返家整装 ▶"
      }
    },

    /* ==================== ACT 3: 暗夜门前对峙 · 梅塞苔丝如法官临庭 ==================== */
    {
      id: "c9_21", act: 3, type: "BEAT", stage: "cg_mercedes_doorway", cam: "cam-wide",
      location: "1815.2.25 夜 · 马赛暗街与宅邸门前", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "怕惹全城恐慌强缓步速，暗影里忽现一道身影",
      text: "维尔福怕当街狂奔引发全城恐慌，强缓回平常步速；刚抵自家门前，暗影里立着一道守候已久的人影。",
      covers: ["F09_08"], sourceIdx: 2
    },
    {
      id: "c9_22", act: 3, type: "BEAT", stage: "cg_mercedes_doorway", cam: "cam-wide",
      location: "1815.2.25 夜 · 孤身探问的梅塞苔丝", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "凛然高贵的气度，竟令检察官反觉自己受审",
      text: "那是迟迟无音讯、趁夜寻来的梅塞苔丝！见她容貌出众气度凛然地追问，维尔福恍觉她是法官、自己成罪犯！",
      covers: ["F09_08", "F09_09"], sourceIdx: 2,
      unlockChars: ["mercedes"]
    },
    {
      id: "c9_23", act: 3, type: "BEAT", stage: "cg_mercedes_doorway", cam: "cam-wide",
      location: "1815.2.25 夜 · 生硬诬罪", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "心虚化作生硬冷酷，企图一语喝退",
      text: "你问的那个年轻人，是个十恶不赦的大罪犯，小姐——我对他爱莫能助！",
      covers: ["F09_10"], sourceIdx: 2
    },
    {
      id: "c9_24", act: 3, type: "BEAT", stage: "cg_mercedes_doorway", cam: "cam-wide",
      location: "1815.2.25 夜 · 泪如雨下拦路泣问", pov: "梅塞苔丝视角",
      speaker: "mercedes", emotion: "firm", tone: "闻言顿时泪如雨下，却仍死死拦住去路",
      text: "可您至少告诉我他在哪儿吧——好让我知道他究竟是死是活！",
      covers: ["F09_10"], sourceIdx: 2
    },
    {
      id: "c9_25", act: 3, type: "BEAT", stage: "cg_mercedes_doorway", cam: "cam-wide",
      location: "1815.2.25 夜 · 冷答脱手与重门紧闭", pov: "维尔福视角",
      speaker: "villefort", emotion: "stern", tone: "冷冷甩出一句，推开她闪进门内重重关门",
      text: "我不知道；他已经不在我手里了。",
      subtext: {
        label: "掀开面具 · 关门躲避的不是梅塞苔丝，而是剧痛",
        text: "维尔福急着推开梅塞苔丝、反手重重摔上大门，仿佛把这双清澈而凛然的眼睛隔在门外，就能一并把胸口翻涌的羞愧与剧痛关在门外。"
      },
      covers: ["F09_10"], sourceIdx: 2
    },

    /* ==================== ACT 4: 维吉尔负箭式悔恨、一线生机与男仆催车 ==================== */
    {
      id: "c9_26", act: 4, type: "BEAT", stage: "cg_mercedes_doorway", cam: "cam-wide",
      location: "1815.2.25 夜 · 维尔福宅邸客厅", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "重门难挡良心反噬，恰如维吉尔笔下负箭英雄",
      text: "悔恨岂是关门能驱散？如维吉尔笔下负伤英雄带箭入屋，维尔福回到客厅近乎哽咽长叹，颓然跌坐椅中。",
      covers: ["F09_11"], sourceIdx: 3,
      unlockRel: "rel_doorway_guilt"
    },
    {
      id: "c9_27", act: 4, type: "BEAT", stage: "cg_mercedes_doorway", cam: "cam-wide",
      location: "1815.2.25 夜 · 永无止境的缓慢噬心煎熬", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "惨白牺牲品牵着未婚妻浮现眼前",
      text: "替父顶罪的无辜牺牲品牵着未婚妻浮现眼前，带来缓慢噬心、每小时愈演愈烈直至临终方休的漫长煎熬！",
      covers: ["F09_11"], sourceIdx: 3
    },
    {
      id: "c9_28", act: 4, type: "BEAT", stage: "cg_mercedes_doorway", cam: "cam-wide",
      location: "1815.2.25 夜 · 非法官而是刽子手", pov: "维尔福视角",
      speaker: "villefort", emotion: "panic", tone: "平生首次剧烈动摇，心口伤口战栗",
      text: "（暗忖）从前送罪犯上断头台从未愧疚，因为他们有罪；可眼前是无辜者——我不是法官，是刽子手！",
      covers: ["F09_11", "F09_12"], sourceIdx: 3
    },
    {
      id: "c9_29", act: 4, type: "ECHO_CHOICE", stage: "cg_mercedes_doorway", cam: "cam-wide",
      location: "1815.2.25 夜 · 死寂客厅里的一线生机", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "命运天平在死寂中悬停最后三秒",
      text: "这道永不愈合的创伤令他战栗——此刻若勒内柔声求情或梅塞苔丝推门哀求，他颤抖的手定会签下释放令！",
      covers: ["F09_12"], sourceIdx: 3,
      choice: {
        eyebrow: "命运回响 · 无人发声的一线生机",
        title: "维尔福心口伤口正在滴血，只需一声呼唤便可能签下释放令——现实中谁推开了客厅的门？",
        desc: "大仲马在此写下了全书最令人扼腕的“差一秒”。体验原著里冰冷的现实转折，或推演梅塞苔丝冲入客厅哀求的“假如”。",
        options: [
          {
            isCanon: true,
            label: "【原著正史】满室死寂无人开口，推门而入的唯有禀报马车候命的贴身男仆",
            sub: "维尔福猛然弹起倾囊扫走金币，披上披风跃进马车，唐泰斯万劫不复",
            covers: ["F09_12", "F09_13"]
          },
          {
            isCanon: false,
            label: "【假如推演】门外的梅塞苔丝鼓起勇气推门而入，跪求还她未婚夫",
            sub: "推演大仲马亲笔假设的那句“看在上帝份上，把我的未婚夫还给我吧”",
            echoBeats: [
              { speaker: "mercedes", emotion: "firm", text: "看在上帝份上，我恳求您把我的未婚夫还给我吧！他是清白的！" },
              { speaker: "villefort", emotion: "panic", text: "住口……别这样看着我！把纸笔拿来，我……我这就签下即刻释放令！" },
              { speaker: "narrator", emotion: "neutral", text: "——回响收束：可惜正史里没有半分人声打破死寂，门外梅塞苔丝已绝望转身，唯有男仆推门而入。" }
            ]
          }
        ]
      }
    },
    {
      id: "c9_30", act: 4, type: "BEAT", stage: "cg_mercedes_doorway", cam: "cam-wide",
      location: "1815.2.25 夜 · 男仆禀报旅行马车备妥", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "死寂骤破，良知瞬间被官途碾碎",
      text: "满室死寂，无人替爱德蒙发声；推开门的唯有贴身男仆，前来禀报旅行马车已经套好候命。",
      covers: ["F09_12", "F09_13"], sourceIdx: 3,
      unlockChars: ["edmond"]
    },
    {
      id: "c9_31", act: 4, type: "BEAT", stage: "cg_mercedes_doorway", cam: "cam-wide",
      location: "1815.2.25 夜 · 倾囊扫金与万劫不复", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "按额低语、披风上肩，跃进马车绝尘而去",
      text: "维尔福猛然弹起，将抽屉金币倾囊扫入衣袋，按额含糊低语后披风跃车直驱圣梅朗府——唐泰斯万劫不复！",
      covers: ["F09_13"], sourceIdx: 3
    },

    /* ==================== ACT 5: 勒内怨陌生囚犯 · 梅塞苔丝枯灯彻夜至黎明 ==================== */
    {
      id: "c9_32", act: 5, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.25 深夜 · 圣梅朗府诀别", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "维尔福一惊生怕勒内再求情，岂料她满心唯有离愁",
      text: "重返圣梅朗府见母女候别，维尔福心头一惊生怕勒内再替唐泰斯求情；殊不知她的悲伤此刻全系于己身。",
      callback: {
        fromLabel: "呼应 · 第六章第6幕",
        title: "数小时前勒内曾合十替陌生被告求恩",
        quote: "“哦，维尔福！看在今天是咱们订婚吉日的份上，请您法外施恩吧！”",
        note: "仅仅数小时前她还慈悲恳求宽恕陌生人，此刻离别刺痛切身，那句本可救爱德蒙一命的求情终究没能再次出口。"
      },
      covers: ["F09_14"], sourceIdx: 4
    },
    {
      id: "c9_33", act: 5, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.25 深夜 · 慈悲小姐反怨囚犯", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "爱情与离愁淹没了最后的恻隐",
      text: "深爱维尔福的勒内见婚前骤别、归期难料，不仅未替唐泰斯求情，反倒憎恨起那个因犯罪拆散二人的囚犯！",
      subtext: {
        label: "掀开面具 · 命运最残忍的双重错位",
        text: "刚才在维尔福自家客厅里，只需要勒内甜美的嗓音再求一句情，他颤抖的手就会放人；可当二人终于重逢，勒内非但没替爱德蒙说话，反而恨极了那个“害她与未婚夫分别的罪犯”。"
      },
      covers: ["F09_14"], sourceIdx: 4,
      unlockRel: "rel_renee_hate"
    },
    {
      id: "c9_34", act: 5, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.25 深夜 · 洛日街遇费尔南返村", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "镜头切回加泰罗尼亚孤村破旧卧榻",
      text: "与此同时，梅塞苔丝呢？她在洛日街拐角遇费尔南，随其返加泰罗尼亚村，绝望扑倒在卧榻之上。",
      covers: ["F09_15"], sourceIdx: 4,
      unlockChars: ["fernand"]
    },
    {
      id: "c9_35", act: 5, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.26 黎明 · 枯灯彻夜麻木无觉", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "油灯枯竭熄灭，黎明破晓皆茫然不见",
      text: "费尔南跪伏身旁遍吻她双手，她毫无知觉；油灯耗尽灯油熄灭、黎明破晓皆视若无睹，眼中唯余爱德蒙。",
      covers: ["F09_15"], sourceIdx: 4,
      unlockRel: "rel_dawn_vigil"
    },
    {
      id: "c9_36", act: 5, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.26 黎明 · 恍然回神", pov: "梅塞苔丝视角",
      speaker: "mercedes", emotion: "tender", tone: "良久之后，空洞双眸缓缓转向跪伏的表哥",
      text: "啊……你还在呀。",
      covers: ["F09_15"], sourceIdx: 4
    },
    {
      id: "c9_37", act: 5, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.26 黎明 · 彻夜守候的偏执深情", pov: "费尔南视角",
      speaker: "fernand", emotion: "pleading", tone: "嗓音低沉凄楚，藏起投信罪孽唯留守护姿态",
      text: "从昨天起，我就一步也没离开过你。",
      subtext: {
        label: "掀开面具 · 亲手投信者披上最深情的守护外衣",
        text: "正是二十四小时前拾起匿名信直奔马赛城投寄的那双渔夫之手，此刻却彻夜跪在卧榻旁虔诚吻着梅塞苔丝冰凉的指尖，一步不离地守到天明。"
      },
      covers: ["F09_15"], sourceIdx: 4
    },

    /* ==================== ACT 6: 莫雷尔碰壁、卡德鲁斯醉影、唐格拉尔安眠、驰赴巴黎与老父垂危 ==================== */
    {
      id: "c9_38", act: 6, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.25 夜 · 船东莫雷尔四处碰壁", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "马赛全城人人避嫌，仁厚船东独力难支",
      text: "莫雷尔打听到爱德蒙入狱，不甘放弃奔走拜访全城友人权贵；无奈“波拿巴党派密探”风声已满城皆知！",
      covers: ["F09_16"], sourceIdx: 5,
      unlockChars: ["morrel"]
    },
    {
      id: "c9_39", act: 6, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.25 夜 · 处处闭门羹", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "无人信拿破仑能重登帝位，只好绝望归家",
      text: "最乐观者也绝不信拿破仑能重登帝位，莫雷尔处处吃闭门羹，只得绝望归家，叹道事态严重已回天乏术。",
      covers: ["F09_16"], sourceIdx: 5
    },
    {
      id: "c9_40", act: 6, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.25 夜 · 卡德鲁斯反锁狂饮", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "不敢救人只敢借酒浇愁，偏偏求醉忘忧不得",
      text: "卡德鲁斯同样坐立难安，却反锁屋中守着两瓶黑加仑白兰地企图忘忧；醉得无力买酒，偏忘不掉白日事。",
      covers: ["F09_17"], sourceIdx: 5,
      unlockChars: ["caderousse"]
    },
    {
      id: "c9_41", act: 6, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.25 夜 · 残烛里的霍夫曼式漆黑鬼影", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "两只空瓶之间，罪疚化作怪诞幽灵狂舞",
      text: "他双肘支桌呆坐两只空瓶间，未剪芯残烛晕里狂舞着幻影——宛若霍夫曼洒在潘趣酒书页上的漆黑怪尘！",
      covers: ["F09_17"], sourceIdx: 5,
      unlockNote: "note_virgil_hoffmann"
    },
    {
      id: "c9_42", act: 6, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.25 夜 · 耳后挟笔的唐格拉尔安眠", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "唯有构陷主谋志得意满、安然甜睡",
      text: "唯有唐格拉尔志得意满：除掉仇敌、坐稳法老号！他天生耳后夹着鹅毛笔、胸口跳动着一只墨水瓶！",
      callback: {
        fromLabel: "呼应 · 第四章第3幕",
        title: "花棚酒桌上离了纸笔什么也干不成的随船会计",
        quote: "“伙计，拿鹅毛笔、墨水和信纸来！我是随船会计，离了这些工具我什么也干不成。”",
        note: "第四章他蘸墨写下左手倒斜体匿名密报，此刻大仲马一笔封神：他耳后天生夹着鹅毛笔、胸口跳动着墨水瓶，视人命不如账本数字。"
      },
      covers: ["F09_18"], sourceIdx: 5,
      unlockChars: ["danglars"]
    },
    {
      id: "c9_43", act: 6, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.25 夜 · 人命不如数字", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "冰冷乘法减法，照常按点安眠",
      text: "在他眼里万物皆是乘法与减法，人命远不如能增涨私欲总和的数字值钱；他照常按点上床，安然甜睡。",
      covers: ["F09_18"], sourceIdx: 5
    },
    {
      id: "c9_44", act: 6, type: "BEAT", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "1815.2.25 深夜 · 辞别圣梅朗一家驰赴巴黎", pov: "全知马赛",
      speaker: "narrator", emotion: "neutral", tone: "收信吻别，马车驰上艾克斯大道",
      text: "维尔福接过萨尔维厄荐信，拥抱勒内、吻别侯爵夫人手背并与侯爵握手，随即沿艾克斯大道星夜驰往巴黎。",
      covers: ["F09_18"], sourceIdx: 5,
      unlockRel: "rel_aix_departure"
    },
    {
      id: "c9_45", act: 6, type: "DEDUCE", stage: "bg_catalans_dawn_vigil", cam: "cam-wide",
      location: "第九章终幕 · 老唐泰斯焦心欲绝", pov: "读者洞察",
      speaker: "narrator", emotion: "neutral", tone: "马赛孤楼老父急欲垂危，命运长夜终落幕",
      text: "老唐泰斯则焦心如焚几欲急死，满心渴望知道爱德蒙下落——可我们再清楚不过，爱德蒙落到了何种境地。",
      covers: ["F09_18"], sourceIdx: 5,
      unlockChars: ["father"],
      deduce: {
        unlockRel: "rel_night_verdict",
        eyebrow: "章末洞察推理 · 俯瞰订婚之夜众生相",
        title: "这个漫长的订婚之夜，维尔福在客厅曾差一点签下释放令，为何爱德蒙最终仍彻底错失了获救的最后一线生机？",
        desc: "串联客厅死寂、勒内离愁与马赛各色人等的夜色抉择，看清酿成悲剧的共振合力：",
        clues: ["抛售七八十万公债", "绕开掌玺大臣", "客厅戏问科西嘉食人魔"],
        options: [
          {
            correct: false,
            label: "A. 莫雷尔不肯替爱德蒙奔走求情，直接放弃了这个年轻大副",
            feedback: "不对！莫雷尔其实连夜奔走拜访了马赛全城友人与权贵，只是“波拿巴党派密探”的风声已令众人闻风避嫌，他处处吃闭门羹才无可奈何。"
          },
          {
            correct: true,
            label: "B. 维尔福的官场野心压倒了短暂愧疚，恰好在最动摇的一瞬无人发声（梅塞苔丝已被拒门外、勒内因离愁反怨囚犯、男仆恰好催车），而外部唯一肯救他的莫雷尔无力抗衡政治铁幕",
            feedback: "完全正确！大仲马用蒙太奇般的“众生不眠夜”写尽悲剧的必然：内有野心与死寂碾碎最后良知，外有恐慌、懦弱（卡德鲁斯）与冷血算计（唐格拉尔）层层锁死生路。"
          },
          {
            correct: false,
            label: "C. 圣梅朗侯爵亲自下令不许放人，强迫维尔福连夜赶往巴黎告密",
            feedback: "不对！侯爵自始至终根本不知密信涉及其亲家诺瓦蒂埃，他只是听从维尔福预警抛售公债、并帮女婿请萨尔维厄写了荐信。"
          }
        ]
      }
    }
  ],

  HISTORICAL_NOTES: [
    {
      id: "note_grand_cours",
      title: "大林荫道广场与“布鲁图斯 / 科西嘉食人魔”暗语",
      body: "大林荫道广场（Place du Grand Cours）是19世纪初马赛贵族聚居的显赫广场。席间宾客以古罗马不惜大义灭亲的“布鲁图斯（Brutus）”打趣铁面检察官维尔福，又以1793—1794年“恐怖统治（Reign of Terror）”与保王派贬称拿破仑的“科西嘉食人魔（Corsican ogre）”开玩笑——殊不知他们口中的玩笑正步步化作现实。"
    },
    {
      id: "note_bourbon_funds",
      title: "波旁政府公债（Funds）与掌玺大臣特权",
      body: "1815年法国贵族与资产阶级常将巨额资产投入国家公债（the funds，如圣梅朗侯爵名下七八十万法郎），其市价与波旁王室存亡休戚与共，一旦政局动荡便会暴跌。掌玺大臣（keeper of the seals）即法国司法部长，享有昼夜直入巴黎杜伊勒里宫（Tuileries）觐见国王的特权；维尔福宁可借王弟侍从官萨尔维厄作保也不愿经由顶头上司，只为独自独占首功。"
    },
    {
      id: "note_virgil_hoffmann",
      title: "维吉尔（Virgil）负箭喻象与霍夫曼（Hoffmann）鬼魅残烛",
      body: "大仲马在本章巧妙并置了两位欧洲文学大师：用古罗马诗人维吉尔（Virgil）笔下中箭负伤、奔逃仍携箭镞的英雄，刻画维尔福关门也关不住的噬心悔恨；又以德国浪漫派奇幻作家霍夫曼（Hoffmann）洒在潘趣酒书页上的漆黑怪尘，比喻卡德鲁斯独饮两瓶黑加仑白兰地后在未剪芯残烛光里所见的良心幻影。"
    }
  ],

  SOURCE_SECTIONS: [
    {
      act: 1, title: "第一段：重返大林荫道广场客厅、戏问科西嘉食人魔与移步书房",
      cn: "维尔福匆匆赶回大林荫道广场圣梅朗夫人宅邸，宾客们正于客厅喝咖啡，勒内与众人焦急等候，一进门便响起“砍头官、国家卫士、保王党、布鲁图斯”的惊呼，接连戏问是否面临新恐怖统治或“科西嘉食人魔逃出笼子”。维尔福向侯爵夫人致歉求见侯爵私谈，坦言事关重大须告辞数日，令勒内失声惊呼；面对追问去向，他以公务机密搪塞却暗示“有位朋友今晚赴巴黎可代办嘱托”，引得满座面面相觑，随即随侯爵挽臂步入书房。",
      en: "Villefort had, as we have said, hastened back to Madame de Saint-Méran’s in the Place du Grand Cours… “Has the Corsican ogre broken loose?” cried a third… “Yes, let us go to the library, please.” The marquis took his arm, and they left the salon."
    },
    {
      act: 2, title: "第二段：抛售七八十万公债、拒找掌玺大臣与召萨尔维厄写御前信",
      cn: "书房内维尔福直言必须立刻亲赴巴黎，询问侯爵有无田产；听闻全部七八十万法郎家产皆购政府公债，急催立刻写信命证券经纪人按市价悉数抛售，否则血本无归。收好卖单后，维尔福又请岳父唤萨尔维厄代笔致国王陛下，免去层层觐见繁文缛节直达杜伊勒里宫御前；侯爵提议找昼夜有权入宫的掌玺大臣，维尔福断然拒绝分润发现之功，露骨宣告“只要第一个抢先赶到杜伊勒里宫，锦绣前程就彻底稳了”。约定一刻钟内启程、马车停门候着后，侯爵摇铃命仆人请萨尔维厄相见。",
      en: "“All my fortune is in the funds; seven or eight hundred thousand francs.” “Then sell out—sell out, marquis, or you will lose it all.” … “I tell you, marquis, my fortune is made if I only reach the Tuileries the first, for the king will not forget the service I do him.”"
    },
    {
      act: 3, title: "第三段：暗夜门前对峙——梅塞苔丝宛如法官、维尔福反成罪犯",
      cn: "维尔福离府疾步，转念怕代理检察官当街狂奔引发全城恐慌遂放缓步速；刚抵自家门前，瞥见暗影中一道守候身影——正是迟迟打听不到未婚夫音讯、趁夜独自寻来的梅塞苔丝。他一眼认出她，惊叹其出众容貌与凛然高贵气度，面对她追问爱人下落竟恍觉她是法官、自己反成受审罪犯。维尔福生硬诬称爱德蒙是“十恶不赦的大罪犯”、爱莫能助；梅塞苔丝泪如雨下拦路泣问“至少告诉我他在哪儿，好让我知道他是死是活”，维尔福冷答“我不知道，他已不在我手里”，推开她闪进屋中重重关门。",
      en: "Her beauty and high bearing surprised him, and when she inquired what had become of her lover, it seemed to him that she was the judge, and he the accused… “But, at least, tell me where he is, that I may know whether he is alive or dead,” said she. “I do not know; he is no longer in my hands,” replied Villefort."
    },
    {
      act: 4, title: "第四段：维吉尔负箭式噬心悔恨、差一声求情与男仆催车扫金币",
      cn: "然而悔恨岂是关门能驱散？恰如维吉尔笔下中箭负伤的英雄带箭入室，维尔福回到客厅近乎哽咽跌坐椅中，平生首次尝到缓慢加剧直至临终的噬心煎熬，眼前浮现牵着未婚妻的无辜牺牲品，深知此案自己并非法官而是刽子手。心口永不愈合的创伤令他战栗——倘若此刻勒内甜声求情或梅塞苔丝推门哀求“看在上帝份上把未婚夫还给我”，他颤抖的手定会签下释放令；可满室死寂无人发声，唯贴身男仆推门禀报旅行马车已备妥。维尔福猛然弹起扫走抽屉全部金币，按额低语片刻，披风跃进马车直驱圣梅朗府——薄命的唐泰斯就此万劫不复。",
      en: "But remorse is not thus banished; like Virgil’s wounded hero, he carried the arrow in his wound… In this case he was not the judge, but the executioner… his cold and trembling hands would have signed his release; but no voice broke the stillness of the chamber, and the door was opened only by Villefort’s valet… The hapless Dantès was doomed."
    },
    {
      act: 5, title: "第五段：勒内因离愁反怨陌生囚犯 · 梅塞苔丝枯灯彻夜至天明",
      cn: "重返圣梅朗府见母女候别，维尔福一惊生怕勒内再替唐泰斯求情；殊不知深爱他的勒内悲伤全系于新婚前夕的骤别与归期难料，不仅未再替人求情，反倒打心底憎恨那个因犯罪拆散二人的陌生囚犯。与此同时，梅塞苔丝在洛日街拐角遇费尔南，随其返加泰罗尼亚村绝望扑倒卧榻；费尔南跪在身旁遍吻她双手她却麻木无觉，任油灯耗尽灯油熄灭、黎明破晓皆茫然不见，眼中唯余爱德蒙。良久她才察觉表哥仍在，费尔南凄楚答道：“从昨天起，我就一步也没离开过你。”",
      en: "Renée, far from pleading for Dantès, hated the man whose crime separated her from her lover… The lamp went out for want of oil, but she paid no heed to the darkness, and dawn came, but she knew not that it was day… “I have not quitted you since yesterday,” returned Fernand sorrowfully."
    },
    {
      act: 6, title: "第六段：众生不眠夜——莫雷尔碰壁、卡德鲁斯醉影、唐格拉尔安眠与老父垂危",
      cn: "莫雷尔打听到爱德蒙入狱后奔走拜访全城友人权贵，无奈“波拿巴党派密探”风声已满城皆知且无人信拿破仑能重登帝位，处处碰壁后绝望归家叹回天乏术。卡德鲁斯反锁屋中守着两瓶黑加仑白兰地企图借酒忘忧，醉得无力再买酒偏偏忘不掉白日事，双肘支桌呆坐两只空瓶间，看未剪芯残烛光里狂舞着宛若霍夫曼潘趣酒书页上漆黑怪诞的幻影。唯独唐格拉尔志得意满——他天生耳后夹着鹅毛笔、胸口跳动着一只墨水瓶，视人命远不如账本数字值钱，照常按点安眠。维尔福收下萨尔维厄荐信吻别圣梅朗一家，沿艾克斯大道星夜驰往巴黎；老唐泰斯则焦心如焚几欲急死，浑不知爱子境遇。",
      en: "Danglars was one of those men born with a pen behind the ear, and an inkstand in place of a heart… He went to bed at his usual hour, and slept in peace… Old Dantès was dying with anxiety to know what had become of Edmond. But we know very well what had become of Edmond."
    }
  ],

  QA_PRESETS: [
    {
      q: "维尔福为什么急着叫圣梅朗侯爵立刻抛售全部七八十万法郎政府公债？",
      keywords: ["公债", "七八十万", "抛售", "血本无归", "侯爵"],
      a: "圣梅朗侯爵的全部家产七八十万法郎都押在波旁政府公债上。维尔福从厄尔巴岛密信里读到了足以动摇波旁王朝的惊天变故，深知消息一旦传开公债必将暴跌——抢先让岳父按市价套现，既能保全岳家巨资，也是保住自己日后将继承的五十万法郎家产前景。"
    },
    {
      q: "维尔福为什么不找昼夜都能进杜伊勒里宫的掌玺大臣，偏要请萨尔维厄写荐信？",
      keywords: ["掌玺大臣", "萨尔维厄", "杜伊勒里", "功劳", "荐信"],
      a: "因为掌玺大臣是他的顶头上司。维尔福一眼看穿官场规则：若经掌玺大臣转呈，这位高官肯定会把小地方的代理检察官按在幕后、把全部首功据为己有。唯独借萨尔维厄伯爵的荐信抢先第一个直达国王御前，才能让路易十八牢牢记住自己的大功。"
    },
    {
      q: "维尔福回到客厅里真的后悔了吗？爱德蒙为什么还是没能获救？",
      keywords: ["后悔", "维吉尔", "释放令", "男仆", "勒内"],
      a: "是的，这是维尔福平生第一次尝到如维吉尔负箭英雄般的噬心悔恨——他清清楚楚知道此案自己不是法官而是刽子手。大仲马甚至明写：那一刻只要勒内或梅塞苔丝开口求情，他颤抖的手就会当场签下释放令！可惜满室死寂，推门的是催促马车的男仆；随后重逢时，勒内又因离愁反倒恨起了那个“害未婚夫远行的囚犯”，最后一线生机就此彻底断绝。"
    },
    {
      q: "同一个订婚之夜，莫雷尔、卡德鲁斯与唐格拉尔三人的表现形成怎样的对比？",
      keywords: ["莫雷尔", "卡德鲁斯", "唐格拉尔", "黑加仑", "墨水瓶"],
      a: "三者恰成绝妙人性对照：仁厚的船东莫雷尔连夜奔走全城营救，却在政治高压下处处吃闭门羹；懦弱的卡德鲁斯不敢救人，反锁灌下两瓶黑加仑白兰地却忘不掉罪孽，在残烛里被霍夫曼式鬼影折磨；唯有冷酷主谋唐格拉尔“耳后夹着鹅毛笔、胸口跳动着墨水瓶”，把人命折算成私欲数字，照常按点安然甜睡。"
    }
  ],

  // AUTO-GENERATED AUDIO_CLIPS START
  AUDIO_CLIPS: {
    "c9_01": "./assets/ch09/audio/c9_01.m4a",
    "c9_02": "./assets/ch09/audio/c9_02.m4a",
    "c9_03": "./assets/ch09/audio/c9_03.m4a",
    "c9_04": "./assets/ch09/audio/c9_04.m4a",
    "c9_05": "./assets/ch09/audio/c9_05.m4a",
    "c9_06": "./assets/ch09/audio/c9_06.m4a",
    "c9_07": "./assets/ch09/audio/c9_07.m4a",
    "c9_08": "./assets/ch09/audio/c9_08.m4a",
    "c9_09": "./assets/ch09/audio/c9_09.m4a",
    "c9_10": "./assets/ch09/audio/c9_10.m4a",
    "c9_11": "./assets/ch09/audio/c9_11.m4a",
    "c9_12": "./assets/ch09/audio/c9_12.m4a",
    "c9_13": "./assets/ch09/audio/c9_13.m4a",
    "c9_14": "./assets/ch09/audio/c9_14.m4a",
    "c9_15": "./assets/ch09/audio/c9_15.m4a",
    "c9_15__e1_0": "./assets/ch09/audio/c9_15__e1_0.m4a",
    "c9_15__e1_1": "./assets/ch09/audio/c9_15__e1_1.m4a",
    "c9_15__e1_2": "./assets/ch09/audio/c9_15__e1_2.m4a",
    "c9_16": "./assets/ch09/audio/c9_16.m4a",
    "c9_17": "./assets/ch09/audio/c9_17.m4a",
    "c9_18": "./assets/ch09/audio/c9_18.m4a",
    "c9_20": "./assets/ch09/audio/c9_20.m4a",
    "c9_21": "./assets/ch09/audio/c9_21.m4a",
    "c9_22": "./assets/ch09/audio/c9_22.m4a",
    "c9_23": "./assets/ch09/audio/c9_23.m4a",
    "c9_24": "./assets/ch09/audio/c9_24.m4a",
    "c9_25": "./assets/ch09/audio/c9_25.m4a",
    "c9_26": "./assets/ch09/audio/c9_26.m4a",
    "c9_27": "./assets/ch09/audio/c9_27.m4a",
    "c9_28": "./assets/ch09/audio/c9_28.m4a",
    "c9_29": "./assets/ch09/audio/c9_29.m4a",
    "c9_29__e1_0": "./assets/ch09/audio/c9_29__e1_0.m4a",
    "c9_29__e1_1": "./assets/ch09/audio/c9_29__e1_1.m4a",
    "c9_29__e1_2": "./assets/ch09/audio/c9_29__e1_2.m4a",
    "c9_30": "./assets/ch09/audio/c9_30.m4a",
    "c9_31": "./assets/ch09/audio/c9_31.m4a",
    "c9_32": "./assets/ch09/audio/c9_32.m4a",
    "c9_33": "./assets/ch09/audio/c9_33.m4a",
    "c9_34": "./assets/ch09/audio/c9_34.m4a",
    "c9_35": "./assets/ch09/audio/c9_35.m4a",
    "c9_36": "./assets/ch09/audio/c9_36.m4a",
    "c9_37": "./assets/ch09/audio/c9_37.m4a",
    "c9_38": "./assets/ch09/audio/c9_38.m4a",
    "c9_39": "./assets/ch09/audio/c9_39.m4a",
    "c9_40": "./assets/ch09/audio/c9_40.m4a",
    "c9_41": "./assets/ch09/audio/c9_41.m4a",
    "c9_42": "./assets/ch09/audio/c9_42.m4a",
    "c9_43": "./assets/ch09/audio/c9_43.m4a",
    "c9_44": "./assets/ch09/audio/c9_44.m4a",
    "c9_45": "./assets/ch09/audio/c9_45.m4a"
  },
  // AUTO-GENERATED AUDIO_CLIPS END

  deduceUnlockRel: "rel_night_verdict",

  RELATION_GRAPH: {
    viewBox: "0 0 440 340",
    nodes: [
      { id: "villefort", x: 220, y: 158, r: 35, fill: "#182233", stroke: "#5c7ca8", strokeWidth: 2.4, name: "维尔福", nameSize: 12.5, nameColor: "#f7f0e2", sub: "27岁代理检察官", subSize: 9.5, subColor: "#9ebce6", subOffset: 12, states: [{ whenRel: "rel_night_verdict", stroke: "#ff5f67", sub: "碾碎良知奔巴黎", subColor: "#ff9ea3" }, { whenRel: "rel_aix_departure", stroke: "#e05a60", sub: "沿艾克斯大道驰京", subColor: "#f4a2a6" }, { whenRel: "rel_doorway_guilt", stroke: "#e6b85c", sub: "负箭悔恨一瞬动摇", subColor: "#f5d790" }, { whenRel: "rel_paris_rush", stroke: "#5c7ca8", sub: "书房筹谋抢首功" }] },
      { id: "marquis", x: 92, y: 84, r: 31, fill: "#261f12", stroke: "#c9a86a", strokeWidth: 2, name: "圣梅朗侯爵", nameSize: 11, nameColor: "#f7f0e2", sub: "察觉女婿眉宇阴云", subSize: 9, subColor: "#ebd2a0", subOffset: 12, states: [{ whenRel: "rel_paris_rush", stroke: "#d9a452", sub: "急抛七八十万公债" }] },
      { id: "renee", x: 348, y: 84, r: 31, fill: "#281922", stroke: "#d69eb8", strokeWidth: 2, name: "勒内", nameSize: 11.5, nameColor: "#f7f0e2", sub: "客厅焦急候夫归", subSize: 9.5, subColor: "#f0c4d9", subOffset: 12, states: [{ whenRel: "rel_renee_hate", stroke: "#e05a60", sub: "离愁反怨陌生囚犯" }] },
      { id: "mercedes", x: 92, y: 262, r: 31, fill: "#142624", stroke: "#5a706d", strokeWidth: 1.9, dash: "4 3", name: "未知身影", nameSize: 11, nameColor: "#f7f0e2", sub: "尚未揭晓", subSize: 9, subColor: "#89dbd1", subOffset: 12, states: [{ whenRel: "rel_dawn_vigil", name: "梅塞苔丝", dash: "", stroke: "#3ba89c", sub: "枯灯彻夜唯念爱德蒙" }, { whenChar: "mercedes", name: "梅塞苔丝", dash: "", stroke: "#3ba89c", sub: "暗夜拦门如法官临庭" }] },
      { id: "fernand", x: 220, y: 292, r: 29, fill: "#26161c", stroke: "#755a64", strokeWidth: 1.8, dash: "4 3", name: "未登场者", nameSize: 11, nameColor: "#f0e8da", sub: "暗处待现", subSize: 9, subColor: "#d99eb0", subOffset: 12, states: [{ whenRel: "rel_dawn_vigil", name: "费尔南", dash: "", stroke: "#a8425c", sub: "彻夜跪吻双手未离" }, { whenChar: "fernand", name: "费尔南", dash: "", stroke: "#a8425c", sub: "洛日街偶遇护归" }] },
      { id: "danglars", x: 348, y: 262, r: 31, fill: "#182420", stroke: "#60756e", strokeWidth: 1.9, dash: "4 3", name: "马赛长夜众人", nameSize: 11, nameColor: "#f7f0e2", sub: "各怀心事", subSize: 9, subColor: "#9cc7b8", subOffset: 12, states: [{ whenRel: "rel_aix_departure", name: "唐格拉尔", dash: "", stroke: "#6b9e8d", sub: "耳后挟笔安然甜睡" }, { whenChar: "danglars", name: "唐格拉尔", dash: "", stroke: "#6b9e8d", sub: "法老号暂代船长" }] }
    ],
    edges: [
      {
        from: "villefort", to: "marquis", stroke: "#c9a86a", strokeWidth: 2, dash: "4 3",
        pill: { x: 94, y: 116, w: 108, fill: "#211b10", stroke: "#c9a86a", strokeOpacity: 0.72, textColor: "#ebd2a0", fontSize: 10, label: "邀入书房密谈" },
        states: [
          { whenRel: "rel_paris_rush", stroke: "#d9a452", strokeWidth: 2.3, dash: "", pill: { stroke: "#d9a452", textColor: "#f0cb8b", label: "抛公债·托萨尔维厄" } }
        ]
      },
      {
        from: "villefort", to: "renee", stroke: "#d69eb8", strokeWidth: 2, dash: "4 3",
        pill: { x: 244, y: 116, w: 108, fill: "#21151c", stroke: "#d69eb8", strokeOpacity: 0.72, textColor: "#f0c4d9", fontSize: 10, label: "骤别数日惊未婚妻" },
        states: [
          { whenRel: "rel_renee_hate", stroke: "#e05a60", strokeWidth: 2.3, dash: "", pill: { stroke: "#e05a60", textColor: "#f4a2a6", label: "未再求情·断最后生机" } }
        ]
      },
      {
        from: "villefort", to: "mercedes", stroke: "#5a706d", strokeWidth: 1.9, dash: "3 4",
        pill: { x: 84, y: 206, w: 110, fill: "#10211f", stroke: "#5a706d", strokeOpacity: 0.68, textColor: "#89dbd1", fontSize: 10, label: "马赛城中未知牵挂" },
        states: [
          { whenRel: "rel_doorway_guilt", stroke: "#e6b85c", strokeWidth: 2.5, dash: "", pill: { stroke: "#e6b85c", textColor: "#f5d790", label: "冷言闭门·负箭悔恨" } }
        ]
      },
      {
        from: "mercedes", to: "fernand", stroke: "#755a64", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 108, y: 288, w: 96, fill: "#201318", stroke: "#755a64", strokeOpacity: 0.65, textColor: "#d99eb0", fontSize: 10, label: "未至之夜" },
        states: [
          { whenRel: "rel_dawn_vigil", stroke: "#a8425c", strokeWidth: 2.2, dash: "", pill: { stroke: "#a8425c", textColor: "#e8a5b5", label: "洛日街护归·彻夜守" } },
          { whenChar: "fernand", stroke: "#a8425c", strokeWidth: 2.0, dash: "4 2", pill: { stroke: "#a8425c", textColor: "#e8a5b5", label: "洛日街偶遇护归" } }
        ]
      },
      {
        from: "villefort", to: "danglars", stroke: "#60756e", strokeWidth: 1.8, dash: "3 4",
        pill: { x: 248, y: 206, w: 108, fill: "#141f1c", stroke: "#60756e", strokeOpacity: 0.68, textColor: "#9cc7b8", fontSize: 10, label: "同夜殊途" },
        states: [
          { whenRel: "rel_aix_departure", stroke: "#6b9e8d", strokeWidth: 2.2, dash: "", pill: { stroke: "#6b9e8d", textColor: "#a8dfd0", label: "一赴巴黎·一安眠" } },
          { whenChar: "danglars", stroke: "#6b9e8d", strokeWidth: 2.0, dash: "4 2", pill: { stroke: "#6b9e8d", textColor: "#a8dfd0", label: "法老号志得意满" } }
        ]
      }
    ]
  }
});
