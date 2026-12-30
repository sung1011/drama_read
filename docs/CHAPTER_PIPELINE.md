# 剧读 DramaRead · 多 Agent 章节编译流水线规范（Living Spec）

> **活文档铁律（Living Document Rule）**
> 1. **制作任何新章节（第 4 章及以后）时，必须严格按本流水线执行**，不可跳步、不可省略独立保真审计与双端真机截图验收。
> 2. **持续演进同步**：今后只要对渲染引擎、画幅比例、美术锁脸规范、追光系统、配音/TTS 架构、懒加载分桶缓存或校验脚本做了任何优化，**必须在同一次提交中同步更新本文档（及配套项目技能 `drama-read-chapter-pipeline`）**，并在文末「迭代记录」追加版本号与变更说明。

---

## 1. 总览：6 大专业 Agent 分工与编排拓扑

《剧读》的核心目标不是做“速读摘要”，而是将公版经典原著**信息零减少**地编译为「3:4 精装有声互动剧」。为避免单个上下文既当作者又当裁判导致漏细节、串脸、剧透或坐标漂移，整条生产线按 **6 个专业角色** 拆解，采用 **「串行定纲 → 三路并行产出与独立审计 → 装配验收发布」** 的拓扑执行：

```text
公版原著单章全文（1846 英文公版全译本 Project Gutenberg #1184） + 跨章记忆与防剧透账本
                         │
                         ▼
         ① 考据拆解 Agent（Archivist / Fact Extractor）
         产出：原子事实清单 FACT_MANIFEST + 时代注释 + 按需加载无删节中英全文 data/source-chXX.json
                         │
                         ▼
         ② 编剧与交互导演 Agent（Scriptwriter & Director）
         产出：分幕剧本 SCRIPT + 勘查/回响/推理节点 + 分镜与出场需求表
                         │
       ┌─────────────────┼─────────────────┐
       ▼（并行）         ▼（并行）         ▼（并行）
③ 美术生图 + VLM质检  ④ 离线配音与声景  ⑤ 独立无损保真审计 Agent
· 复用共享立绘资产    · 维护全书声线表  · 【强制独立上下文】交叉核验
· 群像定妆拼版锁脸    · 24kbps .m4a     · 核查 100% 原子事实覆盖
· 3:4 纵深锁脸场景      神经拟真精配    · 拦截超前剧透与原著偏差
· 标尺网格+回画验收   · 映射场景声景    · 不通过则打回 ② 修订
       │                 │                 │
       └─────────────────┴─────────────────┘
                         │（三路全部通过 Gate）
                         ▼
         ⑥ 工程装配与实机验收 Agent（Builder & Verifier）
         · 压图 768×1024 / 256×256 WebP + 写 data-chXX.js & data/source-chXX.json
         · 注册 catalog.js（含 sourceUrl / audioAssets / rev 与上章 nextChapterId）
         · 跑语法 / 体积预算 / 追光覆盖率 / 无删节中英完整性脚本
         · 无头 Chrome 桌面 1366×800 + 竖屏 390×844 实机回归验收
         · 直推 main + 跟踪 GitHub Actions Pages 部署绿灯
```

### 角色与模型/工具映射表

| 编号 | Agent 角色 | 推荐执行方式 | 核心职责 | 不可妥协的红线（Hard Gate） |
| :---: | :--- | :--- | :--- | :--- |
| **①** | **考据拆解 Agent** | 强推理 LLM / `research` 子 Agent | 拉取权威 1846 英文公版全译本（Project Gutenberg #1184）；拆解原子事实 `FACT_MANIFEST`；产出按幕分段的 100% 无删节逐段中英全文 `data/source-chXX.json`、离线回退摘录 `SOURCE_SECTIONS`（`cn`+`en`）与 `HISTORICAL_NOTES`；维护跨章防剧透边界 | 不允许自行编造原著不存在的剧情；`data/source-chXX.json` 必须 100% 保留全部英文段落并逐段完整直译中文（严禁法文、严禁省略号与缩略） |
| **②** | **编剧与交互导演 Agent** | 文学型主 Agent | 将原著编排为 4–6 幕可演出剧本 `SCRIPT`，设计 `INSPECT`、`ECHO_CHOICE`、`DEDUCE`、实体词条 `ENTITIES` 与 `QA_PRESETS` | **单拍硬门禁 `≤ 48` 字**（`verify_chapter.mjs` 强制拦截超长拍）；每条 `FACT_MANIFEST` 至少被 1 个主线/热点/抉择节点 `covers` 覆盖；面向读者文案严禁暴露 `Tier 1/4套情绪/锁脸/原子事实` 等内部研发黑话；`ECHO_CHOICE` 分支必须在 2–4 拍内收束回原著正史 |
| **③** | **美术总监 + 生图 + VLM 质检** | 图像生成模型 + 多模态视觉审图 | 共享立绘复用检查；新角色 5 维防撞脸基准像 + 3–4 情绪锁脸头像；群像拼版与 `3:4` 纵深构图多图锁脸场景图；网格标尺读数与回画验收 | 场景人物必须与对话头像同一张脸；老角色严禁重画变脸；单张图绝不出现文字/气泡/边框；看图逐个核准 `STAGE_ANCHORS` 与 `INSPECT` 坐标 |
| **④** | **声优与音画编排 Agent** | `scripts/synthesize_voices.py` + `ffmpeg` + 声景编排 | 为本章新角色在 `SPEAKERS` 与 `STORY_BIBLE.json` 登记跨章固定声线；批量合成 24kbps 全端通用 AAC（`.m4a`）神经拟真情感音轨；为新舞台映射 `AMBIENT_SCENE_MAP` 场景声景 | 仅使用纯正 `zh-CN` 普通话 Neural 声线（不混粤语/台湾腔）；单句 `≤ 95 KB`、单章 `≤ 2200 KB`；音频完播是自动推进唯一真相源，保留 Web Speech 无缝降级 |
| **⑤** | **独立无损保真审计 Agent** | **独立子 Agent**（`invoke_subagent`，隔离上下文） | 对照 1846 英文原著全文与 `data/source-chXX.json` 独立审查 `FACT_MANIFEST`、`SCRIPT`、`ENTITIES.bioByAct` 与 `STAGE_ANCHORS` | **严禁编剧自审！** 必须确认 100% 事实覆盖、单拍 `≤ 48` 字、零超前剧透、别名无漏链、人物性格与原著一致；不达标打回 ② 修正 |
| **⑥** | **工程装配与实机验收 Agent** | 主 Agent + 自动化脚本 + Chrome DevTools MCP | 压缩 WebP、生成 `data-chXX.js` / `data/source-chXX.json` / `assets/chXX/audio/*.m4a`、更新 `catalog.js` / `STORY_BIBLE.json`、跑自动化门禁与双端回归拼图验收并部署 | `verify_chapter.mjs`、`optimize_assets.py --check`、`verify_ui.mjs` 全绿灯、控制台零报错、GitHub Actions 绿灯 |

---

## 2. 分阶段执行 SOP 与质量门禁

### Stage 1 · 考据拆解（中英无删节全文 + 原子事实底稿）
1. **先读跨章连续性账本 [`docs/STORY_BIBLE.json`](./STORY_BIBLE.json)**：开工前锁定当前进度前沿的防剧透红线、已登场角色的 5 维外观锚点与声线参数、以及未回收伏笔台账，避免百章长篇上下文膨胀与设定漂移。
2. **拉取权威公版原文**：《基督山伯爵》统一以 **1846 英文公版全译本（Project Gutenberg #1184，*The Count of Monte Cristo*）** 为唯一事实与双语对照基准（不使用法文原文），绝不依赖二次改编或删节本。
3. **输出 `FACT_MANIFEST`**：每章拆出约 **16–24 条原子事实**（编号 `FXX_01` ~ `FXX_NN`），每条包含 `id`、`act`、`mode`、`label`、`detail`。
4. **产出按需懒加载无删节全文 `data/source-chXX.json`**：按幕次切分、逐段配对 `{ "cn": "...", "en": "..." }`（剔除 Gutenberg 原始图版号如 `0023m`，保留 100% 全部正文段落、零省略号），供「📖 原文」抽屉中英逐段对照（支持 `_italic_` 斜体与粘性中英开关）；同时在 `data-chXX.js` 的 `SOURCE_SECTIONS` 中保留轻量 `cn` + `en` 离线回退摘录，供桌面端「本幕原著对照」卡片与离线兜底展示。

### Stage 2 · 编剧与交互导演
1. **单拍字数与纯声口双铁律（`≤ 48` 字 + 纯第一人称）**：
   - **单拍字数硬门禁（`≤ 48` 字）**：主线台词与旁白（`SCRIPT[].text`）必须保持明快戏剧口语节拍，**严格控制在 `≤ 48` 字/拍**（由 `scripts/verify_chapter.mjs` `MAX_BEAT_CHARS = 48` 自动强制验收，长句须按戏剧停顿拆拍并分别配音），确保桌面与手机竖屏单眼可读、绝不撑破对话槽。
   - **纯第一人称声口铁律**：凡 `speaker !== "narrator"` 的角色拍，正文**严禁混入第三人称旁白描写或其他角色的直接引语**（内心独白可标 `（暗忖）` / `（低语）`），动作转场与他角发言必须独立拆拍，确保神经拟真配音与角色情绪头像 100% 不串戏。
