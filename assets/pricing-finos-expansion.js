
(function () {
  const D = window.BROCENT_STORE_DATA;
  if (!D) return;

  
  const newHubProducts = [
    {
      id: "finos-bitdefender-gz",
      sku: "FIN-BD-GZ2479",
      dept: "saas",
      billingType: "license",
      route: "/pricing/bitdefender",
      pdpTarget: "pdp-vendor-bitdefender",
      pricingMode: "usd_fixed",
      usd: 31.92,
      listUsd: 57.00,
      promoTag: "Brocent 阶梯价 $26.40 起",
      unit: { zh: "/ 终端 / 年（3–14席起 · 50席 $26.40）", "zh-tw": "/ 終端 / 年（3–14席起 · 50席 $26.40）", en: "/ user / yr (50+ seats: $26.40)", ja: "/ ユーザー / 年 (50席〜 $26.40)" },
      defaultQty: 25,
      featured: true,
      visualType: "brand",
      brandMark: "BD",
      brandColor: "#DC2626",
      badge: { zh: "Brocent 亚太直连 · 含 EDR / XDR / 7×24 MDR", "zh-tw": "Brocent 亞太直連 · 含 EDR / XDR / 7×24 MDR", en: "Brocent ASIA Channel · EDR / XDR / MDR", ja: "博迅アジア公式・EDR/XDR/MDR" },
      title: { zh: "Bitdefender GravityZone 终端安全、XDR 与 MDR 全系", "zh-tw": "Bitdefender GravityZone 終端保安、XDR 與 MDR 全系", en: "Bitdefender GravityZone Endpoint, XDR & 24×7 MDR", ja: "Bitdefender GravityZone EDR / XDR / MDR 全製品" },
      subtitle: { zh: "实时同步 Brocent 亚太阶梯目录价（有效期至 2027-05-04）：涵盖 Business / Enterprise EDR / Defense XDR / MDR / PHASR。", "zh-tw": "即時同步 Brocent 亞太階梯目錄價（有效期至 2027-05-04）：涵蓋 Business / Enterprise EDR / Defense XDR / MDR / PHASR。", en: "Live Brocent ASIA volume-tiered catalog (valid 2027-05-04): Business, Enterprise EDR, Defense XDR, 24×7 MDR & PHASR.", ja: "博迅アジア段階価格（2027-05-04迄有効）：Business、Enterprise EDR、Defense XDR、24×7 MDR。" },
      specs: {
        zh: ["3席 $31.92 → 50席 $26.40/年", "可选 MDR 托管 SOC ($78.60/年)", "中/港/新多币种对公结算"],
        "zh-tw": ["3席 $31.92 → 50席 $26.40/年", "可選 MDR 託管 SOC ($78.60/年)", "中/港/新多幣種對公結算"],
        en: ["$31.92 → $26.40/yr at 50+ seats", "24×7 MDR SOC from $78.60/yr", "CN / HK / SG local corporate bill"],
        ja: ["50席以上で年額 US$26.40", "24×7 MDR (年額 $78.60〜)", "中・港・新 現地通貨請求可"]
      }
    },
    {
      id: "finos-cisco-cloud",
      sku: "FIN-CSCO-SEC",
      dept: "saas",
      billingType: "license",
      route: "/pricing/cisco-security",
      pdpTarget: "pdp-vendor-cisco",
      pricingMode: "market_custom",
      marketPrices: { HK: 288.00, defaultUsd: 36.73 },
      unit: { zh: "/ 用户 / 年起 (Duo MFA · HKD)", "zh-tw": "/ 用戶 / 年起 (Duo MFA · HKD)", en: "/ user / yr (from · Cisco Duo)", ja: "/ ユーザー / 年〜 (Cisco Duo)" },
      defaultQty: 25,
      featured: true,
      visualType: "brand",
      brandMark: "CSCO",
      brandColor: "#0284C7",
      badge: { zh: "思科安全专区 · 57+ 款企业订阅", "zh-tw": "思科安全專區 · 57+ 款企業訂閱", en: "57+ Cisco Cloud Subscriptions", ja: "Ciscoクラウド57製品" },
      title: { zh: "Cisco Duo 零信任 MFA、Umbrella DNS 安全与 Webex 3.0", "zh-tw": "Cisco Duo 零信任 MFA、Umbrella DNS 保安與 Webex 3.0", en: "Cisco Duo MFA, Umbrella DNS, Secure Endpoint & Webex", ja: "Cisco Duo MFA・Umbrella・Secure Endpoint・Webex" },
      subtitle: { zh: "涵盖 Cisco Duo 多因素身份认证、Umbrella DNS 云端防护与 Webex 企业协作订阅。", "zh-tw": "涵蓋 Cisco Duo 多因素身份認證、Umbrella DNS 雲端防護與 Webex 企業協作訂閱。", en: "Live Brocent HK catalog (valid 2027-02-28): Cisco Duo MFA HK$288/yr, Umbrella DNS HK$432/yr, Secure Endpoint & Webex 3.0.", ja: "博迅香港カタログ（2027-02-28迄有効）：Cisco Duo HK$288/年、Umbrella DNS HK$432/年、Webex 3.0。" },
      specs: {
        zh: ["Duo MFA HK$288 / Advantage $576", "Umbrella DNS 防钓鱼 HK$432/年", "Secure Endpoint & Webex 3.0"],
        "zh-tw": ["Duo MFA HK$288 / Advantage $576", "Umbrella DNS 防釣魚 HK$432/年", "Secure Endpoint & Webex 3.0"],
        en: ["Duo MFA HK$288 · Adv HK$576/yr", "Umbrella DNS HK$432/yr (1-99u)", "AMP4E Endpoint & Webex Suite"],
        ja: ["Duo MFA HK$288/年〜", "Umbrella DNS HK$432/年〜", "AMP4E・Webex Suite対応"]
      }
    },
    {
      id: "finos-avepoint-dropbox",
      sku: "FIN-AVPT-CBU",
      dept: "saas",
      billingType: "license",
      route: "/pricing/avepoint",
      pdpTarget: "pdp-vendor-avepoint",
      pricingMode: "market_custom",
      marketPrices: { HK: 16.49, defaultUsd: 2.10 },
      unit: { zh: "/ 用户 / 月起 (M365 3年保留备份)", "zh-tw": "/ 用戶 / 月起 (M365 3年保留備份)", en: "/ user / mo (M365 Backup 3Y)", ja: "/ ユーザー / 月〜 (M365バックアップ)" },
      defaultQty: 30,
      visualType: "brand",
      brandMark: "AVPT",
      brandColor: "#991B1B",
      badge: { zh: "企业云备份 · AvePoint + Dropbox", "zh-tw": "企業雲備份 · AvePoint + Dropbox", en: "AvePoint & Dropbox Enterprise", ja: "AvePoint & Dropbox 法人版" },
      title: { zh: "AvePoint M365 云备份/FLY 迁移 & Dropbox Business / Sign", "zh-tw": "AvePoint M365 雲備份/FLY 遷移 & Dropbox Business / Sign", en: "AvePoint M365 Backup / FLY Migration & Dropbox Business", ja: "AvePoint M365バックアップ/FLY移行 & Dropbox" },
      subtitle: { zh: "M365 / Dynamics 365 / Power Platform 合规备份（HK$16.49/月）、FLY 跨租户迁移（HK$188.58/年）及 Dropbox 企业云盘与电子签。", "zh-tw": "M365 / Dynamics 365 / Power Platform 合規備份（HK$16.49/月）、FLY 跨租戶遷移（HK$188.58/年）及 Dropbox 企業雲盤與電子簽。", en: "AvePoint M365/Dynamics Cloud Backup (HK$16.49/mo), FLY Tenant Migration (HK$188.58/yr) & Dropbox Business/Sign.", ja: "AvePoint M365/D365バックアップ(HK$16.49/月)、FLYテナント移行、Dropbox Business/Sign。" },
      specs: {
        zh: ["AvePoint M365 备份 HK$16.49/月", "FLY 跨租户迁移 HK$188.58/年", "Dropbox Business HK$116.55/月"],
        "zh-tw": ["AvePoint M365 備份 HK$16.49/月", "FLY 跨租戶遷移 HK$188.58/年", "Dropbox Business HK$116.55/月"],
        en: ["AvePoint M365 HK$16.49/mo", "FLY T2T Migration HK$188.58/yr", "Dropbox Business HK$116.55/mo"],
        ja: ["AvePoint M365 HK$16.49/月", "FLY移行 HK$188.58/年", "Dropbox Business HK$116.55/月"]
      }
    },
    {
      id: "finos-ms-dynamics-entra",
      sku: "FIN-MS-ENTRA",
      dept: "saas",
      billingType: "license",
      route: "/pricing/microsoft-entra-dynamics",
      pdpTarget: "pdp-vendor-m365",
      pricingMode: "m365_region",
      regionPrices: { HK: { sym: "HK$", val: 57.74 }, SG: { sym: "S$", val: 9.40 }, CN: { sym: "CN¥", val: 39.63 }, defaultUsd: 7.36 },
      unit: { zh: "/ 用户 / 月起 (Entra ID P1 · 中/港同步)", "zh-tw": "/ 用戶 / 月起 (Entra ID P1 · 中/港同步)", en: "/ user / mo (Entra ID P1 · CN/HK)", ja: "/ ユーザー / 月〜 (Entra ID P1)" },
      defaultQty: 20,
      visualType: "brand",
      brandMark: "D365",
      brandColor: "#1D4ED8",
      badge: { zh: "企业云订阅 · Dynamics 365 / Entra / Gemini AI", "zh-tw": "企業雲訂閱 · Dynamics 365 / Entra / Gemini AI", en: "Dynamics 365 / Entra / Gemini", ja: "Dynamics 365 / Entra / Gemini" },
      title: { zh: "Microsoft Dynamics 365、Entra ID、Defender & Google Gemini", "zh-tw": "Microsoft Dynamics 365、Entra ID、Defender & Google Gemini", en: "Dynamics 365 ERP, Entra ID, Defender & Google Gemini AI", ja: "Dynamics 365・Entra ID・Defender・Google Gemini" },
      subtitle: { zh: "涵盖微软与谷歌企业云订阅：Business Central ERP (HK$659.86/月)、Entra ID P1/治理、Defender P2 及 Gemini Business。", "zh-tw": "涵蓋微軟與谷歌企業雲訂閱：Business Central ERP (HK$659.86/月)、Entra ID P1/治理、Defender P2 及 Gemini Business。", en: "Business Central ERP (HK$659.86/mo), Entra ID P1 (CN¥39.63 / HK$57.74), Defender P2 & Google Gemini Business AI.", ja: "Business Central ERP(HK$659.86/月)、Entra ID P1、Defender P2、Google Gemini法人版。" },
      specs: {
        zh: ["Entra P1: CN¥39.63 / HK$57.74", "Dynamics 365 BC HK$659.86/月", "Google Gemini AI HK$164.85/月"],
        "zh-tw": ["Entra P1: CN¥39.63 / HK$57.74", "Dynamics 365 BC HK$659.86/月", "Google Gemini AI HK$164.85/月"],
        en: ["Entra P1 CN¥39.63 / HK$57.74", "Business Central HK$659.86/mo", "Gemini Business HK$164.85/mo"],
        ja: ["Entra P1 CN¥39.63 / HK$57.74", "Dynamics 365 BC HK$659.86/月", "Gemini Business HK$164.85/月"]
      }
    },
    {
      id: "finos-commercial-pc",
      sku: "FIN-HW-ENDPT",
      dept: "hardware",
      billingType: "hardware",
      route: "/pricing/enterprise-endpoints-workstations",
      pdpTarget: "pdp-vendor-endpoints",
      pricingMode: "usd_fixed",
      usd: 1450,
      unit: { zh: "/ 台参考起（按单报价 + 预装）", "zh-tw": "/ 台參考起（按單報價 + 預裝）", en: "/ unit est. (Quote on Request)", ja: "/ 台目安〜（個別見積＋キッティング）" },
      defaultQty: 5,
      visualType: "brand",
      brandMark: "PC",
      brandColor: "#334155",
      badge: { zh: "企业商用电脑 · Lenovo / Dell / HP / Apple", "zh-tw": "企業商用電腦 · Lenovo / Dell / HP / Apple", en: "Commercial Laptops & Workstations · Lenovo / Dell / HP", ja: "法人PC調達・Lenovo / Dell / HP" },
      title: { zh: "中/港/新企业商用笔记本与工作站直采 (ThinkPad / Dell Pro / ZBook)", "zh-tw": "中/港/新企業商用手提電腦與工作站直採 (ThinkPad / Dell Pro / ZBook)", en: "APAC Commercial Laptops & Workstations (Lenovo / Dell / HP)", ja: "アジア法人PC・ワークステーション調達 (Lenovo / Dell / HP)" },
      subtitle: { zh: "精选 250+ 款企业商用终端型号，支持新加坡、香港与中国大陆统一选型、Autopilot/Intune 零接触预装与直送员工工位。", "zh-tw": "精選 250+ 款企業商用終端型號，支援新加坡、香港與中國內地統一選型、Autopilot/Intune 零接觸預裝與直送員工工位。", en: "250+ commercial notebook & workstation models across SG, HK & CN with Brocent Autopilot/Intune staging & WaaS.", ja: "シンガポール・香港・中国本土でのThinkPad/Dell/HP法人PC一括調達＋Autopilot初期設定配送。" },
      specs: {
        zh: ["ThinkPad T14 G6 · Dell Pro vPro", "HP ZBook AI 移动工作站 & 原厂延保", "按交付地核价 · 2h 正式报价"],
        "zh-tw": ["ThinkPad T14 G6 · Dell Pro vPro", "HP ZBook AI 行動工作站 & 原廠延保", "按交付地核價 · 2h 正式報價"],
        en: ["ThinkPad T14 G6 · Dell Pro vPro", "HP ZBook AI & 3Y Onsite Care", "2h Written Quote + Zero-Touch"],
        ja: ["ThinkPad T14 G6・Dell Pro vPro", "HP ZBook AI・3年オンサイト保守", "2時間見積回答＋初期設定"]
      }
    }
  ];

  D.products = [...D.products, ...newHubProducts];

  
  D.departments.forEach(dept => {
    if (dept.id === "all") dept.count = D.products.length;
    else dept.count = D.products.filter(p => p.dept === dept.id).length;
  });

  
  D.vendorCatalogs.m365.updated = "2026-12-16 (Valid 2027-02-28)";
  D.vendorCatalogs.m365.brand = "Microsoft 365 · Entra · Dynamics 365 · Google Gemini";
  D.vendorCatalogs.m365.skus.push(
    {
      id: "ms-e3", code: "FIN-MS-E3-2145", family: "enterprise",
      name: { zh: "Microsoft 365 E3 企业版 (中国大陆 w/o Win / 香港标准版)", "zh-tw": "Microsoft 365 E3 企業版 (中國內地 w/o Win / 香港標準版)", en: "Microsoft 365 E3 Enterprise (CN w/o Win / HK)", ja: "Microsoft 365 E3 Enterprise (中国 w/o Win / 香港)" },
      desc: { zh: "Brocent 实时目录价（有效期至 2027-02-28）：含企业级 Office、100GB Exchange、无限归档、DLP 与条件访问。", "zh-tw": "Brocent 即時目錄價（有效期至 2027-02-28）：含企業級 Office、100GB Exchange、無限歸檔、DLP 與條件存取。", en: "Live Brocent catalog (valid 2027-02-28): Enterprise Office, 100GB Exchange, Archiving, Purview DLP & Entra P1.", ja: "博迅最新カタログ（2027-02-28迄有効）：100GBメール、DLP、Entra P1統合エンタープライズ版。" },
      prices: { HK: { sym: "HK$", val: 321.68, usd: 41.03 }, SG: { sym: "S$", val: 52.50, usd: 41.02 }, CN: { sym: "CN¥", val: 192.63, usd: 28.88 } },
      features: ["100GB Exchange + Archive", "Purview DLP", "Entra ID P1", "Brocent #2145"]
    },
    {
      id: "ms-entra-p1", code: "FIN-MS-ENTRA-937", family: "security",
      name: { zh: "Microsoft Entra ID P1 零信任条件访问独立订阅", "zh-tw": "Microsoft Entra ID P1 零信任條件存取獨立訂閱", en: "Microsoft Entra ID P1 (Standalone IAM / SSO)", ja: "Microsoft Entra ID P1 (条件付きアクセス・SSO)" },
      desc: { zh: "为 Basic/Standard 席位补齐条件访问（Conditional Access）、自助密码重置与混合 AD 同步（Brocent #937）。", "zh-tw": "為 Basic/Standard 席位補齊條件存取（Conditional Access）、自助密碼重設與混合 AD 同步（Brocent #937）。", en: "Adds Conditional Access, SSPR, group access rules & hybrid AD sync to Basic/Standard tenants (Brocent #937).", ja: "Basic/Standard環境へ条件付きアクセス、SSPR、ハイブリッドAD同期を追加（Brocent #937）。" },
      prices: { HK: { sym: "HK$", val: 57.74, usd: 7.36 }, SG: { sym: "S$", val: 9.42, usd: 7.36 }, CN: { sym: "CN¥", val: 39.63, usd: 5.94 } },
      features: ["Conditional Access", "Enterprise SSO", "Hybrid AD Connect", "Valid 2027-02-28"]
    },
    {
      id: "ms-d365-bc", code: "FIN-D365-BC-1111", family: "erp",
      name: { zh: "Dynamics 365 Business Central Essentials (亚太云 ERP)", "zh-tw": "Dynamics 365 Business Central Essentials (亞太雲 ERP)", en: "Dynamics 365 Business Central Essentials (Cloud ERP)", ja: "Dynamics 365 Business Central Essentials (クラウドERP)" },
      desc: { zh: "跨国多币种总账财务、供应链采购、库存与项目管理一体化云 ERP（年约月付 HK$659.86）。", "zh-tw": "跨國多幣種總賬財務、供應鏈採購、庫存與項目管理一體化雲 ERP（年約月付 HK$659.86）。", en: "Multi-entity finance, supply chain, purchasing & project ERP (HK$659.86/mo annual).", ja: "多通貨財務会計・購買・在庫・プロジェクト管理クラウドERP。" },
      prices: { HK: { sym: "HK$", val: 659.86, usd: 84.17 }, SG: { sym: "S$", val: 107.70, usd: 84.14 }, CN: { sym: "CN¥", val: 561.40, usd: 84.17 } },
      features: ["Multi-Currency Finance", "Supply Chain & WMS", "M365 Outlook Native", "Brocent #1111"]
    },
    {
      id: "goog-gemini-biz", code: "FIN-GWS-GEM-2256", family: "ai",
      name: { zh: "Google Workspace Business Standard + Gemini Enterprise AI", "zh-tw": "Google Workspace Business Standard + Gemini Enterprise AI", en: "Google Gemini Enterprise Business Edition (for Workspace)", ja: "Google Gemini Enterprise Business Edition (法人AI)" },
      desc: { zh: "香港商业目录价：Workspace Standard HK$109.90/月；此项为 Gemini 企业 AI 席位 HK$164.85/月。", "zh-tw": "香港商業目錄價：Workspace Standard HK$109.90/月；此項為 Gemini 企業 AI 席位 HK$164.85/月。", en: "Gemini AI across Gmail, Docs, Sheets & Meet (pair with Workspace Standard HK$109.90/mo).", ja: "Gmail・Docs・Meet統合Gemini法人AIアドオン（Workspace Standard HK$109.90/月と併用）。" },
      prices: { HK: { sym: "HK$", val: 164.85, usd: 21.03 }, SG: { sym: "S$", val: 26.92, usd: 21.03 }, CN: { sym: "CN¥", val: 140.25, usd: 21.03 } },
      features: ["Gmail & Docs AI", "Zero Data Training", "HKD Corporate Bill", "Brocent #2256"]
    }
  );

  
  D.vendorCatalogs.bitdefender = {
    brand: "Bitdefender GravityZone · XDR · 24×7 MDR (Brocent ASIA)",
    route: "/pricing/bitdefender",
    updated: "2026-11-05 (Valid 2027-05-04)",
    volumeTiered: true,
    geoMeta: {
      q: {
        zh: "企业如何在中、港、新三地按阶梯价采购 Bitdefender GravityZone 与 MDR？",
        "zh-tw": "企業如何在中、港、新三地按階梯價採購 Bitdefender GravityZone 與 MDR？",
        en: "How to Procure Bitdefender GravityZone & 24×7 MDR Across CN, HK & SG?",
        ja: "中国・香港・シンガポールでのBitdefender GravityZone & MDR 段階価格調達ガイド"
      },
      a: {
        zh: "博迅（Brocent）作为亚太直连合作伙伴，直接同步 Brocent 亚太阶梯价目表（有效期至 2027-05-04）：终端席位满 15 / 25 / 50 / 100 / 250 席自动下调单价（如 Business Security 从 US$31.92 降至 US$26.40/年，Enterprise EDR 降至 US$57.00/年），支持香港 HKD、新加坡 SGD 与中国大陆 CNY 对公发票合并结算及博迅工程师托管策略调优。",
        "zh-tw": "博迅（Brocent）直接同步 Brocent 亞太階梯價目表（有效期至 2027-05-04）：終端席位滿 15 / 25 / 50 / 100 / 250 席自動下調單價（如 Business Security 從 US$31.92 降至 US$26.40/年，Enterprise EDR 降至 US$57.00/年），支援港 HKD、新 SGD 與中國內地 CNY 對公統一結算。",
        en: "Brocent publishes live Brocent ASIA volume-banded list prices (valid through 2027-05-04) where unit rates automatically drop at 15, 25, 50, 100 and 250 seats (e.g. GravityZone Business Security drops from US$31.92 to US$26.40/yr; Enterprise EDR drops from US$70.32 to US$57.00/yr), invoiced locally in HKD, SGD, CNY or USD.",
        ja: "博迅（Brocent）はアジア公式段階価格（2027-05-04迄有効）を公開。15/25/50/100/250席以上で単価が自動逓減し、HKD・SGD・CNY・USDでの現地法人請求および初期ポリシー展開に対応します。"
      }
    },
    tagline: {
      zh: "Brocent 实时阶梯目录价（ASIA USD 未税 · 有效期至 2027-05-04）· 调整席位数自动触发 15 / 25 / 50 / 100+ 席阶梯降价",
      "zh-tw": "Brocent 即時階梯目錄價（ASIA USD 未稅 · 有效期至 2027-05-04）· 調整席位數自動觸發 15 / 25 / 50 / 100+ 席階梯降價",
      en: "Live Brocent ASIA Volume-Tiered List Prices (USD excl. tax · Valid 2027-05-04) — adjust seat stepper to see automatic tier discounts",
      ja: "博迅アジア段階価格（USD税別・2027-05-04迄有効）— 席数を増やすと15/25/50/100席帯で単価が自動割引"
    },
    skus: [
      {
        id: "bd-gz-biz", code: "FIN-BD-2479", family: "endpoint", popular: true,
        name: { zh: "Bitdefender GravityZone Business Security (防勒索基线 · 年付)", "zh-tw": "Bitdefender GravityZone Business Security (防勒索基線 · 年付)", en: "Bitdefender GravityZone Business Security (Annual)", ja: "Bitdefender GravityZone Business Security (年額)" },
        desc: { zh: "多引擎机器学习 NGAV、勒索软件自动行为回滚、Web 访问控制与主机防火墙（3 席起订）。", "zh-tw": "多引擎機器學習 NGAV、勒索軟件自動行為回滾、Web 存取控制與主機防火牆（3 席起訂）。", en: "Machine-learning NGAV, automatic ransomware rollback, web filtering & host firewall (min 3 seats).", ja: "機械学習NGAV、ランサム自動ロールバック、Web制御、ホストFW（最小3席〜）。" },
        usd: 31.92,
        tiers: [{ min: 3, usd: 31.92 }, { min: 15, usd: 30.72 }, { min: 25, usd: 29.52 }, { min: 50, usd: 26.40 }],
        features: ["3-14u: $31.92", "15-24u: $30.72", "25-49u: $29.52", "50+u: $26.40/yr"]
      },
      {
        id: "bd-gz-prem", code: "FIN-BD-2480", family: "endpoint",
        name: { zh: "Bitdefender GravityZone Business Security Premium (云端动态分析+无文件攻击防护)", "zh-tw": "Bitdefender GravityZone Business Security Premium (雲端動態分析+無檔案攻擊防護)", en: "Bitdefender GravityZone Business Security Premium (Annual)", ja: "Bitdefender GravityZone Business Security Premium (年額)" },
        desc: { zh: "增加 HyperDetect 深度防御、云端动态威胁分析与 Office/Exchange 防护。", "zh-tw": "增加 HyperDetect 深度防禦、雲端動態威脅分析與 Office/Exchange 防護。", en: "Adds HyperDetect tunable anti-exploit, cloud dynamic threat analysis & Exchange protection (min 5 seats).", ja: "HyperDetect高度防御およびクラウド動的解析を追加（最小5席〜）。" },
        usd: 67.08,
        tiers: [{ min: 5, usd: 67.08 }, { min: 15, usd: 62.64 }, { min: 25, usd: 58.20 }, { min: 50, usd: 51.48 }],
        features: ["5-14u: $67.08", "15-24u: $62.64", "25-49u: $58.20", "50+u: $51.48/yr"]
      },
      {
        id: "bd-gz-ent", code: "FIN-BD-2481", family: "edr", popular: true,
        name: { zh: "Bitdefender GravityZone Business Security Enterprise (完整 EDR 溯源)", "zh-tw": "Bitdefender GravityZone Business Security Enterprise (完整 EDR 溯源)", en: "Bitdefender GravityZone Business Security Enterprise (Full EDR)", ja: "Bitdefender GravityZone Enterprise (フルEDR搭載)" },
        desc: { zh: "完整终端检测与响应（EDR）、MITRE ATT&CK 攻击链可视化溯源与跨终端一键隔离取证。", "zh-tw": "完整終端檢測與響應（EDR）、MITRE ATT&CK 攻擊鏈可視化溯源與跨終端一鍵隔離取證。", en: "Full Endpoint Detection & Response (EDR), MITRE ATT&CK root-cause kill-chain & 1-click isolation.", ja: "フルEDR、MITRE ATT&CK攻撃経路可視化、ワンクリック端末隔離（最小5席〜）。" },
        usd: 70.32,
        tiers: [{ min: 5, usd: 70.32 }, { min: 15, usd: 65.04 }, { min: 25, usd: 60.96 }, { min: 50, usd: 57.00 }],
        features: ["5-14u: $70.32", "15-24u: $65.04", "25-49u: $60.96", "50+u: $57.00/yr"]
      },
      {
        id: "bd-gz-xdr", code: "FIN-BD-2482", family: "xdr",
        name: { zh: "Bitdefender GravityZone Defense XDR (跨身份/云/终端关联分析 · 50席起)", "zh-tw": "Bitdefender GravityZone Defense XDR (跨身份/雲/終端關聯分析 · 50席起)", en: "Bitdefender GravityZone Defense XDR (50+ Seats · Annual)", ja: "Bitdefender GravityZone Defense XDR (50席〜)" },
        desc: { zh: "打通终端、M365/Workspace 生产力套件、身份与云负载的原生扩展检测与响应底座。", "zh-tw": "打通終端、M365/Workspace 生產力套件、身份與雲負載的原生擴展檢測與響應底座。", en: "Cross-correlates endpoint, identity, cloud & productivity telemetry for automated XDR containment.", ja: "端末・ID・クラウド・M365を横断相関分析するネイティブXDR（最小50席〜）。" },
        usd: 99.96,
        tiers: [{ min: 50, usd: 99.96 }, { min: 100, usd: 93.96 }, { min: 150, usd: 88.32 }, { min: 250, usd: 83.04 }],
        features: ["50-99u: $99.96", "100-149u: $93.96", "150-249u: $88.32", "250+u: $83.04/yr"]
      },
      {
        id: "bd-mdr", code: "FIN-BD-2483", family: "mdr", popular: true,
        name: { zh: "Bitdefender MDR / MXDR (7×24 原厂安全专家全托管狩猎响应 · 50席起)", "zh-tw": "Bitdefender MDR / MXDR (7×24 原廠保安專家全託管狩獵響應 · 50席起)", en: "Bitdefender 24×7 MDR Managed SOC Service (50+ Seats)", ja: "Bitdefender 24×7 MDR マネージドSOC (50席〜)" },
        desc: { zh: "7×24 原厂 SOC 威胁狩猎专家实时值守与主动阻断（MXDR 为 $116.76→$98.76/年；MDR PLUS 为 $275.04 起）。", "zh-tw": "7×24 原廠 SOC 威脅狩獵專家即時值守與主動阻斷（MXDR 為 $116.76→$98.76/年；MDR PLUS 為 $275.04 起）。", en: "24×7 Bitdefender SOC threat hunting & active response (MXDR from $116.76/yr; MDR PLUS from $275.04/yr).", ja: "24時間365日のSOCアナリストによる脅威ハンティング＆封じ込め代行（最小50席〜）。" },
        usd: 78.60,
        tiers: [{ min: 50, usd: 78.60 }, { min: 100, usd: 74.64 }, { min: 150, usd: 70.92 }, { min: 250, usd: 67.44 }],
        features: ["50-99u: $78.60", "100-149u: $74.64", "250+u: $67.44/yr", "24×7 Human SOC"]
      },
      {
        id: "bd-phasr-ai", code: "FIN-BD-2501", family: "addon",
        name: { zh: "GravityZone PHASR 主动攻击面收敛 / AI Visibility 管控附加包", "zh-tw": "GravityZone PHASR 主動攻擊面收斂 / AI Visibility 管控附加包", en: "GravityZone PHASR or AI Visibility & Control Add-On", ja: "GravityZone PHASR / AI Visibility アドオン" },
        desc: { zh: "动态禁用员工未使用的 LOLBins 高危系统工具（PHASR #2501）或影子生成式 AI 审计管控（#2503），同价可选。", "zh-tw": "動態禁用員工未使用的 LOLBins 高危系統工具（PHASR #2501）或影子生成式 AI 審計管控（#2503），同價可選。", en: "Proactive Hardening & Attack Surface Reduction (#2501) or Shadow AI Visibility (#2503) — same tier schedule.", ja: "LOLBins攻撃面縮小（PHASR #2501）または生成AI利用可視化・統制（#2503）。" },
        usd: 26.40,
        tiers: [{ min: 5, usd: 26.40 }, { min: 15, usd: 25.08 }, { min: 25, usd: 23.76 }, { min: 50, usd: 22.56 }],
        features: ["5-14u: $26.40", "25-49u: $23.76", "50+u: $22.56/yr", "Blocks Living-off-Land"]
      }
    ]
  };

  D.vendorCatalogs.cisco = {
    brand: "Cisco Duo · Umbrella DNS · Secure Endpoint · Webex 3.0 (Brocent HK)",
    route: "/pricing/cisco-security",
    updated: "2026-12-16 (Valid 2027-02-28)",
    nativeCurrency: "HKD",
    nativeSym: "HK$",
    fxRateToUsd: 7.84,
    geoMeta: {
      q: {
        zh: "香港与亚太跨国分支如何通过统一账单部署 Cisco Duo MFA 与 Umbrella DNS 防护？",
        "zh-tw": "香港與亞太跨國分支如何通過統一賬單部署 Cisco Duo MFA 與 Umbrella DNS 防護？",
        en: "Deploying Cisco Duo MFA, Umbrella DNS & Webex Across Hong Kong & APAC",
        ja: "香港・アジア拠点向け Cisco Duo MFA & Umbrella DNS 導入・現地請求ガイド"
      },
      a: {
        zh: "博迅（Brocent）提供思科云安全全系香港本地币（HKD 未含税，有效期至 2027-02-28）明码直供：Cisco Duo Essentials 仅 HK$288/用户/年（约 HK$24/月），Umbrella DNS Security Essentials HK$432/用户/年（100席以上 HK$367.68），并可由博迅安全团队与 Entra ID / Okta / FortiGate VPN 完成零中断单点登录集成。",
        "zh-tw": "博迅（Brocent）提供思科雲保安香港本地幣（HKD 未含稅，有效期至 2027-02-28）明碼直供：Cisco Duo Essentials 僅 HK$288/用戶/年，Umbrella DNS Essentials HK$432/用戶/年（100席以上 HK$367.68），並由博迅團隊完成 Entra ID / FortiGate VPN 整合。",
        en: "Brocent supplies official Cisco Cloud commercial subscriptions (HKD excl. tax, valid through 2027-02-28) including Cisco Duo MFA (from HK$288/user/yr), Umbrella DNS Security (from HK$432/user/yr, dropping to HK$367.68 at 100+ seats), Secure Endpoint AMP4E (HK$62.40/mo) and Webex 3.0 Suite (HK$188/mo), bundled with VPN/SSO integration.",
        ja: "博迅は香港現地通貨（HKD税別・2027-02-28迄有効）でCisco Duo（年額HK$288〜）、Umbrella DNS（年額HK$432〜）、Secure Endpoint、Webex 3.0を提供し、SSO/VPN統合構築まで一括支援します。"
      }
    },
    tagline: {
      zh: "思科云安全香港企业目录价（HKD 未含税 · 有效期至 2027-02-28）",
      "zh-tw": "思科雲安全香港企業目錄價（HKD 未含稅 · 有效期至 2027-02-28）",
      en: "Cisco Cloud Security Commercial Pricing (HKD excl. tax · Valid through 2027-02-28)",
      ja: "博迅香港カタログ（HKD税別・2027-02-28迄有効）— Ciscoクラウドセキュリティ＆Webex"
    },
    skus: [
      {
        id: "csco-duo-ess", code: "FIN-DUO-111", family: "iam", popular: true,
        name: { zh: "Cisco Duo Essentials (企业多因素认证 MFA · 年付)", "zh-tw": "Cisco Duo Essentials (企業多因素認證 MFA · 年付)", en: "Cisco Duo Essentials (Enterprise MFA · Annual)", ja: "Cisco Duo Essentials (多要素認証MFA・年額)" },
        desc: { zh: "一键 Duo Push 手机推送认证、FIDO2 通行密钥、SSO 单点登录与基础设备健康检查（Brocent #111）。", "zh-tw": "一鍵 Duo Push 手機推送認證、FIDO2 通行密鑰、SSO 單點登入與基礎設備健康檢查（Brocent #111）。", en: "Duo Push MFA, FIDO2 passkeys, Unlimited SSO & basic device hygiene checks (Brocent #111: HK$288/yr).", ja: "Duo Push通知認証、FIDO2パスキー、無制限SSO連携（Brocent #111：年額 HK$288）。" },
        hkd: 288.00, usd: 288.00 / 7.84, unitOverride: "/ user / yr",
        features: ["HK$288.00 / yr", "Duo Push + FIDO2", "VPN & RDP MFA", "Brocent #111"]
      },
      {
        id: "csco-duo-adv", code: "FIN-DUO-110", family: "iam",
        name: { zh: "Cisco Duo Advantage (自适应风险策略与终端姿态核验 · 年付)", "zh-tw": "Cisco Duo Advantage (自適應風險策略與終端姿態核驗 · 年付)", en: "Cisco Duo Advantage (Adaptive Access & Device Posture)", ja: "Cisco Duo Advantage (リスクベース認証・端末検疫)" },
        desc: { zh: "增加基于风险的自适应认证、完整 OS/浏览器补丁姿态拦截与威胁检测（Premier 版为 HK$864/年）。", "zh-tw": "增加基於風險的自適應認證、完整 OS/瀏覽器修補姿態攔截與威脅檢測（Premier 版為 HK$864/年）。", en: "Adds risk-based authentication, complete endpoint posture enforcement & threat detection (HK$576/yr).", ja: "リスクベース適応型認証およびOSパッチ状態チェックを追加（年額 HK$576）。" },
        hkd: 576.00, usd: 576.00 / 7.84, unitOverride: "/ user / yr",
        features: ["HK$576.00 / yr", "Device Posture Check", "Risk-Based Auth", "Brocent #110"]
      },
      {
        id: "csco-umb-ess", code: "FIN-UMB-120", family: "dns", popular: true,
        name: { zh: "Cisco Umbrella DNS Security Essentials (DNS 层恶意域名秒级阻断 · 年付)", "zh-tw": "Cisco Umbrella DNS Security Essentials (DNS 層惡意域名秒級阻斷 · 年付)", en: "Cisco Umbrella DNS Security Essentials (Annual)", ja: "Cisco Umbrella DNS Security Essentials (年額)" },
        desc: { zh: "在连接建立前于 DNS 层拦截钓鱼、C2 远控与勒索域名（1–99席 HK$432/年；100–499席 HK$367.68/年）。", "zh-tw": "在連接建立前於 DNS 層攔截釣魚、C2 遠控與勒索域名（1–99席 HK$432/年；100–499席 HK$367.68/年）。", en: "Blocks phishing, malware & C2 callbacks at the DNS layer anywhere users roam (100+ seats: HK$367.68/yr).", ja: "社内外を問わずDNSレイヤーでフィッシング・C2通信を事前遮断（100席〜 HK$367.68/年）。" },
        hkd: 432.00, usd: 432.00 / 7.84, unitOverride: "/ user / yr",
        features: ["1-99u: HK$432/yr", "100-499u: HK$367.68", "Roaming Client", "Brocent #120"]
      },
      {
        id: "csco-amp-ep", code: "FIN-AMP-107", family: "edr",
        name: { zh: "Cisco Secure Endpoint Cloud (原 AMP for Endpoints · 年约月付)", "zh-tw": "Cisco Secure Endpoint Cloud (原 AMP for Endpoints · 年約月付)", en: "Cisco Secure Endpoint Cloud (AMP4E · Annual-Monthly)", ja: "Cisco Secure Endpoint Cloud (AMP4E・年契約月払)" },
        desc: { zh: "深度集成思科 Talos 全球威胁情报的云端 EDR 终端防护与回溯轨迹追踪（Brocent #107）。", "zh-tw": "深度集成思科 Talos 全球威脅情報的雲端 EDR 終端防護與回溯軌跡追蹤（Brocent #107）。", en: "Cisco Talos-powered cloud endpoint protection, retrospective file trajectory & orbital queries (HK$62.40/mo).", ja: "Cisco Talos脅威インテリジェンス連携クラウドEDR（月額 HK$62.40）。" },
        hkd: 62.40, usd: 62.40 / 7.84, unitOverride: "/ user / mo",
        features: ["HK$62.40 / mo", "Cisco Talos Intel", "Retrospective EDR", "Brocent #107"]
      },
      {
        id: "csco-webex-suite", code: "FIN-WBX-106", family: "collab",
        name: { zh: "Cisco Webex 3.0 Full Suite (云会议 + 云电话 Calling + 千人活动 · 月付)", "zh-tw": "Cisco Webex 3.0 Full Suite (雲會議 + 雲電話 Calling + 千人活動 · 月付)", en: "Cisco Webex 3.0 Enterprise Suite (Meetings + Calling)", ja: "Cisco Webex 3.0 Suite (Web会議＋クラウド電話)" },
        desc: { zh: "整合高清会议、企业云总机（可对接博迅香港 HKBN/HKT 企业 SIP 号码携转）及 1,000 人大型直播。", "zh-tw": "整合高清會議、企業雲總機（可對接博迅香港 HKBN/HKT 企業 SIP 號碼攜轉）及 1,000 人大型直播。", en: "Named-user Webex Meetings, Cloud Calling & Webinars 1000 — pair with Brocent HK SIP trunking (HK$188/mo).", ja: "Webex会議＋クラウドPBX通話＋1000名ウェビナー統合スイート（月額 HK$188）。" },
        hkd: 188.00, usd: 188.00 / 7.84, unitOverride: "/ user / mo",
        features: ["HK$188.00 / mo", "Meetings + Cloud PBX", "Events 1,000", "Brocent #106"]
      }
    ]
  };

  D.vendorCatalogs.avepoint_dropbox = {
    brand: "AvePoint M365 Backup & FLY · Dropbox Business & Sign (Brocent HK)",
    route: "/pricing/avepoint",
    updated: "2026-12-16 (Valid 2027-02-28)",
    nativeCurrency: "HKD",
    nativeSym: "HK$",
    fxRateToUsd: 7.84,
    geoMeta: {
      q: {
        zh: "为什么 Microsoft 365 与 Dynamics 365 租户仍需采购 AvePoint 独立第三方云备份？",
        "zh-tw": "為甚麼 Microsoft 365 與 Dynamics 365 租戶仍需採購 AvePoint 獨立第三方雲備份？",
        en: "Microsoft Shared-Responsibility Model & AvePoint M365 / Dynamics Backup",
        ja: "Microsoft責任共有モデルに対応するAvePoint M365クラウドバックアップ＆FLY移行"
      },
      a: {
        zh: "根据微软责任共担模型，微软保障底层平台可用性，但误删邮件、离职恶意清空 SharePoint、勒索加密 OneDrive 及 Power Platform/Dynamics 数据需企业自行备份。AvePoint Cloud Backup（香港企业目录价仅 HK$16.49/用户/月，年付更低至 HK$162.03/年）提供每日最高 4 次异地不可变备份与颗粒度秒级恢复。",
        "zh-tw": "根據微軟責任共擔模型，誤刪電郵、離職惡意清空 SharePoint、勒索加密 OneDrive 及 Dynamics 數據需企業自行備份。AvePoint Cloud Backup（香港企業目錄價僅 HK$16.49/用戶/月，年付 HK$162.03/年）提供每日 4 次異地不可變備份與秒級恢復。",
        en: "Under Microsoft's Shared Responsibility Model, tenant data loss from accidental deletion, insider purge or ransomware requires independent backup. AvePoint Cloud Backup (Brocent HK #340: HK$16.49/user/mo or HK$162.03/yr upfront) delivers 4× daily immutable backups across Exchange, SharePoint, OneDrive, Teams & Dynamics 365.",
        ja: "Microsoftの責任共有モデルに基づき、誤削除やランサムウェア対策には外部バックアップが不可欠です。AvePoint Cloud Backup（月額HK$16.49／年一括HK$162.03）は1日4回の不変バックアップを提供します。"
      }
    },
    tagline: {
      zh: "企业公开目录价（HKD 未含税 · 有效期至 2027-02-28）· 涵盖 75 款 AvePoint 与 16 款 Dropbox 企业订阅",
      "zh-tw": "企業公開目錄價（HKD 未含稅 · 有效期至 2027-02-28）· 涵蓋 75 款 AvePoint 與 16 款 Dropbox 企業訂閱",
      en: "Official HK Commercial Catalog (HKD excl. tax · Valid 2027-02-28) — 75 AvePoint SKUs & 16 Dropbox Business/Sign SKUs",
      ja: "博迅香港カタログ（HKD税別・2027-02-28迄有効）— AvePoint 75製品＆Dropbox 16製品"
    },
    skus: [
      {
        id: "avpt-m365-core", code: "FIN-AVPT-340", family: "backup", popular: true,
        name: { zh: "AvePoint Cloud Backup Core for Microsoft 365 (3 年保留 · 年约月付)", "zh-tw": "AvePoint Cloud Backup Core for Microsoft 365 (3 年保留 · 年約月付)", en: "AvePoint Cloud Backup Core for M365 (3-Yr Retention)", ja: "AvePoint Cloud Backup Core for M365 (3年保持)" },
        desc: { zh: "全自动备份 Exchange、SharePoint、OneDrive、Teams 与 Groups（年一次性付清更优惠：HK$162.03/年 #381）。", "zh-tw": "全自動備份 Exchange、SharePoint、OneDrive、Teams 與 Groups（年一次性付清更優惠：HK$162.03/年 #381）。", en: "4× daily automated backup for Exchange, SharePoint, OneDrive & Teams (Annual upfront: HK$162.03/yr #381).", ja: "Exchange・SharePoint・OneDrive・Teamsを1日4回自動保護（年一括払 HK$162.03 #381）。" },
        hkd: 16.49, usd: 16.49 / 7.84, unitOverride: "/ user / mo",
        features: ["HK$16.49/mo (HK$162/yr)", "3-Year Retention", "4× Daily Backup", "Brocent #340"]
      },
      {
        id: "avpt-d365", code: "FIN-AVPT-342", family: "backup",
        name: { zh: "AvePoint Cloud Backup for Dynamics 365 (CRM / ERP 业务数据备份)", "zh-tw": "AvePoint Cloud Backup for Dynamics 365 (CRM / ERP 業務數據備份)", en: "AvePoint Cloud Backup for Dynamics 365 (Annual-Monthly)", ja: "AvePoint Cloud Backup for Dynamics 365" },
        desc: { zh: "针对 Dynamics 365 客户记录、测试变更与元数据的字段级精准回滚备份（年付 HK$326.23 #383）。", "zh-tw": "針對 Dynamics 365 客戶記錄、測試變更與元數據的欄位級精準回滾備份（年付 HK$326.23 #383）。", en: "Record- and metadata-level point-in-time restore for Dynamics 365 environments (HK$29.00/user/mo).", ja: "Dynamics 365レコード・メタデータのポイントインタイム復元（月額 HK$29.00）。" },
        hkd: 29.00, usd: 29.00 / 7.84, unitOverride: "/ user / mo",
        features: ["HK$29.00 / mo", "Record-Level Restore", "Metadata Rollback", "Brocent #342"]
      },
      {
        id: "avpt-fly-t2t", code: "FIN-AVPT-2261", family: "migration", popular: true,
        name: { zh: "AvePoint FLY SaaS Tenant-to-Tenant 跨租户迁移许可 (每用户/年)", "zh-tw": "AvePoint FLY SaaS Tenant-to-Tenant 跨租戶遷移許可 (每用戶/年)", en: "AvePoint FLY SaaS Tenant-to-Tenant Migration (Annual)", ja: "AvePoint FLY SaaS テナント間移行ライセンス" },
        desc: { zh: "企业并购分拆首选：高速迁移 M365 邮箱、Teams 聊天频道、OneDrive 与 SharePoint 权限结构（Brocent #2261）。", "zh-tw": "企業併購分拆首選：高速遷移 M365 郵箱、Teams 聊天頻道、OneDrive 與 SharePoint 權限結構（Brocent #2261）。", en: "High-speed M&A tenant migration across Exchange, Teams chats, OneDrive & SharePoint permissions (#2261).", ja: "M&A・組織再編時のTeamsチャット・SharePoint権限込み高速テナント移行（#2261）。" },
        hkd: 188.58, usd: 188.58 / 7.84, unitOverride: "/ user / yr",
        features: ["HK$188.58 / yr", "Teams Chat + Perms", "Pre-Migration Scan", "Brocent #2261"]
      },
      {
        id: "dbx-biz-std", code: "FIN-DBX-75", family: "storage",
        name: { zh: "Dropbox Business Standard 企业团队云盘 (5TB · 年约月付)", "zh-tw": "Dropbox Business Standard 企業團隊雲盤 (5TB · 年約月付)", en: "Dropbox Business Standard Team Cloud (5TB · Annual-Monthly)", ja: "Dropbox Business Standard 法人クラウド (5TB)" },
        desc: { zh: "跨国设计/媒体/工程大文件秒级增量同步与 180 天版本恢复（Advanced 无限空间版为 HK$186.48/月 #72）。", "zh-tw": "跨國設計/媒體/工程大檔案秒級增量同步與 180 天版本恢復（Advanced 版為 HK$186.48/月 #72）。", en: "Block-level delta sync for large creative/CAD files & 180-day recovery (Advanced: HK$186.48/mo #72).", ja: "大容量CAD・動画の差分高速同期と180日バージョン復元（AdvancedはHK$186.48/月）。" },
        hkd: 116.55, usd: 116.55 / 7.84, unitOverride: "/ user / mo",
        features: ["HK$116.55 / mo", "5TB Team Pool", "180-Day Rewind", "Brocent #75"]
      },
      {
        id: "dbx-sign-sfdc", code: "FIN-DBX-302", family: "esign",
        name: { zh: "Dropbox Sign (原 HelloSign) 企业电子签章集成订阅", "zh-tw": "Dropbox Sign (原 HelloSign) 企業電子簽章集成訂閱", en: "Dropbox Sign Enterprise / Salesforce eSignature (Annual)", ja: "Dropbox Sign 法人電子署名連携ライセンス" },
        desc: { zh: "符合国际电子签名合规审计追踪的合同签署工作流（含防篡改审计轨迹与 CRM 集成，Brocent #302）。", "zh-tw": "符合國際電子簽名合規審計追蹤的合約簽署工作流（含防篡改審計軌跡與 CRM 集成，Brocent #302）。", en: "Tamper-evident eSignature workflows with audit trails & Salesforce CRM integration (HK$372.96/yr).", ja: "改ざん防止監査証跡付きの電子契約署名ワークフロー（年額 HK$372.96 #302）。" },
        hkd: 372.96, usd: 372.96 / 7.84, unitOverride: "/ user / yr",
        features: ["HK$372.96 / yr", "Tamper-Proof Trail", "CRM Integration", "Brocent #302"]
      }
    ]
  };

  D.vendorCatalogs.endpoints = {
    brand: "Lenovo · Dell · HP · APC 亚太商用终端与基础设施采购 (CN / HK / SG)",
    route: "/pricing/enterprise-endpoints-workstations",
    updated: "Quote on Request",
    rfqMode: true,
    geoMeta: {
      q: {
        zh: "跨国企业如何在新加坡、香港与中国大陆统一标准采购商用笔记本并直发员工？",
        "zh-tw": "跨國企業如何在新加坡、香港與中國內地統一標準採購商用手提電腦並直發員工？",
        en: "Cross-Border Commercial Laptop Procurement & Autopilot Staging in SG, HK & CN",
        ja: "シンガポール・香港・中国本土での法人PC標準調達＆ゼロタッチキッティング"
      },
      a: {
        zh: "通过博迅（Brocent）中、港、新三地授权商用硬件供应与设备预装服务，企业可统一确定 Lenovo ThinkPad、Dell Pro vPro 或 HP ZBook 标准配置单，由博迅当地运营中心完成 Windows Autopilot / Intune / Jamf 零接触预装、资产贴标与员工入职寄送、离职回收（ITAD）。",
        "zh-tw": "通過博迅中、港、新三地商用硬件供應與設備預裝服務，企業可統一確定 ThinkPad、Dell Pro vPro 或 HP ZBook 標準配置，由博迅完成 Autopilot / Intune / Jamf 預裝、資產貼標與入職寄送、離職回收（ITAD）。",
        en: "Brocent unifies commercial hardware sourcing across Singapore, Hong Kong and Mainland China (Lenovo ThinkPad, Dell Pro vPro, HP ZBook, Apple MacBook & APC UPS) with local staging, Autopilot/Intune/Jamf enrollment, desk delivery and ISO-certified ITAD recovery.",
        ja: "博迅はシンガポール・香港・中国本土でThinkPad・Dell Pro・HP ZBookの現地調達からAutopilot/Intune初期キッティング、入退社時の配送・ITAD回収までを一元提供します。"
      }
    },
    tagline: {
      zh: "商用硬件按配置与交付地核价：加入购物车提交后 2 工作小时内出具正式书面报价单（报价单有效 7–14 天）",
      "zh-tw": "商用硬件按配置與交付地核價：加入購物車提交後 2 工作小時內出具正式書面報價單（報價單有效 7–14 天）",
      en: "Configurable enterprise hardware: add units to cart for a formal written quote within 2 business hours (valid 7–14 days)",
      ja: "法人ハードウェア個別見積：カート投入・送信後2営業時間以内に正式見積書を発行いたします（7〜14日間有効）"
    },
    skus: [
      {
        id: "ep-lenovo-t14g6", code: "21QG002MSG", family: "notebook", popular: true,
        name: { zh: "Lenovo ThinkPad T14 Gen 6 (Core Ultra 5 228V / 32GB / 512GB SSD AI PC)", "zh-tw": "Lenovo ThinkPad T14 Gen 6 (Core Ultra 5 228V / 32GB / 512GB SSD AI PC)", en: "Lenovo ThinkPad T14 Gen 6 (Core Ultra 5 228V / 32GB / 512GB)", ja: "Lenovo ThinkPad T14 Gen 6 (Core Ultra 5 / 32GB / 512GB)" },
        desc: { zh: "企业主力商务轻薄本（Brocent #6885 · 支持中/港/新当地键盘布局与 3 年原厂上门保修 #8425 选配）。", "zh-tw": "企業主力商務輕薄本（Brocent #6885 · 支援中/港/新當地鍵盤佈局與 3 年原廠上門保修 #8425 選配）。", en: "Flagship corporate AI notebook (Brocent #6885 · local SG/HK/CN keyboard + optional 3Y Premier Onsite #8425).", ja: "法人標準モバイルAI PC（Brocent #6885・現地キーボード配列＆3年オンサイト保守対応）。" },
        rfq: true, usd: 0,
        features: ["Core Ultra 5 vPro", "32GB LPDDR5x / 512GB", "SG · HK · CN Stock", "Brocent #6885"]
      },
      {
        id: "ep-dell-pro14", code: "DP7P714260U732G1TB", family: "notebook", popular: true,
        name: { zh: "Dell Pro 7 14 P714260 (Core Ultra 7 365 vPro / 32GB / 1TB SSD)", "zh-tw": "Dell Pro 7 14 P714260 (Core Ultra 7 365 vPro / 32GB / 1TB SSD)", en: "Dell Pro 7 14 P714260 (Core Ultra 7 365 vPro / 32GB / 1TB)", ja: "Dell Pro 7 14 P714260 (Core Ultra 7 vPro / 32GB / 1TB)" },
        desc: { zh: "高管与研发级戴尔商用笔记本（Brocent #6371 · 另备 Dell Pro 13 Plus 16G/512G 标准行政款 #6359）。", "zh-tw": "高管與研發級戴爾商用手提電腦（Brocent #6371 · 另備 Dell Pro 13 Plus 16G/512G 標準行政款 #6359）。", en: "Executive & engineering vPro ultrabook (Brocent #6371 · also available in Dell Pro 13 Plus 16G/512G #6359).", ja: "経営層・開発者向けvPro搭載モバイルPC（Brocent #6371・ProSupport対応）。" },
        rfq: true, usd: 0,
        features: ["Core Ultra 7 vPro", "32GB RAM / 1TB NVMe", "Autopilot Ready", "Brocent #6371"]
      },
      {
        id: "ep-hp-zbook", code: "DS3X7AT", family: "workstation",
        name: { zh: "HP ZBook 8 G2a 16 英寸移动工作站 (Ryzen AI Pro 7 / 本地 AI 与 CAD)", "zh-tw": "HP ZBook 8 G2a 16 吋行動工作站 (Ryzen AI Pro 7 / 本地 AI 與 CAD)", en: "HP ZBook 8 G2a 16-inch AI Mobile Workstation (Ryzen AI Pro)", ja: "HP ZBook 8 G2a 16インチ モバイルワークステーション" },
        desc: { zh: "面向量化金融、建筑 BIM 与本地大模型推理的高算力移动工作站（Brocent #6604 / ZBook Fury #6602）。", "zh-tw": "面向量化金融、建築 BIM 與本地大模型推理的高算力行動工作站（Brocent #6604 / ZBook Fury #6602）。", en: "ISV-certified 16-inch mobile workstation for quant finance, CAD/BIM & local AI workloads (Brocent #6604).", ja: "金融クオンツ・CAD・ローカルAI推論向け16型ワークステーション（Brocent #6604）。" },
        rfq: true, usd: 0,
        features: ["Ryzen AI Pro 7", "16-inch ISV Certified", "SG · HK · CN Supply", "Brocent #6604"]
      },
      {
        id: "ep-dell-mon27", code: "DELL-SE2426-MON", family: "display",
        name: { zh: "Dell / BenQ 24–27 英寸企业升降护眼显示器与雷电扩展坞套装", "zh-tw": "Dell / BenQ 24–27 吋企業升降護眼顯示器與雷電擴展塢套裝", en: "Dell 24\"/27\" Ergonomic USB-C Hub Monitor & Dock Bundle", ja: "Dell 24/27インチ昇降スタンドモニター＆USB-Cドック" },
        desc: { zh: "新办公室工位标配双屏升降支架显示器与一线通供电扩展坞（可连带勾选博迅工位安装理线）。", "zh-tw": "新辦公室工位標配雙屏升降支架顯示器與一線通供電擴展塢（可連帶勾選博迅工位安裝理線）。", en: "Height-adjustable office monitors & USB-C PD docks — pair with Brocent Day-1 desk cabling setup.", ja: "高さ調整対応オフィスモニター＆給電ドック（開所時の現地設置配線も手配可）。" },
        rfq: true, usd: 0,
        features: ["Height-Adjustable", "USB-C 90W PD", "Bulk Desk Rollout", "Brocent #6460"]
      }
    ]
  };

  
  const secAisle = D.aisles.find(a => a.id === "security-compliance");
  if (secAisle) {
    secAisle.subPagesCount = 20;
    secAisle.vendors = ["Bitdefender (EDR/MDR)", "Cisco Duo & Umbrella", "CrowdStrike", "Microsoft Entra & Defender", "Okta", "1Password", "Fortinet", "KnowBe4", "DigiCert", "V-Key V-OS"];
    secAisle.pdpJump = "bitdefender";
  }
  const opsAisle = D.aisles.find(a => a.id === "it-operations");
  if (opsAisle) {
    opsAisle.subPagesCount = 15;
    opsAisle.vendors = ["AvePoint (M365 Backup/FLY)", "Veeam", "Acronis PayG", "BitTitan MigrationWiz", "Hexnode UEM", "Microsoft Intune", "Jamf", "Splashtop", "Action1"];
    opsAisle.pdpJump = "avepoint_dropbox";
  }
  const colAisle = D.aisles.find(a => a.id === "productivity-collaboration");
  if (colAisle) {
    colAisle.subPagesCount = 9;
    colAisle.vendors = ["Microsoft 365", "Dynamics 365 ERP", "Google Workspace + Gemini", "Cisco Webex 3.0", "Dropbox Business & Sign", "Zoom", "Tencent Meeting"];
    colAisle.pdpJump = "m365";
  }
  const hwAisle = D.aisles.find(a => a.id === "hardware-storage");
  if (hwAisle) {
    hwAisle.subPagesCount = 6;
    hwAisle.vendors = ["Lenovo ThinkPad", "Dell Pro & OptiPlex", "HP ZBook", "Fortinet FortiGate", "Ubiquiti UniFi", "Synology NAS", "APC Smart-UPS"];
    hwAisle.pdpJump = "endpoints";
  }

  
  D.finosExpansionAudit = [
    {
      brand: "Bitdefender (全系阶梯 + MDR/XDR)",
      finosSource: "Brocent Direct / Bitdefender APAC (112+ SKUs)",
      geos: "ASIA (覆盖 CN / HK / SG · USD 未税)",
      validity: "2026-11-05 → 2027-05-04 (全部有效)",
      siteGap: "旧页 /pricing/bitdefender 仅挂 3 个静态零售价 ($57/$74/$96)，缺失阶梯价、MDR/MXDR 与 PHASR",
      actionRoute: "全面升级 /pricing/bitdefender + 新增 /pricing/bitdefender-mdr",
      seoGeoCluster: "Bitdefender GravityZone price HK/SG/CN, Managed MDR vs CrowdStrike APAC, PHASR LOLBins hardening"
    },
    {
      brand: "Cisco Cloud Security & Webex",
      finosSource: "官方授权渠道 HK (57+ SKUs · 2026-12-16 新版)",
      geos: "HK (HKD 未税 · 支持亚太租户)",
      validity: "2026-12-16 → 2027-02-28 (全部有效)",
      siteGap: "官网 /pricing/* 0 页面（仅在 /services/it-products 提过名字）",
      actionRoute: "新建 /pricing/cisco-duo, /pricing/cisco-umbrella, /pricing/cisco-webex (或总馆 /pricing/cisco-security)",
      seoGeoCluster: "Cisco Duo MFA price Hong Kong, Cisco Umbrella DNS pricing HKD, Webex Calling HK SIP integration"
    },
    {
      brand: "AvePoint (M365 备份 / FLY 迁移 / 治理)",
      finosSource: "官方授权渠道 HK (75+ SKUs · 2026-12-16 新版)",
      geos: "HK (HKD 未税 · 支持全球 M365 租户)",
      validity: "2026-12-16 → 2027-02-28 (全部有效)",
      siteGap: "官网 /pricing/* 0 页面，大量 M365 备份与并购迁移高意向流量流失",
      actionRoute: "新建 /pricing/avepoint (含 Cloud Backup M365/D365 + FLY T2T 选配器)",
      seoGeoCluster: "AvePoint Cloud Backup M365 pricing HK, AvePoint FLY vs BitTitan tenant migration APAC"
    },
    {
      brand: "Dropbox Business & Dropbox Sign",
      finosSource: "官方授权渠道 HK (16+ SKUs · 2026-12-16 新版)",
      geos: "HK (HKD 未税)",
      validity: "2026-12-16 → 2027-02-28 (全部有效)",
      siteGap: "官网 /pricing/* 0 页面",
      actionRoute: "新建 /pricing/dropbox (含 Dropbox Business 5TB/Advanced + Dropbox Sign 电子签)",
      seoGeoCluster: "Dropbox Business HKD corporate invoice, Dropbox Sign eSignature price Hong Kong"
    },
    {
      brand: "Microsoft 企业深水区目录 (1,500+ SKU)",
      finosSource: "Authorized HK + 中国大陆 CSP 目录 (2026-12-16 同步)",
      geos: "CN (CNY 含6%专票) + HK (HKD 未税)",
      validity: "至 2027-02-28 (CN & HK 有效；SG ESD 批次 2026-11-30 已过期需重导)",
      siteGap: "仅覆盖基础 M365/Teams/Intune/Copilot；缺失 Dynamics 365 ERP、Entra ID 治理、Power BI/Automate、Win Server 2025/ESU",
      actionRoute: "新建 /pricing/dynamics-365, /pricing/microsoft-entra-defender, /pricing/power-platform, /pricing/windows-server-esu",
      seoGeoCluster: "Dynamics 365 Business Central price HK, Entra ID P1 China 21Vianet vs Global, Windows Server 2016 ESU 2027"
    },
    {
      brand: "Google Workspace + Gemini Business AI",
      finosSource: "官方授权渠道 HK (39+ SKUs · 2026-12-16 新版)",
      geos: "HK (HKD 未税)",
      validity: "2026-12-16 → 2027-02-28 (全部有效)",
      siteGap: "旧页仅挂 2026-08 静态美元价，完全未收录高热度的 Gemini Business / Enterprise AI 席位",
      actionRoute: "升级 /pricing/google-workspace 并新建 /pricing/google-gemini-business",
      seoGeoCluster: "Google Workspace HKD invoice price, Gemini for Google Workspace pricing Hong Kong & Singapore"
    },
    {
      brand: "Acronis PayG · Veeam M365 · BitTitan · Hexnode · V-Key",
      finosSource: "官方授权渠道 HK & Direct Partner Lists",
      geos: "HK (HKD 未税) & HK (USD · Hexnode)",
      validity: "至 2027-02-28 (Hexnode 至 2027-02-09)",
      siteGap: "V-Key V-OS (HK$24/月) 无页面；Acronis/Veeam 旧页使用英国 G-Cloud 参考价而非香港本地 HKD 渠道价",
      actionRoute: "升级 /pricing/acronis, /pricing/veeam, /pricing/hexnode, /pricing/migration + 新建 /pricing/v-key",
      seoGeoCluster: "Veeam Backup for M365 HKD price, Acronis Cyber Protect PayG MSP Hong Kong, V-Key V-OS PKI APAC"
    },
    {
      brand: "Lenovo · Dell · HP · APC 商用终端与硬件",
      finosSource: "官方授权渠道 SG (257+ SKUs) + CN/HK 硬件型号库",
      geos: "SG (SGD) / HK (HKD) / CN (CNY)",
      validity: "⚠️ SG 硬件批次已于 2026-11-16 ~ 12-11 过期 (price_expired=true)，CN/HK 为询价型 SKU",
      siteGap: "官网仅有 Fortinet/UniFi/Synology 三个网络存储页，缺失外企高频刚需的「跨国入职笔记本标准采购+预装」商城页",
      actionRoute: "新建 /pricing/enterprise-endpoints-workstations（启用实时锁价 RFQ 模式 + Autopilot/WaaS 连带销售，待 Jessica 更新 SG 价表后自动亮出 SGD 现价）",
      seoGeoCluster: "Corporate laptop procurement Singapore Hong Kong China, ThinkPad Dell Pro Autopilot staging APAC"
    }
  ];
})();
