/* ==========================================================================
   剧读 DramaRead — Multi-Chapter Interactive Theater Engine & Desktop PWA
   ========================================================================== */

(() => {
  const CATALOG = (window.DRAMA_CATALOG || []).slice().sort((a, b) => a.number - b.number);
  const CATALOG_MAP = Object.fromEntries(CATALOG.map(c => [c.id, c]));
  const CHAPTER_MAP = {};
  (window.DRAMA_CHAPTERS || []).forEach(c => { if (c && c.id) CHAPTER_MAP[c.id] = c; });

  const SAVE_PREFIX = "dramaread_progress_v2_";
  const LAST_CHAPTER_KEY = "dramaread_last_chapter_v1";
  const SHELL_CACHE_PREFIX = "dramaread-shell-";
  const SHARED_CACHE_NAME = "dramaread-shared-v1";
  const CHAPTER_CACHE_PREFIX = "dramaread-ch-";
  const $ = (id) => document.getElementById(id);

  // Unified 1.45px Bespoke Archival SVG Icons (Zero System Emojis in UI Chrome)
  const UI_ICONS = {
    play: `<svg class="ui-ic ui-ic-sm ui-ic-fill" viewBox="0 0 24 24" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>`,
    playTiny: `<svg class="ui-ic ui-ic-fill" style="width:10px;height:10px;" viewBox="0 0 24 24" aria-hidden="true"><polygon points="7,4 20,12 7,20"/></svg>`,
    pause: `<svg class="ui-ic ui-ic-sm ui-ic-fill" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`,
    replay: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>`,
    soundOn: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>`,
    soundOff: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`,
    dossier: `<svg class="ui-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    settings: `<svg class="ui-ic" viewBox="0 0 24 24" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><circle cx="9" cy="7" r="2" fill="currentColor"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="15" cy="17" r="2" fill="currentColor"/></svg>`,
    voice: `<svg class="ui-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="22"/></svg>`,
    source: `<svg class="ui-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5a2 2 0 0 1 2-2h6a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4a2 2 0 0 1-2-2V5z"/><path d="M22 5a2 2 0 0 0-2-2h-6a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h7a2 2 0 0 0 2-2V5z"/></svg>`,
    search: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>`,
    download: `<svg class="ui-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
    eye: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>`,
    star: `<svg class="ui-ic ui-ic-fill" style="width:9px;height:9px;" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0l2.1 5.9L16 8l-5.9 2.1L8 16l-2.1-5.9L0 8l5.9-2.1z"/></svg>`,
    diamond: `<svg class="ui-ic ui-ic-fill" style="width:8px;height:8px;" viewBox="0 0 16 16" aria-hidden="true"><polygon points="8,1 15,8 8,15 1,8"/></svg>`,
    check: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
    pin: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/></svg>`,
    clock: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>`,
    alert: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    flame: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c2.8 4 6 6.8 6 11.2a6 6 0 1 1-12 0C6 9.4 9.2 6 12 2z"/><path d="M12 12c1.2 1.8 2.4 3 2.4 4.8a2.4 2.4 0 1 1-4.8 0c0-1.8 1.2-3 2.4-4.8z"/></svg>`,
    compass: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6"/></svg>`,
    link: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11.2 4.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-2.8 2.8a5 5 0 0 0 7.1 7.1l1.6-1.6"/></svg>`,
    relic: `<svg class="ui-ic ui-ic-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12l2 4v14H4V7l2-4z"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="13" y2="15"/></svg>`
  };

  function toRoman(num) {
    const map = [[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
    let n = Math.max(1, Math.floor(Number(num) || 1));
    let out = "";
    for (const [v, s] of map) { while (n >= v) { out += s; n -= v; } }
    return out;
  }

  // Active chapter reference (loaded lazily on demand)
  let CH = CHAPTER_MAP[CATALOG[0]?.id] || null;
  let selectedCurtainId = CATALOG[0]?.id || "ch01";
  let selectedCurtainArc = null;
  let activeChapterLoadToken = 0;
  let stageSwapToken = 0;
  let lastRenderedChapterId = null;

  const chapterLoadPromises = new Map();
  const sourceDataCache = new Map();
  const sourceLoadPromises = new Map();
  const imageDecodeCache = new Map();
  const prefetchedNextChapters = new Set();
  const activeCacheRequests = new Set();
  let swCacheStatusRefreshHook = null;

  function getChapterSharedUrls(meta) {
    const sharedLib = window.DRAMA_SHARED_ASSETS || {};
    const out = [];
    (meta?.sharedGroups || []).forEach(group => {
      (sharedLib[group] || []).forEach(u => out.push(u));
    });
    return [...new Set(out)];
  }

  function getChapterOwnUrls(meta) {
    if (!meta) return [];
    return [...new Set([meta.scriptUrl, meta.sourceUrl, ...(meta.chapterAssets || []), ...(meta.audioAssets || [])].filter(Boolean))];
  }

  async function ensureChapterSource(chapterId) {
    if (sourceDataCache.has(chapterId)) return sourceDataCache.get(chapterId);
    const meta = CATALOG_MAP[chapterId];
    if (!meta || !meta.sourceUrl) return null;
    if (sourceLoadPromises.has(chapterId)) return sourceLoadPromises.get(chapterId);
    const p = fetch(meta.sourceUrl)
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (data && Array.isArray(data.sections)) {
          sourceDataCache.set(chapterId, data);
          return data;
        }
        return null;
      })
      .catch(() => null)
      .finally(() => { sourceLoadPromises.delete(chapterId); });
    sourceLoadPromises.set(chapterId, p);
    return p;
  }

  function getChapterBucketName(meta) {
    return `${CHAPTER_CACHE_PREFIX}${meta.id}-v${meta.rev || 1}`;
  }

  function scheduleIdle(fn, timeout = 1500) {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(() => fn(), { timeout });
    } else {
      setTimeout(fn, Math.min(timeout, 650));
    }
  }

  function canBackgroundPrefetch() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return true;
    if (conn.saveData) return false;
    if (conn.effectiveType === "slow-2g" || conn.effectiveType === "2g") return false;
    return true;
  }

  async function postSWMessage(msg) {
    if (!("serviceWorker" in navigator)) return false;
    try {
      const reg = await navigator.serviceWorker.ready;
      const target = navigator.serviceWorker.controller || reg.active || reg.waiting;
      if (target) {
        target.postMessage(msg);
        return true;
      }
    } catch (e) {}
    return false;
  }

  function syncChapterRevsWithSW() {
    const revs = {};
    CATALOG.forEach(c => { revs[c.id] = c.rev || 1; });
    const sharedUrls = [...new Set(Object.values(window.DRAMA_SHARED_ASSETS || {}).flat())];
    postSWMessage({ type: "SYNC_REVS", revs, sharedUrls });
  }

  async function requestChapterCache(chapterId, priority = "active", force = false) {
    const meta = CATALOG_MAP[chapterId];
    if (!meta) return false;
    if (!force && activeCacheRequests.has(`${chapterId}:${priority}`)) return true;
    activeCacheRequests.add(`${chapterId}:${priority}`);
    return postSWMessage({
      type: "CACHE_CHAPTER",
      chapterId: meta.id,
      rev: meta.rev || 1,
      chapterUrls: getChapterOwnUrls(meta),
      sharedUrls: getChapterSharedUrls(meta),
      priority
    });
  }

  async function deleteChapterCache(chapterId) {
    const meta = CATALOG_MAP[chapterId];
    if (!meta) return;
    activeCacheRequests.delete(`${chapterId}:active`);
    activeCacheRequests.delete(`${chapterId}:prefetch`);
    prefetchedNextChapters.delete(chapterId);
    await postSWMessage({ type: "DELETE_CHAPTER_CACHE", chapterId: meta.id });
    if ("caches" in window) {
      const prefix = `${CHAPTER_CACHE_PREFIX}${meta.id}-v`;
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k.startsWith(prefix)).map(k => caches.delete(k)));
    }
  }

  function preloadImage(url, priority = "auto") {
    if (!url) return Promise.resolve();
    if (imageDecodeCache.has(url)) return imageDecodeCache.get(url);

    const p = new Promise((resolve) => {
      let settled = false;
      const done = (evict = false) => {
        if (settled) return;
        settled = true;
        clearTimeout(guardTimer);
        if (evict) imageDecodeCache.delete(url);
        resolve();
      };
      const guardTimer = setTimeout(() => done(true), 4000);
      const img = new Image();
      img.decoding = "async";
      if ("fetchPriority" in img && priority !== "auto") {
        try { img.fetchPriority = priority; } catch (e) {}
      }
      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(() => done(false), () => done(false));
        } else {
          done(false);
        }
      };
      img.onerror = () => done(true);
      img.src = url;
    });

    imageDecodeCache.set(url, p);
    return p;
  }

  function preloadUpcomingBeats(chapter, startIdx, lookahead = 5) {
    if (!chapter || !Array.isArray(chapter.SCRIPT)) return;
    const end = Math.min(chapter.SCRIPT.length, Math.max(0, startIdx) + lookahead);
    for (let i = Math.max(0, startIdx); i < end; i++) {
      const n = chapter.SCRIPT[i];
      if (!n) continue;
      const prio = i === startIdx ? "high" : "low";
      if (n.stage && chapter.ASSETS[n.stage]) {
        preloadImage(chapter.ASSETS[n.stage], prio);
      }
      if (n.speaker && n.speaker !== "narrator") {
        const key = `${n.speaker}_${n.emotion || "neutral"}`;
        if (chapter.ASSETS[key]) preloadImage(chapter.ASSETS[key], prio);
      }
      if (n.type === "ECHO_CHOICE" && Array.isArray(n.options)) {
        n.options.forEach(opt => {
          (opt.echoBeats || []).forEach(eb => {
            if (eb.speaker && eb.speaker !== "narrator") {
              const ek = `${eb.speaker}_${eb.emotion || "neutral"}`;
              if (chapter.ASSETS[ek]) preloadImage(chapter.ASSETS[ek], "low");
            }
          });
        });
      }
    }
  }

  function maybePrefetchNextChapter(chapter, index) {
    if (!chapter || !chapter.nextChapterId) return;
    const nextId = chapter.nextChapterId;
    if (!CATALOG_MAP[nextId] || prefetchedNextChapters.has(nextId)) return;
    if (!canBackgroundPrefetch()) return;

    const total = chapter.SCRIPT.length || 1;
    const progressRatio = (index + 1) / total;
    const curAct = chapter.SCRIPT[index]?.act || 1;
    const nearEndAct = chapter.ACTS.length >= 2 && curAct >= chapter.ACTS[chapter.ACTS.length - 2].id;

    if (progressRatio >= 0.6 || nearEndAct) {
      prefetchedNextChapters.add(nextId);
      scheduleIdle(() => {
        requestChapterCache(nextId, "prefetch");
      }, 2200);
    }
  }

  function ensureChapterData(chapterId) {
    if (CHAPTER_MAP[chapterId]) return Promise.resolve(CHAPTER_MAP[chapterId]);

    const existing = (window.DRAMA_CHAPTERS || []).find(c => c && c.id === chapterId);
    if (existing) {
      CHAPTER_MAP[chapterId] = existing;
      return Promise.resolve(existing);
    }

    if (chapterLoadPromises.has(chapterId)) {
      return chapterLoadPromises.get(chapterId);
    }

    const meta = CATALOG_MAP[chapterId];
    if (!meta || !meta.scriptUrl) {
      return Promise.reject(new Error(`Unknown chapter: ${chapterId}`));
    }

    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = meta.scriptUrl;
      script.async = true;
      script.dataset.chapterId = chapterId;
      script.onload = () => {
        const loaded = (window.DRAMA_CHAPTERS || []).find(c => c && c.id === chapterId);
        if (loaded) {
          CHAPTER_MAP[chapterId] = loaded;
          SoundEngine.ensureCastForAllChapters();
          resolve(loaded);
        } else {
          script.remove();
          chapterLoadPromises.delete(chapterId);
          reject(new Error(`Chapter payload missing after script load: ${chapterId}`));
        }
      };
      script.onerror = () => {
        script.remove();
        chapterLoadPromises.delete(chapterId);
        reject(new Error(`Failed to fetch chapter script: ${meta.scriptUrl}`));
      };
      document.body.appendChild(script);
    });

    chapterLoadPromises.set(chapterId, promise);
    return promise;
  }

  function saveLastChapterId(chapterId) {
    if (!chapterId || !CATALOG_MAP[chapterId]) return;
    try { localStorage.setItem(LAST_CHAPTER_KEY, chapterId); } catch (e) {}
  }

  function resolveInitialChapterId() {
    const urlCh = new URLSearchParams(window.location.search).get("chapter");
    if (urlCh && CATALOG_MAP[urlCh]) return urlCh;

    try {
      const last = localStorage.getItem(LAST_CHAPTER_KEY);
      if (last && CATALOG_MAP[last]) return last;
    } catch (e) {}

    // Fallback for returning readers with existing per-chapter saves
    let bestId = null;
    let bestScore = -1;
    CATALOG.forEach(c => {
      const saved = loadProgress(c.id);
      if (!saved) return;
      const hasActivity = (saved.idx || 0) > 0 || (saved.coveredFacts || []).length > 0;
      if (!hasActivity) return;
      const score = typeof saved.updatedAt === "number" ? saved.updatedAt : c.number;
      if (score > bestScore) {
        bestScore = score;
        bestId = c.id;
      }
    });

    return bestId || CATALOG[0]?.id || "ch01";
  }

  // Dynamic inline Entity Linker (rebuilt per chapter)
  let entityRegex = null;
  let aliasLookup = {};

  function rebuildEntityLinker() {
    if (!CH) return;
    const arr = [];
    Object.entries(CH.ENTITIES).forEach(([id, ent]) => {
      ent.aliases.forEach(alias => arr.push({ alias, id, kind: ent.kind }));
    });
    arr.sort((a, b) => b.alias.length - a.alias.length);
    aliasLookup = Object.fromEntries(arr.map(a => [a.alias, a]));
    entityRegex = arr.length
      ? new RegExp("(" + arr.map(a => a.alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "g")
      : null;
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderLinkedSubtitle(text) {
    if (!entityRegex) return escapeHtml(text);
    return text.split(entityRegex).map(part => {
      const hit = aliasLookup[part];
      if (!hit) return escapeHtml(part);
      const nowrap = hit.kind === "char" && part.length <= 5 ? " entity-nowrap" : "";
      const cls = hit.kind === "char" ? `entity-link entity-char${nowrap}` : "entity-link entity-lore";
      return `<span class="${cls}" data-entity-id="${hit.id}" title="点击暂停并查看「${CH.ENTITIES[hit.id].name}」简介">${escapeHtml(part)}</span>`;
    }).join("");
  }

  const PREFS_KEY = "dramaread_prefs_v1";

  /* ---------- PWA Registration & Desktop Install Controller ---------- */
  let deferredInstallPrompt = null;

  function initPWA() {
    if ("serviceWorker" in navigator) {
      const registerSW = () => {
        navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((reg) => {
          reg.update().catch(() => {});
          syncChapterRevsWithSW();
          if (CH) {
            scheduleIdle(() => requestChapterCache(CH.id, "active"), 900);
          }
        }).catch(() => {});
      };
      if (document.readyState === "complete") {
        registerSW();
      } else {
        window.addEventListener("load", registerSW);
      }

      navigator.serviceWorker.addEventListener("controllerchange", () => {
        activeCacheRequests.clear();
        syncChapterRevsWithSW();
        if (CH) {
          scheduleIdle(() => requestChapterCache(CH.id, "active", true), 500);
        }
      });

      navigator.serviceWorker.addEventListener("message", (event) => {
        const msg = event.data;
        if (!msg || typeof msg !== "object") return;
        if (msg.type === "CHAPTER_CACHE_PROGRESS" || msg.type === "CHAPTER_CACHE_DELETED") {
          if (typeof swCacheStatusRefreshHook === "function") {
            swCacheStatusRefreshHook(msg);
          }
        }
      });
    }

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    if (isStandalone) {
      if ($("btn-curtain-install")) $("btn-curtain-install").classList.add("hidden");
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if ($("btn-curtain-install")) $("btn-curtain-install").classList.remove("hidden");
      if (State.activeDrawer === "settings" && State.drawerSubTab === "prefs") renderDrawer();
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      if ($("btn-curtain-install")) $("btn-curtain-install").classList.add("hidden");
      showFactToast("桌面应用已安装", "剧读 DramaRead 已加入桌面，支持离线随时续读！");
      if (State.activeDrawer === "settings" && State.drawerSubTab === "prefs") renderDrawer();
    });
  }

  async function triggerPWAInstall() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try { await deferredInstallPrompt.userChoice; } catch (e) {}
      deferredInstallPrompt = null;
      return;
    }
    openDrawer("settings", "prefs");
  }

  /* ---------- Voice Casting & 8-Scene Procedural Cinematic Soundscape Engine ---------- */
  const AMBIENT_SCENE_MAP = {
    bg_harbor: "harbor",
    bg_deck: "harbor",
    cg_elba: "harbor",
    bg_quay: "harbor",
    bg_meilhan_room: "attic",
    cg_coins_table: "attic",
    bg_reserve_tavern: "tavern",
    bg_arbor_conspiracy: "tavern",
    bg_catalan_cottage: "catalan",
    cg_sunlit_reunion: "catalan",
    bg_arbor_plot: "tavern",
    cg_denunciation_letter: "tavern",
    bg_marseille_dusk_post: "catalan",
    bg_feast_hall: "tavern",
    cg_feast_arrest: "tavern",
    bg_balcony_grief: "catalan",
    bg_port_bargain: "harbor",
    bg_puget_banquet: "tavern",
    bg_salon_politics: "palace_hearth",
    cg_villefort_letter: "palace_hearth",
    bg_street_morrel_plea: "harbor",
    bg_villefort_study: "study_quill",
    cg_noirtier_letter_fire: "study_quill",
    bg_night_boat_dif: "storm_cliff",
    cg_boat_carbine: "storm_cliff",
    bg_dif_cell_dungeon: "dungeon_drip",
    bg_saint_meran_library: "palace_hearth",
    cg_mercedes_doorway: "harbor",
    bg_catalans_dawn_vigil: "catalan",
    bg_tuileries_closet: "palace_hearth",
    bg_royal_audience: "palace_hearth",
    cg_dandre_collapse: "palace_hearth",
    bg_tuileries_crisis: "palace_hearth",
    cg_legion_cross: "palace_hearth",
    bg_hotel_madrid_door: "study_quill",
    bg_madrid_confrontation: "study_quill",
    cg_noirtier_disguise: "study_quill",
    bg_rue_tournon_escape: "study_quill",
    bg_villefort_petition: "study_quill",
    bg_cape_pharo_farewell: "catalan",
    cg_old_dantes_passing: "attic",
    bg_dungeon_inspection: "dungeon_drip",
    bg_faria_cell_geometry: "dungeon_drip",
    cg_register_nothing_done: "dungeon_drip",
    bg_starvation_cell: "dungeon_drip",
    bg_tunnel_digging: "dungeon_drip",
    cg_faria_breakthrough: "dungeon_drip",
    bg_cell_window_scout: "dungeon_drip",
    bg_cross_tunnel_debate: "dungeon_drip",
    cg_scholar_revelation: "dungeon_drip",
    bg_faria_chamber_wonders: "dungeon_drip",
    bg_conspiracy_deduction: "dungeon_drip",
    cg_catalepsy_vigil: "dungeon_drip",
    bg_burnt_parchment_morning: "dungeon_drip",
    bg_borgia_vineyard_feast: "tavern",
    cg_spada_will_reunited: "dungeon_drip",
    bg_monte_cristo_map: "dungeon_drip",
    cg_faria_last_blessing: "dungeon_drip",
    bg_hot_iron_inspection: "dungeon_drip",
    bg_shroud_resolve: "dungeon_drip",
    bg_midnight_bier_cannonball: "storm_cliff",
    cg_sea_cemetery_plunge: "storm_cliff",
    bg_tiboulen_swim: "storm_cliff",
    bg_tiboulen_dawn: "storm_cliff",
    bg_tartan_deck: "harbor",
    cg_alarm_cannon_1829: "harbor",
    bg_leghorn_barber: "harbor",
    bg_monte_cristo_horizon: "harbor",
    cg_via_dell_oglio_tavern: "tavern",
    bg_mc_moonlight_shore: "storm_cliff",
    bg_mc_myrtle_marks: "catalan",
    bg_mc_feigned_fall: "harbor",
    cg_mc_open_sesame: "catalan",
    bg_spada_mine_blast: "catalan",
    bg_first_grotto_stucco: "dungeon_drip",
    bg_second_grotto_coffer: "dungeon_drip",
    cg_spada_treasure_open: "dungeon_drip",
    bg_genoa_yacht: "harbor",
    bg_canebiere_sailor: "harbor",
    bg_meilhan_fifth_floor: "attic",
    cg_porte_daix_departure: "catalan",
    bg_pont_du_gard_exterior: "catalan",
    bg_inn_parlor_wine: "tavern",
    bg_stairs_carconte_diamond: "tavern",
    cg_shadow_confessional_door: "tavern",
    bg_inn_confession_shadow: "tavern",
    bg_paris_fortunes_echo: "palace_hearth",
    cg_diamond_red_purse_exchange: "tavern",
    cg_carconte_false_diamond: "catalan",
    bg_mayor_office_marseille: "harbor",
    bg_boville_parlor_notes: "study_quill",
    bg_boville_study_register: "study_quill",
    cg_handwriting_match_theft: "study_quill",
    bg_morrel_deserted_office: "study_quill",
    bg_morrel_study_ledger: "study_quill",
    bg_pharaon_crew_tidings: "harbor",
    cg_staircase_sinbad_oath: "harbor",
    bg_morrel_pistols_farewell: "study_quill",
    bg_meilhan_red_purse_note: "attic",
    cg_eleven_oclock_pistol_saved: "study_quill",
    cg_new_pharaon_harbor_farewell: "harbor",
    bg_mc_night_campfire_boat: "storm_cliff",
    bg_sinbad_crimson_salon: "palace_hearth",
    bg_marble_feast_ali: "palace_hearth",
    cg_hashish_divan_dream: "palace_hearth",
    bg_heather_grotto_morning: "catalan",
    bg_torch_granite_search: "dungeon_drip",
    bg_rome_hotel_londres: "tavern"
  };

  const AMBIENT_PRESETS = {
    harbor:        { label: "马赛旧港", freq: 320, q: 0.72, lfoRate: 0.13, lfoDepth: 0.020, gain: 0.046, detail: null },
    attic:         { label: "梅扬旧居", freq: 175, q: 0.50, lfoRate: 0.06, lfoDepth: 0.006, gain: 0.018, detail: "clock" },
    tavern:        { label: "酒馆喧嚣", freq: 470, q: 1.05, lfoRate: 0.24, lfoDepth: 0.015, gain: 0.036, detail: null },
    catalan:       { label: "山坡海风", freq: 410, q: 1.30, lfoRate: 0.18, lfoDepth: 0.022, gain: 0.038, detail: null },
    dungeon_drip:  { label: "伊夫堡地牢", freq: 145, q: 1.45, lfoRate: 0.07, lfoDepth: 0.012, gain: 0.034, detail: "drip" },
    palace_hearth: { label: "王宫壁炉", freq: 245, q: 0.80, lfoRate: 0.10, lfoDepth: 0.011, gain: 0.026, detail: "hearth" },
    study_quill:   { label: "雨夜书房", freq: 365, q: 0.65, lfoRate: 0.15, lfoDepth: 0.014, gain: 0.030, detail: "rain" },
    storm_cliff:   { label: "悬崖狂涛", freq: 580, q: 1.55, lfoRate: 0.28, lfoDepth: 0.032, gain: 0.052, detail: null }
  };

  const SoundEngine = {
    ctx: null,
    ambientNode: null,
    ambientFilter: null,
    ambientLfo: null,
    ambientLfoGain: null,
    ambientGain: null,
    ambientTickTimer: null,
    currentAmbientScene: "harbor",
    activeAudioEl: null,
    enabled: false,
    zhVoices: [],
    casting: {},
    userOverrides: {},
    audioPreloadCache: new Map(),
    useOfflineAudio: (() => {
      try { return localStorage.getItem("dramaread_voice_source_v1") !== "system"; } catch (e) { return true; }
    })(),

    getAmbientLabel() {
      return (AMBIENT_PRESETS[this.currentAmbientScene] || AMBIENT_PRESETS.harbor).label;
    },

    setUseOfflineAudio(flag) {
      this.useOfflineAudio = Boolean(flag);
      try { localStorage.setItem("dramaread_voice_source_v1", this.useOfflineAudio ? "offline" : "system"); } catch (e) {}
    },

    canPlayClip(url) {
      if (!url || typeof Audio === "undefined") return false;
      try {
        const probe = document.createElement("audio");
        if (/\.m4a(?:\?|$)/i.test(url)) return Boolean(probe.canPlayType('audio/mp4; codecs="mp4a.40.2"') || probe.canPlayType("audio/mp4"));
        if (/\.opus(?:\?|$)|\.ogg(?:\?|$)/i.test(url)) return Boolean(probe.canPlayType('audio/ogg; codecs="opus"'));
        return true;
      } catch (e) {
        return true;
      }
    },

    preloadClip(url) {
      if (!this.useOfflineAudio || !url || !this.canPlayClip(url)) return;
      if (this.audioPreloadCache.has(url)) return;
      try {
        const el = new Audio();
        el.preload = "auto";
        el.src = url;
        if (this.audioPreloadCache.size > 8) {
          const oldest = this.audioPreloadCache.keys().next().value;
          this.audioPreloadCache.delete(oldest);
        }
        this.audioPreloadCache.set(url, el);
      } catch (e) {}
    },

    isGoogleMandarin(v) {
      if (!v) return false;
      const name = v.name || "";
      const lang = v.lang || "";
      const isGoogle = /google/i.test(name);
      const isCantoneseOrTw = /(粤语|粵語|cantonese|國語|国语|台灣|台湾|zh[-_]?HK|zh[-_]?TW)/i.test(name + " " + lang);
      return isGoogle && !isCantoneseOrTw && (/(普通话|mandarin)/i.test(name) || /^zh[-_]?CN$/i.test(lang));
    },

    initVoices() {
      if (!("speechSynthesis" in window)) return;
      const assign = () => {
        const all = window.speechSynthesis.getVoices() || [];
        const zh = all.filter(v => /^zh|cmn|chinese|mandarin/i.test(v.lang || v.name));
        const score = (v) => {
          let s = 0;
          if (this.isGoogleMandarin(v)) s += 80;
          if (/zh[-_]?CN/i.test(v.lang)) s += 30;
          if (/natural|neural|online|premium|enhanced|wavenet/i.test(v.name)) s += 50;
          if (/yunxi|yunjian|yunyang|xiaoxiao|yushu|tingting|sinji|meijia|google/i.test(v.name)) s += 20;
          return s;
        };
        zh.sort((a, b) => score(b) - score(a));
        this.zhVoices = zh;
        this.ensureCastForAllChapters();
        if (State.activeDrawer === "voice" || (State.activeDrawer === "settings" && State.drawerSubTab === "voice")) {
          renderDrawer();
        }
      };
      assign();
      window.speechSynthesis.onvoiceschanged = assign;
    },

    ensureCastForAllChapters() {
      const zh = this.zhVoices;
      if (!zh.length) return;
      const isMale = (v) => /yunxi|yunjian|yunyang|yunze|yushu|kangkang|danny|male|男|eddy|reed|rocko|grandpa|sandy/i.test(v.name);
      const isFemale = (v) => /xiaoxiao|xiaoyi|xiaochen|xiaohan|tingting|sinji|meijia|yaoyao|huihui|female|女|shelley|flo|grandma/i.test(v.name);
      const isCantonese = (v) => /(粤语|粵語|cantonese|zh[-_]?HK)/i.test((v.name || "") + " " + (v.lang || ""));
      const googleMandarin = zh.find(v => this.isGoogleMandarin(v)) || null;
      const nonNarratorMandarin = zh.filter(v => (!googleMandarin || v.voiceURI !== googleMandarin.voiceURI) && !isCantonese(v));
      const malePool = [...nonNarratorMandarin.filter(isMale), ...nonNarratorMandarin.filter(v => !isMale(v) && !isFemale(v)), ...nonNarratorMandarin, ...zh];
      const femalePool = [...nonNarratorMandarin.filter(isFemale), ...nonNarratorMandarin, ...zh];

      // Start from valid manual overrides so persisted selections survive reload and async voice loads
      const validUris = new Set(zh.map(v => v.voiceURI));
      const nextCast = {};
      Object.entries(this.userOverrides || {}).forEach(([k, uri]) => {
        if (uri && validUris.has(uri)) nextCast[k] = uri;
      });
      const used = new Set(Object.values(nextCast).filter(Boolean));
      const pickUnique = (list) => {
        for (const v of list) {
          if (!used.has(v.voiceURI)) { used.add(v.voiceURI); return v.voiceURI; }
        }
        return list[0]?.voiceURI || zh[0]?.voiceURI || null;
      };

      // Reserve Google 普通话 exclusively for narrator first
      if (!nextCast.narrator) {
        if (googleMandarin) {
          nextCast.narrator = googleMandarin.voiceURI;
          used.add(googleMandarin.voiceURI);
        } else {
          nextCast.narrator = pickUnique([...zh.filter(v => /^zh[-_]?CN/i.test(v.lang)), ...zh]);
        }
      }

      CATALOG.forEach(meta => {
        (meta.speakers || []).forEach(sp => {
          if (!nextCast[sp.key]) {
            nextCast[sp.key] = pickUnique(sp.gender === "female" ? femalePool : malePool);
          }
        });
      });

      Object.values(CHAPTER_MAP).forEach(ch => {
        Object.entries(ch.SPEAKERS || {}).forEach(([key, sp]) => {
          if (!nextCast[key]) {
            nextCast[key] = pickUnique(sp.gender === "female" ? femalePool : malePool);
          }
        });
      });

      this.casting = nextCast;
    },

    getVoiceObj(speakerKey) {
      const uri = this.casting[speakerKey];
      if (!uri) return this.zhVoices[0] || null;
      return this.zhVoices.find(v => v.voiceURI === uri) || this.zhVoices[0] || null;
    },

    startAmbientDetail(detailKind) {
      this.stopAtticTick();
      if (!this.enabled || !this.ctx || !detailKind) return;
      let step = 0;
      const intervalMs = detailKind === "drip" ? 2900 : detailKind === "hearth" ? 1350 : detailKind === "rain" ? 1850 : 1150;
      this.ambientTickTimer = setInterval(() => {
        const curPreset = AMBIENT_PRESETS[this.currentAmbientScene];
        if (!this.enabled || !this.ctx || !curPreset || curPreset.detail !== detailKind) return;
        try {
          const now = this.ctx.currentTime;
          if (detailKind === "clock") {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(step % 2 === 0 ? 780 : 920, now);
            gain.gain.setValueAtTime(0.0085, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.05);
          } else if (detailKind === "drip") {
            // Damp Château d'If cavern water droplet with subtle stone echo
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "sine";
            const baseF = 1180 + (step % 3) * 190;
            osc.frequency.setValueAtTime(baseF, now);
            osc.frequency.exponentialRampToValueAtTime(baseF * 1.48, now + 0.075);
            gain.gain.setValueAtTime(0.011, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.15);
          } else if (detailKind === "hearth") {
            // Dignified Tuileries mantle tick + gentle warm ember pop
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = step % 3 === 0 ? "sine" : "triangle";
            osc.frequency.setValueAtTime(step % 2 === 0 ? 520 : 610, now);
            gain.gain.setValueAtTime(0.0065, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.06);
          } else if (detailKind === "rain") {
            // Soft raindrop tap against judicial study windowpane
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(680 + (step % 4) * 110, now);
            osc.frequency.exponentialRampToValueAtTime(340, now + 0.04);
            gain.gain.setValueAtTime(0.0055, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.055);
          }
          step++;
        } catch (e) {}
      }, intervalMs);
    },

    startAtticTick() {
      const preset = AMBIENT_PRESETS[this.currentAmbientScene];
      this.startAmbientDetail(preset?.detail || null);
    },

    stopAtticTick() {
      if (this.ambientTickTimer) {
        clearInterval(this.ambientTickTimer);
        this.ambientTickTimer = null;
      }
    },

    applyAmbientPreset(sceneKey) {
      const preset = AMBIENT_PRESETS[sceneKey] || AMBIENT_PRESETS.harbor;
      if (!this.ctx || !this.ambientFilter || !this.ambientGain) return;
      const now = this.ctx.currentTime;
      this.ambientFilter.frequency.setTargetAtTime(preset.freq, now, 0.55);
      this.ambientFilter.Q.setTargetAtTime(preset.q, now, 0.55);
      if (this.ambientLfo) this.ambientLfo.frequency.setTargetAtTime(preset.lfoRate, now, 0.55);
      if (this.ambientLfoGain) this.ambientLfoGain.gain.setTargetAtTime(preset.lfoDepth, now, 0.55);
      if (this.enabled) {
        this.ambientGain.gain.setTargetAtTime(preset.gain, now, 0.45);
        if (preset.detail) this.startAmbientDetail(preset.detail);
        else this.stopAtticTick();
      }
    },

    setAmbientScene(stageKey) {
      const target = AMBIENT_SCENE_MAP[stageKey] || "harbor";
      const changed = target !== this.currentAmbientScene;
      this.currentAmbientScene = target;
      if (this.enabled && this.ambientNode) {
        this.applyAmbientPreset(target);
      }
      if (changed && typeof updateAudioButton === "function") {
        updateAudioButton();
      }
    },

    startAmbient() {
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this.ctx = new AC();
        }
        if (this.ctx.state === "suspended") this.ctx.resume();
        if (this.ambientNode) {
          this.applyAmbientPreset(this.currentAmbientScene);
          return;
        }
        const preset = AMBIENT_PRESETS[this.currentAmbientScene] || AMBIENT_PRESETS.harbor;
        const bufferSize = this.ctx.sampleRate * 4;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 2.8;
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = preset.freq;
        filter.Q.value = preset.q;

        const waveGain = this.ctx.createGain();
        waveGain.gain.value = 0.04;

        const lfo = this.ctx.createOscillator();
        lfo.frequency.value = preset.lfoRate;
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = preset.lfoDepth;
        lfo.connect(lfoGain);
        lfoGain.connect(waveGain.gain);

        const master = this.ctx.createGain();
        master.gain.value = preset.gain;

        noise.connect(filter);
        filter.connect(waveGain);
        waveGain.connect(master);
        master.connect(this.ctx.destination);
        noise.start();
        lfo.start();
        this.ambientNode = noise;
        this.ambientFilter = filter;
        this.ambientLfo = lfo;
        this.ambientLfoGain = lfoGain;
        this.ambientGain = master;
        if (preset.detail) this.startAmbientDetail(preset.detail);
      } catch (e) {}
    },

    stopAmbient() {
      try {
        this.stopAtticTick();
        if (this.ambientGain && this.ctx) {
          this.ambientGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
        }
      } catch (e) {}
    },

    playChime(type = "brass") {
      if (!this.enabled) return;
      try {
        if (!this.ctx) this.startAmbient();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        if (type === "ominous") {
          osc.type = "triangle";
          osc.frequency.setValueAtTime(110, now);
          osc.frequency.exponentialRampToValueAtTime(80, now + 0.85);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
        } else if (type === "echo") {
          osc.type = "sine";
          osc.frequency.setValueAtTime(392, now);
          osc.frequency.exponentialRampToValueAtTime(311, now + 0.6);
          gain.gain.setValueAtTime(0.055, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
        } else {
          osc.type = "sine";
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.12);
          gain.gain.setValueAtTime(0.048, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        }
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.0);
      } catch (e) {}
    },

    playRitualSfx(kind = "knock") {
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this.ctx = new AC();
        }
        if (this.ctx.state === "suspended") this.ctx.resume();
        const now = this.ctx.currentTime;
        if (kind === "knock" || kind === "echo_knock") {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "triangle";
          const startF = kind === "echo_knock" ? 195 : 132;
          osc.frequency.setValueAtTime(startF, now);
          osc.frequency.exponentialRampToValueAtTime(44, now + 0.13);
          gain.gain.setValueAtTime(kind === "echo_knock" ? 0.09 : 0.16, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          osc.connect(gain).connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.17);
        } else if (kind === "fire" || kind === "burn" || kind === "slice") {
          const dur = kind === "burn" ? 0.28 : 0.14;
          const len = Math.floor(this.ctx.sampleRate * dur);
          const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
          const d = buf.getChannelData(0);
          for (let i = 0; i < len; i++) {
            d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.45));
          }
          const src = this.ctx.createBufferSource();
          src.buffer = buf;
          const filter = this.ctx.createBiquadFilter();
          filter.type = kind === "slice" ? "highpass" : "bandpass";
          filter.frequency.value = kind === "slice" ? 1900 : 880;
          const gain = this.ctx.createGain();
          gain.gain.value = kind === "burn" ? 0.12 : 0.075;
          src.connect(filter).connect(gain).connect(this.ctx.destination);
          src.start(now);
        } else {
          this.playChime("brass");
        }
      } catch (e) {}
    },

    activeUtter: null,
    speakSeq: 0,
    speakDelayTimer: null,
    keepAliveTimer: null,
    lastCancelTs: 0,

    splitForRemoteTTS(text, maxLen = 38) {
      const clean = (text || "").trim();
      if (!clean) return [];
      if (clean.length <= maxLen) return [clean];
      const parts = clean.match(/[^。！？；!?;\n]+[。！？；!?;\n]+[”’」』）)]*|[^。！？；!?;\n]+/g) || [clean];
      const chunks = [];
      let cur = "";
      for (const p of parts) {
        if (!cur) {
          cur = p;
        } else if (cur.length + p.length <= maxLen) {
          cur += p;
        } else {
          chunks.push(cur);
          cur = p;
        }
      }
      if (cur) chunks.push(cur);
      // Secondary split on commas/colons if any single sentence is still very long (> 48 chars)
      const splitLong = [];
      for (const c of chunks) {
        if (c.length <= 48) { splitLong.push(c); continue; }
        const sub = c.match(/[^，、,：:]+[，、,：:]+[”’」』）)]*|[^，、,：:]+/g) || [c];
        let buf = "";
        for (const s of sub) {
          if (!buf || buf.length + s.length <= maxLen) buf += s;
          else { splitLong.push(buf); buf = s; }
        }
        if (buf) splitLong.push(buf);
      }
      // Merge any punctuation-only orphan chunks onto the preceding chunk
      const finalChunks = [];
      for (const item of splitLong) {
        const trimmed = item.trim();
        if (!trimmed) continue;
        if (!/[\u4e00-\u9fa5A-Za-z0-9]/.test(trimmed) && finalChunks.length > 0) {
          finalChunks[finalChunks.length - 1] += trimmed;
        } else {
          finalChunks.push(trimmed);
        }
      }
      return finalChunks.length ? finalChunks : [clean];
    },

    stopSpeech() {
      this.speakSeq++;
      let cancelledSynth = false;
      if (this.speakDelayTimer) {
        clearTimeout(this.speakDelayTimer);
        this.speakDelayTimer = null;
      }
      if (this.keepAliveTimer) {
        clearInterval(this.keepAliveTimer);
        this.keepAliveTimer = null;
      }
      if (this.activeAudioEl) {
        try {
          this.activeAudioEl.onended = null;
          this.activeAudioEl.onerror = null;
          this.activeAudioEl.pause();
          this.activeAudioEl.currentTime = 0;
        } catch (e) {}
        this.activeAudioEl = null;
      }
      if (this.activeUtter) {
        try {
          this.activeUtter.onstart = null;
          this.activeUtter.onend = null;
          this.activeUtter.onerror = null;
        } catch (e) {}
        this.activeUtter = null;
        cancelledSynth = true;
      }
      try {
        if ("speechSynthesis" in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending || cancelledSynth)) {
          window.speechSynthesis.cancel();
          this.lastCancelTs = performance.now();
        }
      } catch (e) {}
    },

    speak(text, speakerKey, speedMultiplier, onComplete, forceSpeak = false, audioClipUrl = null, onStart = null) {
      const wasActive = !!(
        this.activeUtter ||
        this.activeAudioEl ||
        ("speechSynthesis" in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending))
      );
      this.stopSpeech();
      if (!this.enabled && !forceSpeak) return false;

      const mySeq = this.speakSeq;

      const speakWithWebSpeech = () => {
        if (mySeq !== this.speakSeq) return false;
        if (!("speechSynthesis" in window)) return false;
        try {
          const prof = CH.SPEAKERS[speakerKey] || CH.SPEAKERS.narrator;
          const voiceObj = this.getVoiceObj(speakerKey);
          const distinctCount = new Set(Object.values(this.casting).filter(Boolean)).size;
          const isGoogleNarrator = speakerKey === "narrator" && voiceObj && this.isGoogleMandarin(voiceObj);
          const pitch = isGoogleNarrator
            ? 1.0
            : (distinctCount >= 4 ? Math.min(1.08, Math.max(0.88, prof.defaultPitch)) : prof.defaultPitch);
          const rate = Math.min(1.55, Math.max(0.72, prof.defaultRate * speedMultiplier));

          // Remote cloud voices (e.g. Google 普通话) hit Chrome's ~15s single-utterance stall bug;
          // chunk long lines cleanly at punctuation so every syllable completes reliably.
          const isRemoteVoice = !voiceObj || voiceObj.localService === false || /google|online|neural/i.test(voiceObj.name || "");
          const chunks = this.splitForRemoteTTS(text, isRemoteVoice ? 38 : 75);
          if (!chunks.length) return false;

          let startedNotified = false;
          let finished = false;
          const notifyDone = (reason) => {
            if (finished || mySeq !== this.speakSeq) return;
            finished = true;
            this.activeUtter = null;
            if (this.keepAliveTimer) {
              clearInterval(this.keepAliveTimer);
              this.keepAliveTimer = null;
            }
            if (onComplete) onComplete(reason);
          };

          const speakChunk = (chunkIdx) => {
            if (mySeq !== this.speakSeq) return;
            if (chunkIdx >= chunks.length) {
              notifyDone("ended");
              return;
            }
            const utter = new SpeechSynthesisUtterance(chunks[chunkIdx]);
            utter.lang = "zh-CN";
            if (voiceObj) utter.voice = voiceObj;
            utter.pitch = pitch;
            utter.rate = rate;
            this.activeUtter = utter; // Hold strong ref to prevent Chrome GC bug

            utter.onstart = () => {
            if (mySeq !== this.speakSeq) return;
            if (!startedNotified) {
              startedNotified = true;
              if (onStart) onStart();
            }
          };

          utter.onend = () => {
            if (mySeq !== this.speakSeq) return;
            if (chunkIdx + 1 < chunks.length) {
              this.activeUtter = null;
              this.speakDelayTimer = setTimeout(() => {
                this.speakDelayTimer = null;
                speakChunk(chunkIdx + 1);
              }, 30);
            } else {
              notifyDone("ended");
            }
          };

          utter.onerror = (ev) => {
            if (mySeq !== this.speakSeq) return;
            const err = ev && ev.error ? String(ev.error) : "";
            // Never advance story when an utterance was intentionally canceled/interrupted
            if (err === "canceled" || err === "interrupted") return;
            notifyDone("error");
          };

          window.speechSynthesis.speak(utter);
        };

        // Keepalive resume tick for Chrome paused-synthesis quirk
        this.keepAliveTimer = setInterval(() => {
          if (mySeq !== this.speakSeq) {
            clearInterval(this.keepAliveTimer);
            this.keepAliveTimer = null;
            return;
          }
          try {
            if (window.speechSynthesis.paused) window.speechSynthesis.resume();
          } catch (e) {}
        }, 5000);

        // Give Chrome ~80ms to flush any recent cancel() (including stopSpeech() right before speak())
        const sinceCancel = performance.now() - this.lastCancelTs;
        if (wasActive || sinceCancel < 100) {
          this.speakDelayTimer = setTimeout(() => {
            this.speakDelayTimer = null;
            speakChunk(0);
          }, 80);
        } else {
          speakChunk(0);
        }
        return true;
        } catch (e) {
          return false;
        }
      };

      if (this.useOfflineAudio && audioClipUrl && this.canPlayClip(audioClipUrl)) {
        try {
          const cached = this.audioPreloadCache.get(audioClipUrl);
          if (cached) this.audioPreloadCache.delete(audioClipUrl);
          const audio = cached || new Audio(audioClipUrl);
          try { audio.currentTime = 0; } catch (e) {}
          audio.playbackRate = Math.min(1.6, Math.max(0.75, speedMultiplier));
          if ("preservesPitch" in audio) audio.preservesPitch = true;
          this.activeAudioEl = audio;
          let done = false;
          const finish = (reason) => {
            if (done || mySeq !== this.speakSeq) return;
            done = true;
            this.activeAudioEl = null;
            if (onComplete) onComplete(reason);
          };
          const fallbackToSystem = (err) => {
            if (done || mySeq !== this.speakSeq) return;
            if (err && err.name === "AbortError") return;
            done = true;
            this.activeAudioEl = null;
            const ok = speakWithWebSpeech();
            if (!ok && onComplete) onComplete("error");
          };
          audio.onplaying = () => { if (mySeq === this.speakSeq && onStart) onStart(); };
          audio.onended = () => finish("ended");
          audio.onerror = () => fallbackToSystem(null);
          const playPromise = audio.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch((err) => fallbackToSystem(err));
          }
          return true;
        } catch (e) {}
      }

      return speakWithWebSpeech();
    }
  };

  /* ---------- Per-Chapter State & Persistence ---------- */
  const State = {
    started: false,
    idx: 0,
    maxReachedIdx: 0,
    maxUnlockedAct: 1,
    autoPlay: true,
    speed: 1.0,
    speeds: [1.0, 1.25, 0.85],
    coveredFacts: new Set(),
    visitedHotspots: new Set(),
    visitedDocMarks: new Set(),
    completedRituals: new Set(),
    unlockedChars: new Set(),
    unlockedClues: new Set(),
    unlockedNotes: new Set(),
    unlockedRels: new Set(),
    inEcho: false,
    echoQueue: [],
    echoStep: 0,
    activeDrawer: null,
    drawerSubTab: null,
    activePopoverEntity: null,
    activeCallback: null,
    subtextOpen: false,
    playSeq: 0,
    autoTimer: null,
    watchdogTimer: null,
    overlayTimer: null,
    autoRaf: null,
    autoStartTs: 0,
    pausedByOverlay: false,
    deductionSolved: false,
    showEnSource: true,
    showEnSourceExplicit: false,
    sourceTargetAct: null,
    stageObjPos: { x: 50, y: 42 },
    chatHistory: []
  };

  function clearOverlayTimer() {
    if (State.overlayTimer) {
      clearTimeout(State.overlayTimer);
      State.overlayTimer = null;
    }
  }

  let lastStageKey = null;
  let lastActId = null;
  let lastPortraitKey = null;
  let lastSpotlightIds = [];

  function saveProgress() {
    if (!CH) return;
    try {
      localStorage.setItem(SAVE_PREFIX + CH.id, JSON.stringify({
        idx: State.idx,
        maxReachedIdx: Math.max(State.idx, State.maxReachedIdx || 0),
        act: CH.SCRIPT[State.idx]?.act || 1,
        maxUnlockedAct: State.maxUnlockedAct,
        coveredFacts: [...State.coveredFacts],
        visitedHotspots: [...State.visitedHotspots],
        visitedDocMarks: [...State.visitedDocMarks],
        completedRituals: [...State.completedRituals],
        unlockedChars: [...State.unlockedChars],
        unlockedClues: [...State.unlockedClues],
        unlockedNotes: [...State.unlockedNotes],
        unlockedRels: [...State.unlockedRels],
        deductionSolved: State.deductionSolved,
        updatedAt: Date.now()
      }));
      saveLastChapterId(CH.id);
    } catch (e) {}
  }

  function loadProgress(chapterId) {
    try {
      const raw = localStorage.getItem(SAVE_PREFIX + chapterId);
      if (!raw) return null;
      const d = JSON.parse(raw);
      const maxLen = CHAPTER_MAP[chapterId]?.SCRIPT?.length || CATALOG_MAP[chapterId]?.scriptLength || 0;
      if (!maxLen || typeof d.idx !== "number" || d.idx < 0 || d.idx >= maxLen) return null;
      return d;
    } catch (e) {
      return null;
    }
  }

  function setChapterLoadingBusy(isBusy) {
    ["btn-resume-saved", "btn-start-audio", "btn-start-silent", "hdr-chapter-select", "end-btn-next-ch"].forEach(id => {
      const el = $(id);
      if (el) el.disabled = !!isBusy;
    });
  }

  async function loadChapter(chapterId, useSaved = true) {
    const meta = CATALOG_MAP[chapterId];
    if (!meta) return false;
    const token = ++activeChapterLoadToken;

    // Immediately halt old chapter playback & invalidate any pending stage swap
    clearAutoTimer();
    clearOverlayTimer();
    SoundEngine.stopSpeech();
    ++stageSwapToken;

    let target = CHAPTER_MAP[chapterId];
    if (!target) {
      setChapterLoadingBusy(true);
      try {
        target = await ensureChapterData(chapterId);
      } catch (e) {
        if (token === activeChapterLoadToken) {
          setChapterLoadingBusy(false);
          showFactToast("章节加载失败", `${meta.shortLabel}尚未离线缓存，请检查网络后重试。`);
        }
        return false;
      }
      if (token === activeChapterLoadToken) setChapterLoadingBusy(false);
    }

    if (token !== activeChapterLoadToken || !target) return false;

    clearAutoTimer();
    clearOverlayTimer();
    CH = target;
    selectedCurtainId = CH.id;
    saveLastChapterId(CH.id);
    rebuildEntityLinker();
    SoundEngine.ensureCastForAllChapters();

    lastStageKey = null;
    lastActId = null;
    lastPortraitKey = null;
    clearSpotlights();
    State.chatHistory = [];
    State.inEcho = false;
    State.echoQueue = [];
    State.activePopoverEntity = null;
    State.sourceTargetAct = null;
    State.activeCallback = null;
    State.subtextOpen = false;

    const saved = useSaved ? loadProgress(CH.id) : null;
    if (saved) {
      State.idx = saved.idx;
      State.maxReachedIdx = Math.min(CH.SCRIPT.length - 1, Math.max(saved.idx || 0, saved.maxReachedIdx || 0));
      State.maxUnlockedAct = saved.maxUnlockedAct || 1;
      State.coveredFacts = new Set(saved.coveredFacts || []);
      State.visitedHotspots = new Set(saved.visitedHotspots || []);
      State.visitedDocMarks = new Set(saved.visitedDocMarks || []);
      State.completedRituals = new Set(saved.completedRituals || []);
      State.unlockedChars = new Set(saved.unlockedChars || CH.defaultUnlockedChars);
      State.unlockedClues = new Set(saved.unlockedClues || []);
      State.unlockedNotes = new Set(saved.unlockedNotes || CH.defaultUnlockedNotes);
      State.unlockedRels = new Set(saved.unlockedRels || CH.defaultUnlockedRels);
      State.deductionSolved = !!saved.deductionSolved;
    } else {
      State.idx = 0;
      State.maxReachedIdx = 0;
      State.maxUnlockedAct = 1;
      State.coveredFacts = new Set();
      State.visitedHotspots = new Set();
      State.visitedDocMarks = new Set();
      State.completedRituals = new Set();
      State.unlockedChars = new Set(CH.defaultUnlockedChars);
      State.unlockedClues = new Set();
      State.unlockedNotes = new Set(CH.defaultUnlockedNotes);
      State.unlockedRels = new Set(CH.defaultUnlockedRels);
      State.deductionSolved = false;
    }

    $("hdr-chapter-select").value = CH.id;
    document.title = `剧读 DramaRead — 《基督山伯爵》${CH.shortLabel}：${CH.title}`;
    renderActPips();
    updateCoverageUI();

    // P0: Immediately warm the opening/resume stage & upcoming beats of current chapter
    preloadUpcomingBeats(CH, State.idx, 4);

    // P2: Quietly cache remaining assets of the active chapter in SW when idle
    scheduleIdle(() => requestChapterCache(CH.id, "active"), 1000);

    return true;
  }

  /* ---------- Curtain Multi-Chapter Picker (Plan A: Arcs + Preview + Sticky Dock) ---------- */
  function getCurtainArcGroups() {
    const rawArcs = Array.isArray(window.DRAMA_ARCS) ? window.DRAMA_ARCS : [];
    const groups = [];
    const matchedIds = new Set();

    rawArcs.forEach(arc => {
      const [lo, hi] = arc.range || [1, 999];
      const items = CATALOG.filter(c => c.number >= lo && c.number <= hi);
      if (items.length > 0) {
        items.forEach(c => matchedIds.add(c.id));
        const minN = items[0].number;
        const maxN = items[items.length - 1].number;
        groups.push({
          id: arc.id,
          label: `${arc.label} (${minN}–${maxN})`,
          items
        });
      }
    });

    const extra = CATALOG.filter(c => !matchedIds.has(c.id));
    if (extra.length > 0) {
      groups.push({
        id: "arc_more",
        label: `后续篇章 (${extra[0].number}–${extra[extra.length - 1].number})`,
        items: extra
      });
    }

    return [{ id: "all", label: `全部 (${CATALOG.length})`, items: CATALOG }, ...groups];
  }

  function getArcForChapter(chapterId) {
    const groups = getCurtainArcGroups();
    for (let i = 1; i < groups.length; i++) {
      if (groups[i].items.some(c => c.id === chapterId)) return groups[i].id;
    }
    return "all";
  }

  function pulseCurtainDock() {
    const mainBtn = !$("btn-resume-saved")?.classList.contains("hidden")
      ? $("btn-resume-saved")
      : $("btn-start-audio");
    if (!mainBtn) return;
    mainBtn.classList.remove("dock-pulse");
    void mainBtn.offsetWidth;
    mainBtn.classList.add("dock-pulse");
  }

  async function launchSelectedCurtainChapter(withAudio = true) {
    const cur = CATALOG_MAP[selectedCurtainId] || CATALOG[0];
    if (!cur) return;
    const saved = loadProgress(cur.id);
    const hasSaved = Boolean(saved && (saved.idx > 0 || (saved.coveredFacts && saved.coveredFacts.length > 0)));
    const ok = await loadChapter(cur.id, hasSaved);
    if (ok) startExperience(withAudio, hasSaved ? State.idx : 0);
  }

  function renderCurtainPicker(opts = {}) {
    const { scrollIntoView = false, pulseDock = false } = opts;
    const groups = getCurtainArcGroups();
    if (!selectedCurtainArc || !groups.some(g => g.id === selectedCurtainArc)) {
      selectedCurtainArc = getArcForChapter(selectedCurtainId);
    }

    const arcTabsEl = $("curtain-arc-tabs");
    if (arcTabsEl) {
      arcTabsEl.innerHTML = "";
      groups.forEach(g => {
        const isActive = g.id === selectedCurtainArc;
        const tab = document.createElement("button");
        tab.type = "button";
        tab.role = "tab";
        tab.className = `arc-tab ${isActive ? "active" : ""}`;
        tab.setAttribute("aria-selected", isActive ? "true" : "false");
        const m = g.label.match(/^(.+?)\s*\(([^)]+)\)$/);
        if (m) {
          tab.innerHTML = `${escapeHtml(m[1])}<span class="arc-tab-count font-mono">${escapeHtml(m[2])}</span>`;
        } else {
          tab.textContent = g.label;
        }
        tab.onclick = () => {
          selectedCurtainArc = g.id;
          // If current selected chapter isn't inside this arc, smoothly preview its first chapter
          if (!g.items.some(c => c.id === selectedCurtainId) && g.items.length > 0) {
            selectedCurtainId = g.items[0].id;
          }
          renderCurtainPicker({ scrollIntoView: true, pulseDock: true });
        };
        arcTabsEl.appendChild(tab);
      });
    }

    const activeGroup = groups.find(g => g.id === selectedCurtainArc) || groups[0];
    const visibleChapters = activeGroup ? activeGroup.items : CATALOG;

    const picker = $("curtain-chapter-picker");
    const visibleKey = visibleChapters.map(c => c.id).join(",");
    const canReuse = picker.dataset.visibleKey === visibleKey && picker.children.length === visibleChapters.length;
    let selectedCardEl = null;

    if (canReuse) {
      Array.from(picker.children).forEach((card, idx) => {
        const c = visibleChapters[idx];
        const saved = loadProgress(c.id);
        const pct = saved ? Math.round(((saved.coveredFacts || []).length / c.factCount) * 100) : 0;
        const estMin = Math.max(4, Math.round((c.scriptLength || 45) * 0.12));
        const isSelected = c.id === selectedCurtainId;
        card.classList.toggle("selected", isSelected);
        card.setAttribute("aria-pressed", isSelected ? "true" : "false");
        const metaEl = card.querySelector(".chapter-card-meta");
        if (metaEl) {
          const statusHtml = pct >= 100
            ? `<span class="meta-done">已读完</span>`
            : pct > 0
              ? `<span class="meta-wip">已探索 ${pct}%</span>`
              : `<span>${c.factCount} 伏笔</span>`;
          metaEl.innerHTML = `${statusHtml}<span>·</span><span>约 ${estMin} 分钟</span>`;
        }
        let badge = card.querySelector(".chapter-card-play");
        if (isSelected && !badge) {
          badge = document.createElement("span");
          badge.className = "chapter-card-play";
          badge.setAttribute("aria-hidden", "true");
          badge.innerHTML = UI_ICONS.playTiny;
          card.appendChild(badge);
        } else if (!isSelected && badge) {
          badge.remove();
        }
        if (isSelected) selectedCardEl = card;
      });
    } else {
      picker.innerHTML = "";
      picker.dataset.visibleKey = visibleKey;
      visibleChapters.forEach((c, cIdx) => {
        const saved = loadProgress(c.id);
        const pct = saved ? Math.round(((saved.coveredFacts || []).length / c.factCount) * 100) : 0;
        const estMin = Math.max(4, Math.round((c.scriptLength || 45) * 0.12));
        const isSelected = c.id === selectedCurtainId;
        const card = document.createElement("button");
        card.type = "button";
        card.className = `chapter-card ${isSelected ? "selected" : ""}`;
        card.dataset.chapterId = c.id;
        card.setAttribute("aria-pressed", isSelected ? "true" : "false");
        const numCode = `CH.${String(c.number).padStart(2, "0")}`;
        const hookText = c.arcEvolution?.arcTag || c.roadmapBadge || "典藏有声精配";
        const statusHtml = pct >= 100
          ? `<span class="meta-done">已读完</span>`
          : pct > 0
            ? `<span class="meta-wip">已探索 ${pct}%</span>`
            : `<span>${c.factCount} 伏笔</span>`;
        const quickBadge = isSelected
          ? `<span class="chapter-card-play" aria-hidden="true">${UI_ICONS.playTiny}</span>`
          : "";
        const eager = cIdx < 8 || isSelected;
        card.innerHTML = `
          <img src="${c.cover}" alt="${escapeHtml(c.title)}" class="chapter-card-thumb" loading="${eager ? "eager" : "lazy"}" decoding="${eager ? "sync" : "async"}" />
          <div class="chapter-card-info">
            <div class="chapter-card-top">
              <span class="chapter-card-num font-mono">${numCode}</span>
              <span class="chapter-card-title font-serif-cn">${escapeHtml(c.title)}</span>
            </div>
            <div class="chapter-card-hook">${escapeHtml(hookText)}</div>
            <div class="chapter-card-meta font-mono">${statusHtml}<span>·</span><span>约 ${estMin} 分钟</span></div>
          </div>
          ${quickBadge}
        `;
        card.onclick = () => {
          if (selectedCurtainId === c.id) {
            launchSelectedCurtainChapter(true);
            return;
          }
          selectedCurtainId = c.id;
          renderCurtainPicker({ pulseDock: true });
        };
        card.ondblclick = () => {
          selectedCurtainId = c.id;
          launchSelectedCurtainChapter(true);
        };
        if (isSelected) selectedCardEl = card;
        picker.appendChild(card);
      });
    }

    if (scrollIntoView && selectedCardEl) {
      requestAnimationFrame(() => {
        try {
          selectedCardEl.scrollIntoView({ block: "nearest", behavior: "auto" });
        } catch (e) {}
      });
    }

    const cur = CATALOG_MAP[selectedCurtainId] || CATALOG[0];
    if (!cur) return;

    const estMin = Math.max(4, Math.round((cur.scriptLength || 45) * 0.12));

    const bgEl = $("curtain-bg");
    if (bgEl && bgEl.dataset.currentSrc !== cur.cover) {
      bgEl.dataset.currentSrc = cur.cover;
      bgEl.alt = cur.fullTitle;
      bgEl.src = cur.cover;
    }

    const previewImg = $("curtain-preview-img");
    if (previewImg && previewImg.dataset.currentSrc !== cur.cover) {
      previewImg.dataset.currentSrc = cur.cover;
      previewImg.alt = cur.fullTitle;
      previewImg.src = cur.cover;
    }

    const dockThumb = $("curtain-dock-thumb");
    if (dockThumb && dockThumb.dataset.currentSrc !== cur.cover) {
      dockThumb.dataset.currentSrc = cur.cover;
      dockThumb.alt = cur.title;
      dockThumb.src = cur.cover;
    }

    const previewBadge = $("curtain-preview-badge");
    if (previewBadge) {
      previewBadge.textContent = cur.roadmapBadge || "有声精配 · 原著无删节";
    }

    const romanEl = $("curtain-roman");
    if (romanEl) {
      romanEl.textContent = `TOME I · CHAPITRE ${toRoman(cur.number)}`;
    }

    $("curtain-chapter-title").textContent = cur.title;

    const subEl = $("curtain-chapter-sub");
    if (subEl) {
      const arcTag = cur.arcEvolution?.arcTag ? `${cur.arcEvolution.arcTag} · ` : "";
      subEl.textContent = `${arcTag}全章 ${cur.factCount} 处原著细节无损收录 · 中英全文对照`;
    }

    const factsMetaEl = $("curtain-facts-meta");
    if (factsMetaEl) {
      factsMetaEl.textContent = `${cur.factCount} 伏笔 · ${estMin} min`;
    }

    const mobTitleEl = $("curtain-mobile-title");
    if (mobTitleEl) mobTitleEl.textContent = `${cur.shortLabel} · ${cur.title}`;
    const mobSubEl = $("curtain-mobile-sub");
    if (mobSubEl) mobSubEl.textContent = `约 ${estMin} 分钟 · ${cur.factCount} 处原著伏笔无损收录`;

    const strip = $("curtain-cast-strip");
    if (strip) {
      strip.innerHTML = (cur.castPreview || []).slice(0, 3).map(p => `
        <div class="cast-preview-item">
          <img src="${p.src}" alt="${escapeHtml(p.name)}" decoding="async" />
          <span class="cast-preview-name">${escapeHtml(p.name)}</span>
          <span class="cast-preview-meta">${escapeHtml(p.meta || "")}</span>
        </div>
      `).join("");
    }

    const mobCast = $("curtain-mobile-cast");
    if (mobCast) {
      mobCast.innerHTML = (cur.castPreview || []).slice(0, 4).map(p =>
        `<img src="${p.src}" alt="${escapeHtml(p.name)}" decoding="async" />`
      ).join("");
    }

    const saved = loadProgress(cur.id);
    const hasSaved = Boolean(saved && (saved.idx > 0 || (saved.coveredFacts && saved.coveredFacts.length > 0)));
    const resumeBtn = $("btn-resume-saved");
    const resumeSilentBtn = $("btn-resume-silent");
    const restartBtn = $("btn-restart-chapter");
    const startAudioBtn = $("btn-start-audio");
    const startSilentBtn = $("btn-start-silent");

    if (restartBtn && restartBtn._armTimer) {
      clearTimeout(restartBtn._armTimer);
      restartBtn._armTimer = null;
      restartBtn.dataset.armed = "0";
    }

    if (hasSaved) {
      const loaded = CHAPTER_MAP[cur.id];
      const actNum = loaded?.SCRIPT?.[saved.idx]?.act || saved.act || saved.maxUnlockedAct || 1;
      const totalLen = loaded?.SCRIPT?.length || cur.scriptLength;
      resumeBtn.innerHTML = `${UI_ICONS.play}<span>继续${escapeHtml(cur.shortLabel)} · 第${actNum}幕 (${saved.idx + 1}/${totalLen})</span>`;
      resumeBtn.classList.remove("hidden");
      resumeBtn.onclick = async () => {
        const ok = await loadChapter(cur.id, true);
        if (ok) startExperience(true, State.idx);
      };
      if (resumeSilentBtn) {
        resumeSilentBtn.classList.remove("hidden");
        resumeSilentBtn.onclick = async () => {
          const ok = await loadChapter(cur.id, true);
          if (ok) startExperience(false, State.idx);
        };
      }
      if (restartBtn) {
        restartBtn.innerHTML = `${UI_ICONS.replay}<span>重温</span>`;
        restartBtn.classList.remove("hidden");
        restartBtn.dataset.armed = "0";
        restartBtn.onclick = async () => {
          if (restartBtn.dataset.armed !== "1") {
            restartBtn.dataset.armed = "1";
            restartBtn.innerHTML = `${UI_ICONS.alert}<span>确认重温</span>`;
            restartBtn._armTimer = setTimeout(() => {
              restartBtn.dataset.armed = "0";
              restartBtn.innerHTML = `${UI_ICONS.replay}<span>重温</span>`;
              restartBtn._armTimer = null;
            }, 4000);
            return;
          }
          if (restartBtn._armTimer) { clearTimeout(restartBtn._armTimer); restartBtn._armTimer = null; }
          restartBtn.dataset.armed = "0";
          const ok = await loadChapter(cur.id, false);
          if (ok) startExperience(true, 0);
        };
      }
      if (startAudioBtn) startAudioBtn.classList.add("hidden");
      if (startSilentBtn) startSilentBtn.classList.add("hidden");
    } else {
      resumeBtn.classList.add("hidden");
      if (resumeSilentBtn) resumeSilentBtn.classList.add("hidden");
      if (restartBtn) restartBtn.classList.add("hidden");
      if (startAudioBtn) {
        startAudioBtn.innerHTML = `${UI_ICONS.play}<span>开启${escapeHtml(cur.shortLabel)}追番</span>`;
        startAudioBtn.classList.remove("hidden");
      }
      if (startSilentBtn) startSilentBtn.classList.remove("hidden");
    }

    if (pulseDock) pulseCurtainDock();

    const roadmapEl = $("curtain-roadmap");
    if (roadmapEl) {
      const volPrefix = CATALOG.length > 27 ? "卷一至卷二" : "第一卷";
      const summaryPill = `<span class="roadmap-pill live">${volPrefix}已上线 ${CATALOG.length} 章 · 全角色精配 · 中英无删节</span>`;
      const upcomingPills = (window.DRAMA_UPCOMING_CHAPTERS || []).map(u => {
        const badge = u.badge ? `（${escapeHtml(u.badge)}）` : "";
        return `<span class="roadmap-pill">下章预告 · ${escapeHtml(u.shortLabel)} ${escapeHtml(u.title)}${badge}</span>`;
      });
      roadmapEl.innerHTML = [summaryPill, ...upcomingPills].join("");
    }
    renderCurtainBookProgress();
  }

  function populateHeaderChapterSelect() {
    const sel = $("hdr-chapter-select");
    sel.innerHTML = CATALOG.map(c => `<option value="${c.id}">${c.shortLabel} · ${c.title}</option>`).join("");
    sel.onchange = async () => {
      flushReadingTimer();
      saveProgress();
      const targetId = sel.value;
      const ok = await loadChapter(targetId, true);
      if (ok) {
        goToNode(State.idx);
      } else if (CH) {
        sel.value = CH.id;
      }
    };
  }

  /* ---------- User Preferences Persistence ---------- */
  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({
        autoPlay: State.autoPlay,
        speed: State.speed,
        showEnSource: State.showEnSource,
        showEnSourceExplicit: State.showEnSourceExplicit,
        userOverrides: SoundEngine.userOverrides
      }));
    } catch (e) {}
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (typeof p.autoPlay === "boolean") State.autoPlay = p.autoPlay;
      if (typeof p.speed === "number" && State.speeds.includes(p.speed)) State.speed = p.speed;
      if (p.showEnSourceExplicit === true && typeof p.showEnSource === "boolean") {
        State.showEnSource = p.showEnSource;
        State.showEnSourceExplicit = true;
      }
      if (p.userOverrides && typeof p.userOverrides === "object") {
        SoundEngine.userOverrides = { ...p.userOverrides };
      }
    } catch (e) {}
  }

  function setAudioEnabled(nextVal) {
    SoundEngine.enabled = !!nextVal;
    updateAudioButton();
    if (SoundEngine.enabled) {
      SoundEngine.startAmbient();
      SoundEngine.playChime("brass");
    } else {
      SoundEngine.stopSpeech();
      SoundEngine.stopAmbient();
    }
    if (State.started && State.autoPlay && !isBlockingPaused()) {
      const node = CH.SCRIPT[State.idx];
      if (State.inEcho || (node && node.type === "BEAT")) {
        scheduleAutoAdvance(getCurrentText(), getCurrentSpeaker(), getCurrentAudioClip());
      }
    }
  }

  /* ---------- Init & Event Wiring ---------- */
  async function init() {
    loadPrefs();
    loadBookStats();
    initReadingTimer();
    updateSpeedButton();
    initPWA();
    SoundEngine.initVoices();
    populateHeaderChapterSelect();

    selectedCurtainId = resolveInitialChapterId();
    selectedCurtainArc = getArcForChapter(selectedCurtainId);
    renderCurtainPicker({ scrollIntoView: true });
    bindEvents();

    const ok = await loadChapter(selectedCurtainId, true);
    if (ok) {
      renderCurtainPicker();
    }
  }

  function bindEvents() {
    $("btn-start-audio").onclick = async () => {
      const ok = await loadChapter(selectedCurtainId, false);
      if (ok) startExperience(true, 0);
    };
    $("btn-start-silent").onclick = async () => {
      const ok = await loadChapter(selectedCurtainId, false);
      if (ok) startExperience(false, 0);
    };
    if ($("btn-curtain-install")) $("btn-curtain-install").onclick = triggerPWAInstall;
    if ($("btn-curtain-locate")) {
      $("btn-curtain-locate").onclick = () => {
        const targetId = resolveInitialChapterId();
        selectedCurtainId = targetId;
        selectedCurtainArc = getArcForChapter(targetId);
        renderCurtainPicker({ scrollIntoView: true, pulseDock: true });
      };
    }

    $("btn-brand-home").onclick = () => {
      flushReadingTimer();
      State.started = false;
      clearAutoTimer();
      clearOverlayTimer();
      SoundEngine.stopSpeech();
      saveProgress();
      if (CH) selectedCurtainId = CH.id;
      selectedCurtainArc = getArcForChapter(selectedCurtainId);
      renderCurtainPicker({ scrollIntoView: true });
      const curtain = $("curtain-screen");
      curtain.classList.remove("hidden");
      requestAnimationFrame(() => { curtain.style.opacity = "1"; });
    };

    $("btn-autoplay").onclick = () => {
      State.autoPlay = !State.autoPlay;
      savePrefs();
      updateAutoplayButton();
      if (State.autoPlay && !isBlockingPaused()) {
        scheduleAutoAdvance(getCurrentText(), getCurrentSpeaker(), getCurrentAudioClip());
      } else {
        clearAutoTimer();
      }
    };

    $("btn-next").onclick = () => advanceStep();
    $("btn-prev").onclick = () => {
      if (State.activePopoverEntity) closeEntityPopover(true);
      if (State.activeCallback) closeCallbackPopover(true);
      if (State.inEcho) { exitEcho(); return; }
      if (State.idx > 0) goToNode(State.idx - 1, true);
    };
    const replayBtn = $("btn-replay-beat");
    if (replayBtn) replayBtn.onclick = () => replayCurrentBeat();
    const speedBtn = $("btn-speed-cycle");
    if (speedBtn) {
      speedBtn.onclick = () => {
        const curIdx = State.speeds.indexOf(State.speed);
        State.speed = State.speeds[(curIdx + 1) % State.speeds.length];
        savePrefs();
        updateSpeedButton();
        if (SoundEngine.activeAudioEl) {
          try { SoundEngine.activeAudioEl.playbackRate = Math.min(1.6, Math.max(0.75, State.speed)); } catch (e) {}
        }
      };
    }

    $("dlg-click-area").onclick = (e) => {
      const link = e.target.closest("[data-entity-id]");
      if (link) {
        e.stopPropagation();
        openEntityPopover(link.getAttribute("data-entity-id"));
        return;
      }
      const node = CH.SCRIPT[State.idx];
      if (!isBlockingPaused() && (!node || node.type === "BEAT" || State.inEcho)) {
        advanceStep();
      }
    };

    if ($("btn-subtext-toggle")) {
      $("btn-subtext-toggle").onclick = (e) => {
        e.stopPropagation();
        toggleSubtextPanel(!State.subtextOpen);
      };
    }
    if ($("btn-subtext-close")) {
      $("btn-subtext-close").onclick = (e) => {
        e.stopPropagation();
        toggleSubtextPanel(false);
      };
    }
    if ($("btn-callback-open")) {
      $("btn-callback-open").onclick = (e) => {
        e.stopPropagation();
        const node = CH?.SCRIPT?.[State.idx];
        if (node?.callback) openCallbackPopover(node.callback);
      };
    }
    if ($("cb-close")) $("cb-close").onclick = () => closeCallbackPopover();
    if ($("cb-resume")) $("cb-resume").onclick = () => closeCallbackPopover();
    if ($("callback-popover-wrap")) {
      $("callback-popover-wrap").onclick = (e) => {
        if (e.target.id === "callback-popover-wrap") closeCallbackPopover();
      };
    }

    $("dlg-portrait-btn").onclick = () => {
      const entId = CH.SPEAKERS[getCurrentSpeaker()]?.entityId;
      if (entId) openEntityPopover(entId);
    };

    $("ep-close").onclick  = () => closeEntityPopover();
    $("ep-resume").onclick = () => closeEntityPopover();
    $("entity-popover-wrap").onclick = (e) => {
      if (e.target.id === "entity-popover-wrap") closeEntityPopover();
    };
    $("ep-open-dossier").onclick = () => {
      closeEntityPopover(true);
      openDrawer("dossier", "chars");
    };

    const toggleAudio = () => setAudioEnabled(!SoundEngine.enabled);
    $("btn-audio-toggle").onclick = toggleAudio;
    if ($("btn-audio-mobile")) $("btn-audio-mobile").onclick = toggleAudio;

    $("btn-inspect-done").onclick = () => { hideInspectUI(); advanceStep(); };
    $("hc-close").onclick    = () => $("hotspot-card").classList.add("hidden");
    $("hc-next-btn").onclick = () => $("hotspot-card").classList.add("hidden");

    $("btn-open-dossier").onclick = () => openDrawer("dossier", "chars");
    $("btn-open-source").onclick  = () => openDrawer("source", "text");
    $("btn-open-audit").onclick   = () => openDrawer("source", "audit");
    $("btn-open-ask").onclick     = () => openDrawer("ask", "qa");
    if ($("btn-open-settings")) $("btn-open-settings").onclick = () => openDrawer("settings", "prefs");
    if ($("btn-folio-open-source")) $("btn-folio-open-source").onclick = () => openDrawer("source", "text");
    if ($("folio-ctx-excerpt")) $("folio-ctx-excerpt").onclick = () => openDrawer("source", "text");
    const setFolioFootnoteTab = (tab) => {
      const isSource = tab !== "backlog";
      if ($("ft-tab-source")) {
        $("ft-tab-source").classList.toggle("active", isSource);
        $("ft-tab-source").setAttribute("aria-selected", isSource ? "true" : "false");
      }
      if ($("ft-tab-backlog")) {
        $("ft-tab-backlog").classList.toggle("active", !isSource);
        $("ft-tab-backlog").setAttribute("aria-selected", !isSource ? "true" : "false");
      }
      if ($("folio-context-card")) $("folio-context-card").classList.toggle("hidden", !isSource);
      if ($("dialogue-backlog")) $("dialogue-backlog").classList.toggle("hidden", isSource);
    };
    if ($("ft-tab-source")) $("ft-tab-source").onclick = () => setFolioFootnoteTab("source");
    if ($("ft-tab-backlog")) $("ft-tab-backlog").onclick = () => setFolioFootnoteTab("backlog");
    if ($("mob-tab-dossier"))   $("mob-tab-dossier").onclick   = () => openDrawer("dossier", "chars");
    if ($("mob-tab-ask"))       $("mob-tab-ask").onclick       = () => openDrawer("ask", "qa");
    if ($("mob-tab-source"))    $("mob-tab-source").onclick    = () => openDrawer("source", "text");
    if ($("mob-tab-settings"))  $("mob-tab-settings").onclick  = () => openDrawer("settings", "prefs");
    $("drawer-close").onclick     = closeDrawer;
    $("drawer-backdrop").onclick  = closeDrawer;

    // Hide panoramic inspect hint once user actually touches/drags the panoramic stage
    const panVp = $("stage-pan-viewport");
    if (panVp) {
      const dismissHint = () => {
        if ($("inspect-pan-hint")) $("inspect-pan-hint").classList.add("hidden");
      };
      panVp.addEventListener("touchstart", dismissHint, { passive: true });
      panVp.addEventListener("pointerdown", dismissHint, { passive: true });
    }

    // Touch swipe left/right on stage & dialogue deck for one-handed portrait navigation
    let touchStartX = 0, touchStartY = 0;
    const bindSwipe = (el) => {
      if (!el) return;
      el.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      el.addEventListener("touchend", (e) => {
        if (!State.started || isBlockingPaused()) return;
        if ($("stage-frame")?.classList.contains("is-inspecting")) return;
        const t = e.changedTouches?.[0];
        if (!t) return;
        const dx = t.clientX - touchStartX;
        const dy = t.clientY - touchStartY;
        if (Math.abs(dx) < 52 || Math.abs(dx) < Math.abs(dy) * 1.45) return;
        if (dx < 0) advanceStep();
        else $("btn-prev").click();
      }, { passive: true });
    };
    bindSwipe($("stage-frame"));
    bindSwipe($("dlg-click-area"));

    if ($("end-btn-share")) $("end-btn-share").onclick = () => openSharePosterModal();
    $("end-btn-audit").onclick   = () => openDrawer("source", "audit");
    $("end-btn-dossier").onclick = () => openDrawer("dossier", "overview");
    $("end-btn-replay").onclick  = () => {
      $("ending-overlay").classList.add("hidden");
      State.pausedByOverlay = false;
      State.deductionSolved = false;
      goToNode(0);
    };
    $("end-btn-next-ch").onclick = async () => {
      if (CH && CH.nextChapterId && CATALOG_MAP[CH.nextChapterId]) {
        flushReadingTimer();
        saveProgress();
        const ok = await loadChapter(CH.nextChapterId, false);
        if (ok) {
          $("ending-overlay").classList.add("hidden");
          State.pausedByOverlay = false;
          goToNode(0);
        }
      }
    };

    if ($("share-poster-close")) $("share-poster-close").onclick = closeSharePosterModal;
    if ($("share-poster-modal")) {
      $("share-poster-modal").onclick = (e) => {
        if (e.target === $("share-poster-modal")) closeSharePosterModal();
      };
    }
    if ($("btn-poster-download")) {
      $("btn-poster-download").onclick = () => {
        if (!latestPosterDataUrl || !CH) return;
        const a = document.createElement("a");
        a.href = latestPosterDataUrl;
        a.download = `dramaread-${CH.id}-poster.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        showFactToast("海报已保存", `已导出 ${CH.shortLabel}精装竖版海报（900×1600 PNG）。`);
      };
    }
    if ($("btn-poster-share")) {
      $("btn-poster-share").onclick = async () => {
        if (!latestPosterDataUrl || !CH || !navigator.share) return;
        try {
          const blob = await (await fetch(latestPosterDataUrl)).blob();
          const file = new File([blob], `dramaread-${CH.id}-poster.png`, { type: "image/png" });
          const shareText = `我正在用「剧读 DramaRead」无删节剧读《基督山伯爵》${CH.shortLabel}：${CH.endingTitle || CH.title}`;
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ title: `剧读 · ${CH.fullTitle}`, text: shareText, files: [file] });
          } else {
            await navigator.share({ title: `剧读 · ${CH.fullTitle}`, text: shareText, url: location.href });
          }
        } catch (e) {}
      };
    }
    if ($("btn-poster-copy")) {
      $("btn-poster-copy").onclick = async () => {
        if (!CH) return;
        const pct = Math.round((State.coveredFacts.size / CH.FACT_MANIFEST.length) * 100);
        const txt = `我正在用「剧读 DramaRead」零删减剧读《基督山伯爵》${CH.shortLabel}《${CH.title}》\n${CH.endingQuote || ""}\n原著吸收度 ${pct}% · ${State.deductionSolved ? "已破获本章暗流推理" : "正在探索暗流线索"}\n👉 https://sung1011.github.io/drama_read/`;
        try {
          await navigator.clipboard.writeText(txt);
          showFactToast("已复制分享文案", "可直接粘贴至朋友圈、小红书或聊天分享。");
        } catch (e) {
          showFactToast("复制提示", "请长按保存海报图片并分享链接。");
        }
      };
    }

    window.addEventListener("keydown", (e) => {
      if (!State.started) return;
      if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "SELECT")) return;
      if (e.code === "Escape") {
        const posterModal = $("share-poster-modal");
        if (posterModal && !posterModal.classList.contains("hidden")) { closeSharePosterModal(); return; }
        if (State.activeCallback) { closeCallbackPopover(); return; }
        if (State.activePopoverEntity) { closeEntityPopover(); return; }
        if (State.activeDrawer) { closeDrawer(); return; }
        if (State.subtextOpen) { toggleSubtextPanel(false); return; }
      }
      if (State.activeDrawer || State.activePopoverEntity || State.activeCallback) return;
      if (e.code === "Space") { e.preventDefault(); $("btn-autoplay").click(); }
      else if (e.code === "KeyR") { e.preventDefault(); replayCurrentBeat(); }
      else if (e.code === "ArrowRight" && !State.pausedByOverlay) advanceStep();
      else if (e.code === "ArrowLeft") $("btn-prev").click();
    });

    document.addEventListener("dblclick", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      e.preventDefault();
    }, { passive: false });

    window.addEventListener("resize", () => syncSpotlightLayerRect());
    const panCanvas = $("stage-pan-canvas");
    if (panCanvas && typeof ResizeObserver !== "undefined") {
      try {
        new ResizeObserver(() => syncSpotlightLayerRect()).observe(panCanvas);
      } catch (e) {}
    }
  }

  function isBlockingPaused() {
    return State.pausedByOverlay || !!State.activeDrawer || !!State.activePopoverEntity || !!State.activeCallback || State.subtextOpen;
  }

  function replayCurrentBeat() {
    if (!CH) return;
    if (!SoundEngine.enabled) {
      SoundEngine.enabled = true;
      updateAudioButton();
      SoundEngine.startAmbient();
    }
    const text = getCurrentText();
    const sp = getCurrentSpeaker();
    const clip = getCurrentAudioClip();
    if (!text) return;
    clearAutoTimer();
    if (State.autoPlay && !isBlockingPaused()) {
      scheduleAutoAdvance(text, sp, clip);
    } else {
      SoundEngine.speak(text, sp, State.speed, null, true, clip);
    }
  }

  function updateSpeedButton() {
    const btn = $("btn-speed-cycle");
    if (btn) btn.textContent = State.speed === 1 ? "1.0x" : `${State.speed}x`;
  }

  function startExperience(withAudio, startIdx = 0) {
    State.started = true;
    readingTimerLastTs = Date.now();
    SoundEngine.enabled = withAudio;
    updateAudioButton();
    updateAutoplayButton();
    updateSpeedButton();
    if (withAudio) {
      SoundEngine.startAmbient();
      SoundEngine.playChime("brass");
    }
    const curtain = $("curtain-screen");
    curtain.style.opacity = "0";
    setTimeout(() => curtain.classList.add("hidden"), 520);
    goToNode(startIdx);
  }

  function updateAudioButton() {
    const toggleBtn = $("btn-audio-toggle");
    if (toggleBtn) {
      toggleBtn.innerHTML = SoundEngine.enabled
        ? `${UI_ICONS.soundOn}<span>${escapeHtml(SoundEngine.getAmbientLabel())}</span>`
        : `${UI_ICONS.soundOff}<span>已静音</span>`;
    }
    if ($("btn-audio-mobile")) {
      $("btn-audio-mobile").innerHTML = SoundEngine.enabled ? UI_ICONS.soundOn : UI_ICONS.soundOff;
    }
  }

  function updateAutoplayButton() {
    const iconEl = $("autoplay-icon");
    const labelEl = $("autoplay-label");
    if (!iconEl || !labelEl) return;
    if (State.autoPlay) {
      if (State.activePopoverEntity) {
        iconEl.innerHTML = UI_ICONS.pin;
        labelEl.textContent = "词条暂停";
      } else if (State.activeCallback) {
        iconEl.innerHTML = UI_ICONS.star;
        labelEl.textContent = "伏笔暂停";
      } else if (State.subtextOpen) {
        iconEl.innerHTML = UI_ICONS.eye;
        labelEl.textContent = "潜台词暂停";
      } else if (State.pausedByOverlay) {
        iconEl.innerHTML = UI_ICONS.clock;
        labelEl.textContent = "等待交互";
      } else {
        iconEl.innerHTML = UI_ICONS.pause;
        labelEl.textContent = "追番中";
      }
    } else {
      iconEl.innerHTML = UI_ICONS.play;
      labelEl.textContent = "已暂停";
    }
  }

  function clearAutoTimer() {
    State.playSeq++;
    if (State.autoTimer) { clearTimeout(State.autoTimer); State.autoTimer = null; }
    if (State.watchdogTimer) { clearTimeout(State.watchdogTimer); State.watchdogTimer = null; }
    if (State.autoRaf) { cancelAnimationFrame(State.autoRaf); State.autoRaf = null; }
    $("autoplay-bar").style.width = "0%";
  }

  function getCurrentText() {
    if (State.inEcho) return State.echoQueue[State.echoStep]?.text || "";
    return CH.SCRIPT[State.idx]?.text || "";
  }
  function getCurrentSpeaker() {
    if (State.inEcho) return State.echoQueue[State.echoStep]?.speaker || "narrator";
    return CH.SCRIPT[State.idx]?.speaker || "narrator";
  }
  function resolveNodeAudioClip(node) {
    if (!node) return null;
    if (node.audioClip) return node.audioClip;
    if (CH && CH.AUDIO_CLIPS && node.id && CH.AUDIO_CLIPS[node.id]) return CH.AUDIO_CLIPS[node.id];
    return null;
  }

  function resolveEchoAudioClip(baseNode, optIdx, echoStep) {
    const beat = State.echoQueue[echoStep];
    if (beat?.audioClip) return beat.audioClip;
    if (CH && CH.AUDIO_CLIPS && baseNode?.id) {
      const key = `${baseNode.id}__e${optIdx}_${echoStep}`;
      if (CH.AUDIO_CLIPS[key]) return CH.AUDIO_CLIPS[key];
    }
    return null;
  }

  function getCurrentAudioClip() {
    if (State.inEcho) return resolveEchoAudioClip(CH.SCRIPT[State.idx], State.echoOptIdx || 0, State.echoStep);
    return resolveNodeAudioClip(CH.SCRIPT[State.idx]);
  }

  function preloadUpcomingAudio(index) {
    if (!CH || !SoundEngine.enabled || !SoundEngine.useOfflineAudio) return;
    for (let offset = 1; offset <= 2; offset++) {
      const nextNode = CH.SCRIPT[index + offset];
      if (!nextNode) break;
      const clip = resolveNodeAudioClip(nextNode);
      if (clip) SoundEngine.preloadClip(clip);
    }
  }

  function scheduleAutoAdvance(text, speakerKey, audioClipUrl = null) {
    clearAutoTimer();
    if (!State.autoPlay || isBlockingPaused()) return;

    const mySeq = State.playSeq;
    const guardOk = () => mySeq === State.playSeq && State.autoPlay && !isBlockingPaused();
    const prof = CH.SPEAKERS[speakerKey] || CH.SPEAKERS.narrator;
    const effRate = Math.min(1.55, Math.max(0.72, (prof.defaultRate || 0.96) * State.speed));

    const silentMs = Math.min(15000, Math.max(3200, Math.round((text.length * 165 + 1400) / State.speed)));
    const voiceEstMs = Math.max(3200, Math.round((text.length * 255 + 1800) / effRate));
    State.autoStartTs = performance.now();

    let speechStarted = false;
    let settled = false;

    const finishAndAdvance = (delayMs = 650) => {
      if (settled || !guardOk()) return;
      settled = true;
      if (State.autoRaf) { cancelAnimationFrame(State.autoRaf); State.autoRaf = null; }
      if (State.watchdogTimer) { clearTimeout(State.watchdogTimer); State.watchdogTimer = null; }
      $("autoplay-bar").style.width = "100%";
      State.autoTimer = setTimeout(() => {
        State.autoTimer = null;
        if (guardOk()) advanceStep();
      }, delayMs);
    };

    const spoke = SoundEngine.speak(
      text,
      speakerKey,
      State.speed,
      (reason) => {
        if (!guardOk()) return;
        if (reason === "ended") {
          finishAndAdvance(650);
        } else {
          // Real TTS error (not cancel): honor readable silent pace
          const elapsed = performance.now() - State.autoStartTs;
          const remain = Math.max(1200, Math.round(silentMs - elapsed));
          finishAndAdvance(remain);
        }
      },
      false,
      audioClipUrl,
      () => {
        if (mySeq === State.playSeq) speechStarted = true;
      }
    );

    if (!spoke) {
      // Silent mode: smooth reading timer 0% -> 100%
      const tickSilent = (now) => {
        if (!guardOk() || settled) return;
        const pct = Math.min(100, ((now - State.autoStartTs) / silentMs) * 100);
        $("autoplay-bar").style.width = pct + "%";
        if (pct < 100) State.autoRaf = requestAnimationFrame(tickSilent);
      };
      State.autoRaf = requestAnimationFrame(tickSilent);
      State.autoTimer = setTimeout(() => {
        State.autoTimer = null;
        if (guardOk()) advanceStep();
      }, silentMs);
      return;
    }

    // Voice mode: speech is the single source of truth — bar animates up to 92% while waiting
    // for the final syllable to complete, NEVER prematurely cutting off active speech.
    const tickVoice = (now) => {
      if (!guardOk() || settled) return;
      const pct = Math.min(92, ((now - State.autoStartTs) / voiceEstMs) * 92);
      $("autoplay-bar").style.width = pct + "%";
      if (pct < 92) State.autoRaf = requestAnimationFrame(tickVoice);
    };
    State.autoRaf = requestAnimationFrame(tickVoice);

    // Safety watchdog: ONLY recovers if browser TTS fails to start at all or drops onend after stopping
    const hardCeilingMs = Math.max(45000, Math.round(voiceEstMs * 3.5));
    let silentPolls = 0;
    const checkStall = () => {
      if (settled || !guardOk()) return;
      const elapsed = performance.now() - State.autoStartTs;
      const synthActive = !!(
        SoundEngine.activeAudioEl ||
        SoundEngine.speakDelayTimer ||
        ("speechSynthesis" in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending))
      );

      if (synthActive) {
        silentPolls = 0;
      } else {
        silentPolls++;
      }

      // Case 1: TTS never started within 6s (e.g. blocked/unavailable voice) -> fall back to reading pace
      if (!speechStarted && !synthActive && elapsed >= 6000) {
        const remain = Math.max(800, Math.round(silentMs - elapsed));
        finishAndAdvance(remain);
        return;
      }

      // Case 2: Speech started, exceeded 85% of estimated speech duration, AND remained silent for 3 consecutive polls (4.5s)
      if (speechStarted && !synthActive && silentPolls >= 3 && elapsed >= Math.round(voiceEstMs * 0.85)) {
        finishAndAdvance(650);
        return;
      }

      // Case 3: Still actively speaking -> NEVER cut it off unless exceeding extreme deadman ceiling
      if (elapsed >= hardCeilingMs) {
        SoundEngine.stopSpeech();
        finishAndAdvance(400);
        return;
      }

      State.watchdogTimer = setTimeout(checkStall, 1500);
    };
    State.watchdogTimer = setTimeout(checkStall, 6000);
  }

  /* ---------- Inline Entity Popover ---------- */
  function getSpoilerSafeBio(ent, curAct) {
    let chosen = ent.bioByAct[0];
    for (const snap of ent.bioByAct) {
      if (curAct >= snap.minAct) chosen = snap;
    }
    return chosen;
  }

  function openEntityPopover(entityId) {
    const ent = CH.ENTITIES[entityId];
    if (!ent) return;

    clearAutoTimer();
    SoundEngine.stopSpeech();
    State.activePopoverEntity = entityId;
    updateAutoplayButton();

    const curAct = CH.SCRIPT[State.idx]?.act || 1;
    const snap = getSpoilerSafeBio(ent, curAct);

    const mediaEl = $("ep-media");
    if (ent.portrait && CH.ASSETS[ent.portrait]) {
      mediaEl.innerHTML = `<img src="${CH.ASSETS[ent.portrait]}" alt="${ent.name}" class="ep-avatar" />`;
    } else {
      mediaEl.innerHTML = `<div class="ep-badge-box">${ent.badge || "📜"}</div>`;
    }

    $("ep-name").textContent = ent.name;
    $("ep-en").textContent = ent.en;
    $("ep-tier").textContent = ent.tier;
    $("ep-meta").textContent = ent.meta;
    $("ep-spoiler-lock").textContent = `🛡 锚定${CH.shortLabel}第${curAct}幕 · 零剧透`;
    $("ep-bio").textContent = snap.bio;
    $("ep-relation").textContent = "当前局势关联：" + snap.rel;

    const emoWrap = $("ep-emotions-wrap");
    const emos = CH.emotionSets?.[entityId];
    if (emoWrap && emos && emos.length) {
      emoWrap.innerHTML = `
        <div class="ep-emo-title">情绪图鉴预览</div>
        <div class="ep-emo-grid" style="grid-template-columns:repeat(${emos.length}, minmax(0, 1fr));">
          ${emos.map(([ek, label]) => `
            <div class="ep-emo-tile">
              <img src="${CH.ASSETS[entityId + '_' + ek]}" alt="${ent.name}-${label}" loading="lazy" />
              <span>${label}</span>
            </div>
          `).join("")}
        </div>
      `;
      emoWrap.classList.remove("hidden");
    } else if (emoWrap) {
      emoWrap.innerHTML = "";
      emoWrap.classList.add("hidden");
    }

    $("entity-popover-wrap").classList.remove("hidden");
  }

  function closeEntityPopover(skipResume = false) {
    State.activePopoverEntity = null;
    $("entity-popover-wrap").classList.add("hidden");
    updateAutoplayButton();
    if (!skipResume && State.autoPlay && !isBlockingPaused() && State.started) {
      scheduleAutoAdvance(getCurrentText(), getCurrentSpeaker(), getCurrentAudioClip());
    }
  }

  /* ---------- Unified Brass Spotlight Pulse Engine (3:4 Master Plate) ---------- */
  function getCameraDefaultObjPos() {
    return { x: 50, y: 50 };
  }

  function syncSpotlightLayerRect() {
    const canvas = $("stage-pan-canvas");
    const layer = $("spotlight-layer");
    const hotspotLayer = $("hotspot-layer");
    const img = $("stage-img");
    if (!canvas || !layer || !img) return;

    const isInspecting = !!($("stage-frame") && $("stage-frame").classList.contains("is-inspecting"));
    const isMobilePortrait = !!(
      window.matchMedia &&
      window.matchMedia("(max-width: 820px), (orientation: portrait) and (max-width: 1024px)").matches
    );
    const objX = (!isInspecting && isMobilePortrait) ? State.stageObjPos.x : 50;
    const objY = (!isInspecting && isMobilePortrait) ? State.stageObjPos.y : 50;

    if (img.style && typeof img.style.setProperty === "function") {
      img.style.setProperty("--stage-obj-x", `${objX}%`);
      img.style.setProperty("--stage-obj-y", `${objY}%`);
    }

    const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : null;
    if (!rect || rect.width <= 0 || rect.height <= 0) return;

    const W = rect.width;
    const H = rect.height;
    const natR = 3 / 4;
    const boxR = W / H;

    let rendW = W;
    let rendH = H;
    let left = 0;
    let top = 0;

    if (boxR < natR) {
      rendH = H;
      rendW = H * natR;
      left = (W - rendW) * (objX / 100);
    } else {
      rendW = W;
      rendH = W / natR;
      top = (H - rendH) * (objY / 100);
    }

    const applyBox = (el) => {
      if (!el) return;
      el.style.left = `${left.toFixed(1)}px`;
      el.style.top = `${top.toFixed(1)}px`;
      el.style.width = `${rendW.toFixed(1)}px`;
      el.style.height = `${rendH.toFixed(1)}px`;
    };
    applyBox(layer);
    applyBox(hotspotLayer);
  }

  function clearSpotlights() {
    lastSpotlightIds = [];
    const layer = $("spotlight-layer");
    if (layer) layer.innerHTML = "";
  }

  function resolveStageSpotlights(stageKey, speakerKey, text, node = null) {
    const cfg = CH.STAGE_ANCHORS && CH.STAGE_ANCHORS[stageKey];
    if (!cfg) return [];

    const results = [];
    const seen = new Set();
    const addTarget = (item) => {
      if (!item || seen.has(item.id) || results.length >= 2) return;
      for (const ex of results) {
        if (Math.hypot(ex.x - item.x, ex.y - item.y) < 13) return;
      }
      seen.add(item.id);
      results.push(item);
    };

    if (node && Array.isArray(node.spotlights)) {
      for (const sid of node.spotlights) {
        if (cfg.chars && cfg.chars[sid]) {
          addTarget({ ...cfg.chars[sid], id: `char_${sid}`, kind: "char" });
        } else {
          const prop = (cfg.props || []).find(p => p.id === sid);
          if (prop) addTarget({ ...prop, id: `prop_${prop.id}`, kind: "prop" });
        }
      }
      return results;
    }

    // 1. Active speaker standing in the scene gets primary golden spotlight
    if (speakerKey && speakerKey !== "narrator" && cfg.chars && cfg.chars[speakerKey]) {
      addTarget({ ...cfg.chars[speakerKey], id: `char_${speakerKey}`, kind: "char" });
    }

    // 2. Mentioned scenery / landmarks / objects in the dialogue or narration
    const safeText = text || "";
    const propHits = [];
    for (const p of (cfg.props || [])) {
      let bestIdx = Infinity;
      for (const kw of (p.keywords || [])) {
        const pos = safeText.indexOf(kw);
        if (pos !== -1 && pos < bestIdx) bestIdx = pos;
      }
      if (bestIdx < Infinity) propHits.push({ pos: bestIdx, prop: p });
    }
    propHits.sort((a, b) => a.pos - b.pos);
    for (const hit of propHits) {
      addTarget({ ...hit.prop, id: `prop_${hit.prop.id}`, kind: "prop" });
    }

    // 3. Narrator beats (or off-stage speakers) referencing visible characters on stage
    if (speakerKey === "narrator" || results.length === 0) {
      const charHits = [];
      for (const [ckey, cobj] of Object.entries(cfg.chars || {})) {
        let bestIdx = Infinity;
        for (const al of (cobj.aliases || [])) {
          const pos = safeText.indexOf(al);
          if (pos !== -1 && pos < bestIdx) bestIdx = pos;
        }
        if (bestIdx < Infinity) charHits.push({ pos: bestIdx, key: ckey, obj: cobj });
      }
      charHits.sort((a, b) => a.pos - b.pos);
      for (const hit of charHits) {
        addTarget({ ...hit.obj, id: `char_${hit.key}`, kind: "char" });
      }
    }

    return results;
  }

  function renderStageSpotlights(stageKey, camClass, speakerKey, text, node = null, stageChanged = false) {
    const layer = $("spotlight-layer");
    const rig = $("spotlight-rig");
    const cam = camClass || "cam-wide";
    if (rig) rig.className = `spotlight-rig ${cam}`;

    if (node && node.type === "INSPECT") {
      clearSpotlights();
      State.stageObjPos = getCameraDefaultObjPos(cam);
      syncSpotlightLayerRect();
      return;
    }

    const targets = resolveStageSpotlights(stageKey, speakerKey, text, node);

    // Gentle 3:4 focal bias (keeps full vertical composition visible, nudges softly if viewport crops top/bottom)
    if (targets.length > 0) {
      const avgX = targets.length === 2 ? Math.round((targets[0].x + targets[1].x) / 2) : targets[0].x;
      const avgY = targets.length === 2 ? Math.round((targets[0].y + targets[1].y) / 2) : targets[0].y;
      State.stageObjPos = {
        x: Math.min(82, Math.max(18, Math.round(avgX))),
        y: Math.min(84, Math.max(16, Math.round(avgY)))
      };
    } else {
      State.stageObjPos = getCameraDefaultObjPos();
    }

    syncSpotlightLayerRect();
    if (!layer) return;

    if (!targets.length) {
      clearSpotlights();
      return;
    }

    const prevIds = stageChanged ? [] : lastSpotlightIds;
    lastSpotlightIds = targets.map(t => t.id);

    // Re-create spotlight elements cleanly so the 3-flash pulse restarts sharply on each beat
    layer.innerHTML = "";

    const veil = document.createElement("div");
    veil.className = "spot-veil";
    if (targets.length === 1) {
      const t = targets[0];
      const rx = Math.max(Math.round(t.w * 0.92), 18);
      const ry = Math.max(Math.round(t.h * 0.92), 22);
      veil.style.background = `radial-gradient(ellipse ${rx}% ${ry}% at ${t.x}% ${t.y}%, rgba(255, 230, 170, 0.12) 0%, rgba(255, 220, 152, 0.04) 44%, rgba(9, 7, 6, 0.34) 76%, rgba(9, 7, 6, 0.50) 100%)`;
    } else {
      veil.style.background = "radial-gradient(ellipse at center, rgba(12, 9, 8, 0.04) 28%, rgba(9, 7, 6, 0.28) 100%)";
    }
    layer.appendChild(veil);

    for (const t of targets) {
      const el = document.createElement("div");
      const isContinue = !stageChanged && prevIds.includes(t.id);
      const cls = ["spot-target", t.kind === "prop" ? "spot-prop" : "spot-char"];
      if (isContinue) cls.push("spot-continue");
      if (t.y - t.h / 2 < 14) cls.push("spot-tag-below");
      if (t.x < 16) cls.push("spot-tag-left");
      else if (t.x > 84) cls.push("spot-tag-right");

      el.className = cls.join(" ");
      el.setAttribute("data-spot-id", t.id);
      el.style.left = `${t.x}%`;
      el.style.top = `${t.y}%`;
      el.style.width = `${t.w}%`;
      el.style.height = `${t.h}%`;

      const icon = t.kind === "char" ? UI_ICONS.star : UI_ICONS.diamond;
      el.innerHTML = `
        <div class="spot-glow"></div>
        <div class="spot-corners" aria-hidden="true">
          <span class="spot-corner tl"></span>
          <span class="spot-corner tr"></span>
          <span class="spot-corner bl"></span>
          <span class="spot-corner br"></span>
        </div>
        <div class="spot-tag">${icon}<span>${escapeHtml(t.label)}</span></div>
      `;
      layer.appendChild(el);
    }
  }

  /* ---------- Desktop Hardcover Folio Context Card ---------- */
  function renderFolioContext(node, activeSpeakerKey) {
    const excerptEl = $("folio-ctx-excerpt");
    const castEl = $("folio-ctx-cast");
    if (!excerptEl || !castEl || !node) return;

    const sections = CH.SOURCE_SECTIONS || [];
    const sec = sections[node.sourceIdx] || sections.find(s => s.act === node.act) || sections[0];
    if (sec) {
      const cleanCn = (sec.cn || sec.zh || "").replace(/\s+/g, " ").trim();
      excerptEl.textContent = `【${sec.title}】${cleanCn}`;
    } else {
      excerptEl.textContent = "";
    }

    const activeEntId = CH.SPEAKERS?.[activeSpeakerKey]?.entityId || activeSpeakerKey;
    const castEntries = Object.entries(CH.ENTITIES || {}).filter(([entId, ent]) =>
      ent.kind === "char" &&
      ent.portrait &&
      CH.ASSETS[ent.portrait] &&
      (State.unlockedChars.has(entId) || entId === activeEntId)
    );
    castEl.innerHTML = "";
    castEntries.forEach(([entId, ent]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `folio-cast-chip${entId === activeEntId ? " active" : ""}`;
      btn.title = `点击查看「${ent.name}」零剧透简介`;
      btn.innerHTML = `<img src="${CH.ASSETS[ent.portrait]}" alt="${escapeHtml(ent.name)}" /><span>${escapeHtml(ent.name)}</span>`;
      btn.onclick = () => openEntityPopover(entId);
      castEl.appendChild(btn);
    });
  }

  const SPEAKER_COLOR_FALLBACK = {
    narrator: "#c8a256",
    edmond: "#d95b5b",
    morrel: "#d9a452",
    danglars: "#6b9e8d",
    father: "#c7b292",
    caderousse: "#d48a42",
    mercedes: "#3ba89c",
    fernand: "#a8425c",
    commissary: "#7e8ea8",
    villefort: "#5c7ca8",
    renee: "#d69eb8",
    marquise: "#9c5578",
    marquis: "#c9a86a",
    salvieux: "#a0895c",
    gendarme: "#6d88a8",
    jailer: "#8f816d",
    louis18: "#3e64a8",
    blacas: "#8a4b68",
    dandre: "#6b737d",
    noirtier: "#4a5d78",
    germain: "#8a8578",
    inspector: "#5c6d82",
    governor: "#7d684c",
    faria: "#b89658",
    governor2: "#4f6d8c",
    doctor: "#6e7d63",
    gravedigger1: "#8a6d4b",
    gravedigger2: "#6e7a64",
    jacopo: "#d48a4c",
    patron: "#5c8791",
    pharaon_sailor: "#6b8e9b",
    abbe: "#8b9bb4",
    carconte: "#9c7a6b",
    englishman: "#4f7ca8",
    mayor: "#9a8a74",
    julie: "#d89aa6",
    emmanuel: "#6d96ba",
    cocles: "#a8987a",
    penelon: "#b87a4b",
    maximilian: "#4d78a8",
    mme_morrel: "#8f8394",
    messenger: "#7e8a97",
    unknown: "#4f7ca8",
    franz: "#5c8c72",
    gaetano: "#c78b4a",
    sinbad: "#c95a52",
    albert: "#6d96ba",
    pastrini: "#b88b5a"
  };

  function getSpeakerAccentColor(speakerKey) {
    const sp = CH?.SPEAKERS?.[speakerKey];
    return sp?.ringColor || SPEAKER_COLOR_FALLBACK[speakerKey] || "#c8a256";
  }

  function renderDialogueBacklog(currentIndex) {
    const listEl = $("dialogue-backlog-list");
    const countEl = $("ft-backlog-count");
    if (!listEl || !CH) return;
    const recent = [];
    for (let i = currentIndex - 1; i >= 0 && recent.length < 3; i--) {
      const b = CH.SCRIPT[i];
      if (!b || !b.text) continue;
      recent.push({ idx: i, node: b });
    }
    if (countEl) countEl.textContent = `(${recent.length})`;
    listEl.innerHTML = "";
    if (!recent.length) {
      listEl.innerHTML = `<div class="backlog-empty">追番推进后，这里会保留近 3 拍台词流；分神时点击任意前文即可回跳重听。</div>`;
      return;
    }
    const opacities = [0.92, 0.72, 0.54];
    recent.forEach(({ idx, node }, pos) => {
      const sp = CH.SPEAKERS?.[node.speaker] || CH.SPEAKERS?.narrator || { name: "旁白" };
      const shortName = (sp.name || "旁白").split("·")[0];
      const color = getSpeakerAccentColor(node.speaker);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "backlog-item";
      btn.style.opacity = String(opacities[pos] ?? 0.5);
      btn.style.setProperty("--sp-color", color);
      btn.title = `点击回跳至第 ${idx + 1} 拍并重听`;
      btn.innerHTML = `
        <span class="backlog-sp font-serif-cn">${escapeHtml(shortName)}</span>
        <span class="backlog-txt">${escapeHtml(node.text)}</span>
        <span class="backlog-replay" aria-hidden="true">${UI_ICONS.replay}</span>
      `;
      btn.onclick = () => goToNode(idx, true);
      listEl.appendChild(btn);
    });
  }

  /* ---------- v2.7 Beat Extras: SUBTEXT_REVEAL & CALLBACK_TOAST ---------- */
  function toggleSubtextPanel(open) {
    const panel = $("subtext-panel");
    const btn = $("btn-subtext-toggle");
    if (!panel || !btn) return;
    State.subtextOpen = !!open;
    panel.classList.toggle("hidden", !State.subtextOpen);
    btn.classList.toggle("active", State.subtextOpen);
    btn.setAttribute("aria-expanded", State.subtextOpen ? "true" : "false");
    updateAutoplayButton();
    if (State.subtextOpen) {
      clearAutoTimer();
      if (SoundEngine.enabled) SoundEngine.playChime("echo");
    } else if (State.autoPlay && !isBlockingPaused() && State.started) {
      scheduleAutoAdvance(getCurrentText(), getCurrentSpeaker(), getCurrentAudioClip());
    }
  }

  function renderBeatExtras(node, fromBack = false) {
    const wrap = $("beat-extras");
    const subBtn = $("btn-subtext-toggle");
    const subPanel = $("subtext-panel");
    const cbBtn = $("btn-callback-open");
    if (!wrap || !subBtn || !subPanel || !cbBtn) return;

    State.subtextOpen = false;
    subPanel.classList.add("hidden");
    subBtn.classList.remove("active");
    subBtn.setAttribute("aria-expanded", "false");

    const hasSubtext = !!(node && node.subtext && node.subtext.text);
    const hasCallback = !!(node && node.callback && node.callback.title);

    if (!hasSubtext && !hasCallback) {
      wrap.classList.add("hidden");
      subBtn.classList.add("hidden");
      cbBtn.classList.add("hidden");
      return;
    }

    wrap.classList.remove("hidden");

    if (hasSubtext) {
      $("subtext-btn-label").textContent = node.subtext.label || "掀开面具 · 查看原著潜台词";
      $("subtext-panel-title").textContent = node.subtext.title || node.subtext.label || "原著潜台词透视";
      $("subtext-panel-body").textContent = node.subtext.text;
      subBtn.classList.remove("hidden");
    } else {
      subBtn.classList.add("hidden");
    }

    if (hasCallback) {
      const cb = node.callback;
      const fromText = cb.fromLabel ? `${cb.fromLabel} · ` : "";
      $("callback-btn-label").textContent = `伏笔回收 · ${fromText}${cb.title}`;
      cbBtn.classList.remove("hidden");
      if (!fromBack && window.innerWidth > 820) {
        showFactToast(`跨章伏笔回收 · ${cb.fromLabel || "前文呼应"}`, cb.title, true);
      }
    } else {
      cbBtn.classList.add("hidden");
    }
  }

  function openCallbackPopover(cb) {
    if (!cb || !$("callback-popover-wrap")) return;
    clearAutoTimer();
    SoundEngine.stopSpeech();
    if (State.activePopoverEntity) closeEntityPopover(true);
    State.activeCallback = cb;
    updateAutoplayButton();

    $("cb-title").textContent = cb.title || "跨章伏笔回收";
    $("cb-from").textContent = cb.fromLabel || "前章回响";
    $("cb-quote").textContent = cb.quote || "";
    $("cb-quote").classList.toggle("hidden", !cb.quote);
    $("cb-note").textContent = cb.note || "";
    if (SoundEngine.enabled) SoundEngine.playChime("brass");
    $("callback-popover-wrap").classList.remove("hidden");
  }

  function closeCallbackPopover(skipResume = false) {
    State.activeCallback = null;
    if ($("callback-popover-wrap")) $("callback-popover-wrap").classList.add("hidden");
    updateAutoplayButton();
    if (!skipResume && State.autoPlay && !isBlockingPaused() && State.started) {
      scheduleAutoAdvance(getCurrentText(), getCurrentSpeaker(), getCurrentAudioClip());
    }
  }

  /* ---------- Stage & Dialogue Rendering ---------- */
  function goToNode(index, fromBack = false) {
    clearAutoTimer();
    clearOverlayTimer();
    SoundEngine.stopSpeech();
    hideInspectUI();
    hideDocumentInspect();
    hideRitualOverlay();
    if (State.activePopoverEntity) closeEntityPopover(true);
    if (State.activeCallback) closeCallbackPopover(true);
    $("interactive-overlay").classList.add("hidden");
    $("ending-overlay").classList.add("hidden");
    State.inEcho = false;
    $("stage-img").classList.remove("stage-echo");
    $("echo-banner").classList.add("hidden");

    if (index >= CH.SCRIPT.length) { showChapterComplete(); return; }

    State.idx = index;
    if (index > State.maxReachedIdx) State.maxReachedIdx = index;
    const node = CH.SCRIPT[index];

    if (node.stage) SoundEngine.setAmbientScene(node.stage);

    if (node.act > State.maxUnlockedAct) State.maxUnlockedAct = node.act;
    renderActPips();
    renderDialogueBacklog(index);

    const tcStrip = $("timecut-strip");
    if (tcStrip) {
      if (node.timeCut && node.timeCut.label) {
        $("timecut-label").textContent = node.timeCut.label;
        $("timecut-note").textContent = node.timeCut.note || "";
        tcStrip.classList.remove("hidden");
      } else {
        tcStrip.classList.add("hidden");
      }
    }

    $("hdr-location").textContent = node.location || "";
    const povEl = $("hdr-pov");
    const povText = node.pov || "";
    povEl.textContent = povText;
    povEl.className = "pov-badge" + (povText.includes("暗流") ? " pov-shadow" : povText.includes("回忆") ? " pov-memory" : "");

    const actObj = CH.ACTS.find(a => a.id === node.act);
    if (actObj) {
      $("act-banner-sub").textContent = `${CH.shortLabel} · 第${actObj.id}/${CH.ACTS.length}幕`;
      $("act-banner-title").textContent = actObj.title;
      if (lastActId !== node.act) {
        lastActId = node.act;
        if (!fromBack) SoundEngine.playChime(node.act >= CH.ACTS.length - 1 ? "ominous" : "brass");
      }
    }

    const img = $("stage-img");
    const camClass = node.cam || "cam-wide";
    const targetSrc = CH.ASSETS[node.stage] || "";
    const ambImg = $("theater-ambient-bg");
    if (ambImg && targetSrc && ambImg.dataset.ambSrc !== targetSrc) {
      ambImg.dataset.ambSrc = targetSrc;
      ambImg.src = targetSrc;
    }
    const stageKey = `${CH.id}:${node.stage}`;
    const isAlreadyShown =
      lastStageKey === stageKey &&
      img.dataset.stageSrc === targetSrc &&
      img.complete &&
      img.naturalWidth > 0;

    img.className = camClass;
    if ($("spotlight-rig")) $("spotlight-rig").className = `spotlight-rig ${camClass}`;

    if (!isAlreadyShown) {
      const swapToken = ++stageSwapToken;
      const chapterSwitched = lastRenderedChapterId !== CH.id;
      lastRenderedChapterId = CH.id;
      lastStageKey = null;
      img.style.opacity = chapterSwitched ? "0" : "0.25";
      clearSpotlights();

      const commitStage = () => {
        if (swapToken !== stageSwapToken) return;
        let applied = false;
        const applyReady = () => {
          if (applied || swapToken !== stageSwapToken) return;
          applied = true;
          lastStageKey = stageKey;
          img.dataset.stageSrc = targetSrc;
          img.style.opacity = "1";
          const curNode = CH && CH.SCRIPT[State.idx];
          if (curNode && curNode.stage === node.stage) {
            renderStageSpotlights(curNode.stage, curNode.cam || "cam-wide", curNode.speaker, curNode.text, curNode, true);
          }
        };

        img.onload = applyReady;
        img.onerror = () => {
          if (swapToken !== stageSwapToken) return;
          img.style.opacity = "1";
        };

        if (img.getAttribute("src") === targetSrc && img.complete && img.naturalWidth > 0) {
          applyReady();
        } else {
          img.src = targetSrc;
          if (img.complete && img.naturalWidth > 0) {
            applyReady();
          }
        }
      };

      const waitDecode = Promise.race([
        preloadImage(targetSrc, "high"),
        new Promise(resolve => setTimeout(resolve, chapterSwitched ? 220 : 500))
      ]);
      const waitFade = new Promise(resolve => setTimeout(resolve, chapterSwitched ? 40 : 110));
      Promise.all([waitDecode, waitFade]).then(commitStage);
    } else {
      renderStageSpotlights(node.stage, camClass, node.speaker, node.text, node, false);
    }

    let dossierNotified = false;
    if (node.covers) node.covers.forEach(f => State.coveredFacts.add(f));
    if (node.unlockChars) node.unlockChars.forEach(c => { if (!State.unlockedChars.has(c)) { State.unlockedChars.add(c); dossierNotified = true; } });
    if (node.unlockClue && !State.unlockedClues.has(node.unlockClue)) {
      State.unlockedClues.add(node.unlockClue);
      dossierNotified = true;
      showFactToast("收录关键线索", node.unlockClue);
    }
    if (node.unlockNote && !State.unlockedNotes.has(node.unlockNote)) { State.unlockedNotes.add(node.unlockNote); dossierNotified = true; }
    if (Array.isArray(node.unlockNotes)) node.unlockNotes.forEach(n => { if (n && !State.unlockedNotes.has(n)) { State.unlockedNotes.add(n); dossierNotified = true; } });
    if (node.unlockRel && !State.unlockedRels.has(node.unlockRel)) { State.unlockedRels.add(node.unlockRel); dossierNotified = true; }
    if (dossierNotified) setDossierDot(true);
    updateCoverageUI();
    saveProgress();

    // P1: Pre-decode next 5 beats' stages & portraits to keep scene transitions flicker-free
    preloadUpcomingBeats(CH, index + 1, 5);
    // P3: Quietly prefetch next chapter when reading progress crosses 60% or penultimate act
    maybePrefetchNextChapter(CH, index);

    renderDialogue(node.speaker, node.emotion || "neutral", node.tone, node.text, `${index + 1} / ${CH.SCRIPT.length}`);
    renderBeatExtras(node, fromBack);
    renderFolioContext(node, node.speaker);

    const clipUrl = resolveNodeAudioClip(node);
    preloadUpcomingAudio(index);

    if (node.type === "BEAT") {
      if (node.ritual && !fromBack && !State.completedRituals.has(node.ritual.id || node.id)) {
        State.pausedByOverlay = true;
        updateAutoplayButton();
        if (SoundEngine.enabled) SoundEngine.speak(node.text, node.speaker, State.speed, null, false, clipUrl);
        State.overlayTimer = setTimeout(() => {
          State.overlayTimer = null;
          if (CH.SCRIPT[State.idx] === node) renderRitualOverlay(node);
        }, 420);
      } else {
        State.pausedByOverlay = false;
        updateAutoplayButton();
        if (State.autoPlay) {
          scheduleAutoAdvance(node.text, node.speaker, clipUrl);
        } else if (SoundEngine.enabled) {
          SoundEngine.speak(node.text, node.speaker, State.speed, null, false, clipUrl);
        }
      }
    } else if (node.type === "INSPECT") {
      State.pausedByOverlay = true;
      updateAutoplayButton();
      renderInspectHotspots(node);
      if (SoundEngine.enabled) SoundEngine.speak(node.text, node.speaker, State.speed, null, false, clipUrl);
    } else if (node.type === "DOCUMENT_INSPECT") {
      State.pausedByOverlay = true;
      updateAutoplayButton();
      if (SoundEngine.enabled) SoundEngine.speak(node.text, node.speaker, State.speed, null, false, clipUrl);
      State.overlayTimer = setTimeout(() => {
        State.overlayTimer = null;
        if (CH.SCRIPT[State.idx] === node) renderDocumentInspect(node);
      }, 420);
    } else if (node.type === "ECHO_CHOICE") {
      State.pausedByOverlay = true;
      updateAutoplayButton();
      if (SoundEngine.enabled) SoundEngine.speak(node.text, node.speaker, State.speed, null, false, clipUrl);
      State.overlayTimer = setTimeout(() => {
        State.overlayTimer = null;
        if (CH.SCRIPT[State.idx] === node) renderEchoChoice(node);
      }, 650);
    } else if (node.type === "DEDUCE") {
      State.pausedByOverlay = true;
      updateAutoplayButton();
      if (SoundEngine.enabled) SoundEngine.speak(node.text, node.speaker, State.speed, null, false, clipUrl);
      State.overlayTimer = setTimeout(() => {
        State.overlayTimer = null;
        if (CH.SCRIPT[State.idx] === node) renderDeduceModal(node);
      }, 650);
    }
  }

  function renderDialogue(speakerKey, emotionKey, tone, text, counterLabel) {
    const prof = CH.SPEAKERS[speakerKey] || CH.SPEAKERS.narrator;
    $("dlg-speaker").textContent = prof.name;
    $("dlg-role").textContent = prof.role;
    $("dlg-tone").textContent = tone || "";
    $("dlg-tone").classList.toggle("hidden", !tone);
    $("dlg-voice-tag").textContent = prof.tier || "";
    $("dlg-beat-idx").textContent = counterLabel;

    const accent = getSpeakerAccentColor(speakerKey);
    const swatchEl = $("dlg-speaker-swatch");
    if (swatchEl) {
      swatchEl.style.background = accent;
      swatchEl.style.boxShadow = `0 0 8px ${accent}88`;
    }

    const portraitBtn = $("dlg-portrait-btn");
    portraitBtn.className = `portrait-btn ${prof.ring || "ring-narrator"}`;
    portraitBtn.style.borderColor = "";
    portraitBtn.style.boxShadow = "";

    const pImg = $("dlg-portrait");
    const crest = $("dlg-narrator-crest");
    const emoBadge = $("dlg-emotion-badge");
    const assetKey = `${speakerKey}_${emotionKey}`;

    if (speakerKey !== "narrator" && CH.ASSETS[assetKey]) {
      if (lastPortraitKey !== assetKey) {
        pImg.classList.remove("portrait-pop");
        void pImg.offsetWidth;
        pImg.src = CH.ASSETS[assetKey];
        pImg.classList.add("portrait-pop");
        lastPortraitKey = assetKey;
      }
      pImg.classList.remove("hidden");
      crest.classList.add("hidden");
      emoBadge.textContent = CH.EMOTION_LABELS[emotionKey] || "平静";
      emoBadge.classList.remove("hidden");
    } else {
      lastPortraitKey = null;
      pImg.classList.add("hidden");
      crest.classList.remove("hidden");
      emoBadge.classList.add("hidden");
    }

    const txtEl = $("dlg-text");
    txtEl.classList.remove("line-reveal");
    void txtEl.offsetWidth;
    txtEl.innerHTML = `<span>${renderLinkedSubtitle(text)}</span>`;
    txtEl.classList.add("line-reveal");
  }

  function advanceStep() {
    if (State.inEcho) {
      State.echoStep++;
      if (State.echoStep < State.echoQueue.length) {
        playEchoBeat();
      } else {
        exitEcho();
        goToNode(State.idx + 1);
      }
      return;
    }
    goToNode(State.idx + 1);
  }

  /* ---------- Interactive Primitives ---------- */
  function setDossierDot(show) {
    $("dossier-dot").classList.toggle("hidden", !show);
    if ($("mob-dossier-dot")) $("mob-dossier-dot").classList.toggle("hidden", !show);
  }

  function renderInspectHotspots(node) {
    const layer = $("hotspot-layer");
    layer.innerHTML = "";
    layer.classList.remove("hidden");
    $("stage-frame").classList.add("is-inspecting");
    syncSpotlightLayerRect();
    $("inspect-bar").classList.remove("hidden");
    $("hotspot-card").classList.add("hidden");
    if ($("inspect-pan-hint")) $("inspect-pan-hint").classList.add("hidden");
    requestAnimationFrame(() => {
      const vp = $("stage-pan-viewport");
      if (vp && vp.scrollWidth > vp.clientWidth) {
        vp.scrollLeft = Math.round((vp.scrollWidth - vp.clientWidth) * 0.35);
      }
    });

    const updateCounter = () => {
      const done = node.hotspots.filter(h => State.visitedHotspots.has(h.id)).length;
      $("inspect-progress").textContent = `已勘查 ${done} / ${node.hotspots.length} 处原著细节`;
    };
    updateCounter();

    node.hotspots.forEach(h => {
      const pin = document.createElement("button");
      const visited = State.visitedHotspots.has(h.id);
      pin.type = "button";
      pin.className = `hotspot-pin ${visited ? "visited" : "unvisited"}`;
      pin.style.left = h.x + "%";
      pin.style.top  = h.y + "%";
      pin.innerHTML = `<span>${visited ? UI_ICONS.check : UI_ICONS.search}</span><span>${h.title.split("·")[0].trim()}</span>`;
      pin.onclick = (e) => {
        e.stopPropagation();
        State.visitedHotspots.add(h.id);
        if (h.covers) h.covers.forEach(f => State.coveredFacts.add(f));
        if (h.unlockClue) { State.unlockedClues.add(h.unlockClue); setDossierDot(true); }
        if (h.unlockNote) { State.unlockedNotes.add(h.unlockNote); setDossierDot(true); }
        updateCoverageUI();
        saveProgress();
        updateCounter();
        pin.className = "hotspot-pin visited";
        pin.innerHTML = `<span>${UI_ICONS.check}</span><span>${h.title.split("·")[0].trim()}</span>`;
        SoundEngine.playChime("brass");

        const cardEl = $("hotspot-card");
        cardEl.style.left  = h.x > 55 ? "16px" : "auto";
        cardEl.style.right = h.x > 55 ? "auto" : "16px";
        $("hc-tag").textContent = h.tag;
        $("hc-title").textContent = h.title;
        $("hc-body").textContent = h.body;
        $("hc-quote").textContent = h.quote;
        $("hc-fact-badge").textContent = "已收录原著细节";
        cardEl.classList.remove("hidden");
        if (SoundEngine.enabled) SoundEngine.speak(h.body, "narrator", State.speed);
      };
      layer.appendChild(pin);
    });
  }

  function hideInspectUI() {
    $("hotspot-layer").classList.add("hidden");
    $("stage-frame").classList.remove("is-inspecting");
    $("inspect-bar").classList.add("hidden");
    $("hotspot-card").classList.add("hidden");
    if ($("inspect-pan-hint")) $("inspect-pan-hint").classList.add("hidden");
    const vp = $("stage-pan-viewport");
    if (vp) vp.scrollLeft = 0;
  }

  /* ---------- v2.5 DOCUMENT_INSPECT Vintage Letter / Evidence Inspection ---------- */
  function renderDocumentInspect(node) {
    const doc = node?.document;
    const overlay = $("document-overlay");
    if (!doc || !overlay) return;

    const marks = doc.marks || [];
    const markMap = Object.fromEntries(marks.map(m => [m.id, m]));
    let activeMarkId = null;

    const cleanEyebrow = (doc.eyebrow || "证物亲检").replace(/^[\u2709\uFE0F\uD83D\uDCDC\uD83D\uDD0D\uD83D\uDD0E\u2726\s]+/u, "");
    $("doc-eyebrow").textContent = `ARCHIVAL EVIDENCE · ${cleanEyebrow}`;
    $("doc-title").textContent = doc.title || "";
    $("doc-subtitle").textContent = doc.subtitle || "";
    $("doc-envelope").textContent = doc.envelope || "";
    $("doc-envelope").classList.toggle("hidden", !doc.envelope);
    $("doc-dateline").textContent = doc.dateLine || "";
    $("doc-dateline").classList.toggle("hidden", !doc.dateLine);
    $("doc-salutation").textContent = doc.salutation || "";
    $("doc-salutation").classList.toggle("hidden", !doc.salutation);
    const excerptText = doc.enExcerpt || doc.frExcerpt || "";
    $("doc-fr-excerpt").textContent = excerptText;
    $("doc-fr-excerpt").classList.toggle("hidden", !excerptText);

    const sealBtn = $("doc-wax-seal");
    if (sealBtn) {
      const sealVal = doc.waxSeal !== undefined ? doc.waxSeal : doc.sealText;
      sealBtn.textContent = sealVal || "密";
      sealBtn.classList.toggle("hidden", sealVal === false);
      sealBtn.onclick = () => {
        sealBtn.classList.remove("sealed-pulse");
        void sealBtn.offsetWidth;
        sealBtn.classList.add("sealed-pulse");
        if (SoundEngine.enabled) SoundEngine.playChime("brass");
      };
    }

    const bodyEl = $("doc-body");
    bodyEl.className = "doc-body font-serif-cn" + (doc.handwritingStyle === "left-slanted" ? " left-slanted" : "");
    bodyEl.innerHTML = "";

    const inspectBox = $("doc-inspect-box");
    const progressEl = $("doc-progress");
    const continueBtn = $("doc-continue");
    continueBtn.textContent = doc.doneButtonLabel || doc.closeLabel || "折好密信 · 继续剧情";

    const updateProgress = () => {
      const doneCount = marks.filter(m => State.visitedDocMarks.has(m.id)).length;
      progressEl.textContent = `已检视 ${doneCount} / ${marks.length}`;
      progressEl.classList.toggle("complete", marks.length > 0 && doneCount >= marks.length);
      $("doc-foot-hint").textContent = doneCount >= marks.length
        ? "全部致命破绽已拆解收录，可继续推进剧情"
        : "每条破绽都将同步记入原著无损覆盖率与卷宗线索";
    };

    const selectMark = (markId, btnEl) => {
      const mark = markMap[markId];
      if (!mark) return;
      activeMarkId = markId;
      State.visitedDocMarks.add(mark.id);
      if (mark.covers) mark.covers.forEach(f => State.coveredFacts.add(f));
      if (mark.unlockClue) { State.unlockedClues.add(mark.unlockClue); setDossierDot(true); }
      if (mark.unlockNote) { State.unlockedNotes.add(mark.unlockNote); setDossierDot(true); }
      updateCoverageUI();
      saveProgress();
      updateProgress();

      bodyEl.querySelectorAll(".doc-mark").forEach(el => {
        const mid = el.getAttribute("data-mark-id");
        const isVisited = State.visitedDocMarks.has(mid);
        el.classList.toggle("inspected", isVisited);
        el.classList.toggle("active", mid === activeMarkId);
        const badge = el.querySelector(".doc-mark-badge");
        if (badge) badge.innerHTML = isVisited ? UI_ICONS.check : UI_ICONS.search;
      });

      if (SoundEngine.enabled) SoundEngine.playChime("brass");

      const factTag = (mark.covers || []).length
        ? `<div style="margin-top:6px;font-size:11px;color:#92b5a2;" class="font-mono">已收录原著要点：${escapeHtml(mark.covers.join(", "))}</div>`
        : "";
      inspectBox.innerHTML = `
        <div class="doc-inspect-head">
          <span class="doc-inspect-title font-serif-cn">${escapeHtml(mark.label || mark.title || "")}</span>
          ${mark.tag ? `<span class="doc-inspect-tag">${escapeHtml(mark.tag)}</span>` : ""}
        </div>
        <p class="doc-inspect-body">${escapeHtml(mark.body || "")}</p>
        ${mark.quote ? `<div class="doc-inspect-quote font-serif-cn">${escapeHtml(mark.quote)}</div>` : ""}
        ${factTag}
      `;
      if (btnEl && typeof btnEl.focus === "function") btnEl.focus();
    };

    (doc.paragraphs || []).forEach(para => {
      const p = document.createElement("p");
      p.className = "doc-para";
      const segs = Array.isArray(para) ? para : [para];
      segs.forEach(seg => {
        if (typeof seg === "string") {
          p.appendChild(document.createTextNode(seg));
        } else if (seg && seg.markId && markMap[seg.markId]) {
          const isVisited = State.visitedDocMarks.has(seg.markId);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `doc-mark${isVisited ? " inspected" : ""}`;
          btn.setAttribute("data-mark-id", seg.markId);
          btn.innerHTML = `<span class="doc-mark-badge">${isVisited ? UI_ICONS.check : UI_ICONS.search}</span>${escapeHtml(seg.text || "")}`;
          btn.onclick = (e) => {
            e.stopPropagation();
            selectMark(seg.markId, btn);
          };
          p.appendChild(btn);
        }
      });
      bodyEl.appendChild(p);
    });

    inspectBox.innerHTML = `<div class="doc-inspect-empty">点击信纸上带绛红批注线的关键语句，逐条拆解文书中的致命机关。</div>`;
    updateProgress();

    continueBtn.onclick = () => {
      hideDocumentInspect();
      State.pausedByOverlay = false;
      SoundEngine.playChime("brass");
      goToNode(State.idx + 1);
    };

    overlay.classList.remove("hidden");
  }

  function hideDocumentInspect() {
    if ($("document-overlay")) $("document-overlay").classList.add("hidden");
  }

  function renderEchoChoice(node) {
    const c = node.choice;
    if ($("interactive-card")) $("interactive-card").classList.remove("is-wide-board");
    if ($("io-board")) { $("io-board").innerHTML = ""; $("io-board").classList.add("hidden"); }
    $("io-eyebrow").textContent = c.eyebrow || "✦ 命运回响 · 假如分支";
    $("io-title").textContent = c.title || "";
    $("io-desc").textContent = c.desc || "";
    $("io-clues").classList.add("hidden");
    $("io-feedback").classList.add("hidden");
    $("io-footer").classList.add("hidden");

    const wrap = $("io-options");
    wrap.classList.remove("hidden");
    wrap.innerHTML = "";
    c.options.forEach((opt, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      const subText = opt.sub || opt.hint || "";
      btn.innerHTML = `
        <div class="choice-btn-main">${escapeHtml(opt.label || "")}</div>
        ${subText ? `<div class="choice-btn-sub">${escapeHtml(subText)}</div>` : ""}
      `;
      btn.onclick = () => {
        $("interactive-overlay").classList.add("hidden");
        if (opt.covers) opt.covers.forEach(f => State.coveredFacts.add(f));
        recordEchoChoice(CH.id, node, opt, optIdx);
        updateCoverageUI();
        saveProgress();
        if (opt.isCanon) {
          SoundEngine.playChime("brass");
          State.pausedByOverlay = false;
          goToNode(State.idx + 1);
        } else {
          State.inEcho = true;
          State.echoOptIdx = optIdx;
          State.echoQueue = opt.echoBeats;
          State.echoStep = 0;
          State.pausedByOverlay = false;
          $("stage-img").classList.add("stage-echo");
          $("echo-banner").classList.remove("hidden");
          SoundEngine.playChime("echo");
          updateAutoplayButton();
          playEchoBeat();
        }
      };
      wrap.appendChild(btn);
    });
    $("interactive-overlay").classList.remove("hidden");
  }

  function playEchoBeat() {
    const beat = State.echoQueue[State.echoStep];
    const baseNode = CH.SCRIPT[State.idx];
    if (baseNode) {
      renderStageSpotlights(baseNode.stage, baseNode.cam || "cam-wide", beat.speaker, beat.text, null, false);
      renderFolioContext(baseNode, beat.speaker);
    }
    renderBeatExtras(null, true);
    const echoClip = resolveEchoAudioClip(baseNode, State.echoOptIdx || 0, State.echoStep);
    const nextEchoClip = State.echoStep + 1 < State.echoQueue.length
      ? resolveEchoAudioClip(baseNode, State.echoOptIdx || 0, State.echoStep + 1)
      : null;
    if (nextEchoClip) SoundEngine.preloadClip(nextEchoClip);

    renderDialogue(beat.speaker, beat.emotion || "neutral", beat.tone, beat.text, `回响 ${State.echoStep + 1}/${State.echoQueue.length}`);
    if (State.autoPlay) scheduleAutoAdvance(beat.text, beat.speaker, echoClip);
    else if (SoundEngine.enabled) SoundEngine.speak(beat.text, beat.speaker, State.speed, null, false, echoClip);
  }

  function exitEcho() {
    State.inEcho = false;
    State.echoQueue = [];
    $("stage-img").classList.remove("stage-echo");
    $("echo-banner").classList.add("hidden");
  }

  /* ---------- v4.0 RITUAL Tactile Climax Micro-Interaction Engine ---------- */
  let ritualCleanup = null;

  function hideRitualOverlay() {
    if (typeof ritualCleanup === "function") {
      try { ritualCleanup(); } catch (e) {}
      ritualCleanup = null;
    }
    if ($("ritual-overlay")) $("ritual-overlay").classList.add("hidden");
  }

  function renderRitualOverlay(node) {
    const r = node?.ritual;
    const overlay = $("ritual-overlay");
    if (!r || !overlay) return;
    hideRitualOverlay();

    const ritualId = r.id || `${CH.id}_${node.id}`;
    $("ritual-eyebrow").textContent = r.eyebrow || "TACTILE RITUAL · 亲历名场面";
    $("ritual-title").textContent = r.title || "";
    $("ritual-desc").textContent = r.desc || "";
    const progPill = $("ritual-progress-pill");
    const hintEl = $("ritual-hint");
    const skipBtn = $("ritual-skip");
    const doneBtn = $("ritual-done");
    const stageEl = $("ritual-stage");

    stageEl.innerHTML = "";
    progPill.classList.remove("complete");
    doneBtn.classList.add("hidden");
    skipBtn.classList.remove("hidden");
    skipBtn.textContent = r.skipLabel || "一键完成 →";
    doneBtn.textContent = r.doneLabel || "继续剧情 →";
    hintEl.textContent = r.hint || "单手即可完成仪式，或点击右下角无障碍一键完成";

    let completed = false;
    const finishRitual = (doneMsg) => {
      if (completed) return;
      completed = true;
      State.completedRituals.add(ritualId);
      if (r.covers) r.covers.forEach(f => State.coveredFacts.add(f));
      if (r.unlockClue) { State.unlockedClues.add(r.unlockClue); setDossierDot(true); }
      updateCoverageUI();
      saveProgress();
      progPill.textContent = "已完成";
      progPill.classList.add("complete");
      hintEl.textContent = doneMsg || r.successNote || "名场面仪式已完成，可继续推进剧情";
      skipBtn.classList.add("hidden");
      doneBtn.classList.remove("hidden");
      SoundEngine.playChime("brass");
    };

    const proceedNext = () => {
      hideRitualOverlay();
      State.pausedByOverlay = false;
      goToNode(State.idx + 1);
    };
    doneBtn.onclick = proceedNext;

    if (r.kind === "heat_reveal") {
      const leftLines = r.leftLines || [];
      const secretLines = r.secretLines || [];
      const revealed = new Set();
      progPill.textContent = "0% 显影";
      stageEl.innerHTML = `
        <div class="ritual-parchment" id="rt-parchment">
          <div class="ritual-char-edge" aria-hidden="true"></div>
          <div class="ritual-parchment-head font-serif-cn">
            <span>${escapeHtml(r.paperMeta || "1498年4月25日 · 斯帕达半焚残笺")}</span>
            <span id="rt-heat-tag">移动烛火炙烤右侧空白处</span>
          </div>
          <div class="ritual-ink-grid font-serif-cn">
            <div class="ritual-ink-left">${leftLines.map(l => `<div>${escapeHtml(l)}</div>`).join("")}</div>
            <div class="ritual-ink-right" id="rt-secret-col">${secretLines.map((l, i) => `<div class="ritual-secret-line" data-rline="${i}">${escapeHtml(l)}</div>`).join("")}</div>
          </div>
          <div class="ritual-candle-glow" id="rt-candle-glow" style="left:72%;top:48%;"></div>
          <div class="ritual-candle-flame" id="rt-candle-flame" style="left:72%;top:48%;" aria-hidden="true"></div>
        </div>
        <div class="ritual-meter-track"><div id="rt-meter-fill" class="ritual-meter-fill" style="width:0%;"></div></div>
      `;
      const paper = $("rt-parchment");
      const glow = $("rt-candle-glow");
      const flame = $("rt-candle-flame");
      const fill = $("rt-meter-fill");
      const lineEls = [...stageEl.querySelectorAll(".ritual-secret-line")];
      let lastSfxTs = 0;

      const updateHeat = () => {
        const pct = secretLines.length ? Math.round((revealed.size / secretLines.length) * 100) : 100;
        fill.style.width = `${pct}%`;
        progPill.textContent = `${pct}% 显影`;
        if (revealed.size >= secretLines.length) {
          if ($("rt-heat-tag")) $("rt-heat-tag").textContent = "✦ 1498 隐墨全文已唤醒";
          finishRitual(r.successNote);
        }
      };

      const onMove = (e) => {
        if (completed) return;
        const rect = paper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glow.style.left = `${x}px`; glow.style.top = `${y}px`;
        flame.style.left = `${x}px`; flame.style.top = `${y}px`;
        let newlyHit = false;
        lineEls.forEach((el, idx) => {
          const lr = el.getBoundingClientRect();
          const dist = Math.hypot(x - (lr.left + lr.width * 0.45 - rect.left), y - (lr.top + lr.height * 0.5 - rect.top));
          if (dist < 82 && !revealed.has(idx)) {
            el.classList.remove("warming");
            el.classList.add("revealed");
            revealed.add(idx);
            newlyHit = true;
          } else if (dist < 126 && !revealed.has(idx)) {
            el.classList.add("warming");
          }
        });
        if (newlyHit) {
          const now = Date.now();
          if (now - lastSfxTs > 240) { lastSfxTs = now; SoundEngine.playRitualSfx("fire"); }
          updateHeat();
        }
      };
      paper.addEventListener("pointermove", onMove);
      paper.addEventListener("pointerdown", onMove);
      skipBtn.onclick = () => {
        lineEls.forEach((el, i) => { el.classList.remove("warming"); el.classList.add("revealed"); revealed.add(i); });
        SoundEngine.playRitualSfx("fire");
        updateHeat();
      };
      ritualCleanup = () => {
        paper.removeEventListener("pointermove", onMove);
        paper.removeEventListener("pointerdown", onMove);
      };
    } else if (r.kind === "rhythm_knock") {
      const targetKnocks = r.targetKnocks || 3;
      let knocks = 0;
      progPill.textContent = `0 / ${targetKnocks} 叩`;
      stageEl.innerHTML = `
        <div class="ritual-knock-arena">
          <div class="ritual-acoustic-box">
            <div class="ritual-acoustic-top">
              <span class="font-serif-cn" style="color:#ebd29b;">壁后声波监听 · 34 号牢房西墙</span>
              <span id="rt-knock-status" class="font-mono" style="color:#e3954b;">● 铁器刮擦持续中</span>
            </div>
            <div class="ritual-wave-bars" id="rt-wave-bars"></div>
            <div class="ritual-knock-slots">
              <div class="ritual-kslot" id="rt-ks-1"><strong>第一叩</strong>铁器刮擦骤停</div>
              <div class="ritual-kslot" id="rt-ks-2"><strong>第二叩</strong>死寂确认囚徒</div>
              <div class="ritual-kslot" id="rt-ks-3"><strong>第三叩</strong>唤醒 27 号回音</div>
            </div>
          </div>
          <button type="button" id="rt-knock-btn" class="ritual-knock-btn">
            <span class="ritual-knock-ring"></span>
            <span class="font-serif-cn" style="font-size:15px;font-weight:700;">轻叩石墙</span>
            <span id="rt-knock-sub" class="font-mono" style="font-size:11px;opacity:0.8;">0 / ${targetKnocks}</span>
          </button>
        </div>
      `;
      const waveEl = $("rt-wave-bars");
      const bars = [];
      for (let i = 0; i < 32; i++) {
        const b = document.createElement("div");
        b.className = "ritual-wbar";
        b.style.height = `${14 + ((i * 19) % 28)}px`;
        waveEl.appendChild(b);
        bars.push(b);
      }
      const updateKnockUI = () => {
        progPill.textContent = `${knocks} / ${targetKnocks} 叩`;
        if ($("rt-knock-sub")) $("rt-knock-sub").textContent = `${knocks} / ${targetKnocks}`;
        [1, 2, 3].forEach(i => $("rt-ks-" + i)?.classList.toggle("struck", knocks >= i));
        const st = $("rt-knock-status");
        if (knocks === 0) {
          st.textContent = "● 铁器刮擦持续中"; st.style.color = "#e3954b";
        } else if (knocks < targetKnocks) {
          st.textContent = "● 第 1 叩后刮擦骤停 · 悬念静默"; st.style.color = "#7cb497";
          bars.forEach((b, i) => {
            if (i < 15) { b.style.height = `${14 + ((i * 17) % 26)}px`; b.style.opacity = "0.82"; b.style.background = "#d4984c"; }
            else if (i === 15) { b.style.height = "40px"; b.style.opacity = "1"; b.style.background = "#ebd29b"; }
            else { b.style.height = "3px"; b.style.opacity = "0.28"; b.style.background = "#7cb497"; }
          });
        } else {
          st.textContent = "✦ 壁后传回轻叩 · 确认是同牢囚徒"; st.style.color = "#ebd29b";
          bars.forEach((b, i) => {
            const peak = (i === 8 || i === 16 || i === 24) ? 40 : (Math.abs(i - 8) === 1 || Math.abs(i - 16) === 1 || Math.abs(i - 24) === 1) ? 22 : 4;
            b.style.height = `${peak}px`; b.style.opacity = peak > 10 ? "1" : "0.24"; b.style.background = "#ebd29b";
          });
          finishRitual(r.successNote);
        }
      };
      const doKnock = () => {
        if (completed) return;
        knocks = Math.min(targetKnocks, knocks + 1);
        SoundEngine.playRitualSfx("knock");
        const kBtn = $("rt-knock-btn");
        if (kBtn) { kBtn.classList.remove("pulse"); void kBtn.offsetWidth; kBtn.classList.add("pulse"); }
        updateKnockUI();
        if (knocks >= targetKnocks) {
          setTimeout(() => SoundEngine.playRitualSfx("echo_knock"), 240);
          setTimeout(() => SoundEngine.playRitualSfx("echo_knock"), 440);
        }
      };
      $("rt-knock-btn").onclick = doKnock;
      skipBtn.onclick = () => { knocks = targetKnocks; SoundEngine.playRitualSfx("echo_knock"); updateKnockUI(); };
    } else if (r.kind === "hold_burn") {
      let progress = 0;
      let holdTimer = null;
      const burnUnit = r.progressUnit || "焚毁";
      const burnBtnTxt = r.holdLabel || "长按焚信";
      progPill.textContent = `0% ${burnUnit}`;
      stageEl.innerHTML = `
        <div class="ritual-burn-arena">
          <div class="ritual-burn-letter font-serif-cn" id="rt-burn-letter">
            <div class="ritual-burn-to font-mono">${escapeHtml(r.letterHeader || "A MONSIEUR NOIRTIER · RUE COQ-HÉRON, PARIS")}</div>
            <div class="ritual-burn-text">${escapeHtml(r.letterBody || "致巴黎诺瓦蒂埃先生的厄尔巴岛绝密信函——唯一能令维尔福身败名裂的物证。")}</div>
            <div class="ritual-ash-veil" id="rt-ash-veil" style="height:0%;"></div>
          </div>
          <button type="button" id="rt-burn-btn" class="ritual-hold-btn">
            <svg class="ritual-hold-svg" viewBox="0 0 88 88" aria-hidden="true">
              <circle cx="44" cy="44" r="38" fill="none" stroke="rgba(214,181,117,0.22)" stroke-width="4"/>
              <circle id="rt-burn-ring" cx="44" cy="44" r="38" fill="none" stroke="#e3954b" stroke-width="4" stroke-dasharray="238.76" stroke-dashoffset="238.76" stroke-linecap="round"/>
            </svg>
            <span class="ritual-hold-inner">${UI_ICONS.flame}<strong class="font-serif-cn">${escapeHtml(burnBtnTxt)}</strong></span>
          </button>
        </div>
      `;
      const ash = $("rt-ash-veil");
      const ring = $("rt-burn-ring");
      const burnBtn = $("rt-burn-btn");
      const applyBurn = () => {
        const pct = Math.min(100, Math.round(progress));
        ash.style.height = `${pct}%`;
        ring.style.strokeDashoffset = String((238.76 * (1 - pct / 100)).toFixed(2));
        progPill.textContent = `${pct}% ${burnUnit}`;
        if (pct >= 100) {
          if (holdTimer) { clearInterval(holdTimer); holdTimer = null; }
          finishRitual(r.successNote);
        }
      };
      const startHold = (e) => {
        if (completed) return;
        e.preventDefault();
        SoundEngine.playRitualSfx("burn");
        if (holdTimer) clearInterval(holdTimer);
        holdTimer = setInterval(() => {
          progress += 8;
          applyBurn();
        }, 65);
      };
      const stopHold = () => {
        if (holdTimer) { clearInterval(holdTimer); holdTimer = null; }
      };
      burnBtn.addEventListener("pointerdown", startHold);
      window.addEventListener("pointerup", stopHold);
      window.addEventListener("pointercancel", stopHold);
      skipBtn.onclick = () => { progress = 100; SoundEngine.playRitualSfx("burn"); applyBurn(); };
      ritualCleanup = () => {
        stopHold();
        window.removeEventListener("pointerup", stopHold);
        window.removeEventListener("pointercancel", stopHold);
      };
    } else {
      // swipe_cut (Ch.20 Shroud canvas seam cut / Ch.30 Sinbad wax seal)
      const cutUnit = r.progressUnit || "割开";
      const cutAria = r.rangeAriaLabel || "拖动划开麻袋缝线";
      progPill.textContent = `0% ${cutUnit}`;
      stageEl.innerHTML = `
        <div class="ritual-cut-arena">
          <div class="ritual-canvas-fabric">
            <div class="ritual-seam-line"></div>
            <div id="rt-seam-split" class="ritual-seam-split" style="width:0%;"></div>
            <div class="ritual-fabric-label font-serif-cn">${escapeHtml(r.fabricLabel || "27 号粗帆布裹尸袋缝线 · 拖动神父小刀划开")}</div>
          </div>
          <div class="ritual-slider-wrap">
            <input id="rt-cut-range" class="ritual-cut-range" type="range" min="0" max="100" value="0" aria-label="${escapeHtml(cutAria)}" />
          </div>
        </div>
      `;
      const range = $("rt-cut-range");
      const split = $("rt-seam-split");
      let lastTick = 0;
      const onSlide = () => {
        if (completed) return;
        const v = Number(range.value || 0);
        split.style.width = `${v}%`;
        progPill.textContent = `${v}% ${cutUnit}`;
        if (v - lastTick >= 24) { lastTick = v; SoundEngine.playRitualSfx("slice"); }
        if (v >= 92) {
          range.value = "100";
          split.style.width = "100%";
          finishRitual(r.successNote);
        }
      };
      range.addEventListener("input", onSlide);
      skipBtn.onclick = () => { range.value = "100"; SoundEngine.playRitualSfx("slice"); onSlide(); };
    }

    overlay.classList.remove("hidden");
  }

  /* ---------- v4.0 3-Mode Deduction Engine (choice | link | contradict) ---------- */
  function completeDeduceSuccess(d, feedbackHtml) {
    SoundEngine.playChime("brass");
    State.deductionSolved = true;
    const relKey = d.unlockRel || CH.deduceUnlockRel;
    if (relKey) State.unlockedRels.add(relKey);
    setDossierDot(true);
    saveProgress();
    const fb = $("io-feedback");
    fb.classList.remove("hidden");
    fb.className = "feedback-box ok";
    fb.innerHTML = `<strong style="color:#7cb497;display:block;margin-bottom:4px;">✓ 洞察精准！已点亮本章关系墙暗红阴谋线</strong>${feedbackHtml}`;
    $("io-footer").classList.remove("hidden");
    $("io-continue").textContent = `合上${CH.shortLabel}幕布 · 查看吸收报告 ▶`;
    $("io-continue").onclick = () => {
      $("interactive-overlay").classList.add("hidden");
      showChapterComplete();
    };
  }

  function renderDeduceModal(node) {
    const d = node.deduce;
    const mode = d.mode || "choice";
    const cardEl = $("interactive-card");
    const boardEl = $("io-board");
    const wrap = $("io-options");

    if (cardEl) cardEl.classList.toggle("is-wide-board", mode === "link" || mode === "contradict");
    const cleanEyebrow = (d.eyebrow || "幕末洞察推理").replace(/^[\uD83E\uDDE9\u2726\s]+/u, "");
    $("io-eyebrow").textContent = mode === "link"
      ? `CONSPIRACY LINK · ${cleanEyebrow}`
      : mode === "contradict"
        ? `CONTRADICTION AUDIT · ${cleanEyebrow}`
        : `DEDUCTION · ${cleanEyebrow}`;
    $("io-title").textContent = d.title || "串联暗线 · 锁定本章真相";
    $("io-desc").textContent = d.desc || d.prompt || "";

    const cluesEl = $("io-clues");
    cluesEl.innerHTML = "";
    (d.clues || []).forEach(cl => {
      const tag = document.createElement("span");
      tag.className = "clue-chip";
      tag.textContent = cl;
      cluesEl.appendChild(tag);
    });
    cluesEl.classList.toggle("hidden", mode !== "choice");
    $("io-feedback").classList.add("hidden");
    $("io-footer").classList.add("hidden");
    wrap.innerHTML = "";
    boardEl.innerHTML = "";
    boardEl.classList.add("hidden");

    if (mode === "link" && Array.isArray(d.linkPairs) && d.linkPairs.length >= 3) {
      wrap.classList.add("hidden");
      boardEl.classList.remove("hidden");
      const pairs = d.linkPairs;
      const rightOrder = Array.isArray(d.suspectOrder) && d.suspectOrder.length === pairs.length
        ? d.suspectOrder.map(i => pairs[i])
        : [...pairs.slice(1), pairs[0]];

      const matched = new Map();
      let selectedId = pairs[0].id;

      boardEl.innerHTML = `
        <div class="link-board-canvas" id="deduce-link-canvas">
          <svg class="link-board-svg" id="deduce-link-svg" aria-hidden="true"></svg>
          <div class="link-board-col" id="deduce-clue-col">
            ${pairs.map((p, idx) => `
              <button type="button" class="link-clue-card" data-lid="${escapeHtml(p.id)}">
                <span class="link-card-kicker font-mono">CLUE 0${idx + 1} · ${escapeHtml(p.tag || "")}</span>
                <span class="link-card-title font-serif-cn">${escapeHtml(p.clueTitle)}</span>
                <span class="link-card-sub">${escapeHtml(p.clueDesc || "")}</span>
                <span class="link-pin-dot" aria-hidden="true"></span>
              </button>
            `).join("")}
          </div>
          <div class="link-board-col" id="deduce-suspect-col">
            ${rightOrder.map(p => {
              const avSrc = p.avatarKey && CH.ASSETS[p.avatarKey] ? CH.ASSETS[p.avatarKey] : (p.avatarSrc || "");
              return `
                <button type="button" class="link-suspect-card" data-sid="${escapeHtml(p.id)}">
                  <span class="link-pin-dot" aria-hidden="true"></span>
                  ${avSrc ? `<img class="link-suspect-avatar" src="${escapeHtml(avSrc)}" alt="${escapeHtml(p.suspectName)}" />` : ""}
                  <div class="link-suspect-meta">
                    <span class="link-suspect-name font-serif-cn">${escapeHtml(p.suspectName)}</span>
                    <span class="link-suspect-role">${escapeHtml(p.suspectRole || "")}</span>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;

      const canvas = $("deduce-link-canvas");
      const svg = $("deduce-link-svg");
      const drawLines = () => {
        if (!canvas || !svg || canvas.offsetWidth < 10) return;
        const cr = canvas.getBoundingClientRect();
        svg.setAttribute("viewBox", `0 0 ${cr.width} ${cr.height}`);
        svg.innerHTML = "";
        matched.forEach((sid, lid) => {
          const cDot = canvas.querySelector(`.link-clue-card[data-lid="${lid}"] .link-pin-dot`);
          const sDot = canvas.querySelector(`.link-suspect-card[data-sid="${sid}"] .link-pin-dot`);
          if (!cDot || !sDot) return;
          const a = cDot.getBoundingClientRect();
          const b = sDot.getBoundingClientRect();
          if (Math.abs(a.left - b.left) < 20) return;
          const x1 = a.left + a.width / 2 - cr.left;
          const y1 = a.top + a.height / 2 - cr.top;
          const x2 = b.left + b.width / 2 - cr.left;
          const y2 = b.top + b.height / 2 - cr.top;
          const mx = (x1 + x2) / 2;
          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("d", `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);
          path.setAttribute("fill", "none");
          path.setAttribute("stroke", "#c85258");
          path.setAttribute("stroke-width", "2.3");
          path.setAttribute("stroke-linecap", "round");
          svg.appendChild(path);
        });
      };

      const syncBoard = () => {
        canvas.querySelectorAll(".link-clue-card").forEach(el => {
          const id = el.dataset.lid;
          el.classList.toggle("matched", matched.has(id));
          el.classList.toggle("selected", selectedId === id && !matched.has(id));
        });
        canvas.querySelectorAll(".link-suspect-card").forEach(el => {
          const id = el.dataset.sid;
          el.classList.toggle("matched", [...matched.values()].includes(id));
        });
        requestAnimationFrame(drawLines);
      };

      canvas.querySelectorAll(".link-clue-card").forEach(el => {
        el.onclick = () => {
          if (matched.has(el.dataset.lid)) return;
          selectedId = el.dataset.lid;
          syncBoard();
        };
      });
      canvas.querySelectorAll(".link-suspect-card").forEach(el => {
        el.onclick = () => {
          const sid = el.dataset.sid;
          if (!selectedId || [...matched.values()].includes(sid)) return;
          const fb = $("io-feedback");
          if (sid === selectedId) {
            matched.set(selectedId, sid);
            SoundEngine.playRitualSfx("thread");
            const nextUnmatched = pairs.find(p => !matched.has(p.id));
            selectedId = nextUnmatched ? nextUnmatched.id : null;
            syncBoard();
            if (matched.size >= pairs.length) {
              const canonOpt = (d.options || []).find(o => o.correct || o.ok);
              completeDeduceSuccess(d, escapeHtml(d.successFeedback || canonOpt?.feedback || "所有阴谋链条已严丝合缝锁定！"));
            } else {
              fb.classList.remove("hidden");
              fb.className = "feedback-box ok";
              fb.innerHTML = `<strong style="color:#7cb497;">✓ 红线已锁定（${matched.size}/${pairs.length}）</strong> 请继续配对下一条证物。`;
            }
          } else {
            SoundEngine.playChime("ominous");
            const curPair = pairs.find(p => p.id === selectedId);
            fb.classList.remove("hidden");
            fb.className = "feedback-box warn";
            fb.innerHTML = `<strong style="color:#f39ea2;display:block;margin-bottom:3px;">暂未对应</strong>${escapeHtml(curPair?.wrongHint || "再结合本章证物细节，看看究竟是谁主导了这一环。")}`;
          }
        };
      });

      $("interactive-overlay").classList.remove("hidden");
      requestAnimationFrame(syncBoard);
      return;
    }

    if (mode === "contradict" && Array.isArray(d.clauses) && d.clauses.length >= 3) {
      wrap.classList.add("hidden");
      boardEl.classList.remove("hidden");
      boardEl.innerHTML = `
        <div class="contradict-sheet">
          <div class="contradict-sheet-head font-mono">${escapeHtml(d.transcriptHeader || "原著笔录实录 · 点击最自相矛盾的一句")}</div>
          <div class="contradict-list" id="deduce-contradict-list">
            ${d.clauses.map((cl, idx) => `
              <button type="button" class="contradict-clause-btn" data-cidx="${idx}">
                <div class="contradict-clause-meta">
                  <span>${escapeHtml(cl.speakerLabel || "")}</span>
                  <span>原著实录</span>
                </div>
                <div class="contradict-clause-text font-serif-cn">${escapeHtml(cl.text || "")}</div>
              </button>
            `).join("")}
          </div>
        </div>
      `;
      boardEl.querySelectorAll(".contradict-clause-btn").forEach(btn => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.cidx);
          const cl = d.clauses[idx];
          if (!cl) return;
          boardEl.querySelectorAll(".contradict-clause-btn").forEach(b => b.classList.remove("is-picked", "is-hit"));
          btn.classList.add("is-picked");
          if (cl.isContradiction) {
            btn.classList.add("is-hit");
            const canonOpt = (d.options || []).find(o => o.correct || o.ok);
            completeDeduceSuccess(d, escapeHtml(cl.feedback || d.successFeedback || canonOpt?.feedback || ""));
          } else {
            SoundEngine.playChime("ominous");
            const fb = $("io-feedback");
            fb.classList.remove("hidden");
            fb.className = "feedback-box warn";
            fb.innerHTML = `<strong style="color:#f39ea2;display:block;margin-bottom:4px;">再细品前后辞令</strong>${escapeHtml(cl.feedback || "这句尚合乎表面情理，请留意另一句与角色真实行径最尖锐冲突的台词。")}`;
          }
        };
      });
      $("interactive-overlay").classList.remove("hidden");
      return;
    }

    // Default classic DEDUCE_CHOICE
    wrap.classList.remove("hidden");
    (d.options || []).forEach(opt => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.innerHTML = `<div class="choice-btn-main" style="margin:0;">${escapeHtml(opt.label || "")}</div>`;
      btn.onclick = () => {
        const fb = $("io-feedback");
        fb.classList.remove("hidden");
        if (opt.correct || opt.ok) {
          completeDeduceSuccess(d, opt.feedback);
        } else {
          SoundEngine.playChime("ominous");
          fb.className = "feedback-box warn";
          fb.innerHTML = `<strong style="color:#f39ea2;display:block;margin-bottom:4px;">再思索一下</strong>${opt.feedback}`;
        }
      };
      wrap.appendChild(btn);
    });
    $("interactive-overlay").classList.remove("hidden");
  }

  function showChapterComplete() {
    clearAutoTimer();
    SoundEngine.stopSpeech();
    clearSpotlights();
    flushReadingTimer();
    State.pausedByOverlay = true;
    updateAutoplayButton();

    const total = CH.FACT_MANIFEST.length;
    const pct = Math.round((State.coveredFacts.size / total) * 100);
    $("end-eyebrow").textContent = `剧读 DramaRead · ${CH.fullTitle} 完`;
    $("end-coverage-badge").textContent = `原著信息吸收度 ${pct}% (${State.coveredFacts.size}/${total})`;
    $("end-title").textContent = CH.endingTitle || `${CH.title} · 卷终`;
    $("end-copy").textContent = CH.endingCopy;

    const statsEl = $("end-stats");
    statsEl.innerHTML = [
      ...CH.endingHighlights.map(h => `
        <div class="d-card">
          <div style="color:#9e9482;font-size:11px;margin-bottom:3px;">${h.label}</div>
          <div style="font-weight:600;color:#f5ede0;">${h.value}</div>
        </div>
      `),
      `<div class="d-card" style="border-color:rgba(184,68,73,0.45);">
        <div style="color:#e79ea1;font-size:11px;margin-bottom:3px;">下一章预告</div>
        <div style="font-weight:600;color:#f5ede0;">${CH.nextChapterPreview}</div>
      </div>`
    ].join("");

    const nextBtn = $("end-btn-next-ch");
    if (CH.nextChapterId && CATALOG_MAP[CH.nextChapterId]) {
      const nxt = CATALOG_MAP[CH.nextChapterId];
      nextBtn.textContent = `▶ 进入下一章：${nxt.shortLabel} · ${nxt.title}`;
      nextBtn.classList.remove("hidden");
    } else {
      nextBtn.classList.add("hidden");
    }

    $("ending-overlay").classList.remove("hidden");
  }

  /* ---------- Act Pips, Coverage, Toast ---------- */
  function renderActPips() {
    const wrap = $("act-pips");
    wrap.innerHTML = "";
    const mobTrack = $("mobile-act-track");
    if (mobTrack) mobTrack.innerHTML = "";
    const curAct = CH.SCRIPT[State.idx]?.act || 1;
    const labelEl = $("act-pips-label");
    if (labelEl) labelEl.textContent = `ACT ${curAct} / ${CH.ACTS.length}`;
    CH.ACTS.forEach(a => {
      const unlocked = a.id <= State.maxUnlockedAct;
      const isCur = a.id === curAct;
      const jumpToAct = () => {
        const firstIdx = CH.SCRIPT.findIndex(n => n.act === a.id);
        if (firstIdx >= 0) goToNode(firstIdx);
      };

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `act-pip ${isCur ? "current" : unlocked ? "unlocked" : "locked"}`;
      btn.textContent = a.label;
      btn.setAttribute("aria-label", `${a.label}：${a.title}`);
      btn.title = `${a.label}：${a.title}`;
      if (unlocked) btn.onclick = jumpToAct;
      wrap.appendChild(btn);

      if (mobTrack) {
        const seg = document.createElement("button");
        seg.type = "button";
        seg.className = `mob-act-seg ${isCur ? "current" : a.id < curAct ? "done" : unlocked ? "done" : "locked"}`;
        seg.title = `${a.label}：${a.title}`;
        if (unlocked) seg.onclick = jumpToAct;
        mobTrack.appendChild(seg);
      }
    });
  }

  function updateCoverageUI() {
    const count = State.coveredFacts.size;
    const total = CH.FACT_MANIFEST.length;
    const pct = Math.round((count / total) * 100);
    $("hdr-coverage").innerHTML = `${pct}%`;
    const ring = $("hdr-coverage-ring");
    if (ring) {
      const circumference = 56.55;
      ring.style.strokeDashoffset = String((circumference * (1 - pct / 100)).toFixed(2));
    }
  }

  let toastTimeout = null;
  function showFactToast(title, body, isCallback = false) {
    $("fact-toast-title").textContent = "✦ " + title;
    $("fact-toast-body").textContent = body;
    const el = $("fact-toast");
    el.classList.toggle("is-callback-toast", Boolean(isCallback));
    el.style.opacity = "1";
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => { el.style.opacity = "0"; }, 3400);
  }

  /* ---------- Drawers ---------- */
  function openDrawer(type, subTab) {
    clearAutoTimer();
    SoundEngine.stopSpeech();
    if (State.activePopoverEntity) closeEntityPopover(true);
    if (State.activeCallback) closeCallbackPopover(true);
    State.activeDrawer = type;
    State.drawerSubTab = subTab;
    if (type === "dossier") setDossierDot(false);

    $("drawer-backdrop").classList.remove("hidden");
    requestAnimationFrame(() => $("drawer-panel").classList.add("open"));
    renderDrawer();
  }

  function closeDrawer() {
    State.activeDrawer = null;
    $("drawer-panel").classList.remove("open");
    $("drawer-backdrop").classList.add("hidden");
    if (State.autoPlay && !isBlockingPaused() && State.started) {
      scheduleAutoAdvance(getCurrentText(), getCurrentSpeaker(), getCurrentAudioClip());
    } else {
      SoundEngine.stopSpeech();
    }
  }

  function renderDrawer() {
    const tabsEl = $("drawer-tabs");
    const bodyEl = $("drawer-body");
    tabsEl.innerHTML = "";
    bodyEl.innerHTML = "";

    const makeTab = (id, label) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `drawer-tab ${State.drawerSubTab === id ? "active" : ""}`;
      b.textContent = label;
      b.onclick = () => { State.drawerSubTab = id; renderDrawer(); };
      tabsEl.appendChild(b);
    };

    if (State.activeDrawer === "dossier") {
      $("drawer-icon").innerHTML = UI_ICONS.dossier;
      $("drawer-title").textContent = `${CH.shortLabel}卷宗、航海图与全书总览`;
      makeTab("chars", "人物档案");
      makeTab("graph", "关系网图谱");
      makeTab("notes", "时代注释");
      makeTab("atlas", "航海图");
      makeTab("overview", "全书总览");
      if (State.drawerSubTab === "chars") renderDossierChars(bodyEl);
      else if (State.drawerSubTab === "graph") renderDossierGraph(bodyEl);
      else if (State.drawerSubTab === "atlas") renderDossierAtlas(bodyEl);
      else if (State.drawerSubTab === "overview") renderDossierBookOverview(bodyEl);
      else renderDossierNotes(bodyEl);
    } else if (State.activeDrawer === "settings") {
      $("drawer-icon").innerHTML = UI_ICONS.settings;
      $("drawer-title").textContent = "剧读设置中心";
      makeTab("prefs", "偏好设置");
      makeTab("voice", "声优选角");
      makeTab("storage", "进度与缓存");
      if (State.drawerSubTab === "voice") renderVoiceDrawer(bodyEl);
      else if (State.drawerSubTab === "storage") renderSettingsStorage(bodyEl);
      else renderSettingsPrefs(bodyEl);
    } else if (State.activeDrawer === "voice") {
      $("drawer-icon").innerHTML = UI_ICONS.voice;
      $("drawer-title").textContent = `分角色声优选角台（${CH.shortLabel}阵容）`;
      makeTab("cast", "1对1固定声优绑定");
      renderVoiceDrawer(bodyEl);
    } else if (State.activeDrawer === "source") {
      $("drawer-icon").innerHTML = UI_ICONS.source;
      $("drawer-title").textContent = `${CH.shortLabel}无删节原著、台词回看与保真审计`;
      makeTab("text", "中英双语全文");
      makeTab("backlog", "台词回看");
      makeTab("audit", `覆盖率审计 (${State.coveredFacts.size}/${CH.FACT_MANIFEST.length})`);
      if (State.drawerSubTab === "text") renderSourceText(bodyEl);
      else if (State.drawerSubTab === "backlog") renderBacklogDrawer(bodyEl);
      else renderAuditTable(bodyEl);
    } else if (State.activeDrawer === "ask") {
      $("drawer-icon").innerHTML = UI_ICONS.search;
      $("drawer-title").textContent = `离线零剧透检索（锚定${CH.shortLabel}）`;
      makeTab("qa", "查人物 · 查情节 · 查时代背景");
      renderAskDrawer(bodyEl);
    } else if (State.activeDrawer === "pwa") {
      $("drawer-icon").innerHTML = UI_ICONS.download;
      $("drawer-title").textContent = "安装剧读桌面应用 (PWA)";
      makeTab("guide", "桌面与移动端安装指引");
      renderPWAGuideDrawer(bodyEl);
    }
  }

  function bindTwoStepButton(btn, idleLabel, confirmLabel, onConfirm) {
    let armed = false;
    let timer = null;
    const reset = () => {
      armed = false;
      btn.textContent = idleLabel;
      btn.classList.remove("btn-danger-solid");
      btn.classList.add("btn-danger-outline");
      if (timer) { clearTimeout(timer); timer = null; }
    };
    btn.onclick = () => {
      if (!armed) {
        armed = true;
        btn.textContent = confirmLabel;
        btn.classList.remove("btn-danger-outline");
        btn.classList.add("btn-danger-solid");
        timer = setTimeout(reset, 3800);
      } else {
        if (timer) { clearTimeout(timer); timer = null; }
        armed = false;
        onConfirm();
      }
    };
  }

  function renderSettingsPrefs(container) {
    const speedOpts = [
      { val: 0.85, label: "0.85x 舒缓" },
      { val: 1.0,  label: "1.0x 标准" },
      { val: 1.25, label: "1.25x 轻快" }
    ];

    const prefsCard = document.createElement("div");
    prefsCard.className = "d-card";
    prefsCard.innerHTML = `
      <div class="font-serif-cn" style="font-size:14.5px;font-weight:700;color:#ebd08c;margin-bottom:8px;">🎬 追番与声音偏好</div>
      <div class="setting-row">
        <div class="setting-info">
          <div class="setting-label">半自动追番模式</div>
          <div class="setting-desc">台词播完自动切下一拍，遇热点、抉择或点击人名自动暂停</div>
        </div>
        <button id="set-toggle-autoplay" type="button" class="toggle-pill ${State.autoPlay ? "on" : ""}">
          ${State.autoPlay ? "已开启" : "已关闭"}
        </button>
      </div>
      <div class="setting-row">
        <div class="setting-info">
          <div class="setting-label">配音与场景声景</div>
          <div class="setting-desc">控制全角色离线神经精配朗读与 4 套场景自适应环境音</div>
        </div>
        <button id="set-toggle-audio" type="button" class="toggle-pill ${SoundEngine.enabled ? "on" : ""}">
          ${SoundEngine.enabled ? "已开启" : "已静音"}
        </button>
      </div>
      <div class="setting-row">
        <div class="setting-info">
          <div class="setting-label">朗读与推进语速</div>
          <div class="setting-desc">同时调节自动推进节拍与语音朗读速度</div>
        </div>
        <div class="speed-seg-group">
          ${speedOpts.map(o => `
            <button type="button" data-speed-val="${o.val}" class="speed-seg-btn ${State.speed === o.val ? "active" : ""}">${o.label}</button>
          `).join("")}
        </div>
      </div>
    `;
    container.appendChild(prefsCard);

    prefsCard.querySelector("#set-toggle-autoplay").onclick = () => {
      State.autoPlay = !State.autoPlay;
      savePrefs();
      updateAutoplayButton();
      renderDrawer();
    };
    prefsCard.querySelector("#set-toggle-audio").onclick = () => {
      setAudioEnabled(!SoundEngine.enabled);
      renderDrawer();
    };
    prefsCard.querySelectorAll("[data-speed-val]").forEach(btn => {
      btn.onclick = () => {
        State.speed = parseFloat(btn.getAttribute("data-speed-val")) || 1.0;
        savePrefs();
        updateSpeedButton();
        if (SoundEngine.activeAudioEl) {
          try { SoundEngine.activeAudioEl.playbackRate = Math.min(1.6, Math.max(0.75, State.speed)); } catch (e) {}
        }
        renderDrawer();
      };
    });

    // Quick jump to Voice Casting & Storage tabs
    const shortcutsCard = document.createElement("div");
    shortcutsCard.className = "d-card";
    shortcutsCard.innerHTML = `
      <div class="setting-row">
        <div class="setting-info">
          <div class="setting-label">🎙 分角色声优选角</div>
          <div class="setting-desc">内置全角色离线神经精配音轨，也可切换或自定义设备系统语音试听</div>
        </div>
        <button id="set-go-voice" type="button" class="btn btn-brass-soft">去配置 →</button>
      </div>
      <div class="setting-row">
        <div class="setting-info">
          <div class="setting-label">🧹 进度初始化与离线缓存</div>
          <div class="setting-desc">重置单章/全部阅读进度，或清空 PWA 离线缓存重新拉取</div>
        </div>
        <button id="set-go-storage" type="button" class="btn btn-ghost">去管理 →</button>
      </div>
    `;
    container.appendChild(shortcutsCard);
    shortcutsCard.querySelector("#set-go-voice").onclick = () => { State.drawerSubTab = "voice"; renderDrawer(); };
    shortcutsCard.querySelector("#set-go-storage").onclick = () => { State.drawerSubTab = "storage"; renderDrawer(); };

    // Desktop / Mobile PWA install block
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    const pwaCard = document.createElement("div");
    pwaCard.className = "d-card highlight";
    pwaCard.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
        <img src="./assets/icons/icon-192.png" alt="剧读图标" style="width:44px;height:44px;border-radius:10px;border:1px solid rgba(200,162,86,0.5);" />
        <div style="flex:1;min-width:0;">
          <div class="font-serif-cn" style="font-size:14px;font-weight:700;color:#f5ede0;">安装剧读应用（支持离线追番）</div>
          <div style="color:#c9beaa;font-size:11.5px;">${isStandalone ? "当前已处于独立应用模式运行" : "支持 Chrome / Edge 桌面安装与 Safari 添加到主屏幕"}</div>
        </div>
      </div>
      ${!isStandalone && deferredInstallPrompt
        ? `<button id="set-btn-pwa" type="button" class="btn btn-install" style="width:100%;">⬇ 立即安装到桌面 / 主屏幕</button>`
        : `<p style="margin:0;color:#bfb49f;font-size:11.5px;">桌面 Chrome / Edge 点击地址栏右侧安装图标；iOS Safari 点击分享 →「添加到主屏幕」即可全屏离线剧读。</p>`}
    `;
    container.appendChild(pwaCard);
    const pwaBtn = pwaCard.querySelector("#set-btn-pwa");
    if (pwaBtn) pwaBtn.onclick = triggerPWAInstall;
  }

  function renderSettingsStorage(container) {
    // 1. Progress Reset Card
    const progressStatsHtml = CATALOG.map(c => {
      const isCur = CH && c.id === CH.id;
      const saved = isCur ? null : loadProgress(c.id);
      const count = isCur ? State.coveredFacts.size : (saved?.coveredFacts?.length || 0);
      const total = c.factCount;
      const pct = Math.round((count / total) * 100);
      return `<span class="storage-stat-pill">${c.shortLabel}：${count > 0 ? `${pct}% (${count}/${total})` : "未开始"}</span>`;
    }).join("");

    const curLabel = CH ? CH.shortLabel : (CATALOG[0]?.shortLabel || "当前章");
    const progCard = document.createElement("div");
    progCard.className = "d-card danger-card";
    progCard.innerHTML = `
      <div class="font-serif-cn" style="font-size:14.5px;font-weight:700;color:#f4c6c8;margin-bottom:4px;">↺ 初始化阅读进度</div>
      <p style="margin:0;color:#d6c8c9;font-size:12px;">
        可仅重置当前章节，或一次性初始化全部章节进度、解锁线索与偏好设置（回到初见状态）。
      </p>
      <div class="storage-stat-list">${progressStatsHtml}</div>
      <div class="settings-action-row">
        <button id="btn-reset-current" type="button" class="btn btn-danger-outline">↺ 重置${curLabel}进度</button>
        <button id="btn-reset-all" type="button" class="btn btn-danger-outline">⚠ 初始化全部进度</button>
      </div>
    `;
    container.appendChild(progCard);

    bindTwoStepButton(
      progCard.querySelector("#btn-reset-current"),
      `↺ 重置${curLabel}进度`,
      `确认重置${curLabel}？（再点一次）`,
      async () => {
        if (!CH) return;
        try { localStorage.removeItem(SAVE_PREFIX + CH.id); } catch (e) {}
        closeDrawer();
        State.pausedByOverlay = false;
        const ok = await loadChapter(CH.id, false);
        if (ok) {
          goToNode(0);
          showFactToast("进度已重置", `${CH.shortLabel}《${CH.title}》已回到第 1 拍初始状态。`);
        }
      }
    );

    bindTwoStepButton(
      progCard.querySelector("#btn-reset-all"),
      "⚠ 初始化全部进度",
      "确认清空全部章节进度？（再点一次）",
      async () => {
        try {
          Object.keys(localStorage).forEach(k => {
            if (k.startsWith("dramaread_")) localStorage.removeItem(k);
          });
        } catch (e) {}
        clearAutoTimer();
        clearOverlayTimer();
        SoundEngine.stopSpeech();
        SoundEngine.userOverrides = {};
        SoundEngine.useOfflineAudio = true;
        SoundEngine.ensureCastForAllChapters();
        BookStats.totalSeconds = 0;
        BookStats.byChapter = {};
        BookStats.echoChoices = {};
        State.autoPlay = true;
        State.speed = 1.0;
        State.showEnSource = true;
        State.showEnSourceExplicit = false;
        State.pausedByOverlay = false;
        State.started = false;
        updateSpeedButton();
        updateAutoplayButton();
        setDossierDot(false);
        closeDrawer();
        selectedCurtainId = CATALOG[0]?.id || "ch01";
        selectedCurtainArc = getArcForChapter(selectedCurtainId);
        renderCurtainPicker();
        await loadChapter(selectedCurtainId, false);
        renderCurtainPicker();
        const curtain = $("curtain-screen");
        curtain.classList.remove("hidden");
        requestAnimationFrame(() => { curtain.style.opacity = "1"; });
        showFactToast("已初始化全部进度", "所有章节存档与偏好已恢复初始状态。");
      }
    );

    // 2. Priority Multi-Bucket Offline Cache Card
    const cacheCard = document.createElement("div");
    cacheCard.className = "d-card";
    cacheCard.innerHTML = `
      <div class="font-serif-cn" style="font-size:14.5px;font-weight:700;color:#ebd08c;margin-bottom:4px;">📦 按章智能离线缓存（PWA）</div>
      <p style="margin:0;color:#c9beaa;font-size:12px;">
        当前采用<strong>按章隔离缓存</strong>：优先加载并缓存正在阅读的章节，读至 60% 自动静默预取下一章；更新程序不会清空已下载章节。<strong style="color:#9be8c3;">清理缓存不会删除阅读进度。</strong>
      </p>
      <div id="cache-status-line" class="storage-stat-list">
        <span class="storage-stat-pill">正在检测多桶离线缓存…</span>
      </div>
      <div id="chapter-cache-list" class="chapter-cache-list"></div>
      <div class="settings-action-row">
        <button id="btn-clear-cache" type="button" class="btn btn-danger-outline">🧹 清空全部离线缓存</button>
        <button id="btn-reload-after-cache" type="button" class="btn btn-primary hidden" style="padding:7px 14px;font-size:12px;">↻ 立即刷新重新加载</button>
      </div>
    `;
    container.appendChild(cacheCard);

    const statusEl = cacheCard.querySelector("#cache-status-line");
    const chapterListEl = cacheCard.querySelector("#chapter-cache-list");

    const inspectBucketUrls = async (cacheName) => {
      try {
        const has = await caches.has(cacheName);
        if (!has) return new Set();
        const c = await caches.open(cacheName);
        const reqs = await c.keys();
        return new Set(reqs.map(r => r.url));
      } catch (e) {
        return new Set();
      }
    };

    const refreshCacheStatus = async () => {
      if (!cacheCard.isConnected) {
        swCacheStatusRefreshHook = null;
        return;
      }
      try {
        if (!("caches" in window)) {
          statusEl.innerHTML = `<span class="storage-stat-pill">当前浏览器环境未启用 Cache Storage</span>`;
          chapterListEl.innerHTML = "";
          return;
        }
        const keys = await caches.keys();
        const shellKey = keys.find(k => k.startsWith(SHELL_CACHE_PREFIX)) || null;
        const shellUrls = shellKey ? await inspectBucketUrls(shellKey) : new Set();
        const sharedUrls = await inspectBucketUrls(SHARED_CACHE_NAME);

        if (!keys.length) {
          statusEl.innerHTML = `<span class="storage-stat-pill" style="color:#9be8c3;">当前无离线缓存（0 项）</span>`;
        } else {
          statusEl.innerHTML = `
            <span class="storage-stat-pill">引擎外壳：${shellKey ? `${escapeHtml(shellKey.replace(SHELL_CACHE_PREFIX, ""))} (${shellUrls.size} 项)` : "未缓存"}</span>
            <span class="storage-stat-pill">跨章共享角色：${sharedUrls.size} 项</span>
          `;
        }

        const rows = [];
        for (const meta of CATALOG) {
          const bucketName = getChapterBucketName(meta);
          const ownCached = await inspectBucketUrls(bucketName);
          const ownExpected = getChapterOwnUrls(meta).map(u => new URL(u, window.location.href).href);
          const sharedExpected = getChapterSharedUrls(meta).map(u => new URL(u, window.location.href).href);

          let ownHit = 0;
          let sharedHit = 0;
          ownExpected.forEach(u => { if (ownCached.has(u)) ownHit++; });
          sharedExpected.forEach(u => { if (sharedUrls.has(u)) sharedHit++; });
          const totalExpected = ownExpected.length + sharedExpected.length;
          const totalHit = ownHit + sharedHit;
          const isComplete = ownExpected.length > 0 && ownHit >= ownExpected.length && sharedHit >= sharedExpected.length;
          const isPartial = ownHit > 0 && !isComplete;
          const isCurrent = CH && CH.id === meta.id;

          const badgeClass = isComplete ? "ready" : isPartial ? "partial" : "empty";
          const badgeText = isComplete
            ? `✓ 已离线 (${totalHit}/${totalExpected})`
            : isPartial
              ? `部分缓存 (${ownHit}/${ownExpected.length} 本章)`
              : "未缓存";

          rows.push(`
            <div class="chapter-cache-row">
              <div class="chapter-cache-meta">
                <div class="chapter-cache-title font-serif-cn">
                  ${escapeHtml(meta.shortLabel)}：${escapeHtml(meta.title)}
                  ${isCurrent ? `<span class="chapter-cache-cur">当前阅读</span>` : ""}
                </div>
                <div class="chapter-cache-sub">
                  <span class="chapter-cache-badge ${badgeClass}">${badgeText}</span>
                  <span>约 ${escapeHtml(meta.sizeLabel)}</span>
                </div>
              </div>
              <div class="chapter-cache-actions">
                ${!isComplete
                  ? `<button type="button" class="btn btn-ghost chapter-cache-btn" data-cache-action="download" data-ch="${meta.id}">⬇ 缓存</button>`
                  : ""}
                ${ownCached.size > 0
                  ? `<button type="button" class="btn btn-ghost chapter-cache-btn danger" data-cache-action="delete" data-ch="${meta.id}">✕ 清理</button>`
                  : ""}
              </div>
            </div>
          `);
        }

        chapterListEl.innerHTML = rows.join("");
        chapterListEl.querySelectorAll("[data-cache-action]").forEach(btn => {
          btn.onclick = async () => {
            const action = btn.getAttribute("data-cache-action");
            const chId = btn.getAttribute("data-ch");
            const meta = CATALOG_MAP[chId];
            if (!meta) return;
            btn.disabled = true;
            if (action === "download") {
              btn.textContent = "缓存中…";
              const sent = await requestChapterCache(chId, "active", true);
              if (!sent) {
                // Direct fallback when SW isn't controlling yet
                try {
                  const chCache = await caches.open(getChapterBucketName(meta));
                  await Promise.all(getChapterOwnUrls(meta).map(u => chCache.add(u).catch(() => {})));
                  const shCache = await caches.open(SHARED_CACHE_NAME);
                  await Promise.all(getChapterSharedUrls(meta).map(u => shCache.add(u).catch(() => {})));
                } catch (e) {}
                refreshCacheStatus();
              }
            } else if (action === "delete") {
              btn.textContent = "清理中…";
              await deleteChapterCache(chId);
              showFactToast("已清理单章缓存", `${meta.shortLabel}独立离线资源已释放，阅读进度不受影响。`);
              refreshCacheStatus();
            }
          };
        });
      } catch (e) {
        statusEl.innerHTML = `<span class="storage-stat-pill">无法读取缓存状态</span>`;
      }
    };

    swCacheStatusRefreshHook = () => refreshCacheStatus();
    refreshCacheStatus();

    const clearBtn = cacheCard.querySelector("#btn-clear-cache");
    const reloadBtn = cacheCard.querySelector("#btn-reload-after-cache");
    reloadBtn.onclick = () => location.reload();

    bindTwoStepButton(
      clearBtn,
      "🧹 清空全部离线缓存",
      "确认清空全部离线缓存？（再点一次）",
      async () => {
        clearBtn.disabled = true;
        clearBtn.textContent = "正在清理…";
        let deletedCaches = 0;
        let deletedEntries = 0;
        try {
          if ("caches" in window) {
            const keys = await caches.keys();
            for (const k of keys) {
              const c = await caches.open(k);
              deletedEntries += (await c.keys()).length;
              await caches.delete(k);
              deletedCaches++;
            }
          }
          if ("serviceWorker" in navigator) {
            const regs = await navigator.serviceWorker.getRegistrations();
            for (const r of regs) await r.unregister();
          }
          activeCacheRequests.clear();
          prefetchedNextChapters.clear();
        } catch (e) {}
        clearBtn.disabled = false;
        clearBtn.classList.remove("btn-danger-solid");
        clearBtn.classList.add("btn-danger-outline");
        clearBtn.textContent = "✓ 缓存已清空";
        statusEl.innerHTML = `<span class="storage-stat-pill" style="color:#9be8c3;">✓ 已清理 ${deletedCaches} 个缓存桶（共 ${deletedEntries} 项资源），阅读进度已保留</span>`;
        chapterListEl.innerHTML = "";
        reloadBtn.classList.remove("hidden");
        showFactToast("离线缓存已清空", `已清理 ${deletedEntries} 项离线资源，可点击刷新重新加载。`);
      }
    );
  }

  function renderPWAGuideDrawer(container) {
    container.innerHTML = `
      <div class="d-card highlight" style="display:flex;align-items:center;gap:14px;">
        <img src="./assets/icons/icon-192.png" alt="剧读图标" style="width:56px;height:56px;border-radius:12px;border:1px solid rgba(200,162,86,0.5);" />
        <div>
          <div class="font-serif-cn" style="font-size:15px;font-weight:700;color:#f5ede0;">剧读 · DramaRead 桌面应用</div>
          <div style="color:#c9beaa;">独立无边框窗口 · 按章智能离线缓存（当前章优先 + 读至 60% 静默预取下章）· 分章自动断点续读</div>
        </div>
      </div>
      <div class="d-card">
        <div style="color:#ebd08c;font-weight:700;margin-bottom:6px;">Chrome / Edge 桌面端（Windows / macOS）</div>
        <p style="margin:0;color:#d2c6b1;">点击浏览器地址栏右侧的 <strong>「安装 剧读」</strong> 图标（或菜单 → 保存并分享 → 将页面安装为应用），即可生成独立桌面图标与启动窗口。</p>
      </div>
      <div class="d-card">
        <div style="color:#ebd08c;font-weight:700;margin-bottom:6px;">macOS Safari / iPhone / iPad</div>
        <p style="margin:0;color:#d2c6b1;">macOS Safari 点击菜单栏 <strong>「文件 → 添加到程序坞」</strong>；iOS / iPadOS 点击底部分享按钮 → <strong>「添加到主屏幕」</strong>，即可全屏离线剧读。</p>
      </div>
    `;
  }

  function renderDossierChars(container) {
    const curAct = CH.SCRIPT[State.idx]?.act || 1;
    CH.characterOrder.forEach(key => {
      const ent = CH.ENTITIES[key];
      if (!ent) return;
      const unlocked = State.unlockedChars.has(key);
      const snap = getSpoilerSafeBio(ent, curAct);
      const card = document.createElement("div");
      card.className = `d-card ${unlocked ? "" : "locked"}`;

      if (!unlocked) {
        card.innerHTML = `<div style="color:#8f8778;">🔒 尚未登场/提及人物 · 随${CH.shortLabel}剧情推进自动解锁</div>`;
      } else {
        const emos = CH.emotionSets[key];
        const emoStrip = emos ? `
          <div class="emo-grid" style="grid-template-columns:repeat(${emos.length}, minmax(0, 1fr));">
            ${emos.map(([ek, label]) => `
              <div class="emo-tile">
                <img src="${CH.ASSETS[key + '_' + ek]}" alt="${ent.name}-${label}" loading="lazy" />
                <span>${label}</span>
              </div>
            `).join("")}
          </div>` : "";
        const headImg = ent.portrait && CH.ASSETS[ent.portrait]
          ? `<img src="${CH.ASSETS[ent.portrait]}" alt="${ent.name}" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:1.5px solid rgba(200,162,86,0.55);flex-shrink:0;" />`
          : `<div style="width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,255,255,0.16);background:#111720;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;">${ent.badge || "📜"}</div>`;

        card.innerHTML = `
          <div style="display:flex;gap:12px;">
            ${headImg}
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="font-serif-cn" style="font-size:14.5px;font-weight:700;color:#f7f0e2;">${ent.name}</span>
                <span class="font-mono" style="font-size:11px;color:#9e9482;">${ent.en}</span>
              </div>
              <div style="color:#ebd08c;font-size:11.5px;margin:2px 0 4px;">${ent.meta} · ${ent.tier}</div>
              <p style="margin:0;color:#cfc5b2;">${snap.bio}</p>
            </div>
          </div>
          ${emoStrip}
        `;
      }
      container.appendChild(card);
    });
  }

  function matchesGraphState(st) {
    if (!st) return false;
    if (st.whenRel && !State.unlockedRels.has(st.whenRel)) return false;
    if (st.whenChar && !State.unlockedChars.has(st.whenChar)) return false;
    return Boolean(st.whenRel || st.whenChar);
  }

  function resolveGraphItem(item) {
    const matched = (item.states || []).find(matchesGraphState);
    if (!matched) return item;
    const merged = { ...item, ...matched };
    if (item.pill || matched.pill) {
      merged.pill = { ...(item.pill || {}), ...(matched.pill || {}) };
    }
    return merged;
  }

  function renderDossierGraph(container) {
    const graph = CH.RELATION_GRAPH;
    let svgHtml = "";
    if (graph && Array.isArray(graph.nodes) && Array.isArray(graph.edges)) {
      const nodeMap = Object.fromEntries(graph.nodes.map(n => [n.id, n]));
      const linesHtml = graph.edges.map(rawEdge => {
        const a = nodeMap[rawEdge.from];
        const b = nodeMap[rawEdge.to];
        if (!a || !b) return "";
        const e = resolveGraphItem(rawEdge);
        const opacityAttr = e.strokeOpacity != null ? ` stroke-opacity="${e.strokeOpacity}"` : "";
        const dashAttr = e.dash ? ` stroke-dasharray="${e.dash}"` : "";
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${e.stroke || '#6c7a89'}" stroke-width="${e.strokeWidth || 2}"${opacityAttr}${dashAttr} />`;
      }).join("\n          ");

      const pillsHtml = graph.edges.map(rawEdge => {
        const a = nodeMap[rawEdge.from];
        const b = nodeMap[rawEdge.to];
        const e = resolveGraphItem(rawEdge);
        const p = e.pill;
        if (!a || !b || !p || !p.label) return "";
        const w = p.w || 96;
        const h = p.h || 20;
        const x = p.x != null ? p.x : Math.round((a.x + b.x) / 2 - w / 2);
        const y = p.y != null ? p.y : Math.round((a.y + b.y) / 2 - h / 2);
        const cx = x + w / 2;
        const ty = y + Math.round(h * 0.7);
        const strokeOpacity = p.strokeOpacity != null ? ` stroke-opacity="${p.strokeOpacity}"` : "";
        return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.round(h / 2)}" fill="${p.fill || '#13100e'}" stroke="${p.stroke || '#5c6670'}"${strokeOpacity}/>`
          + `<text x="${cx}" y="${ty}" text-anchor="middle" fill="${p.textColor || '#9e9482'}" font-size="${p.fontSize || 10.5}">${escapeHtml(p.label)}</text>`;
      }).join("\n          ");

      const nodesHtml = graph.nodes.map(rawNode => {
        const n = resolveGraphItem(rawNode);
        const dashAttr = n.dash ? ` stroke-dasharray="${n.dash}"` : "";
        const subOffset = n.subOffset != null ? n.subOffset : (n.r >= 34 ? 13 : 12);
        return `<g>`
          + `<circle cx="${n.x}" cy="${n.y}" r="${n.r || 32}" fill="${n.fill || '#1a212a'}" stroke="${n.stroke || '#c8a256'}" stroke-width="${n.strokeWidth || 1.8}"${dashAttr}/>`
          + `<text x="${n.x}" y="${n.y - 3}" text-anchor="middle" fill="${n.nameColor || '#f4ecdc'}" font-size="${n.nameSize || 12}" font-weight="bold">${escapeHtml(n.name)}</text>`
          + (n.sub ? `<text x="${n.x}" y="${n.y + subOffset}" text-anchor="middle" fill="${n.subColor || '#9e9482'}" font-size="${n.subSize || 10.5}">${escapeHtml(n.sub)}</text>` : "")
          + `</g>`;
      }).join("\n          ");

      svgHtml = `
        <svg viewBox="${graph.viewBox || '0 0 440 340'}" style="width:100%;height:auto;display:block;" font-family="system-ui, sans-serif">
          ${linesHtml}
          ${pillsHtml}
          ${nodesHtml}
        </svg>`;
    } else {
      svgHtml = `<div style="color:#9e9482;text-align:center;padding:20px;">本章暂无关系图谱数据。</div>`;
    }

    container.innerHTML = `
      <p style="margin:0;color:#b8ae9c;">告别欧洲长人名脸盲症——随${CH.shortLabel}剧情实时点亮的人物立场与暗流关系网：</p>
      <div class="d-card" style="background:#13100e;padding:12px;">${svgHtml}</div>
      <div class="d-card">
        <div style="color:#ebd08c;font-weight:700;margin-bottom:8px;">本章已收录关键伏笔线索（${State.unlockedClues.size} 条）</div>
        ${State.unlockedClues.size === 0
          ? '<div style="color:#8f8778;">继续推进剧情或点击画面热点即可收集线索。</div>'
          : `<div class="clue-chip-row" style="margin:0;">${[...State.unlockedClues].map(c => `<span class="clue-chip">✦ ${c}</span>`).join("")}</div>`}
      </div>
    `;
  }

  function renderDossierNotes(container) {
    CH.HISTORICAL_NOTES.forEach(n => {
      const unlocked = State.unlockedNotes.has(n.id);
      const div = document.createElement("div");
      div.className = `d-card ${unlocked ? "" : "locked"}`;
      div.innerHTML = `
        <div class="font-serif-cn" style="font-size:14px;font-weight:700;color:#ebd08c;margin-bottom:4px;">${unlocked ? "📜 " : "🔒 "}${n.title}</div>
        <p style="margin:0;color:#d4cab7;">${unlocked ? n.body : "推进到对应幕次后自动解锁本条历史与文本典故。"}</p>
      `;
      container.appendChild(div);
    });
  }

  function renderVoiceDrawer(container) {
    const voiceCount = SoundEngine.zhVoices.length;
    const clipCount = Object.keys(CH.AUDIO_CLIPS || {}).length;
    const intro = document.createElement("div");
    intro.className = "d-card highlight";
    intro.innerHTML = `
      <div style="font-weight:700;color:#ebd08c;margin-bottom:6px;">🎙 离线神经拟真精配引擎（本章已内置 ${clipCount} 条全角色音轨）</div>
      <p style="margin:0 0 10px;color:#d8ccb4;">
        已为旁白与全部主要角色预渲染 <strong>24kbps AAC 神经拟真情感配音（全端一致听感，iOS/微信/桌面通用）</strong>，并在离线或弱网未缓存时自动无缝降级回设备系统语音（检测到 ${voiceCount} 个中文语音）。
      </p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button id="btn-voice-src-offline" type="button" class="btn ${SoundEngine.useOfflineAudio ? "btn-primary" : "btn-ghost"}" style="font-size:12px;padding:6px 12px;">
          ✦ 离线神经精配（推荐）
        </button>
        <button id="btn-voice-src-system" type="button" class="btn ${!SoundEngine.useOfflineAudio ? "btn-primary" : "btn-ghost"}" style="font-size:12px;padding:6px 12px;">
          设备系统语音（降级）
        </button>
        ${Object.keys(SoundEngine.userOverrides || {}).length > 0
          ? `<button id="btn-voice-reset-overrides" type="button" class="btn btn-ghost" style="font-size:11.5px;padding:5px 10px;">↺ 恢复默认声优</button>`
          : ""}
      </div>
    `;
    container.appendChild(intro);

    const offBtn = intro.querySelector("#btn-voice-src-offline");
    const sysBtn = intro.querySelector("#btn-voice-src-system");
    const resetOvBtn = intro.querySelector("#btn-voice-reset-overrides");
    if (offBtn) offBtn.onclick = () => { SoundEngine.setUseOfflineAudio(true); renderDrawer(); };
    if (sysBtn) sysBtn.onclick = () => { SoundEngine.setUseOfflineAudio(false); renderDrawer(); };
    if (resetOvBtn) resetOvBtn.onclick = () => {
      SoundEngine.userOverrides = {};
      SoundEngine.ensureCastForAllChapters();
      savePrefs();
      renderDrawer();
    };

    const sampleLines = {
      narrator:  "1815年2月24日，马赛初春晴空下，暗流正在悄然涌动。",
      edmond:    "我对梅塞苔丝深信不疑——无论我当不当船长，她都会忠于我！",
      morrel:    "嘘！小声点孩子！这时候提拿破仑可是会招来灭顶之灾的！",
      danglars:  "去巴黎送大元帅那封信……天哪，这封信给了我一个绝妙主意！",
      father:    "傻孩子，快起来，你知道我吃不了多少东西。如今你平安回来了，什么苦都过去了！",
      caderousse:"嘿！爱德蒙你小子回来啦！桌上一大堆金币银币，看来你是要发大财了呀？",
      mercedes:  "我爱爱德蒙·唐泰斯，此生非他不嫁；他若死了，我便随他死！",
      fernand:   "梅塞苔丝，我苦恋十年，你就真要再拒绝我第一百次吗？"
    };

    Object.entries(CH.SPEAKERS).forEach(([key, sp]) => {
      const card = document.createElement("div");
      card.className = "d-card";
      const avatarAsset = CH.ASSETS[key + "_neutral"] || (sp.avatar && CH.ASSETS[sp.avatar]);
      const ringColorStyle = sp.ringColor ? `border-color:${escapeHtml(sp.ringColor)};` : "";
      const imgHtml = key !== "narrator" && avatarAsset
        ? `<img src="${avatarAsset}" alt="${sp.name}" class="${sp.ring || ""}" style="width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid;${ringColorStyle}flex-shrink:0;" />`
        : `<div style="width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(200,162,86,0.45);background:#121821;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">🧭</div>`;

      const optionsHtml = voiceCount > 0
        ? SoundEngine.zhVoices.map(v => `<option value="${escapeHtml(v.voiceURI)}" ${SoundEngine.casting[key] === v.voiceURI ? "selected" : ""}>${escapeHtml(v.name)} (${v.lang})</option>`).join("")
        : `<option value="">已启用 24kbps 神经拟真精配音轨</option>`;

      card.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
          ${imgHtml}
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="font-serif-cn" style="font-size:14px;font-weight:700;color:#f7f0e2;">${sp.name}</span>
              <span style="padding:1px 6px;border-radius:4px;background:rgba(200,162,86,0.16);color:#ebd08c;font-size:11px;">${sp.tier}</span>
            </div>
            <div style="color:#9e9482;font-size:11.5px;">${sp.age} · ${sp.voiceNote}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <select data-cast-key="${key}" class="voice-select">${optionsHtml}</select>
          <button data-test-key="${key}" type="button" class="btn btn-brass-soft">🔊 试听</button>
        </div>
      `;
      container.appendChild(card);
    });

    container.querySelectorAll("select[data-cast-key]").forEach(sel => {
      sel.onchange = () => {
        const k = sel.getAttribute("data-cast-key");
        SoundEngine.userOverrides[k] = sel.value;
        SoundEngine.casting[k] = sel.value;
        savePrefs();
      };
    });
    container.querySelectorAll("button[data-test-key]").forEach(btn => {
      btn.onclick = () => {
        const k = btn.getAttribute("data-test-key");
        const sp = CH.SPEAKERS[k];
        const firstBeat = (CH.SCRIPT || []).find(n => n.speaker === k && n.text && n.type !== "INSPECT");
        const clipUrl = SoundEngine.useOfflineAudio ? resolveNodeAudioClip(firstBeat) : null;
        const line = sp?.sampleLine || firstBeat?.text || sampleLines[k] || "试听语音";
        SoundEngine.speak(line, k, State.speed, null, true, clipUrl);
      };
    });
  }

  function formatEnSource(str) {
    return escapeHtml(String(str || "")).replace(/_([^_]+)_/g, "<em>$1</em>");
  }

  function renderSourceText(container) {
    const activeChapterId = CH.id;
    const curSourceIdx = CH.SCRIPT[State.idx]?.sourceIdx ?? 0;
    const curAct = CH.SCRIPT[State.idx]?.act ?? 1;
    const targetAct = State.sourceTargetAct || curAct;
    const jumpedFromSearch = Boolean(State.sourceTargetAct);
    State.sourceTargetAct = null;

    const ctrl = document.createElement("div");
    ctrl.className = "source-meta-bar";
    ctrl.innerHTML = `
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span id="source-edition-badge" class="source-badge">1846 英文公版全译 · 加载中…</span>
        <span style="color:#b8ae9c;font-size:12px;">${jumpedFromSearch ? `已定位至第${targetAct}幕` : "自动定位当前幕"}</span>
      </div>
      <button id="toggle-en-btn" type="button" class="btn btn-secondary" style="padding:4px 10px;font-size:11.5px;">
        ${State.showEnSource ? "隐藏英文原著" : "显示英文原著对照"}
      </button>
    `;
    container.appendChild(ctrl);

    const list = document.createElement("div");
    list.style.cssText = "display:flex;flex-direction:column;gap:14px;";
    container.appendChild(list);

    let fullSource = sourceDataCache.get(activeChapterId) || null;

    const draw = (shouldScroll = false) => {
      list.innerHTML = "";
      const badgeEl = ctrl.querySelector("#source-edition-badge");
      if (fullSource && Array.isArray(fullSource.sections) && fullSource.sections.length) {
        const totalParas = fullSource.sections.reduce((acc, s) => acc + (s.paragraphs?.length || 0), 0);
        if (badgeEl) badgeEl.textContent = `1846 英文公版无删节全文 · 共 ${totalParas} 段`;

        fullSource.sections.forEach((sec, i) => {
          const active = (sec.act ? sec.act === targetAct : i === curSourceIdx);
          const box = document.createElement("div");
          box.className = `d-card ${active ? "highlight" : ""}`;
          const pairsHtml = (sec.paragraphs || []).map(p => `
            <div class="source-para-pair">
              <div class="font-serif-cn source-para-cn">${escapeHtml(p.cn || "")}</div>
              ${State.showEnSource && p.en ? `<div class="source-para-en">${formatEnSource(p.en)}</div>` : ""}
            </div>
          `).join("");
          box.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <span class="font-serif-cn" style="font-size:14px;font-weight:700;color:${active ? "#ebd08c" : "#d8ccb4"};">${escapeHtml(sec.title || `第${sec.act || i + 1}幕`)}</span>
              ${active ? `<span style="padding:2px 7px;border-radius:4px;background:rgba(200,162,86,0.2);color:#ebd08c;font-size:11px;flex-shrink:0;">${jumpedFromSearch ? "检索定位幕" : "当前播放幕"}</span>` : ""}
            </div>
            <div class="source-para-list">${pairsHtml}</div>
          `;
          list.appendChild(box);
          if (shouldScroll && active) setTimeout(() => box.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);
        });
      } else {
        if (badgeEl) badgeEl.textContent = "1846 英文公版原著直译 · 离线摘录";
        (CH.SOURCE_SECTIONS || []).forEach((sec, i) => {
          const active = sec.act ? sec.act === targetAct : i === curSourceIdx;
          const box = document.createElement("div");
          box.className = `d-card ${active ? "highlight" : ""}`;
          box.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <span class="font-serif-cn" style="font-size:14px;font-weight:700;color:${active ? "#ebd08c" : "#d8ccb4"};">${escapeHtml(sec.title)}</span>
              ${active ? `<span style="padding:2px 7px;border-radius:4px;background:rgba(200,162,86,0.2);color:#ebd08c;font-size:11px;">${jumpedFromSearch ? "检索定位段" : "当前播放段落"}</span>` : ""}
            </div>
            <div class="font-serif-cn source-cn">${escapeHtml(sec.cn || "")}</div>
            ${State.showEnSource && sec.en ? `<div class="source-en">${formatEnSource(sec.en)}</div>` : ""}
          `;
          list.appendChild(box);
          if (shouldScroll && active) setTimeout(() => box.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);
        });
      }
    };

    draw(true);

    if (!fullSource) {
      ensureChapterSource(activeChapterId).then(loaded => {
        if (!loaded || !CH || CH.id !== activeChapterId || !container.isConnected) return;
        fullSource = loaded;
        draw(true);
      });
    }

    ctrl.querySelector("#toggle-en-btn").onclick = (e) => {
      State.showEnSource = !State.showEnSource;
      State.showEnSourceExplicit = true;
      savePrefs();
      e.target.textContent = State.showEnSource ? "隐藏英文原著" : "显示英文原著对照";
      draw(false);
    };
  }

  function renderBacklogDrawer(container) {
    const frontierIdx = Math.min(CH.SCRIPT.length - 1, Math.max(State.idx, State.maxReachedIdx || 0));
    const intro = document.createElement("div");
    intro.className = "d-card highlight";
    intro.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
        <span class="font-serif-cn" style="font-weight:700;color:#ebd08c;">📜 本章已读台词回看</span>
        <span class="font-mono" style="font-size:11px;color:#b8ae9c;">第 ${State.idx + 1} / ${CH.SCRIPT.length} 拍</span>
      </div>
      <p style="margin:0;color:#c9beaa;font-size:12px;">仅展示已推进到的台词（严格零剧透）。点击任意一句即可回跳至该拍并重新朗读。</p>
    `;
    container.appendChild(intro);

    const list = document.createElement("div");
    list.style.cssText = "display:flex;flex-direction:column;gap:8px;";
    container.appendChild(list);

    let lastAct = null;
    let currentCard = null;
    for (let i = 0; i <= frontierIdx; i++) {
      const node = CH.SCRIPT[i];
      if (!node || !node.text) continue;
      if (node.act !== lastAct) {
        lastAct = node.act;
        const actObj = CH.ACTS.find(a => a.id === node.act);
        const hdr = document.createElement("div");
        hdr.style.cssText = "font-size:11.5px;color:#ebd08c;font-weight:700;padding:6px 2px 2px;letter-spacing:0.06em;";
        hdr.textContent = actObj ? `${actObj.label} · ${actObj.title}` : `第${node.act}幕`;
        list.appendChild(hdr);
      }

      const sp = CH.SPEAKERS?.[node.speaker] || CH.SPEAKERS?.narrator || { name: "旁白" };
      const shortName = (sp.name || "旁白").split("·")[0];
      const color = getSpeakerAccentColor(node.speaker);
      const isCur = i === State.idx;
      const item = document.createElement("button");
      item.type = "button";
      item.className = `backlog-item${isCur ? " current" : ""}`;
      item.style.setProperty("--sp-color", color);
      item.style.textAlign = "left";
      item.style.width = "100%";
      item.style.opacity = isCur ? "1" : "0.92";
      if (isCur) {
        item.style.borderColor = "rgba(235, 208, 140, 0.55)";
        item.style.background = "rgba(200, 162, 86, 0.14)";
        currentCard = item;
      }
      item.innerHTML = `
        <span class="backlog-sp font-serif-cn" style="min-width:62px;">${escapeHtml(shortName)}</span>
        <span class="backlog-txt" style="white-space:normal;overflow:visible;text-overflow:clip;line-height:1.55;">${escapeHtml(node.text)}</span>
        <span class="backlog-replay" style="opacity:0.85;flex-shrink:0;">${isCur ? "当前" : `↺ #${i + 1}`}</span>
      `;
      item.onclick = () => {
        closeDrawer();
        goToNode(i, true);
      };
      list.appendChild(item);
    }

    if (currentCard) {
      setTimeout(() => currentCard.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
    }
  }

  function renderAuditTable(container) {
    const total = CH.FACT_MANIFEST.length;
    const covered = State.coveredFacts.size;
    const pct = Math.round((covered / total) * 100);
    container.innerHTML = `
      <div class="d-card highlight">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-weight:700;color:#f5ede0;">${CH.shortLabel} · 原著信息保真审计</span>
          <span class="font-mono" style="font-weight:700;color:#7fd4ad;">${pct}% (${covered}/${total})</span>
        </div>
        <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%;"></div></div>
        <p style="margin:0;color:#b8ae9c;">${CH.shortLabel}原著共拆解为 ${total} 条不可删减的原子事实。点击任意尚未点亮的条目可直接补读并记入吸收度。</p>
      </div>
    `;

    CH.FACT_MANIFEST.forEach(f => {
      const done = State.coveredFacts.has(f.id);
      const row = document.createElement("div");
      row.className = `d-card ${done ? "done" : ""}`;
      if (!done) row.style.cursor = "pointer";
      row.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="font-mono" style="font-size:11px;padding:1px 6px;border-radius:4px;background:${done ? 'rgba(127,212,173,0.2)' : 'rgba(255,255,255,0.1)'};color:${done ? '#7fd4ad' : '#9e9482'};">${f.id}</span>
            <span style="font-weight:600;color:${done ? '#f5ede0' : '#c8bda8'};">${f.label}</span>
          </div>
          <span style="font-size:11px;color:${done ? '#7fd4ad' : '#ebd08c'};">${done ? "✓ 已吸收" : `第${f.act}幕 · ${f.mode}`}</span>
        </div>
        <p style="margin:0;color:#c5bba8;">${f.detail}</p>
      `;
      if (!done) {
        row.onclick = () => { State.coveredFacts.add(f.id); updateCoverageUI(); saveProgress(); renderDrawer(); };
      }
      container.appendChild(row);
    });
  }

  /* ---------- Zero-Spoiler Local Full-Corpus Knowledge Search ---------- */
  function isEntityUnlockedForSearch(entId, ent, frontierAct, frontierIdx) {
    if (!ent) return false;
    if (Array.isArray(ent.bioByAct) && ent.bioByAct.length > 0) {
      if (!ent.bioByAct.some(t => t.minAct <= frontierAct)) return false;
    }
    if (ent.kind === "char" && ent.portrait && CH.ASSETS[ent.portrait]) {
      if (State.unlockedChars.has(entId)) return true;
      const aliases = ent.aliases || [ent.name];
      for (let i = 0; i <= frontierIdx && i < CH.SCRIPT.length; i++) {
        const b = CH.SCRIPT[i];
        if (!b || b.act > frontierAct) continue;
        if (b.speaker === entId) return true;
        if (b.text && aliases.some(al => b.text.includes(al))) return true;
      }
      return false;
    }
    return true;
  }

  function getUnlockedSearchEntities(frontierAct, frontierIdx) {
    return Object.entries(CH.ENTITIES || {}).filter(([id, ent]) =>
      isEntityUnlockedForSearch(id, ent, frontierAct, frontierIdx)
    );
  }

  function searchChapterKnowledge(rawQuery) {
    const query = String(rawQuery || "").trim();
    const frontierAct = State.maxUnlockedAct || 1;
    const frontierIdx = Math.min(CH.SCRIPT.length - 1, Math.max(State.idx, State.maxReachedIdx || 0));
    const qClean = query.toLowerCase().replace(/[？?!！。，,、·《》“”"'()（）\s]+/g, "");
    if (!qClean) return { results: [], lockedHint: null, frontierAct };

    const intents = {
      age: /几岁|多大|年龄|年纪|岁数/.test(qClean),
      money: /多少钱|几多|欠|债|法郎|路易|钱|薪|工资|收入|借|金币|银币/.test(qClean),
      origin: /从哪|哪来|哪里来|去哪|航线|经过|驶|停靠|来自|在哪|地点|地方/.test(qClean),
      who: /是谁|什么人|身份|干嘛|干什么|关系|介绍/.test(qClean),
      why: /为什么|为何|怎么会|原因|动机|阴谋|目的/.test(qClean)
    };

    // Match entity aliases (both unlocked and locked, so locked entities trigger zero-spoiler notice instead of leaking)
    const matchedEntityIds = new Set();
    const matchedEntityTerms = [];
    const lockedMentions = [];
    Object.entries(CH.ENTITIES || {}).forEach(([entId, ent]) => {
      const terms = [ent.name, ent.en, ...(ent.aliases || [])].filter(Boolean);
      const hitTerm = terms.find(t => t.length >= 2 && qClean.includes(String(t).toLowerCase()));
      if (hitTerm) {
        if (isEntityUnlockedForSearch(entId, ent, frontierAct, frontierIdx)) {
          matchedEntityIds.add(entId);
          matchedEntityTerms.push(hitTerm.toLowerCase());
        } else {
          lockedMentions.push(ent.name);
        }
      }
    });

    if (lockedMentions.length > 0 && matchedEntityIds.size === 0) {
      return {
        results: [],
        lockedHint: `「${lockedMentions.join("、")}」尚未在当前已推进的第 1–${frontierAct} 幕登场，离线零剧透知识库已自动屏蔽后续剧透，继续追番解锁后即可检索。`,
        frontierAct
      };
    }

    // Build semantic query tokens (entity terms + stripped content terms + CJK 2-grams)
    const stripped = qClean
      .replace(/请问|一下|是谁|什么人|几岁|多大|年龄|年纪|岁数|多少钱|多少|从哪|哪里来|哪来|哪里|为什么|为何|怎么会|怎么|什么|了吗|欠了|说了|干了/g, " ")
      .replace(/[的了呢吗啊吧呀在有是和与给把被向到里中这那个位条些]/g, " ")
      .trim();
    const rawTokens = new Set();
    matchedEntityTerms.forEach(t => rawTokens.add(t));
    stripped.split(/\s+/).filter(Boolean).forEach(seg => {
      if (seg.length >= 2) rawTokens.add(seg);
      if (/^[\u4e00-\u9fa5]{3,}$/.test(seg)) {
        for (let i = 0; i < seg.length - 1; i++) rawTokens.add(seg.slice(i, i + 2));
      }
    });
    if (intents.money) ["法郎", "路易", "欠", "债", "薪", "币", "钱"].forEach(w => { if (qClean.includes(w)) rawTokens.add(w); });
    if (intents.origin) ["士麦那", "斯米尔纳", "那不勒斯", "厄尔巴", "马赛", "港", "村", "街"].forEach(w => { if (qClean.includes(w)) rawTokens.add(w); });
    const tokens = [...rawTokens].filter(t => t.length >= 2 || /^[欠债钱岁鱼酒信船]$/.test(t));

    const scoreText = (haystack, baseWeight = 1) => {
      const low = String(haystack || "").toLowerCase();
      if (!low) return 0;
      let sc = 0;
      if (qClean.length >= 2 && low.includes(qClean)) sc += 26 * baseWeight;
      for (const et of matchedEntityTerms) {
        if (low.includes(et)) sc += 14 * baseWeight;
      }
      for (const tk of tokens) {
        if (matchedEntityTerms.includes(tk)) continue;
        if (low.includes(tk)) sc += (tk.length >= 3 ? 8 : 5) * baseWeight;
      }
      return sc;
    };

    const findBeatForFact = (factId) => {
      for (let i = 0; i <= frontierIdx && i < CH.SCRIPT.length; i++) {
        const b = CH.SCRIPT[i];
        if (!b || b.act > frontierAct) continue;
        if ((b.covers || []).includes(factId)) return i;
        if ((b.hotspots || []).some(h => (h.covers || []).includes(factId))) return i;
        if ((b.choice?.options || []).some(o => (o.covers || []).includes(factId))) return i;
      }
      return -1;
    };

    const candidates = [];

    // 1. Unlocked ENTITIES (strictly bioByAct <= frontierAct)
    getUnlockedSearchEntities(frontierAct, frontierIdx).forEach(([entId, ent]) => {
      const snap = getSpoilerSafeBio(ent, frontierAct);
      let sc = 0;
      if (matchedEntityIds.has(entId)) sc += 32;
      sc += scoreText(`${ent.name} ${ent.en || ""} ${(ent.aliases || []).join(" ")}`, 1.4);
      sc += scoreText(`${ent.meta || ""} ${snap.bio || ""} ${snap.rel || ""}`, 0.9);
      if (matchedEntityIds.has(entId) && intents.age && /岁/.test(ent.meta || "")) sc += 28;
      if (matchedEntityIds.has(entId) && intents.who) sc += 16;
      if (matchedEntityIds.has(entId) && intents.origin && /港|村|街|岛|堡|商船|酒馆|马赛|士麦那|斯米尔纳|的里雅斯特|那不勒斯|厄尔巴/.test(`${ent.meta || ""} ${snap.bio || ""}`)) sc += 16;
      if (intents.money && /法郎|路易|欠|债|薪|币|钱/.test(`${ent.meta || ""} ${snap.bio || ""} ${snap.rel || ""}`)) sc += 12;

      if (sc >= 12) {
        const firstMentionIdx = (() => {
          const als = ent.aliases || [ent.name];
          for (let i = 0; i <= frontierIdx && i < CH.SCRIPT.length; i++) {
            const b = CH.SCRIPT[i];
            if (b && b.act <= frontierAct && (b.speaker === entId || (b.text && als.some(a => b.text.includes(a))))) return i;
          }
          return -1;
        })();
        const actions = [{ label: `查看「${ent.name}」档案`, type: "entity", entityId: entId }];
        if (firstMentionIdx >= 0) {
          actions.push({ label: `↺ 回听第${firstMentionIdx + 1}拍`, type: "beat", beatIdx: firstMentionIdx });
        }
        candidates.push({
          score: sc,
          sourceType: "entity",
          badge: ent.kind === "char" ? "人物档案" : "地点与名词",
          title: `${ent.name}${ent.meta ? `（${ent.meta}）` : ""}`,
          body: `${snap.bio}${snap.rel ? `\n当前局势：${snap.rel}` : ""}`,
          actions
        });
      }
    });

    // 2. Unlocked FACT_MANIFEST (strictly act <= frontierAct)
    let lockedFactHit = false;
    (CH.FACT_MANIFEST || []).forEach(f => {
      const factHay = `${f.label} ${f.detail}`;
      const isUnlocked = f.act <= frontierAct;
      let sc = scoreText(factHay, 1.15);
      if (intents.money && /法郎|路易|欠|债|薪|币|钱|\d+/.test(factHay)) sc += (sc > 0 ? 22 : 0);
      if (intents.origin && /驶|停靠|起航|返航|士麦那|斯米尔纳|的里雅斯特|那不勒斯|厄尔巴|港|岛|街|村|酒馆|来自|前往/.test(factHay)) sc += (sc > 0 ? 20 : 0);
      if (intents.age && /岁/.test(factHay)) sc += (sc > 0 ? 18 : 0);
      if (intents.why && sc > 0) sc += 6;

      if (!isUnlocked) {
        if (sc >= 18) lockedFactHit = true;
        return;
      }
      if (sc >= 11) {
        const beatIdx = findBeatForFact(f.id);
        const actions = [{ label: `📖 查看第${f.act}幕原文`, type: "source", act: f.act }];
        if (beatIdx >= 0) actions.push({ label: `↺ 回听第${beatIdx + 1}拍`, type: "beat", beatIdx });
        candidates.push({
          score: sc,
          sourceType: "fact",
          badge: `原著要点 · 第${f.act}幕`,
          title: f.label,
          body: f.detail,
          actions
        });
      }
    });

    // 3. QA_PRESETS (chapter-anchored curated Q&As)
    (CH.QA_PRESETS || []).forEach(p => {
      let sc = scoreText(`${p.q} ${p.a}`, 1.0);
      const kwHits = (p.keywords || []).filter(k => k && qClean.includes(String(k).toLowerCase())).length;
      if (kwHits > 0) sc += kwHits * 14;
      if (intents.why && sc > 0) sc += 10;
      if (intents.money && /法郎|路易|欠|债|60|140|金币|钱/.test(`${p.q} ${p.a}`) && sc > 0) sc += 12;
      if (sc >= 14) {
        candidates.push({
          score: sc,
          sourceType: "preset",
          badge: "核心导读",
          title: p.q,
          body: p.a,
          actions: [{ label: "📖 对照本章原文", type: "source", act: CH.SCRIPT[State.idx]?.act || 1 }]
        });
      }
    });

    // 4. Unlocked HISTORICAL_NOTES
    (CH.HISTORICAL_NOTES || []).forEach(n => {
      if (!State.unlockedNotes.has(n.id)) return;
      const sc = scoreText(`${n.title} ${n.body}`, 1.05);
      if (sc >= 12) {
        candidates.push({
          score: sc,
          sourceType: "note",
          badge: "时代考据",
          title: n.title,
          body: n.body,
          actions: [{ label: "🗂 打开时代注释", type: "notes" }]
        });
      }
    });

    // 5. Already-reached SCRIPT beats (strictly idx <= frontierIdx && act <= frontierAct)
    for (let i = 0; i <= frontierIdx && i < CH.SCRIPT.length; i++) {
      const b = CH.SCRIPT[i];
      if (!b || b.act > frontierAct || !b.text) continue;
      const spName = (CH.SPEAKERS?.[b.speaker]?.name || "旁白").split("·")[0];
      let sc = scoreText(`${spName} ${b.text}`, 0.9);
      if (intents.money && /法郎|路易|欠|债|薪|币|钱/.test(b.text) && sc > 0) sc += 12;
      if (intents.origin && /斯米尔纳|的里雅斯特|那不勒斯|厄尔巴|港|驶|停靠|来自|返航/.test(b.text) && sc > 0) sc += 14;
      if (intents.age && /岁/.test(b.text) && sc > 0) sc += 12;

      if (sc >= 12) {
        candidates.push({
          score: sc,
          sourceType: "beat",
          badge: `已读台词 · 第${i + 1}拍`,
          title: `${spName}（第${b.act}幕 · ${b.location || ""}）`,
          body: b.text,
          actions: [
            { label: `↺ 回听第${i + 1}拍`, type: "beat", beatIdx: i },
            { label: `📖 第${b.act}幕原文`, type: "source", act: b.act }
          ]
        });
      }

      if (b.type === "INSPECT" && Array.isArray(b.hotspots)) {
        b.hotspots.forEach(h => {
          const hsc = scoreText(`${h.title} ${h.detail}`, 0.95);
          if (hsc >= 12) {
            candidates.push({
              score: hsc,
              sourceType: "beat",
              badge: `场景细节 · 第${b.act}幕`,
              title: h.title,
              body: h.detail,
              actions: [{ label: `↺ 回到场景勘察`, type: "beat", beatIdx: i }]
            });
          }
        });
      }
    }

    candidates.sort((a, b) => b.score - a.score);

    // Deduplicate & cap at 4 diverse high-signal cards (at most 2 beat cards)
    const results = [];
    const seenKeys = new Set();
    let beatCount = 0;
    for (const c of candidates) {
      const k = `${c.sourceType}:${c.title}`;
      if (seenKeys.has(k)) continue;
      if (c.sourceType === "beat") {
        if (beatCount >= 2) continue;
        beatCount++;
      }
      seenKeys.add(k);
      results.push(c);
      if (results.length >= 4) break;
    }

    const lockedHint = results.length === 0 && (lockedMentions.length > 0 || lockedFactHit)
      ? (lockedMentions.length
          ? `「${lockedMentions.join("、")}」尚未在当前已推进的第 1–${frontierAct} 幕登场，离线零剧透知识库已自动屏蔽后续剧透，继续追番解锁后即可检索。`
          : `你查询的细节涉及尚未推进到的后续幕次，离线零剧透知识库已自动屏蔽，继续追番解锁后即可检索。`)
      : null;

    return { results, lockedHint, frontierAct };
  }

  function renderAskDrawer(container) {
    const frontierAct = State.maxUnlockedAct || 1;
    const frontierIdx = Math.min(CH.SCRIPT.length - 1, Math.max(State.idx, State.maxReachedIdx || 0));
    const unlockedEnts = getUnlockedSearchEntities(frontierAct, frontierIdx);

    container.innerHTML = `
      <div class="d-card highlight">
        <strong style="color:#ebd08c;display:block;margin-bottom:4px;">🔍 离线零剧透知识库（锚定${CH.shortLabel} · 第 1–${frontierAct} 幕）</strong>
        纯本地即时检索，自动检索已解锁人物档案、原著要点、时代考据与已读台词，严格屏蔽未读幕次防剧透（非联网 AI）。
      </div>
      <form id="qa-form" class="qa-form">
        <input id="qa-input" type="text" class="qa-input" placeholder="试试搜：人物年龄、欠款金额、航线地名或台词关键词…" />
        <button type="submit" class="btn btn-primary" style="padding:7px 14px;font-size:12px;">检索</button>
      </form>
      <div id="qa-chips" style="display:flex;flex-wrap:wrap;gap:6px;"></div>
      <div id="qa-thread" style="display:flex;flex-direction:column;gap:10px;min-height:150px;"></div>
    `;

    const chips = container.querySelector("#qa-chips");
    CH.QA_PRESETS.forEach(item => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-ghost";
      b.style.whiteSpace = "normal";
      b.style.textAlign = "left";
      b.textContent = "✦ " + item.q;
      b.onclick = () => {
        State.chatHistory.push({ role: "user", text: item.q });
        State.chatHistory.push({
          role: "bot",
          results: [{
            badge: "核心导读",
            title: item.q,
            body: item.a,
            actions: [{ label: "📖 对照本章原文", type: "source", act: CH.SCRIPT[State.idx]?.act || 1 }]
          }]
        });
        renderThread();
      };
      chips.appendChild(b);
    });

    const executeAction = (act) => {
      if (!act) return;
      if (act.type === "entity" && act.entityId) {
        closeDrawer();
        openEntityPopover(act.entityId);
      } else if (act.type === "source") {
        State.sourceTargetAct = act.act || (CH.SCRIPT[State.idx]?.act || 1);
        State.activeDrawer = "source";
        State.drawerSubTab = "text";
        renderDrawer();
      } else if (act.type === "beat" && typeof act.beatIdx === "number") {
        closeDrawer();
        goToNode(act.beatIdx, true);
      } else if (act.type === "notes") {
        State.activeDrawer = "dossier";
        State.drawerSubTab = "notes";
        renderDrawer();
      }
    };

    const runQuery = (q) => {
      const clean = String(q || "").trim();
      if (!clean) return;
      const out = searchChapterKnowledge(clean);
      State.chatHistory.push({ role: "user", text: clean });
      State.chatHistory.push({
        role: "bot",
        query: clean,
        results: out.results,
        lockedHint: out.lockedHint,
        frontierAct: out.frontierAct
      });
      renderThread();
    };

    const renderThread = () => {
      const thread = container.querySelector("#qa-thread");
      thread.innerHTML = "";
      if (State.chatHistory.length === 0) {
        const empty = document.createElement("div");
        empty.className = "d-card";
        empty.style.color = "#b8ae9c";
        empty.innerHTML = `
          <div style="font-size:12px;color:#ebd08c;font-weight:700;margin-bottom:6px;">已解锁快速检索词条（点击直达）</div>
          <div class="ask-entity-row" style="display:flex;flex-wrap:wrap;gap:6px;"></div>
        `;
        const row = empty.querySelector(".ask-entity-row");
        unlockedEnts.slice(0, 12).forEach(([entId, ent]) => {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "ask-jump-btn";
          chip.textContent = ent.name;
          chip.onclick = () => runQuery(ent.name);
          row.appendChild(chip);
        });
        thread.appendChild(empty);
        return;
      }

      State.chatHistory.forEach(msg => {
        if (msg.role === "user") {
          const box = document.createElement("div");
          box.className = "d-card highlight";
          box.style.marginLeft = "28px";
          box.innerHTML = `<div style="font-size:11px;color:#ebd08c;margin-bottom:2px;">你的检索</div>${escapeHtml(msg.text)}`;
          thread.appendChild(box);
          return;
        }

        const wrap = document.createElement("div");
        wrap.style.cssText = "display:flex;flex-direction:column;gap:8px;margin-right:8px;";

        if (Array.isArray(msg.results) && msg.results.length > 0) {
          msg.results.forEach(res => {
            const card = document.createElement("div");
            card.className = "ask-result-card";
            card.innerHTML = `
              <div class="ask-result-head">
                <span class="ask-source-badge">${escapeHtml(res.badge || "知识库")}</span>
                <span class="ask-result-title font-serif-cn">${escapeHtml(res.title || "")}</span>
              </div>
              <div class="ask-result-body">${escapeHtml(res.body || "").replace(/\n/g, "<br/>")}</div>
              <div class="ask-result-actions"></div>
            `;
            const actWrap = card.querySelector(".ask-result-actions");
            (res.actions || []).forEach(a => {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "ask-jump-btn";
              btn.textContent = a.label;
              btn.onclick = () => executeAction(a);
              actWrap.appendChild(btn);
            });
            wrap.appendChild(card);
          });
        } else {
          const miss = document.createElement("div");
          miss.className = "ask-result-card ask-miss-card";
          const noticeText = msg.lockedHint
            ? msg.lockedHint
            : `当前为离线零剧透知识库（非联网 AI），仅检索本章已解锁至第 ${msg.frontierAct || frontierAct} 幕的人物档案、原著要点、时代考据与已读台词，暂未找到与「${msg.query || ""}」直接匹配的条目。`;
          miss.innerHTML = `
            <div class="ask-result-head">
              <span class="ask-source-badge">离线零剧透知识库</span>
              <span class="ask-result-title font-serif-cn">${msg.lockedHint ? "尚未解锁该幕内容" : "未命中直接词条"}</span>
            </div>
            <div class="ask-result-body">${escapeHtml(noticeText)}</div>
            <div style="font-size:11px;color:#b8ae9c;margin-top:8px;margin-bottom:5px;">可直接点击已解锁人物/词条查阅：</div>
            <div class="ask-result-actions"></div>
          `;
          const actWrap = miss.querySelector(".ask-result-actions");
          unlockedEnts.slice(0, 8).forEach(([entId, ent]) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "ask-jump-btn";
            btn.textContent = `查看「${ent.name}」`;
            btn.onclick = () => executeAction({ type: "entity", entityId: entId });
            actWrap.appendChild(btn);
          });
          wrap.appendChild(miss);
        }

        thread.appendChild(wrap);
      });

      const lastChild = thread.lastElementChild;
      if (lastChild) setTimeout(() => lastChild.scrollIntoView({ behavior: "smooth", block: "nearest" }), 40);
    };

    container.querySelector("#qa-form").onsubmit = (e) => {
      e.preventDefault();
      const inp = container.querySelector("#qa-input");
      const q = inp.value.trim();
      if (!q) return;
      inp.value = "";
      runQuery(q);
    };

    renderThread();
  }

  /* ---------- Full-Book Growth Tracker, Temperament Journal & Relic Cabinet ---------- */
  const BOOK_STATS_KEY = "dramaread_book_stats_v1";
  const BookStats = {
    totalSeconds: 0,
    byChapter: {},
    echoChoices: {}
  };
  let readingTimerLastTs = 0;
  let readingTimerInterval = null;

  const RELIC_ARCHIVE_MANIFEST = [
    { ch: "ch01", short: "航海日志", title: "法老号航海日志与船长遗命封记" },
    { ch: "ch02", short: "梅扬账单", title: "梅扬旧居十四苏与欠账字据" },
    { ch: "ch03", short: "加泰婚约", title: "加泰罗尼亚海湾婚约与船长委任帖" },
    { ch: "ch04", short: "左手诬信", title: "左手倒斜笔迹匿名诬告信" },
    { ch: "ch05", short: "王室拘令", title: "马赛警务专员王室拘捕令" },
    { ch: "ch06", short: "检察急件", title: "圣梅朗府检察署秘书急件" },
    { ch: "ch07", short: "厄尔巴信", title: "费拉约港密信封套与焚信灰" },
    { ch: "ch08", short: "伊夫签条", title: "伊夫堡极密收押签条" },
    { ch: "ch09", short: "抛售密函", title: "侯爵公债抛售函与御前便笺" },
    { ch: "ch10", short: "警务旧报", title: "二月二十日警务部常例密报" },
    { ch: "ch11", short: "南方急电", title: "胡安湾臂板急电与圣雅克案摘" },
    { ch: "ch12", short: "查缉密令", title: "巴黎警务部搜捕诺瓦蒂埃密令" },
    { ch: "ch13", short: "副署请愿", title: "1815年百日王朝副署请愿书" },
    { ch: "ch14", short: "大名册批", title: "1816年伊夫堡名册“无从置议”" },
    { ch: "ch15", short: "地道手记", title: "27号地道十五英尺角度勘误手记" },
    { ch: "ch16", short: "暗道地形", title: "伊夫堡四壁与铁凿地形复核录" },
    { ch: "ch17", short: "冤案草条", title: "法老号四凶因果核验草条" },
    { ch: "ch18", short: "斯帕达嘱", title: "1498年切萨雷·斯帕达隐墨遗嘱" },
    { ch: "ch19", short: "红铁验尸", title: "伊夫堡27号法定红铁验尸纪要" },
    { ch: "ch20", short: "抛海规程", title: "伊夫堡夜葬抛海班次规程签条" },
    { ch: "ch21", short: "晨航简录", title: "1829年2月28日热那亚小船晨航纪要" },
    { ch: "ch22", short: "走私账契", title: "《小阿米莉亚号》奥利奥街中立岛交割账契" },
    { ch: "ch23", short: "荒岛手记", title: "《基督山岛勘查与留守物什手记》" },
    { ch: "ch24", short: "密洞清点", title: "《基督山密洞勘查与斯帕达财富清点录》" },
    { ch: "ch25", short: "三港密卷", title: "《里窝那—热那亚—马赛“神秘人”行踪密卷》" },
    { ch: "ch26", short: "客栈探录", title: "《加尔桥客栈遗赠试探录》" },
    { ch: "ch27", short: "往事清算", title: "《加尔桥客栈往事清算卷》" },
    { ch: "ch28", short: "监狱名册", title: "《伊夫堡监狱名册与三纸原档》" },
    { ch: "ch29", short: "展期清单", title: "《莫雷尔父子公司展期票据总清单》" },
    { ch: "ch30", short: "红袋急函", title: "《水手辛巴德急函、收讫票据与嫁妆纸条》" },
    { ch: "ch31", short: "夜宴札记", title: "《弗朗茨男爵托斯卡纳航程与基督山夜宴录》" },
    { ch: "ch32", short: "罗马重逢", title: "《基督山苏醒勘洞与罗马旅馆重逢记》" }
  ];

  function resolveChoiceTraits(chapterId, node, opt, optIdx) {
    if (opt && opt.traits && typeof opt.traits === "object") return opt.traits;
    const txt = `${opt?.label || ""} ${opt?.sub || ""} ${node?.choice?.title || ""}`;
    const t = { candor: 0, cunning: 0, mercy: 0, vengeance: 0 };
    if (/坦白|实话|忠诚|诚实|遵命|直说|坚守|信守|宽恕|救|求情|祈祷|坦荡|相告|正史/.test(txt)) t.candor += 2;
    if (/隐瞒|周旋|伪装|试探|冷静|暗中|缄默|留一手|审慎|推演|算计|布局|先查|按兵|装死|佯/.test(txt)) t.cunning += 2;
    if (/饶|原谅|怜悯|陪|照料|告别|放手|不杀|护|劝|托付|守候|宽慰|忍让/.test(txt)) t.mercy += 2;
    if (/复仇|反击|质问|揭发|暴起|搏命|挥刀|誓|雪恨|追责|拼|冲|质询|破釜|毁/.test(txt)) t.vengeance += 2;
    if (t.candor + t.cunning + t.mercy + t.vengeance === 0) {
      if (opt?.isCanon) { t.candor += 1; t.cunning += 1; }
      else if (optIdx % 2 === 0) { t.vengeance += 2; }
      else { t.cunning += 1; t.mercy += 1; }
    }
    return t;
  }

  function recordEchoChoice(chapterId, node, opt, optIdx) {
    if (!chapterId || !node) return;
    const key = `${chapterId}:${node.id || State.idx}`;
    BookStats.echoChoices[key] = {
      ch: chapterId,
      optIdx: Number(optIdx) || 0,
      isCanon: Boolean(opt?.isCanon),
      traits: resolveChoiceTraits(chapterId, node, opt, optIdx),
      ts: Date.now()
    };
    saveBookStats();
  }

  function computeTemperamentProfile() {
    const entries = Object.values(BookStats.echoChoices || {});
    const raw = { candor: 3, cunning: 3, mercy: 3, vengeance: 2 };
    let canonHits = 0;
    entries.forEach(e => {
      if (e.isCanon) canonHits++;
      const tr = e.traits || {};
      raw.candor += Number(tr.candor || 0);
      raw.cunning += Number(tr.cunning || 0);
      raw.mercy += Number(tr.mercy || 0);
      raw.vengeance += Number(tr.vengeance || 0);
    });
    const maxVal = Math.max(6, raw.candor, raw.cunning, raw.mercy, raw.vengeance);
    const norm = (v) => Math.min(98, Math.max(22, Math.round((v / maxVal) * 90)));
    const axes = {
      candor: norm(raw.candor),
      cunning: norm(raw.cunning),
      mercy: norm(raw.mercy),
      vengeance: norm(raw.vengeance)
    };
    let archetype = { title: "初航水手 · 命运待启", desc: "随着各章命运回响抉择累积，您的读剧人格罗盘将逐步显影。" };
    if (entries.length > 0) {
      if (axes.cunning >= axes.candor && axes.vengeance >= axes.mercy) {
        archetype = { title: "冷火孤舟 · 基督山雏形", desc: "冷静蛰伏、步步推演，在绝境里磨砺出洞悉人心的锐度。" };
      } else if (axes.candor >= axes.cunning && axes.mercy >= axes.vengeance) {
        archetype = { title: "赤诚海员 · 初心未改", desc: "纵使阴谋环伺，仍以义气与良善守住人性底色。" };
      } else if (axes.cunning >= axes.vengeance && axes.mercy >= 50) {
        archetype = { title: "明察智者 · 法利亚门徒", desc: "擅以逻辑抽丝剥茧，却始终守住不伤无辜的道德戒律。" };
      } else {
        archetype = { title: "烈焰誓者 · 破局而行", desc: "直面不公绝不退缩，宁以孤勇撼动命运棋盘。" };
      }
    }
    const fariaAff = Math.min(96, Math.round(axes.cunning * 0.55 + axes.mercy * 0.45));
    const edmondAff = Math.min(96, Math.round(axes.candor * 0.48 + axes.vengeance * 0.52));
    const villefortAff = Math.min(92, Math.max(14, Math.round(axes.cunning * 0.62 + (100 - axes.mercy) * 0.38 - 18)));
    return { count: entries.length, canonHits, axes, archetype, fariaAff, edmondAff, villefortAff };
  }

  function loadBookStats() {
    try {
      const raw = localStorage.getItem(BOOK_STATS_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (typeof d.totalSeconds === "number" && d.totalSeconds >= 0) BookStats.totalSeconds = Math.floor(d.totalSeconds);
      if (d.byChapter && typeof d.byChapter === "object") BookStats.byChapter = { ...d.byChapter };
      if (d.echoChoices && typeof d.echoChoices === "object") BookStats.echoChoices = { ...d.echoChoices };
    } catch (e) {}
  }

  function saveBookStats() {
    try {
      localStorage.setItem(BOOK_STATS_KEY, JSON.stringify({
        totalSeconds: Math.floor(BookStats.totalSeconds),
        byChapter: BookStats.byChapter,
        echoChoices: BookStats.echoChoices
      }));
    } catch (e) {}
  }

  function flushReadingTimer() {
    const now = Date.now();
    if (State.started && CH && !document.hidden && readingTimerLastTs > 0) {
      const deltaSec = Math.min(30, Math.max(0, Math.round((now - readingTimerLastTs) / 1000)));
      if (deltaSec > 0) {
        BookStats.totalSeconds += deltaSec;
        BookStats.byChapter[CH.id] = (BookStats.byChapter[CH.id] || 0) + deltaSec;
        saveBookStats();
      }
    }
    readingTimerLastTs = now;
  }

  function initReadingTimer() {
    readingTimerLastTs = Date.now();
    if (readingTimerInterval) clearInterval(readingTimerInterval);
    readingTimerInterval = setInterval(flushReadingTimer, 5000);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) flushReadingTimer();
      else readingTimerLastTs = Date.now();
    });
    window.addEventListener("pagehide", flushReadingTimer);
  }

  function formatReadingDuration(totalSecs) {
    const secs = Math.max(0, Math.floor(totalSecs || 0));
    if (secs < 60) return `${secs}秒`;
    const mins = Math.floor(secs / 60);
    const remS = secs % 60;
    if (mins < 60) return remS > 0 ? `${mins}分${remS}秒` : `${mins}分钟`;
    const hrs = Math.floor(mins / 60);
    const remM = mins % 60;
    return `${hrs}小时${remM}分`;
  }

  function getBookOverviewMetrics() {
    let totalFacts = 0;
    let coveredFacts = 0;
    let startedChapters = 0;
    let completedChapters = 0;
    let solvedDeductions = 0;

    const chapters = CATALOG.map(meta => {
      const isCur = CH && meta.id === CH.id;
      const saved = isCur ? null : loadProgress(meta.id);
      const cov = isCur ? State.coveredFacts.size : (saved?.coveredFacts?.length || 0);
      const tot = meta.factCount || 1;
      const pct = Math.min(100, Math.round((cov / tot) * 100));
      const solved = isCur ? Boolean(State.deductionSolved) : Boolean(saved?.deductionSolved);
      const started = cov > 0 || solved || (isCur ? State.maxReachedIdx > 0 : Boolean(saved && saved.idx > 0));
      const completed = solved || pct >= 90;
      const docCount = isCur ? State.visitedDocMarks.size : (saved?.visitedDocMarks?.length || 0);
      const seconds = BookStats.byChapter[meta.id] || 0;

      totalFacts += tot;
      coveredFacts += cov;
      if (started) startedChapters++;
      if (completed) completedChapters++;
      if (solved) solvedDeductions++;

      return { meta, covered: cov, total: tot, pct, solved, started, completed, docCount, seconds, isCur };
    });

    const pct = totalFacts ? Math.round((coveredFacts / totalFacts) * 100) : 0;
    return {
      totalFacts,
      coveredFacts,
      pct,
      startedChapters,
      completedChapters,
      solvedDeductions,
      totalSeconds: BookStats.totalSeconds,
      chapters
    };
  }

  function renderCurtainBookProgress() {
    const el = $("curtain-book-progress");
    if (!el) return;
    const m = getBookOverviewMetrics();
    if (m.coveredFacts === 0 && m.totalSeconds < 10 && m.startedChapters === 0) {
      el.classList.add("hidden");
      return;
    }
    const dashOffset = (56.55 * (1 - m.pct / 100)).toFixed(2);
    el.classList.remove("hidden");
    el.innerHTML = `
      <div class="curtain-book-stats">
        <span class="curtain-book-pill">
          <svg class="coverage-ring-svg" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(246,236,214,0.14)" stroke-width="2.4"/>
            <circle cx="12" cy="12" r="9" fill="none" stroke="#ebd29b" stroke-width="2.4" stroke-dasharray="56.55" stroke-dashoffset="${dashOffset}" stroke-linecap="round"/>
          </svg>
          已阅 <strong class="font-mono">${m.startedChapters}/${CATALOG.length}</strong> 章
        </span>
        <span class="curtain-book-sep" aria-hidden="true"></span>
        <span class="curtain-book-pill">收录伏笔 <strong class="font-mono">${m.coveredFacts}</strong></span>
        ${m.totalSeconds > 0 ? `<span class="curtain-book-sep" aria-hidden="true"></span><span class="curtain-book-pill"><strong class="font-mono">${formatReadingDuration(m.totalSeconds)}</strong></span>` : ""}
      </div>
      <button id="btn-curtain-book-overview" type="button" class="curtain-book-btn">全书总览 →</button>
    `;
    const btn = el.querySelector("#btn-curtain-book-overview");
    if (btn) {
      btn.onclick = async () => {
        const ok = await loadChapter(selectedCurtainId, true);
        if (ok) {
          startExperience(false, State.idx);
          openDrawer("dossier", "overview");
        }
      };
    }
  }

  function renderDossierBookOverview(container) {
    flushReadingTimer();
    const m = getBookOverviewMetrics();
    const temp = computeTemperamentProfile();
    const chMap = Object.fromEntries(m.chapters.map(it => [it.meta.id, it]));

    const hero = document.createElement("div");
    hero.className = "d-card highlight";
    hero.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <span class="font-serif-cn" style="font-size:15px;font-weight:700;color:#f5ede0;">《基督山伯爵》全书卷宗总览</span>
        <span class="font-mono" style="font-weight:700;color:#7cb497;">${m.pct}% (${m.coveredFacts}/${m.totalFacts})</span>
      </div>
      <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${m.pct}%;"></div></div>
      <div class="book-kpi-grid">
        <div class="book-kpi-card">
          <div class="book-kpi-label">全卷无损要点吸收</div>
          <div class="book-kpi-val font-mono" style="color:#7cb497;">${m.coveredFacts} / ${m.totalFacts}</div>
        </div>
        <div class="book-kpi-card">
          <div class="book-kpi-label">累计沉浸剧读时长</div>
          <div class="book-kpi-val font-mono" style="color:#ebd29b;">${formatReadingDuration(m.totalSeconds)}</div>
        </div>
        <div class="book-kpi-card">
          <div class="book-kpi-label">已破获暗流推理</div>
          <div class="book-kpi-val font-mono">${m.solvedDeductions} / ${CATALOG.length} 章</div>
        </div>
        <div class="book-kpi-card">
          <div class="book-kpi-label">已完读章节进度</div>
          <div class="book-kpi-val font-mono">${m.completedChapters} / ${CATALOG.length} 章</div>
        </div>
      </div>
    `;
    container.appendChild(hero);

    // Ex Libris Reader Temperament Journal Card (38 ECHO_CHOICE Ledger)
    const r = (val) => Math.round((val / 100) * 66);
    const pts = `0,-${r(temp.axes.candor)} ${r(temp.axes.cunning)},0 0,${r(temp.axes.vengeance)} -${r(temp.axes.mercy)},0`;
    const journalCard = document.createElement("div");
    journalCard.className = "d-card journal-exlibris-card";
    journalCard.innerHTML = `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <div class="font-mono" style="font-size:10px;letter-spacing:0.12em;color:#cfa962;">EX LIBRIS · 剧读宿命手账</div>
          <div class="font-serif-cn" style="font-size:16px;font-weight:700;color:#f6efe2;margin-top:2px;">${escapeHtml(temp.archetype.title)}</div>
          <div style="font-size:11.5px;color:#9c8f7b;margin-top:2px;">${escapeHtml(temp.archetype.desc)}</div>
        </div>
        <span class="font-mono" style="font-size:11px;padding:3px 9px;border-radius:999px;border:1px solid rgba(214,181,117,0.28);color:#ebd29b;">已记 ${temp.count} 次抉择</span>
      </div>
      <div class="journal-radar-wrap">
        <svg viewBox="0 0 320 198" class="journal-radar-svg" aria-label="读者四维文学人格雷达图">
          <g transform="translate(160,99)">
            <polygon points="0,-66 66,0 0,66 -66,0" fill="none" stroke="rgba(214,181,117,0.18)" stroke-width="1"/>
            <polygon points="0,-44 44,0 0,44 -44,0" fill="none" stroke="rgba(214,181,117,0.13)" stroke-width="1"/>
            <polygon points="0,-22 22,0 0,22 -22,0" fill="none" stroke="rgba(214,181,117,0.09)" stroke-width="1"/>
            <line x1="0" y1="-66" x2="0" y2="66" stroke="rgba(214,181,117,0.15)"/>
            <line x1="-66" y1="0" x2="66" y2="0" stroke="rgba(214,181,117,0.15)"/>
            <polygon points="${pts}" fill="rgba(207,169,98,0.24)" stroke="#ebd29b" stroke-width="1.8"/>
            <circle cx="0" cy="-${r(temp.axes.candor)}" r="3.2" fill="#ebd29b"/>
            <circle cx="${r(temp.axes.cunning)}" cy="0" r="3.2" fill="#ebd29b"/>
            <circle cx="0" cy="${r(temp.axes.vengeance)}" r="3.2" fill="#d96b6f"/>
            <circle cx="-${r(temp.axes.mercy)}" cy="0" r="3.2" fill="#7cb497"/>
            <text x="0" y="-76" fill="#f6efe2" font-size="11.5" text-anchor="middle">赤诚 ${temp.axes.candor}%</text>
            <text x="76" y="4" fill="#ebd29b" font-size="11.5" text-anchor="start">城府 ${temp.axes.cunning}%</text>
            <text x="0" y="86" fill="#d96b6f" font-size="11.5" text-anchor="middle">铁血 ${temp.axes.vengeance}%</text>
            <text x="-76" y="4" fill="#7cb497" font-size="11.5" text-anchor="end">仁悯 ${temp.axes.mercy}%</text>
          </g>
        </svg>
      </div>
      <div class="journal-affinity-list">
        ${(() => {
          const maxNum = m.chapters.reduce((mx, it) => ((it.started || it.solved || it.isCur) ? Math.max(mx, it.meta.number || 0) : mx), CH?.number || 1);
          const fariaOpen = maxNum >= 14;
          const villefortOpen = maxNum >= 6;
          return `
            <div class="journal-aff-row">
              ${fariaOpen ? `<img src="./assets/ch14/faria_neutral.webp" alt="法利亚" loading="lazy" />` : `<span class="journal-aff-crest" aria-hidden="true">${UI_ICONS.compass}</span>`}
              <span class="journal-aff-name">${fariaOpen ? "法利亚神父" : "隐秘智者·待启"}</span>
              <div class="journal-aff-track"><div class="journal-aff-fill" style="width:${temp.fariaAff}%;"></div></div>
              <span class="font-mono journal-aff-val">${temp.fariaAff}%</span>
            </div>
            <div class="journal-aff-row">
              <img src="./assets/ch01/edmond_neutral.webp" alt="爱德蒙" loading="lazy" />
              <span class="journal-aff-name">爱德蒙·唐泰斯</span>
              <div class="journal-aff-track"><div class="journal-aff-fill" style="width:${temp.edmondAff}%;"></div></div>
              <span class="font-mono journal-aff-val">${temp.edmondAff}%</span>
            </div>
            <div class="journal-aff-row">
              ${villefortOpen ? `<img src="./assets/ch06/villefort_neutral.webp" alt="维尔福" loading="lazy" />` : `<span class="journal-aff-crest" aria-hidden="true">${UI_ICONS.flame}</span>`}
              <span class="journal-aff-name">${villefortOpen ? "维尔福" : "权力棋手·待启"}</span>
              <div class="journal-aff-track"><div class="journal-aff-fill is-crimson" style="width:${temp.villefortAff}%;"></div></div>
              <span class="font-mono journal-aff-val">${temp.villefortAff}%</span>
            </div>
          `;
        })()}
      </div>
    `;
    container.appendChild(journalCard);

    // 20-Document Archival Relic Cabinet (Zero-Spoiler: only reveals title for started/visited chapters)
    let unlockedRelics = 0;
    const relicItemsHtml = RELIC_ARCHIVE_MANIFEST.map(rel => {
      const info = chMap[rel.ch];
      const isUnlocked = Boolean(info && (info.docCount > 0 || info.solved || info.pct >= 70));
      if (isUnlocked) unlockedRelics++;
      const chNum = rel.ch.replace("ch", "");
      return `
        <button type="button" class="relic-stamp-btn ${isUnlocked ? "unlocked" : "locked"}" data-relic-ch="${rel.ch}" title="${isUnlocked ? escapeHtml(rel.title) : `阅读第${Number(chNum)}章解锁历史证物`}">
          <span class="relic-stamp-num font-mono">${chNum}</span>
          <span class="relic-stamp-name font-serif-cn">${isUnlocked ? escapeHtml(rel.short) : "未启封"}</span>
        </button>
      `;
    }).join("");

    const relicCard = document.createElement("div");
    relicCard.className = "d-card relic-cabinet-card";
    relicCard.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
        <span class="font-serif-cn" style="font-size:13.5px;font-weight:700;color:#ebd29b;display:inline-flex;align-items:center;gap:6px;">${UI_ICONS.relic} 历史证物藏书柜（防剧透）</span>
        <span class="font-mono" style="font-size:11px;color:#9c8f7b;">已启封 ${unlockedRelics} / ${RELIC_ARCHIVE_MANIFEST.length}</span>
      </div>
      <div class="relic-cabinet-grid">${relicItemsHtml}</div>
      <div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;color:#9c8f7b;">
        <span>点击已启封证物可速览，或切至古海图俯瞰地中海航迹</span>
        <button type="button" id="btn-overview-open-atlas" class="ask-jump-btn">打开 1815 古海图 →</button>
      </div>
    `;
    relicCard.querySelectorAll(".relic-stamp-btn.unlocked").forEach(btn => {
      btn.onclick = () => {
        const rel = RELIC_ARCHIVE_MANIFEST.find(r => r.ch === btn.dataset.relicCh);
        if (rel) showFactToast(`历史证物 · ${rel.ch.toUpperCase()}`, rel.title);
      };
    });
    const atlasBtn = relicCard.querySelector("#btn-overview-open-atlas");
    if (atlasBtn) {
      atlasBtn.onclick = () => {
        State.drawerSubTab = "atlas";
        renderDrawer();
      };
    }
    container.appendChild(relicCard);

    // Chapter-by-Chapter Journey & Cross-Chapter Evolution Timeline (Strictly Zero-Spoiler)
    const evoTitle = document.createElement("div");
    evoTitle.className = "font-serif-cn";
    evoTitle.style.cssText = "font-size:13.5px;font-weight:700;color:#ebd29b;margin:4px 2px 0;display:flex;align-items:center;gap:6px;";
    evoTitle.innerHTML = `${UI_ICONS.compass}<span>卷次成长档案与人物关系演化（零剧透）</span>`;
    container.appendChild(evoTitle);

    const list = document.createElement("div");
    list.className = "book-timeline-list";
    container.appendChild(list);

    m.chapters.forEach(item => {
      const c = item.meta;
      const evo = c.arcEvolution || {};
      const unlockedEvo = item.started || item.solved;
      const card = document.createElement("div");
      card.className = `book-timeline-item ${item.solved ? "solved" : unlockedEvo ? "" : "locked"}`;
      card.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="font-serif-cn" style="font-size:14px;font-weight:700;color:#f5ede0;">${escapeHtml(c.shortLabel)}：${escapeHtml(c.title)}</span>
            ${unlockedEvo && evo.arcTag ? `<span style="padding:1px 7px;border-radius:999px;background:rgba(200,162,86,0.16);color:#ebd08c;font-size:10.5px;">${escapeHtml(evo.arcTag)}</span>` : ""}
          </div>
          <span class="font-mono" style="font-size:11px;color:${item.solved ? "#7fd4ad" : "#b8ae9c"};">
            ${item.solved ? "✓ 推理已破" : item.started ? `吸收 ${item.pct}%` : "尚未启幕"}
          </span>
        </div>
        <div class="progress-bar-wrap" style="margin:4px 0 8px;"><div class="progress-bar-fill" style="width:${item.pct}%;"></div></div>
        ${unlockedEvo
          ? `<div style="font-size:12px;color:#d8ccb4;line-height:1.6;">
               <div><strong style="color:#ebd08c;">暗流节点：</strong>${escapeHtml(evo.conspiracyMilestone || c.title)}</div>
               <div><strong style="color:#b8ae9c;">人物演化：</strong>${escapeHtml(evo.castEvolution || "")}</div>
             </div>`
          : `<div style="font-size:12px;color:#8e8678;">◇ 启幕本章节后自动解锁跨章人物关系与暗流演化脉络（严格零剧透）。</div>`}
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;padding-top:7px;border-top:1px solid rgba(255,255,255,0.07);font-size:11px;color:#9e9482;">
          <span>要点 ${item.covered}/${item.total}${item.seconds > 0 ? ` · 用时 ${formatReadingDuration(item.seconds)}` : ""}</span>
          ${item.isCur
            ? `<span style="color:#ebd08c;font-weight:600;">当前所在章节</span>`
            : `<button type="button" data-jump-ch="${c.id}" class="ask-jump-btn">切换至${escapeHtml(c.shortLabel)} →</button>`}
        </div>
      `;
      const jumpBtn = card.querySelector("[data-jump-ch]");
      if (jumpBtn) {
        jumpBtn.onclick = async () => {
          saveProgress();
          closeDrawer();
          const ok = await loadChapter(c.id, true);
          if (ok) goToNode(State.idx);
        };
      }
      list.appendChild(card);
    });
  }

  /* ---------- P2: 1815-1829 Mediterranean Voyage Archival Atlas (Zero-Spoiler Fog) ---------- */
  const ATLAS_PLACES = [
    {
      id: "smyrna", name: "士麦那港", sub: "CH.01 起航港", x: 540, y: 274, anchor: "end", lx: 534, ly: 296,
      color: "#9e7f48", unlockChs: ["ch01"], jumpCh: "ch01", img: "./assets/ch01/bg_harbor.webp",
      badge: "法老号起航港",
      desc: "法老号满载货箱自爱琴海东岸士麦那启航，途经的里雅斯特与那不勒斯返回马赛旧港，拉开了整部《基督山伯爵》的命运序幕。"
    },
    {
      id: "elba", name: "厄尔巴岛 · 费拉约港", sub: "CH.01 & 07", x: 382, y: 174, anchor: "middle", lx: 382, ly: 146,
      color: "#cfa962", unlockChs: ["ch01", "ch07"], jumpCh: "ch01", img: "./assets/ch01/cg_elba.webp",
      badge: "1815.02 · 命运源点",
      desc: "遵循勒克莱尔船长临终遗命的一次靠岸，十九岁的爱德蒙在此晋见贝特朗大元帅并偶遇流放中的拿破仑，带回一封改变所有人命运的密信。"
    },
    {
      id: "marseille", name: "马赛旧港 · 加泰罗尼亚村", sub: "CH.01–07, 09, 13", x: 204, y: 132, anchor: "start", lx: 224, ly: 124,
      color: "#ebd29b", unlockChs: ["ch01", "ch25", "ch28", "ch29", "ch30"], jumpCh: "ch01", img: "./assets/ch01/bg_harbor.webp",
      badge: "第一卷核心舞台",
      desc: "圣约翰堡旧港、梅扬林荫道四楼、加泰罗尼亚枯叶色小屋、拉雷泽尔沃酒馆订婚宴与司法书房——爱德蒙的爱情、荣耀与冤狱皆于此交锋。",
      stages: [
        {
          whenSolved: "ch30",
          sub: "马赛 · 卷一二（至CH.30）", jumpCh: "ch30", img: "./assets/ch30/cg_new_pharaon_harbor_farewell.webp",
          badge: "九月五日 · 善报已毕",
          desc: "1829年9月5日上午十一点前夕，朱莉凭“水手辛巴德”急函自梅扬道五楼壁炉架取回莫雷尔十四年前的红丝钱袋、287,000法郎收讫票据与“朱莉的嫁妆”巨钻，险险救下欲饮弹护誉的老船东；崭新“法老号”满载胭脂虫与靛蓝驶入圣约翰塔前，黑须恩人连唤三声“雅各布”登艇远航，宣言告别仁慈、步入复仇时代！"
        },
        {
          whenSolved: "ch29",
          sub: "马赛 · 卷一二（至CH.29）", jumpCh: "ch29", img: "./assets/ch29/cg_staircase_sinbad_oath.webp",
          badge: "莫雷尔商行 · 三月之约",
          desc: "1829年6月5日，法老号沉没而八名船员获吉伦特号救起。罗马银行英国访客归集287,500法郎债单后独担全责展期三个月至九月五日上午十一时，阶前嘱托朱莉静候“水手辛巴德”密信并院中召见佩内隆。"
        },
        {
          whenSolved: "ch28",
          sub: "CH.01–07, 09, 13, 25, 28", jumpCh: "ch28", img: "./assets/ch28/bg_boville_study_register.webp",
          badge: "诺艾耶街15号 · 名册取证",
          desc: "第二卷启幕：罗马汤姆森与弗伦奇银行英国访客重返马赛，以二十万十足现钞买下监狱督察德·博维尔的莫雷尔债权，于书房比对确证维尔福双处亲笔并在《白旗报》后悄然折走二月廿七日邮戳诬告原信。"
        },
        {
          whenSolved: "ch25",
          sub: "CH.01–07, 09, 13, 25", jumpCh: "ch25", img: "./assets/ch25/cg_porte_daix_departure.webp",
          badge: "十四年后 · 神秘归人",
          desc: "1829年春末，爱德蒙持英国护照以“威尔莫勋爵”大摇大摆停泊昔日押赴伊夫堡码头正对面：双拿破仑金币试探旧部、五楼无花窗台前铁汉静泪、两万五千法郎购下亡父旧居并厚赠渔家，终由艾克斯门策马北去。"
        }
      ]
    },
    {
      id: "paris", name: "巴黎 · 杜伊勒里宫", sub: "CH.10–12 · 1815.03", x: 152, y: 52, anchor: "start", lx: 170, ly: 49,
      color: "#d96b6f", unlockChs: ["ch10", "ch11", "ch12"], jumpCh: "ch10", img: "./assets/ch10/bg_tuileries_closet.webp",
      badge: "百日王朝暗潮",
      desc: "1815年3月初，维尔福携南方惊雷直入路易十八御前密室；胡安湾臂板急电震动王庭，诺瓦蒂埃在马德里旅馆剃须易容瞒过密探。"
    },
    {
      id: "dif", name: "伊夫堡地牢 · 34与27号", sub: "CH.08, 14–20", x: 188, y: 178, anchor: "end", lx: 168, ly: 175,
      color: "#ebd29b", unlockChs: ["ch08", "ch14", "ch15", "ch16", "ch17", "ch18", "ch19", "ch20"], jumpCh: "ch14", img: "./assets/ch20/cg_sea_cemetery_plunge.webp",
      badge: "伊夫堡篇 · 7 章",
      desc: "孤悬马赛外海的黑岩死狱。爱德蒙在此历尽绝望，却因 27 号法利亚神父凿偏十五英尺的地道而重获新生，彻悟冤案真相并纵身跃入冰海。"
    },
    {
      id: "rome", name: "罗马 · 斯帕达旧宅", sub: "CH.18 · 1498 溯源", x: 432, y: 192, anchor: "start", lx: 448, ly: 190,
      color: "#7cb497", unlockChs: ["ch18", "ch32"], jumpCh: "ch18", img: "./assets/ch18/bg_burnt_parchment_morning.webp",
      badge: "1498 毒宴与隐墨",
      desc: "法利亚神父在罗马斯帕达公爵书斋借炉烬意外烤出 1498 年切萨雷·斯帕达枢机的隐墨遗嘱，揭开尘封三百年的二百万埃居秘藏。",
      stages: [
        {
          whenSolved: "ch32",
          sub: "罗马 · 至CH.32", jumpCh: "ch32", img: "./assets/ch32/bg_rome_hotel_londres.webp",
          badge: "1838 · 狂欢节与伦敦旅馆",
          desc: "一八三八年狂欢节前夜，自基督山岛梦醒离去的弗朗茨抵达罗马海关广场，在西班牙广场伦敦旅馆三楼重逢挚友阿尔贝，却撞见同层神秘富绅包房与全城无车无马的奇局。"
        }
      ]
    },
    {
      id: "montecristo", name: "✦ 基督山岛", sub: "CH.01 / 18–19", x: 362, y: 228, anchor: "middle", lx: 362, ly: 254,
      color: "#7cb497", unlockChs: ["ch18", "ch19", "ch22", "ch23", "ch24", "ch31"], jumpCh: "ch19", img: "./assets/ch19/bg_monte_cristo_map.webp",
      badge: "法利亚秘藏坐标",
      desc: "爱德蒙在第一章曾随口提及的荒凉孤岛，在第十八、十九章成为法利亚临终托付的 1498 年斯帕达藏宝坐标。",
      stages: [
        {
          whenSolved: "ch31",
          sub: "基督山 · 至CH.31", jumpCh: "ch31", img: "./assets/ch31/bg_sinbad_crimson_salon.webp",
          badge: "1838 · 地下秘殿与大麻幻梦",
          desc: "九年后的一八三八年初，巴黎青年贵族弗朗茨夜航荒岛基督山，蒙眼步入昔日斯帕达宝洞化成的绯红锦缎与大理石地下王宫，与神秘主人“水手辛巴德”夜宴交锋并在阿布·戈尔大麻膏中堕入东方奇梦。"
        },
        {
          whenSolved: "ch24",
          sub: "CH.01 / 18–19 / 22–24", jumpCh: "ch24", img: "./assets/ch24/cg_spada_treasure_open.webp",
          badge: "双层密洞 · 斯帕达巨藏",
          desc: "爱德蒙在第二十四章以硝石手帕炸碎圆岩垫楔石，连破第一洞彩绘灰泥暗门与第二洞深角土坑，亲手起出斯帕达银徽三格宝匣，坐拥千根金条、两万五千教皇金币与十双捧稀世珍宝！"
        },
        {
          whenSolved: "ch23",
          sub: "CH.01 / 18–19 / 22–23", jumpCh: "ch23", img: "./assets/ch23/cg_mc_open_sesame.webp",
          badge: "玫瑰孤峰 · 芝麻开门",
          desc: "爱德蒙在第二十三章随《小阿米莉亚号》月夜登岛，沿桃金娘岩隙寻见止于六十步圆岩的人工凿痕，以“断肋”苦肉计支走巴尔迪船长与雅各布，手执猎枪与十字镐高呼“芝麻开门”！"
        },
        {
          whenStartedAny: ["ch22", "ch23"],
          sub: "CH.01 / 18–19 / 22", jumpCh: "ch22", img: "./assets/ch22/bg_monte_cristo_horizon.webp",
          badge: "玫瑰孤峰 · 墨丘利之岛",
          desc: "爱德蒙在第一章曾随口提及的荒凉孤岛，在第十八、十九章成为法利亚托付的藏宝坐标，第二十二章终借《小阿米莉亚号》走私转驳大买卖迎来正大光明的登岛契机。"
        }
      ]
    },
    {
      id: "tiboulen", name: "蒂布朗岛 · 外海脱险", sub: "CH.21 · 1829.02.28", x: 144, y: 224, anchor: "end", lx: 128, ly: 242,
      color: "#cfa962", unlockChs: ["ch21"], jumpCh: "ch21", img: "./assets/ch21/bg_tiboulen_dawn.webp",
      badge: "脱险登礁 · 1829",
      desc: "距伊夫堡一里格的荒瘠花岗岩礁岛。爱德蒙水下斩绳摆脱铁弹、借普拉尼耶灯塔微光逆风游抵此岛，拂晓拾红帽抱残木截获热那亚小船，惊悉距被捕已整整十四年。"
    },
    {
      id: "leghorn", name: "里窝那 · 圣费迪南街", sub: "CH.22 · 1829.03–05", x: 356, y: 112, anchor: "start", lx: 372, ly: 108,
      color: "#5c8791", unlockChs: ["ch22", "ch25"], jumpCh: "ch22", img: "./assets/ch22/bg_leghorn_barber.webp",
      badge: "托斯卡纳自由港",
      desc: "《小阿米莉亚号》的走私母港。爱德蒙在圣费迪南街理发馆剃须换颜连故我都难识，终在奥利奥街“海上交易所”借土耳其地毯大买卖敲定次夜起锚直奔基督山岛。",
      stages: [
        {
          whenSolved: "ch25",
          sub: "CH.22 & 25 · 1829", jumpCh: "ch25", img: "./assets/ch22/bg_leghorn_barber.webp",
          badge: "变现赠船 · 重返起点",
          desc: "《小阿米莉亚号》母港。爱德蒙先在圣费迪南街剃须换颜，又于第二十五章在此售出四颗最小钻石换得两万法郎，赠雅各布崭新大船与百皮阿斯特赴马赛探亲，随即告别旧船队启程前往热那亚。"
        }
      ]
    },
    {
      id: "genoa", name: "热那亚 · 造船港", sub: "CH.25 · 1829春末", x: 296, y: 82, anchor: "start", lx: 310, ly: 70,
      color: "#cfa962", unlockChs: ["ch25"], jumpCh: "ch25", img: "./assets/ch25/bg_genoa_yacht.webp",
      badge: "地中海造船名港",
      desc: "地中海公认最擅建造高速快艇的造船名港。告别《小阿米莉亚号》后的爱德蒙将由此开启重返尘世的新程。",
      stages: [
        {
          whenSolved: "ch25",
          sub: "CH.25 · 1829春末", jumpCh: "ch25", img: "./assets/ch25/bg_genoa_yacht.webp",
          badge: "六万快艇 · 三格暗橱",
          desc: "爱德蒙在热那亚海湾以六万法郎金币抢购英国绅士定制快艇并暗设床头三格机关暗橱，于满港误认“西班牙贵族”的赞叹中独驾出海，三十五小时抵基督山隐秘小湾装尽巨藏，随即挥帆直航马赛！"
        }
      ]
    },
    {
      id: "pontdugard", name: "加尔桥客栈 · 罗讷河畔", sub: "CH.26 · 1829夏", x: 162, y: 112, anchor: "end", lx: 146, ly: 108,
      color: "#d48a42", unlockChs: ["ch26", "ch27"], jumpCh: "ch26", img: "./assets/ch26/bg_pont_du_gard_exterior.webp",
      badge: "罗讷河谷 · 正午造访",
      desc: "博凯尔至贝勒加德驿道旁被新运河扼杀生计的荒凉小客栈。正午烈日下，一位黑袍意大利神父骑匈牙利骏马驰至，直指梅扬林荫道四楼旧邻居卡德鲁斯。",
      stages: [
        {
          whenSolved: "ch27",
          sub: "CH.26–27 · 第一卷终", jumpCh: "ch27", img: "./assets/ch27/cg_diamond_red_purse_exchange.webp",
          badge: "第一卷终 · 红丝钱袋易钻",
          desc: "卡德鲁斯吐露老唐泰斯九日绝食、法利亚推理印证、莫雷尔濒危与巴黎双凶豪邸门牌；意大利神父以五万法郎巨钻换回大橡木橱中莫雷尔褪色红丝钱袋策马远去，拉·卡尔孔特疑假钻骇得卡德鲁斯狂奔博凯尔集市，第一卷至此完整收官。"
        },
        {
          whenSolved: "ch26",
          sub: "CH.26 · 1829夏", jumpCh: "ch26", img: "./assets/ch26/cg_shadow_confessional_door.webp",
          badge: "闭门暗影 · 往事将启",
          desc: "意大利神父两度亮出黑鲨鱼皮小盒中估价五万法郎的璀璨钻戒并惊悉老唐泰斯“活活饿死”的噩耗，终引贪火攻心的卡德鲁斯插闩顶杠反锁大门，在暗影与强光之间正式开讲十四年往事。"
        }
      ]
    }
  ];

  function renderDossierAtlas(container) {
    const m = getBookOverviewMetrics();
    const startedSet = new Set(m.chapters.filter(it => it.started || it.solved).map(it => it.meta.id));
    const solvedSet = new Set(m.chapters.filter(it => it.solved).map(it => it.meta.id));
    if (CH && CH.id) startedSet.add(CH.id);
    const resolveAtlasPlace = (pl) => {
      if (!pl || !Array.isArray(pl.stages)) return pl;
      for (const st of pl.stages) {
        if (st.whenSolved && solvedSet.has(st.whenSolved)) return { ...pl, ...st };
        if (Array.isArray(st.whenStartedAny) && st.whenStartedAny.some(cid => startedSet.has(cid))) return { ...pl, ...st };
      }
      return pl;
    };

    const isUnlockedPlace = (pl) => pl.unlockChs.length > 0 && pl.unlockChs.some(cid => startedSet.has(cid));
    const unlockedCount = ATLAS_PLACES.filter(isUnlockedPlace).length;
    const totalLivePlaces = ATLAS_PLACES.filter(p => p.unlockChs.length > 0).length;

    let selectedId = ATLAS_PLACES.find(pl => pl.unlockChs.includes(CH?.id))?.id
      || ATLAS_PLACES.find(isUnlockedPlace)?.id
      || "marseille";

    const card = document.createElement("div");
    card.className = "d-card atlas-card";

    const renderAtlas = () => {
      const rawActive = ATLAS_PLACES.find(p => p.id === selectedId) || ATLAS_PLACES[2];
      const active = resolveAtlasPlace(rawActive);
      const activeUnlocked = isUnlockedPlace(rawActive);

      const nodesSvg = ATLAS_PLACES.map(rawPl => {
        const pl = resolveAtlasPlace(rawPl);
        const open = isUnlockedPlace(rawPl);
        const sel = pl.id === selectedId;
        const fill = open ? pl.color : "#5a5146";
        const label = open ? pl.name : `◇ 未探索水域`;
        const sub = open ? pl.sub : "推进章节解锁";
        return `
          <g class="atlas-node atlas-node-g ${sel ? "is-selected" : ""} ${open ? "is-open" : "is-fog"}" data-atlas-id="${pl.id}">
            ${sel ? `<circle cx="${pl.x}" cy="${pl.y}" r="16" fill="rgba(235,210,155,0.18)" stroke="#ebd29b" stroke-width="1" stroke-dasharray="3 2"/>` : ""}
            <circle cx="${pl.x}" cy="${pl.y}" r="${open ? 10 : 7}" fill="${open ? "rgba(207,169,98,0.16)" : "rgba(246,239,226,0.05)"}"/>
            <circle cx="${pl.x}" cy="${pl.y}" r="${open ? 5.2 : 3.6}" fill="${fill}" stroke="${sel ? "#f6efe2" : "#13100e"}" stroke-width="1.5"/>
            <text x="${pl.lx}" y="${pl.ly}" fill="${open ? (sel ? "#ebd29b" : "#dfd4c1") : "#756a5c"}" font-size="10.5" font-weight="${sel ? "700" : "400"}" text-anchor="${pl.anchor}">${escapeHtml(label)}</text>
            <text x="${pl.lx}" y="${pl.ly + 12}" fill="${open ? "#9c8f7b" : "#5e5448"}" font-size="8.8" text-anchor="${pl.anchor}" font-family="monospace">${escapeHtml(sub)}</text>
          </g>
        `;
      }).join("");

      card.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <div>
            <div class="font-mono" style="font-size:10px;letter-spacing:0.12em;color:#cfa962;">CARTE DE LA MÉDITERRANÉE · 1815–1829</div>
            <div class="font-serif-cn" style="font-size:14.5px;font-weight:700;color:#f6efe2;">地中海与巴黎复仇航迹古图</div>
          </div>
          <span class="font-mono" style="font-size:11px;color:#ebd29b;">已点亮 ${unlockedCount} / ${totalLivePlaces}</span>
        </div>
        <div class="atlas-svg-box">
          <svg viewBox="0 0 580 330" class="atlas-svg" role="img" aria-label="1815至1829地中海复仇航迹古图">
            <g stroke="rgba(214,181,117,0.08)" stroke-width="1">
              <line x1="0" y1="86" x2="580" y2="86" stroke-dasharray="3 5"/>
              <line x1="0" y1="176" x2="580" y2="176" stroke-dasharray="3 5"/>
              <line x1="0" y1="266" x2="580" y2="266" stroke-dasharray="3 5"/>
              <line x1="145" y1="0" x2="145" y2="330" stroke-dasharray="3 5"/>
              <line x1="320" y1="0" x2="320" y2="330" stroke-dasharray="3 5"/>
              <line x1="480" y1="0" x2="480" y2="330" stroke-dasharray="3 5"/>
            </g>
            <path d="M16 14 L264 14 L282 78 L248 118 L204 134 L160 128 L120 148 L74 146 L36 184 L16 192 Z" fill="rgba(214,181,117,0.07)" stroke="rgba(214,181,117,0.26)" stroke-width="1.1"/>
            <path d="M282 78 L345 86 L384 136 L436 196 L478 242 L454 268 L412 222 L370 182 L326 132 L282 106 Z" fill="rgba(214,181,117,0.06)" stroke="rgba(214,181,117,0.22)" stroke-width="1.1"/>
            <path d="M306 168 L322 162 L328 192 L316 214 L302 204 Z" fill="rgba(214,181,117,0.08)" stroke="rgba(214,181,117,0.28)" stroke-width="1"/>
            <g transform="translate(64,274)" opacity="0.56">
              <circle r="24" stroke="#cfa962" stroke-width="0.8" stroke-dasharray="2 3" fill="none"/>
              <path d="M0 -22 L4 -4 L22 0 L4 4 L0 22 L-4 4 L-22 0 L-4 -4 Z" fill="rgba(207,169,98,0.22)" stroke="#ebd29b" stroke-width="0.8"/>
              <text x="0" y="-27" fill="#ebd29b" font-size="8.5" text-anchor="middle" font-family="serif">N</text>
            </g>
            <path d="M540 274 Q468 250 382 174 Q296 144 204 132" stroke="#cfa962" stroke-width="1.5" stroke-dasharray="4 4" fill="none" opacity="0.7"/>
            <path d="M204 132 Q168 92 152 52" stroke="#b54a4f" stroke-width="1.5" stroke-dasharray="3 3" fill="none" opacity="${isUnlockedPlace(ATLAS_PLACES[3]) ? "0.85" : "0.2"}"/>
            <path d="M204 132 L188 178" stroke="#ebd29b" stroke-width="1.8" fill="none" opacity="${isUnlockedPlace(ATLAS_PLACES[4]) ? "0.9" : "0.22"}"/>
            <path d="M432 192 Q396 216 362 228" stroke="#7cb497" stroke-width="1.4" stroke-dasharray="3 3" fill="none" opacity="${isUnlockedPlace(ATLAS_PLACES[5]) ? "0.85" : "0.18"}"/>
            <path d="M188 178 Q166 204 144 224" stroke="#cfa962" stroke-width="1.6" stroke-dasharray="3 3" fill="none" opacity="${isUnlockedPlace(ATLAS_PLACES[7]) ? "0.88" : "0.22"}"/>
            <path d="M144 224 Q256 170 356 112 Q358 172 362 228" stroke="#5c8791" stroke-width="1.5" stroke-dasharray="3 3" fill="none" opacity="${isUnlockedPlace(ATLAS_PLACES[8]) ? "0.88" : "0.16"}"/>
            <path d="M356 112 Q328 96 296 82 Q248 104 204 132" stroke="#cfa962" stroke-width="1.5" stroke-dasharray="3 3" fill="none" opacity="${isUnlockedPlace(ATLAS_PLACES[9]) ? "0.88" : "0.16"}"/>
            <path d="M204 132 Q182 120 162 112" stroke="#d48a42" stroke-width="1.5" stroke-dasharray="3 3" fill="none" opacity="${isUnlockedPlace(ATLAS_PLACES[10]) ? "0.88" : "0.18"}"/>
            <text x="304" y="308" fill="rgba(214,181,117,0.18)" font-size="11.5" letter-spacing="6" text-anchor="middle" font-family="Georgia,serif" font-style="italic">MARE MEDITERRANEUM</text>
            ${nodesSvg}
          </svg>
        </div>
        <div class="atlas-detail-dock">
          ${activeUnlocked ? `<img class="atlas-dock-thumb" src="${escapeHtml(active.img)}" alt="${escapeHtml(active.name)}" />` : `<div class="atlas-dock-fog" aria-hidden="true">${UI_ICONS.compass}</div>`}
          <div class="atlas-dock-body">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
              <strong class="font-serif-cn" style="font-size:14px;color:#ebd29b;">${escapeHtml(activeUnlocked ? active.name : "未探索航标（防剧透迷雾）")}</strong>
              <span class="font-mono" style="font-size:10px;padding:1px 7px;border-radius:999px;border:1px solid rgba(214,181,117,0.25);color:#dfd4c1;">${escapeHtml(activeUnlocked ? active.badge : "推进解锁")}</span>
            </div>
            <p style="font-size:12px;color:#cfc2ae;line-height:1.58;margin:0;">${escapeHtml(activeUnlocked ? active.desc : "继续阅读后续章节即可吹散此海域迷雾，解锁关联坐标与历史证物。")}</p>
            ${activeUnlocked && active.jumpCh ? `<div style="margin-top:8px;"><button type="button" id="btn-atlas-jump" class="ask-jump-btn">前往关联章节（${escapeHtml(CATALOG_MAP[active.jumpCh]?.shortLabel || active.jumpCh)}） →</button></div>` : ""}
          </div>
        </div>
      `;

      card.querySelectorAll(".atlas-node-g").forEach(g => {
        g.onclick = () => {
          selectedId = g.getAttribute("data-atlas-id");
          renderAtlas();
        };
      });
      const jBtn = card.querySelector("#btn-atlas-jump");
      if (jBtn && active.jumpCh) {
        jBtn.onclick = async () => {
          saveProgress();
          closeDrawer();
          const ok = await loadChapter(active.jumpCh, true);
          if (ok) goToNode(State.idx);
        };
      }
    };

    renderAtlas();
    container.appendChild(card);
  }

  /* ---------- Canvas Hardcover Share Poster Generator (900x1600 9:16) ---------- */
  function loadPosterImage(src) {
    return new Promise((resolve) => {
      if (!src) { resolve(null); return; }
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function wrapCanvasLines(ctx, text, maxWidth, maxLines = 4) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    const NO_LINE_START = /^[，。；！？、：”’》）】,.!?;:…]$/;
    const lines = [];
    let cur = "";
    let i = 0;
    for (; i < clean.length; i++) {
      const ch = clean[i];
      const test = cur + ch;
      if (ctx.measureText(test).width > maxWidth && cur) {
        if (lines.length >= maxLines - 1) {
          let trimmed = cur;
          while (trimmed.length > 1 && ctx.measureText(trimmed + "…").width > maxWidth) {
            trimmed = trimmed.slice(0, -1);
          }
          lines.push(trimmed + "…");
          cur = "";
          break;
        }
        if (NO_LINE_START.test(ch) && cur.length > 1) {
          lines.push(cur.slice(0, -1));
          cur = cur.slice(-1) + ch;
        } else {
          lines.push(cur);
          cur = ch;
        }
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  async function renderSharePosterCanvas(chapter) {
    const canvas = $("share-poster-canvas");
    if (!canvas || !chapter) return null;
    const ctx = canvas.getContext("2d");
    const W = 900;
    const H = 1600;
    canvas.width = W;
    canvas.height = H;

    flushReadingTimer();
    const metrics = getBookOverviewMetrics();
    const chTotal = chapter.FACT_MANIFEST.length;
    const chCov = State.coveredFacts.size;
    const chPct = Math.round((chCov / chTotal) * 100);
    const serifFont = '"Songti SC", "Noto Serif CJK SC", "STSong", "SimSun", Georgia, serif';
    const sansFont = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif';

    // 1. Warm Cinema Obsidian Hardcover Backdrop (Scheme C Gallery)
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, "#171411");
    bgGrad.addColorStop(0.5, "#0b0a09");
    bgGrad.addColorStop(1, "#070605");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle warm champagne halo behind plate
    const halo = ctx.createRadialGradient(W / 2, 560, 40, W / 2, 560, 520);
    halo.addColorStop(0, "rgba(214, 176, 104, 0.16)");
    halo.addColorStop(1, "rgba(214, 176, 104, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, W, H);

    // 2. Double Hairline Gallery Frame
    ctx.strokeStyle = "rgba(242, 217, 155, 0.44)";
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.strokeStyle = "rgba(255, 245, 228, 0.14)";
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 40, W - 80, H - 80);

    // 3. Top Editorial Masthead
    ctx.textAlign = "center";
    ctx.fillStyle = "#d6b068";
    ctx.font = `600 20px ${sansFont}`;
    ctx.fillText("剧 读  D R A M A R E A D   ·   电 影 画 廊 有 声 互 动 剧 场", W / 2, 86);
    ctx.fillStyle = "#faf5ec";
    ctx.font = `700 26px ${serifFont}`;
    ctx.fillText(`《基督山伯爵》 · ${chapter.fullTitle}`, W / 2, 128);

    // 4. Centerpiece 3:4 Hardcover Illustration (zero cropping!)
    const plateKey = chapter.endingPlate;
    const plateSrc = (plateKey && chapter.ASSETS?.[plateKey]) || chapter.cover;
    const plateImg = await loadPosterImage(plateSrc);
    const px = 132, py = 154, pw = 636, ph = 848; // exact 3:4
    ctx.save();
    drawRoundedRectPath(ctx, px, py, pw, ph, 16);
    ctx.clip();
    if (plateImg) {
      ctx.drawImage(plateImg, px, py, pw, ph);
    } else {
      ctx.fillStyle = "#181512";
      ctx.fillRect(px, py, pw, ph);
    }
    const vig = ctx.createLinearGradient(0, py + ph - 220, 0, py + ph);
    vig.addColorStop(0, "rgba(11, 10, 9, 0)");
    vig.addColorStop(1, "rgba(11, 10, 9, 0.88)");
    ctx.fillStyle = vig;
    ctx.fillRect(px, py + ph - 220, pw, 220);
    ctx.restore();

    ctx.strokeStyle = "rgba(255, 245, 228, 0.18)";
    ctx.lineWidth = 2;
    drawRoundedRectPath(ctx, px, py, pw, ph, 16);
    ctx.stroke();

    // Chapter Ending Title over bottom vignette of plate
    const endTitle = chapter.endingTitle || chapter.title;
    ctx.textAlign = "center";
    ctx.fillStyle = "#fcf7ee";
    ctx.font = `700 42px ${serifFont}`;
    ctx.fillText(endTitle, W / 2, py + ph - 42);

    // 5. Literary Quote Card
    const qx = 76, qy = 1028, qw = W - 152, qh = 190;
    ctx.fillStyle = "rgba(24, 21, 18, 0.90)";
    drawRoundedRectPath(ctx, qx, qy, qw, qh, 14);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 245, 228, 0.12)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "#f2d99b";
    ctx.font = `700 22px ${serifFont}`;
    ctx.fillText("✦ 本章原著金句", qx + 28, qy + 38);

    ctx.fillStyle = "#f5ede0";
    ctx.font = `500 25px ${serifFont}`;
    const quoteLines = wrapCanvasLines(ctx, chapter.endingQuote || chapter.summary, qw - 56, 3);
    quoteLines.forEach((line, idx) => {
      ctx.fillText(line, qx + 28, qy + 82 + idx * 38);
    });

    // 6. Achievement & Deduction Verdict Strip
    const sx = 76, sy = 1242, sw = W - 152, sh = 212;
    ctx.fillStyle = "rgba(18, 16, 14, 0.94)";
    drawRoundedRectPath(ctx, sx, sy, sw, sh, 14);
    ctx.fill();
    ctx.strokeStyle = "rgba(214, 176, 104, 0.30)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Left column: Absorption & Book Progress
    ctx.fillStyle = "#9e9482";
    ctx.font = `500 19px ${sansFont}`;
    ctx.fillText("本章原著信息吸收度", sx + 28, sy + 42);
    ctx.fillStyle = "#7fd4ad";
    ctx.font = `700 46px ${sansFont}`;
    ctx.fillText(`${chPct}%`, sx + 28, sy + 98);
    ctx.fillStyle = "#cfc5b2";
    ctx.font = `500 19px ${sansFont}`;
    ctx.fillText(`${chCov} / ${chTotal} 处核心细节无损收录`, sx + 28, sy + 132);
    ctx.fillStyle = "#ebd08c";
    ctx.font = `500 18px ${sansFont}`;
    ctx.fillText(`全书进度 ${metrics.pct}% · 累计剧读 ${formatReadingDuration(metrics.totalSeconds)}`, sx + 28, sy + 174);

    // Vertical divider
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.beginPath();
    ctx.moveTo(sx + 340, sy + 24);
    ctx.lineTo(sx + 340, sy + sh - 24);
    ctx.stroke();

    // Right column: Deduction Result
    const rx = sx + 368;
    const rw = sw - 392;
    ctx.fillStyle = State.deductionSolved ? "#7fd4ad" : "#ebd08c";
    ctx.font = `700 20px ${sansFont}`;
    ctx.fillText(State.deductionSolved ? "✓ 章末暗流推理 · 已破获" : "✦ 本章暗流线索", rx, sy + 44);
    ctx.fillStyle = "#f2e9d8";
    ctx.font = `600 23px ${serifFont}`;
    const dedLines = wrapCanvasLines(ctx, chapter.deduceSummary || chapter.summary, rw, 3);
    dedLines.forEach((line, idx) => {
      ctx.fillText(line, rx, sy + 88 + idx * 36);
    });

    // 7. Editorial Colophon Footer
    ctx.textAlign = "center";
    ctx.fillStyle = "#b8ae9c";
    ctx.font = `500 19px ${sansFont}`;
    ctx.fillText("不必啃字，剧读原著  ·  1846 英文公版全译无删节", W / 2, 1502);
    ctx.fillStyle = "#c8a256";
    ctx.font = `600 18px monospace`;
    ctx.fillText("sung1011.github.io/drama_read", W / 2, 1538);

    return canvas.toDataURL("image/png");
  }

  let latestPosterDataUrl = null;

  async function openSharePosterModal() {
    if (!CH) return;
    const modal = $("share-poster-modal");
    const imgEl = $("share-poster-img");
    const statusEl = $("share-poster-status");
    const shareBtn = $("btn-poster-share");
    if (!modal || !imgEl) return;

    modal.classList.remove("hidden");
    if (statusEl) statusEl.textContent = "正在渲染 900×1600 高清精装海报…";
    latestPosterDataUrl = await renderSharePosterCanvas(CH);
    if (latestPosterDataUrl) {
      imgEl.src = latestPosterDataUrl;
      if (statusEl) statusEl.textContent = `已生成 ${CH.shortLabel}《${CH.title}》精装分享海报（900×1600 PNG）`;
    }

    if (shareBtn) {
      const canNativeShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
      shareBtn.classList.toggle("hidden", !canNativeShare);
    }
  }

  function closeSharePosterModal() {
    const modal = $("share-poster-modal");
    if (modal) modal.classList.add("hidden");
  }

  window.addEventListener("DOMContentLoaded", init);
})();
