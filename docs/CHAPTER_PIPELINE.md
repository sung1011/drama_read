# 剧读 DramaRead · 多 Agent 章节编译流水线规范（Living Spec）

> **活文档铁律（Living Document Rule）**
> 1. **制作任何新章节（第 4 章及以后）时，必须严格按本流水线执行**，不可跳步、不可省略独立保真审计与双端真机截图验收。
> 2. **持续演进同步**：今后只要对渲染引擎、画幅比例、美术锁脸规范、追光系统、配音/TTS 架构、懒加载分桶缓存或校验脚本做了任何优化，**必须在同一次提交中同步更新本文档（及配套项目技能 `drama-read-chapter-pipeline`）**，并在文末「迭代记录」追加版本号与变更说明。

---

## 1. 总览：6 大专业 Agent 分工与编排拓扑

《剧读》的核心目标不是做“速读摘要”，而是将公版经典原著**信息零减少**地编译为「3:4 精装有声互动剧」。为避免单个上下文既当作者又当裁判导致漏细节、串脸、剧透或坐标漂移，整条生产线按 **6 个专业角色** 拆解，采用 **「串行定纲 → 三路并行产出与独立审计 → 装配验收发布」** 的拓扑执行：

```text
公版原著单章全文（1889 法文维基文库等） + 跨章记忆与防剧透账本
                         │
                         ▼
         ① 考据拆解 Agent（Archivist / Fact Extractor）
         产出：原子事实清单 FACT_MANIFEST + 时代注释 + 防剧透人物快照
                         │
                         ▼
         ② 编剧与交互导演 Agent（Scriptwriter & Director）
         产出：分幕剧本 SCRIPT + 勘查/回响/推理节点 + 分镜与出场需求表
                         │
       ┌─────────────────┼─────────────────┐
       ▼（并行）         ▼（并行）         ▼（并行）
③ 美术生图 + VLM质检  ④ 声优与音画编排  ⑤ 独立无损保真审计 Agent
· 复用共享立绘资产    · 维护全书声线表  · 【强制独立上下文】交叉核验
· 新主角锁脸多情绪    · 性别/音色防错   · 核查 100% 原子事实覆盖
· 3:4 纵深锁脸场景    · （预留）Opus    · 拦截超前剧透与原著偏差
· VLM审图并标定坐标     离线配音合成    · 不通过则打回 ② 修订
       │                 │                 │
       └─────────────────┴─────────────────┘
                         │（三路全部通过 Gate）
                         ▼
         ⑥ 工程装配与实机验收 Agent（Builder & Verifier）
         · 压图 768×1024 / 256×256 WebP + 写 data-chXX.js
         · 注册 catalog.js（含 rev 与上章 nextChapterId）
         · 跑语法 / 体积预算 / 追光覆盖率脚本
         · 无头 Chrome 桌面 1366×800 + 竖屏 390×844 实机截图验收
         · 直推 main + 跟踪 GitHub Actions Pages 部署绿灯
```

### 角色与模型/工具映射表