2. **每章标准交互配比（`v4.0.0` 九类无损典藏互动）**：
   - **画面勘查（`INSPECT`）**：1–2 处，每处 3–4 个实景细节热点（`hotspots`，`title` 建议用 `短标签 · 副标题` 避免画边裁切），承载环境描写与隐性伏笔。
   - **仿真书信 / 证物亲检（`DOCUMENT_INSPECT`）**：全书 100% 章标配（第一卷 27/27 章），展开 19 世纪棉纸仿真信纸（支持折痕、3D 火漆封缄、`handwritingStyle: "left-slanted"` 倒斜伪迹与 1846 英文原著摘录），点击信纸内 2–4 处高亮破绽条款（`document.marks`）同步收录原子事实与线索，并归档至卷宗「历史证物藏书柜」。
   - **潜台词翻面（`node.subtext`）**：在笑面虎/双面人角色的关键 `BEAT` 挂载可选 `subtext: { label, text }`，台词下方出现「掀开面具」胶囊，点击展开原著真实心理算计并自动暂停追番，零破坏兼容既有章节。
   - **跨章伏笔回收卡（`node.callback`）**：在回收前章草蛇灰线的 `BEAT` 挂载可选 `callback: { fromLabel, title, quote, note }`，触发非阻塞金色回收胶囊与羊皮纸对照弹卡（必须严守当幕防剧透边界并核准原章幕次）。
   - **同刻异地怀表切镜条（`node.timeCut`，`v4.0.0` 新增）**：在跨视角同刻并行的开场拍（如 Ch.06 / Ch.09）挂载 `timeCut: { label, note }`，以黄铜怀表切镜条强化双线倒计时张力（移动端须 `grid-column: 1 / -1` 单行省略防挤压 `3:4` 舞台）。
   - **触觉高潮微仪式（`node.ritual`，`v4.0.0` 新增）**：在全书标志性高潮拍（每卷精选 4–6 处）挂载 `ritual: { id, kind, eyebrow, title, desc, ... }`，支持 4 种零音频漂移可复用机制——`heat_reveal`（烛火炙烤隐墨显影）、`rhythm_knock`（敲击石墙声波监听）、`hold_burn`（长按壁炉焚信 / 支持自定义 `holdLabel` 与 `progressUnit` 复用于硝石点火）与 `swipe_cut`（滑动小刀割开缝线）；所有仪式必须严守当幕零剧透、配有程序化物理音效与右下角无障碍一键完成按钮。
   - **命运回响（`ECHO_CHOICE`）**：1–2 处，提供 1 个原著正史选项（`isCanon: true`）与 1–2 个「假如」短分支（`echoBeats` 演完自动收束回正史，题干与选项绝不可提前引用后续拍尚未发生的台词），选择倾向自动记入「Ex Libris 剧读宿命手账」四维性格雷达（赤诚/城府/铁血/仁悯）。
   - **三模态章末洞察推理（`DEDUCE`，`v4.0.0` 升级）**：1 处，保留规范 `options` 兼容的同时支持 `mode: "choice"`（经典三选一）、`mode: "link"`（SVG 暗红连线侦探板，需 3–4 组 `linkPairs` + `suspectOrder` + 已在 `ASSETS` 登记的 `avatarKey`）与 `mode: "contradict"`（原著笔录对质，3–4 条 `clauses` 且严格仅有 1 条 `isContradiction: true`），答对后按 `deduceUnlockRel` 点亮本章 `RELATION_GRAPH` 暗红阴谋线并进入结幕吸收报告。
3. **内联实体词条与离线零剧透检索（`ENTITIES` / `QA_PRESETS`）**：所有人名与关键地标/典故必须录入 `aliases`（按长词优先自动超链）、准确的 `meta`（含年龄/身份/地标属性供本地知识库精确检索）与按幕推进的 `bioByAct: [{ minAct, ... }]`，严禁超前剧透（注意引擎在当前幕次 `< bioByAct[0].minAct` 时会回退首条，早期幕次出现的词条必须有低 `minAct` 快照；同时桌面伴读卡按 `node.sourceIdx` 加载当幕摘录，须保证每拍 `sourceIdx === act - 1` 严禁跨幕提前透出后幕原著）；撰写 3–5 条 `QA_PRESETS` 供「🔍 检索」抽屉与离线知识库联合检索。
4. **读者友好文学文案规范**：面向读者的章节卡、角色 `tier`/`castPreview[].meta`、结幕文案与热点提示一律使用自然文学表述，**禁止暴露 `Tier 1/2/3`、`4套情绪`、`锁脸`、`原子事实: FXX`、原始字节体积等内部工程黑话**（技术审计指标仅保留在「覆盖率审计」与「进度与缓存」抽屉内）。

### Stage 3 · 美术生图、锁脸规范与 VLM 质检
1. **资产复用优先原则**：
   - 先核对 [`docs/STORY_BIBLE.json`](./STORY_BIBLE.json) 与 [`js/catalog.js`](../js/catalog.js) 中的 `DRAMA_SHARED_ASSETS` 及已有章节目录。
   - 凡跨章复出角色（如爱德蒙、唐格拉尔、卡德鲁斯、莫雷尔、梅塞苔丝、费尔南等），**直接复用已有立绘路径，严禁重新生成头像导致变脸**。
2. **新角色 5 维防撞脸人设 + 锁脸情绪套图**：
   - 任何新登场的重要角色，必须先用 5 维差异化设计（体型轮廓、年龄脸型、标志发型/胡须、专属服装色板、随身标志物）生成 1 张 `1:1` 基准定妆像（`neutral`）；
   - 再以基准像作为 `ImagePaths` 参考图，锁脸生成 **2–3 张差异情绪头像**（共 3–4 张情绪，压缩为 `256×256` WebP，单张 `≤ 20 KB`）。
3. **`3:4` 竖屏纵深母版场景画（全书统一单母版）**：
   - **统一画幅**：所有场景画 / CG 一律采用 **`3:4` 竖屏纵深构图**（禁止再画 16:9 横图，也不维护双套图），通过「前景道具/人物 + 中景对手 + 远景高塔/海港/山丘」分层排版，使手机竖屏与桌面精装左栏均实现 **0% 裁剪、远近双目标同框**。
   - **多图锁脸（含 4–6 人群像拼版突破 3 图上限）**：场景中尽量让当前对话人物同框出现。
     - **1–3 位出场角色**：直接把高分 `neutral`（或对应情绪）原图传入 `ImagePaths`（最多 3 张）；
     - **4–6+ 位群像大场面**（如订婚宴、法庭等）：先运行 [`scripts/make_cast_sheet.py`](../scripts/make_cast_sheet.py) 从 `STORY_BIBLE.json` 自动合成一张编号色框定妆拼版图（`--raw-dir` 优先选用高分原图）并生成对应多角锁脸提示词，作为 1 张参考图传入 `ImagePaths`，再留出剩余 2 个参考位给焦点人物或关键道具：
       ```bash
       python3 scripts/make_cast_sheet.py --chars edmond mercedes father morrel danglars caderousse --out <scratch/cast_sheet.png>
       ```
   - **画风统一**：19 世纪欧洲钢笔淡彩水彩插画风（细棕墨勾线、温暖地中海自然光、无文字、无对白气泡、无外框）。
   - **压缩规格**：使用 Pillow `LANCZOS` 缩放为 **`768×1024` WebP**（`method=6`，质量自适应压至 `≤ 140 KB`，硬预算 `≤ 150 KB`）。
4. **网格标尺标定与锚点回画验收（[`scripts/grid_preview.py`](../scripts/grid_preview.py)）**：
   - **成图质检**：逐张肉眼/VLM 审图，确认人脸未崩、服饰标志物准确、剧本提及的关键道具/地标全部入画；不合格立即重画。
   - **10% 标尺网格读数**：生成 `3:4` 场景图后，先运行 `python3 scripts/grid_preview.py --grid <img_path> --out <scratch/grid.png>` 叠加 10%/5% 坐标刻度尺，让 VLM 直接照尺读出精确百分比坐标 `(x, y, w, h)`（误差压至 `±1%`），填入 `STAGE_ANCHORS[stageKey].chars` / `.props` 与 `INSPECT` `hotspots`；遇复杂对白存在关键词撞车或叙述性镜头需指定精准焦点时，可直接在节拍上声明 `node.spotlights: ["anchor_key"]`（`resolveStageSpotlights()` 原生支持，确保 100% 精准追光不误触）。
   - **锚点回画验收拼图**：写入 `data-chXX.js` 后，运行 `python3 scripts/grid_preview.py --anchors --chapter chXX --out <scratch/anchors_proof>` 自动把金框（角色）、青框（景物）与红点（勘查热点）回画到 `3:4` 场景图上并拼成整章验收表，**不开浏览器即可一键肉眼核准全部落位**（预览图统一输出到临时目录，严禁提交进 Git）。

### Stage 4 · 离线神经拟真配音与 8 套影院声景编排规范
1. **跨章固定声线表（双层兜底）**：
   - 在 `SPEAKERS` 中登记本章所有发言人，跨章老角色严格沿用 [`docs/STORY_BIBLE.json`](./STORY_BIBLE.json) 的 `defaultPitch`、`defaultRate`、`ring`、`gender` 与神经拟真声线配置（`neuralVoice`、`neuralRate`、`neuralPitch`）；新角色可直接填写 `ringColor` 与 `sampleLine`，无需改 `css/styles.css` 或 `js/app.js`。
2. **主路径 · 离线神经拟真情感配音（[`scripts/synthesize_voices.py`](../scripts/synthesize_voices.py)）**：
   - 新章剧本定稿后，一键批量合成整章所有主线拍、`DOCUMENT_INSPECT` 导语与 `ECHO_CHOICE` 回响分支音轨（自动按角色情绪叠加语速/音高韵律微调、响度标准化 `-16 LUFS`、裁切头尾静音、增量 SHA-1 缓存）：
     ```bash
     python3 scripts/synthesize_voices.py --chapter chXX --format m4a --bitrate 24k --sync
     ```
   - 默认编码为 **24kbps 单声道 24kHz AAC (`.m4a +faststart`)**（100% 兼容 iOS Safari / 微信 / Android / 桌面全端；亦支持 `--format opus` 或 `--import-dir` 导入外录人声），预算硬门禁：**单句 `≤ 95 KB`、单章 `≤ 2200 KB`**；`--sync` 自动写入 `data-chXX.js` 的 `AUDIO_CLIPS` 与 `catalog.js` 的 `audioAssets`（按章懒加载进独立 SW 桶）。
