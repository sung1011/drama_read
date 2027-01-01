#!/usr/bin/env node
/**
 * DramaRead Automated Chapter & Release Gate Verifier (v2.2)
 * Zero-dependency Node.js verifier run locally before commit and in GitHub Actions CI.
 *
 * Gates enforced:
 *  1. JS syntax check (`node --check`) on shell + SW + all chapter data files
 *  2. App Shell version sync (`sw.js` SHELL_VERSION === `index.html` ?v= query strings)
 *  3. Catalog & chapter chain integrity (`factCount`, `scriptLength`, `nextChapterId`, `sizeLabel`)
 *  4. Asset existence & orphan audit (no broken paths, no unreferenced chapter `.webp`/`.opus` files)
 *  5. 100% `FACT_MANIFEST` coverage (zero missing facts, zero unknown fact IDs in `covers`)
 *  6. `STAGE_ANCHORS` coordinate bounds `[0, 100]` & spotlight hit rate >= 90% on non-inspect beats
 *  7. Cross-chapter speaker voice anti-drift + `ENTITIES` / `RELATION_GRAPH` / `deduceUnlockRel` schema
 *  8. `docs/STORY_BIBLE.json` continuity & voice sync check
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const errors = [];
const warnings = [];
const passes = [];

function fail(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }
function pass(msg) { passes.push(msg); }

function resolveLocal(relUrl) {
  const clean = String(relUrl || "").split("?")[0].replace(/^\.\//, "");
  return path.join(ROOT, clean);
}

function fileExists(relUrl) {
  return fs.existsSync(resolveLocal(relUrl));
}

function loadScriptInSandbox(relPath, sandbox) {
  const full = path.join(ROOT, relPath);
  const code = fs.readFileSync(full, "utf8");
  vm.runInContext(code, sandbox, { filename: relPath });
}

/* ---------- Gate 1: JS Syntax ---------- */
const jsDir = path.join(ROOT, "js");
const chapterJsFiles = fs.readdirSync(jsDir)
  .filter((f) => /^data-ch\d+\.js$/.test(f))
  .sort()
  .map((f) => `js/${f}`);

const syntaxTargets = ["js/app.js", "js/catalog.js", "sw.js", ...chapterJsFiles];
let syntaxOk = true;
for (const f of syntaxTargets) {
  try {
    execFileSync(process.execPath, ["--check", path.join(ROOT, f)], { stdio: "pipe" });
  } catch (err) {
    syntaxOk = false;
    fail(`[Syntax] ${f} failed node --check: ${err.stderr?.toString() || err.message}`);
  }
}
if (syntaxOk) pass(`[Syntax] ${syntaxTargets.length} JS files passed node --check`);

/* ---------- Gate 2: App Shell Version Sync (sw.js <-> index.html) ---------- */
const swSource = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
const indexSource = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const swVerMatch = swSource.match(/const\s+SHELL_VERSION\s*=\s*["']([^"']+)["']/);
if (!swVerMatch) {
  fail("[ShellSync] Could not find `const SHELL_VERSION = ...` in sw.js");
} else {
  const swVer = swVerMatch[1];
  const expectedRefs = [
    `./css/styles.css?v=${swVer}`,
    `./js/catalog.js?v=${swVer}`,
    `./js/app.js?v=${swVer}`
  ];
  let allMatched = true;
  for (const ref of expectedRefs) {
    if (!indexSource.includes(ref)) {
      allMatched = false;
      fail(`[ShellSync] index.html is missing versioned shell ref "${ref}" (sw.js SHELL_VERSION=${swVer})`);
    }
  }
  if (allMatched) pass(`[ShellSync] sw.js SHELL_VERSION=${swVer} matches all index.html ?v= refs`);
}

/* ---------- Load Catalog & Chapters in VM ---------- */
const sandbox = vm.createContext({ window: { DRAMA_CHAPTERS: [] } });
loadScriptInSandbox("js/catalog.js", sandbox);
const catalog = (sandbox.window.DRAMA_CATALOG || []).slice().sort((a, b) => a.number - b.number);
const sharedAssets = sandbox.window.DRAMA_SHARED_ASSETS || {};
if (!catalog.length) {
  fail("[Catalog] window.DRAMA_CATALOG is empty");
}

for (const file of chapterJsFiles) {
  loadScriptInSandbox(file, sandbox);
}
const chapters = sandbox.window.DRAMA_CHAPTERS || [];
const chapterMap = Object.fromEntries(chapters.map((c) => [c.id, c]));
const catalogMap = Object.fromEntries(catalog.map((c) => [c.id, c]));