| 编号 | Agent 角色 | 推荐执行方式 | 核心职责 | 不可妥协的红线（Hard Gate） |
| :---: | :--- | :--- | :--- | :--- |
| **①** | **考据拆解 Agent** | 强推理 LLM / `research` 子 Agent | 拉取权威公版原著全文；拆解原子事实 `FACT_MANIFEST`；提取中法对照原文 `SOURCE_SECTIONS` 与 `HISTORICAL_NOTES`；维护跨章防剧透边界 | 不允许自行编造原著不存在的剧情或省略关键人名、地名、钱数、时间与伏笔 |
| **②** | **编剧与交互导演 Agent** | 文学型主 Agent | 将原著编排为 4–6 幕可演出剧本 `SCRIPT`，设计 `INSPECT`、`ECHO_CHOICE`、`DEDUCE`、实体词条 `ENTITIES` 与 `QA_PRESETS` | 每条 `FACT_MANIFEST` 至少被 1 个主线/热点/抉择节点 `covers` 覆盖；`ECHO_CHOICE` 分支必须在 2–4 拍内收束回原著正史 |
| **③** | **美术总监 + 生图 + VLM 质检** | 图像生成模型 + 多模态视觉审图 | 共享立绘复用检查；新角色 5 维防撞脸基准像 + 3–4 情绪锁脸头像；`3:4` 纵深构图多图锁脸场景图；看图审图与坐标标定 | 场景人物必须与对话头像同一张脸；老角色严禁重画变脸；单张图绝不出现文字/气泡/边框；看图逐个核准 `STAGE_ANCHORS` 与 `INSPECT` 坐标 |
| **④** | **声优与音画编排 Agent** | 规则编排 + TTS/音频工具 | 为本章新角色分配跨章固定 `SPEAKERS` 声线参数（性别/音高/语速）；同步维护离线 Opus 音轨接口与预算 | 旁白默认锁定 `Google 普通话（中国大陆）`（`pitch=1.0`）；绝不把男/女声或粤语错配进普通话池；音频完播是自动推进唯一真相源 |
| **⑤** | **独立无损保真审计 Agent** | **独立子 Agent**（`invoke_subagent`，隔离上下文） | 对照原著全文独立审查 `FACT_MANIFEST`、`SCRIPT`、`ENTITIES.bioByAct` 与 `STAGE_ANCHORS` | **严禁编剧自审！** 必须确认 100% 事实覆盖、零超前剧透、别名无漏链、人物性格与原著一致；不达标打回 ② 修正 |
| **⑥** | **工程装配与实机验收 Agent** | 主 Agent + 自动化脚本 + Chrome DevTools MCP | 压缩 WebP、生成 `data-chXX.js`、更新 `catalog.js` / `index.html` / 关系墙、跑自动化校验与桌面/竖屏真机截图验收并部署 | `node --check`、`optimize_assets.py --check`、100% 事实覆盖脚本、双端截图零重叠零裁切、控制台零报错、GitHub Actions 绿灯 |

---

## 2. 分阶段执行 SOP 与质量门禁

### Stage 1 · 考据拆解（原著零损底稿）
1. **先读跨章连续性账本 [`docs/STORY_BIBLE.json`](./STORY_BIBLE.json)**：开工前锁定当前进度前沿的防剧透红线、已登场角色的 5 维外观锚点与声线参数、以及未回收伏笔台账，避免百章长篇上下文膨胀与设定漂移。
2. **拉取权威公版原文**：《基督山伯爵》统一以 1889 年法文公版维基文库（*Le Comte de Monte-Cristo*）为唯一事实基准，绝不依赖二次改编或删节本。
3. **输出 `FACT_MANIFEST`**：每章拆出约 **16–24 条原子事实**（编号 `FXX_01` ~ `FXX_NN`），每条包含 `id`、`act`、`mode`、`label`、`detail`。
4. **整理 `SOURCE_SECTIONS`**：按幕次切分完整中文直译 + 关键法文原段，供「原文对照」抽屉及桌面端「本幕原著对照」卡片实时展示。

### Stage 2 · 编剧与交互导演
1. **节奏与字数**：主线台词（`BEAT`）保持戏剧化口语节奏，避免大段说教；单句较长时依靠云端标点无损分片平滑播报（见 `SoundEngine.splitForRemoteTTS`）。
2. **每章标准交互配比**：
   - **画面勘查（`INSPECT`）**：1–2 处，每处 3–4 个实景细节热点（`hotspots`），承载环境描写与隐性伏笔。
   - **命运回响（`ECHO_CHOICE`）**：1–2 处，提供 1 个原著正史选项（`isCanon: true`）与 1–2 个「假如」短分支（`echoBeats` 演完自动收束回正史，不改写原著主干）。
   - **章末洞察推理（`DEDUCE`）**：1 处，串联本章收集的 3 条暗线，答对后按 `deduceUnlockRel` 自动点亮本章 `RELATION_GRAPH` 暗红阴谋线并进入结幕吸收报告。
