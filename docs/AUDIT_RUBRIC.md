# Stage 5 · 独立无损保真语义审计标准（Audit Rubric）

> 本标准用于 **Stage 5 独立保真审计子 Agent**（通过 `invoke_subagent` 在隔离上下文中执行，**严禁编剧主 Agent 自审**）。
> 确定性规则（100% 事实 ID 覆盖、资源完整性、声线防漂移、坐标边界、追光覆盖率）已前置由 `node scripts/verify_chapter.mjs` 零误差跑完；独立子 Agent 必须把全部算力集中在以下 **5 项高价值语义审查维度**。

---

## 执行输入准备

1. 导出精简审计包（已剔除坐标/资源噪声并附带启发式剧透预警清单）：
   ```bash
   node scripts/export_audit_pack.mjs chXX --out /tmp/chXX_audit_pack.md
   ```
2. 向独立子 Agent 传入 3 份材料：
   - **1846 公版英文全译本单章原文**（Project Gutenberg #1184，*The Count of Monte Cristo* 对应章节）与 `data/source-chXX.json` 无删节双语全文；
   - **本评分标准**（`docs/AUDIT_RUBRIC.md`）；
   - **导出的精简审计包**（`/tmp/chXX_audit_pack.md`）。

---

## 五维审计评分表（全部 `PASS` 方可放行 Stage 6）

| 维度 | 审查重点 | 硬性打回红线（命中任一条即 `REJECT`） |
| :--- | :--- | :--- |
| **1. 原著零损保真** | 逐段核对 1846 英文公版原著：人名、地名、时间、金额、物件、关键台词与伏笔是否悉数保留，潜台词与戏剧张力有无被“摘要化稀释” | 擅自编造原著不存在的核心情节；篡改数字/金额/年龄/地名；遗漏原著关键伏笔或经典细节 |
| **2. 零超前剧透审计** | 逐条审查审计包 `1.1` 预警命中项，以及全部 `ENTITIES[*].bioByAct`、`QA_PRESETS`、`HISTORICAL_NOTES` 与旁白 | 在读者尚未到达的幕次或章节提前泄露后续大转折（如未到第 4 章泄露告密信全文、未到第 8 章泄露伊夫堡 14 年冤狱、未到第 15 章泄露法利亚神父/宝藏/伯爵身份等） |
| **3. 声口与分支收束** | 核查各角色对白是否符合其年龄、阶层与原著性格；核查每个 `ECHO_CHOICE` 的「假如」分支是否合乎人设并在 2–4 拍内自然收束回正史 | 角色性格 OOC（如唐格拉尔突然直白摊牌、梅塞苔丝动摇妥协）；「假如」分支改写原著主干或收束生硬 |
| **4. 实体超链与别名** | 核查审计包 `1.2` 漏链提醒及剧本中反复出现的重要人物、地标、时代典故是否均已注册进 `ENTITIES.aliases` | 核心出场人名或重复提及的重要地标缺失超链，导致读者无法点击查词条 |
| **5. 考据与中英对照** | 核查 `HISTORICAL_NOTES`、`SOURCE_SECTIONS` 与 `data/source-chXX.json` 的历史事实、地理方位与 1846 英文无删节原文/中译是否准确无误（且不含法文残余） | 历史年代/政治背景（如百日王朝、波旁复辟、普罗旺斯地理）出现硬伤，或中英对照漏段、误译、混入法文 |

---

## 独立子 Agent 标准输出格式

审计子 Agent 必须在回复末尾给出结构化结论（主 Agent 必须依据此结论决定放行还是打回 Stage 2/3）：

```markdown
### Stage 5 Independent Fidelity Verdict — <chXX>
- Verdict: PASS | REJECT
- Dimension 1 (Literary Fidelity): PASS | FAIL — <简述>
- Dimension 2 (Zero Forward Spoilers): PASS | FAIL — <简述，须说明 1.1 预警每条的判定>
- Dimension 3 (Character Voice & Echo Convergence): PASS | FAIL — <简述>
- Dimension 4 (Entity Aliases & Links): PASS | FAIL — <简述>
- Dimension 5 (Historical & Bilingual Accuracy): PASS | FAIL — <简述>

#### Blocking Issues (Required Fixes if REJECT)
1. [位置] 问题描述与原著依据 → 建议改法

#### Optional Polish (Non-Blocking)
1. [位置] 可选润色建议
```