/* ---------- Gate 3: Catalog & Chain Integrity ---------- */
const referencedAssets = new Set();
for (const [group, urls] of Object.entries(sharedAssets)) {
  for (const u of urls) {
    referencedAssets.add(path.normalize(resolveLocal(u)));
    if (!fileExists(u)) fail(`[Asset] Missing shared asset (${group}): ${u}`);
  }
}

for (let i = 0; i < catalog.length; i++) {
  const meta = catalog[i];
  const ch = chapterMap[meta.id];
  if (!ch) {
    fail(`[Catalog] ${meta.id} listed in catalog.js but no matching chapter loaded from ${meta.scriptUrl}`);
    continue;
  }
  if (!fileExists(meta.scriptUrl)) fail(`[Catalog] Missing scriptUrl for ${meta.id}: ${meta.scriptUrl}`);
  if (meta.number !== ch.number) fail(`[Catalog] ${meta.id} number mismatch: catalog=${meta.number} vs data=${ch.number}`);
  if (meta.factCount !== ch.FACT_MANIFEST.length) {
    fail(`[Catalog] ${meta.id} factCount mismatch: catalog=${meta.factCount} vs data=${ch.FACT_MANIFEST.length}`);
  }
  if (meta.scriptLength !== ch.SCRIPT.length) {
    fail(`[Catalog] ${meta.id} scriptLength mismatch: catalog=${meta.scriptLength} vs data=${ch.SCRIPT.length}`);
  }
  const expectedNext = i < catalog.length - 1 ? catalog[i + 1].id : null;
  if (meta.nextChapterId !== expectedNext) {
    fail(`[Catalog] ${meta.id} catalog nextChapterId=${meta.nextChapterId} expected=${expectedNext}`);
  }
  if (ch.nextChapterId !== expectedNext) {
    fail(`[Catalog] ${meta.id} data nextChapterId=${ch.nextChapterId} expected=${expectedNext}`);
  }

  // Verify sizeLabel against actual chapter folder bytes (assets/chXX/*.webp + *.m4a + *.opus)
  const chDir = path.join(ROOT, "assets", meta.id);
  if (fs.existsSync(chDir)) {
    let dirBytes = 0;
    const walk = (d) => {
      for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, entry.name);
        if (entry.isDirectory()) walk(p);
        else if (/\.(webp|m4a|opus|ogg|mp3)$/i.test(entry.name)) dirBytes += fs.statSync(p).size;
      }
    };
    walk(chDir);
    const actualKB = Math.round(dirBytes / 1024);
    const labelMatch = String(meta.sizeLabel || "").match(/^(\d+(?:\.\d+)?)\s*(KB|MB)$/i);
    if (!labelMatch) {
      fail(`[Catalog] ${meta.id} invalid sizeLabel "${meta.sizeLabel}" (expected e.g. "${actualKB >= 1024 ? (actualKB / 1024).toFixed(1) + "MB" : actualKB + "KB"}")`);
    } else {
      const unit = labelMatch[2].toUpperCase();
      const declaredKB = unit === "MB" ? Math.round(Number(labelMatch[1]) * 1024) : Number(labelMatch[1]);
      if (Math.abs(declaredKB - actualKB) > Math.max(60, Math.round(actualKB * 0.08))) {
        fail(`[Catalog] ${meta.id} sizeLabel=${meta.sizeLabel} drifts from actual disk size ${actualKB}KB`);
      }
    }
  }

  // Register catalog asset refs (images + lazy audioAssets)
  [meta.cover, ...(meta.chapterAssets || []), ...(meta.audioAssets || []), ...(meta.castPreview || []).map((p) => p.src)].forEach((u) => {
    if (!u) return;
    referencedAssets.add(path.normalize(resolveLocal(u)));
    if (!fileExists(u)) fail(`[Asset] Missing catalog asset in ${meta.id}: ${u}`);
  });

  // Validate lazy unabridged EN-CN source JSON if configured
  if (meta.sourceUrl) {
    const srcPath = resolveLocal(meta.sourceUrl);
    if (!fs.existsSync(srcPath)) {
      fail(`[Source] Missing sourceUrl for ${meta.id}: ${meta.sourceUrl}`);
    } else {
      try {
        const srcJson = JSON.parse(fs.readFileSync(srcPath, "utf8"));
        const sections = Array.isArray(srcJson.sections) ? srcJson.sections : [];
        const paraCount = sections.reduce((sum, s) => sum + (Array.isArray(s.paragraphs) ? s.paragraphs.length : 0), 0);
        const badPara = sections.some((s) => (s.paragraphs || []).some((p) => !p.cn || !p.en));
        if (!sections.length || paraCount < 10 || badPara) {
          fail(`[Source] ${meta.id} sourceUrl ${meta.sourceUrl} has invalid or incomplete EN-CN paragraphs`);
        } else {
          pass(`[Source] ${meta.id}: ${paraCount} unabridged EN-CN paragraphs verified`);
        }
      } catch (err) {
        fail(`[Source] ${meta.id} invalid JSON in ${meta.sourceUrl}: ${err.message}`);
      }
    }
  }
}