3. **内联实体词条（`ENTITIES`）**：所有人名与关键地标/典故必须录入 `aliases`（按长词优先自动超链），并按 `bioByAct: [{ minAct, ... }]` 实现**随幕次推进解锁、绝不超前剧透**。
4. **追问预设（`QA_PRESETS`）**：围绕本章最容易让读者好奇的 3–5 个核心动机/时代背景撰写深度解答与关键词触发列表。

### Stage 3 · 美术生图、锁脸规范与 VLM 质检
1. **资产复用优先原则**：
   - 先核对 [`docs/STORY_BIBLE.json`](./STORY_BIBLE.json) 与 [`js/catalog.js`](../js/catalog.js) 中的 `DRAMA_SHARED_ASSETS` 及已有章节目录。
   - 凡跨章复出角色（如爱德蒙、唐格拉尔、卡德鲁斯、莫雷尔、梅塞苔丝、费尔南等），**直接复用已有立绘路径，严禁重新生成头像导致变脸**。
2. **新角色 5 维防撞脸人设 + 锁脸情绪套图**：
   - 任何新登场的重要角色，必须先用 5 维差异化设计（体型轮廓、年龄脸型、标志发型/胡须、专属服装色板、随身标志物）生成 1 张 `1:1` 基准定妆像（`neutral`）；
   - 再以基准像作为 `ImagePaths` 参考图，锁脸生成 **2–3 张差异情绪头像**（共 3–4 张情绪，压缩为 `256×256` WebP，单张 `≤ 20 KB`）。
3. **`3:4` 竖屏纵深母版场景画（全书统一单母版）**：
   - **统一画幅**：所有场景画 / CG 一律采用 **`3:4` 竖屏纵深构图**（禁止再画 16:9 横图，也不维护双套图），通过「前景道具/人物 + 中景对手 + 远景高塔/海港/山丘」分层排版，使手机竖屏与桌面精装左栏均实现 **0% 裁剪、远近双目标同框**。
   - **多图锁脸**：场景中尽量让当前对话人物同框出现，生成场景图时**必须把出场主要角色的 `neutral`（或对应情绪）高分原图传入 `ImagePaths`（最多 3 张）**，保证场景人物与对话头像高度一致。
   - **画风统一**：19 世纪欧洲钢笔淡彩水彩插画风（细棕墨勾线、温暖地中海自然光、无文字、无对白气泡、无外框）。
   - **压缩规格**：使用 Pillow `LANCZOS` 缩放为 **`768×1024` WebP**（`method=6`，质量自适应压至 `≤ 140 KB`，硬预算 `≤ 150 KB`）。
4. **视觉审图与像素级坐标标定（`STAGE_ANCHORS` & `INSPECT`）**：
   - 逐张肉眼/VLM 审图：确认人脸未崩、服饰标志物准确、剧本提及的关键道具/地标全部入画；不合格立即重画。
   - 对照最终成图逐个量取 `3:4` 画面百分比坐标 `(x, y, w, h)`：
     - `STAGE_ANCHORS[stageKey].chars`：场景中可见角色的中心点、椭圆宽高、标签与旁白触发别名 `aliases`；
     - `STAGE_ANCHORS[stageKey].props`：场景中可见地标/道具的坐标与台词触发关键词 `keywords`；
     - `INSPECT` 节点 `hotspots` 的 `(x, y)` 精确落点于实景物件中心。

### Stage 4 · 声优编排与音画同步规范
1. **固定声线表**：在 `SPEAKERS` 中登记本章所有发言人，跨章老角色严格沿用 [`docs/STORY_BIBLE.json`](./STORY_BIBLE.json) 与前章一致的 `defaultPitch`、`defaultRate`、`ring` 与 `gender`（新角色可直接填写 `ringColor` 与 `sampleLine`，无需改 `css/styles.css` 或 `js/app.js`）。
2. **默认旁白**：旁白始终优先锁定 `Google 普通话（中国大陆）`（`pitch = 1.0`），粤语（`zh-HK`）与台湾腔不混入普通话自动选角池。
3. **离线语音预留**：如后续引入离线情感配音，使用 `python3 scripts/optimize_assets.py --compress-audio <raw_dir> assets/chXX/audio/` 转码为 `24kbps Opus`（单句 `≤ 60 KB`、单章 `≤ 1.5 MB`），并在剧本节点填写 `audioClip`。

