#!/usr/bin/env node
/**
 * DramaRead Stage 5 Semantic Audit Pack Exporter (v2.3)
 *
 * Extracts a clean, token-efficient Markdown dossier for the independent Stage 5
 * fidelity subagent (stripping raw image paths & anchor/SVG boilerplate), plus
 * heuristic spoiler-keyword & unlinked-character watchlists for human/AI triage.
 *
 * Usage:
 *   node scripts/export_audit_pack.mjs ch03
 *   node scripts/export_audit_pack.mjs ch03 --out /tmp/ch03_audit_pack.md
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();

const FUTURE_SPOILER_RULES = [
  { term: "告密信", unlockChapter: 4 },
  { term: "被捕", unlockChapter: 5 },
  { term: "宪兵", unlockChapter: 5 },
  { term: "维尔福", unlockChapter: 6 },
  { term: "诺瓦蒂埃", unlockChapter: 7 },
  { term: "伊夫堡地牢", unlockChapter: 8 },
  { term: "14年", unlockChapter: 8 },
  { term: "十四年", unlockChapter: 8 },
  { term: "冤狱", unlockChapter: 8 },
  { term: "法利亚", unlockChapter: 15 },
  { term: "越狱", unlockChapter: 19 },
  { term: "宝藏", unlockChapter: 20 },
  { term: "斯帕达", unlockChapter: 18 },
  { term: "复仇", unlockChapter: 15 },
  { term: "伯爵", unlockChapter: 20 },
  { term: "莫尔塞夫", unlockChapter: 26 },
  { term: "改嫁", unlockChapter: 26 },
  { term: "银行家", unlockChapter: 26 }
];

function parseArgs(argv) {
  let chapterId = null;
  let outPath = null;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--out" && argv[i + 1]) {
      outPath = argv[++i];
    } else if (!a.startsWith("--") && !chapterId) {
      chapterId = a;
    }
  }
  return { chapterId, outPath };
}

function loadChapter(chapterId) {
  const filePath = path.join(ROOT, "js", `data-${chapterId}.js`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Chapter file not found: ${filePath}`);
  }
  const sandbox = vm.createContext({ window: { DRAMA_CHAPTERS: [] } });
  vm.runInContext(fs.readFileSync(filePath, "utf8"), sandbox, { filename: filePath });
  const ch = sandbox.window.DRAMA_CHAPTERS.find((c) => c.id === chapterId) || sandbox.window.DRAMA_CHAPTERS[0];
  if (!ch) throw new Error(`No chapter object pushed by ${filePath}`);
  return ch;
}

function loadStoryBible() {
  const p = path.join(ROOT, "docs", "STORY_BIBLE.json");
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

function scanSpoilers(ch) {
  const chNum = Number(ch.number) || 1;
  const activeRules = FUTURE_SPOILER_RULES.filter((r) => chNum < r.unlockChapter);
  const hits = [];

  const checkText = (location, text) => {
    const str = String(text || "");
    for (const rule of activeRules) {
      if (str.includes(rule.term)) {
        const idx = str.indexOf(rule.term);
        const snippet = str.slice(Math.max(0, idx - 18), Math.min(str.length, idx + rule.term.length + 24)).replace(/\s+/g, " ");
        hits.push({ term: rule.term, unlock: `ch${String(rule.unlockChapter).padStart(2, "0")}`, location, snippet });
      }
    }
  };

  for (const [idx, n] of (ch.SCRIPT || []).entries()) {
    checkText(`SCRIPT[${idx}] (${n.id || n.type})`, n.text);
    checkText(`SCRIPT[${idx}].prompt`, n.prompt);
    if (n.subtext) checkText(`SCRIPT[${idx}].subtext`, `${n.subtext.label || ""} ${n.subtext.text || ""}`);
    if (n.callback) checkText(`SCRIPT[${idx}].callback`, `${n.callback.fromLabel || ""} ${n.callback.title || ""} ${n.callback.quote || ""} ${n.callback.note || ""}`);
    for (const h of (n.hotspots || [])) {
      checkText(`SCRIPT[${idx}].hotspot:${h.id}`, `${h.title || h.label || ""} ${h.body || h.detail || h.text || ""} ${h.quote || ""}`);
    }
    if (n.document) {
      const docText = (n.document.paragraphs || []).flat().map((s) => (typeof s === "string" ? s : s?.text || "")).join(" ");
      checkText(`SCRIPT[${idx}].document`, `${n.document.title || ""} ${n.document.envelope || ""} ${docText}`);
      for (const m of (n.document.marks || [])) {
        checkText(`SCRIPT[${idx}].document.mark:${m.id}`, `${m.label || ""} ${m.body || ""} ${m.quote || ""}`);
      }
    }
    for (const o of (n.choice?.options || [])) {
      checkText(`SCRIPT[${idx}].choice:${o.label}`, o.label);
      for (const eb of (o.echoBeats || [])) checkText(`SCRIPT[${idx}].echoBeat`, eb.text);
    }
    const ded = n.deduce || n.deduction;
    for (const o of (ded?.options || [])) {
      checkText(`SCRIPT[${idx}].deduce`, `${o.label} ${o.feedback || ""}`);
    }
  }
  for (const [ek, ent] of Object.entries(ch.ENTITIES || {})) {
    for (const tier of (ent.bioByAct || [])) {
      checkText(`ENTITIES.${ek}.bioByAct(minAct=${tier.minAct})`, `${tier.title || ""} ${tier.summary || tier.bio || ""}`);
    }
  }
  for (const [nk, note] of Object.entries(ch.HISTORICAL_NOTES || {})) {
    checkText(`HISTORICAL_NOTES.${nk}`, `${note.title || ""} ${note.body || note.text || ""}`);
  }
  for (const [qi, qa] of (ch.QA_PRESETS || []).entries()) {
    checkText(`QA_PRESETS[${qi}]`, `${qa.q} ${qa.a}`);
  }
  for (const [sk, sp] of Object.entries(ch.SPEAKERS || {})) {
    checkText(`SPEAKERS.${sk}.voiceNote`, sp.voiceNote);
  }
  return hits;
}

function scanUnlinkedCharacters(ch, bible) {
  if (!bible?.characters) return [];
  const allAliases = new Set(
    Object.values(ch.ENTITIES || {}).flatMap((e) => e.aliases || [])
  );
  const fullScriptText = (ch.SCRIPT || [])
    .map((n) => [
      n.text || "",
      n.subtext?.text || "",
      ...(n.hotspots || []).map((h) => h.body || h.detail || h.text || ""),
      ...(n.choice?.options || []).flatMap((o) => (o.echoBeats || []).map((eb) => eb.text || ""))
    ].join(" "))
    .join("\n");

  const warnings = [];
  for (const [ckey, cdef] of Object.entries(bible.characters)) {
    if (ckey === "narrator") continue;
    const shortName = String(cdef.name || "").split("·")[0];
    if (!shortName || shortName.length < 2) continue;
    if (fullScriptText.includes(shortName) && !allAliases.has(shortName) && !allAliases.has(cdef.name)) {
      warnings.push(`${cdef.name}（简称 "${shortName}" 在剧本中出现，但未登记在 ENTITIES.aliases 中）`);
    }
  }
  return warnings;
}

function buildMarkdown(ch, bible) {
  const lines = [];
  const spoilerHits = scanSpoilers(ch);
  const unlinkedChars = scanUnlinkedCharacters(ch, bible);

  lines.push(`# Stage 5 独立语义保真审计包 · ${ch.fullTitle} (\`${ch.id}\`)`);
  lines.push("");
  lines.push(`> 本审计包由 \`scripts/export_audit_pack.mjs\` 自动导出，已剔除坐标与资源路径噪声。请配合 \`docs/AUDIT_RUBRIC.md\` 与 1846 英文公版原著（Project Gutenberg #1184）及 \`data/source-${ch.id}.json\` 逐项打分。`);
  lines.push("");

  // Section 1: Anti-Spoiler Frontier & Watchlists
  lines.push("## 1. 防剧透边界与机器预警清单（重点排查）");
  if (bible?.antiSpoilerBoundary) {
    lines.push(`- **全书前沿边界**：${bible.antiSpoilerBoundary.frontier}`);
    lines.push("- **严禁提前剧透清单**：");
    for (const item of bible.antiSpoilerBoundary.strictlyForbiddenBeforeRevealed || []) {
      lines.push(`  - [${item.unlockChapter} 解锁] ${item.secret}`);
    }
  }
  lines.push("");
  lines.push(`### 1.1 启发式剧透关键词命中（共 ${spoilerHits.length} 处 — 请逐条结合语境判定是否构成真剧透）`);
  if (!spoilerHits.length) {
    lines.push("- 无命中。");
  } else {
    for (const h of spoilerHits) {
      lines.push(`- \`${h.term}\`（应于 ${h.unlock} 后揭示） @ \`${h.location}\`：「…${h.snippet}…」`);
    }
  }
  lines.push("");
  lines.push(`### 1.2 潜在漏链人物名提醒（共 ${unlinkedChars.length} 处）`);
  if (!unlinkedChars.length) {
    lines.push("- 无漏链提醒。");
  } else {
    for (const w of unlinkedChars) lines.push(`- ${w}`);
  }
  lines.push("");

  // Section 2: FACT_MANIFEST
  lines.push(`## 2. 原子事实清单 FACT_MANIFEST（共 ${(ch.FACT_MANIFEST || []).length} 条）`);
  lines.push("| ID | 幕次 | 类型 | 标题 | 细节 |");
  lines.push("| :--- | :---: | :---: | :--- | :--- |");
  for (const f of ch.FACT_MANIFEST || []) {
    lines.push(`| \`${f.id}\` | 第${f.act}幕 | ${f.mode || "-"} | ${f.label} | ${f.detail || ""} |`);
  }
  lines.push("");

  // Section 3: Readable SCRIPT Transcript
  lines.push(`## 3. 分幕完整剧本 SCRIPT（共 ${(ch.SCRIPT || []).length} 拍）`);
  let currentAct = null;
  for (const [idx, n] of (ch.SCRIPT || []).entries()) {
    if (n.act !== currentAct) {
      currentAct = n.act;
      const actMeta = (ch.ACTS || []).find((a) => (a.id ?? a.act) === currentAct);
      lines.push("");
      lines.push(`### 第 ${currentAct} 幕${actMeta ? `：${actMeta.title}` : ""}`);
    }
    const covers = (n.covers || []).length ? ` \`[${n.covers.join(",")}]\`` : "";
    if (n.type === "INSPECT") {
      lines.push(`- **#${idx} [INSPECT · ${n.stage}]** ${n.text || n.prompt || ""}`);
      for (const h of n.hotspots || []) {
        const hc = (h.covers || []).length ? ` \`[${h.covers.join(",")}]\`` : "";
        lines.push(`  - 热点 **${h.title || h.label || h.id}**${hc}：${h.body || h.detail || h.text || ""}${h.quote ? `（原引：${h.quote}）` : ""}`);
      }
    } else if (n.type === "DOCUMENT_INSPECT") {
      const doc = n.document || {};
      lines.push(`- **#${idx} [DOCUMENT_INSPECT · ${doc.title || ""}]** ${n.text || ""}${covers}`);
      if (doc.envelope) lines.push(`  - 信封抬头：${doc.envelope}`);
      for (const para of doc.paragraphs || []) {
        const lineStr = (Array.isArray(para) ? para : [para]).map((s) => (typeof s === "string" ? s : `【${s?.text || ""}】`)).join("");
        lines.push(`  - 信文：${lineStr}`);
      }
      for (const m of doc.marks || []) {
        const mc = (m.covers || []).length ? ` \`[${m.covers.join(",")}]\`` : "";
        lines.push(`  - 破绽 **${m.label}**${mc}：${m.body || ""}`);
      }
    } else if (n.type === "ECHO_CHOICE") {
      const sp = ch.SPEAKERS?.[n.speaker]?.name || n.speaker || "旁白";
      lines.push(`- **#${idx} [ECHO_CHOICE · ${sp}]** ${n.text || ""}${covers}`);
      for (const opt of n.choice?.options || []) {
        const oc = (opt.covers || []).length ? ` \`[${opt.covers.join(",")}]\`` : "";
        lines.push(`  - 选项（${opt.isCanon ? "正史" : "假如"}）：**${opt.label}**${oc}`);
        for (const eb of opt.echoBeats || []) {
          const esp = ch.SPEAKERS?.[eb.speaker]?.name || eb.speaker || "旁白";
          lines.push(`    - ↳ ${esp}：${eb.text}`);
        }
      }
    } else if (n.type === "DEDUCE") {
      const ded = n.deduce || n.deduction;
      lines.push(`- **#${idx} [DEDUCE]** ${n.text || ""} / 问题：${ded?.title || ded?.question || ""}${covers}`);
      for (const opt of ded?.options || []) {
        lines.push(`  - 推理选项（${opt.correct ? "正解" : "干扰"}）：${opt.label} → 反馈：${opt.feedback || ""}`);
      }
    } else {
      const sp = ch.SPEAKERS?.[n.speaker]?.name || n.speaker || "旁白";
      const tone = n.tone ? `（${n.tone}）` : "";
      lines.push(`- **#${idx}** **${sp}**${tone}：${n.text || ""}${covers}`);
    }
    if (n.subtext?.text) {
      lines.push(`  - 👁 潜台词（${n.subtext.label || "掀开面具"}）：${n.subtext.text}`);
    }
    if (n.callback?.title) {
      lines.push(`  - ✦ 跨章伏笔回收（${n.callback.fromLabel || ""} · ${n.callback.title}）：${n.callback.note || ""}`);
    }
  }
  lines.push("");

  // Section 4: ENTITIES
  lines.push(`## 4. 内联实体词条与防剧透分级 ENTITIES（共 ${Object.keys(ch.ENTITIES || {}).length} 条）`);
  for (const [ek, ent] of Object.entries(ch.ENTITIES || {})) {
    lines.push(`- **${ent.name}** (\`${ek}\`, ${ent.kind || ent.type || "-"}) | 别名：${(ent.aliases || []).join("、")}`);
    for (const tier of ent.bioByAct || []) {
      lines.push(`  - \`minAct=${tier.minAct}\`：${tier.summary || tier.bio || ""}`);
    }
  }
  lines.push("");

  // Section 5: HISTORICAL_NOTES & QA_PRESETS
  lines.push(`## 5. 时代注释 HISTORICAL_NOTES（共 ${Object.keys(ch.HISTORICAL_NOTES || {}).length} 条）`);
  for (const [nk, note] of Object.entries(ch.HISTORICAL_NOTES || {})) {
    lines.push(`- **${note.title}** (\`${note.id || nk}\`)：${note.body || note.text || ""}`);
  }
  lines.push("");

  lines.push(`## 6. 追问预设 QA_PRESETS（共 ${(ch.QA_PRESETS || []).length} 条）`);
  for (const qa of ch.QA_PRESETS || []) {
    lines.push(`- **Q：${qa.q}**`);
    lines.push(`  - A：${qa.a}`);
  }
  lines.push("");

  // Section 7: SOURCE_SECTIONS & Unabridged EN-CN JSON
  const lazySourcePath = path.join(ROOT, "data", `source-${ch.id}.json`);
  if (fs.existsSync(lazySourcePath)) {
    try {
      const lazyJson = JSON.parse(fs.readFileSync(lazySourcePath, "utf8"));
      const paraCount = (lazyJson.sections || []).reduce((acc, s) => acc + (s.paragraphs?.length || 0), 0);
      lines.push(`## 7. 原著无删节中英对照（\`data/source-${ch.id}.json\`：${(lazyJson.sections || []).length} 幕 / ${paraCount} 段，回退摘录 ${(ch.SOURCE_SECTIONS || []).length} 段）`);
    } catch {
      lines.push(`## 7. 原著中英对照摘录 SOURCE_SECTIONS（共 ${(ch.SOURCE_SECTIONS || []).length} 段）`);
    }
  } else {
    lines.push(`## 7. 原著中英对照摘录 SOURCE_SECTIONS（共 ${(ch.SOURCE_SECTIONS || []).length} 段）`);
  }
  for (const s of ch.SOURCE_SECTIONS || []) {
    lines.push(`- **第${s.act}幕 · ${s.title || ""}**`);
    if (s.cn || s.zh) lines.push(`  - 中译：${s.cn || s.zh}`);
    if (s.en) lines.push(`  - 英文：${s.en}`);
    if (s.fr) lines.push(`  - 法文：${s.fr}`);
  }
  lines.push("");

  return lines.join("\n");
}

const { chapterId, outPath } = parseArgs(process.argv.slice(2));
if (!chapterId) {
  console.error("Usage: node scripts/export_audit_pack.mjs <chId> [--out <path.md>]");
  process.exit(1);
}

const ch = loadChapter(chapterId);
const bible = loadStoryBible();
const md = buildMarkdown(ch, bible);

if (outPath) {
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  fs.writeFileSync(outPath, md, "utf8");
  console.log(`[OK] Exported Stage 5 semantic audit pack for ${chapterId} (${md.length} chars) -> ${outPath}`);
} else {
  process.stdout.write(md);
}