for (const ch of chapters) {
  if (!catalogMap[ch.id]) {
    fail(`[Catalog] ${ch.id} loaded from js/data-*.js is not registered in js/catalog.js`);
  }
}

/* ---------- Gate 4-7: Per-Chapter Deep Audit ---------- */
const voiceRegistry = new Map(); // speakerKey -> { chapterId, gender, defaultPitch, defaultRate, ring }

function resolveSpotlightCount(ch, node) {
  const cfg = ch.STAGE_ANCHORS && ch.STAGE_ANCHORS[node.stage];
  if (!cfg) return 0;
  if (Array.isArray(node.spotlights)) return node.spotlights.length;
  const speakerKey = node.speaker;
  const text = node.text || "";
  let count = 0;
  if (speakerKey && speakerKey !== "narrator" && cfg.chars && cfg.chars[speakerKey]) count++;
  for (const p of (cfg.props || [])) {
    if ((p.keywords || []).some((kw) => text.includes(kw))) { count++; break; }
  }
  if (speakerKey === "narrator" || count === 0) {
    for (const cobj of Object.values(cfg.chars || {})) {
      if ((cobj.aliases || []).some((al) => text.includes(al))) { count++; break; }
    }
  }
  return count;
}

function checkCoord(ctx, val, min = 0, max = 100) {
  if (typeof val !== "number" || Number.isNaN(val) || val < min || val > max) {
    fail(`[Anchor] ${ctx} out of bounds [${min}, ${max}]: ${val}`);
  }
}