### Stage 5 · 独立无损保真审计（机审 + 独立子 Agent 智审）
1. **确定性机审（0 误差）**：先执行 `node scripts/verify_chapter.mjs`，由程序精确核验 100% 原子事实覆盖、资源零缺失零孤儿、追光命中率 `≥ 90%`、跨章声线防漂移、`RELATION_GRAPH` 节点边完整性及 `STORY_BIBLE.json` 同步。
2. **独立语义保真审计（必须隔离上下文）**：**严禁编剧自审！** 必须调用独立子 Agent（`invoke_subagent`），传入「1889 法文原著全文 + `docs/STORY_BIBLE.json` 防剧透红线 + `js/data-chXX.js`」，专门审查只有 AI 能判定的高价值语义项：
   - 核查是否遗漏原著关键细节、潜台词、情感张力或时代礼节；
   - 排查 `ENTITIES[*].bioByAct`、`QA_PRESETS` 与 `HISTORICAL_NOTES` 中任何隐性超前剧透；
   - 核查台词中所有人名/地标是否已录入 `ENTITIES.aliases`、`ECHO_CHOICE` 假如分支是否贴合人设并自然收束。
3. **打回机制**：机审或独立子 Agent 审计发现任何问题，立即退回 Stage 2/3 修复并复审，直到全部 PASS。

### Stage 6 · 零硬编码工程装配、实机验收与部署上线
自 `v2.2` 起，引擎已全面数据驱动化。**新增常规章节时，无需修改 `js/app.js`、`index.html`、`css/styles.css` 或 `sw.js`**，只需完成以下 4 项数据登记：
1. **编写章节数据文件 `js/data-chXX.js`**：按标准 Schema 挂载到 `window.DRAMA_CHAPTERS.push({ ... })`，包含全部顶层字段：
   - 基础信息：`id`, `number`, `shortLabel`, `title`, `fullTitle`, `cover`, `sizeLabel`, `summary`, `castPreview`, `nextChapterId`, `nextChapterPreview`, `endingCopy`, `endingHighlights`
   - 初始解锁与图集：`defaultUnlockedChars`, `defaultUnlockedNotes`, `defaultUnlockedRels`, `characterOrder`, `emotionSets`, `ASSETS`
   - 核心剧场与关系图谱：`FACT_MANIFEST`, `ENTITIES`, `EMOTION_LABELS`, `SPEAKERS`（新角色支持 `ringColor` / `sampleLine`）, `STAGE_ANCHORS`, `ACTS`, `SCRIPT`, `HISTORICAL_NOTES`, `SOURCE_SECTIONS`, `QA_PRESETS`, `deduceUnlockRel`, `RELATION_GRAPH`（`{ viewBox, nodes, edges }`）
2. **联动更新 3 处数据清单**：
   - **上一章 `js/data-ch(XX-1).js`**：将 `nextChapterId` 指向上线的新章 `chXX`。
   - **[`js/catalog.js`](../js/catalog.js)**：新增新章目录对象（含精确 `sizeLabel`、`rev: 1`、`roadmapBadge`、`scriptUrl`、`speakers`、`castPreview`、`sharedGroups`、`chapterAssets`），更新上一章 `nextChapterId` 与 `rev`，更新 `DRAMA_UPCOMING_CHAPTERS` 路线图预告，递增 `DRAMA_CATALOG_VERSION`。如新角色将在多章复用，将其头像组加入 `DRAMA_SHARED_ASSETS`（`sw.js` 通过 `SYNC_REVS` 动态同步共享缓存，无需手改正则）。
   - **[`docs/STORY_BIBLE.json`](./STORY_BIBLE.json)**：将 `chXX` 追加到 `book.completedChapters`，更新 `nextChapter`、`currentTimeline`、`antiSpoilerBoundary`、新角色档案与伏笔台账。
   - *(仅当额外改动了 App Shell 代码 `index.html` / `css/styles.css` / `js/app.js` / `js/catalog.js` 时)*：**同步递增 [`sw.js`](../sw.js) 的 `SHELL_VERSION` 与 [`index.html`](../index.html) 的 `?v=` 版本参数**（`verify_chapter.mjs` 会强制校验二者一致）。
