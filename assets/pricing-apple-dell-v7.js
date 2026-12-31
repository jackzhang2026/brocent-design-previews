/**
 * Brocent Global Storefront V7 — Persistence, Cross-Device Shareable Cart Link,
 * Form Draft Auto-Save, 90-Day Recently Viewed Footprint, XSS Sanitization & 1.5px SVG Icons.
 */
(function () {
  var RECENT_KEY = "brocent_mall_v7_recent";
  var DRAFT_KEY = "brocent_mall_v7_checkout_draft";
  var SHARED_CART_KEY = "brocent_mall_v5_shared_state";
  var RECENT_TTL_MS = 90 * 24 * 3600 * 1000;
  var MAX_RECENT = 12;
  var MAX_SHARED_ITEMS = 50;

  function escHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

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
      var raw = String(token || "");
      if (!raw || raw.length > 24000) return null;
      var b64 = raw.replace(/-/g, "+").replace(/_/g, "/");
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
        return x && typeof x.id === "string" && x.id.length > 0 && (!x.ts || now - x.ts < RECENT_TTL_MS);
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
        id: String(item.id).slice(0, 80),
        sku: String(item.sku || "").slice(0, 80),
        brand: String(item.brand || "Brocent").slice(0, 60),
        title: item.title || {},
        unitLabel: item.unitLabel || {},
        priceDisplay: String(item.priceDisplay || "").slice(0, 60),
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
      zh: { h: "最近浏览", clear: "清除记录" },
      "zh-tw": { h: "最近瀏覽", clear: "清除記錄" },
      en: { h: "Recently Viewed", clear: "Clear" },
      ja: { h: "最近チェックした商品", clear: "履歴を消去" }
    }[lang] || { h: "Recently Viewed", clear: "Clear" };

    var pdpBase = o.pdpBase || "./pricing-product-detail.html";
    var locText = function (v) {
      return typeof v === "string" ? v : (v ? (v[lang] || v.zh || v.en || "") : "");
    };

    var mall = window.BROCENT_MALL_V3;

    var rfqLoc = { zh: "按单报价", "zh-tw": "按單報價", en: "Quote on Request", ja: "個別見積" }[lang] || "Quote on Request";
    var cards = items.map(function (it) {
      var prodRef = (mall && Array.isArray(mall.products))
        ? mall.products.find(function (p) { return p.id === it.id; })
        : null;
      var titleObj = prodRef ? prodRef.title : it.title;
      var brandTxt = prodRef ? prodRef.brand : it.brand;
      var isRfqPrice = Boolean(
        (prodRef && (prodRef.rfqMode || (prodRef.variants && prodRef.variants[0] && prodRef.variants[0].rfq))) ||
        /^(按单报价|按單報價|Request Quote|Quote on Request|個別見積|都度見積)$/i.test(String(it.priceDisplay || "").trim())
      );
      var dispPrice = isRfqPrice ? rfqLoc : (it.priceDisplay || "");
      var href = pdpBase + "?id=" + encodeURIComponent(it.id) + "&country=" + encodeURIComponent(countryId) + (lang !== "zh" ? "&lang=" + encodeURIComponent(lang) : "");
      return (
        '<a href="' + escHtml(href) + '" class="ads-card ads-card-interactive p-3.5 flex flex-col justify-between gap-2 min-w-[205px] max-w-[240px] shrink-0">' +
          '<div class="space-y-1">' +
            '<div class="flex items-center justify-between gap-2 text-[11px] text-[#6e6e73] dark:text-[#a1a1a6]">' +
              '<span class="font-semibold truncate">' + escHtml(brandTxt) + '</span>' +
              (it.sku ? '<span class="font-mono text-[10px] truncate">' + escHtml(it.sku) + '</span>' : '') +
            '</div>' +
            '<div class="text-xs font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] line-clamp-2 leading-snug">' + escHtml(locText(titleObj)) + '</div>' +
          '</div>' +
          '<div class="pt-2 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-xs">' +
            '<span class="font-semibold tabular-nums text-[#1d1d1f] dark:text-white">' + escHtml(dispPrice) + '</span>' +
            '<span class="text-[#0071e3] dark:text-[#2997ff] font-medium">›</span>' +
          '</div>' +
        '</a>'
      );
    }).join("");

    return (
      '<section class="space-y-3 pt-2 no-print" id="ads-recently-viewed-band">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<div class="flex items-center gap-2">' +
            '<span class="text-[#6e6e73] dark:text-[#a1a1a6]">' + ICONS.clock + '</span>' +
            '<h2 class="text-sm sm:text-base font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">' + escHtml(labels.h) + '</h2>' +
          '</div>' +
          '<button type="button" onclick="window.BROCENT_V7.clearAndRefreshRecent()" class="text-xs text-[#6e6e73] hover:text-[#1d1d1f] dark:hover:text-white transition">' + escHtml(labels.clear) + '</button>' +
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

  /* --- 3. CROSS-DEVICE & FINANCE-APPROVAL SHAREABLE CART LINK (?cart=...) --- */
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
      i: cart.slice(0, 35).map(function (it) {
        return {
          p: String(it.productId || "").slice(0, 64),
          s: String(it.sku || "").slice(0, 64),
          q: Math.max(1, Math.min(99999, Math.floor(Number(it.qty) || 1))),
          u: Math.round((Number(it.unitUsd) || 0) * 100) / 100,
          nc: String(it.nativeCur || "USD").slice(0, 8),
          nu: Math.round((Number(it.nativeUnit) || 0) * 100) / 100,
          r: it.recurring ? 1 : 0,
          h: it.isHardware ? 1 : 0,
          rfq: it.isRfq ? 1 : 0,
          pl: it.paymentPlanId ? String(it.paymentPlanId).slice(0, 32) : undefined,
          t: String(typeof it.title === "string" ? it.title : (it.title ? (it.title.zh || it.title.en || it.sku) : it.sku)).slice(0, 120),
          te: String(typeof it.title === "object" && it.title ? (it.title.en || it.title.zh || it.sku) : "").slice(0, 120),
          ut: String(typeof it.unitText === "string" ? it.unitText : (it.unitText ? (it.unitText.zh || it.unitText.en || "unit") : "unit")).slice(0, 32)
        };
      })
    };
    var token = toBase64Url(compact);
    var base = targetCheckoutUrl || new URL("./pricing-checkout.html", window.location.href).href.split("?")[0];
    return base + "?cart=" + token;
  }

  function cleanPlainText(s, maxLen) {
    return String(s == null ? "" : s).replace(/[<>]/g, "").trim().slice(0, maxLen || 120);
  }

  function findAuthoritativeVariant(skuRaw, prodIdRaw) {
    var mall = window.BROCENT_MALL_V3;
    if (!mall || !Array.isArray(mall.products)) return null;
    var skuNeedle = String(skuRaw || "").trim().toLowerCase();
    var pidNeedle = String(prodIdRaw || "").trim().toLowerCase();
    for (var i = 0; i < mall.products.length; i++) {
      var p = mall.products[i];
      if (!Array.isArray(p.variants)) continue;
      for (var j = 0; j < p.variants.length; j++) {
        var v = p.variants[j];
        if (skuNeedle && String(v.sku || "").toLowerCase() === skuNeedle) {
          return { p: p, v: v };
        }
      }
      if (!skuNeedle && pidNeedle && String(p.id || "").toLowerCase() === pidNeedle) {
        return { p: p, v: p.variants[0] };
      }
    }
    return null;
  }

  function hydrateSharedStateFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      var token = params.get("cart");
      if (!token) return null;
      var data = fromBase64Url(token);
      if (!data || !Array.isArray(data.i) || !data.i.length) return null;

      var hydratedCart = [];
      var list = data.i.slice(0, MAX_SHARED_ITEMS);
      for (var idx = 0; idx < list.length; idx++) {
        var x = list[idx] || {};
        var cleanSku = cleanPlainText(x.s, 64) || "BCS-ITEM";
        var cleanPid = cleanPlainText(x.p, 64) || "shared-item";
        var auth = findAuthoritativeVariant(cleanSku, cleanPid);

        if (auth && auth.p.listingStatus === "off_shelf") {
          continue;
        }

        var minQ = (auth && auth.v && Array.isArray(auth.v.tiers) && auth.v.tiers.length)
          ? auth.v.tiers[0].min
          : 1;
        var qty = Math.max(minQ, Math.min(99999, Math.floor(Number(x.q) || minQ)));

        var isRfq = true;
        var unitUsd = 0;
        var nativeCur = "USD";
        var nativeUnit = 0;
        var recurring = Boolean(x.r);
        var isHardware = Boolean(x.h);
        var safeTitleZh = cleanPlainText(x.t, 120) || cleanSku;
        var safeTitleEn = cleanPlainText(x.te || x.t, 120) || cleanSku;
        var safeUnit = cleanPlainText(x.ut, 32) || "unit";

        if (auth) {
          var p = auth.p;
          var v = auth.v;
          isHardware = Boolean(p.delivery === "channel" || p.billingKind === "hardware" || p.billingKind === "hardware_rfq");
          isRfq = Boolean(p.rfqMode || v.rfq);
          safeTitleZh = (p.title && p.title.zh ? p.title.zh : safeTitleZh) + (v.label && v.label.zh ? " — " + v.label.zh : "");
          safeTitleEn = (p.title && p.title.en ? p.title.en : safeTitleEn) + (v.label && v.label.en ? " — " + v.label.en : "");
          if (!isRfq) {
            if (Array.isArray(v.tiers) && v.tiers.length) {
              var activeT = v.tiers[0];
              for (var ti = 0; ti < v.tiers.length; ti++) {
                if (qty >= v.tiers[ti].min) activeT = v.tiers[ti];
              }
              var isAnnualLic = p.billingKind === "license_annual";
              recurring = p.billingKind === "subscription" || isAnnualLic;
              var mFactor = isAnnualLic ? (1 / 12) : 1;
              unitUsd = activeT.usd * mFactor;
              nativeCur = "USD";
              nativeUnit = unitUsd;
            } else if (Array.isArray(v.tiersHkd) && v.tiersHkd.length) {
              var activeH = v.tiersHkd[0];
              for (var hi = 0; hi < v.tiersHkd.length; hi++) {
                if (qty >= v.tiersHkd[hi].min) activeH = v.tiersHkd[hi];
              }
              recurring = true;
              nativeCur = "HKD";
              nativeUnit = activeH.hkd / 12;
              unitUsd = nativeUnit / 7.84;
            } else if (p.nativeCurrency === "HKD" && typeof v.hkd === "number") {
              var isAnnHkd = p.billingKind === "license_annual";
              recurring = true;
              nativeCur = "HKD";
              nativeUnit = isAnnHkd ? (v.hkd / 12) : v.hkd;
              unitUsd = nativeUnit / 7.84;
            } else if (typeof v.usd === "number" && v.usd > 0) {
              var isAnnUsd = p.billingKind === "license_annual";
              recurring = p.billingKind === "subscription" || p.billingKind === "license_monthly" || isAnnUsd;
              unitUsd = isAnnUsd ? (v.usd / 12) : v.usd;
              nativeCur = "USD";
              nativeUnit = unitUsd;
            } else if (Number(x.u) > 0 && (p.pricingEngine === "market_seat" || p.pricingEngine === "dispatch_token" || p.pricingEngine === "regional_hk_sg_cn")) {
              isRfq = false;
              unitUsd = Math.max(0.01, Math.min(250000, Number(x.u) || 0));
              nativeCur = cleanPlainText(x.nc, 6) || "USD";
              nativeUnit = Math.max(0.01, Math.min(250000000, Number(x.nu) || unitUsd));
            }
          }
        }

        hydratedCart.push({
          uid: "shared-" + idx + "-" + cleanSku.replace(/[^A-Za-z0-9_-]/g, ""),
          productId: auth ? auth.p.id : cleanPid.replace(/[^A-Za-z0-9_-]/g, ""),
          sku: auth && auth.v ? auth.v.sku : cleanSku,
          qty: qty,
          minQty: minQ,
          unitUsd: isRfq ? 0 : unitUsd,
          nativeCur: isRfq ? "USD" : nativeCur,
          nativeUnit: isRfq ? 0 : nativeUnit,
          recurring: recurring,
          isHardware: isHardware,
          isRfq: isRfq,
          paymentPlanId: cleanPlainText(x.pl, 32) || undefined,
          title: {
            zh: safeTitleZh,
            "zh-tw": auth && auth.p.title && auth.p.title["zh-tw"] ? auth.p.title["zh-tw"] : safeTitleZh,
            en: safeTitleEn,
            ja: auth && auth.p.title && auth.p.title.ja ? auth.p.title.ja : safeTitleEn
          },
          unitText: { zh: safeUnit, "zh-tw": safeUnit, en: safeUnit, ja: safeUnit }
        });
      }

      if (!hydratedCart.length) return null;

      var allowedLangs = { zh: 1, "zh-tw": 1, en: 1, ja: 1 };
      var safeCountry = cleanPlainText(data.c, 3).toUpperCase().replace(/[^A-Z]/g, "") || "HK";
      var safeBuyer = cleanPlainText(data.b || data.c, 3).toUpperCase().replace(/[^A-Z]/g, "") || safeCountry;
      var safeCur = cleanPlainText(data.cur, 4).toUpperCase().replace(/[^A-Z]/g, "") || "HKD";
      var safePref = data.pref === "offshore_hub" ? "offshore_hub" : "local_tax_invoice";
      var safeLang = allowedLangs[data.l] ? data.l : "zh";

      var existingRaw = localStorage.getItem(SHARED_CART_KEY);
      var existing = existingRaw ? JSON.parse(existingRaw) : {};
      var merged = Object.assign({}, existing, {
        countryId: safeCountry,
        buyerCountryId: safeBuyer,
        currency: safeCur,
        contractPreference: safePref,
        lang: safeLang,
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
        window.prompt("Copy shareable cart link:", url);
      });
    } else {
      window.prompt("Copy shareable cart link:", url);
    }
    return url;
  }

  var hydratedOnBoot = hydrateSharedStateFromUrl();

  window.BROCENT_V7 = {
    ICONS: ICONS,
    escHtml: escHtml,
    hydratedOnBoot: hydratedOnBoot,
    hydrateSharedStateFromUrl: hydrateSharedStateFromUrl,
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
