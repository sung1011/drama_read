/* ==========================================================================
   DramaRead Priority Multi-Bucket Service Worker (v2.9.0 — Ch.05 Betrothal Feast + Shared Morrel/Father + Warrant Inspect)
   - SHELL_CACHE   : App Shell only (~500KB); code updates never wipe chapters
   - SHARED_CACHE  : Recurring cross-chapter character portraits (synced dynamically)
   - CHAPTER_CACHE : Per-chapter isolated buckets (dramaread-ch-<id>-v<rev>)
   ========================================================================== */

const SHELL_VERSION = "2.9.0";
const SHELL_CACHE = `dramaread-shell-v${SHELL_VERSION}`;
const SHARED_CACHE = "dramaread-shared-v1";
const CHAPTER_CACHE_PREFIX = "dramaread-ch-";

const SHELL_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./favicon.ico",
  `./css/styles.css?v=${SHELL_VERSION}`,
  `./js/catalog.js?v=${SHELL_VERSION}`,
  `./js/app.js?v=${SHELL_VERSION}`,
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/favicon-32.png"
];

const SHELL_CODE_PATTERN = /\/(?:css\/styles\.css|js\/(?:catalog|app)\.js)$/i;
const SHARED_DIR_PATTERN = /\/assets\/shared\//i;

const sharedPathSet = new Set();
const chapterRevMap = Object.create(null);
const inflightChapterJobs = new Map();

function registerSharedUrls(urls) {
  if (!Array.isArray(urls)) return;
  urls.forEach((u) => {
    try {
      sharedPathSet.add(new URL(u, self.location.href).pathname);
    } catch (e) {}
  });
}

async function hydrateSharedPathSet() {
  try {
    const cache = await caches.open(SHARED_CACHE);
    const reqs = await cache.keys();
    reqs.forEach((req) => {
      try {
        sharedPathSet.add(new URL(req.url).pathname);
      } catch (e) {}
    });
  } catch (e) {}
}

function getChapterBucketName(chapterId, rev) {
  const safeId = String(chapterId || "").toLowerCase();
  const r = rev || chapterRevMap[safeId] || 1;
  return `${CHAPTER_CACHE_PREFIX}${safeId}-v${r}`;
}

