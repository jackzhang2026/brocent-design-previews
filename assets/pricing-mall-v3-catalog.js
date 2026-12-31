
(function () {
  const BASE = window.BROCENT_STORE_DATA || {};

  
  const categories = [
    {
      id: "all",
      icon: "grid",
      color: "#0f766e",
      name: { zh: "全部商品", "zh-tw": "全部商品", en: "All Products", ja: "すべての商品" },
      short: { zh: "全馆直售", "zh-tw": "全館直售", en: "Full Catalog", ja: "全商品" },
      sub: { zh: "软硬件与IT服务一站购齐", "zh-tw": "軟硬件與IT服務一站購齊", en: "Hardware, Software & IT Services", ja: "機器・ソフト・IT保守" }
    },
    {
      id: "pc-office",
      icon: "laptop",
      color: "#1e293b",
      floor: "2F",
      name: { zh: "电脑办公 · 商用终端", "zh-tw": "電腦辦公 · 商用終端", en: "Laptops & Workstations", ja: "法人PC・モニター" },
      short: { zh: "商用电脑", "zh-tw": "商用電腦", en: "Laptops & PCs", ja: "法人PC" },
      sub: { zh: "ThinkPad / Dell / HP / 显示器", "zh-tw": "ThinkPad / Dell / HP / 顯示器", en: "ThinkPad · Dell Pro · ZBook", ja: "ThinkPad・Dell・HP" }
    },
    {
      id: "network-nas",
      icon: "router",
      color: "#0284c7",
      floor: "2F",
      name: { zh: "网络设备 · 机房存储", "zh-tw": "網絡設備 · 機房存儲", en: "Networking & NAS Storage", ja: "ネットワーク・NAS" },
      short: { zh: "网络与存储", "zh-tw": "網絡與存儲", en: "Network & NAS", ja: "NW機器・NAS" },
      sub: { zh: "FortiGate / UniFi / 群晖 NAS", "zh-tw": "FortiGate / UniFi / 群暉 NAS", en: "Fortinet · UniFi Wi-Fi 7 · Synology", ja: "Fortinet・UniFi・Synology" }
    },
    {
      id: "cloud-suite",
      icon: "cloud",
      color: "#2563eb",
      floor: "1F",
      name: { zh: "企业办公 · 云端套件", "zh-tw": "企業辦公 · 雲端套件", en: "Office & Cloud Suites", ja: "クラウドオフィス・ERP" },
      short: { zh: "办公云套件", "zh-tw": "辦公雲套件", en: "Office Cloud", ja: "M365・Google" },
      sub: { zh: "M365 / Workspace / Dropbox / ERP", "zh-tw": "M365 / Workspace / Dropbox / ERP", en: "M365 · Gemini · Dynamics · Dropbox", ja: "M365・Gemini・Dropbox" }
    },
    {
      id: "cyber-sec",
      icon: "shield",
      color: "#dc2626",
      floor: "1F",
      name: { zh: "终端安全 · 零信任软件", "zh-tw": "終端保安 · 零信任軟件", en: "Endpoint & Zero-Trust", ja: "EDR・ゼロトラスト" },
      short: { zh: "安全零信任", "zh-tw": "保安零信任", en: "Cybersecurity", ja: "セキュリティ" },
      sub: { zh: "Bitdefender / Cisco Duo / MDR", "zh-tw": "Bitdefender / Cisco Duo / MDR", en: "Bitdefender · Cisco Duo · CrowdStrike", ja: "Bitdefender・Cisco Duo" }
    },
    {
      id: "backup-migr",
      icon: "database",
      color: "#7c2d12",
      floor: "1F",
      name: { zh: "数据备份 · 租户迁移", "zh-tw": "數據備份 · 租戶遷移", en: "Cloud Backup & Migration", ja: "バックアップ・移行" },
      short: { zh: "备份与迁移", "zh-tw": "備份與遷移", en: "Backup & DR", ja: "バックアップ" },
      sub: { zh: "AvePoint / Veeam / Acronis", "zh-tw": "AvePoint / Veeam / Acronis", en: "AvePoint · Veeam · Acronis · FLY", ja: "AvePoint・Veeam" }
    },
    {
      id: "managed-ops",
      icon: "headset",
      color: "#0f766e",
      floor: "3F",
      name: { zh: "IT 包月托管 · 工时令牌", "zh-tw": "IT 包月託管 · 工時令牌", en: "Managed IT & Token Packs", ja: "IT保守・時間トークン" },
      short: { zh: "IT托管与工时", "zh-tw": "IT託管與工時", en: "Managed IT", ja: "IT運用・派遣" },
      sub: { zh: "包月外包 / 预付工时卡 / 上门派遣", "zh-tw": "包月外包 / 預付工時卡 / 上門派遣", en: "Monthly Desk · 20h Tokens · Onsite", ja: "月額保守・20hパック" }
    },
    {
      id: "audit-project",
      icon: "building",
      color: "#b45309",
      floor: "4F",
      name: { zh: "安全审计 · 办公室工程", "zh-tw": "保安審計 · 辦公室工程", en: "Audits & Office Fit-Out", ja: "CIS監査・オフィス構築" },
      short: { zh: "审计与工程", "zh-tw": "審計與工程", en: "Audits & Build", ja: "監査・構築工事" },
      sub: { zh: "CIS审计 / 新办开荒 / 搬迁 / 回收", "zh-tw": "CIS審計 / 新辦開荒 / 搬遷 / 回收", en: "M365 CIS Audit · Fit-Out · ITAD", ja: "M365監査・配線・移設" }
    }
  ];

  
  const brands = [
    { id: "all", name: { zh: "全部品牌", "zh-tw": "全部品牌", en: "All Brands", ja: "全ブランド" }, badge: "" },
    { id: "Brocent", logo: "./assets/logos/brocent-logo-alpha.png", name: { zh: "博迅自营", "zh-tw": "博迅自營", en: "Brocent Direct", ja: "博迅直営" }, color: "#0f766e", badge: { zh: "142国技术交付", "zh-tw": "142國技術交付", en: "142-Country SLA", ja: "142カ国対応" } },
    { id: "Microsoft", logo: "./assets/logos/microsoft.svg", name: { zh: "Microsoft 微软", "zh-tw": "Microsoft 微軟", en: "Microsoft", ja: "Microsoft" }, color: "#2563eb", badge: { zh: "官方CSP直发", "zh-tw": "官方CSP直發", en: "CSP Direct", ja: "公式CSP" } },
    { id: "Dell", logo: "./assets/logos/dell.svg", name: { zh: "Dell 戴尔", "zh-tw": "Dell 戴爾", en: "Dell Technologies", ja: "Dell" }, color: "#0369a1", badge: { zh: "服务器/商用本", "zh-tw": "伺服器/商用本", en: "PowerEdge & PC", ja: "サーバー・PC" } },
    { id: "Fortinet", logo: "./assets/logos/fortinet.svg", name: { zh: "Fortinet 飞塔", "zh-tw": "Fortinet 飛塔", en: "Fortinet", ja: "Fortinet" }, color: "#b91c1c", badge: { zh: "NGFW防火墙", "zh-tw": "NGFW防火牆", en: "FortiGate NGFW", ja: "次世代FW" } },
    { id: "Lenovo", logo: "./assets/logos/lenovo.svg", name: { zh: "Lenovo 联想", "zh-tw": "Lenovo 聯想", en: "Lenovo", ja: "Lenovo" }, color: "#e11d48", badge: { zh: "ThinkPad商用", "zh-tw": "ThinkPad商用", en: "ThinkPad Fleet", ja: "ThinkPad" } },
    { id: "Apple", logo: "./assets/logos/apple.svg", name: { zh: "Apple 苹果商用", "zh-tw": "Apple 蘋果商用", en: "Apple Business", ja: "Apple法人" }, color: "#1d1d1f", badge: { zh: "ABM零接触直绑", "zh-tw": "ABM零接觸直綁", en: "ABM Zero-Touch", ja: "ABM対応" } },
    { id: "Cisco", logo: "./assets/logos/cisco.svg", name: { zh: "Cisco 思科", "zh-tw": "Cisco 思科", en: "Cisco", ja: "Cisco" }, color: "#0284c7", badge: { zh: "交换机/零信任", "zh-tw": "交換機/零信任", en: "Catalyst & Duo", ja: "NW・Duo" } },
    { id: "Ubiquiti", logo: "./assets/logos/ubiquiti.svg", name: { zh: "Ubiquiti UniFi", "zh-tw": "Ubiquiti UniFi", en: "Ubiquiti UniFi", ja: "Ubiquiti UniFi" }, color: "#1d4ed8", badge: { zh: "Wi-Fi 7 组网", "zh-tw": "Wi-Fi 7 組網", en: "Enterprise Wi-Fi 7", ja: "Wi-Fi 7" } },
    { id: "Bitdefender", logo: "./assets/logos/bitdefender-mark.svg", name: { zh: "Bitdefender", "zh-tw": "Bitdefender", en: "Bitdefender", ja: "Bitdefender" }, color: "#dc2626", badge: { zh: "EDR终端防护", "zh-tw": "EDR終端防護", en: "GravityZone EDR", ja: "EDR・MDR" } },
    { id: "Synology", logo: "./assets/logos/synology.svg", name: { zh: "Synology 群晖", "zh-tw": "Synology 群暉", en: "Synology", ja: "Synology" }, color: "#334155", badge: { zh: "企业NAS存储", "zh-tw": "企業NAS儲存", en: "Enterprise NAS", ja: "法人NAS" } },
    { id: "CrowdStrike", logo: "./assets/logos/crowdstrike.svg", name: { zh: "CrowdStrike", "zh-tw": "CrowdStrike", en: "CrowdStrike", ja: "CrowdStrike" }, color: "#991b1b", badge: { zh: "Falcon XDR", "zh-tw": "Falcon XDR", en: "Falcon XDR", ja: "Falcon XDR" } },
    { id: "Google", logo: "./assets/logos/google-workspace.svg", name: { zh: "Google 谷歌", "zh-tw": "Google", en: "Google Cloud", ja: "Google" }, color: "#1d4ed8", badge: { zh: "Workspace AI", "zh-tw": "Workspace AI", en: "Workspace & AI", ja: "Workspace" } },
    { id: "Veeam", logo: "./assets/logos/veeam.svg", name: { zh: "Veeam 数据灾备", "zh-tw": "Veeam 數據災備", en: "Veeam & Acronis", ja: "Veeam" }, color: "#15803d", badge: { zh: "整机灾备恢复", "zh-tw": "整機災備恢復", en: "Backup & DR", ja: "BCP対策" } },
    { id: "AvePoint", logo: "./assets/logos/avepoint.svg", name: { zh: "AvePoint", "zh-tw": "AvePoint", en: "AvePoint", ja: "AvePoint" }, color: "#991b1b", badge: { zh: "M365云备份", "zh-tw": "M365雲備份", en: "M365 Backup", ja: "M365保護" } },
    { id: "Dropbox", logo: "./assets/logos/dropbox.svg", name: { zh: "Dropbox", "zh-tw": "Dropbox", en: "Dropbox", ja: "Dropbox" }, color: "#0061ff", badge: { zh: "团队云盘电子签", "zh-tw": "團隊雲盤電子簽", en: "Cloud & eSign", ja: "クラウド署名" } }
  ];

  
  const mallProducts = [
    
    {
      id: "m365-cis-audit",
      cat: "audit-project",
      brand: "Brocent",
      selfOperated: true,
      hotDeal: true,
      bestseller: true,
      route: "/pricing/microsoft-365-security-audit",
      visual: "studio-cis-audit",
      galleryPhoto: "./assets/images/pillar-compliance-desk.jpg",
      ribbon: { zh: "限时 85 折", "zh-tw": "限時 85 折", en: "15% OFF", ja: "15% OFF" },
      ribbonType: "sale",
      billingKind: "onetime",
      validUntil: "2027-06-30",
      title: {
        zh: "Microsoft 365 CIS 安全基准深度审计（含整改路线图）",
        "zh-tw": "Microsoft 365 CIS 保安基準深度審計（含修復路線圖）",
        en: "Microsoft 365 CIS Benchmark Security Audit & Roadmap",
        ja: "Microsoft 365 CISセキュリティ基準監査＆是正計画"
      },
      oneLiner: {
        zh: "逐项排查隐藏转发规则、MFA 盲区与匿名外链，5–7 工作日交付双语报告",
        "zh-tw": "逐項排查隱藏轉發規則、MFA 盲區與匿名外鏈，5–7 工作日交付雙語報告",
        en: "Audits hidden inbox rules, MFA gaps & external sharing links in 5–7 days",
        ja: "不正転送ルール・MFA抜け穴・外部共有を徹底点検、5〜7営業日納品"
      },
      tags: {
        zh: ["自营服务", "年终码立减15%"],
        "zh-tw": ["自營服務", "年終碼立減15%"],
        en: ["Brocent Direct", "Code -15%"],
        ja: ["自社直販", "年末15%OFF"]
      },
      unitLabel: { zh: "次", "zh-tw": "次", en: "audit", ja: "回" },
      fixedQty: true,
      variants: [
        { id: "band-a", label: { zh: "1–10 用户租户", "zh-tw": "1–10 用戶租戶", en: "1–10 Users", ja: "1〜10名テナント" }, usd: 382.50, listUsd: 450, sku: "BCS-AUD-10" },
        { id: "band-b", label: { zh: "11–25 用户租户 ★", "zh-tw": "11–25 用戶租戶 ★", en: "11–25 Users ★", ja: "11〜25名テナント ★" }, usd: 841.50, listUsd: 990, sku: "BCS-AUD-25", default: true },
        { id: "band-c", label: { zh: "26–60 用户租户", "zh-tw": "26–60 用戶租戶", en: "26–60 Users", ja: "26〜60名テナント" }, usd: 1530.00, listUsd: 1800, sku: "BCS-AUD-60" },
        { id: "band-d", label: { zh: "61–150 用户租户", "zh-tw": "61–150 用戶租戶", en: "61–150 Users", ja: "61〜150名テナント" }, usd: 2465.00, listUsd: 2900, sku: "BCS-AUD-150" }
      ],
      addon: {
        sku: "BCS-TKN-REM10",
        usd: 950,
        recurring: false,
        label: {
          zh: "加购：博迅安全工程师代办加固整改包（落地条件访问 / DMARC / 外链清理）",
          "zh-tw": "加購：博迅保安工程師代辦加固修復包（落地條件存取 / DMARC / 外鏈清理）",
          en: "Add-On: Brocent Engineer Hardening Remediation Execution Package",
          ja: "追加：博迅エンジニアによる是正設定代行パッケージ（CA・DMARC等）"
        }
      },
      highlights: {
        zh: ["覆盖 CIS M365 Benchmark v3.1 四大安全域 85+ 项控制点", "只需只读 Global Reader 临时授权，零业务停机风险", "交付高管红黄绿评分卡 + 按 P1/P2/P3 排序的 30-60-90 天整改清单", "自动套用年终促销码 YE26-M365AUDIT 立享 85 折"],
        "zh-tw": ["覆蓋 CIS M365 Benchmark v3.1 四大保安域 85+ 項控制點", "只需唯讀 Global Reader 臨時授權，零業務停機風險", "交付高管紅黃綠評分卡 + 按 P1/P2/P3 排序的修復清單", "自動套用年終促銷碼 YE26-M365AUDIT 立享 85 折"],
        en: ["85+ CIS M365 Benchmark v3.1 controls across Entra, Exchange, SharePoint & Teams", "Read-only Global Reader access — zero production disruption", "Executive RAG scorecard + 30-60-90 day prioritized remediation plan", "Promo code YE26-M365AUDIT (-15%) automatically applied"],
        ja: ["CIS M365 Benchmark v3.1準拠の85項目以上を網羅点検", "読み取り専用のGlobal Reader権限のみで業務影響ゼロ", "経営層向けスコアカード＋30-60-90日是正ロードマップ納品", "キャンペーンコード YE26-M365AUDIT（15%OFF）自動適用"]
      },
      faq: {
        q: { zh: "审计期间会影响员工正常收发邮件或开会吗？", "zh-tw": "審計期間會影響員工正常收發電郵或開會嗎？", en: "Will the audit disrupt daily email or Teams meetings?", ja: "監査中にメール送受信やTeams会議への影響はありますか？" },
        a: { zh: "完全零影响。博迅顾问仅使用只读权限导出配置策略与日志快照，不修改任何线上生产设置；整改动作仅在您确认报告后按计划执行。", "zh-tw": "完全零影響。博迅顧問僅使用唯讀權限讀取配置快照，不修改任何線上生產設定。", en: "Zero impact. We inspect tenant configuration via read-only Global Reader permissions without altering live policies.", ja: "影響は一切ありません。読み取り専用権限で設定値を診断するのみで、本番環境の変更は行いません。" }
      }
    },

    {
      id: "managed-it-plan",
      cat: "managed-ops",
      brand: "Brocent",
      selfOperated: true,
      hotDeal: true,
      bestseller: true,
      route: "/managed-it-support",
      visual: "studio-managed-it",
      galleryPhoto: "./assets/images/hero-apac-it-team.jpg",
      ribbon: { zh: "自营王牌", "zh-tw": "自營王牌", en: "Flagship", ja: "一番人気" },
      ribbonType: "hot",
      billingKind: "subscription",
      pricingEngine: "market_seat",
      validUntil: "2027-06-30",
      title: {
        zh: "企业 IT 全面托管外包服务（按席位包月 · 14 国本地定价）",
        "zh-tw": "企業 IT 全面託管外包服務（按席位包月 · 14 國本地定價）",
        en: "Managed IT Support Subscription (Per-User · 14 APAC Markets)",
        ja: "法人向けフルマネージドIT運用保守（席数課金・14市場対応）"
      },
      oneLiner: {
        zh: "无限次远程服务台 + 终端补丁监控 + 定期现场驻场巡检，成本仅为自聘 IT 的 1/3",
        "zh-tw": "無限次遠程服務台 + 終端修補監控 + 定期現場巡檢，成本僅為自聘 IT 的 1/3",
        en: "Unlimited helpdesk, RMM patching, onboarding & scheduled onsite visits",
        ja: "回数無制限ヘルプデスク＋端末監視パッチ管理＋定期オンサイト訪問"
      },
      tags: {
        zh: ["自营服务", "14国本地开票"],
        "zh-tw": ["自營服務", "14國本地開票"],
        en: ["14 Local Currencies", "SLA Backed"],
        ja: ["14市場現地請求", "SLA保証"]
      },
      unitLabel: { zh: "席/月", "zh-tw": "席/月", en: "user/mo", ja: "席/月" },
      defaultQty: 20,
      variants: [
        { id: "essentials", seatTier: "essentials", label: { zh: "Essentials 远程标准版 (5×9 服务台)", "zh-tw": "Essentials 遠程標準版 (5×9 服務台)", en: "Essentials (5×9 Remote Desk)", ja: "Essentials (平日リモート保守)" }, sku: "BCS-MIT-ESS" },
        { id: "business", seatTier: "business", label: { zh: "Business 商业全包版 (含每月上门) ★", "zh-tw": "Business 商業全包版 (含每月上門) ★", en: "Business (Incl. Monthly Onsite) ★", ja: "Business (月1回訪問込) ★" }, sku: "BCS-MIT-BIZ", default: true },
        { id: "premium", seatTier: "premium", label: { zh: "Premium 旗舰版 (7×24 + 每月2次上门)", "zh-tw": "Premium 旗艦版 (7×24 + 每月2次上門)", en: "Premium (24×7 + 2× Onsite/mo)", ja: "Premium (24×7＋月2回訪問)" }, sku: "BCS-MIT-PRM" }
      ],
      highlights: {
        zh: ["支持香港、新加坡、中国大陆、日本、台湾等 14 个核心市场按当地货币签约开票", "涵盖新员工电脑初始化、账号开通、日常故障排障、杀毒补丁与资产台账", "中/英/粤/日多语种工程师直通响应，15 分钟内首次接单", "可选「年约标准价」或「按月灵活无绑定（×1.2）」"],
        "zh-tw": ["支援香港、新加坡、中國內地、日本、台灣等 14 市場當地貨幣開票", "涵蓋新員工電腦初始化、日常排障、修補程式與資產台賬", "中/英/粵/日多語種工程師響應，15 分鐘內接單", "可選年約標準價或按月靈活無綁定"],
        en: ["Local currency invoicing across HK, SG, CN, JP, TW, MY, AU, US, UK & EU", "Covers employee onboarding/offboarding, helpdesk tickets, RMM patching & asset ledger", "Multilingual EN / ZH / Cantonese / JA engineers with 15-min response SLA", "Choose Annual Commitment list price or Monthly Flex (×1.2)"],
        ja: ["香港・シンガポール・中国・日本など14市場で現地通貨請求に対応", "入退社PC設定、日常ヘルプデスク、パッチ管理、IT資産台帳を標準包含", "日・英・中マルチリンガル対応、15分以内の一次応答SLA", "年間契約（標準定価）または縛りなしの月次契約を選択可能"]
      },
      faq: {
        q: { zh: "我们在香港、深圳和新加坡都有办公室，能签一份总合同合并管理吗？", "zh-tw": "我們在香港、深圳和新加坡都有辦公室，能簽一份總合約合併管理嗎？", en: "Can we cover offices in HK, Shenzhen and Singapore under one agreement?", ja: "香港・深圳・シンガポールの複数拠点を一括契約できますか？" },
        a: { zh: "完全可以。既可由香港/新加坡总部统一结算，也可按各地实体分别开具港币 Invoice、新加坡 GST 账单及中国大陆增值税专用发票，共享同一套工单与资产看板。", "zh-tw": "完全可以。既可由總部統一結算，也可按各地實體分別開具當地合規發票。", en: "Yes — centralize under one HQ invoice or split local HKD, SGD and CNY VAT invoices per subsidiary with unified SLA governance.", ja: "可能です。本社一括請求にも、各国法人ごとの現地通貨請求書分割にも対応し、単一のSLA基準で統合運用します。" }
      }
    },

    {
      id: "bitdefender-gravityzone",
      cat: "cyber-sec",
      brand: "Bitdefender",
      hotDeal: true,
      bestseller: true,
      route: "/pricing/bitdefender",
      visual: "studio-bitdefender",
      ribbon: { zh: "满50席省17%", "zh-tw": "滿50席省17%", en: "Volume -17%", ja: "50席〜17%割引" },
      ribbonType: "tier",
      billingKind: "license_annual",
      validUntil: "2027-05-04",
      title: {
        zh: "Bitdefender GravityZone 企业终端防勒索、EDR 与 7×24 MDR",
        "zh-tw": "Bitdefender GravityZone 企業終端防勒索、EDR 與 7×24 MDR",
        en: "Bitdefender GravityZone Endpoint Security, Full EDR & 24×7 MDR",
        ja: "Bitdefender GravityZone 法人エンドポイント防衛・EDR・24×7 MDR"
      },
      oneLiner: {
        zh: "企业阶梯优惠价：满 15 / 25 / 50 / 100 席单价自动递减",
        "zh-tw": "企業階梯優惠價：滿 15 / 25 / 50 / 100 席單價自動遞減",
        en: "Official APAC volume-tiered licensing — unit price drops at 15, 25, 50 & 100+ seats",
        ja: "アジア公式段階価格：15 / 25 / 50 / 100席以上で単価が自動割引"
      },
      tags: {
        zh: ["原厂授权", "阶梯自动降价"],
        "zh-tw": ["原廠授權", "階梯自動降價"],
        en: ["Authorized APAC", "Auto Volume Tier"],
        ja: ["正規ライセンス", "段階ボリューム割引"]
      },
      unitLabel: { zh: "席/年", "zh-tw": "席/年", en: "user/yr", ja: "席/年" },
      defaultQty: 25,
      variants: [
        {
          id: "bd-biz", label: { zh: "Business 防勒索标准版 ★", "zh-tw": "Business 防勒索標準版 ★", en: "Business Security ★", ja: "Business 標準防ランサム ★" },
          sku: "BCS-BD-2479", usd: 31.92, listUsd: 57.00, default: true,
          tiers: [{ min: 3, usd: 31.92 }, { min: 15, usd: 30.72 }, { min: 25, usd: 29.52 }, { min: 50, usd: 26.40 }]
        },
        {
          id: "bd-prem", label: { zh: "Premium 云沙箱增强版", "zh-tw": "Premium 雲沙箱增強版", en: "Business Premium (Sandbox)", ja: "Premium (クラウドサンドボックス)" },
          sku: "BCS-BD-2480", usd: 67.08, listUsd: 74.00,
          tiers: [{ min: 5, usd: 67.08 }, { min: 15, usd: 62.64 }, { min: 25, usd: 58.20 }, { min: 50, usd: 51.48 }]
        },
        {
          id: "bd-ent", label: { zh: "Enterprise 完整 EDR 溯源版", "zh-tw": "Enterprise 完整 EDR 溯源版", en: "Enterprise (Full EDR)", ja: "Enterprise (フルEDR搭載)" },
          sku: "BCS-BD-2481", usd: 70.32, listUsd: 96.00,
          tiers: [{ min: 5, usd: 70.32 }, { min: 15, usd: 65.04 }, { min: 25, usd: 60.96 }, { min: 50, usd: 57.00 }]
        },
        {
          id: "bd-xdr", label: { zh: "Defense XDR 跨云身份联动 (50席起)", "zh-tw": "Defense XDR 跨雲身份聯動 (50席起)", en: "Defense XDR (Min 50 Seats)", ja: "Defense XDR (最小50席〜)" },
          sku: "BCS-BD-2482", usd: 99.96,
          tiers: [{ min: 50, usd: 99.96 }, { min: 100, usd: 93.96 }, { min: 150, usd: 88.32 }, { min: 250, usd: 83.04 }]
        },
        {
          id: "bd-mdr", label: { zh: "7×24 MDR 原厂专家托管狩猎 (50席起)", "zh-tw": "7×24 MDR 原廠專家託管狩獵 (50席起)", en: "24×7 Managed MDR SOC (50+)", ja: "24×7 MDR マネージドSOC (50席〜)" },
          sku: "BCS-BD-2483", usd: 78.60,
          tiers: [{ min: 50, usd: 78.60 }, { min: 100, usd: 74.64 }, { min: 150, usd: 70.92 }, { min: 250, usd: 67.44 }]
        },
        {
          id: "bd-phasr", label: { zh: "PHASR 攻击面收敛 / AI 管控附加包", "zh-tw": "PHASR 攻擊面收斂 / AI 管控附加包", en: "PHASR / AI Visibility Add-On", ja: "PHASR / 生成AI統制アドオン" },
          sku: "BCS-BD-2501", usd: 26.40,
          tiers: [{ min: 5, usd: 26.40 }, { min: 15, usd: 25.08 }, { min: 25, usd: 23.76 }, { min: 50, usd: 22.56 }]
        }
      ],
      addon: {
        sku: "BCS-SEC-BDOPS",
        usd: 150,
        recurring: true,
        label: {
          zh: "加购：博迅终端策略调优与 EDR 告警托管响应（US$150/月）",
          "zh-tw": "加購：博迅終端策略調優與 EDR 告警託管響應（US$150/月）",
          en: "Add-On: Brocent Managed Endpoint Policy & EDR Triage (US$150/mo)",
          ja: "追加：博迅エンドポイントポリシー運用・アラート対応 (US$150/月)"
        }
      },
      highlights: {
        zh: ["AV-Comparatives 连续多年检出率冠军，极低内存与 CPU 占用", "单一轻量级客户端统管 Windows、macOS、Linux 服务器与虚拟机", "席位增加自动触发 15 / 25 / 50 / 100 / 250 席阶梯批发价（有效期至 2027-05-04）", "支持港币 HKD、新币 SGD、人民币 CNY 与美元 USD 企业对公结算"],
        "zh-tw": ["極低系統資源佔用，單一代理統管 Win / Mac / Linux 與伺服器", "席位增加自動觸發 15 / 25 / 50 / 100+ 席階梯批發價（有效至 2027-05-04）", "可選 7×24 原廠 SOC 安全專家全託管威脅狩獵 (MDR)", "支援中/港/新多幣種企業對公發票"],
        en: ["Industry-leading ransomware rollback & low-overhead agent across Win/Mac/Linux", "Automatic wholesale tier discounts at 15, 25, 50, 100 & 250+ seats (valid 2027-05-04)", "Upgrade seamlessly from NGAV to Full EDR, XDR or 24×7 human-led MDR SOC", "Local corporate invoicing in HKD, SGD, CNY or USD"],
        ja: ["軽快な単一エージェントでWindows・Mac・Linuxサーバーを統合保護", "15/25/50/100/250席以上で自動適用される段階割引（2027-05-04迄有効）", "NGAVからフルEDR、24時間有人監視MDRまで柔軟に選択可能", "HKD・SGD・CNY・USDでの現地法人請求に対応"]
      },
      faq: {
        q: { zh: "现网正在使用其他杀毒软件，切换到 Bitdefender 麻烦吗？", "zh-tw": "現網正在使用其他防毒軟件，切換到 Bitdefender 麻煩嗎？", en: "Can Bitdefender automatically uninstall our legacy antivirus during rollout?", ja: "既存の他社ウイルス対策ソフトからの乗換は簡単にできますか？" },
        a: { zh: "非常平滑。GravityZone 安装包支持静默卸载主流旧版杀毒软件并零重启接管策略；如加购博迅托管服务，可由工程师通过 Intune/GPO 批量静默推送。", "zh-tw": "GravityZone 支援靜默卸載主流舊防毒軟件並平滑接管；亦可由博迅工程師通過 Intune/GPO 批量推送。", en: "Yes — the GravityZone MSI/PKG installer silently removes major legacy AV agents during automated Intune/RMM deployment.", ja: "はい。GravityZoneインストーラーが既存の主要AVソフトを自動アンインストールし、Intune等から一括サイレント展開できます。" }
      }
    },

    {
      id: "prepaid-token-card",
      cat: "managed-ops",
      brand: "Brocent",
      selfOperated: true,
      hotDeal: true,
      bestseller: true,
      route: "/pricing/dispatch-rates",
      visual: "studio-token-card",
      ribbon: { zh: "100+国通用", "zh-tw": "100+國通用", en: "100+ Countries", ja: "100カ国共通" },
      ribbonType: "hot",
      billingKind: "prepaid",
      pricingEngine: "dispatch_token",
      validUntil: "2027-06-30",
      title: {
        zh: "全球 IT 工程师预付工时令牌卡 & 按需现场派遣（20h / 30h / 50h）",
        "zh-tw": "全球 IT 工程師預付工時令牌卡 & 按需現場派遣（20h / 30h / 50h）",
        en: "Global Engineer Prepaid Hour Token Card & On-Site Dispatch",
        ja: "世界100カ国対応 エンジニア前払時間トークンカード＆現地派遣"
      },
      oneLiner: {
        zh: "一张工时卡通用远程排障与 100+ 国家现场上门，合约期内不过期",
        "zh-tw": "一張工時卡通用遠程排障與 100+ 國家現場上門，合約期內不過期",
        en: "One prepaid hour pool for remote tickets & onsite engineer visits in 100+ countries",
        ja: "リモート支援にも100カ国以上の現地駆けつけにも使える共通時間パック"
      },
      tags: {
        zh: ["自营服务", "随用随扣"],
        "zh-tw": ["自營服務", "隨用隨扣"],
        en: ["Prepaid Pool", "NBD / 6h Onsite"],
        ja: ["前払チケット", "現地駆けつけ可"]
      },
      unitLabel: { zh: "张", "zh-tw": "張", en: "pack", ja: "パック" },
      defaultQty: 1,
      variants: [
        { id: "tkn-20", hours: 20, postpaid: false, label: { zh: "20 小时预付令牌卡 ★", "zh-tw": "20 小時預付令牌卡 ★", en: "20-Hour Token Card ★", ja: "20時間トークンカード ★" }, sku: "BCS-TKN-20", default: true },
        { id: "tkn-30", hours: 30, postpaid: false, label: { zh: "30 小时预付令牌卡", "zh-tw": "30 小時預付令牌卡", en: "30-Hour Token Card", ja: "30時間トークンカード" }, sku: "BCS-TKN-30" },
        { id: "tkn-50", hours: 50, postpaid: false, label: { zh: "50 小时企业储备卡", "zh-tw": "50 小時企業儲備卡", en: "50-Hour Enterprise Card", ja: "50時間法人ストック" }, sku: "BCS-TKN-50" },
        { id: "visit-2h", hours: 2, postpaid: true, label: { zh: "单次现场上门派遣 (2小时起 · 后付)", "zh-tw": "單次現場上門派遣 (2小時起 · 後付)", en: "Single Onsite Visit (2h Min · Postpaid)", ja: "スポット現地派遣 (最低2h・後払)" }, sku: "BCS-DSP-2H" }
      ],
      subSpecs: [
        { id: "EUC", factor: 1.0, label: { zh: "桌面与终端工程师 (EUC L1)", "zh-tw": "桌面與終端工程師 (EUC L1)", en: "Desktop / EUC Engineer (L1)", ja: "PC・ヘルプデスク (EUC L1)" } },
        { id: "NET", factor: 1.32, label: { zh: "网络与安全工程师 (Network L2)", "zh-tw": "網絡與保安工程師 (Network L2)", en: "Network & Firewall Engineer (L2)", ja: "ネットワーク・FW (L2)" } },
        { id: "SRV", factor: 1.485, label: { zh: "服务器与云架构师 (Server L2)", "zh-tw": "伺服器與雲架構師 (Server L2)", en: "Server & Cloud Engineer (L2)", ja: "サーバー・クラウド (L2)" } }
      ],
      highlights: {
        zh: ["覆盖亚太、欧美等 100+ 国家/城市，适合无全职 IT 的海外代表处与门店", "单价先取整再乘以小时数，每次工单透明核销工时并附签收单", "支持次工作日到场（NBD）及重点城市当日 6 小时紧急上门", "19 个重点市场直接以当地货币报价结算"],
        "zh-tw": ["覆蓋亞太、歐美等 100+ 國家/城市，適合海外分支與零售門店", "每次服務透明核銷工時並附現場簽收單", "支援次工作日到場（NBD）及重點城市當日 6 小時緊急上門", "19 個重點市場直接以當地貨幣報價結算"],
        en: ["Ideal for regional branch offices, retail stores & ad-hoc engineering hands", "Clean unit-rounded hourly billing with signed digital service reports per ticket", "Next-Business-Day (NBD) standard or Same-Day 6-Hour emergency dispatch", "Billed in local currency across 19 major markets"],
        ja: ["海外支社・店舗のスポット保守やラック作業に最適な時間チケット", "作業ごとにデジタル完了報告書を発行し時間残高を透明管理", "翌営業日訪問（NBD）および主要都市での当日6時間緊急駆けつけに対応", "主要19市場で現地通貨建て請求が可能"]
      },
      faq: {
        q: { zh: "购买在香港名下的令牌卡，可以派工程师去新加坡或东京办公室上门吗？", "zh-tw": "購買在香港名下的令牌卡，可以派工程師去新加坡或東京辦公室上門嗎？", en: "Can one token pack dispatch engineers to Tokyo, Singapore and Hong Kong?", ja: "1つのトークンパックで東京・香港・シンガポール等の複数国へ派遣できますか？" },
        a: { zh: "可以跨国通用，按实际派单所在城市的官方目录费率折算扣减小时或金额，无需在每个国家单独走采购立项。", "zh-tw": "可以跨國通用，按實際派單城市的官方目錄費率折算核銷，無需在多國重複立項採購。", en: "Yes — headquarters can procure centrally and draw down across 100+ countries at published local rate cards.", ja: "はい。本社で一括購入し、各国拠点の公開レートに基づいて柔軟に消化いただけます。" }
      }
    },

    
    {
      id: "microsoft-365-csp",
      cat: "cloud-suite",
      brand: "Microsoft",
      bestseller: true,
      route: "/pricing/microsoft-365",
      visual: "studio-m365",
      ribbon: { zh: "港/新/中直供", "zh-tw": "港/新/中直供", en: "CN · HK · SG", ja: "中・港・新対応" },
      ribbonType: "brand",
      billingKind: "license_monthly",
      pricingEngine: "regional_hk_sg_cn",
      validUntil: "2027-02-28",
      title: {
        zh: "Microsoft 365 企业正版云办公与 Entra 安全订阅（港/新/中 CSP 直供）",
        "zh-tw": "Microsoft 365 企業正版雲辦公與 Entra 保安訂閱（港/新/中 CSP 直供）",
        en: "Microsoft 365, Entra ID & Copilot Official CSP Subscriptions",
        ja: "Microsoft 365・Entra ID・Copilot 正規CSP法人ライセンス"
      },
      oneLiner: {
        zh: "支持香港 HKD、新加坡 SGD 及中国大陆 CNY（含6%专票）本地对公结算与老租户转入",
        "zh-tw": "支援香港 HKD、新加坡 SGD 及中國內地 CNY（含6%專票）對公結算與舊租戶轉入",
        en: "Local HKD, SGD & Mainland China 6% VAT invoicing with zero-downtime tenant transfer",
        ja: "香港HKD・シンガポールSGD・中国CNY(増値税込)の現地請求＆既存テナント移管対応"
      },
      tags: {
        zh: ["微软官方CSP", "支持专票/月结"],
        "zh-tw": ["微軟官方CSP", "支援月結對公"],
        en: ["Official CSP", "Local Invoice"],
        ja: ["正規CSP", "現地法人請求"]
      },
      unitLabel: { zh: "用户/月", "zh-tw": "用戶/月", en: "user/mo", ja: "ユーザー/月" },
      defaultQty: 20,
      variants: [
        { id: "m365-basic", label: { zh: "Business Basic 基础版 (网页Office+邮箱)", "zh-tw": "Business Basic 基礎版", en: "Business Basic (Web + 50GB Mail)", ja: "Business Basic (Web版＋メール)" }, sku: "MS-BIZ-BAS", prices: { HK: { sym: "HK$", val: 46.80, usd: 5.97 }, SG: { sym: "S$", val: 7.80, usd: 6.09 }, CN: { sym: "CN¥", val: 39.63, usd: 5.94 } } },
        { id: "m365-std", label: { zh: "Business Standard 商业标准版 (含桌面Office) ★", "zh-tw": "Business Standard 商業標準版 ★", en: "Business Standard (Desktop Apps) ★", ja: "Business Standard (デスクトップ版) ★" }, sku: "MS-BIZ-STD", default: true, prices: { HK: { sym: "HK$", val: 97.35, usd: 12.42 }, SG: { sym: "S$", val: 16.20, usd: 12.66 }, CN: { sym: "CN¥", val: 82.57, usd: 12.38 } } },
        { id: "m365-prem", label: { zh: "Business Premium 高级安全版 (含Intune+Defender)", "zh-tw": "Business Premium 高級保安版", en: "Business Premium (Intune + Defender)", ja: "Business Premium (Intune統合)" }, sku: "MS-BIZ-PRM", prices: { HK: { sym: "HK$", val: 171.60, usd: 21.89 }, SG: { sym: "S$", val: 28.60, usd: 22.34 }, CN: { sym: "CN¥", val: 151.93, usd: 22.78 } } },
        { id: "m365-e3", label: { zh: "Microsoft 365 E3 大中型企业版 (100G邮箱+DLP)", "zh-tw": "Microsoft 365 E3 企業版", en: "Microsoft 365 E3 Enterprise", ja: "Microsoft 365 E3 エンタープライズ" }, sku: "BCS-MS-2145", prices: { HK: { sym: "HK$", val: 321.68, usd: 41.03 }, SG: { sym: "S$", val: 52.50, usd: 41.02 }, CN: { sym: "CN¥", val: 192.63, usd: 28.88 } } },
        { id: "entra-p1", label: { zh: "Entra ID P1 零信任条件访问独立包", "zh-tw": "Entra ID P1 條件存取獨立包", en: "Microsoft Entra ID P1 (IAM / SSO)", ja: "Entra ID P1 (条件付きアクセス)" }, sku: "BCS-MS-937", prices: { HK: { sym: "HK$", val: 57.74, usd: 7.36 }, SG: { sym: "S$", val: 9.42, usd: 7.36 }, CN: { sym: "CN¥", val: 39.63, usd: 5.94 } } },
        { id: "m365-copilot", label: { zh: "Microsoft 365 Copilot 企业 AI 助手", "zh-tw": "Microsoft 365 Copilot 企業 AI", en: "Microsoft 365 Copilot AI Add-On", ja: "Microsoft 365 Copilot AI" }, sku: "MS-COPILOT", prices: { HK: { sym: "HK$", val: 234.00, usd: 29.85 }, SG: { sym: "S$", val: 39.00, usd: 30.47 }, CN: { sym: "CN¥", val: 216.00, usd: 32.38 } } }
      ],
      addon: {
        sku: "BCS-PRJ-MIGR",
        usd: 800,
        recurring: false,
        label: {
          zh: "加购：企业邮箱无感迁移与租户安全初始化部署服务（US$800 一次性）",
          "zh-tw": "加購：企業郵箱無感遷移與租戶保安初始化部署服務（US$800 一次性）",
          en: "Add-On: Zero-Downtime Mailbox Migration & Tenant Setup (US$800 one-time)",
          ja: "追加：無停止メール移行＆テナント初期構築サービス (US$800 スポット)"
        }
      },
      highlights: {
        zh: ["告别海外信用卡绑卡烦恼：提供正规对公合同与港币/新币/人民币 6% 增值税专票", "现有微软直购或其他服务商老租户可平滑转入，邮件与 Teams 数据零丢失", "席位增减即买即通，由博迅微软认证工程师提供二线技术兜底", "Brocent 实时企业目录价有效期至 2027-02-28"],
        "zh-tw": ["告別海外信用卡扣款煩惱：正規對公合約與港幣/新幣/人民幣合規發票", "現有舊租戶可零停機平滑轉入，數據與權限完整保留", "席位隨時彈性增減，博迅微軟認證工程師技術支援", "當前目錄價有效期至 2027-02-28"],
        en: ["Replace corporate credit-card billing with clean local HKD, SGD or CNY VAT corporate invoices", "Seamless partner transfer for existing Microsoft tenants with zero data or downtime impact", "Instant license provisioning backed by Brocent Microsoft-certified engineers", "Live Brocent CSP catalog rates valid through 2027-02-28"],
        ja: ["法人カード決済不要：香港・シンガポール・中国での現地通貨請求書払いに完全対応", "既存テナントのデータ・設定を維持したまま無停止でライセンス移管可能", "即日ライセンス追加・博迅のMicrosoft認定エンジニアによる技術サポート付", "公式カタログ価格（2027-02-28迄有効）"]
      },
      faq: {
        q: { zh: "中国大陆分公司需要国际版（Global）还是世纪互联版（21Vianet）？", "zh-tw": "中國內地分公司需要國際版（Global）還是世紀互聯版（21Vianet）？", en: "Should our Mainland China team use Global M365 or 21Vianet China Cloud?", ja: "中国拠点ではグローバル版と世紀互聯（21Vianet）版のどちらを選ぶべきですか？" },
        a: { zh: "博迅两种版本均可合规直供并开具 6% 增值税专票；跨国集团协同通常选 Global 版配合合规跨境加速，纯境内数据驻留需求可选世纪互联版。", "zh-tw": "博迅兩種版本均可合規直供並開具 6% 專票，顧問可按貴司跨國協同或數據駐留要求配置。", en: "Brocent supplies both Global and 21Vianet tenants with local 6% VAT invoicing depending on your cross-border collaboration and data-residency needs.", ja: "博迅は両方に対応し6%増値税発票を発行可能です。海外本社連携重視ならGlobal版、中国国内データ駐留重視なら21Vianet版を推奨します。" }
      }
    },

    {
      id: "cisco-cloud-security",
      cat: "cyber-sec",
      brand: "Cisco",
      bestseller: true,
      route: "/pricing/cisco-security",
      visual: "studio-cisco-duo",
      ribbon: { zh: "新品上架", "zh-tw": "新品上架", en: "New Arrival", ja: "新着" },
      ribbonType: "new",
      billingKind: "license_annual",
      nativeCurrency: "HKD",
      validUntil: "2027-02-28",
      title: {
        zh: "Cisco Duo 零信任双因素认证 (MFA)、Umbrella DNS 防护与 Webex",
        "zh-tw": "Cisco Duo 零信任雙因素認證 (MFA)、Umbrella DNS 防護與 Webex",
        en: "Cisco Duo Zero-Trust MFA, Umbrella DNS Security & Webex 3.0",
        ja: "Cisco Duo 多要素認証(MFA)・Umbrella DNS防衛・Webex 3.0"
      },
      oneLiner: {
        zh: "手机一键推送保护 VPN/RDP/SSO 登录，在 DNS 层秒级阻断钓鱼与勒索域名",
        "zh-tw": "手機一鍵推送保護 VPN/RDP/SSO 登入，在 DNS 層秒級阻斷釣魚與勒索域名",
        en: "1-tap Duo Push MFA for VPN/RDP/SSO & DNS-layer phishing/ransomware block",
        ja: "スマホワンプッシュMFAでVPN/SSOを保護し、DNS層でフィッシングを遮断"
      },
      tags: {
        zh: ["思科授权直供", "HK$288/年起"],
        "zh-tw": ["思科授權直供", "HK$288/年起"],
        en: ["Authorized Partner", "From HK$288/yr"],
        ja: ["Cisco正規代理", "年額HK$288〜"]
      },
      unitLabel: { zh: "用户/年", "zh-tw": "用戶/年", en: "user/yr", ja: "ユーザー/年" },
      defaultQty: 25,
      variants: [
        { id: "duo-ess", label: { zh: "Cisco Duo Essentials MFA 基础版 ★", "zh-tw": "Cisco Duo Essentials MFA 基礎版 ★", en: "Duo Essentials MFA ★", ja: "Duo Essentials MFA ★" }, sku: "BCS-DUO-111", hkd: 288.00, usd: 288 / 7.84, default: true },
        { id: "duo-adv", label: { zh: "Cisco Duo Advantage 终端健康核验版", "zh-tw": "Cisco Duo Advantage 終端健康核驗版", en: "Duo Advantage (Device Posture)", ja: "Duo Advantage (端末検疫付)" }, sku: "BCS-DUO-110", hkd: 576.00, usd: 576 / 7.84 },
        { id: "umb-ess", label: { zh: "Umbrella DNS 防钓鱼标准版 (满100席优惠)", "zh-tw": "Umbrella DNS 防釣魚標準版", en: "Umbrella DNS Security Essentials", ja: "Umbrella DNS Essentials" }, sku: "BCS-UMB-120", hkd: 432.00, usd: 432 / 7.84, tiersHkd: [{ min: 1, hkd: 432.00 }, { min: 100, hkd: 367.68 }] },
        { id: "amp-ep", label: { zh: "Cisco Secure Endpoint 云端 EDR (按年折算)", "zh-tw": "Cisco Secure Endpoint 雲端 EDR", en: "Cisco Secure Endpoint AMP4E (Annual)", ja: "Secure Endpoint AMP4E (年額)" }, sku: "BCS-AMP-107", hkd: 748.80, usd: 748.80 / 7.84 },
        { id: "webex-3", label: { zh: "Cisco Webex 3.0 会议+云电话全套 (按年)", "zh-tw": "Cisco Webex 3.0 會議+雲電話全套", en: "Webex 3.0 Meetings + Calling (Annual)", ja: "Webex 3.0 会議＋クラウド電話 (年額)" }, sku: "BCS-WBX-106", hkd: 2256.00, usd: 2256 / 7.84 }
      ],
      addon: {
        sku: "BCS-PRJ-CSCO",
        usd: 650,
        recurring: false,
        label: {
          zh: "加购：博迅工程师对接 FortiGate/Cisco VPN、Windows RDP 与 Entra SSO 实施包（US$650）",
          "zh-tw": "加購：博迅工程師對接 FortiGate/Cisco VPN、Windows RDP 與 Entra SSO 實施包（US$650）",
          en: "Add-On: Brocent VPN, Windows RDP & SSO Zero-Trust Integration Setup (US$650)",
          ja: "追加：VPN・Windows RDP・SSO連携構築パッケージ (US$650)"
        }
      },
      highlights: {
        zh: ["官方企业目录价（HKD 未含税，有效期至 2027-02-28）", "Duo Essentials 折合每月仅 HK$24/人，即可为旧版 VPN、服务器远程桌面加上防钓鱼 MFA", "Umbrella DNS 在员工出差漫游时同样自动阻断恶意 C2 与钓鱼链接（100席以上降至 HK$367.68/年）", "Webex 3.0 可与博迅香港企业固网 SIP 号码无缝对接"],
        "zh-tw": ["香港企業目錄價（HKD 未含稅，有效至 2027-02-28）", "折合每月僅 HK$24/人即可保護防火牆 VPN、伺服器 RDP 與雲應用登入", "Umbrella 漫遊客戶端在員工外出時自動攔截惡意釣魚域名", "Webex 3.0 支援對接香港本地固網直線號碼"],
        en: ["Authorized commercial pricing (HKD excl. tax, valid through 2027-02-28)", "Duo Essentials costs just HK$24/user/mo eq. to protect FortiGate/Cisco VPN, RDP & cloud SSO", "Umbrella DNS blocks phishing & C2 callbacks before connection — drops to HK$367.68/yr at 100+ seats", "Webex 3.0 pairs directly with Brocent Hong Kong SIP voice numbering"],
        ja: ["香港法人カタログ価格（HKD税別・2027-02-28迄有効）", "月額換算わずかHK$24/名でVPN・リモートデスクトップ・SSOへMFAを導入可能", "Umbrellaは社外ローミング中もDNS層でマルウェア通信をブロック（100席〜割引）", "Webex 3.0は香港オフィス電話番号（SIP）連携に対応"]
      },
      faq: {
        q: { zh: "我们已经买了 M365 基础版，为什么很多企业还会额外买 Cisco Duo？", "zh-tw": "我們已經買了 M365 基礎版，為甚麼很多企業還會額外買 Cisco Duo？", en: "Why add Cisco Duo if we already use Microsoft 365?", ja: "Microsoft 365利用中の企業がCisco Duoを追加導入する理由は？" },
        a: { zh: "M365 基础 MFA 很难直接保护办公室防火墙 SSL-VPN、本地 Windows 服务器 RDP 登录、Linux SSH 与老旧内部财务系统，而 Cisco Duo 可在 1 天内把所有本地与云端入口统一纳入手机一键认证。", "zh-tw": "M365 基礎 MFA 難以直接保護防火牆 VPN、本地 Windows Server RDP 與內部系統，Cisco Duo 可將所有本地與雲端入口統一納入一鍵認證。", en: "Cisco Duo extends 1-tap MFA and device-hygiene checks beyond M365 to FortiGate/Cisco VPNs, Windows Server RDP, SSH and legacy on-prem apps.", ja: "M365標準MFAでは保護しにくいFWのSSL-VPN接続、WindowsサーバーRDP、SSH、オンプレ基幹システムまでワンプッシュMFAで一元保護できるためです。" }
      }
    },

    {
      id: "avepoint-m365-backup",
      cat: "backup-migr",
      brand: "AvePoint",
      route: "/pricing/avepoint",
      visual: "studio-avepoint",
      ribbon: { zh: "新品上架", "zh-tw": "新品上架", en: "NEW · HK$16.49", ja: "新着・M365保護" },
      ribbonType: "new",
      billingKind: "license_monthly",
      nativeCurrency: "HKD",
      validUntil: "2027-02-28",
      title: {
        zh: "AvePoint Microsoft 365 / Dynamics 云端自动备份 & FLY 跨租户迁移",
        "zh-tw": "AvePoint Microsoft 365 / Dynamics 雲端自動備份 & FLY 跨租戶遷移",
        en: "AvePoint Cloud Backup for M365 / Dynamics 365 & FLY Migration",
        ja: "AvePoint M365 / Dynamics 365 自動クラウドバックアップ＆FLY移行"
      },
      oneLiner: {
        zh: "每日 4 次异地不可变备份，防止员工恶意删库与勒索加密，单封邮件秒级恢复",
        "zh-tw": "每日 4 次異地不可變備份，防止員工惡意刪庫與勒索加密，單封電郵秒級恢復",
        en: "4× daily immutable backup for Exchange, SharePoint, OneDrive, Teams & Dynamics 365",
        ja: "1日4回の不変バックアップでExchange・SharePoint・Teams・D365を完全保護"
      },
      tags: {
        zh: ["微软金牌生态", "每日4次备份"],
        "zh-tw": ["微軟金牌生態", "每日4次備份"],
        en: ["4× Daily Backup", "Granular Restore"],
        ja: ["1日4回自動保存", "高速テナント移行"]
      },
      unitLabel: { zh: "用户/月", "zh-tw": "用戶/月", en: "user/mo", ja: "ユーザー/月" },
      defaultQty: 30,
      variants: [
        { id: "avpt-m365-mo", label: { zh: "M365 全套云备份 (3年保留 · 月付) ★", "zh-tw": "M365 全套雲備份 (3年保留 · 月付) ★", en: "M365 Cloud Backup Core (Monthly) ★", ja: "M365バックアップ (3年保持・月払) ★" }, sku: "BCS-AVPT-340", hkd: 16.49, usd: 16.49 / 7.84, default: true },
        { id: "avpt-m365-yr", label: { zh: "M365 全套云备份 (年一次性付清省18%)", "zh-tw": "M365 全套雲備份 (年付省18%)", en: "M365 Cloud Backup (Annual Upfront · HK$13.5/mo eq.)", ja: "M365バックアップ (年一括割安)" }, sku: "BCS-AVPT-381", hkd: 13.50, usd: 13.50 / 7.84 },
        { id: "avpt-exo", label: { zh: "Exchange 邮箱 + OneDrive 轻量备份", "zh-tw": "Exchange 郵箱 + OneDrive 輕量備份", en: "Exchange + OneDrive Backup", ja: "Exchange + OneDrive バックアップ" }, sku: "BCS-AVPT-344", hkd: 14.50, usd: 14.50 / 7.84 },
        { id: "avpt-d365", label: { zh: "Dynamics 365 ERP/CRM 字段级备份", "zh-tw": "Dynamics 365 ERP/CRM 欄位級備份", en: "Dynamics 365 Cloud Backup", ja: "Dynamics 365 クラウドバックアップ" }, sku: "BCS-AVPT-342", hkd: 29.00, usd: 29.00 / 7.84 },
        { id: "avpt-fly", label: { zh: "AvePoint FLY 跨租户并购迁移 (按月折算)", "zh-tw": "AvePoint FLY 跨租戶併購遷移", en: "AvePoint FLY Tenant Migration (HK$188.58/yr)", ja: "AvePoint FLY テナント間移行" }, sku: "BCS-AVPT-2261", hkd: 15.72, usd: 15.72 / 7.84 }
      ],
      addon: {
        sku: "BCS-PRJ-AVPT",
        usd: 600,
        recurring: false,
        label: {
          zh: "加购：博迅云备份策略初始化配置与年度灾难恢复演练服务（US$600）",
          "zh-tw": "加購：博迅雲備份策略初始化配置與年度災難恢復演練服務（US$600）",
          en: "Add-On: Backup Policy Setup & Annual Restore Drill Service (US$600)",
          ja: "追加：バックアップ初期設計＆年次リストア訓練サービス (US$600)"
        }
      },
      highlights: {
        zh: ["遵循微软责任共担模型：弥补原生回收站清空后无法找回离职删库与勒索损坏的盲区", "自带无限云端加密备份空间，无需企业自备存储服务器", "支持按单封邮件、单个 SharePoint 文件夹、单条 Teams 聊天或 Dynamics 记录精准回滚", "FLY 迁移工具支持并购分拆时的跨租户高速平滑搬迁"],
        "zh-tw": ["彌補微軟原生回收站清空後無法恢復惡意刪庫與勒索加密的盲區", "自帶雲端加密存儲空間，無需自購備份伺服器", "支援單封電郵、單個文檔、Teams 頻道或 Dynamics 記錄精準恢復", "香港企業目錄價有效至 2027-02-28"],
        en: ["Closes Microsoft Shared-Responsibility data-loss gaps from insider deletion or ransomware", "Includes encrypted cloud backup storage — zero storage hardware to manage", "Item-level restore for individual emails, SharePoint permissions, Teams chats & Dynamics records", "Live Brocent HK pricing valid through 2027-02-28"],
        ja: ["Microsoft責任共有モデルで顧客責任となる誤削除・退職者削除・ランサム被害から完全保護", "クラウドストレージ込みのため自社バックアップサーバー不要", "メール1通・ファイル1件・Teamsチャット単位での高速リストアに対応", "香港法人カタログ価格（2027-02-28迄有効）"]
      },
      faq: {
        q: { zh: "M365 里离职员工账号注销后，他的历史邮件备份还能保留吗？", "zh-tw": "M365 裡離職員工賬號註銷後，他的歷史電郵備份還能保留嗎？", en: "Are departed employees' backed-up mailboxes retained after M365 license removal?", ja: "退職者のM365ライセンス削除後もバックアップデータは保持されますか？" },
        a: { zh: "可以保留，帮助企业合规归档历史业务往来，同时释放昂贵的 M365 主许可证供新员工复用。", "zh-tw": "可以保留，幫助企業合規歸檔歷史往來，同時釋放 M365 主許可證供新員工複用。", en: "Yes — historical snapshots remain searchable and restorable per retention policy while freeing up active M365 seats.", ja: "はい。保持期間ポリシーに従い過去データを検索・復元可能な状態で保全しつつ、M365本体ライセンスを再利用できます。" }
      }
    },

    {
      id: "dynamics-gemini-ai",
      cat: "cloud-suite",
      brand: "Google",
      route: "/pricing/google-gemini-business",
      visual: "studio-google-gemini",
      ribbon: { zh: "ERP 与企业AI", "zh-tw": "ERP 與企業AI", en: "ERP & Biz AI", ja: "法人AI & ERP" },
      ribbonType: "new",
      billingKind: "license_monthly",
      nativeCurrency: "HKD",
      validUntil: "2027-02-28",
      title: {
        zh: "Google Workspace + Gemini 企业 AI & Dynamics 365 云财务 ERP",
        "zh-tw": "Google Workspace + Gemini 企業 AI & Dynamics 365 雲財務 ERP",
        en: "Google Workspace + Gemini Enterprise AI & Dynamics 365 Cloud ERP",
        ja: "Google Workspace + Gemini法人AI & Dynamics 365 クラウドERP"
      },
      oneLiner: {
        zh: "企业数据零外泄训练承诺，一站开通 Google Gemini 办公 AI 与跨国多币种云 ERP",
        "zh-tw": "企業數據零外洩訓練承諾，一站開通 Google Gemini 辦公 AI 與跨國多幣種雲 ERP",
        en: "Zero-training enterprise Gemini AI in Gmail/Docs + multi-currency Dynamics 365 ERP",
        ja: "学習利用なしの法人向けGemini AI＆多通貨対応Dynamics 365クラウドERP"
      },
      tags: {
        zh: ["数据不用于训练", "香港对公发票"],
        "zh-tw": ["數據不用於訓練", "香港對公發票"],
        en: ["Enterprise Privacy", "HKD Billing"],
        ja: ["法人データ保護", "HKD請求対応"]
      },
      unitLabel: { zh: "用户/月", "zh-tw": "用戶/月", en: "user/mo", ja: "ユーザー/月" },
      defaultQty: 10,
      variants: [
        { id: "gws-std", label: { zh: "Google Workspace Business Standard (2TB云盘)", "zh-tw": "Google Workspace Business Standard", en: "Google Workspace Business Standard (2TB)", ja: "Google Workspace Standard (2TB)" }, sku: "BCS-GWS-221", hkd: 109.90, usd: 109.90 / 7.84 },
        { id: "gws-gemini", label: { zh: "Google Gemini Enterprise Business 企业 AI ★", "zh-tw": "Google Gemini Enterprise 企業 AI ★", en: "Google Gemini Enterprise Business AI ★", ja: "Google Gemini 法人AIアドオン ★" }, sku: "BCS-GWS-2256", hkd: 164.85, usd: 164.85 / 7.84, default: true },
        { id: "gws-plus", label: { zh: "Google Workspace Business Plus (5TB+Vault)", "zh-tw": "Google Workspace Business Plus", en: "Google Workspace Business Plus (5TB)", ja: "Google Workspace Plus (5TB)" }, sku: "BCS-GWS-211", hkd: 172.70, usd: 172.70 / 7.84 },
        { id: "d365-bc", label: { zh: "Microsoft Dynamics 365 Business Central 云 ERP", "zh-tw": "Dynamics 365 Business Central 雲 ERP", en: "Dynamics 365 Business Central Essentials ERP", ja: "Dynamics 365 Business Central ERP" }, sku: "BCS-D365-1111", hkd: 659.86, usd: 659.86 / 7.84 },
        { id: "d365-sales", label: { zh: "Dynamics 365 Sales Enterprise 销售 CRM (Attach)", "zh-tw": "Dynamics 365 Sales CRM (Attach)", en: "Dynamics 365 Sales Enterprise Attach", ja: "Dynamics 365 Sales CRM (Attach)" }, sku: "BCS-D365-915", hkd: 164.96, usd: 164.96 / 7.84 }
      ],
      highlights: {
        zh: ["官方企业目录价（HKD 未含税，有效期至 2027-02-28）", "Gemini 企业版原生嵌入 Gmail、Docs、Sheets 与 Meet，承诺企业输入数据绝不用于公共模型训练", "Dynamics 365 Business Central 支持中、港、新跨国多账套财务合并、多币种汇率与进销存管理", "支持对公月结/年结账单，免除海外企业卡风控断服风险"],
        "zh-tw": ["香港企業目錄價（有效至 2027-02-28）", "Gemini 企業版深度集成 Gmail / Docs / Meet，承諾企業數據絕不用於外部訓練", "Dynamics 365 Business Central 支援多公司多幣種合併財務與供應鏈管理", "正規企業對公結算開票"],
        en: ["Authorized commercial pricing (HKD excl. tax, valid through 2027-02-28)", "Gemini Business AI embedded in Gmail, Docs, Sheets & Meet with strict zero-data-training privacy", "Dynamics 365 Business Central unifies multi-company APAC accounting, FX & supply chain", "Direct corporate invoice billing without credit-card interruptions"],
        ja: ["香港法人カタログ価格（2027-02-28迄有効）", "Gmail・Docs・Meetに統合された法人向けGemini AI（社内データの外部AI学習利用なし）", "Dynamics 365 Business Centralでアジア複数法人の多通貨会計・購買在庫を一元管理", "安心の法人請求書払い対応"]
      },
      faq: {
        q: { zh: "员工用免费个人 AI 账号和公司采购 Gemini 企业版有什么本质区别？", "zh-tw": "員工用免費個人 AI 賬號和公司採購 Gemini 企業版有甚麼本質區別？", en: "How does Gemini Enterprise differ from consumer AI accounts?", ja: "個人向け無料AIと法人向けGemini Enterpriseの違いは何ですか？" },
        a: { zh: "免费个人版默认可能留存对话用于模型优化，存在客户合同与财务泄密风险；企业版受 Workspace 商业数据保护协议约束，对话不留存、不外泄，且归属企业 IT 统一审计管控。", "zh-tw": "個人版存在商業機密外洩風險；企業版受商業數據保護協議約束，數據零外訓且受企業 IT 權限管控。", en: "Enterprise Gemini enforces commercial data protection — prompts and files never leave your Workspace tenant or train public models.", ja: "法人版は商用データ保護規約が適用され、入力した契約書や財務データが外部モデルの学習に使われることはありません。" }
      }
    },

    {
      id: "dropbox-business-sign",
      cat: "cloud-suite",
      brand: "Dropbox",
      route: "/pricing/dropbox",
      visual: "studio-dropbox",
      ribbon: { zh: "新品上架", "zh-tw": "新品上架", en: "NEW · Cloud", ja: "新着・クラウド" },
      ribbonType: "new",
      billingKind: "license_monthly",
      nativeCurrency: "HKD",
      validUntil: "2027-02-28",
      title: {
        zh: "Dropbox Business 企业高速协同云盘 & Dropbox Sign 电子签章",
        "zh-tw": "Dropbox Business 企業高速協同雲盤 & Dropbox Sign 電子簽章",
        en: "Dropbox Business Team Cloud Storage & Dropbox Sign eSignature",
        ja: "Dropbox Business 法人高速クラウドストレージ＆Dropbox Sign 電子署名"
      },
      oneLiner: {
        zh: "跨国大型设计稿、视频与工程文件块级增量秒传，支持 180 天勒索版本回滚",
        "zh-tw": "跨國大型設計稿、影片與工程檔案塊級增量秒傳，支援 180 天勒索版本回滾",
        en: "Block-level delta sync for large CAD/media files, 180-day rewind & legal eSignature",
        ja: "大容量CAD・動画の差分高速同期、180日巻き戻し復元、法的監査証跡付き電子契約"
      },
      tags: {
        zh: ["大文件秒同步", "港币对公账单"],
        "zh-tw": ["大檔案秒同步", "港幣對公賬單"],
        en: ["5TB+ Team Pool", "eSignature"],
        ja: ["5TB〜共有容量", "電子契約対応"]
      },
      unitLabel: { zh: "用户/月", "zh-tw": "用戶/月", en: "user/mo", ja: "ユーザー/月" },
      defaultQty: 10,
      variants: [
        { id: "dbx-std", label: { zh: "Business Standard 标准团队版 (5TB 共享) ★", "zh-tw": "Business Standard 標準團隊版 (5TB) ★", en: "Business Standard (5TB Pool) ★", ja: "Business Standard (5TB共有) ★" }, sku: "BCS-DBX-75", hkd: 116.55, usd: 116.55 / 7.84, default: true },
        { id: "dbx-srv", label: { zh: "Business + Server Integration 服务器同步版", "zh-tw": "Business + Server 伺服器同步版", en: "Business + Server Integration", ja: "Business + サーバー連携版" }, sku: "BCS-DBX-74", hkd: 155.10, usd: 155.10 / 7.84 },
        { id: "dbx-adv", label: { zh: "Business Advanced 高级版 (弹性大容量+审计)", "zh-tw": "Business Advanced 高級審計版", en: "Business Advanced (Audit + Tiered Storage)", ja: "Business Advanced (大容量＋監査)" }, sku: "BCS-DBX-72", hkd: 186.48, usd: 186.48 / 7.84 },
        { id: "dbx-sign", label: { zh: "Dropbox Sign (原HelloSign) 企业电子签 (按月折算)", "zh-tw": "Dropbox Sign 企業電子簽章", en: "Dropbox Sign Enterprise eSignature (HK$372.96/yr)", ja: "Dropbox Sign 法人電子署名" }, sku: "BCS-DBX-302", hkd: 31.08, usd: 31.08 / 7.84 }
      ],
      highlights: {
        zh: ["块级差分同步专利：修改几百 MB 的 PSD / AutoCAD 图纸仅上传变动字节，跨国传输极快", "外发客户链接支持密码保护、有效期截止与禁止下载仅在线预览", "离职员工设备一键远程擦除企业同步文件夹", "Dropbox Sign 提供防篡改数字指纹与国际合规电子合同签署审计链"],
        "zh-tw": ["塊級差分同步技術：修改大型設計圖紙僅上傳變動字節，跨國同步極快", "外發連結支援密碼、到期日與禁止下載權限控制", "離職員工電腦一鍵遠程擦除企業資料夾", "香港企業目錄價有效期至 2027-02-28"],
        en: ["Patented block-level delta sync transfers only modified bytes on multi-GB CAD/video files", "Password-protected, expiring external client links with download disablement", "1-click remote wipe of corporate folders when employees offboard", "Dropbox Sign adds legally binding tamper-evident contract eSignatures"],
        ja: ["独自のブロック差分同期により、数百MBのCADや動画も変更差分のみ超高速同期", "パスワード・有効期限・ダウンロード禁止設定付きの安全な社外共有リンク", "退職・紛失端末からの企業フォルダ遠隔ワイプ機能", "香港法人カタログ価格（2027-02-28迄有効）"]
      },
      faq: {
        q: { zh: "Dropbox Business 最低几席起订？", "zh-tw": "Dropbox Business 最低幾席起訂？", en: "What is the minimum seat count for Dropbox Business?", ja: "Dropbox Businessの最小契約席数は何席からですか？" },
        a: { zh: "团队版标准 3 个用户起订，合约期内可随时按需增购席位或扩容 10TB 存储包。", "zh-tw": "團隊版標準 3 個用戶起訂，合約期內可隨時增購席位。", en: "Dropbox Business starts at just 3 seats and scales anytime with optional 10TB storage add-ons.", ja: "最小3ユーザーから契約可能で、途中での席数追加や10TB容量追加にも柔軟に対応します。" }
      }
    },

    {
      id: "crowdstrike-falcon",
      cat: "cyber-sec",
      brand: "CrowdStrike",
      route: "/pricing/crowdstrike",
      visual: "studio-crowdstrike",
      billingKind: "license_annual",
      validUntil: "2027-06-30",
      title: {
        zh: "CrowdStrike Falcon 云原生终端安全 EDR 与威胁情报订阅",
        "zh-tw": "CrowdStrike Falcon 雲原生終端保安 EDR 與威脅情報訂閱",
        en: "CrowdStrike Falcon Cloud-Native NGAV & Enterprise EDR",
        ja: "CrowdStrike Falcon クラウドネイティブNGAV & EDR"
      },
      oneLiner: {
        zh: "Gartner 魔力象限领导者，秒级云端传感器部署，深受外资金融机构青睐",
        "zh-tw": "Gartner 魔力象限領導者，秒級雲端傳感器部署，深受外資金融機構青睞",
        en: "Gartner Magic Quadrant Leader — single lightweight sensor with instant cloud telemetry",
        ja: "金融・外資系企業で標準採用される軽量クラウドネイティブEDR"
      },
      tags: {
        zh: ["Gartner领导者", "云原生轻量"],
        "zh-tw": ["Gartner領導者", "雲原生輕量"],
        en: ["MQ Leader", "Zero Reboot"],
        ja: ["金融機関実績", "再起動不要"]
      },
      unitLabel: { zh: "终端/年", "zh-tw": "終端/年", en: "device/yr", ja: "台/年" },
      defaultQty: 25,
      variants: [
        { id: "cs-go", label: { zh: "Falcon Go 轻量防勒索版 (中小团队)", "zh-tw": "Falcon Go 輕量防勒索版", en: "Falcon Go (NGAV + USB Control)", ja: "Falcon Go (NGAV＋USB制御)" }, sku: "CS-FLC-GO", usd: 59.99 },
        { id: "cs-pro", label: { zh: "Falcon Pro 企业标准版 (含威胁情报) ★", "zh-tw": "Falcon Pro 企業標準版 ★", en: "Falcon Pro (NGAV + Threat Intel) ★", ja: "Falcon Pro (脅威インテリジェンス) ★" }, sku: "CS-FLC-PRO", usd: 99.99, default: true },
        { id: "cs-ent", label: { zh: "Falcon Enterprise 旗舰 EDR + ThreatGraph", "zh-tw": "Falcon Enterprise 旗艦 EDR", en: "Falcon Enterprise (Full EDR)", ja: "Falcon Enterprise (フルEDR)" }, sku: "CS-FLC-ENT", usd: 184.99 }
      ],
      highlights: {
        zh: ["安装无需重启服务器或高管电脑，后台 CPU 占用低于 1%", "内置 USB 外接移动硬盘细粒度读写管控", "满足欧美跨国总部及私募基金LP网络安全尽调合规要求", "可搭配博迅 7×24 安全策略运维与隔离处置"],
        "zh-tw": ["安裝無需重啟伺服器，CPU 佔用低於 1%", "內置 USB 隨身碟讀寫白名單管控", "滿足跨國總部與金融合規盡調要求", "支援多幣種企業對公採購"],
        en: ["Deploys in seconds with zero reboot and <1% CPU footprint", "Built-in USB device control and automated ransomware containment", "Meets global HQ and financial institution audit requirements", "Optional Brocent managed alert triage & policy tuning"],
        ja: ["再起動不要で数秒で導入完了、CPU負荷1%未満の超軽量設計", "USBデバイス制御および自動ランサムウェア封じ込め機能", "欧米本社・金融機関のセキュリティ監査基準に適合", "博迅による初期ポリシー設計・運用支援も追加可能"]
      },
      faq: {
        q: { zh: "CrowdStrike 和 Bitdefender 该怎么选？", "zh-tw": "CrowdStrike 和 Bitdefender 該怎麼選？", en: "How should we choose between CrowdStrike and Bitdefender?", ja: "CrowdStrikeとBitdefenderはどのように使い分ければよいですか？" },
        a: { zh: "若欧美总部或金融审计指定 Falcon 生态，选 CrowdStrike；若追求更高性价比的完整 EDR/MDR 及 15–50 席阶梯批发折扣，Bitdefender GravityZone 综合采购成本可节省约 40%–55%。", "zh-tw": "若歐美總部指定選 CrowdStrike；若追求更高性價比的完整 EDR/MDR 階梯價，Bitdefender 可節省約 40%–55%。", en: "Choose CrowdStrike when mandated by global HQ/financial compliance; choose Bitdefender GravityZone for 40%–55% lower volume-tiered EDR/MDR TCO.", ja: "欧米本社指定や金融監査要件がある場合はCrowdStrike、高いコストパフォーマンスで段階割引EDR/MDRを導入したい場合はBitdefenderが最適です。" }
      }
    },

    {
      id: "veeam-acronis-dr",
      cat: "backup-migr",
      brand: "Veeam",
      route: "/pricing/veeam",
      visual: "studio-veeam",
      billingKind: "license_annual",
      validUntil: "2027-02-28",
      title: {
        zh: "Veeam 虚拟机/M365 企业备份 & Acronis 云灾备与 Hexnode 终端管控",
        "zh-tw": "Veeam 虛擬機/M365 企業備份 & Acronis 雲災備與 Hexnode 終端管控",
        en: "Veeam Backup, Acronis Cyber Protect & Hexnode UEM / V-Key",
        ja: "Veeam仮想環境バックアップ・Acronis災対・Hexnode MDM"
      },
      oneLiner: {
        zh: "覆盖本地 VMware/Hyper-V 服务器整机瞬时恢复及 iOS/Android/Mac 移动设备统一管控",
        "zh-tw": "覆蓋本地 VMware/Hyper-V 伺服器整機瞬時恢復及移動設備統一管控",
        en: "VMware/Hyper-V instant VM recovery, Acronis cloud DR & cross-platform MDM",
        ja: "VMware/Hyper-Vサーバー即時復旧、AcronisクラウドDR、モバイルMDM統制"
      },
      tags: {
        zh: ["机房防勒索必备", "官方授权"],
        "zh-tw": ["機房防勒索必備", "官方授权"],
        en: ["Immutable DR", "UEM / MDM"],
        ja: ["ランサム対策", "MDM統合"]
      },
      unitLabel: { zh: "套/年", "zh-tw": "套/年", en: "license/yr", ja: "本/年" },
      defaultQty: 5,
      variants: [
        { id: "veeam-m365", label: { zh: "Veeam Backup for M365 (HK$166.28/年)", "zh-tw": "Veeam Backup for M365 (HK$166.28/年)", en: "Veeam Backup for M365 (HK$166.28/user/yr)", ja: "Veeam Backup for M365 (年額)" }, sku: "BCS-VEE-286", usd: 166.28 / 7.84, default: true },
        { id: "veeam-vul", label: { zh: "Veeam Data Platform 虚拟机/服务器许可 (每负载/年)", "zh-tw": "Veeam Data Platform 伺服器許可", en: "Veeam Data Platform Essentials (Per Workload/yr)", ja: "Veeam Data Platform (サーバー/年)" }, sku: "VEE-DP-VUL", usd: 108.00 },
        { id: "acronis-wk", label: { zh: "Acronis Cyber Protect 整机云灾备 (每工作负载/年)", "zh-tw": "Acronis Cyber Protect 整機雲災備", en: "Acronis Cyber Protect Standard (Per Workload/yr)", ja: "Acronis Cyber Protect (年額)" }, sku: "BCS-ACR-2354", usd: 69.00 },
        { id: "hexnode-pro", label: { zh: "Hexnode UEM 手机/平板/Mac 跨平台 MDM (每台/年)", "zh-tw": "Hexnode UEM 跨平台設備管控", en: "Hexnode UEM Pro MDM (US$2.20/mo × 12)", ja: "Hexnode UEM Pro MDM (年額)" }, sku: "BCS-HEX-3683", usd: 26.40 },
        { id: "vkey-vos", label: { zh: "V-Key V-OS 金融级移动身份安全 SDK/许可 (每年)", "zh-tw": "V-Key V-OS 金融級移動身份安全", en: "V-Key V-OS Trusted Identity (HK$24/mo × 12)", ja: "V-Key V-OS モバイル認証 (年額)" }, sku: "BCS-VKY-1920", usd: (24 * 12) / 7.84 }
      ],
      highlights: {
        zh: ["Veeam 支持不可变备份存储库（Immutable Repository），即使管理员密码被盗勒索软件也无法删除备份", "Instant VM Recovery 技术可在几分钟内直接从备份文件拉起故障业务服务器", "Hexnode UEM（US$2.20/月起）轻松锁定企业 iPad、POS 终端、安卓扫码枪与 Mac", "可搭配群晖 Synology NAS 构建“本地高速恢复 + 云端异地容灾”3-2-1 架构"],
        "zh-tw": ["支援不可變備份存儲庫，杜絕勒索軟件連同備份一併加密", "Instant VM Recovery 分鐘級拉起故障伺服器", "Hexnode UEM 統一鎖定企業 iPad、門市 POS 與辦公電腦", "可搭配群暉 NAS 構建 3-2-1 異地容災架構"],
        en: ["Immutable backup repositories prevent ransomware from encrypting or wiping backups", "Instant VM Recovery boots failed servers directly from backup storage in minutes", "Hexnode UEM (Brocent US$2.20/mo) manages iOS, Android, macOS, Windows & kiosk devices", "Pair with Synology NAS for complete 3-2-1 hybrid disaster recovery"],
        ja: ["イミュータブル（書き換え不能）バックアップによりランサムウェアのバックアップ破壊を防止", "障害発生時も数分で仮想サーバーを即時起動（Instant VM Recovery）", "Hexnode UEMでiPad・Android・Mac・キオスク端末を一元管理", "Synology NASと組み合わせた3-2-1ハイブリッドBCP構成に対応"]
      },
      faq: {
        q: { zh: "本地机房只有 2 台物理服务器跑了 8 台虚拟机，怎么算 Veeam 授权数量？", "zh-tw": "本地機房只有 2 台實體機跑了 8 台虛擬機，怎麼算 Veeam 授權數量？", en: "How is Veeam licensed for virtual machines?", ja: "仮想サーバーのVeeamライセンス数はどのようにカウントしますか？" },
        a: { zh: "按需保护的虚拟机/服务器数量（VUL 通用许可，通常 5 个负载一包起订）灵活购买，以后迁移上云也可直接平滑带走许可，不浪费投资。", "zh-tw": "按需保護的虛擬機數量（VUL 通用許可，5 個負載起）計算，日後上雲亦可平滑沿用。", en: "Veeam Universal License (VUL) counts protected workloads (sold in 5-instance packs) and is portable across on-prem VMs and cloud instances.", ja: "保護対象のVM/サーバー台数単位（VUL：5ライセンス単位〜）でカウントし、将来のクラウド移行時もライセンスを持ち運べます。" }
      }
    },

    
    {
      id: "lenovo-thinkpad-enterprise",
      cat: "pc-office",
      brand: "Lenovo",
      bestseller: true,
      route: "/pricing/enterprise-endpoints-workstations",
      visual: "studio-thinkpad",
      ribbon: { zh: "中/港/新直发", "zh-tw": "中/港/新直發", en: "CN · HK · SG", ja: "中・港・新配送" },
      ribbonType: "brand",
      billingKind: "hardware_rfq",
      rfqMode: true,
      validUntil: "Live Channel Lock",
      title: {
        zh: "Lenovo ThinkPad T14 Gen 6 / X1 Carbon 企业商用 AI 笔记本直采",
        "zh-tw": "Lenovo ThinkPad T14 Gen 6 / X1 Carbon 企業商用 AI 手提電腦直採",
        en: "Lenovo ThinkPad T14 Gen 6 & X1 Carbon Commercial AI Notebooks",
        ja: "Lenovo ThinkPad T14 Gen 6 / X1 Carbon 法人向け標準モバイルPC"
      },
      oneLiner: {
        zh: "中港新三地正规行货供应，支持当地键盘布局、3年原厂上门保修与 Autopilot 预装寄送",
        "zh-tw": "中港新三地正規行貨供應，支援當地鍵盤佈局、3年原廠上門保修與 Autopilot 預裝寄送",
        en: "Local SG/HK/CN authorized commercial supply with regional keyboard, 3Y Premier Onsite & Autopilot staging",
        ja: "シンガポール・香港・中国現地正規調達＋3年オンサイト保守＋初期設定配送"
      },
      tags: {
        zh: ["三地当地行货", "支持预装直发"],
        "zh-tw": ["三地當地行貨", "支援預裝直發"],
        en: ["Local Warranty", "Zero-Touch Ready"],
        ja: ["現地メーカー保証", "キッティング対応"]
      },
      unitLabel: { zh: "台", "zh-tw": "台", en: "unit", ja: "台" },
      defaultQty: 5,
      variants: [
        { id: "tp-t14-u5", label: { zh: "ThinkPad T14 Gen 6 (Ultra 5 / 32G / 512G) 主力款 ★", "zh-tw": "ThinkPad T14 Gen 6 (Ultra 5 / 32G / 512G) ★", en: "ThinkPad T14 Gen 6 (Ultra 5 / 32GB / 512GB) ★", ja: "ThinkPad T14 Gen 6 (Ultra 5 / 32G / 512G) ★" }, sku: "21QG002MSG", rfq: true, default: true },
        { id: "tp-t14-u7", label: { zh: "ThinkPad T14 Gen 6 (Ultra 7 vPro / 32G / 1TB) 研发款", "zh-tw": "ThinkPad T14 Gen 6 (Ultra 7 vPro / 32G / 1TB)", en: "ThinkPad T14 Gen 6 (Ultra 7 vPro / 32GB / 1TB)", ja: "ThinkPad T14 Gen 6 (Ultra 7 vPro / 32G / 1TB)" }, sku: "21QG004XSG", rfq: true },
        { id: "tp-x1c", label: { zh: "ThinkPad X1 Carbon Gen 13 旗舰高管超轻本 (986g)", "zh-tw": "ThinkPad X1 Carbon Gen 13 旗艦高管本", en: "ThinkPad X1 Carbon Gen 13 Executive Ultrabook", ja: "ThinkPad X1 Carbon Gen 13 役員向け超軽量" }, sku: "21NS-X1C13", rfq: true },
        { id: "tp-e14", label: { zh: "ThinkPad E14 Gen 6 (16G / 512G) 高性价比行政款", "zh-tw": "ThinkPad E14 Gen 6 (16G / 512G) 行政款", en: "ThinkPad E14 Gen 6 (16GB / 512GB) Operations", ja: "ThinkPad E14 Gen 6 (16G / 512G) 事務標準" }, sku: "21M7-E14G6", rfq: true }
      ],
      addon: {
        sku: "BCS-WAA-STAGE",
        usd: 45,
        perUnit: true,
        recurring: false,
        label: {
          zh: "加购：博迅当地中心开箱验机、Intune/Autopilot 零接触加域预装、贴资产标并顺丰/DHL直送工位（US$45/台）",
          "zh-tw": "加購：博迅當地中心開箱驗機、Intune/Autopilot 預裝、貼資產標並直送員工工位（US$45/台）",
          en: "Add-On: Autopilot/Intune Enrollment, Asset Tagging & Direct-to-Employee Shipping (US$45/unit)",
          ja: "追加：開梱検品・Autopilot/Intuneキッティング・資産ラベル貼付・社員宅/拠点直送 (US$45/台)"
        }
      },
      highlights: {
        zh: ["统一跨国标准机型：一处下单即可分别在香港、新加坡、上海/深圳当地渠道出库并享受当地原厂上门联保", "预装 Windows 11 Pro 专业版，完美兼容企业域控、BitLocker 磁盘加密与硬件 TPM 2.0", "支持按实时库存获取正式报价单，自报价单签发日起锁定价格 7–14 天", "可选博迅 WaaS 库房代存备机，新员工入职提前 48 小时直接发往家里或工位"],
        "zh-tw": ["一處下單即可分別在香港、新加坡、中國內地當地出庫並享受當地原廠上門保修", "預裝 Windows 11 Pro 專業版，兼容企業域控與 BitLocker 加密", "支援按即時庫存獲取正式報價單，鎖定價格 7–14 天", "可選博迅 WaaS 庫房代管備機，新員工入職直送到家"],
        en: ["Standardize corporate specs across SG, HK & Mainland China with local country warranty & power cords", "Ships with Windows 11 Pro commercial license & hardware TPM 2.0 for BitLocker/Intune", "Brocent Expiry-Gate protected: add to Quote Cart for same-day locked Authorized channel pricing", "Optional WaaS buffer-stock warehousing for 48-hour new-hire laptop dispatch"],
        ja: ["シンガポール・香港・中国本土で統一スペックの法人PCを現地正規ルートから調達（現地電源・現地保証付）", "Windows 11 Pro標準搭載、Intune・BitLocker・Windows Autopilotに完全対応", "最新在庫に基づき正式見積書を発行（7〜14日間価格固定）", "博迅倉庫での予備機保管（WaaS）・入社者への個別発送もワンストップ対応"]
      },
      faq: {
        q: { zh: "为什么商用电脑显示“当日渠道锁价”而不是固定标价？", "zh-tw": "為甚麼商用電腦顯示「當日渠道鎖價」而不是固定標價？", en: "Why are commercial laptops quoted via same-day channel lock?", ja: "法人PCが固定価格ではなく「当日価格ロック（RFQ）」となっている理由は？" },
        a: { zh: "商用电脑受配置批次与汇率影响存在日常价格波动。将所需型号与数量加入购物车提交后，我们将在 2 个工作小时内确认实时库存并出具正式报价单。", "zh-tw": "商用 PC 渠道批次隨庫存與匯率雙週浮動，Brocent 自動屏蔽過期批次。加入購物車提交後 2 小時內即可獲得當日有效鎖價單。", en: "Distributor PC batch pricing updates bi-weekly with RAM/FX shifts (and Brocent automatically suppresses lapsed SG/HK batches). Submit your cart for a firm locked quote within 2 business hours.", ja: "法人PCの卸ロット価格は在庫・為替により隔週で変動し、期限切れロットの誤提示を防ぐためです。カートから送信後、2営業時間以内に当日有効な確定見積を回答します。" }
      }
    },

    {
      id: "dell-hp-workstations",
      cat: "pc-office",
      brand: "Dell",
      route: "/pricing/enterprise-endpoints-workstations",
      visual: "studio-dellpro",
      ribbon: { zh: "商用直采", "zh-tw": "商用直採", en: "vPro & AI", ja: "vPro・AI PC" },
      ribbonType: "brand",
      billingKind: "hardware_rfq",
      rfqMode: true,
      validUntil: "Live Channel Lock",
      title: {
        zh: "Dell Pro 商用笔记本、HP ZBook AI 移动工作站 & 27寸升降显示器",
        "zh-tw": "Dell Pro 商用手提電腦、HP ZBook AI 行動工作站 & 27吋升降顯示器",
        en: "Dell Pro vPro Laptops, HP ZBook AI Workstations & USB-C Monitors",
        ja: "Dell Pro vProノート・HP ZBook AIワークステーション・USB-Cモニター"
      },
      oneLiner: {
        zh: "面向高管、量化交易、研发与建筑 CAD 团队的高算力商用终端与双屏工位套装",
        "zh-tw": "面向高管、量化交易、研發與建築 CAD 團隊的高算力商用終端與雙屏工位套裝",
        en: "Intel vPro fleet notebooks, ISV-certified 16\" AI workstations & single-cable USB-C monitors",
        ja: "開発・金融クオンツ・CAD向け高性能ワークステーション＆USB-C給電モニター"
      },
      tags: {
        zh: ["原厂ProSupport", "一线通显示器"],
        "zh-tw": ["原廠ProSupport", "一線通顯示器"],
        en: ["ProSupport Onsite", "90W USB-C Hub"],
        ja: ["3年オンサイト", "USB-C給電90W"]
      },
      unitLabel: { zh: "台", "zh-tw": "台", en: "unit", ja: "台" },
      defaultQty: 5,
      variants: [
        { id: "dell-p14", label: { zh: "Dell Pro 7 14 (Ultra 7 vPro / 32G / 1TB) 高管研发款 ★", "zh-tw": "Dell Pro 7 14 (Ultra 7 vPro / 32G / 1TB) ★", en: "Dell Pro 7 14 (Ultra 7 vPro / 32GB / 1TB) ★", ja: "Dell Pro 7 14 (Ultra 7 vPro / 32G / 1TB) ★" }, sku: "DP7P714260", rfq: true, default: true },
        { id: "dell-p13", label: { zh: "Dell Pro 13 Plus (Ultra 5 / 16G / 512G) 轻薄差旅款", "zh-tw": "Dell Pro 13 Plus (16G / 512G) 輕薄款", en: "Dell Pro 13 Plus (Ultra 5 / 16GB / 512GB)", ja: "Dell Pro 13 Plus (16G / 512G) 軽量モバイル" }, sku: "DP13-PLUS", rfq: true },
        { id: "hp-zbook", label: { zh: "HP ZBook 8 G2a 16寸 AI 移动工作站 (Ryzen AI Pro)", "zh-tw": "HP ZBook 8 G2a 16吋 AI 行動工作站", en: "HP ZBook 8 G2a 16\" AI Mobile Workstation", ja: "HP ZBook 8 G2a 16型 ワークステーション" }, sku: "DS3X7AT", rfq: true },
        { id: "dell-mon27", label: { zh: "Dell 27英寸 90W USB-C 一线通升降护眼显示器", "zh-tw": "Dell 27吋 90W USB-C 一線通升降顯示器", en: "Dell 27\" USB-C 90W Hub Ergonomic Monitor", ja: "Dell 27型 USB-C 90W給電昇降モニター" }, sku: "DELL-P2725HE", rfq: true }
      ],
      addon: {
        sku: "BCS-WAA-DESK",
        usd: 45,
        perUnit: true,
        recurring: false,
        label: {
          zh: "加购：系统预装或新办公室工位支架安装与桌面隐藏理线交付（US$45/台）",
          "zh-tw": "加購：系統預裝或新辦公室工位支架安裝與桌面隱藏理線交付（US$45/台）",
          en: "Add-On: OS Staging or On-Site Desk Arm Mounting & Cable Dressing (US$45/unit)",
          ja: "追加：OSキッティングまたは現地デスク設置・配線整理 (US$45/台)"
        }
      },
      highlights: {
        zh: ["Dell Pro 系列全面升级模块化 USB-C 接口与军规抗摔机身，配原厂 ProSupport 次日上门维修", "HP ZBook 16 英寸移动工作站通过 AutoCAD / SolidWorks / 金融多屏专业认证", "Dell USB-C Hub 显示器自带 RJ45 有线网口与 90W 反向充电，一根线解决笔记本供电、投屏与上网", "支持中/港/新大批量新办公室同步到货验收与工位摆放"],
        "zh-tw": ["配原廠 ProSupport 次日上門維修服務", "HP ZBook 通過專業 CAD / 金融多屏高負載認證", "USB-C 顯示器自帶有線網口與 90W 供電，一根線解決投屏、充電與上網", "支援新辦公室批量到貨驗收與工位安裝"],
        en: ["Backed by Dell ProSupport & HP Next-Business-Day onsite hardware warranty", "HP ZBook 16\" ISV-certified for quant trading, CAD/BIM & local LLM workloads", "USB-C Hub monitors deliver 90W charging, RJ45 Ethernet & display over a single cable", "Bulk office rollout delivery & desk installation across APAC"],
        ja: ["Dell ProSupport / HP 翌営業日オンサイト保守対応の法人専用モデル", "HP ZBookは金融トレーディング・CAD・AI開発の高負荷業務に最適", "USB-Cハブモニターならケーブル1本で90W給電・有線LAN・画面出力が完結", "新オフィス開設時の一括納品・デスク設置配線まで手配可能"]
      },
      faq: {
        q: { zh: "新办公室买 30 台显示器，博迅可以派人上门拆箱安装并把线理好吗？", "zh-tw": "新辦公室買 30 台顯示器，博迅可以派人上門拆箱安裝並把線理好嗎？", en: "Can Brocent unbox, mount and cable-manage 30+ monitors at our new office?", ja: "新オフィス向けにモニター30台を購入した場合、開梱設置や配線整理も依頼できますか？" },
        a: { zh: "完全可以！勾选上方工位安装附加项或搭配新办公室交钥匙工程，博迅现场团队会完成拆箱、支架组装、线槽理线、包材清运并出具《到货验收报告》。", "zh-tw": "完全可以！博迅現場團隊會完成拆箱、支架安裝、隱藏理線、包材清運並出具《到貨驗收報告》。", en: "Yes — our field engineers unbox, mount, dress cables, remove packaging waste and sign off an itemized Equipment Acceptance Report.", ja: "はい。現地エンジニアが開梱・スタンド組立・ケーブル整理・梱包材回収まで行い、納品検収レポートを提出します。" }
      }
    },

    {
      id: "fortinet-fortigate",
      cat: "network-nas",
      brand: "Fortinet",
      bestseller: true,
      route: "/pricing/fortinet",
      visual: "studio-fortigate",
      billingKind: "hardware",
      validUntil: "2027-06-30",
      title: {
        zh: "Fortinet FortiGate 企业下一代防火墙 (NGFW) 与 SD-WAN 安全网关",
        "zh-tw": "Fortinet FortiGate 企業下一代防火牆 (NGFW) 與 SD-WAN 保安閘道",
        en: "Fortinet FortiGate Next-Gen Firewall (NGFW) & SD-WAN Appliances",
        ja: "Fortinet FortiGate 次世代ファイアウォール(NGFW) & SD-WAN機器"
      },
      oneLiner: {
        zh: "跨国分支组网标配：集 IPS 入侵防御、双宽带自动切换、IPsec/SSL-VPN 于一体",
        "zh-tw": "跨國分支組網標配：集 IPS 入侵防禦、雙寬頻自動切換、IPsec/SSL-VPN 於一體",
        en: "ASIC-accelerated IPS firewall, dual-ISP failover & branch-to-HQ SD-WAN / VPN",
        ja: "専用ASIC搭載：IPS防御・回線冗長化・拠点間SD-WAN/VPNを1台に統合"
      },
      tags: {
        zh: ["分支机房标配", "双机热备可选"],
        "zh-tw": ["分支機房標配", "雙機熱備可選"],
        en: ["SD-WAN Native", "UTM Bundle"],
        ja: ["拠点FW定番", "UTM保守込可"]
      },
      unitLabel: { zh: "台", "zh-tw": "台", en: "unit", ja: "台" },
      defaultQty: 1,
      variants: [
        { id: "fg-40f", label: { zh: "FortiGate 40F (适合 1–25 人小型办公室 · 含1年UTM)", "zh-tw": "FortiGate 40F (1–25人辦公室 · 含1年UTM)", en: "FortiGate 40F + 1Y UTP (Up to 25 Users)", ja: "FortiGate 40F + 1年UTP (〜25名拠点)" }, sku: "FG-40F-BDL", usd: 590 },
        { id: "fg-60f", label: { zh: "FortiGate 60F (适合 25–80 人中型分支 · 含1年UTM) ★", "zh-tw": "FortiGate 60F (25–80人分支 · 含1年UTM) ★", en: "FortiGate 60F + 1Y UTP (25–80 Users) ★", ja: "FortiGate 60F + 1年UTP (25〜80名) ★" }, sku: "FG-60F-BDL", usd: 890, default: true },
        { id: "fg-100f", label: { zh: "FortiGate 100F 1U机架式 (80–250人区域总部 · 万兆光口)", "zh-tw": "FortiGate 100F 1U機架式 (80–250人總部)", en: "FortiGate 100F 1U Rack + 1Y UTP (80–250 Users)", ja: "FortiGate 100F 1Uラック + 1年UTP (〜250名)" }, sku: "FG-100F-BDL", usd: 2650 }
      ],
      addon: {
        sku: "BCS-OPS-FW1",
        usd: 47.47,
        recurring: true,
        label: {
          zh: "加购：博迅 7×24 防火墙监控、配置自动备份与高危漏洞固件升级代维（US$47.47/月）",
          "zh-tw": "加購：博迅 7×24 防火牆監控、配置備份與高危漏洞韌體升級代維（US$47.47/月）",
          en: "Add-On: Brocent 24×7 Firewall Monitoring, Config Backup & Patch Ops (US$47.47/mo)",
          ja: "追加：24×7 FW死活監視・設定バックアップ・脆弱性パッチ保守 (US$47.47/月)"
        }
      },
      highlights: {
        zh: ["硬件 SPU 芯片加速：开启完整病毒扫描与 IPS 入侵防御也不拖慢千兆宽带网速", "内置企业级 SD-WAN：主光纤断网 1 秒内无感切换至备用宽带或 5G 链路，Teams 会议不掉线", "包含 1 年 FortiCare 原厂保修与 FortiGuard 威胁特征库订阅", "买 2 台可组成 HA 主备高可用架构，彻底消除机房单点故障"],
        "zh-tw": ["硬件晶片加速：開啟完整 IPS 防禦亦不拖慢千兆寬頻", "內置企業級 SD-WAN：主寬頻斷線秒級無感切換備線", "含 1 年 FortiCare 原廠保修與 FortiGuard 威脅庫", "可選購雙機 HA 熱備與博迅現場上架調試"],
        en: ["Custom SPU ASIC inspection keeps gigabit WAN fast even with full IPS & anti-malware active", "Native SD-WAN fails over across dual ISPs in <1s so Teams/Zoom calls stay connected", "Includes 1-Year FortiCare hardware support & FortiGuard Unified Threat Protection", "Deploy as an HA active-passive pair for zero single-point-of-failure"],
        ja: ["専用SPUチップによりIPS・マルウェア検査有効時も高速スループットを維持", "標準搭載のSD-WAN機能でメイン回線障害時も予備回線へ瞬時に自動切替", "初年度FortiCareメーカー保守＆FortiGuard UTPセキュリティライセンス込", "2台購入によるHA冗長構成および現地ラッキング構築にも対応"]
      },
      faq: {
        q: { zh: "买完防火墙后我们没人会配复杂的策略和总部组网怎么办？", "zh-tw": "買完防火牆後我們沒人會配複雜的策略和總部組網怎麼辦？", en: "Can Brocent pre-configure VLANs, VPNs and install the firewall on-site?", ja: "購入後のVLAN設計・本社VPN接続・現地ラッキングまで任せられますか？" },
        a: { zh: "博迅网络工程师可在发货前按照贵司总部 IP 规划完成预配置，并在当地机房提供现场上架、宽带拨号割接及后续包月漏洞固件代维。", "zh-tw": "博迅網絡工程師可提前完成預配置，並提供當地機房現場上架割接與後續包月韌體代維。", en: "Yes — we pre-stage VLANs, IPsec tunnels & Duo MFA integration before shipping and dispatch a local engineer for rack cutover.", ja: "はい。出荷前のコンフィグ事前投入から現地データセンター／オフィスでのラッキング・回線切替、月額運用まで一貫対応します。" }
      }
    },

    {
      id: "ubiquiti-unifi-network",
      cat: "network-nas",
      brand: "Ubiquiti",
      bestseller: true,
      route: "/pricing/ubiquiti",
      visual: "studio-unifi",
      ribbon: { zh: "零年费授权", "zh-tw": "零年費授權", en: "Zero License Fee", ja: "年間ライセンス0円" },
      ribbonType: "tier",
      billingKind: "hardware",
      validUntil: "2027-06-30",
      title: {
        zh: "Ubiquiti UniFi 企业级 Wi-Fi 7 吸顶无线 AP、万兆核心网关与 PoE 交换机",
        "zh-tw": "Ubiquiti UniFi 企業級 Wi-Fi 7 吸頂無線 AP、萬兆核心閘道與 PoE 交換機",
        en: "Ubiquiti UniFi Wi-Fi 7 Access Points, Gateways & PoE Switches",
        ja: "Ubiquiti UniFi 法人向けWi-Fi 7アクセスポイント・ゲートウェイ・PoEスイッチ"
      },
      oneLiner: {
        zh: "终身免软件授权年费，高颜值吸顶设计与云端可视化拓扑统一管控",
        "zh-tw": "終身免軟件授權年費，簡約吸頂設計與雲端可視化拓撲統一管控",
        en: "6 GHz Wi-Fi 7 performance & cloud controller visibility with $0 recurring license fees",
        ja: "年間コントローラー費用ゼロで最新6GHz Wi-Fi 7オフィス無線LANを構築"
      },
      tags: {
        zh: ["Wi-Fi 7 三频", "终身免订阅费"],
        "zh-tw": ["Wi-Fi 7 三頻", "終身免訂閱費"],
        en: ["Wi-Fi 7 6GHz", "$0 Annual Fee"],
        ja: ["Wi-Fi 7対応", "ランニング費0円"]
      },
      unitLabel: { zh: "台", "zh-tw": "台", en: "unit", ja: "台" },
      defaultQty: 4,
      variants: [
        { id: "u7-pro", label: { zh: "UniFi U7 Pro 三频 Wi-Fi 7 吸顶 AP (单台覆盖140㎡) ★", "zh-tw": "UniFi U7 Pro 三頻 Wi-Fi 7 吸頂 AP ★", en: "UniFi U7 Pro Tri-Band Wi-Fi 7 AP ★", ja: "UniFi U7 Pro Wi-Fi 7 天井AP ★" }, sku: "UI-U7-PRO", usd: 189, default: true },
        { id: "u7-promax", label: { zh: "UniFi U7 Pro Max 高密度会议室旗舰 AP (带实时频谱屏)", "zh-tw": "UniFi U7 Pro Max 高密度旗艦 AP", en: "UniFi U7 Pro Max High-Density Wi-Fi 7 AP", ja: "UniFi U7 Pro Max 高密度Wi-Fi 7 AP" }, sku: "UI-U7-PMAX", usd: 279 },
        { id: "udm-pmax", label: { zh: "UniFi Dream Machine Pro Max 万兆双盘位核心网关", "zh-tw": "Dream Machine Pro Max 萬兆核心閘道", en: "UniFi Dream Machine Pro Max 10G Gateway", ja: "Dream Machine Pro Max 10Gゲートウェイ" }, sku: "UI-UDM-PMAX", usd: 599 },
        { id: "usw-pro24", label: { zh: "UniFi Pro Max 24 PoE+ 2.5G 供电静音交换机 (400W)", "zh-tw": "UniFi Pro Max 24 PoE+ 2.5G 交換機", en: "UniFi Pro Max 24 PoE++ 2.5GbE Switch", ja: "UniFi Pro Max 24 PoE++ 2.5Gスイッチ" }, sku: "UI-USW-24PM", usd: 799 }
      ],
      addon: {
        sku: "BCS-PRJ-WIFI",
        usd: 480,
        recurring: false,
        label: {
          zh: "加购：博迅办公室无线热力图勘测、吊顶暗线安装与员工/访客 VLAN 隔离调试（US$480）",
          "zh-tw": "加購：博迅辦公室無線熱力圖勘測、吊頂安裝與員工/訪客 VLAN 隔離調試（US$480）",
          en: "Add-On: Wi-Fi Heatmap Survey, Ceiling Mount & Guest/Corp VLAN Setup (US$480)",
          ja: "追加：電波ヒートマップ調査・天井設置・社員/ゲストVLAN分離設定 (US$480)"
        }
      },
      highlights: {
        zh: ["相比传统商用无线品牌每年高昂的控制器订阅费，UniFi 硬件一次买断、终身零软件授权年费", "支持 2.4 / 5 / 6 GHz 三频并发与无缝漫游，拿着笔记本走进会议室视频通话不卡顿", "轻松实现「员工 802.1X 认证网」「访客扫码隔离网」「IoT 打印机门禁专网」三网物理逻辑隔离", "现代极简纯白机身完美融入甲级写字楼吊顶装修"],
        "zh-tw": ["一次買斷硬件、終身零控制器訂閱年費，大幅降低 3–5 年 TCO", "支援 6 GHz Wi-Fi 7 與無縫漫遊，移動開會不掉線", "輕鬆實現員工網、訪客網與 IoT 設備網三網安全隔離", "極簡純白外觀完美融入寫字樓裝修"],
        en: ["Eliminates recurring controller license fees — lowers 3-year office Wi-Fi TCO by 50%+", "Seamless 6 GHz Wi-Fi 7 roaming across meeting rooms with 2.5 GbE PoE+ uplink", "1-click isolation between 802.1X corporate Wi-Fi, captive guest portal & IoT VLANs", "Clean architectural industrial design ideal for modern offices"],
        ja: ["毎年のコントローラー保守ライセンス費が不要で3〜5年間の総コストを半減", "6GHz帯Wi-Fi 7と高速ローミングにより会議室移動中もWeb会議が途切れない", "社員用802.1X認証・来客ゲストWi-Fi・IoT機器VLANを安全に分離", "洗練されたホワイト筐体で最新オフィス内装に調和"]
      },
      faq: {
        q: { zh: "200 平米、40 人的办公室一般需要配几台 U7 Pro？", "zh-tw": "200 平方米、40 人的辦公室一般需要配幾台 U7 Pro？", en: "How many U7 Pro APs do we need for a 200 sqm / 40-person office?", ja: "200㎡・40名規模のオフィスにはU7 Proが何台必要ですか？" },
        a: { zh: "通常配 3–4 台 U7 Pro 吸顶 AP + 1 台 PoE 交换机 + 1 台核心网关即可实现开放办公区与玻璃隔断会议室满格无死角覆盖。", "zh-tw": "通常配置 3–4 台 U7 Pro + 1 台 PoE 交換機即可實現開放區與玻璃會議室無死角覆蓋。", en: "Typically 3–4 U7 Pro APs plus 1 PoE+ switch and gateway deliver full 6 GHz coverage across open desks and glass meeting rooms.", ja: "一般的にU7 Proを3〜4台＋PoEスイッチ1台で執務室とガラス会議室を死角なくカバーできます。" }
      }
    },

    {
      id: "synology-enterprise-nas",
      cat: "network-nas",
      brand: "Synology",
      route: "/pricing/synology",
      visual: "studio-synology",
      billingKind: "hardware",
      validUntil: "2027-06-30",
      title: {
        zh: "Synology 群晖企业级私有云文件服务器与免授权 M365 备份一体机",
        "zh-tw": "Synology 群暉企業級私有雲檔案伺服器與免授權 M365 備份一體機",
        en: "Synology Enterprise NAS File Server & License-Free M365 Backup",
        ja: "Synology 法人向けNASファイルサーバー＆ライセンス無料M365バックアップ"
      },
      oneLiner: {
        zh: "内网万兆高速共享文件权限管理，自带终身免费的 M365 与电脑整机备份套件",
        "zh-tw": "內網萬兆高速共享檔案權限管理，自帶終身免費的 M365 與電腦整機備份套件",
        en: "AD/Entra permissioned file server + built-in license-free Active Backup for M365 & PCs",
        ja: "AD権限連携ファイル共有＋追加費用ゼロのActive Backup for M365標準搭載"
      },
      tags: {
        zh: ["内网高速共享", "内置免费备份"],
        "zh-tw": ["內網高速共享", "內置免費備份"],
        en: ["Active Backup Free", "Snapshots"],
        ja: ["M365無料保護", "スナップショット"]
      },
      unitLabel: { zh: "台", "zh-tw": "台", en: "unit", ja: "台" },
      defaultQty: 1,
      variants: [
        { id: "ds923", label: { zh: "DiskStation DS923+ 4盘位桌面旗舰款 (空机·支持万兆扩展) ★", "zh-tw": "DiskStation DS923+ 4盤位桌面款 ★", en: "DiskStation DS923+ 4-Bay Tower NAS ★", ja: "DiskStation DS923+ 4ベイデスクトップ ★" }, sku: "SYNO-DS923", usd: 599, default: true },
        { id: "ds1821", label: { zh: "DiskStation DS1821+ 8盘位大容量研发设计团队款", "zh-tw": "DiskStation DS1821+ 8盤位大容量款", en: "DiskStation DS1821+ 8-Bay Tower NAS", ja: "DiskStation DS1821+ 8ベイ大容量モデル" }, sku: "SYNO-DS1821", usd: 1099 },
        { id: "rs1221", label: { zh: "RackStation RS1221+ 2U 8盘位机柜标准机架式服务器", "zh-tw": "RackStation RS1221+ 2U 8盤位機架式", en: "RackStation RS1221+ 2U 8-Bay Rackmount NAS", ja: "RackStation RS1221+ 2U 8ベイラックマウント" }, sku: "SYNO-RS1221", usd: 1299 }
      ],
      addon: {
        sku: "BCS-NAS-HDD4",
        usd: 680,
        recurring: false,
        label: {
          zh: "加购：4 块 Synology/希捷 4TB 企业级硬盘组装 RAID 5 + 部门权限初始化（US$680）",
          "zh-tw": "加購：4 顆 4TB 企業級硬碟組裝 RAID 5 + 部門權限初始化（US$680）",
          en: "Add-On: 4× 4TB Enterprise Drives Pre-Built in RAID 5 + AD/SMB Setup (US$680)",
          ja: "追加：企業向け4TB HDD×4本 RAID5構築＋部門フォルダ権限設定 (US$680)"
        }
      },
      highlights: {
        zh: ["内置 Active Backup for Microsoft 365 与 Active Backup for Business：无限席位终身免费把云端邮箱和全公司电脑备份回本地机房", "Btrfs 文件系统支持每小时不可变快照（Immutable Snapshots），遭遇勒索病毒 5 分钟秒级回滚", "完美对接 Windows AD 域控与 Entra ID 部门文件夹读写权限", "两地办公室可通过 Synology Drive ShareSync 双向实时镜像同步"],
        "zh-tw": ["內置 Active Backup for M365：無限席位免費將雲端郵箱與員工電腦備份回本地", "支援每小時防勒索不可變快照，5 分鐘秒級回滾", "完美對接 AD 域控與部門細粒度權限", "支援跨國分支雙向實時同步"],
        en: ["Includes unlimited, license-free Active Backup for Microsoft 365, Google Workspace & Windows/Mac endpoints", "Btrfs immutable snapshots roll back ransomware encryption in under 5 minutes", "Integrates cleanly with Active Directory / LDAP folder permissions", "Multi-site file mirroring across HK, SG & CN branch offices"],
        ja: ["追加ライセンス費ゼロでM365・Google Workspace・社内PCを無制限バックアップ可能", "Btrfsイミュータブルスナップショットによりランサム被害時も5分で巻き戻し復元", "Active Directory連携によるきめ細かな部門アクセス権限管理", "複数拠点間のリアルタイムフォルダ同期に対応"]
      },
      faq: {
        q: { zh: "群晖机器坏了一块硬盘数据会丢吗？", "zh-tw": "群暉機器壞了一顆硬碟數據會丟嗎？", en: "Will we lose data if a hard drive fails inside the Synology NAS?", ja: "HDDが1本故障した場合、データは失われますか？" },
        a: { zh: "配置 RAID 5 / SHR 企业冗余阵列后，任意损坏 1 块硬盘业务完全不中断、数据零丢失，热插拔换上新盘即可自动重建。", "zh-tw": "配置 RAID 5 / SHR 陣列後，損壞 1 顆硬碟業務不中斷且數據零丟失，換上新碟即可自動重建。", en: "With RAID 5 / SHR redundancy, a single drive failure causes zero downtime or data loss — hot-swap a replacement drive to auto-rebuild.", ja: "RAID 5 / SHR構成により、HDDが1台故障しても業務停止やデータ消失はなく、ホットスワップ交換で自動復旧します。" }
      }
    },

    
    {
      id: "network-server-ops",
      cat: "managed-ops",
      brand: "Brocent",
      selfOperated: true,
      route: "/pricing/network-server-maintenance",
      visual: "studio-device-ops",
      galleryPhoto: "./assets/turnkey-build/real-cisco-aruba-rack.webp",
      billingKind: "subscription",
      validUntil: "2027-06-30",
      title: {
        zh: "机房服务器、防火墙与交换机 7×24 按台托管运维（全球阶梯单价）",
        "zh-tw": "機房伺服器、防火牆與交換機 7×24 按台託管運維（全球階梯單價）",
        en: "24×7 Managed Network, Firewall & Server Operations (Per-Device)",
        ja: "サーバー・FW・スイッチ 24×7 機器単位マネージド監視保守"
      },
      oneLiner: {
        zh: "只按实际设备台数付费，含 7×24 SNMP 存活告警、配置自动备份与固件补丁窗口维护",
        "zh-tw": "只按實際設備台數付費，含 7×24 告警監控、配置備份與韌體修補維護",
        en: "24×7 NOC monitoring, daily config backup & patch windows — US$99/mo combined minimum",
        ja: "24時間死活監視・設定自動バックアップ・パッチ適用（最低月額US$99〜）"
      },
      tags: {
        zh: ["自营NOC监控", "多台阶梯递减"],
        "zh-tw": ["自營NOC監控", "多台階梯遞減"],
        en: ["24×7 NOC", "Graduated Tiers"],
        ja: ["24×7監視", "台数逓減単価"]
      },
      unitLabel: { zh: "台/月", "zh-tw": "台/月", en: "device/mo", ja: "台/月" },
      defaultQty: 3,
      variants: [
        { id: "dev-fw", label: { zh: "防火墙 / SD-WAN 网关代维 ($47.47→$28.13) ★", "zh-tw": "防火牆 / SD-WAN 閘道代維 ★", en: "Firewall / SD-WAN Appliance ★", ja: "FW / SD-WANゲートウェイ保守 ★" }, sku: "BCS-OPS-FW", usd: 47.47, default: true, tiers: [{ min: 1, usd: 47.47 }, { min: 4, usd: 38.68 }, { min: 11, usd: 33.41 }, { min: 26, usd: 28.13 }] },
        { id: "dev-vs", label: { zh: "虚拟服务器 / 云主机 OS 代维 ($49.23→$28.13)", "zh-tw": "虛擬伺服器 / 雲主機代維", en: "Virtual / Cloud Server OS", ja: "仮想・クラウドサーバーOS保守" }, sku: "BCS-OPS-VS", usd: 49.23, tiers: [{ min: 1, usd: 49.23 }, { min: 6, usd: 40.44 }, { min: 16, usd: 33.41 }, { min: 31, usd: 28.13 }] },
        { id: "dev-ps", label: { zh: "物理宿主机 ESXi/Hyper-V 代维 ($68.57→$42.20)", "zh-tw": "實體伺服器宿主机代維", en: "Physical Hypervisor Host", ja: "物理サーバーホスト保守" }, sku: "BCS-OPS-PS", usd: 68.57, tiers: [{ min: 1, usd: 68.57 }, { min: 4, usd: 58.02 }, { min: 11, usd: 49.23 }, { min: 26, usd: 42.20 }] },
        { id: "dev-sw", label: { zh: "企业核心/PoE 交换机代维 ($15.82→$8.79)", "zh-tw": "企業核心/PoE 交換機代維", en: "Managed L2/L3 PoE Switch", ja: "L2/L3管理スイッチ保守" }, sku: "BCS-OPS-SW", usd: 15.82, tiers: [{ min: 1, usd: 15.82 }, { min: 11, usd: 13.19 }, { min: 31, usd: 10.55 }, { min: 61, usd: 8.79 }] },
        { id: "dev-ap", label: { zh: "企业无线 Wi-Fi AP 代维 ($6.15→$2.64)", "zh-tw": "企業無線 Wi-Fi AP 代維", en: "Enterprise Wireless AP", ja: "法人無線AP監視保守" }, sku: "BCS-OPS-AP", usd: 6.15, tiers: [{ min: 1, usd: 6.15 }, { min: 21, usd: 4.39 }, { min: 51, usd: 3.52 }, { min: 101, usd: 2.64 }] }
      ],
      highlights: {
        zh: ["适合已有内部桌面 IT、但希望把核心机房与云服务器交给 7×24 专业 NOC 团队看护的企业", "网络与服务器全品类合并月最低消费仅 US$99/月，按季度开票", "包含每日配置异地备份、SSL 证书到期预警、ISP 断网联动运营商报修与月度健康报表", "年度设备数量 ±5% 正常增减免于频繁变更合同"],
        "zh-tw": ["適合希望將核心機房與雲伺服器交由 7×24 專業 NOC 團隊看護的企業", "全品類合併月最低消費僅 US$99/月，按季開票", "含配置自動備份、寬頻斷網聯動營運商報修與月度健康報表", "台數越多單價越低"],
        en: ["Ideal when internal IT handles laptops while Brocent's 24×7 NOC guards core infrastructure", "Low US$99/mo combined estate minimum, billed quarterly with ±5% annual device flex", "Includes automated config backups, ISP outage escalation, CVE firmware windows & monthly reports", "Volume unit rates drop automatically as estate size grows"],
        ja: ["社内IT部門の夜間・休日負担を解消する24時間365日インフラ監視保守", "全機器合算で月額最低US$99〜の手頃なスタート価格（四半期請求）", "設定自動バックアップ、回線障害時のキャリア切り分け通報、月次稼働レポート付", "管理台数が増えるほど単価が下がる段階料金"]
      },
      faq: {
        q: { zh: "如果只选了 1 台防火墙（$47.47）和 2 台交换机（$31.64），每月按多少计费？", "zh-tw": "如果只選了 1 台防火牆和 2 台交換機，每月按多少計費？", en: "How does the US$99/mo combined minimum work?", ja: "月額最低料金（US$99）はどのように適用されますか？" },
        a: { zh: "所有网络与服务器设备合并计算总和：若合计未满 US$99/月则按 US$99/月起步价结算；一旦合计超过 US$99/月即完全按实际台数阶梯价计费。", "zh-tw": "所有設備合併計算：未滿 US$99/月按 US$99 起步價結算；超過 US$99/月即按實際台數精確計費。", en: "All network and server devices pool together toward a single US$99/mo floor; once above US$99/mo, you pay the exact per-device sum.", ja: "ネットワーク機器とサーバーの合算額がUS$99未満の場合のみUS$99/月となり、超過後は実台数合計額のみでのご請求となります。" }
      }
    },

    {
      id: "office-turnkey-setup",
      cat: "audit-project",
      brand: "Brocent",
      selfOperated: true,
      bestseller: true,
      route: "/pricing/new-office-it-setup",
      visual: "photo-office-setup",
      photoUrl: "./assets/turnkey-build/brocent-office-day1-dual-monitors.webp",
      galleryPhoto: "./assets/turnkey-build/real-structured-cabling-rack.webp",
      ribbon: { zh: "交钥匙工程", "zh-tw": "交鑰匙工程", en: "Turnkey Build", ja: "新設オフィス一括" },
      ribbonType: "brand",
      billingKind: "onetime",
      validUntil: "2027-06-30",
      title: {
        zh: "新办公室 IT 弱电装修、机房组网与会议室交钥匙开荒工程",
        "zh-tw": "新辦公室 IT 弱電裝修、機房組網與會議室交鑰匙開荒工程",
        en: "Turnkey New Office IT Fit-Out, Cabling, Rack & AV Engineering",
        ja: "新オフィスITインフラ構築・LAN配線・サーバルーム・会議室AV一括工事"
      },
      oneLiner: {
        zh: "从装修图纸审图、六类综合布线、机柜理线、门禁考勤到入驻首日陪产全包",
        "zh-tw": "從裝修審圖、六類綜合佈線、機櫃理線、門禁考勤到入駐首日陪產全包",
        en: "End-to-end MEP blueprint review, Cat6A cabling, rack build, Wi-Fi, access control & Day-1 hypercare",
        ja: "内装図面レビュー、Cat6A配線、ラック構築、入退室管理、開所初日立会いまで一括請負"
      },
      tags: {
        zh: ["自营项目管理", "亚太统一标准"],
        "zh-tw": ["自營項目管理", "亞太統一標準"],
        en: ["Fixed Milestone", "Day-1 Ready"],
        ja: ["バイリンガルPM", "検収レポート付"]
      },
      unitLabel: { zh: "项", "zh-tw": "項", en: "project", ja: "式" },
      fixedQty: true,
      variants: [
        { id: "fit-s", label: { zh: "小型代表处开荒包 (10–30 工位 · 机柜+无线+会议屏) ★", "zh-tw": "小型代表處開荒包 (10–30 工位) ★", en: "Branch Office Fit-Out (10–30 Desks) ★", ja: "小規模オフィス構築 (10〜30席) ★" }, sku: "BCS-FIT-30", usd: 2500, default: true },
        { id: "fit-m", label: { zh: "中型区域办公室工程 (30–80 工位 · 含综合布线督导)", "zh-tw": "中型區域辦公室工程 (30–80 工位)", en: "Regional Office Fit-Out (30–80 Desks)", ja: "中規模オフィス構築 (30〜80席)" }, sku: "BCS-FIT-80", usd: 4800 },
        { id: "fit-cab", label: { zh: "结构化综合布线与标准机柜理线专项 (Fluke点位测试)", "zh-tw": "結構化綜合佈線與標準機櫃理線專項", en: "Structured Cat6/6A Cabling & Rack Dressing", ja: "Cat6/6A構造化配線＆ラック整線工事" }, sku: "BCS-CAB-STD", usd: 1500 }
      ],
      highlights: {
        zh: ["双语项目经理直接对接装修总包（GC）、物业与当地电信运营商，免去总部跨时区沟通痛苦", "严格执行标签化机柜理线、Fluke 线缆通断认证测试与《设备到货开箱验收报告》", "覆盖门禁人脸/刷卡系统、Teams/Zoom 视频会议室大屏与无线投屏联调", "包含正式开业首日（Day-1）工程师驻场保障，确保全员插电即办公"],
        "zh-tw": ["雙語 PM 直接對接裝修總包、物業與當地電訊商", "嚴格執行標準機櫃理線、Fluke 測試與《設備到貨開箱驗收報告》", "覆蓋門禁考勤、Teams/Zoom 視像會議室聯調", "含入駐首日（Day-1）現場工程師駐場陪產"],
        en: ["Bilingual PM coordinates directly with your interior contractor, landlord & local ISPs", "Includes labeled patch-panel dressing, Fluke certification & Equipment Delivery Acceptance Report", "Covers door access control, CCTV & Teams/Zoom Rooms AV commissioning", "Includes Day-1 onsite engineer hypercare when staff move in"],
        ja: ["日・英・中対応PMが現地内装業者・ビル管理会社・通信キャリアと直接調整", "美しいラック整線、Fluke配線テスト、機器納品検収レポートを標準提供", "入退室セキュリティ・防犯カメラ・Teams/Zoom会議室AV構築まで網羅", "開所初日（Day-1）の現地エンジニア立会いサポート付"]
      },
      faq: {
        q: { zh: "工程报价是否包含网线耗材或交换机硬件本身？", "zh-tw": "工程報價是否包含網線耗材或交換機硬件本身？", en: "Does the engineering fee include network switches and laptops?", ja: "この構築費用にスイッチ等の機器本体代金は含まれますか？" },
        a: { zh: "上方为项目管理与技术交付工程费参考起价；所需防火墙、UniFi 无线、机柜与显示器可直接在商城同单选购，由博迅统一打包出具精确到每一米线材的 BOM 总报价单。", "zh-tw": "上方為技術工程服務起價；所需防火牆、無線 AP 與顯示器可在商城同單選購，合併出具完整 BOM 報價。", en: "Above is the engineering & PM baseline; add FortiGate, UniFi, racks & monitors directly into the same Quote Cart for one turnkey BOM.", ja: "上記は設計・PM・構築技術費の目安です。FWやWi-Fi機器を同じカートに追加いただければ一括BOM見積を作成します。" }
      }
    },

    {
      id: "office-relocation-itad",
      cat: "audit-project",
      brand: "Brocent",
      selfOperated: true,
      route: "/pricing/office-relocation",
      visual: "photo-relocation",
      photoUrl: "./assets/turnkey-build/real-warehouse-lift.webp",
      galleryPhoto: "./assets/brocent-itad-certificate-destruction-vietnam-redacted.webp",
      billingKind: "onetime",
      validUntil: "2027-06-30",
      title: {
        zh: "企业办公室周末零停机 IT 搬迁 & ISO 认证旧设备数据销毁回收 (ITAD)",
        "zh-tw": "企業辦公室週末零停機 IT 搬遷 & ISO 認證舊設備數據銷毀回收 (ITAD)",
        en: "Zero-Downtime Weekend IT Relocation & Certified ITAD Disposal",
        ja: "週末無停止オフィスIT移設＆ISO認証データ消去・IT資産回収(ITAD)"
      },
      oneLiner: {
        zh: "周五下班断电打包、周日机房与工位通电复测；退役硬盘出具逐序列号销毁证书",
        "zh-tw": "週五下班斷電打包、週日機房與工位通電複測；退役硬碟出具逐序列號銷毀證書",
        en: "Friday teardown to Monday-ready cutover + NIST 800-88 serialized data destruction certificates",
        ja: "金曜夜梱包〜月曜朝稼働の確実な移設、およびシリアル番号別データ消去証明書発行"
      },
      tags: {
        zh: ["周末零停机", "出具销毁证书"],
        "zh-tw": ["週末零停機", "出具銷毀證書"],
        en: ["Weekend Cutover", "NIST 800-88 Cert"],
        ja: ["週末移設完了", "消去証明書発行"]
      },
      unitLabel: { zh: "项", "zh-tw": "項", en: "service", ja: "式" },
      fixedQty: true,
      variants: [
        { id: "reloc-std", label: { zh: "办公室 IT 搬迁全包 (机房服务器+30工位拆装复测) ★", "zh-tw": "辦公室 IT 搬遷全包 (機房+30工位) ★", en: "Weekend Office IT Relocation (Rack + ~30 Desks) ★", ja: "週末オフィスIT移設パック (ラック＋約30席) ★" }, sku: "BCS-REL-30", usd: 1800, default: true },
        { id: "itad-cert", label: { zh: "退役电脑/硬盘合规数据擦除、物理粉碎与环保回收 (每批次)", "zh-tw": "退役電腦/硬碟合規銷毀與回收證書 (ITAD)", en: "ISO/NIST Certified IT Asset Disposal & Certificate", ja: "ISO/NIST準拠 データ消去・機器回収証明書付 (ITAD)" }, sku: "BCS-ITAD-LOT", usd: 450 }
      ],
      highlights: {
        zh: ["全套防静电气泡箱、显示器专用护角箱与新旧工位一一对应编码标签", "服务器搬迁前强制执行完整备份校验，新机房上架后逐台验证 VPN、打印与外网连通", "ITAD 资产处置遵循 NIST 800-88 / DoD 标准消磁粉碎，逐台记录序列号（S/N）并签发合规销毁证书", "支持老旧笔记本残值评估抵扣"],
        "zh-tw": ["防靜電專用防震箱包裝，新舊工位一一對應標籤", "搬遷前強制執行伺服器備份核驗，週一早上全員正常辦公", "ITAD 遵循 NIST 800-88 標準，逐台記錄 S/N 並簽發合規銷毀證書", "支援舊設備殘值評估抵扣"],
        en: ["Anti-static server crating and desk-mapped labeling so every monitor & dock lands in the right seat", "Pre-move backup verification + Sunday connectivity sign-off before Monday 09:00", "ITAD includes serialized S/N chain-of-custody & official ISO/NIST destruction certificate", "Residual value buyback credit option for eligible corporate laptops"],
        ja: ["帯電防止梱包と座席マッピング管理で月曜朝からの通常業務を保証", "移設前のバックアップ確認から新拠点でのVPN・複合機疎通テストまで完全実施", "ITAD回収では機器シリアル番号（S/N）記載のデータ消去・物理破壊証明書を発行", "まだ使える法人PCの買取査定値引きにも対応"]
      },
      faq: {
        q: { zh: "报废电脑在东南亚或香港办公室，也能拿正规英文销毁证书应对总部审计吗？", "zh-tw": "報廢電腦在東南亞或香港辦公室，也能拿正規英文銷毀證書應對總部審計嗎？", en: "Do we receive an English audit-ready Certificate of Destruction in HK, SG or Vietnam?", ja: "香港・シンガポール・ベトナム等の海外拠点でも英文のデータ消去証明書を発行できますか？" },
        a: { zh: "可以。博迅在香港、新加坡、中国大陆、越南、日本等亚太主要市场均交付含完整设备序列号清单与环保合规签章的英文《Certificate of Data Destruction & Recycling》。", "zh-tw": "可以。博迅在亞太主要市場均交付含完整設備序列號清單的英文合規《銷毀與回收證書》。", en: "Yes — we issue audit-ready English Certificates of Data Destruction & Recycling with full serial-number inventories across APAC.", ja: "はい。アジア主要各国にて、全機器のシリアル番号リストを記載した監査対応の英文データ消去・リサイクル証明書を発行します。" }
      }
    },

    {
      id: "penetration-testing",
      cat: "audit-project",
      brand: "Brocent",
      selfOperated: true,
      route: "/pricing/penetration-testing",
      visual: "studio-pentest",
      billingKind: "onetime",
      validUntil: "2027-06-30",
      title: {
        zh: "企业外网 Web / API 人工渗透测试与修复免费复测服务",
        "zh-tw": "企業外網 Web / API 人工滲透測試與修復免費複測服務",
        en: "CREST/OWASP Manual Penetration Testing (Incl. Free Retest)",
        ja: "Web / API / 外部ネットワーク 手動ペネトレーションテスト（再診断込）"
      },
      oneLiner: {
        zh: "白帽专家手工业务逻辑漏洞挖掘（非纯扫描器跑分），满足 ISO 27001 / SOC 2 审计要求",
        "zh-tw": "白帽專家手工業務邏輯漏洞挖掘，滿足 ISO 27001 / SOC 2 與客戶合規審計",
        en: "Manual OWASP Top 10 & business-logic exploitation + 1 round of free verification retesting",
        ja: "ホワイトハット専門家による手動脆弱性診断＋修正後の無料再テスト1回付"
      },
      tags: {
        zh: ["含1次免费复测", "合规审计认可"],
        "zh-tw": ["含1次免費複測", "合規審計認可"],
        en: ["OWASP / PTES", "Free Retest"],
        ja: ["ISO/SOC2対応", "無料再診断付"]
      },
      unitLabel: { zh: "次", "zh-tw": "次", en: "engagement", ja: "回" },
      fixedQty: true,
      variants: [
        { id: "pt-ext", label: { zh: "外网公网 IP / 防火墙边界渗透测试 (≤15个公网IP) ★", "zh-tw": "外網公網 IP 邊界滲透測試 ★", en: "External Network Perimeter PenTest (≤15 IPs) ★", ja: "外部公開IPペネトレーションテスト (〜15 IP) ★" }, sku: "BCS-PT-EXT", usd: 3200, default: true },
        { id: "pt-web", label: { zh: "核心 Web 系统 + 后端 API 深度灰盒渗透测试", "zh-tw": "核心 Web 系統 + API 深度灰盒滲透測試", en: "Web Application + REST/GraphQL API PenTest", ja: "Webアプリ＋API 詳細ペネトレーションテスト" }, sku: "BCS-PT-WEB", usd: 4900 }
      ],
      highlights: {
        zh: ["遵循 OWASP Top 10 与 PTES 标准，重点测试越权访问、支付/审批逻辑绕过与注入漏洞", "提供双层报告：给客户/审计师看的高管脱敏证明函（Attestation Letter）+ 给研发看的复现代码修复手册", "修复完成后 60 天内免费包含 1 次正式复测并更新清零报告", "全程签署严格 NDA 保密协议与测试窗口熔断保护"],
        "zh-tw": ["遵循 OWASP Top 10 標準，重點挖掘越權存取與業務邏輯漏洞", "提供對外合規證明函（Attestation Letter）+ 研發修復手冊", "60 天內免費包含 1 次修復後複測", "全程嚴格 NDA 保密"],
        en: ["Manual testing for privilege escalation, auth bypass & API logic flaws scanners miss", "Delivers both an external client-shareable Attestation Letter and a developer PoC remediation guide", "Includes 1 full verification retest within 60 days at no extra charge", "Strict NDA & agreed testing window safeguards"],
        ja: ["自動スキャナでは見抜けない権限昇格やビジネスロジックの欠陥を手動で徹底検証", "取引先提出用の診断証明書（Attestation）と開発者向け改修ガイドの2部構成で納品", "改修後60日以内の確認再テスト1回を標準包含", "厳格なNDA締結と安全な診断時間帯管理"]
      },
      faq: {
        q: { zh: "大客户采购部要求我们提供第三方渗透测试证明，报告可以直接发给客户吗？", "zh-tw": "大客戶要求我們提供第三方滲透測試證明，報告可以直接發給客戶嗎？", en: "Can we share the Executive Attestation Summary with enterprise customers and auditors?", ja: "取引先や監査法人へ提出するための診断結果証明書は発行されますか？" },
        a: { zh: "可以。我们会单独出具不含敏感攻击路径细节的《Executive Penetration Test Attestation》，非常适合提交给银行、大型甲方采购及 ISO 27001 / SOC 2 审核员。", "zh-tw": "可以。我們單獨出具不含敏感細節的《Executive Attestation》，可直接提交給甲方採購與 ISO/SOC2 審核員。", en: "Yes — you receive a clean Executive Attestation Summary stating scope, methodology and remediated status without exposing internal exploit details.", ja: "はい。具体的な攻撃コードを含まない取引先・監査提出用の英文／中文エグゼクティブ診断証明書を別途発行いたします。" }
      }
    }
  ];

  
  const heroSlides = [
    {
      id: "slide-cloud-catalog",
      tag: { zh: "官方授权商业订阅", "zh-tw": "官方授權商業訂閱", en: "AUTHORIZED COMMERCIAL CHANNEL", ja: "メーカー正規法人ライセンス" },
      title: { zh: "国际主流企业软件 · 阶梯团购直采季", "zh-tw": "國際主流企業軟件 · 階梯團購直採季", en: "Enterprise Cloud & Security Licensing at Volume Tiers", ja: "法人クラウド＆セキュリティ 段階ボリューム直販" },
      sub: { zh: "Bitdefender 满50席直降17% · Cisco Duo HK$288/年 · AvePoint M365备份 HK$16.49/月 · 支持中/港/新本地对公发票", "zh-tw": "Bitdefender 滿50席直降17% · Cisco Duo HK$288/年 · AvePoint M365備份 HK$16.49/月 · 支援中/港/新對公發票", en: "Bitdefender -17% at 50+ seats · Cisco Duo HK$288/yr · AvePoint Backup HK$16.49/mo · Local CN/HK/SG corporate billing", ja: "Bitdefender 50席〜17%OFF・Cisco Duo HK$288/年・AvePoint HK$16.49/月・中港新の現地通貨請求対応" },
      cta: { zh: "立即选购正版软件 →", "zh-tw": "立即選購正版軟件 →", en: "Shop Software Deals →", ja: "対象ソフトを見る →" },
      actionProductId: "bitdefender-gravityzone",
      bgAccent: "linear-gradient(135deg, #0f172a 0%, #134e4a 100%)",
      visual: "studio-bitdefender"
    },
    {
      id: "slide-audit",
      tag: { zh: "年终安全特惠 · 促销码 YE26-M365AUDIT", "zh-tw": "年終保安特惠 · 促銷碼 YE26-M365AUDIT", en: "YEAR-END OFFER · CODE YE26-M365AUDIT", ja: "年末キャンペーン · YE26-M365AUDIT" },
      title: { zh: "Microsoft 365 CIS 安全基准审计 · 限时 85 折", "zh-tw": "Microsoft 365 CIS 保安基準審計 · 限時 85 折", en: "15% Off Microsoft 365 CIS Benchmark Security Audit", ja: "Microsoft 365 CISセキュリティ基準監査 15% OFF" },
      sub: { zh: "折后 US$382.50 起（原价 $450）· 只读无感排查隐藏转发规则与外链泄密 · 5–7 工作日交付双语整改报告", "zh-tw": "折後 US$382.50 起（原價 $450）· 唯讀無感排查隱藏轉發規則與外鏈洩密 · 5–7 工作日交付報告", en: "From US$382.50 one-time (list $450) · Read-only check for hidden rules & MFA gaps · Delivered in 5–7 business days", ja: "特別価格 US$382.50〜（定価$450）・不正転送ルールや外部共有リスクを5〜7営業日で徹底診断" },
      cta: { zh: "查看审计规格与样表 →", "zh-tw": "查看審計規格與樣表 →", en: "Configure Audit Band →", ja: "監査プランを見る →" },
      actionProductId: "m365-cis-audit",
      bgAccent: "linear-gradient(135deg, #1e1b4b 0%, #7f1d1d 100%)",
      visual: "studio-cis-audit"
    },
    {
      id: "slide-managed",
      tag: { zh: "博迅自营王牌 · 14 市场透明目录价", "zh-tw": "博迅自營王牌 · 14 市場透明目錄價", en: "BROCENT FLAGSHIP · 14 APAC MARKETS", ja: "博迅フラッグシップ · 14市場明朗定価" },
      title: { zh: "企业 IT 包月托管与 100+ 国工程师工时卡", "zh-tw": "企業 IT 包月託管與 100+ 國工程師工時卡", en: "Managed IT Subscriptions & 100+ Country Token Cards", ja: "法人IT月額フル保守＆100カ国共通エンジニア時間カード" },
      sub: { zh: "香港 HK$195/席起 · 新加坡 S$100/席起 · 官网标价即正式合同报价，无需冗长议价电话", "zh-tw": "香港 HK$195/席起 · 新加坡 S$100/席起 · 官網標價即正式合約報價，無需冗長議價電話", en: "From HK$195 / S$100 / US$25 per seat · Website price equals formal written quote — zero haggling", ja: "香港HK$195・シンガポールS$100/席〜・Web公開価格そのままの正式見積を即時発行" },
      cta: { zh: "选配包月方案 →", "zh-tw": "選配包月方案 →", en: "Explore Managed IT →", ja: "保守プランを選ぶ →" },
      actionProductId: "managed-it-plan",
      bgAccent: "linear-gradient(135deg, #0b1426 0%, #0f766e 100%)",
      visual: "studio-managed-it"
    }
  ];

  
  function getStudioSvg(type) {
    switch (type) {
      case "studio-thinkpad":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="166" rx="96" ry="10" fill="#0f172a" fill-opacity="0.10"/>
            <!-- Laptop Lid -->
            <rect x="54" y="26" width="172" height="110" rx="7" fill="#1e293b" stroke="#334155" stroke-width="2"/>
            <rect x="61" y="33" width="158" height="95" rx="3" fill="#0f172a"/>
            <!-- Crisp Enterprise Screen UI -->
            <rect x="61" y="33" width="158" height="95" rx="3" fill="url(#tp_scr)"/>
            <rect x="73" y="47" width="76" height="8" rx="2" fill="#ffffff" fill-opacity="0.92"/>
            <rect x="73" y="60" width="52" height="5" rx="1.5" fill="#94a3b8"/>
            <rect x="73" y="75" width="44" height="28" rx="3" fill="#ffffff" fill-opacity="0.12" stroke="#38bdf8" stroke-opacity="0.4"/>
            <rect x="123" y="75" width="44" height="28" rx="3" fill="#ffffff" fill-opacity="0.10"/>
            <rect x="173" y="46" width="34" height="14" rx="3" fill="#0284c7"/>
            <text x="190" y="56" text-anchor="middle" fill="#fff" font-family="Inter,sans-serif" font-weight="700" font-size="7">AI PC</text>
            <!-- Camera notch -->
            <rect x="128" y="25" width="24" height="3" rx="1.5" fill="#475569"/>
            <!-- Matte Black Base + Signature Red TrackPoint -->
            <path d="M34 137H246L256 155C257 157 255.5 159 253 159H27C24.5 159 23 157 24 155L34 137Z" fill="#334155"/>
            <path d="M52 140H228L233 149H47L52 140Z" fill="#1e293b"/>
            <circle cx="140" cy="145" r="2.6" fill="#ef4444"/>
            <rect x="118" y="151" width="44" height="5" rx="1.5" fill="#475569"/>
            <defs>
              <linearGradient id="tp_scr" x1="61" y1="33" x2="219" y2="128" gradientUnits="userSpaceOnUse">
                <stop stop-color="#0f172a"/><stop offset="0.55" stop-color="#1e3a5f"/><stop offset="1" stop-color="#0f766e"/>
              </linearGradient>
            </defs>
          </svg>`;

      case "studio-dellpro":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="168" rx="102" ry="9" fill="#0f172a" fill-opacity="0.10"/>
            <!-- 27" Monitor in back-right -->
            <rect x="108" y="20" width="136" height="86" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
            <rect x="113" y="25" width="126" height="75" rx="2" fill="#0f172a"/>
            <rect x="122" y="36" width="52" height="52" rx="3" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
            <path d="M130 74L142 58L152 66L166 46" stroke="#2dd4bf" stroke-width="2.2" stroke-linecap="round"/>
            <rect x="182" y="36" width="46" height="23" rx="3" fill="#1e293b"/>
            <rect x="182" y="65" width="46" height="23" rx="3" fill="#0284c7" fill-opacity="0.35"/>
            <rect x="170" y="106" width="12" height="26" fill="#94a3b8"/>
            <rect x="152" y="131" width="48" height="5" rx="2" fill="#cbd5e1"/>
            <!-- Silver Aluminum Ultrabook front-left -->
            <rect x="36" y="64" width="126" height="78" rx="5" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
            <rect x="41" y="69" width="116" height="67" rx="2" fill="#1e293b"/>
            <rect x="50" y="80" width="60" height="6" rx="2" fill="#f8fafc"/>
            <rect x="50" y="91" width="84" height="34" rx="3" fill="#0284c7" fill-opacity="0.28" stroke="#38bdf8" stroke-opacity="0.5"/>
            <text x="92" y="112" text-anchor="middle" fill="#e0f2fe" font-family="Inter,sans-serif" font-weight="700" font-size="9">Intel vPro</text>
            <path d="M24 142H174L180 154H18L24 142Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
          </svg>`;

      case "studio-fortigate":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="150" rx="112" ry="10" fill="#0f172a" fill-opacity="0.11"/>
            <!-- Top perspective of 1U Metal Appliance -->
            <path d="M44 68L236 68L254 96L26 96L44 68Z" fill="#e2e8f0" stroke="#cbd5e1"/>
            <!-- Front 1U Brushed Faceplate -->
            <rect x="24" y="96" width="232" height="42" rx="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/>
            <!-- Rack ears -->
            <rect x="16" y="98" width="8" height="38" rx="1" fill="#64748b"/>
            <rect x="256" y="98" width="8" height="38" rx="1" fill="#64748b"/>
            <!-- Fortinet Red Accent Bar & Brand -->
            <rect x="34" y="105" width="5" height="24" rx="1" fill="#dc2626"/>
            <text x="45" y="115" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="8.5">FortiGate</text>
            <text x="45" y="126" fill="#64748b" font-family="JetBrains Mono,monospace" font-weight="600" font-size="7">NGFW · SD-WAN</text>
            <!-- Status LEDs -->
            <circle cx="106" cy="111" r="2" fill="#22c55e"/><circle cx="106" cy="118" r="2" fill="#22c55e"/><circle cx="106" cy="125" r="2" fill="#38bdf8"/>
            <!-- 2x6 RJ45 Switch/WAN Matrix -->
            <rect x="116" y="104" width="92" height="26" rx="2" fill="#1e293b"/>
            ${[0,1,2,3,4,5].map(i => `
              <rect x="${121 + i*14}" y="107" width="10" height="8" rx="1" fill="#475569"/>
              <rect x="${121 + i*14}" y="119" width="10" height="8" rx="1" fill="#475569"/>
              <circle cx="${123 + i*14}" cy="106" r="1" fill="#22c55e"/>
            `).join("")}
            <!-- SFP+ 10G Fiber Ports -->
            <rect x="214" y="104" width="32" height="26" rx="2" fill="#0f172a"/>
            <rect x="218" y="108" width="10" height="18" rx="1" fill="#334155" stroke="#38bdf8" stroke-width="0.8"/>
            <rect x="232" y="108" width="10" height="18" rx="1" fill="#334155" stroke="#38bdf8" stroke-width="0.8"/>
          </svg>`;

      case "studio-unifi":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="162" rx="92" ry="9" fill="#0f172a" fill-opacity="0.09"/>
            <!-- Back 1U Silver Switch/Gateway -->
            <rect x="36" y="122" width="208" height="26" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>
            <rect x="44" y="128" width="26" height="14" rx="2" fill="#0f172a"/>
            <circle cx="57" cy="135" r="4" stroke="#38bdf8" stroke-width="1.5"/>
            ${[0,1,2,3,4,5,6,7].map(i => `<rect x="${82 + i*18}" y="129" width="12" height="12" rx="1.5" fill="#475569"/>`).join("")}
            <!-- Iconic Pearl-White Circular Wi-Fi 7 Ceiling Disc AP -->
            <circle cx="140" cy="82" r="54" fill="url(#uf_disc)" stroke="#cbd5e1" stroke-width="1.5"/>
            <circle cx="140" cy="82" r="22" fill="#f8fafc" stroke="#3b82f6" stroke-width="2.5"/>
            <circle cx="140" cy="82" r="25" stroke="#60a5fa" stroke-opacity="0.35" stroke-width="4"/>
            <text x="140" y="85" text-anchor="middle" fill="#1d4ed8" font-family="Inter,sans-serif" font-weight="800" font-size="9">Wi-Fi 7</text>
            <defs>
              <radialGradient id="uf_disc" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(126 64) rotate(50) scale(82)">
                <stop stop-color="#ffffff"/><stop offset="0.72" stop-color="#f1f5f9"/><stop offset="1" stop-color="#cbd5e1"/>
              </radialGradient>
            </defs>
          </svg>`;

      case "studio-synology":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="164" rx="76" ry="10" fill="#0f172a" fill-opacity="0.13"/>
            <!-- 3D Side Depth -->
            <path d="M196 36L222 48V146L196 156V36Z" fill="#1e293b"/>
            <!-- Front 4-Bay NAS Chassis -->
            <rect x="68" y="34" width="128" height="122" rx="6" fill="#0f172a" stroke="#334155" stroke-width="2"/>
            <!-- 4 Vertical Hot-Swap Drive Bays -->
            ${[0,1,2,3].map(i => `
              <rect x="${79 + i*25}" y="46" width="20" height="96" rx="2.5" fill="#1e293b" stroke="#475569" stroke-width="1"/>
              <rect x="${83 + i*25}" y="114" width="12" height="18" rx="1.5" fill="#334155"/>
              <circle cx="${89 + i*25}" cy="53" r="1.8" fill="#22c55e"/>
            `).join("")}
            <!-- Status Strip -->
            <circle cx="185" cy="54" r="2" fill="#22c55e"/>
            <circle cx="185" cy="63" r="2" fill="#22c55e"/>
            <circle cx="185" cy="132" r="3.5" fill="#38bdf8"/>
          </svg>`;

      case "studio-m365":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="142" cy="165" rx="88" ry="8" fill="#0f172a" fill-opacity="0.08"/>
            <!-- Back Workspace Document UI Card -->
            <rect x="92" y="28" width="142" height="112" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <rect x="106" y="42" width="64" height="7" rx="2" fill="#1e293b"/>
            <rect x="106" y="54" width="112" height="5" rx="2" fill="#e2e8f0"/>
            <rect x="106" y="66" width="96" height="5" rx="2" fill="#e2e8f0"/>
            <rect x="106" y="82" width="112" height="42" rx="5" fill="#eff6ff" stroke="#bfdbfe"/>
            <text x="162" y="101" text-anchor="middle" fill="#1d4ed8" font-family="Inter,sans-serif" font-weight="700" font-size="9">HKD · SGD · CNY 6%专票</text>
            <text x="162" y="114" text-anchor="middle" fill="#3b82f6" font-family="JetBrains Mono,monospace" font-weight="600" font-size="7.5">Official CSP Direct</text>
            <!-- Front Dimensional Software Box -->
            <rect x="44" y="50" width="84" height="104" rx="10" fill="url(#ms_box)" stroke="#1d4ed8" stroke-width="1.5"/>
            <!-- 4-Square Emblem -->
            <rect x="68" y="72" width="15" height="15" rx="2" fill="#f97316"/>
            <rect x="87" y="72" width="15" height="15" rx="2" fill="#22c55e"/>
            <rect x="68" y="91" width="15" height="15" rx="2" fill="#38bdf8"/>
            <rect x="87" y="91" width="15" height="15" rx="2" fill="#facc15"/>
            <text x="86" y="125" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="10">Microsoft 365</text>
            <text x="86" y="138" text-anchor="middle" fill="#bfdbfe" font-family="Inter,sans-serif" font-weight="600" font-size="7.5">Entra · Copilot</text>
            <defs>
              <linearGradient id="ms_box" x1="44" y1="50" x2="128" y2="154" gradientUnits="userSpaceOnUse">
                <stop stop-color="#1e40af"/><stop offset="1" stop-color="#2563eb"/>
              </linearGradient>
            </defs>
          </svg>`;

      case "studio-bitdefender":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="90" ry="8" fill="#0f172a" fill-opacity="0.09"/>
            <!-- Volume Tier Price Card behind -->
            <rect x="94" y="28" width="144" height="114" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="108" y="47" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="9">GravityZone 阶梯团购</text>
            <rect x="108" y="56" width="116" height="16" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
            <text x="114" y="67" fill="#475569" font-family="JetBrains Mono,monospace" font-size="7.5">3-14 席   US$31.92/yr</text>
            <rect x="108" y="76" width="116" height="16" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
            <text x="114" y="87" fill="#475569" font-family="JetBrains Mono,monospace" font-size="7.5">25-49 席  US$29.52/yr</text>
            <rect x="108" y="96" width="116" height="18" rx="3" fill="#fef2f2" stroke="#fca5a5"/>
            <text x="114" y="108" fill="#b91c1c" font-family="JetBrains Mono,monospace" font-weight="700" font-size="8">50+ 席    US$26.40/yr</text>
            <text x="108" y="129" fill="#0f766e" font-family="Inter,sans-serif" font-weight="700" font-size="7.5">✓ 含 EDR / XDR / 7×24 MDR</text>
            <!-- Red Retail Box -->
            <rect x="42" y="48" width="84" height="106" rx="10" fill="url(#bd_box)" stroke="#991b1b" stroke-width="1.5"/>
            <path d="M84 68L104 75V91C104 104 95.5 113.5 84 117C72.5 113.5 64 104 64 91V75L84 68Z" fill="#ffffff" fill-opacity="0.18" stroke="#ffffff" stroke-width="1.8"/>
            <path d="M77 92L82 97L92 86" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="84" y="133" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="10.5">Bitdefender</text>
            <text x="84" y="144" text-anchor="middle" fill="#fecaca" font-family="JetBrains Mono,monospace" font-weight="600" font-size="7">EDR · XDR · MDR</text>
            <defs>
              <linearGradient id="bd_box" x1="42" y1="48" x2="126" y2="154" gradientUnits="userSpaceOnUse">
                <stop stop-color="#dc2626"/><stop offset="1" stop-color="#991b1b"/>
              </linearGradient>
            </defs>
          </svg>`;

      case "studio-cisco-duo":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="88" ry="8" fill="#0f172a" fill-opacity="0.08"/>
            <!-- Cisco Cloud Card -->
            <rect x="44" y="38" width="128" height="106" rx="10" fill="#0284c7"/>
            <text x="60" y="64" fill="#e0f2fe" font-family="JetBrains Mono,monospace" font-weight="700" font-size="8">CISCO CLOUD HK</text>
            <text x="60" y="84" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="14">Duo &amp; Umbrella</text>
            <text x="60" y="101" fill="#bae6fd" font-family="Inter,sans-serif" font-size="8.5">Zero-Trust MFA · DNS · Webex</text>
            <rect x="60" y="114" width="76" height="18" rx="4" fill="#ffffff" fill-opacity="0.18"/>
            <text x="98" y="126" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono,monospace" font-weight="700" font-size="8.5">HK$288 / yr</text>
            <!-- Smartphone MFA Approve UI -->
            <rect x="162" y="28" width="76" height="128" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
            <rect x="186" y="34" width="28" height="4" rx="2" fill="#cbd5e1"/>
            <circle cx="200" cy="64" r="14" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <path d="M194 64L198 68L206 60" stroke="#16a34a" stroke-width="2.2" stroke-linecap="round"/>
            <text x="200" y="91" text-anchor="middle" fill="#0f172a" font-family="Inter,sans-serif" font-weight="700" font-size="8">Duo Push Login</text>
            <rect x="173" y="102" width="54" height="18" rx="4" fill="#16a34a"/>
            <text x="200" y="114" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="700" font-size="8">✓ 批准登录</text>
            <rect x="173" y="125" width="54" height="16" rx="4" fill="#fee2e2"/>
            <text x="200" y="136" text-anchor="middle" fill="#b91c1c" font-family="Inter,sans-serif" font-weight="700" font-size="7.5">✕ 拒绝</text>
          </svg>`;

      case "studio-avepoint":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="88" ry="8" fill="#0f172a" fill-opacity="0.08"/>
            <rect x="92" y="30" width="146" height="112" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="106" y="50" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="9">4× 每日不可变云备份快照</text>
            ${["06:00 Exchange & Teams ✓", "12:00 SharePoint & OneDrive ✓", "18:00 Dynamics 365 ERP ✓"].map((txt, idx) => `
              <rect x="106" y="${60 + idx*23}" width="118" height="18" rx="4" fill="#f0fdf4" stroke="#bbf7d0"/>
              <text x="113" y="${72 + idx*23}" fill="#166534" font-family="JetBrains Mono,monospace" font-weight="600" font-size="7.3">${txt}</text>
            `).join("")}
            <rect x="42" y="48" width="84" height="106" rx="10" fill="#991b1b" stroke="#7f1d1d" stroke-width="1.5"/>
            <circle cx="84" cy="88" r="20" fill="#ffffff" fill-opacity="0.16" stroke="#ffffff" stroke-width="1.8"/>
            <path d="M84 77V89L92 94" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
            <text x="84" y="126" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="11">AvePoint</text>
            <text x="84" y="139" text-anchor="middle" fill="#fecaca" font-family="Inter,sans-serif" font-weight="600" font-size="7.5">Backup · FLY 迁移</text>
          </svg>`;

      case "studio-google-gemini":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="88" ry="8" fill="#0f172a" fill-opacity="0.08"/>
            <rect x="92" y="30" width="146" height="114" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="108" y="51" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="9">Workspace AI + Cloud ERP</text>
            <rect x="108" y="61" width="114" height="30" rx="5" fill="#eff6ff" stroke="#bfdbfe"/>
            <text x="116" y="75" fill="#1e40af" font-family="Inter,sans-serif" font-weight="700" font-size="8">Gemini Enterprise AI</text>
            <text x="116" y="86" fill="#3b82f6" font-family="JetBrains Mono,monospace" font-size="7.5">HK$164.85 / user / mo</text>
            <rect x="108" y="99" width="114" height="30" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="116" y="113" fill="#0f172a" font-family="Inter,sans-serif" font-weight="700" font-size="8">Dynamics 365 ERP</text>
            <text x="116" y="124" fill="#475569" font-family="JetBrains Mono,monospace" font-size="7.5">HK$659.86 / user / mo</text>
            <rect x="42" y="48" width="84" height="106" rx="10" fill="#1d4ed8"/>
            <path d="M84 68C86 81 93 88 106 90C93 92 86 99 84 112C82 99 75 92 62 90C75 88 82 81 84 68Z" fill="#ffffff"/>
            <text x="84" y="131" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="10">Gemini &amp; ERP</text>
            <text x="84" y="143" text-anchor="middle" fill="#bfdbfe" font-family="Inter,sans-serif" font-size="7.5">Zero Data Training</text>
          </svg>`;

      case "studio-dropbox":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="86" ry="8" fill="#0f172a" fill-opacity="0.08"/>
            <rect x="96" y="32" width="140" height="110" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="110" y="53" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="9">5TB+ 企业高速云盘 &amp; 电子签</text>
            <rect x="110" y="64" width="112" height="22" rx="4" fill="#eff6ff"/>
            <text x="118" y="78" fill="#1d4ed8" font-family="JetBrains Mono,monospace" font-weight="700" font-size="8">CAD / Video 秒级增量同步</text>
            <rect x="110" y="94" width="112" height="32" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
            <path d="M120 114C128 104 136 117 144 108C150 102 156 114 166 110" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
            <text x="174" y="113" fill="#0f766e" font-family="Inter,sans-serif" font-weight="700" font-size="7.5">Sign 电子签</text>
            <rect x="44" y="48" width="82" height="106" rx="10" fill="#0061ff"/>
            <path d="M72 74L85 82L72 90L59 82L72 74ZM98 74L111 82L98 90L85 82L98 74ZM72 92L85 100L72 108L59 100L72 92ZM98 92L111 100L98 108L85 100L98 92Z" fill="#ffffff"/>
            <text x="85" y="131" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="10.5">Dropbox</text>
            <text x="85" y="143" text-anchor="middle" fill="#dbeafe" font-family="Inter,sans-serif" font-size="7.5">Business · Sign</text>
          </svg>`;

      case "studio-crowdstrike":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="86" ry="8" fill="#0f172a" fill-opacity="0.09"/>
            <rect x="96" y="34" width="140" height="108" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="110" y="55" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="9">Falcon Cloud-Native EDR</text>
            <rect x="110" y="66" width="112" height="20" rx="4" fill="#fef2f2"/>
            <text x="118" y="79" fill="#991b1b" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.8">CPU &lt; 1% · Zero Reboot</text>
            <rect x="110" y="94" width="112" height="32" rx="4" fill="#f8fafc" stroke="#e2e8f0"/>
            <text x="118" y="109" fill="#334155" font-family="Inter,sans-serif" font-weight="600" font-size="8">Falcon Go / Pro / Enterprise</text>
            <text x="118" y="120" fill="#64748b" font-family="JetBrains Mono,monospace" font-size="7.5">Gartner MQ Leader</text>
            <rect x="44" y="48" width="82" height="106" rx="10" fill="#18181b" stroke="#dc2626" stroke-width="1.5"/>
            <path d="M64 96C72 78 92 72 108 76C96 82 90 90 88 104C80 96 72 96 64 96Z" fill="#ef4444"/>
            <text x="85" y="130" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="10">CrowdStrike</text>
            <text x="85" y="142" text-anchor="middle" fill="#fca5a5" font-family="JetBrains Mono,monospace" font-size="7.5">FALCON EDR</text>
          </svg>`;

      case "studio-veeam":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="86" ry="8" fill="#0f172a" fill-opacity="0.08"/>
            <rect x="96" y="34" width="140" height="108" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="110" y="55" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="9">3-2-1 不可变灾备与终端管控</text>
            <rect x="110" y="65" width="112" height="21" rx="4" fill="#f0fdf4" stroke="#bbf7d0"/>
            <text x="117" y="79" fill="#166534" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.5">Veeam VM &amp; M365 Backup</text>
            <rect x="110" y="92" width="112" height="21" rx="4" fill="#eff6ff" stroke="#bfdbfe"/>
            <text x="117" y="106" fill="#1e40af" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.5">Acronis DR · Hexnode MDM</text>
            <rect x="44" y="48" width="82" height="106" rx="10" fill="#15803d"/>
            <ellipse cx="85" cy="78" rx="20" ry="7" stroke="#ffffff" stroke-width="2"/>
            <path d="M65 78V92C65 96 74 99 85 99C96 99 105 96 105 92V78" stroke="#ffffff" stroke-width="2"/>
            <text x="85" y="128" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="11">Veeam</text>
            <text x="85" y="141" text-anchor="middle" fill="#bbf7d0" font-family="Inter,sans-serif" font-size="7.5">Acronis · Hexnode</text>
          </svg>`;

      case "studio-cis-audit":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="166" rx="92" ry="8" fill="#0f172a" fill-opacity="0.09"/>
            <!-- Bound Executive Report Document -->
            <rect x="52" y="24" width="176" height="134" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
            <rect x="52" y="24" width="16" height="134" rx="4" fill="#0f172a"/>
            <rect x="80" y="38" width="76" height="14" rx="3" fill="#fef2f2" stroke="#fca5a5"/>
            <text x="118" y="48" text-anchor="middle" fill="#b91c1c" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.5">CIS M365 BENCHMARK</text>
            <rect x="172" y="36" width="42" height="18" rx="4" fill="#dc2626"/>
            <text x="193" y="48" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="8.5">-15%</text>
            <text x="80" y="70" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="11">安全基准审计评分报告</text>
            <!-- Before -> After Score Bars -->
            <text x="80" y="90" fill="#64748b" font-family="JetBrains Mono,monospace" font-size="7.5">整改前 41/100</text>
            <rect x="138" y="83" width="74" height="7" rx="3.5" fill="#f1f5f9"/>
            <rect x="138" y="83" width="32" height="7" rx="3.5" fill="#ef4444"/>
            <text x="80" y="108" fill="#0f766e" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.5">整改后 94/100</text>
            <rect x="138" y="101" width="74" height="7" rx="3.5" fill="#f1f5f9"/>
            <rect x="138" y="101" width="68" height="7" rx="3.5" fill="#0f766e"/>
            <rect x="80" y="122" width="132" height="22" rx="4" fill="#f8fafc" stroke="#e2e8f0"/>
            <text x="146" y="136" text-anchor="middle" fill="#334155" font-family="Inter,sans-serif" font-weight="600" font-size="8">Entra · Exchange · SharePoint · Teams</text>
          </svg>`;

      case "studio-managed-it":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="166" rx="94" ry="8" fill="#0f172a" fill-opacity="0.10"/>
            <!-- AppleCare+ Style Physical Enterprise Care Membership Card -->
            <rect x="38" y="34" width="204" height="122" rx="12" fill="url(#mit_card)" stroke="#0f766e" stroke-width="1.5"/>
            <rect x="56" y="52" width="22" height="22" rx="4" fill="#ffffff"/>
            <text x="67" y="68" text-anchor="middle" fill="#0f172a" font-family="Inter,sans-serif" font-weight="900" font-size="14">B</text>
            <text x="86" y="62" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="10.5" letter-spacing="1">BROCENT CARE+</text>
            <text x="86" y="73" fill="#99f6e4" font-family="JetBrains Mono,monospace" font-size="7.5">MANAGED IT MEMBERSHIP</text>
            <rect x="176" y="52" width="48" height="18" rx="9" fill="#ffffff" fill-opacity="0.16"/>
            <text x="200" y="64" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono,monospace" font-weight="700" font-size="8">14 国直营</text>
            <text x="56" y="106" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="13.5">企业 IT 包月全托管服务</text>
            <text x="56" y="123" fill="#ccfbf1" font-family="Inter,sans-serif" font-size="8.5">无限远程服务台 · 终端补丁 · 定期驻场巡检</text>
            <line x1="56" y1="134" x2="224" y2="134" stroke="#ffffff" stroke-opacity="0.18"/>
            <text x="56" y="146" fill="#99f6e4" font-family="JetBrains Mono,monospace" font-size="7.5">ESSENTIALS · BUSINESS ★ · PREMIUM 24×7</text>
            <defs>
              <linearGradient id="mit_card" x1="38" y1="34" x2="242" y2="156" gradientUnits="userSpaceOnUse">
                <stop stop-color="#0b1426"/><stop offset="0.55" stop-color="#115e59"/><stop offset="1" stop-color="#0f766e"/>
              </linearGradient>
            </defs>
          </svg>`;

      case "studio-token-card":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="166" rx="94" ry="8" fill="#0f172a" fill-opacity="0.10"/>
            <!-- Stacked Card Behind -->
            <rect x="48" y="28" width="196" height="116" rx="12" fill="#cbd5e1" transform="rotate(3 146 86)"/>
            <!-- Front Metallic Prepaid Hour Card -->
            <rect x="38" y="36" width="204" height="118" rx="12" fill="url(#tkn_grad)" stroke="#334155" stroke-width="1.5"/>
            <!-- Gold Smart Chip -->
            <rect x="56" y="56" width="28" height="21" rx="4" fill="#fbbf24" stroke="#f59e0b"/>
            <line x1="56" y1="66" x2="84" y2="66" stroke="#b45309" stroke-width="0.8"/>
            <line x1="70" y1="56" x2="70" y2="77" stroke="#b45309" stroke-width="0.8"/>
            <text x="224" y="66" text-anchor="end" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-weight="800" font-size="14">20h / 30h / 50h</text>
            <text x="224" y="78" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="7">GLOBAL DISPATCH PASS</text>
            <text x="56" y="108" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="13">全球工程师预付工时令牌卡</text>
            <text x="56" y="124" fill="#cbd5e1" font-family="Inter,sans-serif" font-size="8.5">100+ 国家现场上门与远程排障通用 · 不过期</text>
            <text x="56" y="142" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="7.5">EUC L1 · NETWORK L2 · SERVER L2 · SBD 6H</text>
            <defs>
              <linearGradient id="tkn_grad" x1="38" y1="36" x2="242" y2="154" gradientUnits="userSpaceOnUse">
                <stop stop-color="#0f172a"/><stop offset="1" stop-color="#1e293b"/>
              </linearGradient>
            </defs>
          </svg>`;

      case "studio-device-ops":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="166" rx="88" ry="8" fill="#0f172a" fill-opacity="0.10"/>
            <!-- 3U Server & Firewall Rack Stack -->
            ${[0,1,2].map(i => `
              <rect x="46" y="${38 + i*36}" width="188" height="28" rx="4" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
              <circle cx="60" cy="${52 + i*36}" r="3" fill="#22c55e"/>
              <circle cx="71" cy="${52 + i*36}" r="3" fill="#38bdf8"/>
              <rect x="86" y="${46 + i*36}" width="78" height="12" rx="2" fill="#0f172a"/>
              <rect x="174" y="${45 + i*36}" width="48" height="14" rx="3" fill="#0f766e"/>
              <text x="198" y="${55 + i*36}" text-anchor="middle" fill="#fff" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.5">${["FW NOC", "VM / OS", "SWITCH"][i]}</text>
            `).join("")}
            <rect x="78" y="145" width="124" height="16" rx="8" fill="#f0fdfa" stroke="#99f6e4"/>
            <text x="140" y="156" text-anchor="middle" fill="#0f766e" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.8">24×7 NOC · US$99/mo 起</text>
          </svg>`;

      case "studio-pentest":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="166" rx="88" ry="8" fill="#0f172a" fill-opacity="0.09"/>
            <rect x="46" y="28" width="188" height="126" rx="8" fill="#0f172a" stroke="#334155" stroke-width="1.8"/>
            <circle cx="60" cy="40" r="3" fill="#ef4444"/><circle cx="70" cy="40" r="3" fill="#f59e0b"/><circle cx="80" cy="40" r="3" fill="#22c55e"/>
            <text x="96" y="43" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="7.5">OWASP Top 10 Manual PenTest</text>
            <line x1="46" y1="50" x2="234" y2="50" stroke="#1e293b"/>
            <text x="60" y="70" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="8">$ audit --target api.corp --manual</text>
            <text x="60" y="86" fill="#cbd5e1" font-family="JetBrains Mono,monospace" font-size="7.5">[✓] Auth &amp; Privilege Escalation Check</text>
            <text x="60" y="101" fill="#cbd5e1" font-family="JetBrains Mono,monospace" font-size="7.5">[✓] Business Logic &amp; SQLi / SSRF</text>
            <rect x="60" y="116" width="160" height="24" rx="4" fill="#0f766e" fill-opacity="0.28" stroke="#14b8a6"/>
            <text x="140" y="131" text-anchor="middle" fill="#5eead4" font-family="Inter,sans-serif" font-weight="700" font-size="8.5">含高管合规证明函 + 免费复测</text>
          </svg>`;

      default:
        return "";
    }
  }

  window.BROCENT_MALL_V3 = {
    base: BASE,
    categories,
    brands,
    products: mallProducts,
    heroSlides,
    getStudioSvg
  };
})();