for (const ch of chapters) {
  const id = ch.id;

  // 4. Chapter asset references + emotionSets + AUDIO_CLIPS integrity
  const chAssetUrls = [
    ch.cover,
    ...Object.values(ch.ASSETS || {}),
    ...Object.values(ch.AUDIO_CLIPS || {}),
    ...(ch.castPreview || []).map((p) => p.src),
    ...(ch.SCRIPT || []).map((n) => n.audioClip).filter(Boolean)
  ];
  for (const u of chAssetUrls) {
    if (!u) continue;
    referencedAssets.add(path.normalize(resolveLocal(u)));
    if (!fileExists(u)) fail(`[Asset] ${id} references missing file: ${u}`);
  }
  const metaForAudio = catalog.find((m) => m.id === id);
  const rawScriptPath = metaForAudio ? resolveLocal(metaForAudio.scriptUrl) : null;
  if (rawScriptPath && fs.existsSync(rawScriptPath)) {
    const rawScript = fs.readFileSync(rawScriptPath, "utf8");
    const audioKeyHits = (rawScript.match(/(?:^|\n)\s*AUDIO_CLIPS\s*:/g) || []).length;
    if (audioKeyHits > 1) {
      fail(`[AudioSync] ${id} declares duplicate AUDIO_CLIPS keys (${audioKeyHits} occurrences) — trailing key silently overwrites synthesized clips`);
    }
  }
  const runtimeClips = Object.keys(ch.AUDIO_CLIPS || {}).length;
  const catalogClips = (metaForAudio?.audioAssets || []).length;
  if (catalogClips > 0 && runtimeClips !== catalogClips) {
    fail(`[AudioSync] ${id} runtime AUDIO_CLIPS (${runtimeClips}) !== catalog.audioAssets (${catalogClips})`);
  }
  for (const [charKey, tuples] of Object.entries(ch.emotionSets || {})) {
    for (const pair of (tuples || [])) {
      const emoKey = Array.isArray(pair) ? pair[0] : pair;
      const assetKey = `${charKey}_${emoKey}`;
      if (!ch.ASSETS || !ch.ASSETS[assetKey]) {
        fail(`[EmotionSet] ${id}.emotionSets.${charKey} references missing ASSETS.${assetKey}`);
      }
    }
  }

  // 5. Atomic fact 100% coverage & no unknown fact IDs
  const factIds = new Set((ch.FACT_MANIFEST || []).map((f) => f.id));
  const covered = new Set();
  const collectCovers = (arr, loc) => {
    for (const fid of (arr || [])) {
      if (!factIds.has(fid)) fail(`[Facts] ${id} ${loc} references unknown fact ID "${fid}"`);
      covered.add(fid);
    }
  };
  for (const [idx, n] of (ch.SCRIPT || []).entries()) {
    collectCovers(n.covers, `SCRIPT[${idx}]`);
    (n.hotspots || []).forEach((h, hi) => collectCovers(h.covers, `SCRIPT[${idx}].hotspots[${hi}]`));
    (n.document?.marks || []).forEach((m, mi) => collectCovers(m.covers, `SCRIPT[${idx}].document.marks[${mi}]`));
    (n.choice?.options || []).forEach((o, oi) => collectCovers(o.covers, `SCRIPT[${idx}].choice.options[${oi}]`));
    if (n.ritual?.covers) collectCovers(n.ritual.covers, `SCRIPT[${idx}].ritual`);
  }
  const missingFacts = [...factIds].filter((fid) => !covered.has(fid));
  if (missingFacts.length) {
    fail(`[Facts] ${id} missing ${missingFacts.length} facts: ${missingFacts.join(", ")}`);
  } else {
    pass(`[Facts] ${id}: ${factIds.size}/${factIds.size} atomic facts covered`);
  }

  // 6. STAGE_ANCHORS & INSPECT / DOCUMENT_INSPECT schema + spotlight hit rate
  for (const [stageKey, cfg] of Object.entries(ch.STAGE_ANCHORS || {})) {
    if (!ch.ASSETS || !ch.ASSETS[stageKey]) {
      fail(`[Anchor] ${id}.STAGE_ANCHORS.${stageKey} has no matching ASSETS.${stageKey}`);
    }
    for (const [ckey, cobj] of Object.entries(cfg.chars || {})) {
      checkCoord(`${id}.${stageKey}.chars.${ckey}.x`, cobj.x);
      checkCoord(`${id}.${stageKey}.chars.${ckey}.y`, cobj.y);
      checkCoord(`${id}.${stageKey}.chars.${ckey}.w`, cobj.w, 1, 100);
      checkCoord(`${id}.${stageKey}.chars.${ckey}.h`, cobj.h, 1, 100);
    }
    for (const p of (cfg.props || [])) {
      checkCoord(`${id}.${stageKey}.props.${p.id}.x`, p.x);
      checkCoord(`${id}.${stageKey}.props.${p.id}.y`, p.y);
      checkCoord(`${id}.${stageKey}.props.${p.id}.w`, p.w, 1, 100);
      checkCoord(`${id}.${stageKey}.props.${p.id}.h`, p.h, 1, 100);
    }
  }

  const MAX_BEAT_CHARS = 48;
  let nonInspectTotal = 0;
  let spotlightHits = 0;
  let beatTextCount = 0;
  let beatTextSum = 0;
  let beatTextMax = 0;
  for (const [idx, n] of (ch.SCRIPT || []).entries()) {
    if (typeof n.pov !== "string" || !n.pov.trim()) {
      fail(`[Script] ${id}.SCRIPT[${idx}] missing required pov string`);
    }
    if (n.stage && (!ch.ASSETS || !ch.ASSETS[n.stage])) {
      fail(`[Script] ${id}.SCRIPT[${idx}] references unknown stage "${n.stage}"`);
    }
    if (n.speaker && (!ch.SPEAKERS || !ch.SPEAKERS[n.speaker])) {
      fail(`[Script] ${id}.SCRIPT[${idx}] references unknown speaker "${n.speaker}"`);
    }
    if (n.speaker && n.speaker !== "narrator" && n.emotion && ch.emotionSets?.[n.speaker]) {
      const pKey = `${n.speaker}_${n.emotion}`;
      if (!ch.ASSETS || !ch.ASSETS[pKey]) {
        fail(`[Script] ${id}.SCRIPT[${idx}] references missing portrait ASSETS.${pKey}`);
      }
    }
    if (typeof n.text === "string" && n.text.length > 0) {
      beatTextCount++;
      beatTextSum += n.text.length;
      if (n.text.length > beatTextMax) beatTextMax = n.text.length;
      if (n.text.length > MAX_BEAT_CHARS) {
        fail(`[Pacing] ${id}.SCRIPT[${idx}] exceeds ${MAX_BEAT_CHARS} chars (${n.text.length}): "${n.text.slice(0, 32)}..."`);
      }
    }
    if (n.ritual) {
      const r = n.ritual;
      const validKinds = new Set(["heat_reveal", "rhythm_knock", "hold_burn", "swipe_cut"]);
      if (!r.id || !validKinds.has(r.kind) || !r.title || !r.desc) {
        fail(`[Ritual] ${id}.SCRIPT[${idx}] invalid ritual { id, kind, title, desc }`);
      } else if (r.kind === "heat_reveal" && (!Array.isArray(r.leftLines) || !r.leftLines.length || !Array.isArray(r.secretLines) || !r.secretLines.length)) {
        fail(`[Ritual] ${id}.SCRIPT[${idx}] heat_reveal requires non-empty leftLines and secretLines`);
      } else if (r.kind === "rhythm_knock" && !(Number(r.targetKnocks) >= 2)) {
        fail(`[Ritual] ${id}.SCRIPT[${idx}] rhythm_knock requires targetKnocks >= 2`);
      }
    }
    if (n.timeCut) {
      if (!n.timeCut.label || !n.timeCut.note) {
        fail(`[TimeCut] ${id}.SCRIPT[${idx}] timeCut requires non-empty label and note`);
      }
    }
    if (n.type === "INSPECT") {
      for (const [hi, h] of (n.hotspots || []).entries()) {
        checkCoord(`${id}.SCRIPT[${idx}].hotspots[${hi}].x`, h.x);
        checkCoord(`${id}.SCRIPT[${idx}].hotspots[${hi}].y`, h.y);
        if (!h.body) fail(`[Inspect] ${id}.SCRIPT[${idx}].hotspots[${hi}] missing required body`);
      }
    } else if (n.type === "DOCUMENT_INSPECT") {
      const doc = n.document;
      if (!doc || !doc.title || !Array.isArray(doc.paragraphs) || !Array.isArray(doc.marks) || !doc.marks.length) {
        fail(`[Document] ${id}.SCRIPT[${idx}] DOCUMENT_INSPECT missing valid document { title, paragraphs, marks }`);
      } else {
        if (!doc.eyebrow) fail(`[Document] ${id}.SCRIPT[${idx}] missing canonical document.eyebrow`);
        if (doc.waxSeal === undefined) {
          fail(`[Document] ${id}.SCRIPT[${idx}] missing canonical document.waxSeal (do not use sealText)`);
        } else {
          const sealTrimmed = String(doc.waxSeal).trim();
          if (!sealTrimmed || sealTrimmed.length > 2) {
            fail(`[Document] ${id}.SCRIPT[${idx}] document.waxSeal must be 1–2 chars for circular wax seal (got "${doc.waxSeal}")`);
          }
        }
        if (!doc.doneButtonLabel && !doc.closeLabel) fail(`[Document] ${id}.SCRIPT[${idx}] missing document.doneButtonLabel/closeLabel`);
        for (const [mi, m] of doc.marks.entries()) {
          if (!m.label) fail(`[Document] ${id}.SCRIPT[${idx}].document.marks[${mi}] missing canonical label (do not use title)`);
        }
        const markIds = new Set(doc.marks.map((m) => m.id));
        const usedMarks = new Set();
        for (const para of doc.paragraphs) {
          for (const seg of (Array.isArray(para) ? para : [para])) {
            if (seg && typeof seg === "object" && seg.markId) {
              if (!markIds.has(seg.markId)) {
                fail(`[Document] ${id}.SCRIPT[${idx}] paragraph references unknown markId "${seg.markId}"`);
              }
              usedMarks.add(seg.markId);
            }
          }
        }
        for (const mid of markIds) {
          if (!usedMarks.has(mid)) {
            fail(`[Document] ${id}.SCRIPT[${idx}] mark "${mid}" is not linked inside document.paragraphs`);
          }
        }
      }
    } else {
      if (n.type === "ECHO_CHOICE") {
        const c = n.choice;
        if (!c || !c.eyebrow || !c.title || !c.desc || !Array.isArray(c.options) || !c.options.length) {
          fail(`[Choice] ${id}.SCRIPT[${idx}] ECHO_CHOICE missing canonical { eyebrow, title, desc, options }`);
        } else {
          if (!c.options.some((o) => o.isCanon === true)) {
            fail(`[Choice] ${id}.SCRIPT[${idx}] ECHO_CHOICE needs at least one isCanon: true option`);
          }
          for (const [oi, o] of c.options.entries()) {
            if (!o.label || !o.sub) {
              fail(`[Choice] ${id}.SCRIPT[${idx}].choice.options[${oi}] missing canonical label/sub (do not use hint)`);
            }
          }
        }
      } else if (n.type === "DEDUCE") {
        const d = n.deduce;
        if (!d || !d.eyebrow || !d.title || !d.desc || !Array.isArray(d.clues) || !d.clues.length || !Array.isArray(d.options) || !d.options.length) {
          fail(`[Deduce] ${id}.SCRIPT[${idx}] DEDUCE missing canonical { eyebrow, title, desc, clues, options }`);
        } else {
          if (!d.options.some((o) => o.correct === true)) {
            fail(`[Deduce] ${id}.SCRIPT[${idx}] DEDUCE needs at least one correct: true option (do not use ok)`);
          }
          for (const [oi, o] of d.options.entries()) {
            if (typeof o.correct !== "boolean" || !o.label || !o.feedback) {
              fail(`[Deduce] ${id}.SCRIPT[${idx}].deduce.options[${oi}] missing canonical { label, correct, feedback }`);
            }
          }
          if (d.mode === "link") {
            if (!Array.isArray(d.linkPairs) || d.linkPairs.length < 3) {
              fail(`[Deduce] ${id}.SCRIPT[${idx}] DEDUCE mode="link" requires >= 3 linkPairs`);
            } else {
              const seenIds = new Set();
              for (const [pi, p] of d.linkPairs.entries()) {
                if (!p.id || seenIds.has(p.id) || !p.clueTitle || !p.suspectName) {
                  fail(`[Deduce] ${id}.SCRIPT[${idx}].deduce.linkPairs[${pi}] invalid or duplicate id/clueTitle/suspectName`);
                }
                seenIds.add(p.id);
                if (p.avatarKey && (!ch.ASSETS || !ch.ASSETS[p.avatarKey])) {
                  fail(`[Deduce] ${id}.SCRIPT[${idx}].deduce.linkPairs[${pi}] references missing ASSETS.${p.avatarKey}`);
                }
              }
              if (Array.isArray(d.suspectOrder)) {
                const sorted = [...d.suspectOrder].sort((a, b) => a - b);
                const expected = d.linkPairs.map((_, i) => i);
                if (JSON.stringify(sorted) !== JSON.stringify(expected)) {
                  fail(`[Deduce] ${id}.SCRIPT[${idx}] suspectOrder must be a valid permutation of [0..${d.linkPairs.length - 1}]`);
                }
              }
            }
          } else if (d.mode === "contradict") {
            if (!Array.isArray(d.clauses) || d.clauses.length < 3) {
              fail(`[Deduce] ${id}.SCRIPT[${idx}] DEDUCE mode="contradict" requires >= 3 clauses`);
            } else {
              const hits = d.clauses.filter((cl) => cl.isContradiction === true);
              if (hits.length !== 1) {
                fail(`[Deduce] ${id}.SCRIPT[${idx}] DEDUCE mode="contradict" must have exactly 1 isContradiction: true clause (found ${hits.length})`);
              }
              for (const [ci, cl] of d.clauses.entries()) {
                if (!cl.speakerLabel || !cl.text || !cl.feedback) {
                  fail(`[Deduce] ${id}.SCRIPT[${idx}].deduce.clauses[${ci}] missing speakerLabel/text/feedback`);
                }
              }
            }
          }
        }
      }
      nonInspectTotal++;
      if (resolveSpotlightCount(ch, n) > 0) spotlightHits++;
    }
  }
  const avgBeatChars = beatTextCount ? (beatTextSum / beatTextCount).toFixed(1) : "0.0";
  if (beatTextMax <= MAX_BEAT_CHARS) {
    pass(`[Pacing] ${id}: ${beatTextCount} beats, avg=${avgBeatChars} chars, max=${beatTextMax}/${MAX_BEAT_CHARS}`);
  }
  const hitPct = nonInspectTotal ? (spotlightHits / nonInspectTotal) * 100 : 100;
  if (hitPct < 90) {
    fail(`[Spotlight] ${id} hit rate ${hitPct.toFixed(1)}% (${spotlightHits}/${nonInspectTotal}) is below 90% gate`);
  } else {
    pass(`[Spotlight] ${id}: ${spotlightHits}/${nonInspectTotal} (${hitPct.toFixed(1)}%) beats highlighted`);
  }

  // 7a. Cross-chapter voice anti-drift + catalog speakers sync
  const meta = catalogMap[id];
  const metaSpeakerMap = Object.fromEntries((meta?.speakers || []).map((s) => [s.key, s]));
  for (const [spKey, sp] of Object.entries(ch.SPEAKERS || {})) {
    if (!metaSpeakerMap[spKey]) {
      fail(`[Voice] ${id}.SPEAKERS.${spKey} missing from catalog.js speakers list`);
    } else if (metaSpeakerMap[spKey].gender !== sp.gender) {
      fail(`[Voice] ${id} speaker "${spKey}" gender mismatch: catalog=${metaSpeakerMap[spKey].gender} vs data=${sp.gender}`);
    }
    const prev = voiceRegistry.get(spKey);
    if (!prev) {
      voiceRegistry.set(spKey, {
        chapterId: id,
        gender: sp.gender,
        defaultPitch: sp.defaultPitch,
        defaultRate: sp.defaultRate,
        ring: sp.ring
      });
    } else {
      for (const field of ["gender", "defaultPitch", "defaultRate", "ring"]) {
        if (prev[field] !== sp[field]) {
          fail(`[VoiceDrift] speaker "${spKey}".${field} drifted: ${prev.chapterId}=${prev[field]} vs ${id}=${sp[field]}`);
        }
      }
    }
  }

  // 7b. ENTITIES schema check
  for (const [ekey, ent] of Object.entries(ch.ENTITIES || {})) {
    if (!Array.isArray(ent.aliases) || ent.aliases.length === 0 || ent.aliases.some((a) => !a || !String(a).trim())) {
      fail(`[Entity] ${id}.ENTITIES.${ekey} has empty or invalid aliases`);
    }
    if (Array.isArray(ent.bioByAct) && ent.bioByAct.length > 0) {
      let lastAct = -Infinity;
      for (const tier of ent.bioByAct) {
        if (typeof tier.minAct !== "number" || tier.minAct < lastAct) {
          fail(`[Entity] ${id}.ENTITIES.${ekey}.bioByAct minAct must be non-decreasing`);
        }
        lastAct = tier.minAct;
      }
    }
  }

  // 7c. Zero-touch RELATION_GRAPH, fullTitle/endingTitle/endingQuote & deduceUnlockRel check
  if (!ch.fullTitle || typeof ch.fullTitle !== "string") {
    fail(`[Meta] ${id} missing required canonical fullTitle string (do not use volumeLabel)`);
  }
  if (!ch.deduceUnlockRel || typeof ch.deduceUnlockRel !== "string") {
    fail(`[Graph] ${id} missing required deduceUnlockRel string`);
  }
  if (!ch.endingTitle || typeof ch.endingTitle !== "string") {
    fail(`[Ending] ${id} missing required declarative endingTitle`);
  }
  if (!ch.endingQuote || typeof ch.endingQuote !== "string") {
    fail(`[Ending] ${id} missing required declarative endingQuote`);
  }
  if (ch.endingPlate && (!ch.ASSETS || !ch.ASSETS[ch.endingPlate])) {
    fail(`[Ending] ${id} endingPlate "${ch.endingPlate}" not found in ASSETS`);
  }
  const graph = ch.RELATION_GRAPH;
  if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.edges) || graph.nodes.length === 0) {
    fail(`[Graph] ${id} missing required RELATION_GRAPH { nodes, edges }`);
  } else {
    const nodeIds = new Set();
    for (const n of graph.nodes) {
      if (!n.id || nodeIds.has(n.id)) fail(`[Graph] ${id} duplicate or missing node id "${n.id}"`);
      nodeIds.add(n.id);
      if (typeof n.x !== "number" || typeof n.y !== "number") fail(`[Graph] ${id} node "${n.id}" missing numeric x/y`);
    }
    for (const e of graph.edges) {
      if (!nodeIds.has(e.from) || !nodeIds.has(e.to)) {
        fail(`[Graph] ${id} edge "${e.from} -> ${e.to}" references unknown node`);
      }
    }
  }

  // 7d. HISTORICAL_NOTES reachability check (prevents permanently locked notes from unlockNotes typos)
  const reachableNotes = new Set(ch.defaultUnlockedNotes || []);
  for (const n of ch.SCRIPT || []) {
    if (n.unlockNote) reachableNotes.add(n.unlockNote);
    if (Array.isArray(n.unlockNotes)) {
      fail(`[Notes] ${id} beat "${n.id}" uses plural unlockNotes; use singular unlockNote string`);
      n.unlockNotes.forEach((nid) => reachableNotes.add(nid));
    }
    for (const h of n.hotspots || []) {
      if (h.unlockNote) reachableNotes.add(h.unlockNote);
    }
    for (const m of n.document?.marks || []) {
      if (m.unlockNote) reachableNotes.add(m.unlockNote);
    }
  }
  for (const note of ch.HISTORICAL_NOTES || []) {
    if (!reachableNotes.has(note.id)) {
      fail(`[Notes] ${id}.HISTORICAL_NOTES "${note.id}" is never unlocked by defaultUnlockedNotes or any beat unlockNote`);
    }
  }
}