3. **强制预推送本地一键门禁（全部绿灯才允许 commit，同时挂入 CI `.github/workflows/deploy.yml`）**：
   ```bash
   # 1) 8 大自动化门禁（语法 / Shell版本同步 / 目录链与体积 / 无孤儿资源 / 100%事实 / 追光命中率 / 声线防漂移 / Story Bible 同步）
   node scripts/verify_chapter.mjs

   # 2) 全库 WebP / 图标 / 音频体积预算审计
   python3 scripts/optimize_assets.py --check
   ```
4. **双端无头 Chrome 实机截图验收**：
   - 本地临时起静态服务，用 Chrome DevTools MCP 分别在 **桌面端 `1366×800`** 与 **手机竖屏 `390×844`** 实测新章：
     - 验证首映幕布动态路线图与按章懒加载切换成功；
     - 截取并肉眼检查至少 2 张核心场景（含人物/景物黄铜追光落点准确、双栏等高无重叠、竖屏零裁剪）、1 张 `INSPECT` 热点图及 1 张数据驱动关系墙 SVG；
     - 确认浏览器控制台（`error` / `warn`）**零报错**；
     - 验收完毕立即关闭临时本地服务。
5. **直接推送与线上部署验收**：
   - 提交全部更改并 `git push origin main`（严禁对 `main` 强推；若远端有新提交先 `git fetch` 安全变基并复测）。
   - 使用 `gh run list` / `gh run watch --exit-status` 确认 GitHub Actions `Deploy DramaRead to GitHub Pages`（含自动跑 `optimize_assets.py --check` 与 `verify_chapter.mjs`）绿灯通过后再向用户汇报提交哈希与线上状态。

---

## 3. 迭代记录（Changelog）

| 版本 | 日期 | 变更摘要 |
| :---: | :---: | :--- |
| **v1.0** | 2026-12-27 | 前 3 章（Ch.01–Ch.03）单会话原型打样完成：确立 1889 法文公版无损拆解、5 维防撞脸多情绪锁脸头像、多章引擎、防剧透词条弹窗、Google 普通话默认旁白与 PWA 离线部署。 |
| **v2.0** | 2026-12-27 | 接入语音完播唯一真相源同步与云端标点分片；接入统一「黄铜追光脉冲」特效；上线按章懒加载（`js/catalog.js`）与多桶优先级 Service Worker 缓存（`sw.js` v2）及 60% 进度预取下一章。 |
| **v2.1** | 2026-12-27 | 全书统一切换为 **`3:4` 竖屏纵深单母版**（`768×1024` WebP）+ 桌面端「左画右文」精装双栏剧场 + 移动端零裁剪全幅舞台；正式建立本多 Agent 章节编译流水线文档与配套可执行技能。 |
| **v2.1.1** | 2026-12-27 | App Shell 静态资源接入 `SHELL_VERSION` + `?v=` 版本戳、`updateViaCache: "none"` 注册、Shell 代码网络优先路由及 `SYNC_REVS` 自动淘汰旧章节缓存桶，杜绝老客户端 SW 错配。 |
| **v2.2** | 2026-12-27 | **P0 流水线工程化升级**：① 零硬编码引擎（关系墙 `RELATION_GRAPH`、章末解锁 `deduceUnlockRel`、首映动态路线图、`sw.js` 动态共享缓存、`SPEAKERS.ringColor`/`sampleLine` 全部数据驱动，新增章节无需改动引擎/HTML/CSS/SW）；② 新增一键自动化门禁 [`scripts/verify_chapter.mjs`](../scripts/verify_chapter.mjs) 并接入 GitHub Actions CI；③ 建立跨章连续性防剧透账本 [`docs/STORY_BIBLE.json`](./STORY_BIBLE.json)。 |