function resolveBucketForUrl(urlObj) {
  const pathname = urlObj.pathname;
  if (sharedPathSet.has(pathname) || SHARED_DIR_PATTERN.test(pathname)) {
    return SHARED_CACHE;
  }
  const dataMatch = pathname.match(/\/js\/data-(ch\d+)\.js$/i);
  if (dataMatch) {
    return getChapterBucketName(dataMatch[1]);
  }
  const sourceMatch = pathname.match(/\/data\/source-(ch\d+)\.json$/i);
  if (sourceMatch) {
    return getChapterBucketName(sourceMatch[1]);
  }
  const assetMatch = pathname.match(/\/assets\/(ch\d+)\//i);
  if (assetMatch) {
    return getChapterBucketName(assetMatch[1]);
  }
  return SHELL_CACHE;
}

async function broadcastToClients(payload) {
  try {
    const clients = await self.clients.matchAll({ includeUncontrolled: true, type: "window" });
    clients.forEach((client) => client.postMessage(payload));
  } catch (e) {}
}

async function cacheUrlsWithConcurrency(tasks, concurrency, onEachDone) {
  let cursor = 0;
  const workerCount = Math.max(1, Math.min(concurrency, tasks.length));
  const cacheHandles = new Map();

  async function getCache(name) {
    if (!cacheHandles.has(name)) {
      cacheHandles.set(name, await caches.open(name));
    }
    return cacheHandles.get(name);
  }

  async function worker() {
    while (cursor < tasks.length) {
      const idx = cursor++;
      const { bucket, url } = tasks[idx];
      let ok = false;
      try {
        const absUrl = new URL(url, self.location.href).href;
        const cache = await getCache(bucket);
        const existing = await cache.match(absUrl);
        if (existing) {
          ok = true;
        } else {
          const res = await fetch(absUrl);
          if (res && res.status === 200) {
            await cache.put(absUrl, res.clone());
            ok = true;
          }
        }
      } catch (e) {
        ok = false;
      }
      if (onEachDone) onEachDone(ok);
    }
  }

  await Promise.all(Array.from({ length: workerCount }, () => worker()));
}

async function handleCacheChapter(msg) {
  const chapterId = String(msg.chapterId || "").toLowerCase();
  if (!chapterId) return;

  const rev = Number(msg.rev) || 1;
  chapterRevMap[chapterId] = rev;

  if (inflightChapterJobs.has(chapterId)) {
    return inflightChapterJobs.get(chapterId);
  }

  const job = (async () => {
    const targetBucket = getChapterBucketName(chapterId, rev);
    const oldPrefix = `${CHAPTER_CACHE_PREFIX}${chapterId}-v`;

    // Remove older revisions of this exact chapter bucket only
    try {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.startsWith(oldPrefix) && k !== targetBucket)
          .map((k) => caches.delete(k))
      );
    } catch (e) {}

    const chapterUrls = [...new Set(Array.isArray(msg.chapterUrls) ? msg.chapterUrls : [])];
    const sharedUrls = [...new Set(Array.isArray(msg.sharedUrls) ? msg.sharedUrls : [])];
    registerSharedUrls(sharedUrls);

    const tasks = [
      ...chapterUrls.map((url) => ({ bucket: targetBucket, url })),
      ...sharedUrls.map((url) => ({ bucket: SHARED_CACHE, url }))
    ];

    const totalCount = tasks.length;
    if (!totalCount) return;

    let doneCount = 0;
    let okCount = 0;
    const concurrency = msg.priority === "active" ? 3 : 2;

    await cacheUrlsWithConcurrency(tasks, concurrency, (ok) => {
      doneCount++;
      if (ok) okCount++;
      if (doneCount === totalCount || doneCount % 4 === 0) {
        broadcastToClients({
          type: "CHAPTER_CACHE_PROGRESS",
          chapterId,
          cachedCount: okCount,
          totalCount,
          complete: doneCount === totalCount,
          priority: msg.priority || "active"
        });
      }
    });
  })().finally(() => {
    inflightChapterJobs.delete(chapterId);
  });

  inflightChapterJobs.set(chapterId, job);
  return job;
}

async function handleDeleteChapterCache(chapterId) {
  const safeId = String(chapterId || "").toLowerCase();
  if (!safeId) return;
  const prefix = `${CHAPTER_CACHE_PREFIX}${safeId}-v`;
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k.startsWith(prefix)).map((k) => caches.delete(k)));
  await broadcastToClients({ type: "CHAPTER_CACHE_DELETED", chapterId: safeId });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== SHELL_CACHE && k !== SHARED_CACHE && !k.startsWith(CHAPTER_CACHE_PREFIX))
            .map((k) => caches.delete(k))
        )
      )
      .then(() => hydrateSharedPathSet())
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || typeof data !== "object") return;
  if (data.type === "SYNC_REVS" && data.revs && typeof data.revs === "object") {
    if (Array.isArray(data.sharedUrls)) {
      registerSharedUrls(data.sharedUrls);
    }
    const entries = Object.entries(data.revs);
    entries.forEach(([id, rev]) => {
      chapterRevMap[String(id).toLowerCase()] = Number(rev) || 1;
    });
    event.waitUntil(
      caches.keys().then((keys) =>
        Promise.all(
          entries.flatMap(([id, rev]) => {
            const safeId = String(id).toLowerCase();
            const prefix = `${CHAPTER_CACHE_PREFIX}${safeId}-v`;
            const target = getChapterBucketName(safeId, Number(rev) || 1);
            return keys
              .filter((k) => k.startsWith(prefix) && k !== target)
              .map((k) => caches.delete(k));
          })
        )
      )
    );
  } else if (data.type === "CACHE_CHAPTER") {
    event.waitUntil(handleCacheChapter(data));
  } else if (data.type === "DELETE_CHAPTER_CACHE") {
    event.waitUntil(handleDeleteChapterCache(data.chapterId));
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  if (SHELL_CODE_PATTERN.test(url.pathname)) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((hit) => hit || caches.match(req, { ignoreSearch: true }))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          const bucket = resolveBucketForUrl(url);
          caches.open(bucket).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