// Validate PWA manifest screenshots (must include both wide and narrow existing files)
const manifestPath = path.join(ROOT, "manifest.webmanifest");
if (!fs.existsSync(manifestPath)) {
  fail("[PWA] Missing manifest.webmanifest");
} else {
  try {
    const mf = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    const shots = Array.isArray(mf.screenshots) ? mf.screenshots : [];
    const hasWide = shots.some((s) => s.form_factor === "wide");
    const hasNarrow = shots.some((s) => s.form_factor === "narrow");
    const missingShots = shots.filter((s) => !fileExists(s.src)).map((s) => s.src);
    if (!hasWide || !hasNarrow || missingShots.length) {
      fail(`[PWA] manifest.webmanifest screenshots invalid (wide=${hasWide}, narrow=${hasNarrow}, missing=${missingShots.join(",")})`);
    } else {
      pass(`[PWA] manifest.webmanifest verified (${shots.length} screenshots: wide + narrow)`);
    }
  } catch (err) {
    fail(`[PWA] Invalid JSON in manifest.webmanifest: ${err.message}`);
  }
}

// Orphan media check across assets/ch*
const assetsRoot = path.join(ROOT, "assets");
if (fs.existsSync(assetsRoot)) {
  const orphanFiles = [];
  const walkAssets = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (dir === assetsRoot && !/^ch\d+$|^shared$/i.test(entry.name)) continue;
        walkAssets(full);
      } else if (/\.(webp|m4a|opus|ogg|mp3)$/i.test(entry.name)) {
        if (!referencedAssets.has(path.normalize(full))) {
          orphanFiles.push(path.relative(ROOT, full));
        }
      }
    }
  };
  walkAssets(assetsRoot);
  if (orphanFiles.length) {
    fail(`[Orphan] Found ${orphanFiles.length} unreferenced media asset(s): ${orphanFiles.join(", ")}`);
  } else {
    pass(`[Assets] All ${referencedAssets.size} referenced media assets exist with 0 orphan files`);
  }
}

