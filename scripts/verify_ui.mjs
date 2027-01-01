#!/usr/bin/env node
/**
 * DramaRead Dual-Viewport Automated UI & Visual Regression Verifier (v2.3)
 *
 * Zero external npm dependencies (uses Node 22 built-in http/WebSocket/fetch + headless Chrome CDP).
 *
 * Verifies on BOTH Desktop (1366x800) and Mobile Portrait (390x844):
 *  - Zero console errors, zero uncaught page exceptions, zero HTTP >= 400 requests
 *  - Dynamic curtain roadmap matches DRAMA_CATALOG + DRAMA_UPCOMING_CHAPTERS
 *  - Lazy chapter switching loads 3:4 plates uncropped (natural aspect ~0.75)
 *  - Desktop symmetrical folio columns (|stageH - deckH| <= 2px, zero horizontal overlap)
 *  - Spotlight pulse targeting & INSPECT hotspot pin visibility inside stage bounds
 *  - Data-driven RELATION_GRAPH SVG node/edge rendering
 *  - Mobile zero horizontal overflow & stage/deck non-overlapping vertical flow
 *  - Captures per-viewport screenshots + optional 2x2 visual proof sheet when `--out <dir>` is set
 *
 * Usage:
 *   node scripts/verify_ui.mjs --chapter ch03 --out /tmp/ui_proof
 *   node scripts/verify_ui.mjs --all --out /tmp/ui_proof
 */

import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";

const ROOT = process.cwd();

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".m4a": "audio/mp4",
  ".opus": "audio/ogg",
  ".ogg": "audio/ogg"
};

function parseArgs(argv) {
  const chapters = [];
  let all = false;
  let outDir = null;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--chapter" && argv[i + 1]) chapters.push(argv[++i]);
    else if (a === "--all") all = true;
    else if (a === "--out" && argv[i + 1]) outDir = argv[++i];
  }
  return { chapters, all, outDir };
}

function findChromeBinary() {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/opt/google/chrome/chrome"
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error("Could not find headless Chrome/Chromium binary (set CHROME_PATH)");
}

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const cleanUrl = (req.url || "/").split("?")[0];
        let rel = decodeURIComponent(cleanUrl);
        if (rel === "/") rel = "/index.html";
        const filePath = path.normalize(path.join(ROOT, rel));
        if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
          res.writeHead(404, { "Content-Type": "text/plain" });
          res.end("Not Found");
          return;
        }
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
        fs.createReadStream(filePath).pipe(res);
      } catch (err) {
        res.writeHead(500);
        res.end(String(err));
      }
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, port: addr.port, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function launchChrome() {
  const bin = findChromeBinary();
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "dramaread-chrome-"));
  const proc = spawn(
    bin,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--disable-extensions",
      "--mute-audio",
      "--remote-debugging-port=0",
      `--user-data-dir=${profileDir}`,
      "about:blank"
    ],
    { stdio: ["ignore", "pipe", "pipe"] }
  );

  const wsUrl = await new Promise((resolve, reject) => {
    let stderrBuf = "";
    const timer = setTimeout(() => reject(new Error(`Timed out waiting for Chrome DevTools WS. stderr:\n${stderrBuf}`)), 15000);
    proc.stderr.on("data", (chunk) => {
      stderrBuf += chunk.toString();
      const m = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    proc.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited prematurely (${code}). stderr:\n${stderrBuf}`));
    });
  });

  // Discover the page target WebSocket URL via HTTP /json/list
  const parsed = new URL(wsUrl);
  const listRes = await fetch(`http://${parsed.host}/json/list`);
  const targets = await listRes.json();
  const pageTarget = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
  if (!pageTarget) throw new Error("No page target found in headless Chrome");

  const cleanup = () => {
    try { proc.kill("SIGTERM"); } catch {}
    setTimeout(() => { try { proc.kill("SIGKILL"); } catch {} }, 1500).unref();
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch {}
  };

  return { proc, pageWsUrl: pageTarget.webSocketDebuggerUrl, cleanup };
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.handlers = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.addEventListener("open", () => resolve());
      this.ws.addEventListener("error", (e) => reject(new Error(`WebSocket error: ${e.message || e}`)));
      this.ws.addEventListener("message", (ev) => {
        const msg = JSON.parse(String(ev.data));
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(`CDP ${msg.error.code}: ${msg.error.message}`));
          else res(msg.result);
        } else if (msg.method && this.handlers.has(msg.method)) {
          for (const fn of this.handlers.get(msg.method)) fn(msg.params);
        }
      });
    });
  }

  on(method, fn) {
    if (!this.handlers.has(method)) this.handlers.set(method, []);
    this.handlers.get(method).push(fn);
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP call timed out: ${method}`));
      }, 20000);
      this.pending.set(id, {
        resolve: (val) => { clearTimeout(timer); resolve(val); },
        reject: (err) => { clearTimeout(timer); reject(err); }
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(fnSource) {
    const res = await this.send("Runtime.evaluate", {
      expression: `(${fnSource})()`,
      awaitPromise: true,
      returnByValue: true
    });
    if (res.exceptionDetails) {
      throw new Error(`Page eval error: ${res.exceptionDetails.text || JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result?.value;
  }

  async screenshot(outPath) {
    const { data } = await this.send("Page.captureScreenshot", { format: "png" });
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, Buffer.from(data, "base64"));
  }

  close() {
    try { this.ws?.close(); } catch {}
  }
}

function stitchUiSheet(shotPaths, title, outPath) {
  const py = `
import sys, os
from PIL import Image, ImageDraw, ImageFont
title, out_path = sys.argv[1], sys.argv[2]
items = [tuple(x.split("::", 1)) for x in sys.argv[3:]]
imgs = []
for lbl, p in items:
    if os.path.exists(p):
        imgs.append((lbl, Image.open(p).convert("RGB")))
if not imgs:
    sys.exit(0)
font_path = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
font = ImageFont.truetype(font_path, 20) if os.path.exists(font_path) else ImageFont.load_default()
small = ImageFont.truetype(font_path, 15) if os.path.exists(font_path) else ImageFont.load_default()
cell_w, cell_h, pad, hdr, cap = 680, 440, 16, 48, 28
cols = 2
rows = (len(imgs) + 1) // 2
sheet = Image.new("RGB", (cols * cell_w + (cols + 1) * pad, hdr + rows * (cell_h + cap) + (rows + 1) * pad), (12, 16, 24))
draw = ImageDraw.Draw(sheet)
draw.text((pad, 12), title, font=font, fill=(235, 208, 140))
for i, (lbl, im) in enumerate(imgs):
    r, c = divmod(i, cols)
    x = pad + c * (cell_w + pad)
    y = hdr + pad + r * (cell_h + cap + pad)
    scale = min(cell_w / im.width, cell_h / im.height)
    nw, nh = int(im.width * scale), int(im.height * scale)
    resized = im.resize((nw, nh), Image.Resampling.LANCZOS)
    draw.rectangle([x, y, x + cell_w, y + cell_h], fill=(8, 11, 16), outline=(200, 162, 86), width=2)
    sheet.paste(resized, (x + (cell_w - nw) // 2, y + (cell_h - nh) // 2))
    draw.text((x + 6, y + cell_h + 5), lbl, font=small, fill=(215, 205, 185))
sheet.save(out_path, format="PNG")
`;
  const args = ["-c", py, title, outPath, ...shotPaths.map(([l, p]) => `${l}::${p}`)];
  spawnSync("python3", args, { stdio: "pipe" });
}

