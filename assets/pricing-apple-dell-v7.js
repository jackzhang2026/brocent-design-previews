/**
 * Brocent Global Storefront V7 — Persistence, Cross-Device Shareable Cart Link,
 * Form Draft Auto-Save, 90-Day Recently Viewed Footprint & Precision 1.5px SVG Icons.
 */
(function () {
  var RECENT_KEY = "brocent_mall_v7_recent";
  var DRAFT_KEY = "brocent_mall_v7_checkout_draft";
  var SHARED_CART_KEY = "brocent_mall_v5_shared_state";
  var RECENT_TTL_MS = 90 * 24 * 3600 * 1000;
  var MAX_RECENT = 12;

  /* 1.5px Stroke Architectural Monochrome SVG Icons (Apple SF / Dell DDS style) */
  var ICONS = {
    globe: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18"/></svg>',
    bag: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 7h12l1 13H5L6 7z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 7V5a3 3 0 016 0v2"/></svg>',
    share: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>',
    clock: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 7v5l3 2"/></svg>',
    building: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M5 21V5a2 2 0 012-2h10a2 2 0 012 2v16M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2"/></svg>',
    shield: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l7 3v6c0 4.8-3 8.4-7 9.8C8 20.4 5 16.8 5 12V6l7-3zm-2.5 9l1.8 1.8 3.5-3.6"/></svg>',
    layers: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l9 4.5-9 4.5-9-4.5L12 3zm0 9l9 4.5-9 4.5-9-4.5 9-4.5z"/></svg>',
    doc: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 3h7l5 5v13a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z"/><path stroke-linecap="round" stroke-linejoin="round" d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    card: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',
    check: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>'
  };

  function toBase64Url(obj) {
    try {
      var json = JSON.stringify(obj);
      var bytes = new TextEncoder().encode(json);
      var bin = "";
      for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch (e) {
      return "";
    }
  }

  function fromBase64Url(token) {
    try {
      var b64 = String(token || "").replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      var bin = atob(b64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
      return null;
    }
  }

  /* --- 1. 90-DAY RECENTLY VIEWED FOOTPRINT --- */
  function getRecentlyViewed() {
    try {
      var raw = localStorage.getItem(RECENT_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      var now = Date.now();
      return arr.filter(function (x) {
        return x && x.id && (!x.ts || now - x.ts < RECENT_TTL_MS);
      });
    } catch (e) {
      return [];
    }
  }

  function recordProductView(item) {
    if (!item || !item.id) return;
    try {
      var list = getRecentlyViewed().filter(function (x) {
        return x.id !== item.id;
      });
      list.unshift({
        id: item.id,
        sku: item.sku || "",
        brand: item.brand || "Brocent",
        title: item.title || {},
        unitLabel: item.unitLabel || {},
        priceDisplay: item.priceDisplay || "",
        ts: Date.now()
      });
      localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, MAX_RECENT)));
    } catch (e) {}
  }

  function clearRecentlyViewed() {
    try {
      localStorage.removeItem(RECENT_KEY);
    } catch (e) {}
  }

  function renderRecentlyViewedHtml(opts) {
    var o = opts || {};
    var lang = o.lang || "zh";
    var excludeId = o.excludeId || null;
    var countryId = o.countryId || "HK";
    var items = getRecentlyViewed().filter(function (x) {
      return x.id !== excludeId;
    }).slice(0, 6);

    if (!items.length) return "";

    var labels = {
      zh: { h: "最近浏览足迹", sub: "本机自动留存 90 天 · 离开网页再回来可随时接力选配", clear: "清除足迹" },
      "zh-tw": { h: "最近瀏覽足跡", sub: "本機自動留存 90 天 · 離開網頁再回來可隨時接力選配", clear: "清除足跡" },
      en: { h: "Recently Viewed", sub: "Saved locally for 90 days so you can pick up right where you left off", clear: "Clear history" },
      ja: { h: "最近チェックした製品", sub: "ブラウザに90日間自動保存・中断した場所から再開可能", clear: "履歴を消去" }
    }[lang] || { h: "Recently Viewed", sub: "", clear: "Clear" };

    var pdpBase = o.pdpBase || "./pricing-product-detail.html";
    var locText = function (v) {
      return typeof v === "string" ? v : (v ? (v[lang] || v.zh || v.en || "") : "");
    };

    var cards = items.map(function (it) {
      var href = pdpBase + "?id=" + encodeURIComponent(it.id) + "&country=" + encodeURIComponent(countryId) + (lang !== "zh" ? "&lang=" + encodeURIComponent(lang) : "");
      return (
        '<a href="' + href + '" class="ads-card ads-card-interactive p-3.5 flex flex-col justify-between gap-2 min-w-[205px] max-w-[240px] shrink-0">' +
          '<div class="space-y-1">' +
            '<div class="flex items-center justify-between gap-2 text-[11px] text-[#6e6e73] dark:text-[#a1a1a6]">' +
              '<span class="font-semibold truncate">' + it.brand + '</span>' +
              (it.sku ? '<span class="font-mono text-[10px] truncate">' + it.sku + '</span>' : '') +
            '</div>' +
            '<div class="text-xs font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] line-clamp-2 leading-snug">' + locText(it.title) + '</div>' +
          '</div>' +
          '<div class="pt-2 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-xs">' +
            '<span class="font-semibold tabular-nums text-[#1d1d1f] dark:text-white">' + (it.priceDisplay || "Configure") + '</span>' +
            '<span class="text-[#0071e3] dark:text-[#2997ff] font-medium">›</span>' +
          '</div>' +
        '</a>'
      );
    }).join("");

    return (
      '<section class="space-y-3 pt-2 no-print" id="ads-recently-viewed-band">' +
        '<div class="flex flex-wrap items-baseline justify-between gap-2">' +
          '<div class="flex items-center gap-2 flex-wrap">' +
            '<span class="text-[#6e6e73] dark:text-[#a1a1a6]">' + ICONS.clock + '</span>' +
            '<h2 class="text-sm sm:text-base font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">' + labels.h + '</h2>' +
            '<span class="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">' + labels.sub + '</span>' +
          '</div>' +
          '<button type="button" onclick="window.BROCENT_V7.clearAndRefreshRecent()" class="text-xs text-[#6e6e73] hover:text-[#1d1d1f] dark:hover:text-white transition">' + labels.clear + '</button>' +
        '</div>' +
        '<div class="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-1">' + cards + '</div>' +
      '</section>'
    );
  }

  /* --- 2. CHECKOUT FORM DRAFT AUTO-SAVE --- */
  function saveCheckoutDraft(draftObj) {
    try {
      var prev = loadCheckoutDraft();
      var next = Object.assign({}, prev, draftObj, { savedAt: Date.now() });
      localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
      return next;
    } catch (e) {
      return null;
    }
  }

  function loadCheckoutDraft() {
    try {
      var raw = localStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  /* --- 3. CROSS-DEVICE & BOSS/CFO-APPROVAL SHAREABLE CART LINK (?cart=...) --- */
  function buildShareableCheckoutUrl(stateObj, targetCheckoutUrl) {
    var s = stateObj || {};
    var cart = Array.isArray(s.cart) ? s.cart : [];
    var compact = {
      v: 7,
      c: s.countryId || "HK",
      b: s.buyerCountryId || s.countryId || "HK",
      cur: s.currency || "HKD",
      pref: s.contractPreference || "local_tax_invoice",
      l: s.lang || "zh",
      i: cart.slice(0, 30).map(function (it) {
        return {
          p: it.productId || "",
          s: it.sku || "",
          q: Number(it.qty) || 1,
          u: Math.round((Number(it.unitUsd) || 0) * 100) / 100,
          nc: it.nativeCur || "USD",
          nu: Math.round((Number(it.nativeUnit) || 0) * 100) / 100,
          r: it.recurring ? 1 : 0,
          h: it.isHardware ? 1 : 0,
          rfq: it.isRfq ? 1 : 0,
          t: typeof it.title === "string" ? it.title : (it.title ? (it.title.zh || it.title.en || it.sku) : it.sku),
          te: typeof it.title === "object" && it.title ? (it.title.en || it.title.zh || it.sku) : "",
          ut: typeof it.unitText === "string" ? it.unitText : (it.unitText ? (it.unitText.zh || it.unitText.en || "unit") : "unit")
        };
      })
    };
    var token = toBase64Url(compact);
    var base = targetCheckoutUrl || new URL("./pricing-checkout.html", window.location.href).href.split("?")[0];
    return base + "?cart=" + token;
  }

  function hydrateSharedStateFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      var token = params.get("cart");
      if (!token) return null;
      var data = fromBase64Url(token);
      if (!data || !Array.isArray(data.i) || !data.i.length) return null;

      var hydratedCart = data.i.map(function (x, idx) {
        return {
          uid: "shared-" + idx + "-" + (x.s || "item"),
          productId: x.p || "shared-item",
          sku: x.s || "BCS-ITEM",
          qty: Math.max(1, Number(x.q) || 1),
          unitUsd: Number(x.u) || 0,
          nativeCur: x.nc || "USD",
          nativeUnit: Number(x.nu) || 0,
          recurring: Boolean(x.r),
          isHardware: Boolean(x.h),
          isRfq: Boolean(x.rfq),
          title: { zh: x.t, "zh-tw": x.t, en: x.te || x.t, ja: x.te || x.t },
          unitText: { zh: x.ut || "项", "zh-tw": x.ut || "項", en: x.ut || "unit", ja: x.ut || "式" }
        };
      });

      var existingRaw = localStorage.getItem(SHARED_CART_KEY);
      var existing = existingRaw ? JSON.parse(existingRaw) : {};
      var merged = Object.assign({}, existing, {
        countryId: data.c || existing.countryId || "HK",
        buyerCountryId: data.b || data.c || "HK",
        currency: data.cur || existing.currency || "HKD",
        contractPreference: data.pref || "local_tax_invoice",
        lang: data.l || existing.lang || "zh",
        cart: hydratedCart
      });
      localStorage.setItem(SHARED_CART_KEY, JSON.stringify(merged));
      return merged;
    } catch (e) {
      return null;
    }
  }

  function copyShareLink(stateObj, targetCheckoutUrl, onCopied) {
    var url = buildShareableCheckoutUrl(stateObj, targetCheckoutUrl);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        if (onCopied) onCopied(url);
      }).catch(function () {
        window.prompt("Copy shareable procurement bag link:", url);
      });
    } else {
      window.prompt("Copy shareable procurement bag link:", url);
    }
    return url;
  }

  // Hydrate immediately before page scripts read `brocent_mall_v5_shared_state`!
  var hydratedOnBoot = hydrateSharedStateFromUrl();

  window.BROCENT_V7 = {
    ICONS: ICONS,
    hydratedOnBoot: hydratedOnBoot,
    getRecentlyViewed: getRecentlyViewed,
    recordProductView: recordProductView,
    clearRecentlyViewed: clearRecentlyViewed,
    renderRecentlyViewedHtml: renderRecentlyViewedHtml,
    saveCheckoutDraft: saveCheckoutDraft,
    loadCheckoutDraft: loadCheckoutDraft,
    buildShareableCheckoutUrl: buildShareableCheckoutUrl,
    copyShareLink: copyShareLink,
    clearAndRefreshRecent: function () {
      clearRecentlyViewed();
      var band = document.getElementById("ads-recently-viewed-band");
      if (band) band.remove();
    }
  };
})();