3. **8 套影院级场景声景（`AMBIENT_SCENE_MAP` 强制 100% 显式映射）**：
   - 在 [`js/app.js`](../js/app.js) 的 `AMBIENT_SCENE_MAP` 中**必须**为本章每个新 `stage` 显式映射至对应程序化声景（`harbor` 海港波涛 / `attic` 阁楼钟摆 / `tavern` 酒馆喧嚣 / `catalan` 山坡海风 / `dungeon_drip` 地牢水滴回响 / `palace_hearth` 宫廷壁炉噼啪 / `study_quill` 司法书房时钟 / `storm_cliff` 暴风悬崖海浪），`verify_chapter.mjs` Gate 7e 强制检查全库舞台 0 遗漏，切场时自动平滑淡入淡出。
4. **兜底路径 · 零静默自动降级与偏好持久化**：
   - `SoundEngine` 内置下 2 拍零延迟预加载；当弱网/离线未缓存、浏览器解码异常或用户在「声优设置」切换为系统语音时，自动无缝降级回 Web Speech API（旁白锁定 `Google 普通话（中国大陆）` `pitch = 1.0`），并将用户选角 `userOverrides`、音源模式与中英开关持久化至 `localStorage`。

### Stage 5 · 独立无损保真审计（机审 + 独立子 Agent 智审）
1. **确定性机审（0 误差）**：先执行 `node scripts/verify_chapter.mjs`，由程序精确核验 100% 原子事实覆盖（含 `DOCUMENT_INSPECT` `document.marks` 与 `ritual.covers`）、单拍字数 `≤ 48` 字硬门禁、资源（含 `.m4a` 音轨与 `data/source-chXX.json` 无删节中英段落）零缺失零孤儿、`pov`/`hotspots`/`document`/`ritual`/`timeCut`/`deduce (link & contradict)` Schema 完整、全库 `AMBIENT_SCENE_MAP` 100% 映射、追光命中率 `≥ 90%`、跨章声线防漂移、`RELATION_GRAPH` 节点边完整性及 `STORY_BIBLE.json` 同步。
2. **导出精简审计包（去噪 + 启发式剧透扫描）**：
   ```bash
   node scripts/export_audit_pack.mjs chXX --out <scratch/chXX_audit_pack.md>
   ```
   自动剔除坐标/路径噪声，导出完整剧本、`DOCUMENT_INSPECT` 书信与破绽、`subtext` 潜台词、`callback` 跨章伏笔、`ENTITIES` 与 `SOURCE_SECTIONS` / `data/source-chXX.json` 统计，并在顶部列出启发式剧透词命中清单与潜在漏链人名清单，把子 Agent 的上下文 100% 聚焦在语义审查上。
3. **独立语义保真审计（必须隔离上下文）**：**严禁编剧自审！** 必须调用独立子 Agent（`invoke_subagent`），传入「1846 英文公版原著全文 + `data/source-chXX.json` + [`docs/AUDIT_RUBRIC.md`](./AUDIT_RUBRIC.md) 五维评分标准 + 导出的审计包」，逐项出具结构化 `PASS / REJECT` 结论。
4. **打回机制**：机审或独立子 Agent 审计发现任何 Blocking Issue，立即退回 Stage 2/3 修复（若改动对白须重跑 `synthesize_voices.py --chapter chXX --sync`）并复审，直到五维全部 PASS。

### Stage 6 · 零硬编码工程装配、实机验收与部署上线
自 `v2.2` 起，引擎已全面数据驱动化（`v3.0.0` 升级「典藏精装沙龙 · Édition de Luxe」视觉体系；`v4.0.0` 升级触觉高潮微仪式 `RITUAL`、三模态章末推理 `choice`/`link`/`contradict`、8 套影院声景、Ex Libris 宿命手账与历史证物藏书柜、1815–1829 地中海古海图「航海图」标签页及同刻异地怀表切镜条 `timeCut`）。**新增常规章节时，无需修改 `index.html`、`css/styles.css` 或 `sw.js`**（仅需在 `js/app.js` 的 `AMBIENT_SCENE_MAP` 注册新舞台声景，并在有新历史证物或新地理坐标时同步追加 `RELIC_ARCHIVE_MANIFEST` / `ATLAS_PLACES`），其余全部数据登记：
1. **编写章节数据与无删节中英全文**：
   - `js/data-chXX.js`：按标准 Schema 挂载到 `window.DRAMA_CHAPTERS.push({ ... })`，包含 `FACT_MANIFEST`, `ENTITIES`, `EMOTION_LABELS`, `SPEAKERS`（支持 `ringColor` / `sampleLine`）, `STAGE_ANCHORS`, `ACTS`, `SCRIPT`（全拍 `≤ 48` 字，支持 `BEAT`+`subtext`/`callback`、`INSPECT`、`DOCUMENT_INSPECT`、`ECHO_CHOICE`、`DEDUCE` 内含 `deduce.unlockRel`）, `HISTORICAL_NOTES`, `SOURCE_SECTIONS`（`cn` + `en` 离线回退）, `QA_PRESETS`, `AUDIO_CLIPS`（由 `synthesize_voices.py --sync` 自动写入）, `endingTitle`, `endingQuote`, `deduceSummary`, `endingPlate`, `deduceUnlockRel`, `RELATION_GRAPH`（`{ viewBox, nodes, edges }`）。
   - `data/source-chXX.json`：按需懒加载的 100% 无删节逐段中英全文（`.github/workflows/deploy.yml` 已自动打包 `data/`，`sw.js` 自动归入对应章节缓存桶）。
2. **联动更新 3 处数据清单**：
   - **上一章 `js/data-ch(XX-1).js`**：将 `nextChapterId` 指向上线的新章 `chXX`。
   - **[`js/catalog.js`](../js/catalog.js)**：新增新章目录对象（含精确 `sizeLabel`、`rev: 1`、`arcEvolution: { arcTag, conspiracyMilestone, castEvolution }` 供全书卷宗总览零剧透演化脉络使用、面向读者的角色身份 `castPreview[].meta`、`roadmapBadge`、`scriptUrl`、`sourceUrl`、`speakers`、`castPreview`、`sharedGroups`、`chapterAssets`、`audioAssets`），更新上一章 `nextChapterId` 与 `rev`，更新 `DRAMA_UPCOMING_CHAPTERS` 路线图预告，递增 `DRAMA_CATALOG_VERSION`。如新角色将在多章复用，将其头像组加入 `DRAMA_SHARED_ASSETS`（`sw.js` 通过 `SYNC_REVS` 动态同步共享缓存，无需手改正则）。
   - **[`docs/STORY_BIBLE.json`](./STORY_BIBLE.json)**：将 `chXX` 追加到 `book.completedChapters`，更新 `nextChapter`、`currentTimeline`、`antiSpoilerBoundary`、新角色档案（含 `neuralVoice` / `neuralRate` / `neuralPitch`）与伏笔台账。
   - *(仅当额外改动了 App Shell 代码 `index.html` / `css/styles.css` / `js/app.js` / `js/catalog.js` 时)*：**同步递增 [`sw.js`](../sw.js) 的 `SHELL_VERSION` 与 [`index.html`](../index.html) 的 `?v=` 版本参数**（`verify_chapter.mjs` 会强制校验二者一致）。
3. **强制预推送本地一键门禁（全部绿灯才允许 commit，前两项同时挂入 CI `.github/workflows/deploy.yml`）**：
   ```bash
   # 1) 全量自动化门禁（语法 / Shell版本同步 / 单拍<=48字 / 结幕声明字段 / PWA wide+narrow 截图 / 目录链与体积 / 无孤儿资源 / 无删节中英全文 / 100%事实 / DOCUMENT_INSPECT结构 / 追光命中率 / 声线防漂移 / Story Bible 同步）
   node scripts/verify_chapter.mjs

   # 2) 全库 WebP / 截图 / 图标 / 分章音轨体积预算审计
   python3 scripts/optimize_assets.py --check

   # 3) 双端无头 Chrome 自动化布局、A11y 语义、新互动点击、真实 .m4a 解码、懒加载中英全文、台词回看、离线零剧透检索、全书总览、Canvas 900x1600 分享海报与幕布存档保护回归测试
   node scripts/verify_ui.mjs --chapter chXX --out <scratch/ui_proof>
   ```
4. **肉眼终审拼图**：
   - 用多模态识图（`view_file`）打开 `verify_ui.mjs` 生成的 `ui_regression_chXX.png` 回归拼图（桌面追光舞台与台词回看流、`DOCUMENT_INSPECT` 信纸、桌面 `INSPECT` 热点、桌面数据驱动关系墙、手机竖屏无裁剪舞台与单行快捷控键）、`poster_chXX.png` 分享海报以及 `grid_preview.py` 生成的 `chXX_anchors_sheet.png`，确认视觉观感全部过关。
5. **直接推送与线上部署验收**：
   - 提交全部更改并 `git push origin main`（严禁对 `main` 强推；若远端有新提交先 `git fetch` 安全变基并复测）。
   - 使用 `gh run list` / `gh run watch --exit-status` 确认 GitHub Actions `Deploy DramaRead to GitHub Pages`（含自动跑 `optimize_assets.py --check` 与 `verify_chapter.mjs`）绿灯通过后再向用户汇报提交哈希与线上状态。

---

## 3. 迭代记录（Changelog）