async function main() {
  const { chapters: requestedChapters, all, outDir } = parseArgs(process.argv.slice(2));
  const failures = [];
  const passes = [];
  const check = (cond, okMsg, failMsg) => {
    if (cond) passes.push(okMsg);
    else failures.push(failMsg);
  };

  const { server, baseUrl } = await startStaticServer();
  const chrome = await launchChrome();
  const cdp = new CDPClient(chrome.pageWsUrl);

  const consoleErrors = [];
  const pageExceptions = [];
  const badResponses = [];

  try {
    await cdp.connect();
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Network.enable");

    cdp.on("Runtime.consoleAPICalled", (p) => {
      if (p.type === "error" || p.type === "warning") {
        const text = (p.args || []).map((a) => a.value ?? a.description ?? "").join(" ");
        consoleErrors.push(`[${p.type}] ${text}`);
      }
    });
    cdp.on("Runtime.exceptionThrown", (p) => {
      const desc = p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || JSON.stringify(p.exceptionDetails);
      pageExceptions.push(desc);
    });
    cdp.on("Network.responseReceived", (p) => {
      if (p.response.status >= 400 && p.response.url.startsWith(baseUrl)) {
        badResponses.push(`${p.response.status} ${p.response.url}`);
      }
    });

    // 1. Load on Desktop 1366x800
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1366, height: 800, deviceScaleFactor: 1, mobile: false
    });
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await new Promise((r) => setTimeout(r, 900));

    const bootInfo = await cdp.evaluate(`async () => {
      const wait = (ms) => new Promise(r => setTimeout(r, ms));
      for (let i = 0; i < 20; i++) {
        if (document.querySelectorAll("#curtain-roadmap .roadmap-pill").length > 0) break;
        await wait(100);
      }
      const catalogIds = (window.DRAMA_CATALOG || []).map(c => c.id);
      const expectedPills = 1 + (window.DRAMA_UPCOMING_CHAPTERS || []).length;
      const actualPills = document.querySelectorAll("#curtain-roadmap .roadmap-pill").length;
      const firstCard = document.querySelector("#curtain-chapter-picker .chapter-card");
      const firstThumb = document.querySelector("#curtain-chapter-picker .chapter-card-thumb");
      const pickerRole = document.getElementById("curtain-chapter-picker")?.getAttribute("role") || "";
      const cardPressed = firstCard?.getAttribute("aria-pressed");
      const vpContent = document.querySelector('meta[name="viewport"]')?.getAttribute("content") || "";
      const cardAlign = firstCard ? getComputedStyle(firstCard).textAlign : "";
      const thumbRect = firstThumb ? firstThumb.getBoundingClientRect() : null;
      const thumbRatio = thumbRect && thumbRect.height ? Number((thumbRect.width / thumbRect.height).toFixed(3)) : 0;
      const startBtn = document.getElementById("btn-start-audio");
      const startRect = startBtn ? startBtn.getBoundingClientRect() : null;
      const deskCtaInViewport = Boolean(startRect && startRect.height > 0 && startRect.top >= 0 && startRect.bottom <= window.innerHeight + 1);
      const arcTabs = Array.from(document.querySelectorAll("#curtain-arc-tabs .arc-tab"));
      const initialCardCount = document.querySelectorAll("#curtain-chapter-picker .chapter-card").length;
      const allTab = arcTabs[0];
      if (allTab) allTab.click();
      await wait(80);
      const allTabCardCount = document.querySelectorAll("#curtain-chapter-picker .chapter-card").length;
      if (arcTabs.length > 1) arcTabs[1].click();
      await wait(80);
      const filteredCardCount = document.querySelectorAll("#curtain-chapter-picker .chapter-card").length;
      return {
        catalogIds, expectedPills, actualPills, cardAlign, thumbRatio, pickerRole, cardPressed, vpContent,
        deskCtaInViewport, arcTabCount: arcTabs.length, initialCardCount, allTabCardCount, filteredCardCount
      };
    }`);

    check(
      bootInfo.actualPills === bootInfo.expectedPills && bootInfo.actualPills > 0,
      `[Curtain] Deduplicated roadmap rendered ${bootInfo.actualPills}/${bootInfo.expectedPills} pills`,
      `[Curtain] Roadmap pill mismatch: got ${bootInfo.actualPills}, expected ${bootInfo.expectedPills}`
    );
    check(
      bootInfo.cardAlign === "left" && Math.abs(bootInfo.thumbRatio - 0.75) < 0.05,
      `[Curtain] Chapter cards left-aligned with true 3:4 thumbs (ratio=${bootInfo.thumbRatio})`,
      `[Curtain] Chapter card styling error: align=${bootInfo.cardAlign} thumbRatio=${bootInfo.thumbRatio}`
    );
    check(
      bootInfo.deskCtaInViewport && bootInfo.arcTabCount >= 2 && bootInfo.allTabCardCount === bootInfo.catalogIds.length && bootInfo.filteredCardCount > 0 && bootInfo.filteredCardCount <= bootInfo.allTabCardCount,
      `[Curtain:PlanA:Desktop] Launch CTA pinned inside 1366x800 viewport, ${bootInfo.arcTabCount} arc tabs filter (${bootInfo.filteredCardCount}/${bootInfo.allTabCardCount} chapters)`,
      `[Curtain:PlanA:Desktop] Curtain dock/arc check failed: ${JSON.stringify(bootInfo)}`
    );
    check(
      bootInfo.pickerRole === "group" && (bootInfo.cardPressed === "true" || bootInfo.cardPressed === "false") &&
        !/user-scalable=no|maximum-scale=1/i.test(bootInfo.vpContent),
      `[A11y] Semantic picker role="${bootInfo.pickerRole}" + aria-pressed & pinch-zoom viewport verified`,
      `[A11y] Accessibility regression: pickerRole=${bootInfo.pickerRole} cardPressed=${bootInfo.cardPressed} viewport=${bootInfo.vpContent}`
    );

    const curtainShots = [];
    if (outDir) {
      await cdp.evaluate(`async () => {
        document.getElementById("btn-curtain-locate")?.click();
        await new Promise(r => setTimeout(r, 150));
      }`);
      const pDesk = path.join(outDir, "curtain_desktop.png");
      await cdp.screenshot(pDesk);
      curtainShots.push(["Desktop 1366x800 · Plan A Dual-Pane Curtain", pDesk]);
    }

    // Verify Mobile 390x844 Plan A Sticky Bottom Action Dock without any scrolling
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390, height: 844, deviceScaleFactor: 2, mobile: true
    });
    await new Promise((r) => setTimeout(r, 350));
    const mobCurtain = await cdp.evaluate(`async () => {
      const startBtn = document.getElementById("btn-start-audio");
      const rect = startBtn ? startBtn.getBoundingClientRect() : null;
      const cards = document.querySelectorAll("#curtain-chapter-picker .chapter-card").length;
      const overflowX = document.documentElement.scrollWidth > window.innerWidth + 1;
      return {
        ctaInViewport: Boolean(rect && rect.height > 0 && rect.top >= 0 && rect.bottom <= window.innerHeight + 1),
        ctaBottom: rect ? Math.round(rect.bottom) : 0,
        innerHeight: window.innerHeight,
        cards,
        overflowX
      };
    }`);
    check(
      mobCurtain.ctaInViewport && !mobCurtain.overflowX && mobCurtain.cards > 0,
      `[Curtain:PlanA:Mobile] Sticky bottom dock CTA visible inside 390x844 viewport (bottom=${mobCurtain.ctaBottom}/${mobCurtain.innerHeight}px, zero overflow)`,
      `[Curtain:PlanA:Mobile] Mobile sticky dock failed: ${JSON.stringify(mobCurtain)}`
    );
    if (outDir) {
      const pMob = path.join(outDir, "curtain_mobile.png");
      await cdp.screenshot(pMob);
      curtainShots.push(["Mobile 390x844 · Plan A Sticky Bottom Dock", pMob]);
      const curtainSheet = path.join(outDir, "curtain_proof.png");
      stitchUiSheet(curtainShots, "DramaRead Plan A Curtain Proof (Desktop Dual-Pane + Mobile Sticky Dock)", curtainSheet);
      passes.push(`[Curtain:Proof] Exported Plan A curtain proof -> ${curtainSheet}`);
    }

    // Restore Desktop 1366x800 and enter silently once
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1366, height: 800, deviceScaleFactor: 1, mobile: false
    });
    await new Promise((r) => setTimeout(r, 250));

    const targetChapters = all
      ? bootInfo.catalogIds
      : (requestedChapters.length ? requestedChapters : [bootInfo.catalogIds[bootInfo.catalogIds.length - 1]]);

    // Enter silently once
    await cdp.evaluate(`async () => {
      document.getElementById("btn-start-silent")?.click();
      await new Promise(r => setTimeout(r, 650));
      return true;
    }`);

    for (const chId of targetChapters) {
      const shots = [];

      // Switch to chapter on Desktop 1366x800
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: 1366, height: 800, deviceScaleFactor: 1, mobile: false
      });

      const deskState = await cdp.evaluate(`async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        const sel = document.getElementById("hdr-chapter-select");
        if (sel.value !== ${JSON.stringify(chId)}) {
          sel.value = ${JSON.stringify(chId)};
          sel.dispatchEvent(new Event("change"));
          await wait(750);
        }
        // Wait for stage image decode
        const img = document.getElementById("stage-img");
        for (let i = 0; i < 20; i++) {
          if (img && img.complete && img.naturalWidth > 100) break;
          await wait(100);
        }
        // Step up to 4 beats so both spotlight targets AND desktop dialogue backlog populate
        for (let step = 0; step < 4; step++) {
          const hasSpot = document.querySelectorAll("#spotlight-layer .spot-target").length > 0;
          const hasBacklog = document.querySelectorAll("#dialogue-backlog-list .backlog-item").length >= 2;
          if (hasSpot && hasBacklog) break;
          document.getElementById("btn-next")?.click();
          await wait(220);
        }
        const stageRect = document.querySelector(".stage-frame")?.getBoundingClientRect();
        const deckRect = document.querySelector(".dialogue-deck")?.getBoundingClientRect();
        const spotLayer = document.getElementById("spotlight-layer")?.getBoundingClientRect();
        const backlogCount = document.querySelectorAll("#dialogue-backlog-list .backlog-item").length;
        const speedBtn = document.getElementById("btn-speed-cycle");
        const speedBefore = speedBtn?.textContent?.trim() || "";
        speedBtn?.click();
        await wait(80);
        const speedAfter = speedBtn?.textContent?.trim() || "";
        // Cycle back to 1.0x
        speedBtn?.click();
        await wait(60);
        speedBtn?.click();
        await wait(60);
        return {
          naturalW: img?.naturalWidth || 0,
          naturalH: img?.naturalHeight || 0,
          stageH: Math.round(stageRect?.height || 0),
          deckH: Math.round(deckRect?.height || 0),
          stageRight: Math.round(stageRect?.right || 0),
          deckLeft: Math.round(deckRect?.left || 0),
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
          spotlightCount: document.querySelectorAll("#spotlight-layer .spot-target").length,
          spotLayerRatio: spotLayer && spotLayer.height ? Number((spotLayer.width / spotLayer.height).toFixed(3)) : 0,
          backlogCount,
          speedBefore,
          speedAfter
        };
      }`);

      const natRatio = deskState.naturalH ? deskState.naturalW / deskState.naturalH : 0;
      check(
        Math.abs(natRatio - 0.75) < 0.02,
        `[Desktop:${chId}] 3:4 master plate loaded (${deskState.naturalW}x${deskState.naturalH})`,
        `[Desktop:${chId}] Stage aspect ratio mismatch: ${deskState.naturalW}x${deskState.naturalH}`
      );
      check(
        Math.abs(deskState.stageH - deskState.deckH) <= 2 && deskState.stageRight <= deskState.deckLeft + 1 && !deskState.overflowX,
        `[Desktop:${chId}] Folio equal-height (${deskState.stageH}px/${deskState.deckH}px), zero overlap, zero overflow`,
        `[Desktop:${chId}] Layout error: stageH=${deskState.stageH} deckH=${deskState.deckH} stageRight=${deskState.stageRight} deckLeft=${deskState.deckLeft} overflowX=${deskState.overflowX}`
      );
      check(
        deskState.spotlightCount > 0 && Math.abs(deskState.spotLayerRatio - 0.75) < 0.03,
        `[Desktop:${chId}] Spotlight active (${deskState.spotlightCount} target) on 3:4 locked layer (${deskState.spotLayerRatio})`,
        `[Desktop:${chId}] Spotlight check failed: count=${deskState.spotlightCount} layerRatio=${deskState.spotLayerRatio}`
      );
      check(
        deskState.backlogCount >= 2 && deskState.speedBefore === "1.0x" && deskState.speedAfter === "1.25x",
        `[Desktop:${chId}] Fading backlog (${deskState.backlogCount} items) & quick speed cycle (${deskState.speedBefore}->${deskState.speedAfter}) active`,
        `[Desktop:${chId}] Backlog/speed check failed: backlogCount=${deskState.backlogCount} speed=${deskState.speedBefore}->${deskState.speedAfter}`
      );

      if (outDir) {
        const p = path.join(outDir, `desktop_${chId}_stage.png`);
        await cdp.screenshot(p);
        shots.push([`Desktop 1366x800 · ${chId} Stage & Backlog`, p]);
      }

      // Pre-walk Act 1 zero-spoiler search check for ch01 (before ch01 walks past Act 1 to Act 4 DOCUMENT_INSPECT)
      let ch01Act1Shield = null;
      if (chId === targetChapters[0] && chId === "ch01") {
        ch01Act1Shield = await cdp.evaluate(`async () => {
          const wait = (ms) => new Promise(r => setTimeout(r, ms));
          const submitQ = async (q) => {
            const inp = document.getElementById("qa-input");
            const form = document.getElementById("qa-form");
            inp.value = q;
            form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
            await wait(140);
          };
          document.getElementById("btn-open-ask")?.click();
          await wait(180);
          await submitQ("法老号从哪来");
          const pharaonText = [...document.querySelectorAll("#qa-thread .ask-result-card:not(.ask-miss-card)")].map(c => c.textContent).join(" ");
          const pharaonHit = pharaonText.includes("士麦那") && pharaonText.includes("马赛");
          await submitQ("莫雷尔几岁");
          const lockedShield = [...document.querySelectorAll("#qa-thread .ask-miss-card")].some(c => c.textContent.includes("尚未在当前已推进"));
          document.getElementById("drawer-close")?.click();
          await wait(140);
          return { pharaonHit, lockedShield };
        }`);
      }

      // Walk through chapter beats to verify v2.5+v4.0 SUBTEXT, CALLBACK, DOCUMENT_INSPECT, INSPECT, RITUAL, timeCut & DEDUCE (link/contradict)
      const chDefCheck = await cdp.evaluate(`() => {
        const ch = (window.DRAMA_CHAPTERS || []).find(c => c.id === ${JSON.stringify(chId)});
        const sc = ch?.SCRIPT || [];
        const ded = sc.find(n => n.type === "DEDUCE")?.deduce;
        return {
          hasSubtext: sc.some(n => Boolean(n.subtext?.text)),
          hasCallback: sc.some(n => Boolean(n.callback?.title)),
          hasDocInspect: sc.some(n => n.type === "DOCUMENT_INSPECT"),
          hasInspect: sc.some(n => n.type === "INSPECT"),
          hasRitual: sc.some(n => Boolean(n.ritual?.kind)),
          hasTimeCut: sc.some(n => Boolean(n.timeCut?.label)),
          deduceMode: ded?.mode || "choice",
          len: sc.length
        };
      }`);

      let subtextVerified = false;
      let callbackVerified = false;
      let docInspectRes = { found: false, marksTotal: 0, marksClicked: 0, progressText: "" };
      let inspectRes = { found: false, pinCount: 0, allInside: false };
      let ritualRes = { found: false, completed: false };
      let timeCutVerified = false;
      let deduceModeRes = { found: false, solved: false, mode: chDefCheck.deduceMode, count: 0 };
      const needSpecialDeduce = chDefCheck.deduceMode === "link" || chDefCheck.deduceMode === "contradict";

      // Check beat 0 for timeCut if chapter starts with one
      if (chDefCheck.hasTimeCut) {
        const tc0 = await cdp.evaluate(`async () => {
          const wait = (ms) => new Promise(r => setTimeout(r, ms));
          document.querySelector("#act-pips button")?.click();
          await wait(180);
          const el = document.getElementById("timecut-strip");
          return Boolean(el && !el.classList.contains("hidden") && (document.getElementById("timecut-label")?.textContent || "").trim().length > 3);
        }`);
        timeCutVerified = Boolean(tc0);
      }

      const maxWalkSteps = chDefCheck.len + 25;
      for (let step = 0; step < maxWalkSteps; step++) {
        const allDone =
          (!chDefCheck.hasSubtext || subtextVerified) &&
          (!chDefCheck.hasCallback || callbackVerified) &&
          (!chDefCheck.hasDocInspect || docInspectRes.found) &&
          (!chDefCheck.hasInspect || inspectRes.found) &&
          (!chDefCheck.hasRitual || ritualRes.completed) &&
          (!chDefCheck.hasTimeCut || timeCutVerified) &&
          (!needSpecialDeduce || deduceModeRes.solved);
        if (allDone) break;

        const cur = await cdp.evaluate(`async () => {
          const wait = (ms) => new Promise(r => setTimeout(r, ms));
          const isVis = (id) => {
            const el = document.getElementById(id);
            return Boolean(el && !el.classList.contains("hidden") && getComputedStyle(el).display !== "none");
          };
          if (document.getElementById("autoplay-label")?.textContent === "等待交互" &&
              !isVis("interactive-overlay") && !isVis("document-overlay") && !isVis("hotspot-layer") && !isVis("ritual-overlay")) {
            await wait(720);
          }
          return {
            hasSubBtn: isVis("btn-subtext-toggle"),
            hasCbBtn: isVis("btn-callback-open"),
            hasTimeCut: isVis("timecut-strip"),
            hasDocOverlay: isVis("document-overlay"),
            hasRitualOverlay: isVis("ritual-overlay"),
            hasInspectLayer: isVis("hotspot-layer"),
            hasChoiceOverlay: isVis("interactive-overlay"),
            hasCompleteOverlay: isVis("chapter-complete-overlay")
          };
        }`);

        if (cur.hasTimeCut && !timeCutVerified) {
          timeCutVerified = true;
        }

        if (cur.hasSubBtn && !subtextVerified) {
          const subOk = await cdp.evaluate(`async () => {
            const wait = (ms) => new Promise(r => setTimeout(r, ms));
            document.getElementById("btn-subtext-toggle")?.click();
            await wait(160);
            const panel = document.getElementById("subtext-panel");
            const opened = Boolean(panel && !panel.classList.contains("hidden") && panel.textContent.trim().length > 10);
            document.getElementById("btn-subtext-close")?.click();
            await wait(100);
            return opened;
          }`);
          subtextVerified = Boolean(subOk);
        }

        if (cur.hasCbBtn && !callbackVerified) {
          const cbOk = await cdp.evaluate(`async () => {
            const wait = (ms) => new Promise(r => setTimeout(r, ms));
            document.getElementById("btn-callback-open")?.click();
            await wait(160);
            const wrap = document.getElementById("callback-popover-wrap");
            const opened = Boolean(wrap && !wrap.classList.contains("hidden") && document.getElementById("cb-title")?.textContent.trim().length > 2);
            document.getElementById("cb-close")?.click();
            await wait(100);
            return opened;
          }`);
          callbackVerified = Boolean(cbOk);
        }

        if (cur.hasRitualOverlay && !ritualRes.completed) {
          if (outDir) {
            const p = path.join(outDir, `desktop_${chId}_ritual.png`);
            await cdp.screenshot(p);
            shots.push([`Desktop 1366x800 · ${chId} RITUAL Climax`, p]);
          }
          ritualRes = await cdp.evaluate(`async () => {
            const wait = (ms) => new Promise(r => setTimeout(r, ms));
            document.getElementById("ritual-skip")?.click();
            await wait(200);
            const doneVis = !document.getElementById("ritual-done")?.classList.contains("hidden");
            const pillDone = Boolean(document.getElementById("ritual-progress-pill")?.classList.contains("complete"));
            document.getElementById("ritual-done")?.click();
            await wait(220);
            return { found: true, completed: doneVis && pillDone };
          }`);
          continue;
        }

        if (cur.hasDocOverlay && !docInspectRes.found) {
          docInspectRes = await cdp.evaluate(`async () => {
            const wait = (ms) => new Promise(r => setTimeout(r, ms));
            const marks = [...document.querySelectorAll("#document-overlay .doc-mark")];
            for (const m of marks) {
              m.click();
              await wait(100);
            }
            const progressText = document.getElementById("doc-progress")?.textContent || "";
            const bodyLen = document.getElementById("doc-inspect-box")?.textContent?.trim().length || 0;
            return { found: true, marksTotal: marks.length, marksClicked: marks.filter(m => m.classList.contains("inspected")).length, progressText, bodyLen };
          }`);
          if (outDir) {
            const p = path.join(outDir, `desktop_${chId}_document.png`);
            await cdp.screenshot(p);
            shots.push([`Desktop 1366x800 · ${chId} DOCUMENT_INSPECT (${docInspectRes.marksClicked}/${docInspectRes.marksTotal})`, p]);
          }
          await cdp.evaluate(`async () => {
            document.getElementById("doc-continue")?.click();
            await new Promise(r => setTimeout(r, 180));
            return true;
          }`);
          continue;
        }

        if (cur.hasInspectLayer && !inspectRes.found) {
          inspectRes = await cdp.evaluate(`async () => {
            const hl = document.getElementById("hotspot-layer");
            const pins = [...hl.querySelectorAll(".hotspot-pin")].filter(p => p.getBoundingClientRect().width > 0);
            const stageRect = document.querySelector(".stage-frame").getBoundingClientRect();
            const allInside = pins.every(p => {
              const r = p.getBoundingClientRect();
              const cx = (r.left + r.right) / 2;
              const cy = (r.top + r.bottom) / 2;
              return cx >= stageRect.left && cx <= stageRect.right && cy >= stageRect.top && cy <= stageRect.bottom;
            });
            return { found: pins.length > 0, pinCount: pins.length, allInside };
          }`);
          if (outDir && inspectRes.found) {
            const p = path.join(outDir, `desktop_${chId}_inspect.png`);
            await cdp.screenshot(p);
            shots.push([`Desktop 1366x800 · ${chId} INSPECT Hotspots (${inspectRes.pinCount})`, p]);
          }
          const moreToWalk =
            (chDefCheck.hasSubtext && !subtextVerified) ||
            (chDefCheck.hasCallback && !callbackVerified) ||
            (chDefCheck.hasDocInspect && !docInspectRes.found) ||
            (chDefCheck.hasRitual && !ritualRes.completed) ||
            (needSpecialDeduce && !deduceModeRes.solved);
          if (moreToWalk) {
            await cdp.evaluate(`async () => {
              document.getElementById("btn-inspect-done")?.click();
              await new Promise(r => setTimeout(r, 160));
              return true;
            }`);
          }
          continue;
        }

        if (cur.hasChoiceOverlay) {
          const ioKind = await cdp.evaluate(`() => ({
            isLink: Boolean(document.getElementById("deduce-link-canvas")),
            isContradict: Boolean(document.getElementById("deduce-contradict-list"))
          })`);
          if (ioKind.isLink) {
            // Connect first pair so SVG crimson thread renders visibly for proof screenshot, then finish all pairs
            await cdp.evaluate(`async () => {
              const wait = (ms) => new Promise(r => setTimeout(r, ms));
              const firstClue = document.querySelector("#deduce-link-canvas .link-clue-card");
              if (firstClue) {
                const lid = firstClue.dataset.lid;
                firstClue.click();
                await wait(80);
                document.querySelector('#deduce-link-canvas .link-suspect-card[data-sid="' + lid + '"]')?.click();
                await wait(140);
              }
            }`);
            if (outDir) {
              const p = path.join(outDir, `desktop_${chId}_deduce_link.png`);
              await cdp.screenshot(p);
              shots.push([`Desktop 1366x800 · ${chId} DEDUCE_LINK Board`, p]);
            }
            deduceModeRes = await cdp.evaluate(`async () => {
              const wait = (ms) => new Promise(r => setTimeout(r, ms));
              const clues = [...document.querySelectorAll("#deduce-link-canvas .link-clue-card")];
              for (const c of clues) {
                if (c.classList.contains("matched")) continue;
                const lid = c.dataset.lid;
                c.click();
                await wait(70);
                document.querySelector('#deduce-link-canvas .link-suspect-card[data-sid="' + lid + '"]')?.click();
                await wait(90);
              }
              await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
              const paths = document.querySelectorAll("#deduce-link-svg path").length;
              const solved = !document.getElementById("io-footer")?.classList.contains("hidden");
              document.getElementById("interactive-overlay")?.classList.add("hidden");
              return { found: true, solved: solved && paths >= clues.length, mode: "link", count: paths };
            }`);
            continue;
          }
          if (ioKind.isContradict) {
            if (outDir) {
              const p = path.join(outDir, `desktop_${chId}_deduce_contradict.png`);
              await cdp.screenshot(p);
              shots.push([`Desktop 1366x800 · ${chId} DEDUCE_CONTRADICT Audit`, p]);
            }
            deduceModeRes = await cdp.evaluate(`async () => {
              const wait = (ms) => new Promise(r => setTimeout(r, ms));
              const btns = [...document.querySelectorAll("#deduce-contradict-list .contradict-clause-btn")];
              let solved = false;
              for (const b of btns) {
                b.click();
                await wait(90);
                if (!document.getElementById("io-footer")?.classList.contains("hidden")) {
                  solved = true;
                  break;
                }
              }
              document.getElementById("interactive-overlay")?.classList.add("hidden");
              return { found: true, solved, mode: "contradict", count: btns.length };
            }`);
            continue;
          }
          await cdp.evaluate(`async () => {
            document.querySelector("#interactive-overlay .choice-btn")?.click();
            await new Promise(r => setTimeout(r, 180));
            return true;
          }`);
          continue;
        }

        if (cur.hasCompleteOverlay) {
          await cdp.evaluate(`() => {
            document.getElementById("chapter-complete-overlay")?.classList.add("hidden");
          }`);
          break;
        }

        await cdp.evaluate(`async () => {
          document.getElementById("btn-next")?.click();
          await new Promise(r => setTimeout(r, 95));
          return true;
        }`);
      }

      if (chDefCheck.hasSubtext) {
        check(
          subtextVerified,
          `[Desktop:${chId}] SUBTEXT_REVEAL mask toggle opened & closed cleanly`,
          `[Desktop:${chId}] SUBTEXT_REVEAL check failed`
        );
      }
      if (chDefCheck.hasCallback) {
        check(
          callbackVerified,
          `[Desktop:${chId}] CALLBACK_TOAST cross-chapter recall popover verified`,
          `[Desktop:${chId}] CALLBACK_TOAST check failed`
        );
      }
      if (chDefCheck.hasTimeCut) {
        check(
          timeCutVerified,
          `[Desktop:${chId}] TIMECUT simultaneous-timeline pocket-watch strip rendered`,
          `[Desktop:${chId}] TIMECUT strip check failed`
        );
      }
      if (chDefCheck.hasRitual) {
        check(
          ritualRes.found && ritualRes.completed,
          `[Desktop:${chId}] RITUAL tactile climax opened & 1-click accessibility completion passed`,
          `[Desktop:${chId}] RITUAL check failed: ${JSON.stringify(ritualRes)}`
        );
      }
      if (chDefCheck.hasDocInspect) {
        check(
          docInspectRes.found && docInspectRes.marksTotal >= 3 && docInspectRes.marksClicked === docInspectRes.marksTotal,
          `[Desktop:${chId}] DOCUMENT_INSPECT letter verified (${docInspectRes.marksClicked}/${docInspectRes.marksTotal} marks, "${docInspectRes.progressText}")`,
          `[Desktop:${chId}] DOCUMENT_INSPECT check failed: ${JSON.stringify(docInspectRes)}`
        );
      }
      if (chDefCheck.hasInspect) {
        check(
          inspectRes.found && inspectRes.pinCount >= 3 && inspectRes.allInside,
          `[Desktop:${chId}] INSPECT overlay rendered ${inspectRes.pinCount} hotspots inside 3:4 stage`,
          `[Desktop:${chId}] INSPECT hotspot check failed: pinCount=${inspectRes.pinCount} allInside=${inspectRes.allInside}`
        );
      }
      if (needSpecialDeduce) {
        check(
          deduceModeRes.found && deduceModeRes.solved,
          `[Desktop:${chId}] DEDUCE (${deduceModeRes.mode}) verified & solved (${deduceModeRes.count} items)`,
          `[Desktop:${chId}] DEDUCE (${chDefCheck.deduceMode}) check failed: ${JSON.stringify(deduceModeRes)}`
        );
      }

      // Open Dossier -> Relationship Graph SVG + Full-Book Overview Tab
      const graphRes = await cdp.evaluate(`async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        document.getElementById("chapter-complete-overlay")?.classList.add("hidden");
        document.getElementById("interactive-overlay")?.classList.add("hidden");
        document.getElementById("btn-open-dossier")?.click();
        await wait(250);
        const relTab = [...document.querySelectorAll("#drawer-tabs button")].find(b => b.textContent.includes("关系"));
        relTab?.click();
        await wait(220);
        const svg = document.querySelector("#drawer-body svg");
        const graphMetrics = {
          hasSvg: Boolean(svg),
          circles: svg ? svg.querySelectorAll("circle").length : 0,
          lines: svg ? svg.querySelectorAll("line").length : 0
        };
        return graphMetrics;
      }`);

      check(
        graphRes.hasSvg && graphRes.circles >= 4 && graphRes.lines >= 4,
        `[Desktop:${chId}] Data-driven RELATION_GRAPH rendered (${graphRes.circles} nodes, ${graphRes.lines} edges)`,
        `[Desktop:${chId}] RELATION_GRAPH render error: ${JSON.stringify(graphRes)}`
      );

      if (outDir) {
        const p = path.join(outDir, `desktop_${chId}_graph.png`);
        await cdp.screenshot(p);
        shots.push([`Desktop 1366x800 · ${chId} Relationship Graph`, p]);
      }

      // Verify Full-Book Overview (Ex Libris Journal + 20-Relic Cabinet), Mediterranean Atlas & Canvas 900x1600 Share Poster once
      if (chId === targetChapters[0]) {
        const ovRes = await cdp.evaluate(`async () => {
          const wait = (ms) => new Promise(r => setTimeout(r, ms));
          const ovTab = [...document.querySelectorAll("#drawer-tabs button")].find(b => b.textContent.includes("全书总览"));
          ovTab?.click();
          await wait(220);
          const kpiCount = document.querySelectorAll("#drawer-body .book-kpi-card").length;
          const timelineCount = document.querySelectorAll("#drawer-body .book-timeline-item").length;
          const lockedCount = document.querySelectorAll("#drawer-body .book-timeline-item.locked").length;
          const hasJournalRadar = Boolean(document.querySelector("#drawer-body .journal-radar-svg"));
          const relicCount = document.querySelectorAll("#drawer-body .relic-stamp-btn").length;
          return { kpiCount, timelineCount, lockedCount, hasJournalRadar, relicCount };
        }`);
        if (outDir) {
          const pJ = path.join(outDir, "desktop_journal_relics.png");
          await cdp.screenshot(pJ);
          passes.push(`[Journal:${chId}] Exported Ex Libris Journal & Relic Cabinet proof -> ${pJ}`);
        }
        const atlasRes = await cdp.evaluate(`async () => {
          const wait = (ms) => new Promise(r => setTimeout(r, ms));
          const atlasTab = [...document.querySelectorAll("#drawer-tabs button")].find(b => b.textContent.includes("航海图"));
          atlasTab?.click();
          await wait(220);
          const hasAtlasSvg = Boolean(document.querySelector("#drawer-body .atlas-svg"));
          const waypointCount = document.querySelectorAll("#drawer-body .atlas-node").length;
          const hasDetailDock = Boolean(document.querySelector("#drawer-body .atlas-detail-dock"));
          return { hasAtlasSvg, waypointCount, hasDetailDock };
        }`);
        if (outDir) {
          const pA = path.join(outDir, "desktop_atlas.png");
          await cdp.screenshot(pA);
          passes.push(`[Atlas:${chId}] Exported 1815-1829 Mediterranean Atlas proof -> ${pA}`);
        }
        const posterRes = await cdp.evaluate(`async () => {
          const wait = (ms) => new Promise(r => setTimeout(r, ms));
          document.getElementById("drawer-close")?.click();
          await wait(140);
          document.getElementById("end-btn-share")?.click();
          for (let i = 0; i < 20; i++) {
            const img = document.getElementById("share-poster-img");
            if (img && img.src && img.src.startsWith("data:image/png") && img.naturalWidth === 900) break;
            await wait(120);
          }
          const img = document.getElementById("share-poster-img");
          const posterW = img?.naturalWidth || 0;
          const posterH = img?.naturalHeight || 0;
          const posterDataUrl = (posterW === 900 && posterH === 1600) ? img.src : "";
          document.getElementById("share-poster-close")?.click();
          await wait(120);
          return { posterW, posterH, posterDataUrl };
        }`);
        check(
          ovRes.kpiCount === 4 && ovRes.timelineCount === bootInfo.catalogIds.length && ovRes.lockedCount >= 1 && ovRes.hasJournalRadar && ovRes.relicCount === bootInfo.catalogIds.length,
          `[BookOverview:${chId}] Full-book overview live (4 KPIs, Ex Libris radar, ${ovRes.relicCount}-relic cabinet, ${ovRes.timelineCount} chapters, ${ovRes.lockedCount} masked)`,
          `[BookOverview:${chId}] Full-book overview check failed: ${JSON.stringify(ovRes)}`
        );
        check(
          atlasRes.hasAtlasSvg && atlasRes.waypointCount >= 8 && atlasRes.hasDetailDock,
          `[Atlas:${chId}] 1815-1829 Mediterranean Atlas rendered (${atlasRes.waypointCount} waypoints + detail dock)`,
          `[Atlas:${chId}] Mediterranean Atlas check failed: ${JSON.stringify(atlasRes)}`
        );
        check(
          posterRes.posterW === 900 && posterRes.posterH === 1600,
          `[SharePoster:${chId}] Canvas hardcover poster rendered (${posterRes.posterW}x${posterRes.posterH} PNG)`,
          `[SharePoster:${chId}] Share poster render failed: ${posterRes.posterW}x${posterRes.posterH}`
        );
        if (outDir && posterRes.posterDataUrl) {
          const posterOut = path.join(outDir, `poster_${chId}.png`);
          fs.mkdirSync(outDir, { recursive: true });
          fs.writeFileSync(posterOut, Buffer.from(posterRes.posterDataUrl.split(",")[1], "base64"));
          passes.push(`[SharePoster:${chId}] Exported poster proof -> ${posterOut}`);
        }
      }

      // Verify offline neural audio clip decoding (if chapter includes audioAssets) & Voice Studio switcher
      const audioRes = await cdp.evaluate(`async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        const meta = (window.DRAMA_CATALOG || []).find(c => c.id === ${JSON.stringify(chId)});
        const firstAudio = meta?.audioAssets?.[0] || null;
        let duration = 0;
        let decoded = false;
        if (firstAudio) {
          decoded = await new Promise((resolve) => {
            const a = new Audio(firstAudio);
            const timer = setTimeout(() => resolve(false), 5000);
            a.onloadedmetadata = () => { clearTimeout(timer); duration = a.duration || 0; resolve(Number.isFinite(duration) && duration > 0.5); };
            a.onerror = () => { clearTimeout(timer); resolve(false); };
            a.load();
          });
        }
        document.getElementById("drawer-close")?.click();
        await wait(160);
        document.getElementById("btn-open-settings")?.click();
        await wait(200);
        const voiceTab = [...document.querySelectorAll("#drawer-tabs button")].find(b => b.textContent.includes("声优") || b.textContent.includes("配音"));
        voiceTab?.click();
        await wait(180);
        const hasOfflineBtn = Boolean(document.getElementById("btn-voice-src-offline"));
        const hasSystemBtn = Boolean(document.getElementById("btn-voice-src-system"));
        return { firstAudio, decoded, duration: Number(duration.toFixed(2)), hasOfflineBtn, hasSystemBtn };
      }`);

      if (audioRes.firstAudio) {
        check(
          audioRes.decoded && audioRes.hasOfflineBtn && audioRes.hasSystemBtn,
          `[Audio:${chId}] Neural voice clip decoded (${audioRes.duration}s) & Voice Studio toggle live`,
          `[Audio:${chId}] Offline audio verify failed: ${JSON.stringify(audioRes)}`
        );
      }

      // Verify lazy unabridged EN-CN bilingual source drawer (zero French) + 台词回看 tab
      const sourceRes = await cdp.evaluate(`async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        document.getElementById("drawer-close")?.click();
        await wait(160);
        document.getElementById("btn-open-source")?.click();
        for (let i = 0; i < 20; i++) {
          if (document.querySelectorAll("#drawer-body .source-para-pair").length >= 20) break;
          await wait(120);
        }
        const tabLabels = [...document.querySelectorAll("#drawer-tabs button")].map(b => b.textContent.trim());
        const pairCount = document.querySelectorAll("#drawer-body .source-para-pair").length;
        const toggleBtn = document.getElementById("toggle-en-btn");
        const beforeEn = document.querySelectorAll("#drawer-body .source-para-en").length;
        const toggleRect = toggleBtn ? toggleBtn.getBoundingClientRect() : null;
        const drawerRect = document.getElementById("drawer-body")?.getBoundingClientRect();
        const toggleVisible = Boolean(toggleRect && drawerRect && toggleRect.top >= drawerRect.top - 4 && toggleRect.bottom <= drawerRect.bottom + 4);
        let toggledOffEn = -1;
        if (toggleBtn) {
          toggleBtn.click();
          await wait(140);
          toggledOffEn = document.querySelectorAll("#drawer-body .source-para-en").length;
          toggleBtn.click();
          await wait(140);
        }
        const afterEn = document.querySelectorAll("#drawer-body .source-para-en").length;
        const badgeText = document.getElementById("source-edition-badge")?.textContent || "";
        const hasFrenchToggle = Boolean(document.getElementById("toggle-fr-btn"));
        const hasFrenchTab = tabLabels.some(t => t.includes("中法"));
        const backlogTab = [...document.querySelectorAll("#drawer-tabs button")].find(b => b.textContent.includes("台词回看"));
        backlogTab?.click();
        await wait(160);
        const drawerBacklogItems = document.querySelectorAll("#drawer-body .backlog-item").length;
        return { pairCount, beforeEn, toggledOffEn, afterEn, toggleVisible, badgeText, hasFrenchToggle, hasFrenchTab, drawerBacklogItems };
      }`);

      check(
        sourceRes.pairCount >= 25 && sourceRes.beforeEn === sourceRes.pairCount && sourceRes.toggledOffEn === 0 && sourceRes.afterEn === sourceRes.pairCount && sourceRes.toggleVisible && !sourceRes.hasFrenchToggle && !sourceRes.hasFrenchTab && sourceRes.drawerBacklogItems >= 2,
        `[Source:${chId}] Lazy unabridged EN-CN default-on (${sourceRes.beforeEn}/${sourceRes.pairCount} pairs, sticky toggle, zero French) & 台词回看 (${sourceRes.drawerBacklogItems} rows) live`,
        `[Source:${chId}] Unabridged EN-CN / backlog drawer check failed: ${JSON.stringify(sourceRes)}`
      );

      // Verify Local Full-Corpus Zero-Spoiler Search & Curtain Save-Protection once (on first verified chapter)
      if (chId === targetChapters[0]) {
        const askRes = await cdp.evaluate(`async () => {
          const wait = (ms) => new Promise(r => setTimeout(r, ms));
          const ch = ${JSON.stringify(chId)};
          const preShield = ${JSON.stringify(ch01Act1Shield)};
          document.getElementById("drawer-close")?.click();
          await wait(140);
          const submitQ = async (q) => {
            const inp = document.getElementById("qa-input");
            const form = document.getElementById("qa-form");
            inp.value = q;
            form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
            await wait(140);
          };
          document.getElementById("btn-open-ask")?.click();
          await wait(180);
          if (ch === "ch01") {
            // ch01 has walked past Act 2 during beat walk; verify post-unlock hit + offline miss + pre-walk Act 1 shield
            await submitQ("莫雷尔几岁");
            const hitCards = [...document.querySelectorAll("#qa-thread .ask-result-card:not(.ask-miss-card)")];
            const morrelHit = hitCards.map(c => c.textContent).join(" ").includes("48岁");
            const jumpBtns = document.querySelectorAll("#qa-thread .ask-jump-btn").length;
            await submitQ("火星人太空飞船");
            const missCards = [...document.querySelectorAll("#qa-thread .ask-miss-card")];
            const hasOfflineMiss = missCards.some(c => c.textContent.includes("非联网 AI"));
            const pharaonHit = Boolean(preShield?.pharaonHit);
            const lockedShield = Boolean(preShield?.lockedShield);
            return { ok: pharaonHit && lockedShield && morrelHit && jumpBtns >= 1 && hasOfflineMiss, detail: { pharaonHit, lockedShield, morrelHit, jumpBtns, hasOfflineMiss } };
          }
          const queryMap = {
            ch02: ["卡德鲁斯欠了多少钱", "140"],
            ch03: ["梅塞苔丝几岁", "17岁"],
            ch04: ["唐格拉尔几岁", "25"],
            ch05: ["梅塞苔丝几岁", "17岁"],
            ch06: ["维尔福几岁", "27岁"],
            ch07: ["维尔福几岁", "27岁"],
            ch08: ["爱德蒙几岁", "19岁"],
            ch09: ["维尔福几岁", "27岁"],
            ch10: ["维尔福几岁", "27岁"],
            ch11: ["维尔福几岁", "27岁"],
            ch12: ["维尔福几岁", "27岁"],
            ch13: ["维尔福几岁", "27岁"],
            ch14: ["爱德蒙", "伊夫堡"],
            ch15: ["爱德蒙", "伊夫堡"],
            ch16: ["法利亚", "费内斯特雷勒"],
            ch17: ["法利亚", "牢房"],
            ch18: ["法利亚", "宝藏"],
            ch19: ["法利亚", "基督山"],
            ch20: ["爱德蒙", "麻袋"],
            ch21: ["蒂布朗", "普拉尼耶"],
            ch22: ["圣费迪南街", "提香"],
            ch23: ["桃金娘", "圆岩"],
            ch24: ["斜坡", "火药角"],
            ch25: ["热那亚", "快艇"],
            ch26: ["博凯尔", "运河"],
            ch27: ["节食", "微笑"],
            ch28: ["马赛市长", "诺艾耶街"],
            ch29: ["博凯尔", "首饰"],
            ch30: ["唐格拉尔", "百万"],
            ch31: ["佛罗伦萨", "金路易"],
            ch32: ["石楠", "北非斗篷"]
          };
          const [q, exp] = queryMap[ch] || ["梅塞苔丝几岁", "17岁"];
          await submitQ(q);
          const hitCards = [...document.querySelectorAll("#qa-thread .ask-result-card:not(.ask-miss-card)")];
          const primaryHit = hitCards.map(c => c.textContent).join(" ").includes(exp);
          const jumpBtns = document.querySelectorAll("#qa-thread .ask-jump-btn").length;
          await submitQ("火星人太空飞船");
          const hasOfflineMiss = [...document.querySelectorAll("#qa-thread .ask-miss-card")].some(c => c.textContent.includes("非联网 AI"));
          return { ok: primaryHit && jumpBtns >= 1 && hasOfflineMiss, detail: { q, exp, primaryHit, jumpBtns, hasOfflineMiss } };
        }`);
        check(
          askRes.ok,
          `[Search:${chId}] Zero-spoiler local search verified (${JSON.stringify(askRes.detail)})`,
          `[Search:${chId}] Offline search check failed: ${JSON.stringify(askRes.detail)}`
        );

        const curtainProt = await cdp.evaluate(`async () => {
          const wait = (ms) => new Promise(r => setTimeout(r, ms));
          document.getElementById("drawer-close")?.click();
          await wait(160);
          document.getElementById("btn-brand-home")?.click();
          await wait(240);
          const resumeVis = !document.getElementById("btn-resume-saved")?.classList.contains("hidden");
          const resumeSilentVis = !document.getElementById("btn-resume-silent")?.classList.contains("hidden");
          const restartVis = !document.getElementById("btn-restart-chapter")?.classList.contains("hidden");
          const freshAudioHidden = document.getElementById("btn-start-audio")?.classList.contains("hidden");
          const freshSilentHidden = document.getElementById("btn-start-silent")?.classList.contains("hidden");
          // First click on restart arms two-step confirm without wiping progress
          document.getElementById("btn-restart-chapter")?.click();
          await wait(100);
          const armed = document.getElementById("btn-restart-chapter")?.dataset?.armed === "1";
          const savedStillIntact = Boolean(localStorage.getItem("dramaread_progress_v2_" + ${JSON.stringify(chId)}));
          // Resume silently back into theater so mobile test continues cleanly
          document.getElementById("btn-resume-silent")?.click();
          await wait(600);
          return { resumeVis, resumeSilentVis, restartVis, freshAudioHidden, freshSilentHidden, armed, savedStillIntact };
        }`);
        check(
          curtainProt.resumeVis && curtainProt.resumeSilentVis && curtainProt.restartVis &&
            curtainProt.freshAudioHidden && curtainProt.freshSilentHidden && curtainProt.armed && curtainProt.savedStillIntact,
          `[Curtain:${chId}] Save-protection active (fresh-start hidden, resume primary, 2-step restart armed)`,
          `[Curtain:${chId}] Save-protection failed: ${JSON.stringify(curtainProt)}`
        );
      }

      // Close drawer & switch to Mobile Portrait 390x844
      await cdp.evaluate(`async () => {
        document.getElementById("drawer-close")?.click();
        const act1 = document.querySelector("#act-pips button");
        act1?.click();
        await new Promise(r => setTimeout(r, 250));
        return true;
      }`);

      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: 390, height: 844, deviceScaleFactor: 2, mobile: true
      });
      await new Promise((r) => setTimeout(r, 350));

      const mobState = await cdp.evaluate(`async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        window.dispatchEvent(new Event("resize"));
        await wait(250);
        // Step 1 beat forward if beat 2 has a subtext/callback pill so mobile screenshot shows it too
        const ch = (window.DRAMA_CHAPTERS || []).find(c => c.id === ${JSON.stringify(chId)});
        if (ch?.SCRIPT?.[1]?.subtext?.text) {
          document.getElementById("btn-next")?.click();
          await wait(260);
        }
        const stageRect = document.querySelector(".stage-frame")?.getBoundingClientRect();
        const deckRect = document.querySelector(".dialogue-deck")?.getBoundingClientRect();
        const spotLayer = document.getElementById("spotlight-layer")?.getBoundingClientRect();
        const replayRect = document.getElementById("btn-replay-beat")?.getBoundingClientRect();
        const speedRect = document.getElementById("btn-speed-cycle")?.getBoundingClientRect();
        const nextRect = document.getElementById("btn-next")?.getBoundingClientRect();
        const sameRow = Boolean(replayRect && speedRect && nextRect) &&
          replayRect.width >= 30 && speedRect.width >= 40 &&
          Math.abs(replayRect.top - nextRect.top) <= 4 &&
          Math.abs(speedRect.top - nextRect.top) <= 4;
        return {
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
          stageW: Math.round(stageRect?.width || 0),
          stageH: Math.round(stageRect?.height || 0),
          stageBottom: Math.round(stageRect?.bottom || 0),
          deckTop: Math.round(deckRect?.top || 0),
          deckH: Math.round(deckRect?.height || 0),
          spotLayerRatio: spotLayer && spotLayer.height ? Number((spotLayer.width / spotLayer.height).toFixed(3)) : 0,
          sameRow
        };
      }`);

      check(
        !mobState.overflowX && mobState.stageW >= 360 && mobState.stageH >= 400 && mobState.deckTop >= mobState.stageBottom - 4 && mobState.sameRow,
        `[Mobile:${chId}] Portrait 390x844 clean (${mobState.stageW}x${mobState.stageH} stage, 1-row quick replay/speed controls, zero overflow)`,
        `[Mobile:${chId}] Portrait layout error: ${JSON.stringify(mobState)}`
      );

      if (outDir) {
        const p = path.join(outDir, `mobile_${chId}_stage.png`);
        await cdp.screenshot(p);
        shots.push([`Mobile 390x844 · ${chId} Uncropped Stage`, p]);

        const sheetPath = path.join(outDir, `ui_regression_${chId}.png`);
        stitchUiSheet(shots, `DramaRead Dual-Viewport Regression Proof · ${chId}`, sheetPath);
        passes.push(`[Screenshots:${chId}] Saved regression sheet -> ${sheetPath}`);
      }
    }

    check(
      consoleErrors.length === 0,
      "[Console] Zero browser console errors/warnings",
      `[Console] Found ${consoleErrors.length} console message(s): ${consoleErrors.join(" | ")}`
    );
    check(
      pageExceptions.length === 0,
      "[Runtime] Zero uncaught page exceptions",
      `[Runtime] Uncaught exception(s): ${pageExceptions.join(" | ")}`
    );
    check(
      badResponses.length === 0,
      "[Network] Zero HTTP >= 400 local responses",
      `[Network] Failed request(s): ${badResponses.join(" | ")}`
    );
  } finally {
    cdp.close();
    chrome.cleanup();
    server.close();
  }

  console.log("=== DramaRead Dual-Viewport UI Regression Report ===");
  for (const p of passes) console.log(`  PASS  ${p}`);
  if (failures.length) {
    console.error("");
    for (const f of failures) console.error(`  FAIL  ${f}`);
    console.error(`\n[FAIL] ${failures.length} UI regression assertion(s) failed.`);
    process.exit(1);
  }
  console.log(`\n[PASS] All ${passes.length} dual-viewport UI regression checks passed.`);
}

main().catch((err) => {
  console.error("[FATAL]", err);
  process.exit(1);
});
