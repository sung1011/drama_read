/* ==========================================================================
   剧读 DramaRead — Lightweight Chapter Catalog & Asset Manifest
   Enables instant curtain rendering, per-chapter lazy loading, deterministic
   voice casting, and priority multi-bucket Service Worker caching.
   ========================================================================== */

window.DRAMA_CATALOG_VERSION = 4;

window.DRAMA_UPCOMING_CHAPTERS = [
  { shortLabel: "第四章", title: "阴谋", badge: "规划中" }
];

window.DRAMA_SHARED_ASSETS = {
  edmond: [
    "./assets/ch01/edmond_neutral.webp",
    "./assets/ch01/edmond_grief.webp",
    "./assets/ch01/edmond_serious.webp",
    "./assets/ch01/edmond_tears.webp"
  ],
  danglars: [
    "./assets/ch01/danglars_neutral.webp",
    "./assets/ch01/danglars_fawn.webp",
    "./assets/ch01/danglars_venom.webp",
    "./assets/ch01/danglars_blush.webp"
  ],
  caderousse: [
    "./assets/ch02/caderousse_neutral.webp",
    "./assets/ch02/caderousse_greedy.webp",
    "./assets/ch02/caderousse_sneer.webp",
    "./assets/ch02/caderousse_angry.webp"
  ]
};

window.DRAMA_CATALOG = [
  {
    id: "ch01",
    number: 1,
    rev: 4,
    scriptUrl: "./js/data-ch01.js",
    shortLabel: "第一章",
    title: "马赛——抵港",
    fullTitle: "第一卷 第一章：马赛——抵港",
    roadmapBadge: "3:4精绘",
    cover: "./assets/ch01/bg_harbor.webp",
    sizeLabel: "657KB",
    factCount: 20,
    scriptLength: 50,
    nextChapterId: "ch02",
    speakers: [
      { key: "narrator", gender: "male" },
      { key: "edmond", gender: "male" },
      { key: "morrel", gender: "male" },
      { key: "danglars", gender: "male" }
    ],
    castPreview: [
      { name: "爱德蒙", meta: "4套情绪", src: "./assets/ch01/edmond_neutral.webp", border: "#d95b5b" },
      { name: "莫雷尔", meta: "4套情绪", src: "./assets/ch01/morrel_neutral.webp", border: "#d9a452" },
      { name: "唐格拉尔", meta: "4套情绪", src: "./assets/ch01/danglars_neutral.webp", border: "#6b9e8d" }
    ],
    sharedGroups: ["edmond", "danglars"],
    chapterAssets: [
      "./assets/ch01/bg_harbor.webp",
      "./assets/ch01/bg_deck.webp",
      "./assets/ch01/cg_elba.webp",
      "./assets/ch01/bg_quay.webp",
      "./assets/ch01/morrel_neutral.webp",
      "./assets/ch01/morrel_anxious.webp",
      "./assets/ch01/morrel_joy.webp",
      "./assets/ch01/morrel_suspicious.webp"
    ]
  },
  {
    id: "ch02",
    number: 2,
    rev: 3,
    scriptUrl: "./js/data-ch02.js",
    shortLabel: "第二章",
    title: "父与子",
    fullTitle: "第一卷 第二章：父与子",
    roadmapBadge: "3:4精绘",
    cover: "./assets/ch02/bg_reserve_tavern.webp",
    sizeLabel: "472KB",
    factCount: 18,
    scriptLength: 39,
    nextChapterId: "ch03",
    speakers: [
      { key: "narrator", gender: "male" },
      { key: "edmond", gender: "male" },
      { key: "father", gender: "male" },
      { key: "caderousse", gender: "male" },
      { key: "danglars", gender: "male" }
    ],
    castPreview: [
      { name: "爱德蒙", meta: "4套情绪", src: "./assets/ch01/edmond_neutral.webp", border: "#d95b5b" },
      { name: "老唐泰斯", meta: "3套情绪", src: "./assets/ch02/father_neutral.webp", border: "#c7b292" },
      { name: "卡德鲁斯", meta: "4套情绪", src: "./assets/ch02/caderousse_neutral.webp", border: "#d48a42" },
      { name: "唐格拉尔", meta: "4套情绪", src: "./assets/ch01/danglars_neutral.webp", border: "#6b9e8d" }
    ],
    sharedGroups: ["edmond", "danglars", "caderousse"],
    chapterAssets: [
      "./assets/ch02/bg_meilhan_room.webp",
      "./assets/ch02/cg_coins_table.webp",
      "./assets/ch02/bg_reserve_tavern.webp",
      "./assets/ch02/father_neutral.webp",
      "./assets/ch02/father_weak.webp",
      "./assets/ch02/father_joy.webp"
    ]
  },
  {
    id: "ch03",
    number: 3,
    rev: 3,
    scriptUrl: "./js/data-ch03.js",
    shortLabel: "第三章",
    title: "加泰罗尼亚人",
    fullTitle: "第一卷 第三章：加泰罗尼亚人",
    roadmapBadge: "3:4精绘",
    cover: "./assets/ch03/bg_catalan_cottage.webp",
    sizeLabel: "510KB",
    factCount: 20,
    scriptLength: 42,
    nextChapterId: null,
    speakers: [
      { key: "narrator", gender: "male" },
      { key: "mercedes", gender: "female" },
      { key: "fernand", gender: "male" },
      { key: "edmond", gender: "male" },
      { key: "caderousse", gender: "male" },
      { key: "danglars", gender: "male" }
    ],
    castPreview: [
      { name: "梅塞苔丝", meta: "4套情绪", src: "./assets/ch03/mercedes_neutral.webp", border: "#3ba89c" },
      { name: "费尔南", meta: "4套情绪", src: "./assets/ch03/fernand_neutral.webp", border: "#a8425c" },
      { name: "爱德蒙", meta: "4套情绪", src: "./assets/ch01/edmond_neutral.webp", border: "#d95b5b" },
      { name: "唐格拉尔", meta: "4套情绪", src: "./assets/ch01/danglars_neutral.webp", border: "#6b9e8d" },
      { name: "卡德鲁斯", meta: "4套情绪", src: "./assets/ch02/caderousse_neutral.webp", border: "#d48a42" }
    ],
    sharedGroups: ["edmond", "danglars", "caderousse"],
    chapterAssets: [
      "./assets/ch03/bg_catalan_cottage.webp",
      "./assets/ch03/cg_sunlit_reunion.webp",
      "./assets/ch03/bg_arbor_conspiracy.webp",
      "./assets/ch03/mercedes_neutral.webp",
      "./assets/ch03/mercedes_tender.webp",
      "./assets/ch03/mercedes_firm.webp",
      "./assets/ch03/mercedes_joy.webp",
      "./assets/ch03/fernand_neutral.webp",
      "./assets/ch03/fernand_pleading.webp",
      "./assets/ch03/fernand_jealous.webp",
      "./assets/ch03/fernand_dark.webp"
    ]
  }
];