/* ---------- Gate 7e: Soundscape AMBIENT_SCENE_MAP Coverage ---------- */
const appSource = fs.readFileSync(path.join(ROOT, "js", "app.js"), "utf8");
const ambientBlock = appSource.match(/const\s+AMBIENT_SCENE_MAP\s*=\s*\{([\s\S]*?)\};/);
if (!ambientBlock) {
  fail("[Soundscape] Could not find AMBIENT_SCENE_MAP in js/app.js");
} else {
  const mappedStages = new Set([...ambientBlock[1].matchAll(/([a-zA-Z0-9_]+)\s*:/g)].map((m) => m[1]));
  const allStages = new Set();
  const unmappedStages = [];
  for (const ch of chapters) {
    for (const n of ch.SCRIPT || []) {
      if (n.stage && !allStages.has(n.stage)) {
        allStages.add(n.stage);
        if (!mappedStages.has(n.stage)) unmappedStages.push(`${ch.id}:${n.stage}`);
      }
    }
  }
  if (unmappedStages.length) {
    fail(`[Soundscape] Unmapped stage(s) in AMBIENT_SCENE_MAP: ${unmappedStages.join(", ")}`);
  } else {
    pass(`[Soundscape] All ${allStages.size} unique chapter stages explicitly mapped in AMBIENT_SCENE_MAP`);
  }
}

