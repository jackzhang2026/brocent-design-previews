/* ==========================================================================
   BROCENT ENTERPRISE IT STOREFRONT — VERIFIED CATALOG & PRICING DATA
   Source of truth: BROCENT-WEBSITE master branch (2026-12 verified)
   - PRICING_CARD (14 markets, valid through 2026-12-31)
   - PRICE_BOARD (Token & Dispatch rates, updated 2026-11-08, FX 2026-11-06)
   - PER_DEVICE Infra Ops (v5.2, min US$99/mo, valid through 2026-12-31)
   - M365_AUDIT_BANDS + Promo YE26-M365AUDIT (-15% through 2026-12-31)
   - M365_PLANS (updated 2026-12-07) & 3rd-Party Vendor Catalogs
   ========================================================================== */

window.BROCENT_STORE_DATA = {
  meta: {
    fxDate: "2026-11-06",
    priceBoardUpdated: "2026-11-08",
    m365Updated: "2026-12-07",
    validUntil: "2026-12-31",
    promoCodeM365: "YE26-M365AUDIT",
    promoDiscountPct: 15
  },

  currencies: {
    USD: { code: "USD", symbol: "US$", rateToUsd: 1, decimals: 2 },
    HKD: { code: "HKD", symbol: "HK$", rateToUsd: 7.84, decimals: 0 },
    SGD: { code: "SGD", symbol: "S$", rateToUsd: 1.28, decimals: 2 },
    CNY: { code: "CNY", symbol: "CN¥", rateToUsd: 6.67, decimals: 0 },
    JPY: { code: "JPY", symbol: "¥", rateToUsd: 158, decimals: 0 },
    TWD: { code: "TWD", symbol: "NT$", rateToUsd: 33, decimals: 0 },
    EUR: { code: "EUR", symbol: "€", rateToUsd: 0.90, decimals: 2 }
  },

  markets: [
    {
      id: "HK", iso3: "HKG", currency: "HKD", symbol: "HK$", indicative: false,
      name: { zh: "中国香港", "zh-tw": "中國香港", en: "Hong Kong", ja: "香港" },
      seats: { essentials: { annual: 195, monthly: 235 }, business: { annual: 295, monthly: 355 }, premium: { annual: 430, monthly: 520 } },
      board: { usd: 69.3, cur: "HKD", sym: "HK$", rate: 7.8373, s6: 0.045, key: true }
    },
    {
      id: "SG", iso3: "SGP", currency: "SGD", symbol: "S$", indicative: false,
      name: { zh: "新加坡", "zh-tw": "新加坡", en: "Singapore", ja: "シンガポール" },
      seats: { essentials: { annual: 100, monthly: 120 }, business: { annual: 150, monthly: 180 }, premium: { annual: 220, monthly: 265 } },
      board: { usd: 69.5, cur: "SGD", sym: "S$", rate: 1.2816, s6: 0.1, key: true }
    },
    {
      id: "CN", iso3: "CHN", currency: "CNY", symbol: "RMB¥", indicative: false,
      name: { zh: "中国大陆", "zh-tw": "中國內地", en: "Mainland China", ja: "中国本土" },
      seats: { essentials: { annual: 165, monthly: 200 }, business: { annual: 250, monthly: 300 }, premium: { annual: 365, monthly: 440 } },
      board: { usd: 56.7, cur: "CNY", sym: "RMB¥", rate: 6.6857, s6: 0.056, key: true }
    },
    {
      id: "US", iso3: "USA", currency: "USD", symbol: "US$", indicative: false,
      name: { zh: "美国", "zh-tw": "美國", en: "United States", ja: "米国" },
      seats: { essentials: { annual: 125, monthly: 150 }, business: { annual: 190, monthly: 230 }, premium: { annual: 275, monthly: 330 } },
      board: { usd: 94.5, cur: "USD", sym: "US$", rate: 1, s6: 0.0, key: true }
    },
    {
      id: "TW", iso3: "TWN", currency: "TWD", symbol: "NT$", indicative: false,
      name: { zh: "中国台湾", "zh-tw": "中國台灣", en: "Taiwan", ja: "台湾" },
      seats: { essentials: { annual: 910, monthly: 1090 }, business: { annual: 1370, monthly: 1640 }, premium: { annual: 2000, monthly: 2400 } },
      board: { usd: 70.0, cur: "TWD", sym: "NT$", rate: 32.5885, s6: 0.091, key: true }
    },
    {
      id: "JP", iso3: "JPN", currency: "JPY", symbol: "¥", indicative: false,
      name: { zh: "日本", "zh-tw": "日本", en: "Japan", ja: "日本" },
      seats: { essentials: { annual: 5500, monthly: 6600 }, business: { annual: 8300, monthly: 10000 }, premium: { annual: 12100, monthly: 14500 } },
      board: { usd: 113.0, cur: "JPY", sym: "¥", rate: 158.3286, s6: 0.133, key: true }
    },
    {
      id: "MY", iso3: "MYS", currency: "MYR", symbol: "RM", indicative: false,
      name: { zh: "马来西亚", "zh-tw": "馬來西亞", en: "Malaysia", ja: "マレーシア" },
      seats: { essentials: { annual: 100, monthly: 120 }, business: { annual: 150, monthly: 180 }, premium: { annual: 225, monthly: 270 } },
      board: { usd: 62.0, cur: "MYR", sym: "RM", rate: 4.0586, s6: 0.5, key: true }
    },
    {
      id: "TH", iso3: "THA", currency: "THB", symbol: "฿", indicative: false,
      name: { zh: "泰国", "zh-tw": "泰國", en: "Thailand", ja: "タイ" },
      seats: { essentials: { annual: 740, monthly: 890 }, business: { annual: 1110, monthly: 1330 }, premium: { annual: 1630, monthly: 1960 } },
      board: { usd: 58.5, cur: "THB", sym: "฿", rate: 33.5571, s6: 0.286, key: true }
    },
    {
      id: "IN", iso3: "IND", currency: "INR", symbol: "₹", indicative: false,
      name: { zh: "印度", "zh-tw": "印度", en: "India", ja: "インド" },
      seats: { essentials: { annual: 1900, monthly: 2280 }, business: { annual: 2850, monthly: 3420 }, premium: { annual: 4180, monthly: 5000 } },
      board: { usd: 24.0, cur: "INR", sym: "₹", rate: 93.92, s6: 0.333, key: true }
    },
    {
      id: "PL", iso3: "POL", currency: "PLN", symbol: "zł", indicative: true,
      name: { zh: "波兰", "zh-tw": "波蘭", en: "Poland", ja: "ポーランド" },
      seats: { essentials: { annual: 125, monthly: 150 }, business: { annual: 190, monthly: 230 }, premium: { annual: 280, monthly: 335 } },
      board: { usd: 94.0, cur: "USD", sym: "US$", rate: 1, s6: 0.091, key: false }
    },
    {
      id: "KR", iso3: "KOR", currency: "KRW", symbol: "₩", indicative: true,
      name: { zh: "韩国", "zh-tw": "南韓", en: "South Korea", ja: "韓国" },
      seats: { essentials: { annual: 40100, monthly: 48100 }, business: { annual: 60100, monthly: 72100 }, premium: { annual: 88100, monthly: 106000 } },
      board: { usd: 97.5, cur: "KRW", sym: "₩", rate: 1358.7282, s6: 0.077, key: true }
    },
    {
      id: "MO", iso3: "MAC", currency: "MOP", symbol: "MOP ", indicative: true,
      name: { zh: "中国澳门", "zh-tw": "中國澳門", en: "Macau", ja: "マカオ" },
      seats: { essentials: { annual: 235, monthly: 280 }, business: { annual: 350, monthly: 420 }, premium: { annual: 520, monthly: 620 } },
      board: { usd: 60.0, cur: "MOP", sym: "MOP ", rate: 8.0746, s6: 0.111, key: true }
    },
    {
      id: "ID", iso3: "IDN", currency: "IDR", symbol: "Rp", indicative: true,
      name: { zh: "印度尼西亚", "zh-tw": "印尼", en: "Indonesia", ja: "インドネシア" },
      seats: { essentials: { annual: 381000, monthly: 457000 }, business: { annual: 572000, monthly: 686000 }, premium: { annual: 838000, monthly: 1006000 } },
      board: { usd: 45.0, cur: "IDR", sym: "Rp", rate: 18100.0, s6: 0.2, key: true }
    },
    {
      id: "PK", iso3: "PAK", currency: "PKR", symbol: "PKR ", indicative: true,
      name: { zh: "巴基斯坦", "zh-tw": "巴基斯坦", en: "Pakistan", ja: "パキスタン" },
      seats: { essentials: { annual: 4980, monthly: 6000 }, business: { annual: 7500, monthly: 9000 }, premium: { annual: 11000, monthly: 13200 } },
      board: { usd: 41.0, cur: "USD", sym: "US$", rate: 1, s6: 0.222, key: false }
    }
  ],

  extraDispatchMarkets: [
    { id: "GB", iso3: "GBR", name: { zh: "英国", "zh-tw": "英國", en: "United Kingdom", ja: "英国" }, board: { usd: 94.0, cur: "GBP", sym: "£", rate: 0.747, s6: 0.0, key: true } },
    { id: "AU", iso3: "AUS", name: { zh: "澳大利亚", "zh-tw": "澳洲", en: "Australia", ja: "オーストラリア" }, board: { usd: 80.0, cur: "AUD", sym: "A$", rate: 1.4558, s6: 0.182, key: true } },
    { id: "DE", iso3: "DEU", name: { zh: "德国", "zh-tw": "德國", en: "Germany", ja: "ドイツ" }, board: { usd: 86.0, cur: "EUR", sym: "€", rate: 0.8955, s6: 0.083, key: true } },
    { id: "AE", iso3: "ARE", name: { zh: "阿联酋", "zh-tw": "阿聯酋", en: "UAE", ja: "UAE" }, board: { usd: 82.5, cur: "AED", sym: "AED ", rate: 3.6727, s6: 0.091, key: true } },
    { id: "VN", iso3: "VNM", name: { zh: "越南", "zh-tw": "越南", en: "Vietnam", ja: "ベトナム" }, board: { usd: 50.0, cur: "VND", sym: "₫", rate: 25588.5397, s6: 0.286, key: true } }
  ],

  dispatchTalents: [
    { id: "EUC", code: "DSS-EUC", factor: 1.0, levels: { L1: 1, L2: 1.1, L3: 1.25 }, label: { zh: "桌面与终端支持 (DSS-EUC)", "zh-tw": "桌面與終端支援 (DSS-EUC)", en: "End-User Computing (DSS-EUC)", ja: "エンドユーザー端末支援 (DSS-EUC)" } },
    { id: "NTWK", code: "NWS-NTWK", factor: 1.1, levels: { L1: 1, L2: 1.0909, L3: 1.2273 }, label: { zh: "企业网络工程 (NWS-NTWK)", "zh-tw": "企業網絡工程 (NWS-NTWK)", en: "Network Engineering (NWS-NTWK)", ja: "ネットワークエンジニア (NWS-NTWK)" } },
    { id: "SRVR", code: "CIS-SRVR", factor: 1.1, levels: { L1: 1, L2: 1.0909, L3: 1.2727 }, label: { zh: "机房与服务器系统 (CIS-SRVR)", "zh-tw": "機房與伺服器系統 (CIS-SRVR)", en: "Server & Datacenter (CIS-SRVR)", ja: "サーバー・DC基盤 (CIS-SRVR)" } },
    { id: "WIFI", code: "WIFI-NTWK", factor: 1.25, levels: { L1: 1, L2: 1, L3: 1 }, label: { zh: "无线勘测与调优 (WIFI-NTWK · 仅 L1 专项)", "zh-tw": "無線勘測與調優 (WIFI-NTWK · 僅 L1 專項)", en: "Wireless Site Survey (WIFI-NTWK · L1 spec)", ja: "無線サイトサーベイ (WIFI-NTWK)" } }
  ],

  m365AuditBands: [
    { id: "a", min: 1, max: 10, listUsd: 450, promoUsd: 382.50, label: { zh: "1–10 名用户", "zh-tw": "1–10 名用戶", en: "1–10 users", ja: "1〜10 ユーザー" } },
    { id: "b", min: 11, max: 25, listUsd: 990, promoUsd: 841.50, label: { zh: "11–25 名用户", "zh-tw": "11–25 名用戶", en: "11–25 users", ja: "11〜25 ユーザー" } },
    { id: "c", min: 26, max: 75, listUsd: 1800, promoUsd: 1530.00, label: { zh: "26–75 名用户", "zh-tw": "26–75 名用戶", en: "26–75 users", ja: "26〜75 ユーザー" } },
    { id: "d", min: 76, max: 150, listUsd: 2900, promoUsd: 2465.00, label: { zh: "76–150 名用户", "zh-tw": "76–150 名用戶", en: "76–150 users", ja: "76〜150 ユーザー" } }
  ],

  infraDevices: [
    {
      id: "fw", grp: "net", defaultQty: 2, maxSlider: 40,
      name: { zh: "企业防火墙 / SD-WAN 网关", "zh-tw": "企業防火牆 / SD-WAN 閘道", en: "Firewall / SD-WAN Gateway", ja: "ファイアウォール / SD-WAN" },
      spec: { zh: "策略变更 · 固件补丁 · 7×24 告警", "zh-tw": "策略變更 · 韌體修補 · 7×24 告警", en: "Policy mgmt · Firmware · 24/7 alerts", ja: "ポリシー管理・ファーム更新・24/7監視" },
      tiers: [{ min: 1, max: 20, usd: 47.47 }, { min: 21, max: 60, usd: 45.10 }, { min: 61, max: null, usd: 42.72 }]
    },
    {
      id: "sw", grp: "net", defaultQty: 4, maxSlider: 80,
      name: { zh: "核心与接入管理型交换机", "zh-tw": "核心與接入管理型交換機", en: "Managed Network Switch", ja: "マネージドスイッチ" },
      spec: { zh: "VLAN 配置备份 · 端口状态监控", "zh-tw": "VLAN 配置備份 · 埠狀態監控", en: "VLAN config backup · Port health", ja: "VLAN構成バックアップ・死活監視" },
      tiers: [{ min: 1, max: 20, usd: 23.20 }, { min: 21, max: 60, usd: 22.04 }, { min: 61, max: null, usd: 20.88 }]
    },
    {
      id: "ap", grp: "net", defaultQty: 12, maxSlider: 120,
      name: { zh: "企业级无线 AP 接入点", "zh-tw": "企業級無線 AP 接入點", en: "Enterprise Wireless AP", ja: "法人向け無線LANアクセスポイント" },
      spec: { zh: "信道射频巡检 · 漫游与可用性月报", "zh-tw": "頻道射頻巡檢 · 漫遊與可用性月報", en: "RF health · Roaming & monthly report", ja: "電波状態監視・月次稼働レポート" },
      tiers: [{ min: 1, max: 20, usd: 4.50 }, { min: 21, max: 60, usd: 4.28 }, { min: 61, max: null, usd: 4.05 }]
    },
    {
      id: "ups", grp: "net", defaultQty: 1, maxSlider: 30,
      name: { zh: "机房智能 UPS 电源系统", "zh-tw": "機房智能 UPS 電源系統", en: "Smart Rack UPS System", ja: "ラックマウント Smart UPS" },
      spec: { zh: "电池健康度监测 · 断电联动告警", "zh-tw": "電池健康度監測 · 斷電聯動告警", en: "Battery health · Power event SNMP", ja: "バッテリー劣化監視・停電アラート" },
      tiers: [{ min: 1, max: 20, usd: 21.00 }, { min: 21, max: 60, usd: 19.95 }, { min: 61, max: null, usd: 18.90 }]
    },
    {
      id: "vs", grp: "srv", defaultQty: 2, maxSlider: 30,
      name: { zh: "虚拟服务器 / 云主机实例 (VM)", "zh-tw": "虛擬伺服器 / 雲主機實例 (VM)", en: "Virtual Server (VM / Cloud OS)", ja: "仮想サーバー (VM / クラウドOS)" },
      spec: { zh: "OS 补丁 · 性能基线 · 备份巡检", "zh-tw": "OS 修補 · 效能基線 · 備份巡檢", en: "OS patching · Baseline · Backup check", ja: "OSパッチ・性能監視・バックアップ確認" },
      tiers: [{ min: 1, max: 5, usd: 150.04 }, { min: 6, max: 15, usd: 142.54 }, { min: 16, max: null, usd: 135.04 }]
    },
    {
      id: "ps", grp: "srv", defaultQty: 0, maxSlider: 20,
      name: { zh: "物理服务器 / 宿主机 (ESXi / Hyper-V)", "zh-tw": "實體伺服器 / 宿主機 (ESXi / Hyper-V)", en: "Physical Server / Hypervisor Host", ja: "物理サーバー / ハイパーバイザー" },
      spec: { zh: "iDRAC/iLO 带外硬件监控 · RAID 告警", "zh-tw": "iDRAC/iLO 帶外硬件監控 · RAID 告警", en: "iDRAC/iLO OOB hardware · RAID health", ja: "iDRAC/iLOハード監視・RAID障害検知" },
      tiers: [{ min: 1, max: 5, usd: 270.08 }, { min: 6, max: 15, usd: 256.58 }, { min: 16, max: null, usd: 243.07 }]
    }
  ],

  departments: [
    { id: "all", icon: "grid", count: 24, name: { zh: "全部直售商品与服务", "zh-tw": "全部直售商品與服務", en: "All Products & Services", ja: "すべての製品・サービス" } },
    { id: "managed-it", icon: "users", count: 5, name: { zh: "管理型 IT 订阅与工时包", "zh-tw": "管理型 IT 訂閱與工時包", en: "Managed IT & Token Packs", ja: "マネージドIT・トークン" } },
    { id: "security", icon: "shield", count: 5, name: { zh: "信息安全与合规审计", "zh-tw": "資訊保安與合規審計", en: "Security & CIS Audits", ja: "セキュリティ・CIS監査" } },
    { id: "infra-cloud", icon: "server", count: 4, name: { zh: "网络、服务器与云端备份", "zh-tw": "網絡、伺服器與雲端備份", en: "Network, Server & Backup Ops", ja: "NW・サーバー・バックアップ運用" } },
    { id: "projects", icon: "wrench", count: 4, name: { zh: "交钥匙工程与专项实施", "zh-tw": "交鑰匙工程與專項實施", en: "Turnkey Projects & Field Build", ja: "オフィス構築・移設プロジェクト" } },
    { id: "saas", icon: "layers", count: 4, name: { zh: "企业云软件与安全授权", "zh-tw": "企業雲軟件與安全授權", en: "Cloud SaaS & Security Licenses", ja: "クラウドSaaS・ライセンス" } },
    { id: "hardware", icon: "cpu", count: 2, name: { zh: "企业网络与存储硬件直采", "zh-tw": "企業網絡與儲存硬件直採", en: "Enterprise Network & NAS Hardware", ja: "法人ネットワーク・NAS機器" } }
  ],

  products: [
    {
      id: "mit-essentials",
      sku: "BCS-MIT-ESS",
      dept: "managed-it",
      billingType: "subscription",
      route: "/managed-it-support#plans",
      pdpTarget: "hub-plans",
      pricingMode: "market_seat",
      seatTier: "essentials",
      defaultQty: 15,
      visualType: "schematic-desk",
      badge: { zh: "按席位订阅 · 0 起步人数", "zh-tw": "按席位訂閱 · 0 起步人數", en: "Per-Seat Plan · No Min Users", ja: "席単位月額・最少人数なし" },
      title: { zh: "管理型 IT 外包 — Essentials 基础版", "zh-tw": "管理型 IT 外包 — Essentials 基礎版", en: "Managed IT Support — Essentials", ja: "マネージドITサポート — Essentials" },
      subtitle: { zh: "工作日多语种远程服务台、BCS 终端监控、补丁管理与月度报告中心。", "zh-tw": "工作日多語種遠程服務台、BCS 終端監控、修補管理與月度報告中心。", en: "Business-hours multilingual remote help desk, BCS RMM monitoring, patching & Report Central.", ja: "平日多言語リモートヘルプデスク、端末監視、パッチ管理、月次レポート。" },
      specs: {
        zh: ["工作日 5×9 远程支持", "不设最少人数", "上门可按需叠加工时包"],
        "zh-tw": ["工作日 5×9 遠程支援", "不設最少人數", "上門可按需疊加工時包"],
        en: ["5×9 Remote Help Desk", "No minimum seats", "Pair with Token Packs"],
        ja: ["平日リモート支援", "最少席数なし", "トークン併用可"]
      }
    },
    {
      id: "mit-business",
      sku: "BCS-MIT-BIZ",
      dept: "managed-it",
      billingType: "subscription",
      route: "/managed-it-support#plans",
      pdpTarget: "hub-plans",
      pricingMode: "market_seat",
      seatTier: "business",
      defaultQty: 25,
      featured: true,
      visualType: "photo",
      photo: "./assets/images/hero-apac-it-team.jpg",
      badge: { zh: "最畅销主力款 · 含每月上门", "zh-tw": "最暢銷主力款 · 含每月上門", en: "Most Popular · On-Site Included", ja: "一番人気・月1回オンサイト付" },
      title: { zh: "管理型 IT 外包 — Business 商业版", "zh-tw": "管理型 IT 外包 — Business 商業版", en: "Managed IT Support — Business", ja: "マネージドITサポート — Business" },
      subtitle: { zh: "包含基础版全部远程交付 + 每月 1 次现场工程师上门（2 小时）+ 资产全生命周期台账。", "zh-tw": "包含基礎版全部遠程交付 + 每月 1 次現場工程師上門（2 小時）+ 資產全生命週期台賬。", en: "Full remote IT desk + 1 scheduled on-site visit/month (2 hrs) + IT asset & lifecycle governance.", ja: "フルリモート窓口＋月1回オンサイト訪問（2時間）＋IT資産台帳管理。" },
      specs: {
        zh: ["含每月 1 次 2h 上门", "14 市场统一目录价", "含 Report Central 报告"],
        "zh-tw": ["含每月 1 次 2h 上門", "14 市場統一目錄價", "含 Report Central 報告"],
        en: ["1× 2h On-Site / mo", "14-Market Published Rate", "Report Central Access"],
        ja: ["月1回(2h)訪問込み", "14市場公開価格", "Report Central付属"]
      }
    },
    {
      id: "mit-premium",
      sku: "BCS-MIT-PRM",
      dept: "managed-it",
      billingType: "subscription",
      route: "/managed-it-support#plans",
      pdpTarget: "hub-plans",
      pricingMode: "market_seat",
      seatTier: "premium",
      defaultQty: 30,
      visualType: "schematic-247",
      badge: { zh: "7×24 全天候 · 专属坐席", "zh-tw": "7×24 全天候 · 專屬坐席", en: "24×7 Desk · Named Agent", ja: "24時間365日・専任担当" },
      title: { zh: "管理型 IT 外包 — Premium 旗舰版", "zh-tw": "管理型 IT 外包 — Premium 旗艦版", en: "Managed IT Support — Premium", ja: "マネージドITサポート — Premium" },
      subtitle: { zh: "7×24 全天候响应、指定专属服务台工程师、每月 2 次现场上门及季度 vCIO 架构评审。", "zh-tw": "7×24 全天候響應、指定專屬服務台工程師、每月 2 次現場上門及季度 vCIO 架構評審。", en: "24×7 global coverage, named desk engineer, 2 on-site visits/month (2 hrs each) & vCIO review.", ja: "24×7対応、専任デスク担当者、月2回オンサイト訪問、vCIOレビュー。" },
      specs: {
        zh: ["7×24 全时区支持", "含每月 2 次 2h 上门", "vCIO 季度治理对齐"],
        "zh-tw": ["7×24 全時區支援", "含每月 2 次 2h 上門", "vCIO 季度治理對齊"],
        en: ["24×7 Global SLA", "2× 2h On-Site / mo", "Quarterly vCIO Review"],
        ja: ["24×7グローバル対応", "月2回(各2h)訪問", "四半期vCIOレビュー"]
      }
    },
    {
      id: "token-pack-20",
      sku: "BCS-TKN-20H",
      dept: "managed-it",
      billingType: "prepaid",
      route: "/pricing/dispatch-rates?m=pre",
      pdpTarget: "pdp-dispatch",
      pricingMode: "token_pack",
      packHours: 20,
      defaultQty: 1,
      visualType: "schematic-token",
      badge: { zh: "预付工时包 · 合约期不过期", "zh-tw": "預付工時包 · 合約期不過期", en: "Prepaid Pack · Never Expires in Term", ja: "前払パック・契約期間中失効なし" },
      title: { zh: "全球通用 IT 令牌工时包（20 / 30 / 50 小时）", "zh-tw": "全球通用 IT 令牌工時包（20 / 30 / 50 小時）", en: "Prepaid IT Token Pack (20 / 30 / 50 Hours)", ja: "プリペイドITトークンパック（20 / 30 / 50時間）" },
      subtitle: { zh: "一套工时同时覆盖远程支持与 100+ 国家现场工程师上门派遣；20/30/50 小时单价一致。", "zh-tw": "一套工時同時覆蓋遠程支援與 100+ 國家現場工程師上門派遣；20/30/50 小時單價一致。", en: "Prepaid hours usable for both remote tickets and on-site field dispatch across 100+ countries.", ja: "リモート支援と世界100カ国以上のオンサイト派遣に共通利用できる前払時間パック。" },
      specs: {
        zh: ["20h / 30h / 50h 统一时薪", "覆盖 100+ 国家现场派遣", "支持 L1–L3 四大专业域"],
        "zh-tw": ["20h / 30h / 50h 統一時薪", "覆蓋 100+ 國家現場派遣", "支援 L1–L3 四大專業域"],
        en: ["20 / 30 / 50 hr packs", "100+ countries covered", "EUC / Network / Server / Wi-Fi"],
        ja: ["20/30/50時間同一単価", "100カ国以上対応", "L1〜L3技術レベル選択可"]
      }
    },
    {
      id: "dispatch-postpaid",
      sku: "BCS-DSP-POST",
      dept: "managed-it",
      billingType: "onetime",
      route: "/pricing/dispatch-rates?m=post",
      pdpTarget: "pdp-dispatch",
      pricingMode: "postpaid_visit",
      visitHours: 2,
      defaultQty: 1,
      visualType: "schematic-dispatch",
      badge: { zh: "按月后付 · 现场最少 2 小时", "zh-tw": "按月後付 · 現場最少 2 小時", en: "Postpaid · 2-Hr On-Site Min", ja: "月次後払い・最低2時間〜" },
      title: { zh: "按需现场工程师派遣（后付结算 / 当日 6h 加急）", "zh-tw": "按需現場工程師派遣（後付結算 / 當日 6h 加急）", en: "On-Demand Field Engineer Dispatch (Postpaid)", ja: "オンデマンド現地エンジニア派遣（後払い）" },
      subtitle: { zh: "免预付审批开通，费率为同国预付价 × 1.05 按月结算；支持次工作日 NBD 或当日 6h 到场。", "zh-tw": "免預付審批開通，費率為同國預付價 × 1.05 按月結算；支援次工作日 NBD 或當日 6h 到場。", en: "No prepayment required (by account approval): prepaid rate + 5%, billed monthly, NBD or Same-Day 6h SLA.", ja: "前払い不要（承認制）：前払単価＋5%で月次精算。翌営業日または当日6時間駆けつけ。" },
      specs: {
        zh: ["预付时薪 +5% 透明计价", "次工作日 / 当日 6h 响应", "每次现场最低 2 小时"],
        "zh-tw": ["預付時薪 +5% 透明計價", "次工作日 / 當日 6h 響應", "每次現場最低 2 小時"],
        en: ["Prepaid rate + 5%", "NBD or Same-Day 6h", "2-hour minimum per visit"],
        ja: ["前払単価＋5%", "翌営業日／当日6h", "1訪問あたり最低2時間"]
      }
    },

    /* === DEPARTMENT 2: SECURITY & CIS AUDITS === */
    {
      id: "m365-cis-audit",
      sku: "BCS-SEC-M365",
      dept: "security",
      billingType: "onetime",
      route: "/pricing/microsoft-365-security-audit",
      pdpTarget: "pdp-audit",
      pricingMode: "usd_fixed",
      usd: 382.50,
      listUsd: 450,
      promoTag: "YE26-M365AUDIT (-15%)",
      unit: { zh: "一次性固定价 (1–10人档)", "zh-tw": "一次性固定價 (1–10人檔)", en: "one-time (1–10 users)", ja: "スポット定額 (1〜10名帯)" },
      defaultQty: 1,
      featured: true,
      visualType: "photo",
      photo: "./assets/images/pillar-compliance-desk.jpg",
      badge: { zh: "年终限时 85 折 · 固定总价", "zh-tw": "年終限時 85 折 · 固定總價", en: "15% Off Year-End · Fixed Fee", ja: "年末15%OFF・定額監査" },
      title: { zh: "Microsoft 365 CIS 安全基准全面审计", "zh-tw": "Microsoft 365 CIS 資訊保安基準全面審計", en: "Microsoft 365 CIS Benchmark Security Audit", ja: "Microsoft 365 CISベンチマーク監査" },
      subtitle: { zh: "覆盖 Entra ID 条件访问、Exchange 防钓鱼、隐藏转发规则与 DLP，5–7 个工作日交付整改路线图。", "zh-tw": "覆蓋 Entra ID 條件存取、Exchange 防釣魚、隱藏轉發規則與 DLP，5–7 個工作日交付修復路線圖。", en: "Full CIS M365 Benchmark tenant audit across Entra ID, Exchange, SharePoint & Teams in 5–7 business days.", ja: "Entra ID・Exchange・SharePoint・Teamsを網羅したCIS基準監査。5〜7営業日で是正計画納品。" },
      specs: {
        zh: ["5–7 个工作日交付报告", "按人数 4 档透明一口价", "促销码 YE26-M365AUDIT"],
        "zh-tw": ["5–7 個工作日交付報告", "按人數 4 檔透明一口價", "促銷碼 YE26-M365AUDIT"],
        en: ["5–7 business days", "4 headcount bands", "Code: YE26-M365AUDIT"],
        ja: ["5〜7営業日納品", "人数帯別4段階定額", "コード: YE26-M365AUDIT"]
      }
    },
    {
      id: "security-starter-bundle",
      sku: "BCS-SEC-STRT",
      dept: "security",
      billingType: "subscription",
      route: "/pricing/security-starter-bundle",
      pdpTarget: "pdp-audit",
      pricingMode: "usd_fixed",
      usd: 399,
      unit: { zh: "/ 月（企业组合包）", "zh-tw": "/ 月（企業組合包）", en: "/ month (bundle)", ja: "/ 月（スターターパック）" },
      defaultQty: 1,
      visualType: "schematic-shield",
      badge: { zh: "高性价比组合 · 一站式基线", "zh-tw": "高性價比組合 · 一站式基線", en: "Bundle · SME Baseline", ja: "推奨バンドル・中小企業標準" },
      title: { zh: "企业安全启动组合包 (Security Starter Bundle)", "zh-tw": "企業資訊保安啟動組合包 (Security Starter Bundle)", en: "Security Starter Bundle", ja: "セキュリティ・スターターバンドル" },
      subtitle: { zh: "整合持续漏洞扫描、自动化终端补丁治理、员工防钓鱼意识培训与月度安全态势复盘。", "zh-tw": "整合持續漏洞掃描、自動化終端修補治理、員工防釣魚意識培訓與月度保安態勢複盤。", en: "Combines recurring vulnerability scanning, automated patch governance, awareness training & monthly review.", ja: "脆弱性診断、パッチ自動適用、標的型メール訓練、月次セキュリティ報告をパッケージ化。" },
      specs: {
        zh: ["月度持续漏洞扫描", "OS + 第三方补丁托管", "安全意识与钓鱼演练"],
        "zh-tw": ["月度持續漏洞掃描", "OS + 第三方修補託管", "保安意識與釣魚演練"],
        en: ["Monthly vuln scanning", "OS & 3rd-party patching", "Phishing & training"],
        ja: ["月次脆弱性スキャン", "OS・アプリパッチ管理", "セキュリティ教育込み"]
      }
    },
    {
      id: "vuln-scanning",
      sku: "BCS-SEC-VULN",
      dept: "security",
      billingType: "subscription",
      route: "/pricing/vulnerability-scanning",
      pdpTarget: "pdp-audit",
      pricingMode: "usd_fixed",
      usd: 150,
      unit: { zh: "/ 月起", "zh-tw": "/ 月起", en: "/ month", ja: "/ 月〜" },
      defaultQty: 1,
      visualType: "schematic-radar",
      badge: { zh: "持续扫描 · CVE 风险分级", "zh-tw": "持續掃描 · CVE 風險分級", en: "Continuous CVE Triage", ja: "継続的CVEスキャン" },
      title: { zh: "托管式外部与内网漏洞扫描服务", "zh-tw": "託管式外部與內網漏洞掃描服務", en: "Managed Vulnerability Scanning", ja: "マネージド脆弱性スキャン" },
      subtitle: { zh: "针对公网暴露面与内网核心资产的定期 CVE 扫描、误报剔除与按严重度排序的修复工单。", "zh-tw": "針對公網暴露面與內網核心資產的定期 CVE 掃描、誤報剔除與按嚴重度排序的修復工單。", en: "Authenticated & external CVE scanning with false-positive triage and prioritized remediation tickets.", ja: "外部公開資産・社内端末の定期CVE診断、誤検知除外、優先度付き是正チケット発行。" },
      specs: {
        zh: ["CVSS / EPSS 优先级排序", "人工剔除误报", "月度合规审计留痕"],
        "zh-tw": ["CVSS / EPSS 優先級排序", "人工剔除誤報", "月度合規審計留痕"],
        en: ["CVSS/EPSS prioritized", "Analyst false-pos filter", "Audit-ready monthly PDF"],
        ja: ["CVSS優先度評価", "アナリスト精査済", "監査証跡レポート"]
      }
    },
    {
      id: "sec-awareness",
      sku: "BCS-SEC-AWR",
      dept: "security",
      billingType: "subscription",
      route: "/pricing/security-awareness-training",
      pdpTarget: "pdp-audit",
      pricingMode: "usd_fixed",
      usd: 2.50,
      unit: { zh: "/ 用户 / 月", "zh-tw": "/ 用戶 / 月", en: "/ user / month", ja: "/ ユーザー / 月" },
      defaultQty: 30,
      visualType: "schematic-mail",
      badge: { zh: "全员合规 · 多语种课程", "zh-tw": "全員合規 · 多語種課程", en: "Per-User · Multilingual", ja: "社員教育・多言語対応" },
      title: { zh: "员工信息安全意识培训与模拟钓鱼", "zh-tw": "員工資訊保安意識培訓與模擬釣魚", en: "Security Awareness Training & Phishing Sim", ja: "セキュリティ意識向上トレーニング" },
      subtitle: { zh: "中/英/繁/日多语言微课程与定期钓鱼邮件演练，自动追踪未达标员工补训进度。", "zh-tw": "中/英/繁/日多語言微課程與定期釣魚郵件演練，自動追蹤未達標員工補訓進度。", en: "EN/ZH/TC/JA micro-learning modules plus automated phishing campaigns and compliance completion tracking.", ja: "日・英・中対応の短時間学習と標的型メール訓練、受講率トラッキング。" },
      specs: {
        zh: ["中/英/繁/日四语题库", "自动钓鱼点击率追踪", "ISO 27001 / SOC2 证据"],
        "zh-tw": ["中/英/繁/日四語題庫", "自動釣魚點擊率追蹤", "ISO 27001 / SOC2 證據"],
        en: ["4-language modules", "Phish-prone KPI tracking", "ISO 27001 audit proof"],
        ja: ["4言語コンテンツ", "開封・クリック率計測", "ISO27001監査対応"]
      }
    },
    {
      id: "pen-testing",
      sku: "BCS-SEC-PENT",
      dept: "security",
      billingType: "onetime",
      route: "/pricing/red-team-engagement",
      pdpTarget: "pdp-audit",
      pricingMode: "usd_fixed",
      usd: 3200,
      unit: { zh: "/ 项目起（含复测）", "zh-tw": "/ 項目起（含複測）", en: "/ engagement (incl. retest)", ja: "/ 案件〜（再診断込）" },
      defaultQty: 1,
      visualType: "schematic-terminal",
      badge: { zh: "专项攻防 · 含免费复测", "zh-tw": "專項攻防 · 含免費複測", en: "CREST/OSCP · Retest Included", ja: "手動ペネトレーション・再診断付" },
      title: { zh: "渗透测试与红队演练 (Web / API / 内网)", "zh-tw": "滲透測試與紅隊演練 (Web / API / 內網)", en: "Penetration Testing & Red Team Engagement", ja: "ペネトレーションテスト・レッドチーム演習" },
      subtitle: { zh: "资深安全顾问手工渗透验证业务逻辑与权限绕过漏洞，交付高管摘要、PoC 证据与复测验证书。", "zh-tw": "資深保安顧問手工滲透驗證業務邏輯與權限繞過漏洞，交付高管摘要、PoC 證據與複測驗證書。", en: "Manual exploitation testing across web apps, APIs and AD estates with executive readout and free retest.", ja: "Web・API・社内ADに対する手動侵入テスト。経営層向け報告と修正後の再診断を含む。" },
      specs: {
        zh: ["OWASP / PTES 标准方法", "含 PoC 复现与修复建议", "整改后 30 天内免费复测"],
        "zh-tw": ["OWASP / PTES 標準方法", "含 PoC 復現與修復建議", "整改後 30 天內免費複測"],
        en: ["OWASP & PTES aligned", "Step-by-step PoC proof", "1× complimentary retest"],
        ja: ["OWASP/PTES準拠", "再現PoC・是正手順付", "30日以内の再診断無料"]
      }
    },

    /* === DEPARTMENT 3: NETWORK, SERVER & BACKUP OPS === */
    {
      id: "net-server-ops",
      sku: "BCS-OPS-INFRA",
      dept: "infra-cloud",
      billingType: "subscription",
      route: "/pricing/network-server-maintenance",
      pdpTarget: "pdp-infra",
      pricingMode: "usd_fixed",
      usd: 99,
      unit: { zh: "/ 月最低起（按设备阶梯）", "zh-tw": "/ 月最低起（按設備階梯）", en: "/ mo min (graduated per device)", ja: "/ 月最低〜（台数段階制）" },
      defaultQty: 1,
      featured: true,
      visualType: "photo",
      photo: "./assets/turnkey-build/real-cisco-aruba-rack.webp",
      badge: { zh: "按台阶梯计价 · 在线算价器", "zh-tw": "按台階梯計價 · 線上算價器", en: "Graduated Per-Device · Calculator", ja: "機器台数段階制・即時試算" },
      title: { zh: "网络与服务器托管运维 (防火墙 / 交换机 / AP / VM)", "zh-tw": "網絡與伺服器託管運維 (防火牆 / 交換機 / AP / VM)", en: "Network & Server Maintenance Operations", ja: "ネットワーク・サーバー運用保守" },
      subtitle: { zh: "全球统一美元阶梯目录价：防火墙 $47.47、交换机 $23.20、AP $4.50、虚机 $150.04、物理机 $270.08/月起。", "zh-tw": "全球統一美元階梯目錄價：防火牆 $47.47、交換機 $23.20、AP $4.50、虛機 $150.04、實體機 $270.08/月起。", en: "Graduated per-device monitoring, config backup & patching: FW $47.47, Switch $23.20, AP $4.50, VM $150.04.", ja: "FW $47.47、SW $23.20、AP $4.50、仮想鯖 $150.04〜の明確な台数段階制モニタリング＆保守。" },
      specs: {
        zh: ["月最低门槛仅 US$99", "季度结算 · ±5% 弹性免调价", "7×24 监控 + 配置自动备份"],
        "zh-tw": ["月最低門檻僅 US$99", "季度結算 · ±5% 彈性免調價", "7×24 監控 + 配置自動備份"],
        en: ["US$99/mo combined min", "Quarterly billing (±5% band)", "24/7 NOC & config backup"],
        ja: ["月額最低 US$99", "四半期請求（±5%許容）", "24/7監視・構成保存"]
      }
    },
    {
      id: "cloud-managed-backup",
      sku: "BCS-OPS-BKUP",
      dept: "infra-cloud",
      billingType: "subscription",
      route: "/pricing/backup-recovery",
      pdpTarget: "pdp-vendor-backup",
      pricingMode: "market_custom",
      marketPrices: { HK: 133.29, SG: 18.70, CN: 62.95, defaultUsd: 16.99 },
      unit: { zh: "/ 设备 / 月", "zh-tw": "/ 設備 / 月", en: "/ device / month", ja: "/ デバイス / 月" },
      defaultQty: 10,
      visualType: "schematic-backup",
      badge: { zh: "防勒索不可变备份 · 3 大厂商", "zh-tw": "防勒索不可變備份 · 3 大廠商", en: "Immutable Backup · 3 Vendors", ja: "ランサム対策バックアップ" },
      title: { zh: "云端托管备份与灾难恢复 (Veeam / Acronis / MSP360)", "zh-tw": "雲端託管備份與災難恢復 (Veeam / Acronis / MSP360)", en: "Cloud Managed Backup & Recovery", ja: "クラウドマネージドバックアップ＆復旧" },
      subtitle: { zh: "覆盖整机镜像、VMware/Hyper-V 虚拟机及 M365 云对云备份，博迅代管每日备份校验与恢复演练。", "zh-tw": "覆蓋整機鏡像、VMware/Hyper-V 虛擬機及 M365 雲對雲備份，博迅代管每日備份校驗與恢復演練。", en: "Managed image, VM and M365 cloud-to-cloud backup across Veeam, Acronis & MSP360 with daily job verification.", ja: "Veeam・Acronis・MSP360によるVM・端末・M365バックアップと日次ジョブ監視。" },
      specs: {
        zh: ["HK$133.29 / S$18.70 / ¥62.95", "Veeam · Acronis · MSP360", "含失败工单重跑与月报"],
        "zh-tw": ["HK$133.29 / S$18.70 / ¥62.95", "Veeam · Acronis · MSP360", "含失敗工單重跑與月報"],
        en: ["HK$133.29 / S$18.70 / ¥62.95", "Veeam · Acronis · MSP360", "Daily job triage & report"],
        ja: ["HK$133.29 / S$18.70", "Veeam・Acronis対応", "日次失敗ジョブ対処込"]
      }
    },
    {
      id: "cloud-hosting-managed",
      sku: "BCS-CLD-HOST",
      dept: "infra-cloud",
      billingType: "subscription",
      route: "/pricing/cloud-hosting-application-services",
      pdpTarget: "pdp-aisles",
      pricingMode: "usd_fixed",
      usd: 11,
      unit: { zh: "/ 实例 / 月起", "zh-tw": "/ 實例 / 月起", en: "/ instance / month", ja: "/ インスタンス / 月〜" },
      defaultQty: 2,
      visualType: "schematic-cloud",
      badge: { zh: "托管云主机 · 多云统一账单", "zh-tw": "託管雲主機 · 多雲統一賬單", en: "Managed Cloud · 6 Providers", ja: "マネージドクラウド基盤" },
      title: { zh: "云主机托管与应用运维 (Cloudways / DO / AWS / GCP)", "zh-tw": "雲主機託管與應用運維 (Cloudways / DO / AWS / GCP)", en: "Cloud Hosting & Application Services", ja: "クラウドホスティング＆アプリ運用" },
      subtitle: { zh: "支持 DigitalOcean、Cloudways、Vultr、Linode、AWS 与 GCP 实例开通、SSL 续期、备份与本地币统一结算。", "zh-tw": "支援 DigitalOcean、Cloudways、Vultr、Linode、AWS 與 GCP 實例開通、SSL 續期、備份與本地幣統一結算。", en: "Provisioned & managed instances across Cloudways, DigitalOcean, AWS & GCP on one local-currency invoice.", ja: "Cloudways・DigitalOcean・AWS・GCP環境の構築、SSL更新、現地通貨一括請求。" },
      specs: {
        zh: ["标准云实例 US$11/月起", "含快照备份与防火墙加固", "免海外信用卡统一开票"],
        "zh-tw": ["標準雲實例 US$11/月起", "含快照備份與防火牆加固", "免海外信用卡統一開票"],
        en: ["Standard droplets from US$11", "Snapshots & firewall hardening", "Local corporate invoicing"],
        ja: ["月額 US$11〜", "スナップショット・FW設定", "法人現地通貨請求対応"]
      }
    },
    {
      id: "unifi-cloud-controller",
      sku: "BCS-OPS-UNIFI",
      dept: "infra-cloud",
      billingType: "subscription",
      route: "/pricing/network-server-maintenance#controller",
      pdpTarget: "pdp-infra",
      pricingMode: "usd_fixed",
      usd: 1.50,
      unit: { zh: "/ AP / 月", "zh-tw": "/ AP / 月", en: "/ AP / month", ja: "/ AP / 月" },
      defaultQty: 20,
      visualType: "schematic-wifi",
      badge: { zh: "免硬件云控 · 多分支漫游", "zh-tw": "免硬件雲控 · 多分支漫遊", en: "Cloud Hosted · Multi-Site", ja: "クラウド管理・多拠点対応" },
      title: { zh: "博迅托管 UniFi 云端 AP 控制器", "zh-tw": "博迅託管 UniFi 雲端 AP 控制器", en: "Managed Cloud UniFi AP Controller", ja: "マネージド UniFi クラウドコントローラー" },
      subtitle: { zh: "无需在每个分支办公室部署本地 Cloud Key，由博迅云端统一纳管多国门店与办公室 UniFi AP。", "zh-tw": "無需在每個分支辦公室部署本地 Cloud Key，由博迅雲端統一納管多國門店與辦公室 UniFi AP。", en: "Eliminate local Cloud Keys — centralize multi-office UniFi AP firmware, SSIDs & guest portals in Brocent Cloud.", ja: "拠点ごとのCloud Key不要。複数拠点のUniFi APをクラウドで一元管理・死活監視。" },
      specs: {
        zh: ["多站点统一拓扑管理", "控制器固件与证书全托管", "含每月无线可用性报告"],
        "zh-tw": ["多站點統一拓撲管理", "控制器韌體與證書全託管", "含每月無線可用性報告"],
        en: ["Multi-site central console", "Managed TLS & controller OS", "Monthly Wi-Fi availability PDF"],
        ja: ["多拠点一元管理", "証明書・OS保守込み", "月次稼働レポート付"]
      }
    },

    /* === DEPARTMENT 4: TURNKEY PROJECTS & ADVISORY === */
    {
      id: "office-it-setup",
      sku: "BCS-PRJ-OFFC",
      dept: "projects",
      billingType: "onetime",
      route: "/pricing/professional-services",
      pdpTarget: "pdp-aisles",
      pricingMode: "usd_fixed",
      usd: 2500,
      unit: { zh: "/ 项目起", "zh-tw": "/ 項目起", en: "/ project (from)", ja: "/ プロジェクト〜" },
      defaultQty: 1,
      visualType: "photo",
      photo: "./assets/turnkey-build/brocent-office-day1-dual-monitors.webp",
      badge: { zh: "EPC 交钥匙 · Day-1 即插即用", "zh-tw": "EPC 交鑰匙 · Day-1 即插即用", en: "Turnkey EPC · Day-1 Ready", ja: "新設オフィスIT一括構築" },
      title: { zh: "新办公室 / 厂房 IT 架构与交钥匙建设", "zh-tw": "新辦公室 / 廠房 IT 架構與交鑰匙建設", en: "New Office & Facility Turnkey IT Setup", ja: "新オフィス・拠点ITインフラ構築" },
      subtitle: { zh: "从弱电审图、综合布线、机柜上架、企业 Wi-Fi、门禁会议室到工位上线验收的一站式交付。", "zh-tw": "從弱電審圖、綜合佈線、機櫃上架、企業 Wi-Fi、門禁會議室到工位上線驗收的一站式交付。", en: "End-to-end MEP review, structured cabling, rack build, Wi-Fi, AV meeting rooms & Day-1 desk commissioning.", ja: "配線設計、ラック構築、Wi-Fi、会議室AV、開所初日の端末稼働確認まで一括提供。" },
      specs: {
        zh: ["7 步标准化工程监理", "含《到货与上线验收报告》", "支持亚太跨国同步开荒"],
        "zh-tw": ["7 步標準化工程監理", "含《到貨與上線驗收報告》", "支援亞太跨國同步開荒"],
        en: ["7-stage EPC governance", "Signed acceptance dossier", "APAC multi-city rollout"],
        ja: ["7段階標準工程管理", "検収レポート納品", "アジア複数都市同時対応"]
      }
    },
    {
      id: "it-relocation",
      sku: "BCS-PRJ-RELO",
      dept: "projects",
      billingType: "onetime",
      route: "/pricing/professional-services",
      pdpTarget: "pdp-aisles",
      pricingMode: "usd_fixed",
      usd: 1800,
      unit: { zh: "/ 项目起", "zh-tw": "/ 項目起", en: "/ project (from)", ja: "/ プロジェクト〜" },
      defaultQty: 1,
      visualType: "photo",
      photo: "./assets/turnkey-build/real-structured-cabling-rack.webp",
      badge: { zh: "周末零停机窗口 · 含保险预案", "zh-tw": "週末零停機窗口 · 含保險預案", en: "Zero-Downtime Weekend Cutover", ja: "週末無停止カットオーバー" },
      title: { zh: "企业办公室与机房 IT 搬迁服务", "zh-tw": "企業辦公室與機房 IT 搬遷服務", en: "Office & Server Room IT Relocation", ja: "オフィス・サーバールームIT移設" },
      subtitle: { zh: "搬前端口映射盘点、防静电专业打包押运、新址重新上架理线与周一早高峰驻场护航。", "zh-tw": "搬前埠映射盤點、防靜電專業打包押運、新址重新上架理線與週一早高峰駐場護航。", en: "Port-mapped teardown, anti-static packing, re-racking, cable dressing and Monday morning floorwalker support.", ja: "ポート台帳作成、帯電防止梱包、再ラッキング、月曜朝の現地立ち会い支援。" },
      specs: {
        zh: ["100% 线缆端口映射表", "核心服务器防震押运", "Day-1 驻场工程师保障"],
        "zh-tw": ["100% 線纜埠映射表", "核心伺服器防震押運", "Day-1 駐場工程師保障"],
        en: ["100% port-map audit", "Shock-protected transit", "Day-1 onsite floorwalker"],
        ja: ["全ポートマッピング", "精密機器専用輸送", "稼働初日オンサイト待機"]
      }
    },
    {
      id: "ekahau-survey",
      sku: "BCS-PRJ-WIFI",
      dept: "projects",
      billingType: "onetime",
      route: "/pricing/professional-services",
      pdpTarget: "pdp-aisles",
      pricingMode: "usd_fixed",
      usd: 650,
      unit: { zh: "/ 工程师人天起", "zh-tw": "/ 工程師人天起", en: "/ engineer-day (from)", ja: "/ 人日〜" },
      defaultQty: 1,
      visualType: "photo",
      photo: "./assets/turnkey-build/case-office-ap-plan.webp",
      badge: { zh: "Ekahau Sidekick 实测热力图", "zh-tw": "Ekahau Sidekick 實測熱力圖", en: "Ekahau Sidekick · 11 Markets", ja: "Ekahau実測ヒートマップ" },
      title: { zh: "Ekahau 无线网络勘测与热力图设计", "zh-tw": "Ekahau 無線網絡勘測與熱力圖設計", en: "Ekahau Wireless Site Survey & Heatmap", ja: "Ekahau 無線LANサイトサーベイ" },
      subtitle: { zh: "针对高密度办公区与立体仓库的预测建模、AP-on-a-Stick 实测及 5/6GHz 同频干扰整改报告。", "zh-tw": "針對高密度辦公區與立體倉庫的預測建模、AP-on-a-Stick 實測及 5/6GHz 同頻干擾整改報告。", en: "Predictive, passive & AP-on-a-stick RF surveys with spectrum analysis and exact AP placement blueprints.", ja: "オフィス・倉庫向け電波測定、干渉解析、最適AP配置図およびチャネル設計書納品。" },
      specs: {
        zh: ["Ekahau Pro + Sidekick 硬件", "覆盖办公楼与高架立体仓", "交付 AP 点位施工蓝图"],
        "zh-tw": ["Ekahau Pro + Sidekick 硬件", "覆蓋辦公樓與高架立體倉", "交付 AP 點位施工藍圖"],
        en: ["Ekahau Sidekick spectrum", "Offices & high-bay warehouses", "Exact AP mount blueprint"],
        ja: ["Ekahau Sidekick使用", "オフィス・物流倉庫対応", "AP設置施工図レポート"]
      }
    },
    {
      id: "m365-migration",
      sku: "BCS-PRJ-MIGR",
      dept: "projects",
      billingType: "onetime",
      route: "/pricing/migration",
      pdpTarget: "pdp-vendor-m365",
      pricingMode: "usd_fixed",
      usd: 800,
      unit: { zh: "/ 项目起", "zh-tw": "/ 項目起", en: "/ project (from)", ja: "/ プロジェクト〜" },
      defaultQty: 1,
      visualType: "schematic-migration",
      badge: { zh: "零丢信切换 · 跨租户/腾讯企业邮", "zh-tw": "零丟信切換 · 跨租戶/Google", en: "Zero-Mail-Loss · Tenant-to-Tenant", ja: "メール無停止移行・テナント統合" },
      title: { zh: "Microsoft 365 邮箱与云盘平滑迁移 / Teams 部署", "zh-tw": "Microsoft 365 郵箱與雲盤平滑遷移 / Teams 部署", en: "Microsoft 365 Tenant Migration & Teams Rollout", ja: "Microsoft 365 移行＆Teams展開" },
      subtitle: { zh: "从自建 Exchange、Google Workspace、腾讯/阿里企业邮或并购跨租户无感迁移至 M365（国际版/世纪互联）。", "zh-tw": "從自建 Exchange、Google Workspace 或併購跨租戶無感遷移至 M365，含 DNS/SPF/DKIM/DMARC 加固。", en: "Seamless mail, SharePoint, OneDrive & Teams migration from Google Workspace, Exchange or M&A tenants.", ja: "Google Workspace・オンプレExchange・M&Aテナントからの無停止M365移行とDKIM設定。" },
      specs: {
        zh: ["国际版 Global & 世纪互联 21V", "SPF / DKIM / DMARC 全加固", "含终端 Outlook 切换护航"],
        "zh-tw": ["Global & 跨境雙租戶架構", "SPF / DKIM / DMARC 全加固", "含終端 Outlook 切換護航"],
        en: ["Global & China 21Vianet", "SPF/DKIM/DMARC hardening", "End-user cutover desk"],
        ja: ["Global・中国21V対応", "SPF/DKIM/DMARC設定", "切替当日のユーザー支援"]
      }
    },

    /* === DEPARTMENT 5: CLOUD SAAS & SECURITY LICENSES (38+ VENDORS) === */
    {
      id: "lic-m365-biz-standard",
      sku: "LIC-MS-BSTD",
      dept: "saas",
      billingType: "license",
      route: "/pricing/microsoft-365",
      pdpTarget: "pdp-vendor-m365",
      pricingMode: "m365_region",
      m365Id: "biz-standard",
      regionPrices: { HK: { sym: "HK$", val: 115.48 }, SG: { sym: "S$", val: 14.17 }, CN: { sym: "CN¥", val: 82.57 }, defaultUsd: 14.73 },
      unit: { zh: "/ 用户 / 月（年付月结）", "zh-tw": "/ 用戶 / 月（年付月結）", en: "/ user / mo (annual)", ja: "/ ユーザー / 月（年契約）" },
      defaultQty: 20,
      featured: true,
      visualType: "brand",
      brandMark: "M365",
      brandColor: "#0078D4",
      badge: { zh: "微软官方渠道价 · 港/新/中本地开票", "zh-tw": "微軟官方渠道價 · 港/新/中本地開票", en: "Microsoft CSP · Local HK/SG/CN Invoice", ja: "Microsoft CSP・現地通貨請求" },
      title: { zh: "Microsoft 365 商业版 / 企业版全系授权 (含 Copilot)", "zh-tw": "Microsoft 365 商業版 / 企業版全系授權 (含 Copilot)", en: "Microsoft 365 Business, Enterprise & Copilot", ja: "Microsoft 365 Business / Enterprise / Copilot" },
      subtitle: { zh: "涵盖 Business Basic/Standard/Premium、E3/E5、Intune 及 Copilot；支持香港、新加坡及中国大陆合规开票。", "zh-tw": "涵蓋 Business Basic/Standard/Premium、E3/E5、Intune 及 Copilot；支援香港、新加坡及中國內地合規開票。", en: "Business Basic, Standard, Premium, E3/E5, Intune & Copilot sourced and managed on local HK/SG/CN invoices.", ja: "Business Basic/Standard/Premium、E3/E5、Intune、Copilotを現地法人請求で調達・管理。" },
      specs: {
        zh: ["HK$115.48 / S$14.17 / ¥82.57", "免海外卡 · 本地专票/账单", "托管客户享免费增减席位"],
        "zh-tw": ["HK$115.48 / S$14.17 / ¥82.57", "免海外卡 · 本地企業賬單", "託管客戶享免費增減席位"],
        en: ["HK$115.48 / S$14.17 / ¥82.57", "Consolidated local invoice", "Free seat admin with MSP"],
        ja: ["HK$115.48 / S$14.17", "現地法人請求書払い", "MSP契約者は席管理無料"]
      }
    },
    {
      id: "lic-crowdstrike",
      sku: "LIC-CS-FLCN",
      dept: "saas",
      billingType: "license",
      route: "/pricing/crowdstrike",
      pdpTarget: "pdp-vendor-sec",
      pricingMode: "usd_fixed",
      usd: 59.99,
      unit: { zh: "/ 终端 / 年起", "zh-tw": "/ 終端 / 年起", en: "/ endpoint / year (from)", ja: "/ 端末 / 年〜" },
      defaultQty: 25,
      visualType: "brand",
      brandMark: "CS",
      brandColor: "#E01F3D",
      badge: { zh: "下一代 EDR/MDR · 终端防勒索", "zh-tw": "下一代 EDR/MDR · 終端防勒索", en: "Next-Gen EDR/MDR · Endpoint", ja: "次世代EDR/MDR・端末保護" },
      title: { zh: "终端安全与 EDR 授权 (CrowdStrike / Bitdefender / ESET)", "zh-tw": "終端安全與 EDR 授權 (CrowdStrike / Bitdefender / ESET)", en: "Endpoint EDR & Antivirus (CrowdStrike / Bitdefender)", ja: "エンドポイントEDR (CrowdStrike / Bitdefender)" },
      subtitle: { zh: "Falcon Go/Pro/Enterprise 与 Bitdefender GravityZone 官方授权，可选配博迅策略调优与隔离处置托管。", "zh-tw": "Falcon Go/Pro/Enterprise 與 Bitdefender GravityZone 官方授權，可選配博迅策略調優與隔離處置託管。", en: "CrowdStrike Falcon & Bitdefender GravityZone licensing with optional Brocent agent rollout and alert response.", ja: "CrowdStrike Falcon・Bitdefender GravityZoneライセンス調達＋エージェント展開支援。" },
      specs: {
        zh: ["Falcon Go / Pro / Enterprise", "支持 Win / macOS / Linux", "可选博迅托管部署与响应"],
        "zh-tw": ["Falcon Go / Pro / Enterprise", "支援 Win / macOS / Linux", "可選博迅託管部署與響應"],
        en: ["Falcon Go / Pro / Enterprise", "Windows · macOS · Linux", "Optional managed rollout"],
        ja: ["Falcon Go / Pro / Ent", "Win / Mac / Linux対応", "導入・運用代行選択可"]
      }
    },
    {
      id: "lic-okta-1password",
      sku: "LIC-IAM-SSO",
      dept: "saas",
      billingType: "license",
      route: "/pricing/identity-access",
      pdpTarget: "pdp-aisles",
      pricingMode: "usd_fixed",
      usd: 6.00,
      unit: { zh: "/ 用户 / 月起", "zh-tw": "/ 用戶 / 月起", en: "/ user / month (from)", ja: "/ ユーザー / 月〜" },
      defaultQty: 25,
      visualType: "brand",
      brandMark: "IAM",
      brandColor: "#1E3A8A",
      badge: { zh: "零信任身份 · SSO / 密码库 / MDM", "zh-tw": "零信任身份 · SSO / 密碼庫 / MDM", en: "Zero-Trust IAM · SSO & MDM", ja: "ゼロトラスト認証・SSO・MDM" },
      title: { zh: "身份访问与设备管理 (Okta / 1Password / Jamf / Intune)", "zh-tw": "身份存取與設備管理 (Okta / 1Password / Jamf / Intune)", en: "Identity, Password & MDM (Okta / 1Password / Jamf)", ja: "ID管理・パスワード・MDM (Okta / Jamf / Intune)" },
      subtitle: { zh: "企业单点登录 SSO、特权密码金库与 Apple Jamf / 跨平台 Intune 终端合规纳管，按官方目录价直供。", "zh-tw": "企業單點登入 SSO、特權密碼金庫與 Apple Jamf / 跨平台 Intune 終端合規納管，按官方目錄價直供。", en: "Okta Workforce Identity, 1Password Business, Jamf Pro & Microsoft Intune licensing at transparent list rates.", ja: "Okta SSO、1Password Business、Jamf Pro、Microsoft Intuneを公式定価基準で提供。" },
      specs: {
        zh: ["Okta $6 · Jamf $4 · Intune $8.46", "SAML / SCIM 自动化入离职", "支持老租户转入统一续费"],
        "zh-tw": ["Okta $6 · Jamf $4 · Intune $8.46", "SAML / SCIM 自動化入離職", "支援舊租戶轉入統一續費"],
        en: ["Okta $6 · Jamf $4 · Intune $8.46", "SAML/SCIM lifecycle sync", "Consolidate renewals"],
        ja: ["Okta $6・Jamf $4〜", "SAML/SCIM自動連携", "既存契約の請求一本化可"]
      }
    },
    {
      id: "lic-digicert-tools",
      sku: "LIC-TLS-CERT",
      dept: "saas",
      billingType: "license",
      route: "/pricing/third-party-tools",
      pdpTarget: "pdp-aisles",
      pricingMode: "usd_fixed",
      usd: 312,
      unit: { zh: "/ 年起 (OV/EV SSL)", "zh-tw": "/ 年起 (OV/EV SSL)", en: "/ year (from · OV/EV TLS)", ja: "/ 年〜 (OV/EV証明書)" },
      defaultQty: 1,
      visualType: "brand",
      brandMark: "TLS",
      brandColor: "#0F766E",
      badge: { zh: "应对 CA/B 47 天新规 · 38+ 厂商总目录", "zh-tw": "應對 CA/B 47 天新規 · 38+ 廠商總目錄", en: "CA/B 47-Day Ready · 38+ Vendors", ja: "CA/B 47日規制対応・38社以上" },
      title: { zh: "数字证书、远程控制与 PDF 生产力 (DigiCert / Splashtop / Adobe)", "zh-tw": "數碼證書、遠程控制與 PDF 生產力 (DigiCert / Splashtop / Adobe)", en: "TLS Certificates, Remote Access & PDF (DigiCert / Adobe)", ja: "電子証明書・リモート・PDF (DigiCert / Adobe)" },
      subtitle: { zh: "DigiCert/Sectigo 企业证书（支持自动化续期）、Splashtop/TeamViewer 远控及 Adobe Acrobat / Foxit 授权。", "zh-tw": "DigiCert/Sectigo 企業證書（支援自動化續期）、Splashtop/TeamViewer 遠控及 Adobe Acrobat / Foxit 授權。", en: "DigiCert/Sectigo OV/EV certificates, Splashtop/TeamViewer remote access & Adobe Acrobat/Foxit enterprise seats.", ja: "DigiCert/Sectigo証明書、Splashtop/TeamViewer、Adobe Acrobat/Foxit法人ライセンス。" },
      specs: {
        zh: ["DigiCert / Sectigo 企业验证", "Adobe Acrobat / Foxit PDF", "Action1 / KnowBe4 / Zoom"],
        "zh-tw": ["DigiCert / Sectigo 企業驗證", "Adobe Acrobat / Foxit PDF", "Action1 / KnowBe4 / Zoom"],
        en: ["DigiCert & Sectigo OV/EV", "Adobe Acrobat & Foxit", "Zoom · KnowBe4 · Action1"],
        ja: ["DigiCert / Sectigo対応", "Adobe Acrobat / Foxit", "Zoom・KnowBe4・Action1"]
      }
    },

    /* === DEPARTMENT 6: ENTERPRISE NETWORK & STORAGE HARDWARE === */
    {
      id: "hw-fortinet-unifi",
      sku: "HW-NET-FWAP",
      dept: "hardware",
      billingType: "hardware",
      route: "/pricing/hardware-storage",
      pdpTarget: "pdp-vendor-hw",
      pricingMode: "usd_fixed",
      usd: 511,
      unit: { zh: "/ 台起 (FortiGate / UniFi)", "zh-tw": "/ 台起 (FortiGate / UniFi)", en: "/ unit (from · FortiGate / UniFi)", ja: "/ 台〜 (FortiGate / UniFi)" },
      defaultQty: 1,
      featured: true,
      visualType: "photo",
      photo: "./assets/turnkey-build/drive-apc-ups-runtime.webp",
      badge: { zh: "原厂渠道直采 · 可选上门上架+运维", "zh-tw": "原廠渠道直採 · 可選上門上架+運維", en: "Authorized Hardware · + Rack & Ops", ja: "正規ハード調達＋現地設置可" },
      title: { zh: "Fortinet 防火墙与 Ubiquiti UniFi 企业网络硬件", "zh-tw": "Fortinet 防火牆與 Ubiquiti UniFi 企業網絡硬件", en: "Fortinet FortiGate & Ubiquiti UniFi Network Hardware", ja: "Fortinet FortiGate & Ubiquiti UniFi ネットワーク機器" },
      subtitle: { zh: "FortiGate NGFW（含 UTP 安全订阅）及 UniFi 网关/PoE 交换机/Wi-Fi 7 AP 渠道直供，支持预配置寄送与现场安装。", "zh-tw": "FortiGate NGFW（含 UTP 保安訂閱）及 UniFi 閘道/PoE 交換機/Wi-Fi 7 AP 渠道直供，支援預配置寄送與現場安裝。", en: "FortiGate NGFW bundles and Ubiquiti UniFi gateways, PoE switches & Wi-Fi 7 APs — staged, shipped & installed.", ja: "FortiGate NGFWおよびUniFiゲートウェイ・PoEスイッチ・Wi-Fi 7 APの調達・初期設定・現地設置。" },
      specs: {
        zh: ["UniFi AP $99 起 · FortiGate $511 起", "支持零接触预配置发货", "一键连带选购 $47.47/月代维"],
        "zh-tw": ["UniFi AP $99 起 · FortiGate $511 起", "支援零接觸預配置發貨", "一鍵連帶選購 $47.47/月代維"],
        en: ["UniFi from $99 · FortiGate $511", "Pre-staged zero-touch ship", "Pair with $47.47/mo NOC ops"],
        ja: ["UniFi $99〜・FortiGate $511〜", "キッティング済出荷対応", "月額保守セット購入可"]
      }
    },
    {
      id: "hw-synology-nas",
      sku: "HW-STR-SYNO",
      dept: "hardware",
      billingType: "hardware",
      route: "/pricing/synology",
      pdpTarget: "pdp-vendor-hw",
      pricingMode: "usd_fixed",
      usd: 599.99,
      unit: { zh: "/ 台起 (DiskStation / RackStation)", "zh-tw": "/ 台起 (DiskStation / RackStation)", en: "/ unit (from · Synology NAS)", ja: "/ 台〜 (Synology NAS)" },
      defaultQty: 1,
      visualType: "brand",
      brandMark: "NAS",
      brandColor: "#0F172A",
      badge: { zh: "企业本地存储 · 含 M365 免费套件备份", "zh-tw": "企業本地儲存 · 含 M365 免費套件備份", en: "On-Prem Storage · Active Backup", ja: "法人NAS・Active Backup対応" },
      title: { zh: "Synology 群晖企业级桌面与机架式 NAS 存储", "zh-tw": "Synology 群暉企業級桌面與機架式 NAS 儲存", en: "Synology DiskStation & RackStation Enterprise NAS", ja: "Synology DiskStation / RackStation 法人向けNAS" },
      subtitle: { zh: "4 盘位至 12+ 盘位机架式存储整机（可配企业级硬盘组装 RAID）、异地快照复制与 Active Backup for M365 部署。", "zh-tw": "4 盤位至 12+ 盤位機架式儲存整機（可配企業級硬碟組裝 RAID）、異地快照複製與 Active Backup for M365 部署。", en: "Desktop & RackStation NAS units pre-built with enterprise drives, RAID burn-in & Active Backup for M365.", ja: "デスクトップ・ラック型NAS本体＋法人HDD RAID構築＋Active Backup for M365設定。" },
      specs: {
        zh: ["DS923+ $599.99 · RS1221+ 机架款", "含企业盘 RAID 烤机测试", "内置免授权费 M365 整租户备份"],
        "zh-tw": ["DS923+ $599.99 · RS1221+ 機架款", "含企業碟 RAID 烤機測試", "內置免授權費 M365 整租戶備份"],
        en: ["DS923+ $599.99 · RackStation", "Enterprise HDD RAID burn-in", "License-free M365 Active Backup"],
        ja: ["DS923+ $599.99〜・ラック型", "企業向けHDD RAID構築可", "M365無償バックアップ連携"]
      }
    }
  ],

  /* === VENDOR & HARDWARE SUBPAGE CATALOGS (FOR SUBPAGE TEMPLATE 3 & 4) === */
  vendorCatalogs: {
    m365: {
      brand: "Microsoft 365",
      route: "/pricing/microsoft-365",
      updated: "2026-12-07",
      tagline: {
        zh: "香港分销建议未税价 · 新加坡未税价 · 中国大陆含 6% 增值税专票渠道价",
        "zh-tw": "香港分銷建議未稅價 · 新加坡未稅價 · 中國內地含 6% 增值稅渠道價",
        en: "HK distributor excl. tax · SG excl. tax · Mainland China incl. 6% VAT invoice",
        ja: "香港（税別）・シンガポール（税別）・中国本土（6%増値税発票込）公式チャネル価格"
      },
      skus: [
        {
          id: "m365-basic", code: "MS-BIZ-BASIC", family: "business",
          name: { zh: "Microsoft 365 商业基础版 (Business Basic)", "zh-tw": "Microsoft 365 商業基礎版 (Business Basic)", en: "Microsoft 365 Business Basic", ja: "Microsoft 365 Business Basic" },
          desc: { zh: "Web 与移动版 Office、Teams 会议、50GB Exchange 企业邮箱、1 TB OneDrive 云盘。", "zh-tw": "Web 與行動版 Office、Teams 會議、50GB Exchange 企業郵箱、1 TB OneDrive 雲盤。", en: "Web & mobile Office apps, Teams, 50GB Exchange email, 1 TB OneDrive storage.", ja: "Web・モバイル版Office、Teams、50GB Exchangeメール、1TB OneDrive。" },
          prices: { HK: { sym: "HK$", val: 57.74, usd: 7.36 }, SG: { sym: "S$", val: 7.42, usd: 5.80 }, CN: { sym: "CN¥", val: 39.63, usd: 5.94 } },
          features: ["Exchange 50GB", "1TB OneDrive", "Teams", "Web/Mobile Office"]
        },
        {
          id: "m365-standard", code: "MS-BIZ-STD", family: "business", popular: true,
          name: { zh: "Microsoft 365 商业标准版 (Business Standard)", "zh-tw": "Microsoft 365 商業標準版 (Business Standard)", en: "Microsoft 365 Business Standard", ja: "Microsoft 365 Business Standard" },
          desc: { zh: "包含基础版全部云服务 + 5 台设备安装的桌面版 Word / Excel / PowerPoint / Outlook。", "zh-tw": "包含基礎版全部雲服務 + 5 台設備安裝的桌面版 Word / Excel / PowerPoint / Outlook。", en: "Everything in Basic + full desktop Office apps across 5 devices, Webinars & Loop.", ja: "Basicの全機能＋PC/Mac 5台までのデスクトップ版Officeアプリ。" },
          prices: { HK: { sym: "HK$", val: 115.48, usd: 14.73 }, SG: { sym: "S$", val: 14.17, usd: 11.07 }, CN: { sym: "CN¥", val: 82.57, usd: 12.38 } },
          features: ["Desktop Office Apps", "Exchange 50GB", "1TB OneDrive", "Teams + Webinars"]
        },
        {
          id: "m365-premium", code: "MS-BIZ-PRM", family: "business",
          name: { zh: "Microsoft 365 商业高级版 (Business Premium)", "zh-tw": "Microsoft 365 商業進階版 (Business Premium)", en: "Microsoft 365 Business Premium", ja: "Microsoft 365 Business Premium" },
          desc: { zh: "商业标准版 + Intune 跨平台 MDM + Entra ID P1 条件访问 + Defender 终端防钓鱼保护。", "zh-tw": "商業標準版 + Intune 跨平台 MDM + Entra ID P1 條件存取 + Defender 終端防釣魚保護。", en: "Standard + Microsoft Intune MDM, Entra ID P1 Conditional Access & Defender for Business.", ja: "Standard＋Intune端末管理＋Entra ID P1条件付きアクセス＋Defender保護。" },
          prices: { HK: { sym: "HK$", val: 181.46, usd: 23.15 }, SG: { sym: "S$", val: 22.92, usd: 17.91 }, CN: { sym: "CN¥", val: 117.74, usd: 17.65 } },
          features: ["Desktop Office", "Intune MDM", "Entra ID P1", "Defender for Business"]
        },
        {
          id: "m365-intune", code: "MS-INTUNE-P1", family: "addon",
          name: { zh: "Microsoft Intune Plan 1 终端设备管理", "zh-tw": "Microsoft Intune Plan 1 終端設備管理", en: "Microsoft Intune Plan 1 (MDM / MAM)", ja: "Microsoft Intune Plan 1 (端末管理)" },
          desc: { zh: "Windows、macOS、iOS 与 Android 统一合规策略、BitLocker/FileVault 加密与远程擦除。", "zh-tw": "Windows、macOS、iOS 與 Android 統一合規策略、BitLocker/FileVault 加密與遠程擦除。", en: "Cross-platform MDM/MAM policy enforcement, disk encryption & remote wipe.", ja: "Win/Mac/iOS/Androidの一元ポリシー適用、暗号化強制、リモートワイプ。" },
          prices: { HK: { sym: "HK$", val: 66.33, usd: 8.46 }, SG: { sym: "S$", val: 10.83, usd: 8.46 }, CN: { sym: "CN¥", val: 56.43, usd: 8.46 } },
          features: ["Win / Mac / iOS / Android", "Zero-Touch Autopilot", "Remote Wipe"]
        },
        {
          id: "m365-copilot", code: "MS-COPILOT", family: "addon",
          name: { zh: "Microsoft 365 Copilot 企业 AI 助手", "zh-tw": "Microsoft 365 Copilot 企業 AI 助手", en: "Microsoft 365 Copilot (Enterprise AI)", ja: "Microsoft 365 Copilot (法人AI)" },
          desc: { zh: "深度集成 Teams 会议纪要、Word 合同起草、Excel 数据透视与企业级零训练数据泄露保护。", "zh-tw": "深度集成 Teams 會議紀要、Word 合約起草、Excel 數據透視與企業級零訓練數據洩露保護。", en: "Enterprise Graph-grounded AI across Teams, Word, Excel, PowerPoint & Outlook.", ja: "Teams議事録・Word・Excel・Outlook統合AI（商用データ保護準拠）。" },
          prices: { HK: { sym: "HK$", val: 248.68, usd: 31.72 }, SG: { sym: "S$", val: 40.60, usd: 31.72 }, CN: { sym: "CN¥", val: 211.50, usd: 31.72 } },
          features: ["Teams Meeting AI", "Word/Excel Copilot", "Enterprise Data Protection"]
        }
      ]
    },
    hardware: {
      brand: "Fortinet · Ubiquiti UniFi · Synology",
      route: "/pricing/hardware-storage",
      updated: "2026-11-08",
      tagline: {
        zh: "原厂授权硬件直采（USD 基准未税目录价）· 可在购物车一键叠加现场上架与月度代维",
        "zh-tw": "原廠授權硬件直採（USD 基準未稅目錄價）· 可在購物車一鍵疊加現場上架與月度代維",
        en: "Authorized hardware list rates (USD excl. tax) — bundle staging, rack installation & monthly NOC ops",
        ja: "正規ハードウェア定価基準（USD税別）— 初期キッティング・現地設置・月額監視を同時手配可能"
      },
      skus: [
        {
          id: "hw-u7-pro", code: "UBNT-U7-PRO", family: "network",
          name: { zh: "Ubiquiti UniFi U7 Pro (Wi-Fi 7 三频企业吸顶 AP)", "zh-tw": "Ubiquiti UniFi U7 Pro (Wi-Fi 7 三頻企業吸頂 AP)", en: "Ubiquiti UniFi U7 Pro (Wi-Fi 7 Tri-Band AP)", ja: "Ubiquiti UniFi U7 Pro (Wi-Fi 7 法人AP)" },
          desc: { zh: "支持 6 GHz 频段 Wi-Fi 7、2.5 GbE PoE+ 上联，适合现代高密度办公区无线覆盖。", "zh-tw": "支援 6 GHz 頻段 Wi-Fi 7、2.5 GbE PoE+ 上聯，適合現代高密度辦公區無線覆蓋。", en: "6 GHz Wi-Fi 7 tri-band ceiling AP with 2.5 GbE PoE+ uplink for high-density offices.", ja: "6GHz対応Wi-Fi 7トライバンド天井AP、2.5GbE PoE+アップリンク搭載。" },
          usd: 189,
          features: ["Wi-Fi 7 (6 GHz)", "2.5 GbE PoE+", "300+ Clients"]
        },
        {
          id: "hw-udm-pro-max", code: "UBNT-UDM-PM", family: "network", popular: true,
          name: { zh: "Ubiquiti UniFi Dream Machine Pro Max (万兆安全网关)", "zh-tw": "Ubiquiti UniFi Dream Machine Pro Max (萬兆安全閘道)", en: "Ubiquiti UniFi Dream Machine Pro Max", ja: "Ubiquiti UniFi Dream Machine Pro Max" },
          desc: { zh: "5 Gbps IPS 吞吐量、双万兆 SFP+ WAN/LAN、双盘位 NVR 冗余与高可用双机热备支持。", "zh-tw": "5 Gbps IPS 吞吐量、雙萬兆 SFP+ WAN/LAN、雙盤位 NVR 冗餘與高可用雙機熱備支援。", en: "10G cloud gateway with 5 Gbps IPS routing, dual-WAN failover & Shadow Mode HA.", ja: "5Gbps IPSスループット、10G SFP+、デュアルWAN冗長対応クラウドゲートウェイ。" },
          usd: 599,
          features: ["5 Gbps IPS", "10G SFP+ Dual WAN", "Shadow Mode HA"]
        },
        {
          id: "hw-fg-60f", code: "FTNT-FG-60F", family: "security", popular: true,
          name: { zh: "Fortinet FortiGate 60F 下一代防火墙硬件", "zh-tw": "Fortinet FortiGate 60F 下一代防火牆硬件", en: "Fortinet FortiGate 60F NGFW Appliance", ja: "Fortinet FortiGate 60F 次世代ファイアウォール" },
          desc: { zh: "分支与总部标准 SD-WAN / IPSec VPN / NGFW 网关硬件（可选配 1 年/3 年 FortiGuard UTP 订阅）。", "zh-tw": "分支與總部標準 SD-WAN / IPSec VPN / NGFW 閘道硬件（可選配 1 年/3 年 FortiGuard UTP 訂閱）。", en: "Enterprise branch SD-WAN & NGFW appliance (pair with FortiGuard UTP & $47.47/mo NOC ops).", ja: "拠点・本社向けSD-WAN / NGFWアプライアンス（UTPライセンス・月額運用追加可）。" },
          usd: 698,
          features: ["10 Gbps Firewall", "SD-WAN + SSL VPN", "SOC4 ASIC"]
        },
        {
          id: "hw-syno-ds923", code: "SYNO-DS923P", family: "storage",
          name: { zh: "Synology DiskStation DS923+ (4 盘位企业 NAS 空机)", "zh-tw": "Synology DiskStation DS923+ (4 盤位企業 NAS 空機)", en: "Synology DiskStation DS923+ (4-Bay NAS)", ja: "Synology DiskStation DS923+ (4ベイ法人NAS)" },
          desc: { zh: "AMD Ryzen ECC 内存架构、支持万兆网卡扩展及免许可费的 Active Backup for Microsoft 365。", "zh-tw": "AMD Ryzen ECC 記憶體架構、支援萬兆網卡擴展及免許可費的 Active Backup for Microsoft 365。", en: "4-bay Ryzen ECC NAS supporting 10GbE upgrade & license-free Active Backup for M365.", ja: "ECCメモリ搭載4ベイNAS。10GbE拡張およびM365無償バックアップ機能対応。" },
          usd: 599.99,
          features: ["4-Bay + NVMe Cache", "ECC RAM", "Active Backup for M365"]
        },
        {
          id: "hw-syno-rs1221", code: "SYNO-RS1221P", family: "storage",
          name: { zh: "Synology RackStation RS1221+ (2U 8 盘位机架式 NAS)", "zh-tw": "Synology RackStation RS1221+ (2U 8 盤位機架式 NAS)", en: "Synology RackStation RS1221+ (2U 8-Bay Rack NAS)", ja: "Synology RackStation RS1221+ (2U 8ベイラック型)" },
          desc: { zh: "短机身 2U 机架存储，可直接装入标准网络机柜，适合分支文件服务器与本地虚拟机快照。", "zh-tw": "短機身 2U 機架儲存，可直接裝入標準網絡機櫃，適合分支檔案伺服器與本地虛擬機快照。", en: "Short-depth 2U 8-bay rackmount NAS for server rooms, VM snapshots & Btrfs replication.", ja: "奥行き短尺設計の2U 8ベイラックマウントNAS。サーバールーム収納に最適。" },
          usd: 1299.99,
          features: ["2U 8-Bay Short Depth", "Btrfs Immutable Snap", "PCIe 10GbE Ready"]
        }
      ]
    },
    security_saas: {
      brand: "CrowdStrike · Bitdefender · Veeam · Acronis",
      route: "/pricing/security-compliance",
      updated: "2026-11-08",
      tagline: {
        zh: "终端 EDR 与企业防勒索备份软件直采 · 官方公开参考价，支持博迅代部署与日常告警托管",
        "zh-tw": "終端 EDR 與企業防勒索備份軟件直採 · 官方公開參考價，支援博迅代部署與日常告警託管",
        en: "Endpoint EDR & immutable backup software licensing — optional Brocent deployment & SOC/NOC triage",
        ja: "EDRおよびバックアップライセンス調達 — 博迅による初期展開・アラート運用代行を選択可能"
      },
      skus: [
        {
          id: "sec-cs-go", code: "CS-FALCON-GO", family: "edr",
          name: { zh: "CrowdStrike Falcon Go (下一代 AI 防病毒 · 年付)", "zh-tw": "CrowdStrike Falcon Go (下一代 AI 防病毒 · 年付)", en: "CrowdStrike Falcon Go (Annual / Endpoint)", ja: "CrowdStrike Falcon Go (年額 / 端末)" },
          desc: { zh: "面向中小企业的轻量单探针 NGAV 防勒索与 USB 外设管控（按每终端每年计费）。", "zh-tw": "面向中小企業的輕量單探針 NGAV 防勒索與 USB 外設管控（按每終端每年計費）。", en: "Lightweight single-agent NGAV ransomware protection & USB device control per endpoint/year.", ja: "軽量シングルエージェントによる次世代アンチウイルス＆USBデバイス制御（年額）。" },
          usd: 59.99,
          features: ["Next-Gen AV", "Ransomware Stop", "USB Device Control"]
        },
        {
          id: "sec-cs-pro", code: "CS-FALCON-PRO", family: "edr", popular: true,
          name: { zh: "CrowdStrike Falcon Pro (企业威胁情报 + 防火墙管控 · 年付)", "zh-tw": "CrowdStrike Falcon Pro (企業威脅情報 + 防火牆管控 · 年付)", en: "CrowdStrike Falcon Pro (Annual / Endpoint)", ja: "CrowdStrike Falcon Pro (年額 / 端末)" },
          desc: { zh: "在 Falcon Go 基础上增加主机防火墙集中编排与自动化全球威胁情报联动阻断。", "zh-tw": "在 Falcon Go 基礎上增加主機防火牆集中編排與自動化全球威脅情報聯動阻斷。", en: "Adds host firewall management and integrated threat intelligence automation.", ja: "ホストFW一元管理および脅威インテリジェンス自動防御を追加した標準プラン。" },
          usd: 99.99,
          features: ["NGAV + Host Firewall", "Threat Intelligence", "Win / Mac / Linux"]
        },
        {
          id: "sec-bd-gz", code: "BD-GRAVITY-BS", family: "edr",
          name: { zh: "Bitdefender GravityZone Business Security (年付)", "zh-tw": "Bitdefender GravityZone Business Security (年付)", en: "Bitdefender GravityZone Business Security (Annual)", ja: "Bitdefender GravityZone Business Security (年額)" },
          desc: { zh: "高检出率多引擎终端防护、Web 访问过滤、风险评估与勒索软件行为回滚。", "zh-tw": "高檢出率多引擎終端防護、Web 存取過濾、風險評估與勒索軟件行為回滾。", en: "Multi-layered endpoint protection, web filtering, risk analytics & ransomware mitigation.", ja: "多層防御エンドポイント保護、Webフィルタリング、ランサム自動ロールバック。" },
          usd: 57.00,
          features: ["Ransomware Rollback", "Web Access Control", "Endpoint Risk Score"]
        },
        {
          id: "sec-veeam-dp", code: "VEEM-VDP-ESS", family: "backup", popular: true,
          name: { zh: "Veeam Data Platform / Backup Essentials (每工作负载/年)", "zh-tw": "Veeam Data Platform / Backup Essentials (每工作負載/年)", en: "Veeam Backup Universal License (Per Workload / Yr)", ja: "Veeam Universal License (1ワークロード / 年)" },
          desc: { zh: "便携通用许可 VUL，通用于 VMware、Hyper-V、物理服务器与云主机不可变备份恢复。", "zh-tw": "便攜通用許可 VUL，通用於 VMware、Hyper-V、實體伺服器與雲主機不可變備份恢復。", en: "Portable Veeam Universal License for VM, physical server & cloud immutable backup.", ja: "VM・物理サーバー・クラウド共通で利用できるVeeamイミュータブルバックアップ。" },
          usd: 156.00,
          features: ["Immutable Linux Repo", "Instant VM Recovery", "Portable VUL"]
        },
        {
          id: "sec-acronis-cp", code: "ACRN-CYB-STD", family: "backup",
          name: { zh: "Acronis Cyber Protect Standard (工作站整机备份 · 年付)", "zh-tw": "Acronis Cyber Protect Standard (工作站整機備份 · 年付)", en: "Acronis Cyber Protect Workstation (Annual)", ja: "Acronis Cyber Protect Workstation (年額)" },
          desc: { zh: "集成本地/云端整机裸机镜像恢复与主动防勒索进程拦截的一体化代理。", "zh-tw": "集成本地/雲端整機裸機鏡像恢復與主動防勒索進程攔截的一體化代理。", en: "Unified bare-metal image backup plus active anti-ransomware agent in one console.", ja: "ベアメタルイメージバックアップとランサムウェア防御を単一エージェントで統合。" },
          usd: 83.00,
          features: ["Bare-Metal Restore", "Active Anti-Ransom", "Cloud + Local Dual"]
        }
      ]
    }
  },

  /* === 6 COMMERCIAL AISLES FOR /pricing/third-party-tools === */
  aisles: [
    {
      id: "productivity-collaboration",
      route: "/pricing/productivity-collaboration",
      subPagesCount: 6,
      vendors: ["Microsoft 365", "Google Workspace", "Zoom", "Microsoft Teams", "Tencent Meeting"],
      fromUsd: 5.80,
      pdpJump: "m365",
      title: { zh: "协同办公与企业通讯", "zh-tw": "協同辦公與企業通訊", en: "Productivity & Collaboration", ja: "業務コラボレーション・通信" },
      desc: { zh: "企业邮箱、音视频会议与云文档套件，支持港/新/中多实体统一账单。", "zh-tw": "企業郵箱、音視頻會議與雲文檔套件，支援港/新/中多實體統一賬單。", en: "Business email, video meetings & office suites on consolidated APAC billing.", ja: "法人メール・Web会議・Officeスイートを現地通貨で一括調達。" }
    },
    {
      id: "security-compliance",
      route: "/pricing/security-compliance",
      subPagesCount: 16,
      vendors: ["CrowdStrike", "Bitdefender", "ESET", "Okta", "1Password", "NordLayer", "Fortinet", "KnowBe4", "DigiCert", "Sectigo", "Action1"],
      fromUsd: 1.97,
      pdpJump: "security_saas",
      title: { zh: "网络安全、身份与合规软件", "zh-tw": "資訊保安、身份與合規軟件", en: "Security, Identity & Compliance", ja: "セキュリティ・ID管理・証明書" },
      desc: { zh: "终端 EDR、零信任 SSO、特权密码库、SSL 数字证书与自动化补丁 RMM。", "zh-tw": "終端 EDR、零信任 SSO、特權密碼庫、SSL 數碼證書與自動化修補 RMM。", en: "Endpoint EDR, SSO/IAM, password vaults, OV/EV TLS certificates & RMM patching.", ja: "EDR、SSO、パスワード管理、SSL/TLS電子証明書、パッチ管理ツール。" }
    },
    {
      id: "it-operations",
      route: "/pricing/it-operations",
      subPagesCount: 12,
      vendors: ["Microsoft Intune", "Jamf", "Hexnode", "Fleet", "Veeam", "Acronis", "MSP360", "Splashtop", "TeamViewer", "AnyDesk", "ToDesk", "IT Glue"],
      fromUsd: 3.67,
      pdpJump: "security_saas",
      title: { zh: "IT 运维、MDM 与备份恢复", "zh-tw": "IT 運維、MDM 與備份恢復", en: "IT Operations, MDM & Backup", ja: "IT運用・MDM端末管理・バックアップ" },
      desc: { zh: "跨平台设备合规纳管、企业远控桌面与防勒索整机/虚拟机备份软件。", "zh-tw": "跨平台設備合規納管、企業遠控桌面與防勒索整機/虛擬機備份軟件。", en: "Apple/Windows MDM, attended/unattended remote support & immutable backup software.", ja: "Mac/Win端末MDM、リモートアクセス、イミュータブルバックアップ。" }
    },
    {
      id: "productivity-software",
      route: "/pricing/productivity-software",
      subPagesCount: 4,
      vendors: ["Microsoft 365 Copilot", "Adobe Acrobat Pro", "Foxit PDF", "Enterprise AI Tools"],
      fromUsd: 16.99,
      pdpJump: "m365",
      title: { zh: "AI 助手与专业文档软件", "zh-tw": "AI 助手與專業文檔軟件", en: "Enterprise AI & PDF Software", ja: "法人AIアシスタント・PDFソフト" },
      desc: { zh: "M365 Copilot 企业 AI 席位及 Adobe Acrobat / Foxit 电子签章与 PDF 编辑器。", "zh-tw": "M365 Copilot 企業 AI 席位及 Adobe Acrobat / Foxit 電子簽章與 PDF 編輯器。", en: "M365 Copilot AI seats plus Adobe Acrobat & Foxit PDF editing and e-sign licensing.", ja: "M365 CopilotおよびAdobe Acrobat / Foxit法人ライセンス。" }
    },
    {
      id: "hardware-storage",
      route: "/pricing/hardware-storage",
      subPagesCount: 3,
      vendors: ["Fortinet FortiGate", "Ubiquiti UniFi", "Synology NAS"],
      fromUsd: 99,
      pdpJump: "hardware",
      title: { zh: "企业网络与存储硬件直采", "zh-tw": "企業網絡與儲存硬件直採", en: "Network & Storage Hardware", ja: "法人ネットワーク・NASハードウェア" },
      desc: { zh: "防火墙、Wi-Fi 7 无线 AP、PoE 交换机与群晖 NAS 硬件直供及预配置上架。", "zh-tw": "防火牆、Wi-Fi 7 無線 AP、PoE 交換機與群暉 NAS 硬件直供及預配置上架。", en: "FortiGate firewalls, UniFi switches/APs & Synology NAS — staged, shipped & installed.", ja: "FortiGate・UniFi・Synology機器の正規調達、初期設定、現地ラッキング。" }
    },
    {
      id: "cloud-hosting",
      route: "/pricing/cloud-hosting-application-services",
      subPagesCount: 1,
      vendors: ["Cloudways", "DigitalOcean", "Vultr", "Linode", "AWS", "Google Cloud"],
      fromUsd: 11,
      pdpJump: "m365",
      title: { zh: "云主机托管与应用底座", "zh-tw": "雲主機託管與應用底座", en: "Cloud Hosting & App Infrastructure", ja: "クラウドホスティング＆アプリ基盤" },
      desc: { zh: "托管 VPS 与公有云实例代开、环境加固、日常备份及企业本地币对公发票。", "zh-tw": "託管 VPS 與公有雲實例代開、環境加固、日常備份及企業本地幣對公發票。", en: "Managed VPS and cloud application hosting with local corporate billing and backups.", ja: "マネージドVPS・パブリッククラウド運用代行と現地通貨請求書払い。" }
    }
  ],

  /* === 72-ROUTE ARCHITECTURE MAPPING FOR DESIGN ITERATION REVIEW === */
  architectureMap: [
    {
      template: "Hub · Storefront Home",
      count: 2,
      routes: "/pricing, /price-assumptions",
      oldIssue: {
        zh: "纯文字竖向堆叠（下拉框 + 3 个灰框链接 + 大段规则说明 + 5 个纯文字入口），完全看不出 70+ 款在售产品与软硬件。",
        "zh-tw": "純文字豎向堆疊（下拉框 + 3 個灰框連結 + 大段規則說明 + 5 個純文字入口），完全看不出 70+ 款在售產品與軟硬件。",
        en: "Vertical text stack (1 select + 3 plain links + long prose rule block + 5 text boxes); hides 70+ purchasable SKUs.",
        ja: "縦積みのテキストリンクと長文説明のみで、70以上の販売製品・サービスが見えない構造。"
      },
      newDesign: {
        zh: "B2B 企业商城总馆：首屏三大主推橱窗 + 左侧吸顶 7 大商品馆导购栏 + 全局即时搜索/计费筛选 + 带实拍/架构图与直接加购的商品卡。",
        "zh-tw": "B2B 企業商城總館：首屏三大主推櫥窗 + 左側吸頂 7 大商品館導購欄 + 全局即時搜尋/計費篩選 + 帶實拍/架構圖與直接加購的商品卡。",
        en: "Enterprise B2B Storefront: 3-card Hero Showcase + Sticky 7-Department Facet Rail + Instant Search/Filter + Visual SKU Cards with Add-to-Quote.",
        ja: "B2Bストアフロント：注目3枠ショーケース＋左固定7部門ナビ＋即時検索・絞込＋カート追加付き商品カード。"
      }
    },
    {
      template: "Template A · Fixed-Scope Service & Audit PDP",
      count: 10,
      routes: "/pricing/microsoft-365-security-audit, /pricing/security-services, /pricing/security-starter-bundle, /pricing/vulnerability-scanning, /pricing/patch-management, /pricing/security-awareness-training, /pricing/phishing-test, /pricing/red-team-engagement, /pricing/professional-services, /pricing/migration",
      oldIssue: {
        zh: "传统白皮书式单栏长文 + 静态档位表，缺少商品交付物预览与右侧吸顶购买框，用户无法直接选档并叠加整改工时包。",
        "zh-tw": "傳統白皮書式單欄長文 + 靜態檔位表，缺少商品交付物預覽與右側吸頂購買框，用戶無法直接選檔並疊加整改工時包。",
        en: "Single-column article prose + static tables; no deliverable preview, no sticky Buy Box, no cross-sell add-on bundling.",
        ja: "単一カラムの長文記事＋静的テーブルで、成果物プレビューや固定購入ボックスがない。"
      },
      newDesign: {
        zh: "标准电商商品详情页（左 7 右 5 双栏）：左侧匿名化 CIS 审计评分卡样本、4 大检查域切换与交付时间轴；右侧吸顶选档器、自动促销码与一键加购。",
        "zh-tw": "標準電商商品詳情頁（左 7 右 5 雙欄）：左側匿名化 CIS 審計評分卡樣本、4 大檢查域切換與交付時間軸；右側吸頂選檔器、自動促銷碼與一鍵加購。",
        en: "2-Column E-Commerce PDP: Left CIS scorecard deliverable preview & 4-domain scope tabs; Right sticky Band Selector, auto-promo & bundle cross-sell.",
        ja: "2カラムEC商品詳細：左にCIS監査サンプルと範囲タブ、右に固定バンド選択・クーポン自動適用・セット追加。"
      }
    },
    {
      template: "Template B · Graduated Estate & Global Dispatch Configurator PDP",
      count: 3,
      routes: "/pricing/network-server-maintenance, /pricing/dispatch-rates, /pricing/dispatch-rates/map",
      oldIssue: {
        zh: "阶梯费率表与 100+ 国家派遣费率密集排布，新访客需要先看懂计价公式才能算出总价，缺乏云服务器选配式的顺滑体验。",
        "zh-tw": "階梯費率表與 100+ 國家派遣費率密集排布，新訪客需要先看懂計價公式才能算出總價，缺乏雲伺服器選配式的順滑體驗。",
        en: "Dense tier tables and formulas force buyers to do mental math instead of configuring sliders like AWS/Cloudflare.",
        ja: "段階料金表と計算式が密集しており、クラウド見積りのような直感的なスライダー操作ができない。"
      },
      newDesign: {
        zh: "云厂商级交互选配页：左侧 6 类硬件步进滑块 / 19+ 重点市场×4 类工程师×L1-L3×SLA 选配器；右侧吸顶实时阶梯明细单（含 $99 最低消费提示）与整单加购。",
        "zh-tw": "雲廠商級交互選配頁：左側 6 類硬件步進滑塊 / 19+ 重點市場×4 類工程師×L1-L3×SLA 選配器；右側吸頂即時階梯明細單（含 $99 最低消費提示）與整單加購。",
        en: "Cloud-Style Configurator PDP: Interactive device sliders & talent/level/SLA selectors paired with a live sticky BOM summary & Add-to-Quote.",
        ja: "クラウド型コンフィギュレーター：台数スライダー・国/技術領域/SLA選択と右固定のリアルタイム明細・一括カート投入。"
      }
    },
    {
      template: "Template C & D · Software/Hardware Aisle & 45+ Vendor Store PDPs",
      count: 57,
      routes: "/pricing/third-party-tools + 14 category hubs (/pricing/endpoint-security, /pricing/mdm, /pricing/backup-recovery, etc.) + 42 vendor pages (/pricing/microsoft-365, /pricing/crowdstrike, /pricing/fortinet, /pricing/ubiquiti, /pricing/synology, /pricing/okta, /pricing/digicert, etc.)",
      oldIssue: {
        zh: "6 大走廊 → 14 个分类页 → 42 个纯大表格品牌页，层级过深；进入品牌页后是一张宽大横滚的价格矩阵表，没有席位步进器也无法组合硬件与运维。",
        "zh-tw": "6 大走廊 → 14 個分類頁 → 42 個純大表格品牌頁，層級過深；進入品牌頁後是一張寬大橫滾的價格矩陣表，沒有席位步進器也無法組合硬件與運維。",
        en: "3-click deep directory maze leading to wide raw HTML price tables with no seat steppers, region cards, or managed-ops bundling.",
        ja: "3階層の深いディレクトリ構造と巨大な横スクロール価格表のみで、席数指定や運用保守のセット購入が不可。"
      },
      newDesign: {
        zh: "AWS Marketplace 式品牌馆 + 可选配授权/硬件商品卡：顶部品牌快筛、港/新/中地区切换、席位/台数加减器、连带勾选「博迅迁移/上架代维」，完整参数表改为按需展开。",
        "zh-tw": "AWS Marketplace 式品牌館 + 可選配授權/硬件商品卡：頂部品牌快篩、港/新/中地區切換、席位/台數加減器、連帶勾選「博迅遷移/上架代維」，完整參數表改為按需展開。",
        en: "Marketplace Aisle + Configurable Seat/Hardware Cards: Brand filter bar, HK/SG/CN tabs, quantity steppers, Managed Ops attach toggle & collapsible spec matrix.",
        ja: "マーケットプレイス型ブランド館＋席数/台数ステッパー付き商品カード＋導入保守オプション追加（詳細比較表は折りたたみ）。"
      }
    }
  ]
};