| 版本 | 日期 | 变更摘要 |
| :---: | :---: | :--- |
| **v1.0** | 2026-12-27 | 前 3 章（Ch.01–Ch.03）单会话原型打样完成：确立公版无损拆解、5 维防撞脸多情绪锁脸头像、多章引擎、防剧透词条弹窗、Google 普通话默认旁白与 PWA 离线部署。 |
| **v2.0** | 2026-12-27 | 接入语音完播唯一真相源同步与云端标点分片；接入统一「黄铜追光脉冲」特效；上线按章懒加载（`js/catalog.js`）与多桶优先级 Service Worker 缓存（`sw.js` v2）及 60% 进度预取下一章。 |
| **v2.1** | 2026-12-27 | 全书统一切换为 **`3:4` 竖屏纵深单母版**（`768×1024` WebP）+ 桌面端「左画右文」精装双栏剧场 + 移动端零裁剪全幅舞台；正式建立本多 Agent 章节编译流水线文档与配套可执行技能。 |
| **v2.1.1** | 2026-12-27 | App Shell 静态资源接入 `SHELL_VERSION` + `?v=` 版本戳、`updateViaCache: "none"` 注册、Shell 代码网络优先路由及 `SYNC_REVS` 自动淘汰旧章节缓存桶，杜绝老客户端 SW 错配。 |
| **v2.2** | 2026-12-27 | **P0 流水线工程化升级**：① 零硬编码引擎（关系墙 `RELATION_GRAPH`、章末解锁 `deduceUnlockRel`、首映动态路线图、`sw.js` 动态共享缓存、`SPEAKERS.ringColor`/`sampleLine` 全部数据驱动，新增章节无需改动引擎/HTML/CSS/SW）；② 新增一键自动化门禁 [`scripts/verify_chapter.mjs`](../scripts/verify_chapter.mjs) 并接入 GitHub Actions CI；③ 建立跨章连续性防剧透账本 [`docs/STORY_BIBLE.json`](./STORY_BIBLE.json)。 |
| **v2.3** | 2026-12-27 | **P1 视觉精度与自动化回归套件**：① 新增 [`scripts/grid_preview.py`](../scripts/grid_preview.py)（10%/5% 坐标标尺叠图 + 全章金/青/红锚点回画验收拼图）；② 新增 Stage 5 语义审计包导出器 [`scripts/export_audit_pack.mjs`](../scripts/export_audit_pack.mjs)（去噪 + 启发式剧透与漏链扫描）与五维评分标准 [`docs/AUDIT_RUBRIC.md`](./AUDIT_RUBRIC.md)；③ 新增零外部依赖双端无头 Chrome 回归测试器 [`scripts/verify_ui.mjs`](../scripts/verify_ui.mjs)（`1366×800` + `390×844` 25 项断言 + 自动 2×2 拼图）。 |
| **v2.4** | 2026-12-27 | **P2 群像锁脸与离线神经拟真配音**：① 新增群像定妆拼版工具 [`scripts/make_cast_sheet.py`](../scripts/make_cast_sheet.py)（从 `STORY_BIBLE.json` 自动合成 4–6 人色框拼版图与锁脸提示词，突破 3 参考图限制）；② 新增离线神经拟真配音合成与同步工具 [`scripts/synthesize_voices.py`](../scripts/synthesize_voices.py)（`edge-tts` + `ffmpeg` 响度标准化 + 24kbps 全端通用 AAC `.m4a` + 情绪韵律微调 + 增量缓存），并为第 1–3 章实装全部 **141 条**精配音轨（`3696.2 KB`，按章懒加载）；③ 升级 `SoundEngine` 支持下 2 拍预加载、音源切换与 Web Speech 无缝降级兜底，升级 `verify_ui.mjs` 实测真实 `.m4a` 解码。 |
| **v2.5.0** | 2026-12-27 | **无删节英文双语原文 + 4 场景声景 + 首映存档保护**：① 全面移除法文、切换为 **1846 英文公版全译本（Project Gutenberg #1184）**，新增按需懒加载无删节中英全文 `data/source-ch01..03.json`（合计 **332 段**逐段中英配对、支持 `_斜体_` 渲染与粘性双语开关，纳入 `sw.js` 章节桶、`.github/workflows/deploy.yml` 打包与 `verify_chapter.mjs` / `verify_ui.mjs` 门禁）；② 升级 4 套场景自适应程序化声景（海港波涛 / 阁楼静室钟摆 / 酒馆喧嚣 / 山坡海风）随舞台平滑过渡，并持久化用户选角与桌面未解锁角色防剧透过滤；③ 上线首映幕布存档防误覆写保护（有进度隐藏从头按钮、默认「继续进度」+「静音继续」+ 二次确认「从头重温」）。 |
| **v2.6.0** | 2026-12-27 | **P1 体验精修与单拍硬门禁**：① 将「伪 AI 追问框」升级为**离线零剧透全库检索**（贯通已解锁 `ENTITIES` / `FACT_MANIFEST` / `HISTORICAL_NOTES` / `QA_PRESETS` / 已读 `SCRIPT`，支持人物年龄/欠款/航线等具体查询、未解锁幕次零剧透提示、直达档案/原文/回听按钮与坦诚离线未命中兜底）；② 桌面端右栏中段新增可点击渐隐「近 3 拍台词回看流」填补视觉留白，并在「📖 原文」抽屉新增移动端/全端通用「台词回看」标签页（同步修正残留「中法双语」文案）；③ 清理首映幕布与阅读界面全部内部研发黑话，修复章节卡左对齐与真 `3:4` 缩略图并去重底部路线图；④ 新增 **`MAX_BEAT_CHARS = 48` 单拍字数硬门禁**（将 Ch.03 拆分为 64 拍均长 34.7 字并重合成 69 条 `.m4a` 音轨至 1500.3 KB），上线桌面/移动端一触可达的「↻ 重听 (`R`)」与「倍速切换」快捷控键，加固声优覆盖持久化与一键复位。 |
| **v2.7.0** | 2026-12-27 | **P2 Lighthouse 满分、PWA 规范、全书成长体系与精装分享海报**：① 修复 Lighthouse 无障碍项（移除 `viewport` 中的 `maximum-scale=1.0, user-scalable=no`、将 `#curtain-chapter-picker` 改为语义 `role="group"` + `aria-pressed`、补齐图标按钮 `aria-label`），实测桌面端与移动端 **Accessibility / Best Practices / SEO 均达 100/100**；② 为 `manifest.webmanifest` 补齐 `1280×720` `wide` 桌面精装双栏截屏（`assets/screenshots/desktop_folio_wide.webp`，90.1 KB）并纳入 `optimize_assets.py` 与 `verify_chapter.mjs` 强门禁；③ 完成结幕数据彻底解耦（每章声明 `endingTitle`、`endingQuote`、`deduceSummary`、`endingPlate`、`deduce.unlockRel` 与 `catalog.js` 的 `arcEvolution`）；④ 上线**全书级成长体系**（累计沉浸剧读计时器、首映幕布全卷成长条、卷宗抽屉「全书总览」4 KPI 与零剧透跨章演化脉络）；⑤ 上线**Canvas `900×1600` 9:16 章末精装分享海报**（含真 `3:4` 插画、原著金句、吸收度与推理结论，支持一键下载 PNG / 原生分享 / 复制文案）。 |
| **v2.8.0** | 2026-12-27 | **三大无损互动玩法上线 + 第四章《阴谋》全流程首秀**：① 引擎新增 `DOCUMENT_INSPECT`（19 世纪羊皮纸火漆仿真书信亲检，支持左手倒斜伪迹、1846 英文原著摘录与条款破绽收集）、`SUBTEXT_REVEAL`（`BEAT` 级潜台词「掀开面具」翻面与自动暂停）与 `CALLBACK_TOAST`（跨章伏笔回收羊皮纸对照卡），并修复抽屉层叠在交互弹窗下方的 `z-index`（`64/66 > 56/58`）；② 全面升级 `verify_chapter.mjs`、`export_audit_pack.mjs` 与 `verify_ui.mjs` 统一验收单拍 `≤ 48` 字、结幕声明与分享海报、PWA 截图、无删节中英全文、离线零剧透检索、台词回看、首映存档保护与 `v2.8.0` 三项新互动实机点击；③ 严格走完 6 角色流水线交付 **第四章《阴谋》**（20/20 原子事实、89 段无删节中英全文 `data/source-ch04.json`、88 拍 `≤ 48` 字纯第一人称对白、3 幅真左手镜像锁脸 `3:4` 母画 + `AMBIENT_SCENE_MAP` 声景映射、93 条离线神经精配音轨、全书演化 `arcEvolution` 与 9:16 分享海报声明，历经 Stage 5 独立子 Agent 打回修订并最终 5/5 PASS），同时将「纯第一人称角色拍声口铁律」与「实体低幕次防剧透回退检查」固化入本规范。 |
| **v2.9.0** | 2026-12-27 | **第五章《订婚宴》群像锁脸交付 + 关系墙渐进防剧透规范**：① 首次大规模启用 `scripts/make_cast_sheet.py` 5–6 人高分辨率群像锁脸定妆拼版，交付 4 幅 `3:4` 群像精绘母画与 3 张马赛警务专员锁脸头像（`commissary`，并在 `synthesize_voices.py` 新增 `stern`/`gentle` 情绪韵律）；② 将跨章复现的 `morrel`、`father` 晋升至 `DRAMA_SHARED_ASSETS` 共享缓存桶并同步 `SHELL_VERSION = 2.9.0`、`AMBIENT_SCENE_MAP` 与 `SPEAKER_COLOR_FALLBACK`；③ 交付 **第五章《订婚宴》**（22/22 原子事实、142 段 1846 英文原版逐字无删节中英对照 `data/source-ch05.json`、90 拍 `≤ 47` 字纯第一人称对白、95 条离线神经精配音轨共 2103.2 KB、王室拘捕令 `DOCUMENT_INSPECT` + 阳台残席 4 热点 `INSPECT` + 5 处潜台词 + 3 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，历经 Stage 5 独立子 Agent 三轮审验最终 **5/5 PASS**）；④ 固化三条实战铁律：`RELATION_GRAPH` 默认节点/边文案必须严守第 1 幕零剧透并通过 `whenRel` 逐幕演进；`1:1` 情绪头像提示词必须显式锁定 `SOLO SINGLE-PERSON PORTRAIT` 防多画互动配角；所有跨章回调引文必须从源章节文件逐字核验。 |
| **v2.10.0** | 2026-12-27 | **第六章《代理国王检察官》交付 + 幕内防剧透词条分级**：① 交付 5 位贵族新角 13 张独人锁脸头像（`villefort`/`renee`/`marquise`/`marquis`/`salvieux`）与 3 幅 `3:4` 5 人群像锁脸母画，并在 `synthesize_voices.py` 新增 `charm`/`panic`/`alarmed` 情绪韵律、同步 `SHELL_VERSION = 2.10.0` 与 `verify_ui.mjs` 跨章检索映射表；② 交付 **第六章《代理国王检察官》**（20/20 原子事实、92 段无删节中英对照 `data/source-ch06.json`、71 拍 `≤ 47` 字纯第一人称对白、100% 追光命中率、76 条离线神经精配音轨共 1958.0 KB、皮热盛筵 4 热点 `INSPECT` + 检察署秘书急件 `DOCUMENT_INSPECT` + 4 处潜台词 + 2 处跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**）；③ 固化幕内防剧透细则：静态词条标题/别名按幕次拆分、未在默认人物表中的角色须配置 `unlockChars`、且中文无删节源文严禁残留 `_斜体_` 原始标记。 |
| **v2.11.0** | 2026-12-27 | **第七章《审讯》全复用零新立绘交付 + 运行时异常堆栈诊断**：① 将跨章复现的 `commissary`、`villefort` 晋升至 `DRAMA_SHARED_ASSETS` 共享缓存桶（0 张重复立绘），交付 3 幅锁脸 `3:4` 场景母画（议政街角求情 / 司法书房审讯 / 壁炉焚信高潮），同步 `SHELL_VERSION = 2.11.0`、`AMBIENT_SCENE_MAP` 并增强 `verify_ui.mjs` 运行时异常详情输出；② 交付 **第七章《审讯》**（20/20 原子事实、98 段 1846 英文逐字无删节中英对照 `data/source-ch07.json`、73 拍 `≤ 47` 字纯第一人称对白、94.4% 追光命中率、78 条离线神经精配音轨共 1810.5 KB、司法书房 4 热点 `INSPECT` + 警务查获封袋与厄尔巴岛密信封套 `DOCUMENT_INSPECT` + 4 处潜台词 + 3 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**）；③ 强化新章模板校验要点：必配 `emotionSets`/`endingCopy`/`endingHighlights`/`defaultUnlockedRels`、`INSPECT` 热点须用原著逐字真引、且 `HISTORICAL_NOTES` 严禁引入 1846 英文原著以外法文词。 |
| **v2.12.0** | 2026-12-27 | **第八章《伊夫堡》交付 + 全时序防剧透与注释可达性固化**：① 交付 2 位新角 6 张独人锁脸头像（`gendarme`/`jailer`）与 3 幅 `3:4` 锁脸母画（夜航黑岩伊夫堡 / 卡宾枪抵太阳穴 / 湿冷石室与十五级地牢），在 `synthesize_voices.py` 新增 `wry`/`sullen`/`amused`/`shrewd`/`shocked` 情绪韵律，同步 `SHELL_VERSION = 2.12.0`、`AMBIENT_SCENE_MAP` 与 `SPEAKER_COLOR_FALLBACK`；② 交付 **第八章《伊夫堡》**（20/20 原子事实、111 段 1846 英文逐字无删节中英对照 `data/source-ch08.json`、67 拍 `≤ 47` 字纯第一人称对白、96.9% 追光命中率、72 条离线神经精配音轨共 1741.4 KB、夜海坐标 4 热点 `INSPECT` + 伊夫堡收押签条 `DOCUMENT_INSPECT` + 4 处潜台词 + 3 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**）；③ 固化幕内全时序防剧透四要点：`INSPECT` 须置于揭示拍之后、全部 `HISTORICAL_NOTES` 必须有显式首幕或按幕解锁入口、`RELATION_GRAPH` 默认文案严守第 1 幕零剧透并善用 `whenChar`/`whenRel` 分步显影、`ENTITIES` 静态 `name`/`tier`/`meta` 不得提前泄露后幕转折。 |
| **v2.13.0** | 2026-12-27 | **第九章《订婚之夜》全复用零新立绘交付 + 证物信纸沉浸式世界观规范**：① 将跨章复现的 `renee`/`marquise`/`marquis`/`salvieux` 4 位圣梅朗府角色晋升至 `DRAMA_SHARED_ASSETS` 共享缓存桶（0 张重复立绘），交付 3 幅 `3:4` 锁脸母画（圣梅朗府书房密谈 / 暗夜门前对峙梅塞苔丝 / 加泰罗尼亚枯灯守夜至破晓），同步 `SHELL_VERSION = 2.13.0` 与 `AMBIENT_SCENE_MAP`；② 交付 **第九章《订婚之夜》**（18/18 原子事实、61 段 1846 英文逐字无删节中英对照 `data/source-ch09.json`、45 拍 `≤ 48` 字纯第一人称对白、90.7% 追光命中率、50 条离线神经精配音轨共 1249.1 KB、书房 4 热点 `INSPECT` + 侯爵证券抛售函与致萨尔维厄便笺 `DOCUMENT_INSPECT` + 4 处潜台词 + 4 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**）；③ 固化两项实战守则：`DOCUMENT_INSPECT` 羊皮纸正文须保持 100% 1815 年角色内视角书信体（不得混入提纲标签或旁白潜台词），以及哪怕未现身但全章高频提及的核心主角（如 `edmond`）也须登记入 `ENTITIES` 并按首次提及拍解锁以实现 0 漏链。 |
| **v2.14.0** | 2026-12-27 | **第十章《杜伊勒里宫的国王密室》交付 + 全 10 章里程碑与情绪图鉴零剧透守则**：① 交付 3 位巴黎宫廷新角 9 张独人锁脸头像（`louis18` 4 态 / `blacas` 3 态 / `dandre` 2 态）与 3 幅 `3:4` 锁脸母画（杜伊勒里拱窗密室 / 御前风尘奏对 / 当德雷惨白剧颤现身门廊），同步 `SHELL_VERSION = 2.14.0`、`AMBIENT_SCENE_MAP` 与 `SPEAKER_COLOR_FALLBACK`；② 交付 **第十章《杜伊勒里宫的国王密室》**（20/20 原子事实、111 段 1846 英文逐字无删节中英对照 `data/source-ch10.json`、66 拍 `≤ 47` 字纯第一人称对白、100.0% 追光命中率、71 条离线神经精配音轨共 1753.8 KB、密室 4 热点 `INSPECT` + 二月二十日警务部常例密报 `DOCUMENT_INSPECT` + 4 处潜台词 + 4 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**）；③ 达成前十章全卷里程碑（198 条原子事实、1036 段无删节中英全文、32 幅 `3:4` 母画、58 张独人头像、698 条精配音轨，全 10 章双端 `verify_ui.mjs --all` 回归全绿）并固化 `emotionSets` 二元组 `[[key, label]]` 必须使用纯心境双字词（严禁写入泄露后幕动作的四字标签）与 `RELATION_GRAPH` 逐拍精准时序门禁，同步更新持久化项目技能 `drama-read-chapter-pipeline` 至 `v2.14.0`。 |
| **v2.15.0** | 2026-12-27 | **第十一章《科西嘉食人魔》交付 + 泛称别名隔离与首拍零剧透固化**：① 将跨章复现的 `louis18`/`blacas`/`dandre` 3 位宫廷角色晋升至 `DRAMA_SHARED_ASSETS` 共享缓存桶，交付 2 位新角 4 张独人锁脸头像（`noirtier` 3 态 / `germain` 1 态）与 3 幅 `3:4` 锁脸母画（胡安湾惊雷杜伊勒里风暴 / 亲解军官级荣誉军团十字勋章 / 马德里旅馆父亲推门而入），同步 `SHELL_VERSION = 2.15.0`、`AMBIENT_SCENE_MAP`、`SPEAKER_COLOR_FALLBACK` 与 `verify_ui.mjs` 第 11–15 章检索映射；② 交付 **第十一章《科西嘉食人魔》**（20/20 原子事实、95 段 1846 英文逐字无删节中英对照 `data/source-ch11.json`、73 拍 `≤ 47` 字纯第一人称对白、97.2% 追光命中率、78 条离线神经精配音轨共 1907.4 KB、杜伊勒里风暴 4 热点 `INSPECT` + 南方臂板急电与圣雅克街案情摘录 `DOCUMENT_INSPECT` + 4 处潜台词 + 4 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**）；③ 固化三条防幕内剧透细则：后幕新角色严禁绑定 `"男仆"` 等跨人物泛称别名以免在前幕劫持他角超链；`RELATION_GRAPH` 第 0 拍默认文案与 `defaultUnlockedNotes` 必须严守开场首拍零剧透；静态地标/勋衔词条按首次提及幕次拆分且严禁在中文注释残留 1846 原著以外法文词。 |
| **v2.16.0** | 2026-12-27 | **第十二章《父与子·诺瓦蒂埃》交付 + 变装立绘防剧透与前后连贯规范**：① 将跨章复现的 `noirtier` 晋升至 `DRAMA_SHARED_ASSETS` 共享缓存桶，新增 `noirtier_disguised` 易容独人头像与 3 幅 `3:4` 锁脸母画（马德里旅馆父子对峙 / 梳妆台前剃须换装 / 图尔农街窗畔目送瞒过密探），并在 `synthesize_voices.py` 新增 `disguised`/`intense`/`contempt` 情绪韵律、同步 `SHELL_VERSION = 2.16.0` 与 `AMBIENT_SCENE_MAP`；② 交付 **第十二章《父与子·诺瓦蒂埃》**（20/20 原子事实、85 段 1846 英文逐字无删节中英对照 `data/source-ch12.json`、59 拍 `≤ 48` 字纯第一人称对白、100.0% 追光命中率、64 条离线神经精配音轨共 1729.4 KB、旅馆对峙 4 热点 `INSPECT` + 巴黎警务部查缉密令 `DOCUMENT_INSPECT` + 4 处潜台词 + 3 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**）；③ 固化两条实战新铁律：凡属后幕变装/外貌巨变的专属头像（如 `noirtier_disguised`）严禁收入首拍可见的 `emotionSets` 缩略图墙，且变装后全部台词须贯通使用变装头像以防倒回蓄须旧装；各章 `nextChapterPreview` 须严守本章结幕悬念边界，绝不剧透下章反转。 |
| **v2.17.0** | 2026-12-27 | **第十三章《百日王朝》全复用零新立绘交付 + 6 幕防倒灌切分与声优卡片字段完整性固化**：① 全章 100% 复用共享池立绘（`villefort`/`morrel`/`mercedes`/`fernand`/`father`，0 张新增头像），交付 3 幅 `3:4` 锁脸母画（检察官书房口述请愿书 / 法罗角行囊诀别 / 老唐泰斯辞世与莫雷尔仗义奔丧），同步 `SHELL_VERSION = 2.17.0` 与 `AMBIENT_SCENE_MAP`；② 交付 **第十三章《百日王朝》**（20/20 原子事实、73 段 1846 英文逐字无删节中英对照 `data/source-ch13.json`、61 拍 `≤ 48` 字纯第一人称对白、96.6% 追光命中率、66 条离线神经精配音轨共 1724.7 KB、检察官书房 4 热点 `INSPECT` + 1815 年副署请愿书 `DOCUMENT_INSPECT` + 4 处潜台词 + 4 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**）；③ 固化两项关键规范：当同幕后半段出现重大生离死别或命运终局时应拆分为独立幕次（如拆出第 6 幕隔离法罗角诀别与老父辞世），彻底杜绝 `bioByAct` 同幕向前倒灌剧透；`SPEAKERS` 每位发言人必须完整声明 `tier`（`独立旁白`/`专属声优`）、`age`、`entityId`、`sampleLine` 与 `voiceNote`，杜绝 UI 徽章出现 `undefined`。 |
| **v2.18.0** | 2026-12-27 | **第十四章《两名囚徒》交付 + `AUDIO_CLIPS` 锚点标记防覆盖与继任同名角色分流规范**：① 将跨章复现的 `jailer`（安托万）晋升至 `DRAMA_SHARED_ASSETS` 共享缓存桶，交付 3 位新角 7 张独人锁脸头像（`inspector` 2 态 / `governor` 2 态 / `faria` 3 态）与 3 幅 `3:4` 锁脸母画（刺刀巡狱地牢 / 27 号灰泥圆圈几何演算 / 典狱署名册落笔“无从置议”），同步 `SHELL_VERSION = 2.18.0`、`AMBIENT_SCENE_MAP` 与 `SPEAKER_COLOR_FALLBACK`；② 交付 **第十四章《两名囚徒》**（20/20 原子事实、127 段 1846 英文逐字无删节中英对照 `data/source-ch14.json`、61 拍 `≤ 48` 字纯第一人称对白、98.3% 追光命中率、66 条离线神经精配音轨共 1728.2 KB、27 号地牢 4 热点 `INSPECT` + 1816 年伊夫堡大名册异手批注 `DOCUMENT_INSPECT` + 4 处潜台词 + 4 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**）；③ 固化两项硬性工程与防剧透守则：新章 `data-chXX.js` 必须使用 `// AUTO-GENERATED AUDIO_CLIPS START` / `END` 注释包裹 `AUDIO_CLIPS` 且严禁末尾残留重复空 `AUDIO_CLIPS: {}`（防覆盖全章音轨），合成后须核验 `Object.keys(ch.AUDIO_CLIPS).length === catalog.audioAssets.length`；遇继任同名官职（如“新任典狱长”）须通过长词优先路由至对应词条防止劫持前任头像。 |
| **v2.19.0** | 2026-12-27 | **第十五章《34号与27号》全复用零新立绘交付 + 15 章里程碑 + 匿名隔墙声线继承与注释可达性硬门禁**：① 将跨章复现的 `faria`（法利亚神父）晋升至 `DRAMA_SHARED_ASSETS` 共享缓存桶（0 张新增头像），交付 3 幅 `3:4` 锁脸母画（绝食暗牢与九时刮声 / 铁柄撬石掘壁遇横梁 / 次晨地面塌陷破壁跃入），同步 `SHELL_VERSION = 2.19.0` 与 `AMBIENT_SCENE_MAP`；② 在 `scripts/synthesize_voices.py` 新增 `SPEAKERS.<key>.voiceFrom` 声线继承支持（使未报明身份前的匿名说话人如 `earth_voice` 零漂移继承 `faria` 神经音色并在 UI 展示中性徽记），在 `js/app.js` 兼容 `unlockNote`/`unlockNotes`，在 `scripts/verify_chapter.mjs` 新增全库 **`HISTORICAL_NOTES` 可达性硬门禁**（顺手修复 `ch02` 的 `note_lamalgue` 与 `ch14` 的 4 条注释解锁）；③ 交付 **第十五章《34号与27号》**（20/20 原子事实、131 段 1846 英文逐字无删节中英对照 `data/source-ch15.json`、63 拍 `≤ 48` 字纯第一人称对白、**100.0%（61/61）追光命中率**、68 条离线神经精配音轨共 1744.6 KB、34 号掘壁现场 4 热点 `INSPECT` + 27 号地道角度勘误手记 `DOCUMENT_INSPECT` + 4 处潜台词 + 4 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**）；④ 达成前十五章全卷里程碑（**298 条原子事实、1547 段无删节中英全文、47 幅 `3:4` 母画、70 张独人头像、1040 条精配音轨**，全 15 章双端 `verify_ui.mjs --all` 回归全绿），固化“首映幕布 `cover` 严禁复用高潮 CG、匿名未揭晓发言人须用 `voiceFrom` 隐藏肖像与姓名、角色视角 `DOCUMENT_INSPECT` 严守人物认知边界、以及 `HISTORICAL_NOTES` 100% 可达性门禁”，同步更新持久化项目技能 `drama-read-chapter-pipeline` 至 `v2.19.0`。 |
| **v2.20.0** | 2026-12-27 | **第十六章《意大利学者》全复用零新立绘交付 + 第 16–20 章无剧透检索探针扩展**：① 全章 100% 复用共享池立绘（`edmond`/`faria`/`louis18`，0 张新增头像），交付 3 幅 `3:4` 锁脸母画（踏肩窥窗与三栅哨兵 / 跪地划图拒杀哨兵之辨 / 衬衫巨著与师徒钻入暗道高潮 CG），同步 `SHELL_VERSION = 2.20.0`、`AMBIENT_SCENE_MAP` 与 `verify_ui.mjs` 第 16–20 章零剧透检索探针；② 交付 **第十六章《意大利学者》**（20/20 原子事实、103 段 1846 英文逐字无删节中英对照 `data/source-ch16.json`、61 拍 `≤ 48` 字纯第一人称对白、96.6% 追光命中率、66 条离线神经精配音轨共 1656.7 KB、34 号四壁与山毛榉铁凿 4 热点 `INSPECT` + 法利亚铁凿划地地形与良知复核录 `DOCUMENT_INSPECT` + 4 处潜台词 + 4 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**，双端 UI 回归 24/24 全绿）。 |
| **v2.21.0** | 2026-12-28 | **Plan A 首映幕布视口锁定交互升级 + 第十七章《神父的牢房》交付**：① 面向长篇多章扩展重构首映幕布（`index.html`/`css/styles.css`/`js/app.js`/`js/catalog.js`）：新增数据驱动分篇筛选 `window.DRAMA_ARCS`（马赛阴谋 1–7 / 暗潮巴黎 8–13 / 伊夫堡 14–20）与「🎯 定位进度」按钮，桌面端锁定「左独立滚动目录 + 右固定 `3:4` 零剧透预览与常驻底部操作坞」精装双栏，手机端锁定 `100dvh` 三区布局（单行顶栏 + 横滑分篇 + 独立滚动目录 + **底部吸底常驻操作坞**），并支持再次点击或双击已选章节卡片直达阅读（保护既有存档），同步扩展 `verify_ui.mjs` 双端幕布断言与 `curtain_proof.png` 证据拼图；② 交付 **第十七章《神父的牢房》**（0 张新增头像全复用共享池，3 幅 `3:4` 锁脸母画、22/22 原子事实、259 段 1846 英文逐字无删节中英对照 `data/source-ch17.json`、65 拍 `≤ 48` 字纯第一人称对白、93.7% 追光命中率、70 条离线神经精配音轨共 1899.7 KB、27 号炉石床穴 4 热点 `INSPECT` + 法老号冤案因果核验草条 `DOCUMENT_INSPECT` + 3 处潜台词 + 5 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，同步 `SHELL_VERSION = 2.21.0`，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**，73 项机审与 27 项双端 UI 回归全绿）；③ 固化一条高阶防剧透细则：绝不可把后幕词条别名（如第 6 幕 `cabanis_remedy` 与第 4 幕 `"弥赛亚"`）合并到同一 `ENTITIES` 条目，以免弹卡静态标题在早幕剧透后幕关键反转。 |
| **v2.22.0** | 2026-12-28 | **第十八章《宝藏》交付 + 永久交互弹窗与 `fullTitle` 规范门禁**：① 在 [`scripts/verify_chapter.mjs`](../scripts/verify_chapter.mjs) 新增全库永久 Schema 强门禁（强制校验章节 `fullTitle`、`DOCUMENT_INSPECT` 的 `eyebrow`/`waxSeal`/`marks[].label`/`doneButtonLabel`、`ECHO_CHOICE` 的 `eyebrow`/`options[].sub`/`isCanon` 与 `DEDUCE` 的 `eyebrow`/`title`/`desc`/`options[].correct`），同步在 `js/app.js` 补全防御性兜底并统一修正 `ch14`–`ch17` 历史字段漂移（杜绝海报标题 `undefined` 与推理答对失效）；② 交付 **第十八章《宝藏》**（0 张新增头像全复用共享池，3 幅 `3:4` 锁脸母画：次晨半焚残纸 / 圣皮耶尔达雷纳博尔吉亚葡萄园毒宴 / 双笺合璧父子相拥高潮 CG，20/20 原子事实、112 段 1846 英文逐字无删节中英对照 `data/source-ch18.json`、58 拍 `≤ 48` 字纯第一人称对白、98.2% 追光命中率、60 条离线神经精配音轨共 1613.8 KB、葡萄园毒宴 4 热点 `INSPECT` + 1498 斯帕达合璧遗嘱 `DOCUMENT_INSPECT` + 3 处潜台词 + 4 处逐字核验跨章伏笔回收 + 1 处命运回响 + 章末推理，同步 `SHELL_VERSION = 2.22.0`、`AMBIENT_SCENE_MAP` 与 `verify_ui.mjs` 18–20 章无剧透检索探针，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**，77 项机审与 27 项双端 UI 回归全绿）。 |
| **v2.23.0** | 2026-12-28 | **第十九章《第三次发作》交付 + `smirk` 情绪韵律与复合称谓防劫持守则**：① 交付 2 位伊夫堡新角 4 张独人锁脸头像（现任典狱长 `governor2` 2 态 / 狱医 `doctor` 2 态，并在 `synthesize_voices.py` 新增 `smirk` 情绪韵律）与 3 幅 `3:4` 锁脸母画（手绘基督山岛火山岩草图 / 临终赐福永诀高潮 CG / 火盆烧红铁条验尸），同步 `SHELL_VERSION = 2.23.0`、`AMBIENT_SCENE_MAP` 与 `SPEAKER_COLOR_FALLBACK`；② 交付 **第十九章《第三次发作》**（20/20 原子事实、79 段 1846 英文逐字无删节中英对照 `data/source-ch19.json`、46 拍 `≤ 48` 字纯第一人称对白、**100.0%（44/44）追光命中率**、48 条离线神经精配音轨共 1322.9 KB、基督山岛草图与海滨外廊 4 热点 `INSPECT` + 伊夫堡 27 号法定红铁验尸与夜葬纪要 `DOCUMENT_INSPECT` + 3 处潜台词 + 3 处逐字核验跨章伏笔回收 + 1 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**，81 项机审与 27 项双端 UI 回归全绿）；③ 固化两项高阶防剧透守则：涉及后幕角色/配角复名称谓（如 `"随军神父"` vs `faria` 的 `"神父"`）必须以长词优先注册独立别名防止劫持主角色档案；未到原著明示年份/岁数章节（如 1829 年/33 岁直至第 21 章才由水手告知）严禁在角色 `meta` 或 `HISTORICAL_NOTES.tag` 提前硬写绝对年份。 |
| **v2.24.0** | 2026-12-28 | **第二十章《伊夫堡的墓地》交付 + 20 章全卷里程碑与全界面零剧透固化**：① 交付 2 位伊夫堡夜葬新角 4 张独人锁脸头像（`gravedigger1` 2 态 / `gravedigger2` 2 态）与 3 幅 `3:4` 锁脸母画（27 号裹尸床畔惊天决断 / 午夜石坪勒绳重铁 / 悬崖抛海大海坟场高潮 CG），同步 `SHELL_VERSION = 2.24.0`、`AMBIENT_SCENE_MAP` 与 `SPEAKER_COLOR_FALLBACK`；② 交付 **第二十章《伊夫堡的墓地》**（18/18 原子事实、48 段 1846 英文逐字无删节中英对照 `data/source-ch20.json`、34 拍 `≤ 47` 字纯第一人称对白、**100.0%（32/32）追光命中率**、39 条离线神经精配音轨共 927.0 KB、27 号替尸缝袋 4 热点 `INSPECT` + 19 世纪典狱署官样公文体夜葬抛海规程 `DOCUMENT_INSPECT` + 2 处潜台词 + 4 处逐字核验跨章伏笔回收 + 2 处命运回响 + 章末推理，经 Stage 5 独立子 Agent 两轮审验 **5/5 PASS**）；③ 达成前二十章（第一卷伊夫堡地牢篇终结）全卷里程碑（**398 条原子事实、2148 段无删节中英全文、62 幅 `3:4` 母画、78 张独人头像、1323 条精配音轨**，85 项自动化门禁与全 20 章双端 `verify_ui.mjs --all` 回归 100% 全绿），固化「首拍全界面防剧透清单」（首映幕布 `roadmapBadge`/`arcTag`、未解锁 `HISTORICAL_NOTES.title`、`STAGE_ANCHORS` 追光标签、`SPEAKERS` 声优卡 `role`/`sampleLine`/`voiceNote`、以及官样公文 `DOCUMENT_INSPECT` 不混入旁白警句或杂役闲谈），同步更新持久化项目技能 `drama-read-chapter-pipeline` 至 `v2.24.0`。 |
| **v3.0.0** | 2026-12-29 | **「典藏精装沙龙 · Édition de Luxe」全量 UI 布局与精工重构**：① 视觉体系重构（`index.html`/`css/styles.css`/`js/app.js`/`sw.js` `SHELL_VERSION = 3.0.0`）：弃用冷蓝科技底色与塑料渐变，升级暖黑曜石画廊肌理（`#0c0a09`/`#171311` + SVG `fractalNoise` 亚麻纸纹）、拉丝古铜缎面主按钮、克制铜绿/威尼斯绛红语义色及全站 `1.45px` 定制细线 SVG 图标（`UI_ICONS`，彻底清零 UI 控件 Emoji）；② 剧场与书案重构：引入随当前舞台画作柔焦漫射的 `#theater-ambient-bg` 环境溢色层、48px 极简影院顶栏（5 段幕次轴 + 圆形 SVG 吸收率进度环）、桌面无框精装书案（左细引号线 + 角色圆点色标 + 内联情绪标签 + 双标签「本幕原著对照 / 近拍回看」伴读脚注），并将追光升级为柔和明暗遮罩 + `1px` 博物馆取景角标（`is-inspecting` 勘查态自动隐退左上幕标杜绝遮挡）；③ 首映幕布与弹窗精工：桌面右侧改为全出血画册海报展示窗（无剧透 `arcTag` 副标题 + 罗马章序 + 精雕单行操作坞），移动端升级精简吸底预览坞，`renderCurtainPicker` 采用同视图就地 DOM 复用 + 首屏 `eager/sync` 解码根除章节目录切换缩略图闪烁；棉纸藏书票人物弹窗、`DOCUMENT_INSPECT` 钢笔边注条款与 3D 绛红火漆印、暖底 `#13100e` 关系图谱，固化「`.theater-main` 禁设 `z-index` 防锁死固定弹窗层叠上下文」与「移动端隐藏 `.is-callback-toast` 防与底部胶囊重复」两条前端工程铁律；全 20 章 `verify_chapter.mjs`（**85/85**）、`optimize_assets.py --check` 与 `verify_ui.mjs --all`（**265/265**）及双端像素级视觉走查 100% 通过，同步更新 `drama-read-chapter-pipeline` 至 `v3.0.0`。 |
| **v4.0.0** | 2026-12-29 | **全书 20 章「典藏互动玩法大升级」（P0 + P1 + P2 全量落地）**：① **P0 声景、前 3 章平权与宿命手账**：将声景引擎由 4 套扩展至 **8 套影院级程序化声景**（新增 `dungeon_drip` 地牢水滴 / `palace_hearth` 宫廷壁炉 / `study_quill` 书房时钟 / `storm_cliff` 悬崖风暴，覆盖全书 62/62 舞台并纳入 `verify_chapter.mjs` Gate 7e 强制审计）；为 Ch.01–Ch.03 补齐 3 份历史证物 `DOCUMENT_INSPECT`、9 处 `SUBTEXT_REVEAL`、3 处 `CALLBACK_TOAST` 与 3 条增量神经配音（全书 20/20 证物平权，1326 条 `.m4a` 音轨合计 32639.2 KB）；在卷宗「全书总览」新增基于 38 处 `ECHO_CHOICE` 的 **Ex Libris 剧读宿命手账**（四维性格雷达 + 防剧透人物共鸣条）与 **20 件历史证物藏书柜**；② **P1 触觉高潮微仪式与三模态推理引擎**：零音频漂移实装 4 处标志性高潮 `RITUAL`（Ch.07 `hold_burn` 壁炉焚信 / Ch.15 `rhythm_knock` 西墙三叩 / Ch.18 `heat_reveal` 圣诞炉烬隐墨显影 / Ch.20 `swipe_cut` 小刀割麻袋，均配程序化物理音效与右下角一键无障碍完成）；升级三模态 `DEDUCE` 引擎，实装 4 章 SVG 暗红连线侦探板 `DEDUCE_LINK`（Ch.04 / 05 / 11 / 17）与 5 章原著笔录对质 `DEDUCE_CONTRADICT`（Ch.07 / 10 / 12 / 14 / 19）；③ **P2 古海图与同刻异地怀表切镜**：卷宗新增第 5 标签页 **「航海图」**（1815–1829 地中海与巴黎铜版蚀刻风古图，8 处零剧透迷雾航标支持一键跳章），并在 Ch.06 / Ch.09 开场拍接入 `timeCut` 同刻异地怀表条；同步递增 `SHELL_VERSION = 4.0.0`、`DRAMA_CATALOG_VERSION = 27` 与 17 章 `rev`；固化「棉纸表面严守 `--sepia-ink/--sepia-soft/--sepia-muted` 定义变量」与「移动端 `.dlg-stage-zone` 子元素必设 `grid-column: 1 / -1` 防挤压 3:4 舞台」两条工程铁律；全 20 章 `verify_chapter.mjs`（**86/86**）、`optimize_assets.py --check` 与 `verify_ui.mjs --all`（**291/291**）及实机复核截图 100% 通过，同步更新 `drama-read-chapter-pipeline` 至 `v4.0.0`。 |
| **v4.0.1** | 2026-12-29 | **「中英双语全文」默认开启英文对照与吸顶工具栏修复**：修复打开「原文 → 中英双语全文」默认 `showEnSource = false`（且跨幕 `scrollIntoView` 将顶部英文开关滚出视口）导致看不到英文原著的问题——改为默认开启中英逐段对照（老用户仅在显式点击过开关后才保留隐藏偏好）、将 `.source-meta-bar` 升级为吸顶工具栏（`position: sticky` + `scroll-margin-top`），同步升级 `verify_ui.mjs` 断言默认英文段数与吸顶开关可见性并递增 `SHELL_VERSION = 4.0.1`。 |
| **v4.1.0** | 2026-12-30 | **「海岛风云（21–25）」开篇 · 第二十一章《蒂布朗岛》交付**：新增第 4 分篇 `arc_sea`（海岛风云 21–25），交付 2 位新角 6 张独人锁脸头像（`jacopo` 3 态 / `patron` 3 态）与 4 幅 `3:4` 锁脸母画，古海图新增第 8/9 航标 `tiboulen`（蒂布朗岛）；全章 20/20 原子事实、96 段无删节中英对照、75 拍（**100.0% 73/73 追光**）、80 条精配音轨（1685 KB），实装第 5 处触觉高潮 `RITUAL`（水下割袋断绳 `swipe_cut`）与 `DEDUCE_LINK` 脱险因果板，经独立 Stage 5 子 Agent 审验 **5/5 PASS**。 |
| **v4.2.0** | 2026-12-30 | **第二十二章《走私贩》全复用零新立绘交付 + 第 9 航标里窝那上线**：晋升 `jacopo` / `patron` 入 `DRAMA_SHARED_ASSETS` 共享池（0 张新头像），交付 3 幅 `3:4` 锁脸母画并在古海图新增第 9 航标 `leghorn`（里窝那 · 圣费迪南街）；全章 20/20 原子事实、31 段无删节中英对照、38 拍（**100.0% 36/36 追光**）、42 条精配音轨（1059 KB），经独立 Stage 5 子 Agent 两轮审验 **5/5 PASS**。 |
| **v4.3.0** | 2026-12-30 | **第二十三章《基督山岛》交付 + 古海图渐进防剧透 `stages` 与 `hold_burn` 自定义文案**：① 在 `js/app.js` 新增 `ATLAS_PLACES[].stages`（`whenSolved` / `whenStartedAny`）分级演进机制，彻底杜绝老地标（如基督山岛、马赛、里窝那）在早章被后章结局倒灌剧透；并为 `hold_burn` 仪式支持可选 `holdLabel` / `progressUnit` 复用文案；② 交付 4 幅 `3:4` 锁脸母画、20/20 原子事实、55 段无删节中英对照、44 拍（**100.0% 42/42 追光**）、47 条精配音轨（1199 KB）及第 6 章原著笔录对质 `DEDUCE_CONTRADICT`（巴尔迪船长断肋苦肉计核验），经独立 Stage 5 子 Agent 两轮审验 **5/5 PASS**（并截获修复尾部占位 `AUDIO_CLIPS: {}` 覆盖自动生成音轨的 P0 隐患）。 |
| **v4.4.0** | 2026-12-30 | **第二十四章《密洞》交付 + 硝石导火索点火仪式**：交付 4 幅 `3:4` 锁脸母画（0 张新头像），全章 20/20 原子事实、61 段无删节中英对照、36 拍（**100.0% 34/34 追光**）、39 条精配音轨（1093 KB），实装第 6 处触觉高潮 `RITUAL`（`hold_burn`「长按引燃」硝石手帕导火索炸裂垫楔石）、松脂火把 4 热点勘查、斯帕达三格宝匣财富清点录与 `DEDUCE_LINK` 三重机关连线板，并统一全库 `博尔吉亚` 译名与渐进 `montecristo` `whenSolved: "ch24"` 海图节点，经独立 Stage 5 子 Agent 两轮审验 **5/5 PASS**。 |
| **v4.5.0** | 2026-12-30 | **第二十五章《神秘人》交付 + 25 章里程碑 + 第 10 航标热那亚与重复 `AUDIO_CLIPS` 永久 CI 门禁**：① 交付 1 位新角 2 张独人锁脸头像（`pharaon_sailor`，在 `synthesize_voices.py` 新增 `astonished` 情绪韵律）与 4 幅 `3:4` 锁脸母画，古海图新增第 10 航标 `genoa`（热那亚 · 造船港）及里窝那—热那亚—马赛金色虚线航迹（并升级 `marseille`/`leghorn`/`genoa` `whenSolved: "ch25"` 渐进防剧透）；② 交付 20/20 原子事实、41 段无删节中英对照、29 拍（**100.0% 27/27 追光**）、32 条精配音轨（872 KB）、热那亚造船码头 4 热点勘查、三港行踪密卷与 `DEDUCE_LINK` 三港棋局板，经独立 Stage 5 子 Agent 两轮审验 **5/5 PASS**；③ 在 [`scripts/verify_chapter.mjs`](../scripts/verify_chapter.mjs) 新增永久 `[AudioSync]` CI 硬门禁（校验每章单次 `AUDIO_CLIPS:` 声明且运行时条数与 `catalog.audioAssets` 1:1 严格一致）；④ 达成 **25 章全量里程碑**（498 原子事实、1459 拍、2432 段无删节中英全文、81 幅 `3:4` 母画、86 张独人头像、1563 条精配音轨、25/25 证物藏书柜、6 触觉高潮仪式、7 红线侦探板 + 6 原著对质、10 地中海古海图航标、81/81 声景映射），全 25 章 `verify_chapter.mjs`（106/106）、`optimize_assets.py --check` 与 `verify_ui.mjs --all`（**362/362**）回归 100% 全绿，同步更新持久化项目技能 `drama-read-chapter-pipeline` 至 `v4.5.0`。 |
| **v4.6.0** | 2026-12-30 | **第二十六章《加尔桥客栈》交付 + 第 11 航标加尔桥上线**：① 交付 2 位新角 6 张独人锁脸头像（意大利神父 `abbe` 3 态 / 拉·卡尔孔特 `carconte` 3 态）与 4 幅 `3:4` 锁脸母画，古海图新增第 11 航标 `pontdugard`（加尔桥客栈 · 博凯尔运河畔）并扩展第 4 分篇至 `海岛风云 21–27`；② 交付 20/20 原子事实、148 段 1846 英文逐字无删节中英对照 `data/source-ch26.json`、53 拍（`≤ 48` 字、**100.0% 51/51 追光**）、56 条精配音轨（1398 KB）、五万法郎黑鲨鱼皮钻戒 4 热点勘查、《加尔桥客栈遗赠试探录》证物亲检与第 7 章原著笔录对质 `DEDUCE_CONTRADICT`（戳穿诚实店东真动机），经独立 Stage 5 子 Agent 两轮审验 **5/5 PASS**（严格遵循 PG #1184 原文全章仅称“意大利神父”、将“布索尼神父/基督山伯爵”继续封存于 `ch28+` 防剧透账本，并固化桌面伴读卡 `sourceIdx === act - 1` 严禁跨幕早泄与博凯尔运河 1801–1811 史实核准）。 |
| **v4.7.0** | 2026-12-30 | **第二十七章《往事》交付 + 第一卷（Ch.01–27）完整收官大里程碑**：① 全章 100% 复用共享池立绘（晋升 `abbe` / `carconte` 入 `DRAMA_SHARED_ASSETS`，0 张新增头像），交付 4 幅 `3:4` 锁脸母画（暗影告解客栈 / 巴黎故人沉浮幻影 / 红丝长钱袋换五万法郎钻戒 / 卡尔孔特疑假钻骇奔博凯尔集市），升级古海图 `pontdugard` 渐进 `whenSolved: "ch27"` 终局态；② 交付 22/22 原子事实、156 段 1846 英文逐字无删节中英对照 `data/source-ch27.json`、54 拍（`≤ 48` 字、借助显式 `node.spotlights` 实现 **100.0% 52/52 追光**）、57 条精配音轨（1390 KB）、褪色红丝长钱袋与黑鲨鱼皮钻戒 4 热点勘查、4 条目《加尔桥客栈往事清算卷》证物亲检与第 8 章红线侦探板 `DEDUCE_LINK`（第一卷十四年恩仇总清算），经独立 Stage 5 子 Agent 两轮审验 **5/5 PASS**；③ 达成 **《基督山伯爵》第一卷全 27 章完整收官里程碑**（**540** 条原子事实、**1,566** 拍、**2,736** 段无删节中英全文共 `1,238.9 KB`、**89** 幅 `3:4` 母画共 `11,377.6 KB`、**92** 张独人头像共 `997.1 KB`、**1,676** 条精配音轨共 `41,336.4 KB`、**33** 条 `STORY_BIBLE` 角色档案、**27/27** 历史证物藏书柜、**96** 潜台词、**86** 跨章伏笔回收、**52** 命运回响、**6** 触觉高潮仪式、**8** 红线侦探板 + **7** 原著对质 + **12** 经典推理、**11** 地中海古海图航标、**89/89** 声景舞台映射），全 27 章 `verify_chapter.mjs`（**114/114**）、`optimize_assets.py --check`（总包 `54,116.7 KB`）与 `verify_ui.mjs --all`（**390/390**，零报错）100% 绿灯通过，同步更新持久化项目技能 `drama-read-chapter-pipeline` 至 `v4.7.0`，下一站指向第二卷第 28 章《监狱名册》。 |
| **v4.8.0** | 2026-12-30 | **方案 C「电影画廊极简剧场」（Cinematic Frameless Gallery）全端视觉质感升级（完整保留全 27 章与 v4.x 全部玩法）**：① **桌面悬浮磨砂胶囊顶栏 + 无外框画廊舞台**：将全宽顶栏重构为 3 枚悬浮半透明磨砂玻璃胶囊（左标题切章、中极简幕次轴、右吸收率环与工具组），取消 `.stage-mat` 与首映双线内框，升级 `18px` 极细玻璃边博物馆画板与磨砂幕标；② **真正去箱化的右栏阅读空间**：彻底移除 `.dialogue-deck` 胡桃木外框与 `.dlg-column::before` 竖线、升级圆形电影肖像铭牌（`68px`）与 `22px` 悬浮宋体正文、全站主操作统一升级为**暖香槟象牙白胶囊（`#f5e6c8` / `#14100c`）**，并将弱化辅助字色提升至 `--parchment-quiet: #938775` 以严守 WCAG AA 对比度；③ **移动端无硬切缝全出血影院幕布**：舞台底缘羽化无缝融入 `#0b0a09`（移除硬横线 `border-top`）、切换 `58px` 圆形头像与经典宋体移动正文（`15.5px`），保持全部 `.beat-extras` / `.timecut-strip` 与单行拇指控键零挤压；④ 同步将 `manifest.webmanifest` 启动主题色、`<meta name="theme-color">` 与 Canvas `900×1600` 分享海报底色统一为暖黑曜石 `#0b0a09`，刷新 `assets/screenshots/desktop_folio_wide.webp`（`1280×720`，83.7 KB），递增 `sw.js` `SHELL_VERSION = "4.8.0"`，通过全 27 章 `verify_chapter.mjs`（114/114）、`optimize_assets.py --check`、全量双端 UI 回归与桌面/移动/剧场内 **Lighthouse Accessibility / Best Practices / SEO 全 100 分**验收。 |