/* ---------- Gate 8: STORY_BIBLE.json Sync ---------- */
const biblePath = path.join(ROOT, "docs", "STORY_BIBLE.json");
if (!fs.existsSync(biblePath)) {
  fail("[StoryBible] Missing docs/STORY_BIBLE.json");
} else {
  let bible;
  try {
    bible = JSON.parse(fs.readFileSync(biblePath, "utf8"));
  } catch (e) {
    fail(`[StoryBible] Invalid JSON in docs/STORY_BIBLE.json: ${e.message}`);
  }
  if (bible) {
    const liveIds = catalog.map((c) => c.id);
    const bibleIds = bible.book?.completedChapters || [];
    if (JSON.stringify(liveIds) !== JSON.stringify(bibleIds)) {
      fail(`[StoryBible] completedChapters [${bibleIds.join(",")}] does not match catalog [${liveIds.join(",")}]`);
    }
    for (const [ckey, cdef] of Object.entries(bible.characters || {})) {
      if (cdef.basePortrait && !fileExists(cdef.basePortrait)) {
        fail(`[StoryBible] Missing basePortrait for "${ckey}": ${cdef.basePortrait}`);
      }
      for (const [emo, p] of Object.entries(cdef.emotions || {})) {
        if (!fileExists(p)) fail(`[StoryBible] Missing emotion portrait "${ckey}.${emo}": ${p}`);
      }
      const reg = voiceRegistry.get(ckey);
      if (reg && cdef.voice) {
        for (const field of ["gender", "defaultPitch", "defaultRate", "ring"]) {
          if (cdef.voice[field] !== reg[field]) {
            fail(`[StoryBible] Voice drift for "${ckey}".${field}: bible=${cdef.voice[field]} vs chapter=${reg[field]}`);
          }
        }
      }
    }
    pass(`[StoryBible] docs/STORY_BIBLE.json synced (${bibleIds.length} chapters, ${Object.keys(bible.characters || {}).length} cast records)`);
  }
}

/* ---------- Summary ---------- */
console.log("=== DramaRead Chapter & Pipeline Verification Report ===");
for (const p of passes) console.log(`  PASS  ${p}`);
for (const w of warnings) console.warn(`  WARN  ${w}`);
if (errors.length) {
  console.error("");
  for (const e of errors) console.error(`  FAIL  ${e}`);
  console.error(`\n[FAIL] ${errors.length} verification error(s) found.`);
  process.exit(1);
}
console.log(`\n[PASS] All ${passes.length} automated gates passed (${catalog.length} chapters verified).`);
