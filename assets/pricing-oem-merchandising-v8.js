/**
 * BROCENT GLOBAL ENTERPRISE IT STOREFRONT — V8 INDUSTRY BENCHMARK VISUAL & MERCHANDISING ENGINE
 * Benchmarked against: CDW · Dell Premier · Ubiquiti UI Store · Microsoft Commercial Marketplace
 *
 * Capabilities:
 * 1. Unified 4:3 (1200x900) Product Visual Design System across 100% of Catalog Products:
 *    - Type H (Enterprise Hardware): Authentic OEM Multi-Angle Studio Photo Galleries
 *      (Angle 1: 3/4 Hero, Angle 2: Front Bezel/Ports, Angle 3: Rear I/O & PSU, Angle 4: Rack/Side Deployment)
 *    - Type S (Commercial Software & Cloud SaaS): Verified OEM Vector Lockup + Authentic Admin Console UI
 *      + Direct-to-Tenant CSP Architecture Frame (Zero ad-hoc cartoon drawings)
 *    - Type B (Brocent Managed IT, Audits & Turnkey Build): Real Verified Brocent Field Photography
 *      + Redacted Deliverable Report Samples
 * 2. Merchant Listing & Lifecycle Status Engine (`on_sale`, `channel_lock`, `renewal_only`, `off_shelf`)
 *    including EOS replacement SKU routing & Schema.org availability mapping.
 * 3. Price Validity Window & Expiry Circuit-Breaker (`effectiveFrom`, `validUntil`, `daysRemaining`, `pricebookId`).
 * 4. Structured Enterprise Payment Plans (`Annual Upfront`, `Annual Monthly-Bill`, `Monthly Flex`, `3-Yr Lock`,
 *    `100% Upfront`, `50%/50% PO Milestone`, `Net 30 Credit`, `36m HaaS/DaaS OpEx`).
 * 5. Standardized 4-Pillar Pricing & Tax Disclosure Panel.
 */
(function () {
  var TODAY_ISO = "2026-12-27";

  /* =========================================================================
     1. VERIFIED OEM BRAND LOGOS & CONSOLE METADATA FOR TYPE-S SOFTWARE CARDS
     ========================================================================= */
  var BRAND_META = {
    Microsoft: { logo: "./assets/logos/microsoft.svg", partnerTier: "Microsoft CSP Direct Partner", accent: "#0071e3", platforms: "Win · macOS · iOS · Android · Web" },
    Bitdefender: { logo: "./assets/logos/bitdefender.png", partnerTier: "Bitdefender APAC Tier-3 Partner", accent: "#e11d48", platforms: "Win · macOS · Linux · Server · Cloud" },
    Cisco: { logo: "./assets/logos/cisco.svg", partnerTier: "Cisco Authorized Partner", accent: "#0284c7", platforms: "Cloud · iOS · Android · Win · macOS" },
    AvePoint: { logo: null, monogram: "AVP", partnerTier: "AvePoint Authorized MSP Partner", accent: "#be123c", platforms: "M365 · Exchange · SharePoint · Teams" },
    Google: { logo: "./assets/logos/google-workspace.svg", partnerTier: "Google Cloud & Workspace Partner", accent: "#1d4ed8", platforms: "Web · iOS · Android · Gemini AI" },
    Dropbox: { logo: null, monogram: "DBX", partnerTier: "Dropbox Business Channel Partner", accent: "#0061ff", platforms: "Win · macOS · Web · iOS · Android" },
    CrowdStrike: { logo: "./assets/logos/crowdstrike.svg", partnerTier: "CrowdStrike Falcon Channel Partner", accent: "#dc2626", platforms: "Win · macOS · Linux · K8s Sensor" },
    Veeam: { logo: "./assets/logos/veeam.svg", partnerTier: "Veeam VCSP & ProPartner", accent: "#059669", platforms: "VMware · Hyper-V · Win/Linux · Cloud" },
    Acronis: { logo: null, monogram: "ACR", partnerTier: "Acronis Cyber Cloud Partner", accent: "#0284c7", platforms: "Bare-Metal · VM · M365 · Endpoint" },
    Adobe: { logo: "./assets/logos/adobe-acrobat.svg", partnerTier: "Adobe VIP Marketplace Reseller", accent: "#dc2626", platforms: "Win · macOS · Web · Adobe Sign" },
    Okta: { logo: "./assets/logos/okta.svg", partnerTier: "Okta Workforce Identity Partner", accent: "#1d4ed8", platforms: "7,000+ SAML / OIDC / SCIM Apps" },
    "1Password": { logo: "./assets/logos/1password.svg", partnerTier: "1Password Enterprise Partner", accent: "#0284c7", platforms: "Win · macOS · iOS · Android · CLI" },
    DigiCert: { logo: null, monogram: "DC", partnerTier: "DigiCert CertCentral Partner", accent: "#0369a1", platforms: "TLS 1.3 · OV / EV · Wildcard · SAN" },
    KnowBe4: { logo: "./assets/logos/knowbe4.svg", partnerTier: "KnowBe4 Authorized Channel Partner", accent: "#ea580c", platforms: "Cloud KMSAT · M365 / GWS PhishER" },
    Jamf: { logo: "./assets/logos/jamf.svg", partnerTier: "Jamf Enterprise Apple MDM Partner", accent: "#4f46e5", platforms: "macOS · iOS · iPadOS · tvOS · ABM" },
    Splashtop: { logo: "./assets/logos/splashtop.png", partnerTier: "Splashtop Enterprise Partner", accent: "#0284c7", platforms: "Win · macOS · iOS · Android SOS" },
    Fortinet: { logo: "./assets/logos/fortinet.svg", partnerTier: "Fortinet Engage Partner", accent: "#dc2626", platforms: "FortiOS · FortiASIC SOC4 · FortiGuard" },
    Ubiquiti: { logo: "./assets/logos/ubiquiti.svg", partnerTier: "Enterprise UniFi Integrator", accent: "#0071e3", platforms: "UniFi OS · Wi-Fi 7 · 10G SFP+" },
    Synology: { logo: "./assets/logos/synology.svg", partnerTier: "Synology Enterprise Partner", accent: "#334155", platforms: "DSM 7.2 · Active Backup · Btrfs" },
    Lenovo: { logo: null, monogram: "LEN", partnerTier: "Ingram Micro Authorized Commercial", accent: "#e11d48", platforms: "ThinkPad · ThinkCentre · Autopilot" },
    Dell: { logo: null, monogram: "DELL", partnerTier: "Ingram Micro Commercial & Server", accent: "#0071e3", platforms: "Latitude · Precision · PowerEdge" },
    Apple: { logo: null, monogram: "MAC", partnerTier: "Commercial ABM Zero-Touch Channel", accent: "#1d1d1f", platforms: "Apple Silicon · ABM Pre-Enrolled" },
    Yealink: { logo: null, monogram: "YLK", partnerTier: "Certified Teams & Zoom Rooms AV", accent: "#0d9488", platforms: "Teams Rooms · Zoom Rooms · BYOD" },
    CommScope: { logo: null, monogram: "CAT6A", partnerTier: "Enterprise Workspace & Cabling", accent: "#0369a1", platforms: "Thunderbolt 4 · Cat6A · Fiber" },
    Kingston: { logo: null, monogram: "KTC", partnerTier: "Kingston Server Premier Datacenter", accent: "#be123c", platforms: "DDR5 ECC RDIMM · Enterprise NVMe" },
    APC: { logo: null, monogram: "APC", partnerTier: "Schneider Electric APC Partner", accent: "#059669", platforms: "Smart-UPS On-Line 2U · NMC3" },
    Brocent: { logo: "./assets/logos/brocent-logo.png", monogram: "BCS", partnerTier: "Brocent Direct Global SLA (142 Countries)", accent: "#0071e3", platforms: "11 Legal Entities · 24×7 Multilingual Desk" }
  };

  /* =========================================================================
     2. COMPLETE MULTI-ANGLE HARDWARE, SOFTWARE & SERVICE GALLERY REGISTRY
     Every product ID maps to its visualType ('hardware' | 'software' | 'service')
     and an array of 4 authentic gallery slides.
     ========================================================================= */
  var PRODUCT_GALLERIES = {
    /* ---------------- TYPE H: ENTERPRISE HARDWARE (4 REAL OEM ANGLES EACH) ---------------- */
    "fortinet-fortigate": {
      visualType: "hardware",
      modelCode: "FG-60F / FG-100F",
      slides: [
        { src: "./assets/oem/fortigate-1-hero.webp", tag: { zh: "正面 45° 真机主视图", "zh-tw": "正面 45° 真機主視圖", en: "Front 3/4 Studio View", ja: "前面 3/4 スタジオ外観" }, caption: { zh: "FortiGate 60F 企业桌面/机架式全金属无风扇静音机身，内置 FortiSOC4 专用安全芯片", en: "FortiGate 60F fanless metal chassis powered by FortiSOC4 SD-WAN ASIC" } },
        { src: "./assets/oem/fortigate-2-ports.webp", tag: { zh: "前背板 10 端口接口详图", "zh-tw": "前背板 10 端口介面詳圖", en: "Front & Rear I/O Port Callout", ja: "前面LED・背面10ポート配列図" }, caption: { zh: "背板配备 2× GE WAN + 1× DMZ + 2× FortiLink + 5× GE 内网口 + RJ45 Console 串口", en: "Rear panel: 2x GE WAN, 1x DMZ, 2x FortiLink, 5x Internal GE RJ45 & Console port" } },
        { src: "./assets/oem/fortigate-3-console.webp", tag: { zh: "FortiOS 7.6 管理控制台", "zh-tw": "FortiOS 7.6 管理控制台", en: "FortiOS 7.6 Security Fabric UI", ja: "FortiOS 7.6 管理コンソール" }, caption: { zh: "原生集成应用识别 SD-WAN、IPS 入侵防御、SSL 深度检测与硬件加速监控面板", en: "Converged FortiOS 7.6 dashboard showing Security Fabric & ASIC offload telemetry" } },
        { src: "./assets/oem/fortigate-4-sdwan.webp", tag: { zh: "FortiManager 多分支组网", "zh-tw": "FortiManager 多分支組網", en: "Central SD-WAN & UTP Console", ja: "FortiManager SD-WAN統合管理" }, caption: { zh: "支持跨国总部与分支零接触 ZTP 下发策略及 FortiGuard UTP 威胁订阅统一监控", en: "Centralized multi-branch SD-WAN overlay & FortiGuard UTP subscription status" } }
      ]
    },
    "ubiquiti-unifi-network": {
      visualType: "hardware",
      modelCode: "UDM-Pro-Max / U7-Pro-Max",
      slides: [
        { src: "./assets/oem/unifi-1-hero.webp", tag: { zh: "机架 45° 真机主视图", "zh-tw": "機架 45° 真機主視圖", en: "1U Rack 3/4 Studio View", ja: "1Uラック 3/4 外観" }, caption: { zh: "UniFi Dream Machine Pro Max 1U 铝合金 CNC 机箱，支持 5 Gbps IPS 全开吞吐", en: "UDM-Pro-Max 1U CNC aluminum chassis supporting 5 Gbps IPS routing" } },
        { src: "./assets/oem/unifi-2-front.webp", tag: { zh: "前面板触控屏与双盘位", "zh-tw": "前面板觸控屏與雙槽位", en: "Front LCM & Dual NVR Bays & Ports", ja: "前面タッチパネル・8x GbE・SFP+" }, caption: { zh: "1.3 英寸彩色状态触控屏、双 3.5 寸 RAID 硬盘仓、8× GbE RJ45 + 双 10G SFP+ 万兆口", en: "1.3\" LCM touchscreen, dual NVR RAID bays, 8x GbE RJ45 + 2x 10G SFP+ WAN/LAN" } },
        { src: "./assets/oem/unifi-3-rear.webp", tag: { zh: "19英寸机柜安装与背板电源", "zh-tw": "19吋機櫃安裝與背板電源", en: "19\" Rack Mount & Rear RPS Input", ja: "19インチラック搭載・背面電源部" }, caption: { zh: "支持标准机柜导轨安装及 UniFi SmartPower USP-RPS 冗余直流热备电源输入", en: "Standard 19-inch 1U rack installation with rear AC & SmartPower RPS failover input" } },
        { src: "./assets/oem/unifi-4-u7pro.webp", tag: { zh: "配套 U7 Pro Max Wi-Fi 7 AP", "zh-tw": "配套 U7 Pro Max Wi-Fi 7 AP", en: "Companion U7 Pro Max Wi-Fi 7 AP", ja: "U7 Pro Max Wi-Fi 7 天井AP" }, caption: { zh: "8 空间流三频 2.4/5/6 GHz Wi-Fi 7 吸顶式企业 AP，内置独立频谱扫描射频引擎", en: "8-stream tri-band 6 GHz Wi-Fi 7 ceiling AP with dedicated spectral scanning engine" } }
      ]
    },
    "synology-enterprise-nas": {
      visualType: "hardware",
      modelCode: "RS1221+ / RS1221RP+",
      slides: [
        { src: "./assets/oem/synology-1-hero.webp", tag: { zh: "前面板 8 盘位直视图", "zh-tw": "前面板 8 槽位直視圖", en: "Front 8-Bay Hot-Swap View", ja: "前面 8ベイ ホットスワップ外観" }, caption: { zh: "Synology RackStation RS1221+ 2U 8 盘位热插拔托架，带物理安全盘位锁", en: "Synology RS1221+ 2U 8-bay hot-swap SATA SSD/HDD trays with key locks" } },
        { src: "./assets/oem/synology-2-front.webp", tag: { zh: "机身 45° 短进深主视图", "zh-tw": "機身 45° 短進深主視圖", en: "3/4 Short-Depth Chassis View", ja: "短奥行き 2U シャーシ斜視図" }, caption: { zh: "仅 30–38cm 短机身进深设计，无需深型服务器机柜即可轻松装入办公室双柱/标准弱电机柜", en: "Compact 30–38 cm short-depth 2U enclosure fits standard office wall & 2-post racks" } },
        { src: "./assets/oem/synology-4-angle.webp", tag: { zh: "背板四千兆口与万兆扩展槽", "zh-tw": "背板四千兆口與萬兆擴充槽", en: "Rear 4× GbE, PCIe 10GbE & Dual Fans", ja: "背面 4x 1GbE・PCIeスロット・冷却ファン" }, caption: { zh: "背板原生 4× 1GbE 链路聚合网口、eSATA 扩充口、PCIe 3.0 x8 万兆网卡槽及双模块化风扇", en: "Rear panel: 4x 1GbE RJ45, eSATA expansion, PCIe 3.0 x8 10GbE slot & dual modular fans" } },
        { src: "./assets/oem/synology-3-rear.webp", tag: { zh: "侧面机架导轨安装结构", "zh-tw": "側面機架導軌安裝結構", en: "Side Profile & Sliding Rail Mounts", ja: "側面プロファイル・レール取付部" }, caption: { zh: "兼容 RKS-02 滑动导轨套件，方便机房不停机抽出维护与更换硬盘", en: "Side chassis mounting points compatible with Synology RKS-02 sliding rail kit" } }
      ]
    },
    "lenovo-thinkpad-enterprise": {
      visualType: "hardware",
      modelCode: "ThinkPad X1 Carbon Gen 12 / T14 Gen 5",
      slides: [
        { src: "./assets/oem/thinkpad-1-hero.webp", tag: { zh: "正面左侧 45° 展开主视图", "zh-tw": "正面左側 45° 展開主視圖", en: "Left 3/4 Open Studio View", ja: "左斜め前面オープン外観" }, caption: { zh: "航空级碳纤维与再生镁铝合金机身，1.09 kg 超轻薄商用旗舰，通过 MIL-STD-810H 军规测试", en: "1.09 kg carbon-fiber & recycled magnesium chassis tested to MIL-STD-810H standards" } },
        { src: "./assets/oem/thinkpad-2-front.webp", tag: { zh: "右侧 45° 与通信天线栏", "zh-tw": "右側 45° 與通訊天線欄", en: "Right 3/4 & Communications Bar", ja: "右斜め外観・FHD IRカメラバー" }, caption: { zh: "顶部集成 FHD + 红外人脸识别摄像头（带物理防窥快门）与 AI 降噪双阵列麦克风", en: "Communications Bar housing FHD + Windows Hello IR camera with physical privacy shutter" } },
        { src: "./assets/oem/thinkpad-3-ports-left.webp", tag: { zh: "正面屏幕与防泼溅小红点键盘", "zh-tw": "正面螢幕與防潑濺小紅點鍵盤", en: "16:10 Anti-Glare Display & TrackPoint", ja: "16:10非光沢画面・TrackPointキーボード" }, caption: { zh: "14 英寸 16:10 低蓝光防眩光屏 + 经典防泼溅背光 TrackPoint 键盘与玻璃触控板", en: "14\" 16:10 Eyesafe anti-glare display, spill-resistant backlit keyboard & glass TrackPad" } },
        { src: "./assets/oem/thinkpad-4-ports-right.webp", tag: { zh: "雷电 4 / USB-A / HDMI 全接口", "zh-tw": "Thunderbolt 4 / HDMI 全介面", en: "Dual Thunderbolt 4, USB-A & HDMI 2.1", ja: "Thunderbolt 4・USB-A・HDMI 2.1搭載" }, caption: { zh: "无需转接头自带 2× Thunderbolt 4 + 2× USB-A 5Gbps + 全尺寸 HDMI 2.1 会议投屏口", en: "No-dongle enterprise I/O: 2x Thunderbolt 4, 2x USB-A 5Gbps, HDMI 2.1 & optional 5G WWAN" } }
      ]
    },
    "dell-hp-workstations": {
      visualType: "hardware",
      modelCode: "Latitude 5450 / Precision 3591",
      slides: [
        { src: "./assets/oem/dell-laptop-1-hero.webp", tag: { zh: "正面直视展开主视图", "zh-tw": "正面直視展開主視圖", en: "Front Open Studio View", ja: "正面オープン・スタジオ外観" }, caption: { zh: "Dell Latitude 5450 14 英寸企业主力商用本，搭载 Intel Core Ultra vPro 与硬件级 SafeBIOS", en: "Dell Latitude 5450 commercial laptop with Intel Core Ultra vPro & Dell SafeBIOS" } },
        { src: "./assets/oem/dell-laptop-2-front.webp", tag: { zh: "机身 45° 开合与散热风道", "zh-tw": "機身 45° 開合與散熱風道", en: "3/4 Chassis & Right I/O Ports", ja: "斜め背面・右側面RJ45/USBポート" }, caption: { zh: "保留企业刚需原生千兆 RJ45 有线网口、HDMI 2.1、双 USB-A 及防盗锁孔", en: "Built-in RJ45 Gigabit Ethernet, HDMI 2.1, dual USB-A 3.2 & wedge lock slot" } },
        { src: "./assets/oem/dell-laptop-3-ports.webp", tag: { zh: "侧面双雷电 4 接口剖面图", "zh-tw": "側面雙 Thunderbolt 4 介面圖", en: "Left Profile — Dual Thunderbolt 4", ja: "左側面プロファイル・Thunderbolt 4" }, caption: { zh: "左侧配备双 Thunderbolt 4 (USB4) 全功能供电/显示接口及可选企业智能卡读卡器", en: "Left side profile showing dual Thunderbolt 4 Type-C Power Delivery & SmartCard option" } },
        { src: "./assets/oem/dell-laptop-4-rear.webp", tag: { zh: "A 面顶盖商业质感实拍", "zh-tw": "A 面頂蓋商業質感實拍", en: "Titan Gray Top Cover View", ja: "タイタングレー天板外観" }, caption: { zh: "泰坦灰防指纹商用涂层顶盖，支持出厂预注 Windows Autopilot 硬件哈希直发全球员工", en: "Titan Gray commercial chassis eligible for factory Windows Autopilot hash enrollment" } }
      ]
    },
    "apple-macbook-commercial": {
      visualType: "hardware",
      modelCode: "MacBook Pro 14\" / 16\" (ABM Direct)",
      slides: [
        { src: "./assets/oem/macbook-1-hero.webp", tag: { zh: "正面 Liquid Retina XDR 视图", "zh-tw": "正面 Liquid Retina XDR 視圖", en: "Front Liquid Retina XDR View", ja: "正面 Liquid Retina XDR 外観" }, caption: { zh: "14 / 16 英寸深空黑商用 MacBook Pro，出厂直绑贵司 Apple Business Manager (ABM) Org ID", en: "14\"/16\" Space Black MacBook Pro pre-enrolled into your Apple Business Manager Org ID" } },
        { src: "./assets/oem/macbook-2-angle.webp", tag: { zh: "机身侧面流线与屏幕厚度", "zh-tw": "機身側面流線與螢幕厚度", en: "Angled Unibody Profile View", ja: "スペースブラック筐体アングル" }, caption: { zh: "阳极氧化抗指纹深空黑一体成型铝金属机身，最长 24 小时跨国差旅续航", en: "Anodized fingerprint-resistant Space Black aluminum unibody with up to 24-hr battery" } },
        { src: "./assets/oem/macbook-3-ports.webp", tag: { zh: "俯视妙控键盘与 Touch ID", "zh-tw": "俯視巧控鍵盤與 Touch ID", en: "Top-Down Keyboard & Touch ID", ja: "キーボード配列＆Touch ID上面図" }, caption: { zh: "支持按交付国免费指定 US 英文、繁体中文、日文 JIS 或欧版 ISO 原厂键盘布局", en: "Configurable at order with US English, Traditional Chinese, Japanese JIS, or UK/EU ISO keyboard" } },
        { src: "./assets/oem/macbook-4-top.webp", tag: { zh: "左右两侧全尺寸商用端口", "zh-tw": "左右兩側全尺寸商用端口", en: "Left & Right I/O Port Profiles", ja: "左右側面ポート配列（MagSafe 3・TB・HDMI）" }, caption: { zh: "左侧 MagSafe 3 + 双雷电端口 + 耳机孔；右侧全尺寸 HDMI + 第三个雷电口 + SDXC 卡槽", en: "Left: MagSafe 3, 2x Thunderbolt, Audio; Right: HDMI, 3rd Thunderbolt & SDXC slot" } }
      ]
    },
    "commercial-mini-desktops": {
      visualType: "hardware",
      modelCode: "ThinkCentre M70q Gen 5 / OptiPlex Micro",
      slides: [
        { src: "./assets/oem/thinkcentre-1-hero.webp", tag: { zh: "显示器背挂一体部署视图", "zh-tw": "顯示器背掛一體部署視圖", en: "VESA Monitor-Back Mount View", ja: "VESAモニター背面マウント構成" }, caption: { zh: "1L 微型商用主机可直接隐藏挂载于显示器背部 VESA 支架，打造极简无杂线前台与工位", en: "1L Tiny desktop mounts cleanly behind VESA monitors for zero-clutter corporate desks" } },
        { src: "./assets/oem/thinkcentre-2-front.webp", tag: { zh: "侧后方 45° 支架安装结构", "zh-tw": "側後方 45° 支架安裝結構", en: "Rear-Side VESA Sandwich Kit View", ja: "背面VESAブラケット装着斜視図" }, caption: { zh: "免工具快拆机箱设计，IT 运维人员 30 秒即可完成内存与双 M.2 NVMe 硬盘扩容", en: "Tool-less chassis access lets IT swap SO-DIMM RAM and dual M.2 NVMe SSDs in 30 seconds" } },
        { src: "./assets/oem/thinkcentre-3-rear.webp", tag: { zh: "主机立式与三屏输出组合", "zh-tw": "主機立式與三屏輸出組合", en: "1L Chassis + commercial Monitor Pair", ja: "1L本体＋法人ディスプレイ構成" }, caption: { zh: "原生支持 HDMI 2.1 + DisplayPort 1.4a + 可选第三视频口三屏异显输出及键盘快捷键开机", en: "Supports 3 independent 4K displays (HDMI 2.1 + DP 1.4a + Flex IO) with Smart Power-On" } },
        { src: "./assets/oem/thinkcentre-4-desk.webp", tag: { zh: "博迅企业工位双屏批量交付实景", "zh-tw": "博迅企業工位雙屏批量交付實景", en: "Brocent Day-1 Dual-Monitor Rollout", ja: "博迅によるオフィス2画面設置実績" }, caption: { zh: "博迅工程师团队在客户新办公室完成的商用微型主机 + 双显示器标准化理线交付现场", en: "Verified Brocent Day-1 corporate workspace deployment with dual-display cable dressing" } }
      ]
    },
    "dell-hpe-rack-servers": {
      visualType: "hardware",
      modelCode: "PowerEdge R660xs / R760xs · ProLiant DL380",
      slides: [
        { src: "./assets/oem/poweredge-1-hero.webp", tag: { zh: "正面 45° 1U 机架主视图", "zh-tw": "正面 45° 1U 機架主視圖", en: "1U Rack Server 3/4 Studio View", ja: "1Uラックサーバー 3/4 外観" }, caption: { zh: "Dell PowerEdge R660xs 双路第五代至强可扩展机架服务器，专为虚拟化与高密数据库优化", en: "Dell PowerEdge R660xs dual-socket Xeon Scalable 1U server for virtualization & VDI" } },
        { src: "./assets/oem/poweredge-2-front.webp", tag: { zh: "前面板 2.5寸热插拔硬盘仓", "zh-tw": "前面板 2.5吋熱插拔硬碟倉", en: "Front 8×/10× 2.5\" Hot-Swap Bays", ja: "前面 2.5インチ NVMe/SAS ベイ＆ベゼル" }, caption: { zh: "前置最多 10 个 2.5 英寸 SAS/SATA/NVMe 热插拔盘位、iDRAC Direct Micro-AB 管理口及液晶状态栏", en: "Front hot-plug 2.5\" SAS/NVMe bays, PERC H755 hardware RAID & iDRAC9 Direct port" } },
        { src: "./assets/oem/poweredge-3-rear.webp", tag: { zh: "背板双冗余电源与 OCP 网卡", "zh-tw": "背板雙冗餘電源與 OCP 網卡", en: "Rear Dual Hot-Plug PSU & OCP 3.0", ja: "背面 冗長電源(PSU)・OCP 3.0・PCIeスロット" }, caption: { zh: "背板配备 1+1 热插拔钛金级双冗余电源、独立 iDRAC9 带外网口、OCP 3.0 万兆/25G 网卡位及 PCIe 4.0/5.0 槽", en: "Rear 1+1 redundant hot-swap PSUs, dedicated iDRAC9 GbE, OCP 3.0 10G/25G NIC & PCIe risers" } },
        { src: "./assets/oem/poweredge-4-rack.webp", tag: { zh: "博迅机房上架与原厂 4h 维保现场", "zh-tw": "博迅機房上架與原廠 4h 維保現場", en: "Data Center Rack & Slide-Rail Install", ja: "データセンター42Uラック搭載実績" }, caption: { zh: "支持选配原厂 3年/5年 ProSupport 7×24×4h 关键业务现场备件换修及博迅机房上架调试", en: "Available with 3Yr/5Yr 24x7x4hr mission-critical onsite support & Brocent rack commissioning" } }
      ]
    },
    "cisco-catalyst-meraki-switches": {
      visualType: "hardware",
      modelCode: "Catalyst C1300 / Meraki MS130 PoE+",
      slides: [
        { src: "./assets/oem/cisco-switch-1-hero.webp", tag: { zh: "24口千兆 PoE+ + 4万兆前面板", "zh-tw": "24口千兆 PoE+ + 4萬兆前面板", en: "24-Port GbE PoE+ & 4× SFP+ Front", ja: "24ポートPoE+＋4x SFP+ 前面パネル" }, caption: { zh: "24× 千兆 802.3at PoE+ 供电端口（370W 预算）+ 4× 独立 SFP/SFP+ 光口上联", en: "24x GbE 802.3at PoE+ ports (370W budget) + 4x dedicated SFP/SFP+ fiber uplinks" } },
        { src: "./assets/oem/cisco-switch-2-48p.webp", tag: { zh: "48口高密楼层接入型号前面板", "zh-tw": "48口高密樓層接入型號前面板", en: "48-Port High-Density PoE+ Model", ja: "48ポート高密度 PoE+ (740W) モデル前面" }, caption: { zh: "48× 千兆 PoE+ 高密接入型号（最高 740W 供电），单台即可驱动全层 Wi-Fi 7 AP、IP 话机与门禁", en: "48-port PoE+ configuration delivering up to 740W for high-density Wi-Fi 7 APs & VoIP" } },
        { src: "./assets/oem/cisco-switch-3-rear.webp", tag: { zh: "交换机背板散热与电源锁扣结构", "zh-tw": "交換機背板散熱與電源鎖扣結構", en: "Rear Chassis Cooling & AC Inlet", ja: "背面ファン排気・電源コネクタロック部" }, caption: { zh: "静音温控风扇排风背板、防脱落电源线固定卡扣与机柜接地端子", en: "Rear acoustic fan exhaust, power cord retention clip & chassis grounding lug" } },
        { src: "./assets/oem/cisco-switch-4-rack.webp", tag: { zh: "博迅核心机柜规范跳线交付实景", "zh-tw": "博迅核心機櫃規範跳線交付實景", en: "Brocent Core Switch Rack Dressing", ja: "博迅によるコアスイッチ配線実装例" }, caption: { zh: "博迅弱电与网络工程团队交付的企业核心思科交换机柜与双标签跳线施工实拍", en: "Verified Brocent enterprise switch rack installation with labeled Cat6A & OM4 fiber patching" } }
      ]
    },
    "apc-smart-ups-rack": {
      visualType: "hardware",
      modelCode: "APC Smart-UPS SRT / SMT 2U Rackmount",
      slides: [
        { src: "./assets/oem/apc-ups-1-hero.webp", tag: { zh: "SRT 在线双变换 2U 45° 主视图", "zh-tw": "SRT 在線雙變換 2U 45° 主視圖", en: "SRT 3000VA 2U On-Line 3/4 View", ja: "SRT 3000VA 常時インバータ 2U 外観" }, caption: { zh: "APC Smart-UPS SRT 2200VA/3000VA 2U 机架式在线式纯正弦波 UPS，零毫秒市电断电切换", en: "APC Smart-UPS SRT 2U double-conversion on-line UPS with 0ms transfer time & rail kit" } },
        { src: "./assets/oem/apc-ups-2-lcd.webp", tag: { zh: "前面板图形化液晶监控台直视图", "zh-tw": "前面板圖形化液晶監控台直視圖", en: "Front Graphic LCD Control Bezel", ja: "前面マルチファンクションLCDコンソール" }, caption: { zh: "多语种 LCD 状态屏实时显示负载百分比、电池预计续航分钟数、输入输出电压与告警代码", en: "Front LCD console displaying live load %, runtime remaining, input/output V & battery health" } },
        { src: "./assets/oem/apc-ups-3-runtime.webp", tag: { zh: "机柜实装通电与续航压测实拍", "zh-tw": "機櫃實裝通電與續航壓測實拍", en: "Live Rack Load & Runtime Verification", ja: "実機ラック組込・バッテリー稼働試験" }, caption: { zh: "博迅机房交付标准：UPS 上架后执行模拟断电切换与 PowerChute 自动安全关机联调测试", en: "Verified Brocent server room commissioning showing live APC runtime & load verification" } },
        { src: "./assets/oem/apc-ups-4-rack.webp", tag: { zh: "机房底部重型承重导轨安装实景", "zh-tw": "機房底部重型承重導軌安裝實景", en: "Bottom-of-Rack Heavy-Duty Rail Mount", ja: "サーバーラック下部レール設置現場" }, caption: { zh: "遵循数据中心重心规范安装于 42U 机柜底部，标配 8× IEC C13 + 2× C19 输出口及 NMC3 网络管理卡槽", en: "Bottom-U rack mounting with 8x IEC C13 + 2x IEC C19 outlets & SmartSlot NMC3 SNMP card" } }
      ]
    },
    "yealink-logitech-rooms": {
      visualType: "hardware",
      modelCode: "Yealink MeetingBar A30 / A40 · Rally Bar",
      slides: [
        { src: "./assets/oem/yealink-1-hero.webp", tag: { zh: "双摄音视频一体机 + 桌面触控屏套装", "zh-tw": "雙攝音視訊一體機 + 觸控屏套裝", en: "Video Bar + Touch Console Kit View", ja: "ビデオバー本体＋タッチコントローラー構成" }, caption: { zh: "原生通过 Microsoft Teams Rooms 与 Zoom Rooms 双认证，含主机与桌面 PoE 触控预约/会控屏", en: "Certified for Microsoft Teams Rooms & Zoom Rooms, complete with tabletop touch console" } },
        { src: "./assets/oem/yealink-2-front.webp", tag: { zh: "前面板双 48MP AI 镜头与扬声器", "zh-tw": "前面板雙 48MP AI 鏡頭與揚聲器", en: "Front Dual-48MP AI Lens & Speakers", ja: "前面 デュアルAIカメラ＆ステレオスピーカー" }, caption: { zh: "双镜头超清拼接 120° 广角视野，内置 8 麦克风波束成形拾音阵列、智能发言人追踪与物理电动隐私盖", en: "Dual-eye camera system with IntelliFocus speaker framing, 8-MEMS mic array & privacy shutter" } },
        { src: "./assets/oem/yealink-3-rear.webp", tag: { zh: "背板双 HDMI 电视输出与 PoE 接口仓", "zh-tw": "背板雙 HDMI 電視輸出與 PoE 介面倉", en: "Rear Dual-HDMI, PoE & VCH Port Bay", ja: "背面 デュアルHDMI出力・LAN・USB-C端子部" }, caption: { zh: "背板隐藏式理线槽配备 2× HDMI 双屏显示输出、千兆网口、VCH 触控屏单网线直连口及 USB-C BYOD 口", en: "Recessed rear cable bay: 2x HDMI display out, GbE LAN, VCH PoE controller port & USB-C BYOD" } },
        { src: "./assets/oem/yealink-4-a30.webp", tag: { zh: "A30 中大型会议室光学变焦型号", "zh-tw": "A30 中大型會議室光學變焦型號", en: "MeetingBar A30 Dual-Camera Edition", ja: "MeetingBar A30 中会議室向け10倍ズーム機" }, caption: { zh: "10 倍混合变焦主摄 + 广角全景副摄独立双目设计，覆盖 8–15 人中大型董事会长桌", en: "MeetingBar A30 featuring dedicated 10x hybrid zoom camera + 120° panoramic lens for medium rooms" } }
      ]
    },
    "docks-cabling-accessories": {
      visualType: "hardware",
      modelCode: "Dell WD22TB4 / ThinkPad TB4 Dock · Cat6A",
      slides: [
        { src: "./assets/oem/dock-1-hero.webp", tag: { zh: "雷电 4 模块化扩展坞 45° 主视图", "zh-tw": "Thunderbolt 4 擴充塢 45° 主視圖", en: "Thunderbolt 4 Dock 3/4 Studio View", ja: "Thunderbolt 4 ドック 3/4 外観" }, caption: { zh: "商用级模块化 Thunderbolt 4 扩展坞，一线直连提供最高 130W/100W PD 快充、双 4K60 投屏与千兆有线网", en: "Modular Thunderbolt 4 commercial dock delivering up to 130W PD, dual/triple 4K60 & PXE GbE" } },
        { src: "./assets/oem/dock-2-front.webp", tag: { zh: "前面板快充 USB-C 与 PowerShare 口", "zh-tw": "前面板快充 USB-C 與 PowerShare 口", en: "Front USB-C & USB-A PowerShare Bezel", ja: "前面 USB-C マルチファンクション＆USB-A端子" }, caption: { zh: "前置便捷 USB-C 多功能接口与带电睡眠快充 USB-A 3.2 口，方便外接手机、加密狗与移动硬盘", en: "Front-access USB-C multifunction port and USB-A 3.2 Gen 1 with PowerShare fast charging" } },
        { src: "./assets/oem/dock-3-rear.webp", tag: { zh: "背板双 DP + HDMI + 千兆网 + 双雷电4", "zh-tw": "背板雙 DP + HDMI + 千兆網 + 雙雷電4", en: "Rear 2× DP 1.4, HDMI, RJ45 & 2× TB4", ja: "背面 2x DP 1.4・HDMI 2.0・GbE・2x TB4ポート" }, caption: { zh: "背板全满配：2× DisplayPort 1.4 + 1× HDMI 2.0 + USB-C DP + 2× USB-A + 千兆 RJ45（支持 MAC 透传）+ 2× 雷电4", en: "Full rear I/O: 2x DP 1.4, HDMI 2.0, USB-C Multifunction, 2x USB-A, GbE (MAC pass-through) & 2x TB4" } },
        { src: "./assets/oem/dock-4-patch.webp", tag: { zh: "康普/泛达 Cat6A 机柜配线架与成品跳线", "zh-tw": "CommScope Cat6A 配線架與跳線", en: "CommScope Cat6A Patch Panel & Cords", ja: "CommScope Cat6A パッチパネル＆純正ケーブル" }, caption: { zh: "同步直供 CommScope / Panduit 六类及超六类低烟无卤 LSZH 跳线、24口配线架与光模块配件", en: "Authorized CommScope / Panduit Cat6A LSZH patch cords, 24-port panels & 10G SFP+ transceivers" } }
      ]
    },
    "server-ram-ssd-parts": {
      visualType: "hardware",
      modelCode: "Kingston Server Premier DDR5 ECC · DC600M/DC3000ME",
      slides: [
        { src: "./assets/oem/parts-1-ddr5.webp", tag: { zh: "DDR5 ECC RDIMM 服务器注册内存条", "zh-tw": "DDR5 ECC RDIMM 伺服器記憶體", en: "DDR5 ECC Registered DIMM Module", ja: "DDR5 ECC Registered サーバーメモリ単体" }, caption: { zh: "Kingston Server Premier 锁定 BOM 颗粒企业级 DDR5/DDR4 ECC RDIMM，通过 Intel Xeon / AMD EPYC 双认证", en: "Kingston Server Premier locked-BOM DDR5 ECC RDIMM validated on Intel Xeon & AMD EPYC" } },
        { src: "./assets/oem/parts-2-nvme.webp", tag: { zh: "数据中心级掉电保护 PLP 企业固态盘", "zh-tw": "數據中心級 PLP 掉電保護企業 SSD", en: "Enterprise U.2 NVMe / SATA PLP SSD", ja: "データセンター向けPLP搭載 U.2 NVMe / SATA SSD" }, caption: { zh: "内置硬件级板载钽电容掉电保护（PLP）与端到端数据路径保护，满足高并发数据库与 vSAN 混合读写", en: "Hardware Power Loss Protection (PLP) & predictable QoS latency for RAID, SQL & VMware vSAN" } },
        { src: "./assets/oem/parts-3-family.webp", tag: { zh: "机房多通道对称扩容套装", "zh-tw": "機房多通道對稱擴容套裝", en: "Matched Multi-Channel Server Upgrade", ja: "マルチチャネル対称増設メモリ構成" }, caption: { zh: "下单备注服务器 Service Tag / 序列号，博迅售前架构师免费核验通道插法、Rank 兼容性与热插拔托架型号", en: "Provide your server Service Tag / S/N at checkout for free DIMM population & caddy compatibility check" } },
        { src: "./assets/oem/parts-4-wms.webp", tag: { zh: "防静电仓配与 S/N 序列号扫码溯源", "zh-tw": "防靜電倉配與 S/N 序列號掃碼溯源", en: "ESD Warehouse & S/N Provenance Scan", ja: "ESD帯電防止梱包＆シリアル番号トレース検品" }, caption: { zh: "每一条原厂内存与每一块企业级硬盘出库均经博迅 WMS 扫描记录原厂序列号，杜绝拆机散片", en: "Every DIMM and enterprise drive is WMS barcode-scanned for factory S/N provenance before dispatch" } }
      ]
    },

    /* -------- BENCHMARK DELISTED / EOS HARDWARE DEMO SKU (SEO ARCHIVED) -------- */
    "fortinet-fortigate-60e-eos": {
      visualType: "hardware",
      modelCode: "FG-60E-BDL (End-of-Sale Archived)",
      slides: [
        { src: "./assets/oem/fortigate-1-hero.webp", tag: { zh: "历史停售型号归档参考图", "zh-tw": "歷史停售型號歸檔參考圖", en: "Archived Legacy Generation Reference", ja: "販売終了モデル参考外観" }, caption: { zh: "FortiGate 60E 上一代硬件已由原厂停止新机销售（End-of-Sale），全面由 FortiSOC4 架构 FortiGate 60F 替代", en: "FortiGate 60E hardware has reached OEM End-of-Sale (EOS); superseded by FortiGate 60F" } },
        { src: "./assets/oem/fortigate-2-ports.webp", tag: { zh: "替代新品 FG-60F 接口对照图", "zh-tw": "替代新品 FG-60F 介面參照圖", en: "Replacement FG-60F Port Compatibility", ja: "後継機 FG-60F ポート互換図" }, caption: { zh: "升级替代款 FortiGate 60F 保持相同的 10× GE RJ45 桌面尺寸，防火墙吞吐性能由 3 Gbps 跃升至 10 Gbps", en: "Successor FortiGate 60F maintains a drop-in 10x GE RJ45 footprint while boosting firewall throughput to 10 Gbps" } }
      ]
    },

    /* ---------------- TYPE S: COMMERCIAL SOFTWARE & CLOUD SAAS ---------------- */
    "microsoft-365-csp": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-m365-arch.webp", "./assets/oem/sw-intune-mdm.webp", "./assets/oem/sw-teams-collab.webp"]
    },
    "microsoft-office365-e3-legacy": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-m365-arch.webp", "./assets/oem/sw-entra-sso.webp"]
    },
    "bitdefender-gravityzone": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-bitdefender-1.webp", "./assets/oem/sw-crowdstrike-1.webp"]
    },
    "cisco-cloud-security": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-entra-sso.webp", "./assets/oem/sw-vpn-ztna.webp"]
    },
    "avepoint-m365-backup": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-sharepoint-backup.webp", "./assets/oem/sw-m365-arch.webp"]
    },
    "dynamics-gemini-ai": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-teams-collab.webp", "./assets/oem/sw-m365-arch.webp"]
    },
    "dropbox-business-sign": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-sharepoint-backup.webp", "./assets/oem/sw-dlp-sensitivity.webp"]
    },
    "crowdstrike-falcon": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-crowdstrike-1.webp", "./assets/oem/sw-bitdefender-1.webp"]
    },
    "veeam-acronis-dr": {
      visualType: "software",
      consoleShots: ["./assets/oem/svc-cloud-vault.webp", "./assets/oem/sw-sharepoint-backup.webp"]
    },
    "adobe-acrobat-creative": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-dlp-sensitivity.webp", "./assets/oem/sw-teams-collab.webp"]
    },
    "okta-1password-iam": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-entra-sso.webp", "./assets/oem/sw-vpn-ztna.webp"]
    },
    "digicert-knowbe4-sec": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-phish-training.webp", "./assets/oem/sw-vpn-ztna.webp"]
    },
    "jamf-splashtop-bittitan": {
      visualType: "software",
      consoleShots: ["./assets/oem/sw-intune-mdm.webp", "./assets/oem/macbook-1-hero.webp"]
    },
    "windows-server-sql-rhel": {
      visualType: "software",
      consoleShots: ["./assets/oem/poweredge-1-hero.webp", "./assets/oem/svc-cloud-vault.webp"]
    },

    /* ---------------- TYPE B: BROCENT MANAGED IT, AUDITS & TURNKEY PROJECTS ---------------- */
    "managed-it-plan": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-helpdesk-hero.webp", tag: { zh: "7×24 多语种远程与驻场服务台", "zh-tw": "7×24 多語種遠程與駐場服務台", en: "Multilingual Helpdesk & NOC Desk", ja: "マルチリンガル・ヘルプデスク運用現場" }, caption: { zh: "博迅自营中/英/粤/日多语种工程师团队，P1 故障 15 分钟首次接单响应", en: "Brocent in-house EN/ZH/Cantonese/JA service desk with 15-minute P1 initial response SLA" } },
        { src: "./assets/oem/svc-helpdesk-apac.webp", tag: { zh: "亚太及全球 14 国跨区协同运营中心", "zh-tw": "亞太及全球 14 國跨區協同營運中心", en: "APAC Regional IT Operations Center", ja: "APAC 14市場統合オペレーションセンター" }, caption: { zh: "统一 ITSM 工单台账、RMM 补丁自动化监控与每月 vCIO 运维健康度复盘报告", en: "Unified ITSM ticketing, automated RMM endpoint patching & monthly vCIO health reviews" } },
        { src: "./assets/oem/thinkcentre-4-desk.webp", tag: { zh: "新员工 Day-1 标准化桌面交付", "zh-tw": "新員工 Day-1 標準化桌面交付", en: "Day-1 Employee Workspace Provisioning", ja: "新入社員 Day-1 PCキッティング・設置" }, caption: { zh: "涵盖员工入职电脑装机加域、权限开通、离职秒级锁号回收与资产盘点", en: "End-to-end employee onboarding/offboarding device setup, MDM enrollment & asset ledger" } },
        { src: "./assets/oem/svc-netops-rack.webp", tag: { zh: "每月例行驻场巡检与机房护理", "zh-tw": "每月例行駐場巡檢與機房護理", en: "Scheduled Monthly Onsite Rack Check", ja: "月次オンサイト点検・ラック保守" }, caption: { zh: "Business 及 Premium 方案标配定期工程师上门巡检、无线调优与管理层面对面对接", en: "Business & Premium plans include scheduled monthly onsite preventive maintenance visits" } }
      ]
    },
    "prepaid-token-card": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-global-field.webp", tag: { zh: "全球 142 国现场工程师按需调度", "zh-tw": "全球 142 國現場工程師按需調度", en: "142-Country Field Engineer Dispatch", ja: "世界142カ国オンサイトエンジニア派遣" }, caption: { zh: "一份预付工时令牌池可跨亚太、欧洲、北美、中东 142 个国家分支办公室共享核销", en: "Single prepaid token pool shared seamlessly across offices in 142 countries" } },
        { src: "./assets/oem/svc-token-office.webp", tag: { zh: "分支办公室桌面与会议室现场排障", "zh-tw": "分支辦公室桌面與會議室現場排障", en: "Branch Office & Boardroom Smart Hands", ja: "海外支社オフィス・会議室現地サポート" }, caption: { zh: "无需在当地雇佣全职 IT，按 0.5h（远程）/ 2h 起（上门）精准签单核销工时", en: "0.5h remote & 2h minimum onsite granularity — zero idle headcount overhead in satellite offices" } },
        { src: "./assets/oem/poweredge-4-rack.webp", tag: { zh: "数据中心 Smart Hands 上架换盘", "zh-tw": "數據中心 Smart Hands 上架換盤", en: "Data Center Smart Hands & RMA Swap", ja: "データセンター機器交換・Smart Hands" }, caption: { zh: "支持按标准系数调派桌面 (1.0×)、网络无线 (1.2×)、服务器虚拟化 (1.35×) 与安全专家 (1.5×)", en: "Flexibly dispatch EUC (1.0x), Network (1.2x), Server (1.35x) or Security (1.5x) engineers" } },
        { src: "./assets/oem/svc-delivery-manifest.webp", tag: { zh: "每次服务工时核销单与月度对账单", "zh-tw": "每次服務工時核銷單與月度對賬單", en: "Signed Work Order & Token Ledger", ja: "作業完了サイン票＆月次トークン残高明細" }, caption: { zh: "每次上门或远程服务均经客户现场确认后扣减，FINOS 门户实时可查剩余工时余额与有效期", en: "Every deduction requires client sign-off with real-time token balance tracking in FINOS" } }
      ]
    },
    "m365-cis-audit": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-cis-audit-report.webp", tag: { zh: "董事会级 CIS 安全基准审计报告样张", "zh-tw": "董事會級 CIS 保安基準審計報告樣張", en: "Executive CIS Benchmark Audit Report", ja: "経営層向け CISセキュリティ監査報告書サンプル" }, caption: { zh: "对标国际 CIS Microsoft 365 Benchmark v3.1 逐项输出红黄绿合规评分与风险证据截图", en: "85+ CIS Microsoft 365 Benchmark v3.1 controls scored with anonymized tenant evidence" } },
        { src: "./assets/oem/sw-entra-sso.webp", tag: { zh: "Entra ID 条件访问与 MFA 盲区核查", "zh-tw": "Entra ID 條件存取與 MFA 盲區核查", en: "Entra ID MFA & Conditional Access Audit", ja: "Entra ID 多要素認証・条件付きアクセス点検" }, caption: { zh: "全面揪出未强制 MFA 高危账号、过度管理员特权、旧版认证协议与异常海外登录痕迹", en: "Uncovers legacy authentication bypasses, MFA gaps, over-privileged admins & risky sign-ins" } },
        { src: "./assets/oem/sw-m365-arch.webp", tag: { zh: "Exchange 隐藏转发规则与防钓鱼基线", "zh-tw": "Exchange 隱藏轉寄規則與防釣魚基線", en: "Exchange Inbox Rules & DMARC Check", ja: "不正メール自動転送ルール・SPF/DKIM/DMARC診断" }, caption: { zh: "深度扫描 BEC 商业邮件诈骗最常利用的隐藏收件箱转发规则及 SPF / DKIM / DMARC 缺陷", en: "Detects BEC attacker-planted hidden inbox forwarding rules and SPF/DKIM/DMARC misconfigurations" } },
        { src: "./assets/oem/sw-sharepoint-backup.webp", tag: { zh: "SharePoint / OneDrive 匿名外链越权排查", "zh-tw": "SharePoint / OneDrive 匿名外鏈排查", en: "SharePoint External Sharing & AI Audit", ja: "SharePoint外部共有リンク・Copilot権限監査" }, caption: { zh: "盘点全租户匿名任何人可访问外链与敏感财务人事文档越权暴露，防止内部 AI 误检索泄密", en: "Audits anonymous 'Anyone' sharing links and overshared SharePoint sites prior to Copilot rollout" } }
      ]
    },
    "penetration-testing": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-ir-secops.webp", tag: { zh: "OSCP/CREST 方法论人工深度渗透", "zh-tw": "OSCP/CREST 方法論人工深度滲透", en: "Manual OSCP/CREST Penetration Testing", ja: "OSCP/CREST準拠 手動ペネトレーションテスト" }, caption: { zh: "资深红队顾问人工构造业务逻辑绕过与权限提升链条验证（绝非廉价自动化漏扫器拼凑报告）", en: "Senior consultants manually validate business-logic flaws, IDOR & privilege escalation chains" } },
        { src: "./assets/oem/svc-cis-audit-report.webp", tag: { zh: "高管摘要 + CVSS 漏洞复现与修复代码建议", "zh-tw": "高管摘要 + CVSS 漏洞復現與修復建議", en: "CVSS Technical Report & Re-Test Letter", ja: "CVSS技術報告書＆修正後再診断証明書" }, caption: { zh: "交付双语《高管风险摘要》+《研发级复现步骤与修复指南》，包含 1 次免费复测并签发结项证明", en: "Includes bilingual executive attestation letter, developer PoC remediation guide & 1 free re-test" } },
        { src: "./assets/oem/sw-vpn-ztna.webp", tag: { zh: "外网 Web / API / 云边界全面攻击面收敛", "zh-tw": "外網 Web / API / 雲邊界攻擊面收斂", en: "Web App, REST/GraphQL API & Perimeter", ja: "Webアプリ・API・外部公開ゲートウェイ診断" }, caption: { zh: "覆盖 OWASP Top 10、API 越权访问、云对象存储桶暴露及 VPN/防火墙边界高危端口", en: "Covers OWASP Top 10, API broken object-level authorization, cloud buckets & VPN gateways" } },
        { src: "./assets/oem/sw-phish-training.webp", tag: { zh: "严格双向 NDA 与生产业务零停机窗口控制", "zh-tw": "嚴格雙向 NDA 與生產業務零停機控制", en: "Mutual NDA & Safe Rules of Engagement", ja: "双方向NDA締結・本番無停止テスト統制" }, caption: { zh: "测试前签署《双向保密与只读/测试授权协议 ROE》，避开拒绝服务载荷，确保线上业务平稳运行", en: "Governed by strict Rules of Engagement (ROE) & mutual NDA with non-destructive validation" } }
      ]
    },
    "network-server-ops": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-netops-rack.webp", tag: { zh: "企业核心交换机、防火墙与服务器纳管", "zh-tw": "企業核心交換機、防火牆與伺服器納管", en: "24×7 Firewall, Switch & Server NOC", ja: "24時間NW機器・サーバー統合監視" }, caption: { zh: "按实际设备台数透明包月纳管：7×24 SNMP/Syslog 实时监控、链路中断秒级告警与远程排障", en: "Transparent per-device monthly operations: 24x7 SNMP/syslog alerting, VPN & VLAN changes" } },
        { src: "./assets/oem/svc-netops-cabling.webp", tag: { zh: "配置每日自动备份与高危固件安全升级", "zh-tw": "設定每日自動備份與高危韌體安全升級", en: "Automated Config Backup & CVE Patching", ja: "設定自動バックアップ＆脆弱性ファーム更新" }, caption: { zh: "建立网络设备黄金配置版本库，遇到 FortiOS / Cisco / VMware 高危 CVE 漏洞按变更窗口稳妥升级", en: "Automated nightly configuration backups and scheduled maintenance-window firmware patching" } },
        { src: "./assets/oem/apc-ups-3-runtime.webp", tag: { zh: "机房动环、UPS 电池寿命与存储阵列巡检", "zh-tw": "機房動環、UPS 電池壽命與儲存巡檢", en: "UPS Health, RAID & Backup Verification", ja: "UPSバッテリー・RAID・バックアップ死活監視" }, caption: { zh: "主动监控硬盘 SMART 坏道预警与 UPS 电池老化，在硬件宕机前协同原厂 RMA 备件先行更换", en: "Proactive RAID SMART & UPS battery degradation alerts with hands-free OEM RMA coordination" } },
        { src: "./assets/oem/svc-wifi-heatmap.webp", tag: { zh: "企业无线 Wi-Fi 漫游与射频干扰持续调优", "zh-tw": "企業無線 Wi-Fi 漫遊與射頻干擾調優", en: "Enterprise Wi-Fi RF & Roaming Tuning", ja: "法人Wi-Fi電波干渉・ローミング継続最適化" }, caption: { zh: "针对高密会议室掉线与卡顿，提供信道功率调优及 Ekahau 热力图级诊断支撑", en: "Continuous 5GHz/6GHz channel width, transmit power & roaming optimization for dense offices" } }
      ]
    },
    "office-turnkey-setup": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-turnkey-rack.webp", tag: { zh: "标准机房机柜理线与配线架打标实拍", "zh-tw": "標準機房機櫃理線與配線架打標實拍", en: "Turnkey Server Rack & Structured Cabling", ja: "新オフィス弱電配線・サーバラック構築実績" }, caption: { zh: "从毛坯房与装修总包弱电图纸交底，到六类/光纤综合布线、机柜组装与 Fluke 逐点导通认证", en: "End-to-end IT fit-out from MEP contractor blueprint review to Cat6A cabling & Fluke testing" } },
        { src: "./assets/oem/svc-turnkey-blueprint.webp", tag: { zh: "装修施工期弱电深化图纸与隐蔽工程督导", "zh-tw": "裝修施工期弱電深化圖紙與工程督導", en: "MEP IT Blueprint & Greenfield Site QA", ja: "内装設計段階からの弱電図面・現地施工監理" }, caption: { zh: "输出工位地插/墙插点位图、机房冷量/独立配电要求与门禁监控点位图，避免装修返工", en: "Delivers floorbox port schedules, server room BTU/power specs & access-control layouts" } },
        { src: "./assets/oem/svc-wifi-heatmap.webp", tag: { zh: "Ekahau 无线 Wi-Fi 预测热力图与吸顶部署", "zh-tw": "Ekahau 無線 Wi-Fi 預測熱力圖與部署", en: "Ekahau Predictive RF Wi-Fi Design", ja: "Ekahau Wi-Fi電波ヒートマップ設計＆AP設置" }, caption: { zh: "基于 CAD 平面图与隔墙材质建模生成 5GHz/6GHz 信号覆盖热力图，消除董事会与玻璃房盲区", en: "CAD wall-attenuation modeling ensures seamless -65 dBm roaming across boardrooms & open desks" } },
        { src: "./assets/oem/svc-delivery-manifest.webp", tag: { zh: "竣工文档包与 S/N 设备资产移交报告", "zh-tw": "竣工文檔包與 S/N 設備資產移交報告", en: "As-Built Topology & S/N Handover Pack", ja: "竣工図書・ポート対応表・S/N資産引渡レポート" }, caption: { zh: "移交全套竣工文档（网络拓扑图、IP/VLAN 规划表、配线架端口对照表、Fluke 报告及 Day-1 护航）", en: "Complete as-built documentation binder: VLAN/IP table, patch-panel matrix & Day-1 onsite support" } }
      ]
    },
    "office-relocation-itad": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-itad-cert.webp", tag: { zh: "NIST 800-88 数据销毁证书真实脱敏样张", "zh-tw": "NIST 800-88 數據銷毀證書脫敏樣張", en: "NIST 800-88 Data Destruction Certificate", ja: "NIST 800-88準拠 データ消去・物理破壊証明書" }, caption: { zh: "每一块退役硬盘均记录唯一 S/N 序列号并出具可应付 ISO 27001 / SOX 审计的官方数据销毁证明", en: "Serialized per-drive NIST 800-88 sanitization / physical shredding certificate for audit compliance" } },
        { src: "./assets/oem/svc-warehouse-shelves.webp", tag: { zh: "防震防静电专业打包与跨城机房搬迁", "zh-tw": "防震防靜電專業打包與跨城機房搬遷", en: "Weekend Zero-Downtime IT Relocation", ja: "週末ゼロダウンタイムIT機器梱包・移設" }, caption: { zh: "利用周末非工作时间窗口完成停机拆线打标、服务器防震木箱运输、新址重新上架与周一早护航", en: "Executed over weekend cutover windows: port-mapped disconnection, anti-static crating & Monday standby" } },
        { src: "./assets/oem/parts-4-wms.webp", tag: { zh: "退役 IT 资产扫码清点与残值评估回购", "zh-tw": "退役 IT 資產掃碼清點與殘值評估回購", en: "Serialized Asset Audit & Value Recovery", ja: "退役IT資産シリアル棚卸し・残価買取相殺" }, caption: { zh: "现场逐台扫描笔记本、服务器与显示器资产编码，支持环保合规回收及高残值设备折价抵扣新购款", en: "Onsite barcode inventory audit with certified e-waste recycling and residual value credit offset" } },
        { src: "./assets/oem/thinkcentre-4-desk.webp", tag: { zh: "新办公室工位复原与全员开机联调验证", "zh-tw": "新辦公室工位復原與全員開機聯調驗證", en: "New Office Desk Re-Commissioning", ja: "移転先デスク復元・全端末ネットワーク疎通確認" }, caption: { zh: "按工位号精准还原员工电脑、双屏支架与扩展坞，逐席验证内网、打印机与 Wi-Fi 连通性", en: "Seat-numbered desk reassembly and 100% power-on LAN/Wi-Fi/printer verification before Monday 9 AM" } }
      ]
    }
  };

  /* =========================================================================
     3. BENCHMARK DELISTED (EOS) & RENEWAL-ONLY CATALOG ITEMS
     Injected into BROCENT_MALL_V3.products so buyers can filter, inspect, and
     experience real Merchant On-Shelf / Off-Shelf / Renewal-Only governance!
     ========================================================================= */
  var LIFECYCLE_BENCHMARK_PRODUCTS = [
    {
      id: "fortinet-fortigate-60e-eos",
      cat: "network-nas",
      brand: "Fortinet",
      delivery: "channel",
      route: "/pricing/fortinet",
      visual: "studio-fortigate",
      listingStatus: "off_shelf",
      offShelfDate: "2026-06-30",
      offShelfReason: {
        zh: "原厂已停止新机销售（End-of-Sale），全面升级至搭载 SOC4 芯片的 FortiGate 60F 系列",
        "zh-tw": "原廠已停止新機銷售（End-of-Sale），全面升級至搭載 SOC4 晶片的 FortiGate 60F 系列",
        en: "Reached OEM End-of-Sale (EOS); superseded by FortiSOC4-powered FortiGate 60F Series",
        ja: "メーカー新規販売終了（End-of-Sale）。FortiSOC4搭載の後継機 FortiGate 60F へ移行済み"
      },
      replacementProductId: "fortinet-fortigate",
      replacementLabel: {
        zh: "Fortinet FortiGate 60F 下一代防火墙 (FG-60F-BDL-950-12)",
        "zh-tw": "Fortinet FortiGate 60F 次世代防火牆 (FG-60F-BDL-950-12)",
        en: "Fortinet FortiGate 60F NGFW + UTP Bundle (FG-60F-BDL-950-12)",
        ja: "Fortinet FortiGate 60F NGFW + UTPバンドル (FG-60F-BDL-950-12)"
      },
      billingKind: "hardware",
      validUntil: "2026-06-30",
      effectiveFrom: "2024-01-01",
      pricebookRef: "FINOS-ARCHIVE #FTNT-EOS-2026",
      title: {
        zh: "Fortinet FortiGate 60E 硬件防火墙【已下架停售归档 · 请选购 60F 替代款】",
        "zh-tw": "Fortinet FortiGate 60E 硬件防火牆【已下架停售歸檔 · 請選購 60F 替代款】",
        en: "Fortinet FortiGate 60E Appliance [Delisted / EOS — Replaced by FortiGate 60F]",
        ja: "Fortinet FortiGate 60E アプライアンス【販売終了(EOS)・後継機 60F 案内】"
      },
      oneLiner: {
        zh: "SEO 历史料号归档页（保留规格参数备查，已关闭新购加购通道，存量设备可联系续保或以旧换新 60F）",
        "zh-tw": "SEO 歷史料號歸檔頁（保留規格備查，已關閉新購通道，存量設備可聯繫續保或換新 60F）",
        en: "Archived EOS specification page — new orders disabled; one-click migration to active FortiGate 60F",
        ja: "販売終了モデルの仕様アーカイブページ。新規発注は停止しており、後継機 FortiGate 60F へワンクリック移動可能"
      },
      tags: { zh: ["已下架 EOS", "有升级替代款"], "zh-tw": ["已下架 EOS", "有升級替代款"], en: ["Off-Shelf / EOS", "Successor Available"], ja: ["販売終了 EOS", "後継機あり"] },
      unitLabel: { zh: "台", "zh-tw": "台", en: "unit", ja: "台" },
      defaultQty: 1,
      variants: [
        { id: "fg60e-eos", label: { zh: "FortiGate 60E 整机 (已停售 EOS)", "zh-tw": "FortiGate 60E 整機 (已停售 EOS)", en: "FortiGate 60E Base (EOS)", ja: "FortiGate 60E 本体 (販売終了)" }, sku: "FG-60E-BDL-EOS", usd: 690, default: true }
      ],
      highlights: {
        zh: ["本页面遵循行业标杆电商规范保留历史料号规格，避免采购老清单检索 404", "新项目请点击右侧替代型号卡片一键切换至在售款 FortiGate 60F（吞吐性能提升 3 倍）", "已有存量 FortiGate 60E 设备的老客户在原厂 EOSL 截止前仍可通过 FINOS 门户单独申请维保续期"],
        "zh-tw": ["保留歷史料號規格供資產核對，新購請一鍵跳轉至在售替代款 FortiGate 60F", "存量 60E 設備於原廠 EOSL 前仍可聯繫客戶經理評估續保或 Trade-up 換新折扣"],
        en: ["Preserved for BOM cross-reference & SEO continuity with zero 404 broken links", "New deployments should switch 1-click to active FortiGate 60F (10 Gbps vs 3 Gbps firewall throughput)", "Existing FG-60E fleet owners qualify for Fortinet Trade-Up discounts to FG-60F"],
        ja: ["過去の型番照会・資産管理用に仕様ページを保持（新規カート追加はロック済み）", "新規導入は後継の現役モデル FortiGate 60F へワンクリックで切り替え可能", "既存 60E 保有企業様向けのリプレース優待プログラムに対応"]
      },
      faq: {
        q: { zh: "为什么已下架停售的产品还保留详情页？", "zh-tw": "為什麼已下架停售的產品還保留詳情頁？", en: "Why keep an archived page for an End-of-Sale (EOS) SKU?", ja: "販売終了(EOS)モデルのページが残っている理由は？" },
        a: { zh: "企业 IT 采购经常拿着往年 BOM 料号（如 FG-60E）核对规格与替代型号。参照 CDW 与 Dell 标准做法，停售品保留规格页并明确标注「已下架」及官方升级替代链接，同时锁死新购按钮防止误拍。", "zh-tw": "方便企業採購按舊 BOM 料號查詢規格並一鍵跳轉官方替代新款，同時鎖定下單按鈕防止誤購。", en: "Enterprise buyers often search legacy BOM part numbers. Following CDW/Dell best practice, archived EOS pages lock new checkout while guiding buyers directly to the verified replacement MPN.", ja: "過年度の調達型番から後継モデルを正確に特定できるよう仕様を公開しつつ、誤発注防止のためカート追加をロックしています。" }
      }
    },
    {
      id: "microsoft-office365-e3-legacy",
      cat: "cloud-suite",
      brand: "Microsoft",
      delivery: "cloud",
      route: "/pricing/microsoft-365",
      visual: "studio-m365",
      listingStatus: "renewal_only",
      offShelfDate: "2026-10-01",
      offShelfReason: {
        zh: "微软旧版 Open / Legacy 许可通道已停止新客首购，仅开放存量在约租户平滑续期或一键迁移至新版 CSP NCE",
        "zh-tw": "微軟舊版 Legacy 授權通道已停止新客首購，僅開放存量租戶續期或一鍵升級至新版 CSP NCE",
        en: "Legacy licensing track closed to net-new tenants; available for existing contract renewals or NCE migration",
        ja: "旧ライセンス体系のため新規契約受付終了。既存契約の更新または現行 Microsoft 365 CSP NCE への移行専用"
      },
      replacementProductId: "microsoft-365-csp",
      replacementLabel: {
        zh: "Microsoft 365 CSP NCE 现行正式企业订阅 (Business Premium / E3)",
        "zh-tw": "Microsoft 365 CSP NCE 現行正式企業訂閱 (Business Premium / E3)",
        en: "Microsoft 365 CSP NCE Active Commercial Plans (Business Premium / E3)",
        ja: "Microsoft 365 CSP NCE 現行法人プラン (Business Premium / E3)"
      },
      billingKind: "license_annual",
      validUntil: "2027-02-28",
      effectiveFrom: "2026-10-01",
      pricebookRef: "FINOS #MS-LEGACY-RENEW-2026",
      title: {
        zh: "Office 365 E3 传统存量续费专享许可【仅限存量续期 · 新购请选 M365 NCE】",
        "zh-tw": "Office 365 E3 傳統存量續費專享授權【僅限存量續期 · 新購請選 M365 NCE】",
        en: "Office 365 E3 Legacy Grandfather Renewal SKU [Existing Renewals Only]",
        ja: "Office 365 E3 旧契約継続専用SKU【既存更新のみ・新規はM365 NCEへ】"
      },
      oneLiner: {
        zh: "供尚未切换 NCE 的存量签约老客户核验邮箱续期使用；新采购企业推荐选择含 Intune + Defender 的 Microsoft 365 NCE",
        "zh-tw": "供存量簽約老客戶續期使用；新採購企業推薦選擇含 Intune + Defender 的 Microsoft 365 NCE",
        en: "For grandfathered FINOS tenant renewals via OTP; net-new buyers should select active Microsoft 365 CSP NCE",
        ja: "既存ご契約企業の継続更新専用。新規導入のお客様は現行 Microsoft 365 CSP NCE をご選択ください"
      },
      tags: { zh: ["仅存量续费", "推荐转NCE"], "zh-tw": ["僅存量續費", "推薦轉NCE"], en: ["Renewal Only", "Migrate to NCE"], ja: ["既存更新専用", "NCE移行推奨"] },
      unitLabel: { zh: "席/年", "zh-tw": "席/年", en: "user/yr", ja: "席/年" },
      defaultQty: 20,
      variants: [
        { id: "o365-e3-ren", label: { zh: "Office 365 E3 存量年度续期 (Legacy)", "zh-tw": "Office 365 E3 存量年度續期", en: "Office 365 E3 Grandfather Renewal", ja: "Office 365 E3 既存更新枠" }, sku: "MS-LEG-O365E3-REN", usd: 276.00, default: true }
      ],
      highlights: {
        zh: ["仅限已在博迅 FINOS 门户登记 Tenant ID 的存量客户续期或平迁", "支持零停机一键转换为新版 Microsoft 365 Business Premium / E3 (NCE) 并享多年锁价"],
        "zh-tw": ["僅限已於博迅 FINOS 登記 Tenant ID 的存量客戶續期", "支援零停機一鍵升級為新版 Microsoft 365 CSP NCE"],
        en: ["Restricted to existing FINOS-registered tenant renewals", "Supports zero-downtime in-place transition to active Microsoft 365 CSP NCE"],
        ja: ["FINOS登録済み既存テナントの更新専用", "無停止で現行 Microsoft 365 CSP NCE への切り替えが可能"]
      },
      faq: {
        q: { zh: "老租户转入新版 Microsoft 365 NCE 会丢失邮件或网盘数据吗？", "zh-tw": "舊租戶轉入新版 Microsoft 365 NCE 會遺失資料嗎？", en: "Does transitioning from Legacy to CSP NCE affect existing mailboxes or OneDrive?", ja: "旧プランから現行CSP NCEへの切替でメール等のデータは消えませんか？" },
        a: { zh: "100% 零数据影响。仅在微软后台替换底层许可证绑定，员工账号、历史邮件、OneDrive 与 Teams 数据纹丝不动。", "zh-tw": "100% 零影響，僅更新底層授權綁定，所有電郵與雲端硬碟數據原封不動。", en: "Zero data impact — license reassignment occurs seamlessly in Admin Center without touching user mailboxes or files.", ja: "データ影響は一切ありません。管理センター上でライセンス割当を切り替えるのみで無停止移行できます。" }
      }
    }
  ];

  /* =========================================================================
     4. MERCHANT LISTING STATUS, PRICE VALIDITY & PAYMENT PLANS COMPUTATION
     ========================================================================= */
  var LISTING_STATUS_META = {
    on_sale: {
      code: "on_sale",
      canBuyNew: true,
      canRenew: true,
      schemaOrg: "https://schema.org/InStock",
      dotCls: "bg-emerald-500",
      pillCls: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-emerald-500/25",
      label: { zh: "在售 · 现货/直发", "zh-tw": "在售 · 現貨/直發", en: "Active · In Stock", ja: "販売中 · 即納/即時発行" },
      detail: {
        zh: "商家正常上架在售：云授权付款/PO确认后 1–4 工作小时直发；现货硬件 1–3 工作日总代仓出库。",
        "zh-tw": "商家正常上架在售：雲端授權 1–4 工作小時直發；現貨硬件 1–3 工作日出庫。",
        en: "Actively merchandised: 1–4h cloud license provisioning or 1–3 business day regional hub dispatch.",
        ja: "現在販売中：クラウドライセンスは1〜4時間発行、在庫ハードウェアは1〜3営業日出荷。"
      }
    },
    channel_lock: {
      code: "channel_lock",
      canBuyNew: true,
      canRenew: true,
      schemaOrg: "https://schema.org/PreOrder",
      dotCls: "bg-[#0071e3]",
      pillCls: "bg-[#0071e3]/10 text-[#0066cc] dark:text-[#2997ff] border-[#0071e3]/25",
      label: { zh: "在售 · 2h 渠道实时锁价", "zh-tw": "在售 · 2h 渠道即時鎖價", en: "Active · 2h Channel Lock", ja: "販売中 · 2h卸在庫価格確定" },
      detail: {
        zh: "在售按单锁价机型：因全球晶圆/内存及各国总代现货批次每日波动，加入购物袋提交后 2 工作小时内反馈英迈/总代当日书面锁价单。",
        "zh-tw": "在售按單鎖價機型：加入購物袋提交後 2 工作小時內反饋當地總代當日現貨書面鎖價單。",
        en: "Active CTO / daily-indexed hardware: add to bag to receive a binding regional distributor stock & price lock within 2 business hours.",
        ja: "為替・卸在庫連動モデル：バッグから送信後2営業時間以内に正規代理店の確定在庫・ロック見積を回答。"
      }
    },
    renewal_only: {
      code: "renewal_only",
      canBuyNew: false,
      canRenew: true,
      schemaOrg: "https://schema.org/LimitedAvailability",
      dotCls: "bg-amber-500",
      pillCls: "bg-amber-500/12 text-amber-800 dark:text-amber-300 border-amber-500/30",
      label: { zh: "受限上架 · 仅限存量续费", "zh-tw": "受限上架 · 僅限存量續費", en: "Restricted · Renewal Only", ja: "限定公開 · 既存契約更新のみ" },
      detail: {
        zh: "存量续期保护状态：原厂已关闭新客首购，仅限博迅 FINOS 在约老客户续期；新客请点击下方推荐替代在售型号。",
        "zh-tw": "存量續期保護狀態：僅限 FINOS 在約老客戶續期；新客請點擊下方推薦替代在售型號。",
        en: "Grandfathered SKU open strictly for existing FINOS contract renewals; net-new buyers are directed to the active replacement SKU.",
        ja: "既存ご契約企業の契約更新専用SKUです。新規導入のお客様は推奨後継モデルをご選択ください。"
      }
    },
    off_shelf: {
      code: "off_shelf",
      canBuyNew: false,
      canRenew: false,
      schemaOrg: "https://schema.org/Discontinued",
      dotCls: "bg-[#6e6e73]",
      pillCls: "bg-black/[0.06] dark:bg-white/[0.1] text-[#6e6e73] dark:text-[#a1a1a6] border-black/[0.12] dark:border-white/[0.16]",
      label: { zh: "已下架 · 停售归档 (EOS)", "zh-tw": "已下架 · 停售歸檔 (EOS)", en: "Off-Shelf · Delisted (EOS)", ja: "販売終了 · 掲載アーカイブ (EOS)" },
      detail: {
        zh: "商品已下架停售：已锁定加购按钮防止误拍，保留完整技术参数供企业 BOM 核对，并支持一键跳转升级替代新品。",
        "zh-tw": "商品已下架停售：已鎖定加購按鈕防止誤拍，保留技術規格供 BOM 核對並支援一鍵跳轉替代新品。",
        en: "Delisted / End-of-Sale: checkout disabled to prevent mis-ordering; preserved for BOM lookup with 1-click jump to active replacement.",
        ja: "新規販売終了（カート追加ロック済）。過年度BOM照会用に仕様を保持し、後継モデルへの切替案内を表示しています。"
      }
    }
  };

  function getListingStatus(product, variant) {
    if (product.listingStatus && LISTING_STATUS_META[product.listingStatus]) {
      return LISTING_STATUS_META[product.listingStatus];
    }
    if (product.rfqMode || (variant && variant.rfq) || product.billingKind === "hardware_rfq") {
      return LISTING_STATUS_META.channel_lock;
    }
    var vu = (variant && variant.validUntil) || product.validUntil || "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(vu) && vu < TODAY_ISO) {
      return LISTING_STATUS_META.channel_lock;
    }
    return LISTING_STATUS_META.on_sale;
  }

  function getPriceValidityMeta(product, variant, lang) {
    var l = lang || "zh";
    var status = getListingStatus(product, variant);
    if (status.code === "off_shelf") {
      var eosDate = product.offShelfDate || product.validUntil || "2026-06-30";
      return {
        isExpired: true,
        isLiveLock: false,
        effectiveFrom: product.effectiveFrom || "2024-01-01",
        validUntil: eosDate,
        daysRemaining: 0,
        pricebookRef: product.pricebookRef || "FINOS-EOS-ARCHIVE",
        shortBadge: { zh: "已于 " + eosDate + " 停售下架", "zh-tw": "已於 " + eosDate + " 停售下架", en: "EOS Delisted " + eosDate, ja: eosDate + " 販売終了" }[l],
        fullText: {
          zh: "历史归档参考价已于 " + eosDate + " 失效停用（价格册 " + (product.pricebookRef || "FINOS-EOS") + "）",
          "zh-tw": "歷史歸檔參考價已於 " + eosDate + " 失效停用",
          en: "Historical list price retired on " + eosDate + " (" + (product.pricebookRef || "FINOS-EOS") + ")",
          ja: "旧参考価格は " + eosDate + " をもって終了しました"
        }[l]
      };
    }

    var vu = (variant && variant.validUntil) || product.validUntil || "2026-12-31";
    var eff = product.effectiveFrom || (vu.indexOf("2027-05") === 0 ? "2026-11-05" : vu.indexOf("2027-02") === 0 ? "2026-10-01" : "2026-07-01");
    var pbRef = product.pricebookRef || (
      product.brand === "Bitdefender" ? "FINOS #BD-ASIA-T3" :
      product.brand === "Microsoft" ? "FINOS #MS-CSP-NCE" :
      product.selfOperated ? "Brocent Official Rate Card 2026H2" :
      "FINOS & Ingram Micro Authorized Feed"
    );

    if (!/^\d{4}-\d{2}-\d{2}$/.test(vu) || product.rfqMode || (variant && variant.rfq)) {
      return {
        isExpired: false,
        isLiveLock: true,
        effectiveFrom: TODAY_ISO,
        validUntil: "Quote +14 Days",
        daysRemaining: 14,
        pricebookRef: "Ingram Micro CN/HK/SG Daily Spot Feed",
        shortBadge: { zh: "当日实时锁价 · 报价单锁 7–14 天", "zh-tw": "當日即時鎖價 · 報價單鎖 7–14 天", en: "2h Spot Lock · Quote Valid 7–14d", ja: "当日価格ロック · 見積7〜14日有効" }[l],
        fullText: {
          zh: "动态现货批次计价：提交清单后 2 工作小时内出具书面锁价单，自出单日起锁定本币总价 7–14 个自然日（来源：Ingram Micro 每日现货库）",
          "zh-tw": "動態現貨批次計價：提交後 2 工作小時內出具書面鎖價單，自出單日起鎖定總價 7–14 個自然日",
          en: "Daily distributor spot pricing: binding written quote issued within 2 business hours and price-locked for 7–14 calendar days",
          ja: "日次ディストリビュータ在庫連動：依頼後2営業時間以内に確定見積を発行し、7〜14日間価格をロックします"
        }[l]
      };
    }

    var tNow = new Date(TODAY_ISO + "T00:00:00Z").getTime();
    var tEnd = new Date(vu + "T23:59:59Z").getTime();
    var days = Math.ceil((tEnd - tNow) / 86400000);
    var expired = days < 0;

    if (expired) {
      return {
        isExpired: true,
        isLiveLock: true,
        effectiveFrom: eff,
        validUntil: vu,
        daysRemaining: 0,
        pricebookRef: pbRef,
        shortBadge: { zh: "目录价已到期 · 自动转实时锁价", "zh-tw": "目錄價已到期 · 自動轉即時鎖價", en: "Pricebook Expired · Live Quote Lock", ja: "価格改定中 · 最新見積ロック対応" }[l],
        fullText: {
          zh: "原目录有效期（至 " + vu + "）已届满，系统已启动防过期熔断保护，提交后按最新批次价为您人工复核锁价。",
          "zh-tw": "原目錄有效期（至 " + vu + "）已屆滿，提交後按最新批次價為您鎖價。",
          en: "Published window ended " + vu + "; circuit-breaker active — submit for refreshed pricebook lock.",
          ja: "掲載価格有効期限（" + vu + "）経過のため、最新価格にて見積ロックを発行いたします。"
        }[l]
      };
    }

    return {
      isExpired: false,
      isLiveLock: false,
      effectiveFrom: eff,
      validUntil: vu,
      daysRemaining: days,
      pricebookRef: pbRef,
      shortBadge: {
        zh: "价格有效至 " + vu + (days <= 15 ? " (剩 " + days + " 天)" : ""),
        "zh-tw": "價格有效至 " + vu + (days <= 15 ? " (剩 " + days + " 天)" : ""),
        en: "Price Valid Thru " + vu + (days <= 15 ? " (" + days + "d left)" : ""),
        ja: "価格有効期限: " + vu + (days <= 15 ? " (残り" + days + "日)" : "")
      }[l],
      fullText: {
        zh: "生效区间：" + eff + " 至 " + vu + "（剩余 " + days + " 天有效 · 价格册：" + pbRef + " · 生成正式报价单后额外享 14 天锁价保护）",
        "zh-tw": "生效區間：" + eff + " 至 " + vu + "（剩餘 " + days + " 天有效 · 價格冊：" + pbRef + " · 正式報價單享 14 天鎖價）",
        en: "Effective " + eff + " to " + vu + " (" + days + " days remaining · Source: " + pbRef + " · Formal quotes lock rate for 14 days)",
        ja: "適用期間: " + eff + " 〜 " + vu + "（残り" + days + "日間有効 · 出典: " + pbRef + " · 公式見積発行後14日間レート固定）"
      }[l]
    };
  }

  /* =========================================================================
     5. STRUCTURED ENTERPRISE PAYMENT PLANS (软件订阅 / 硬件设备 / 工程与工时)
     ========================================================================= */
  function getPaymentPlans(product) {
    var bk = product.billingKind || "onetime";
    if (bk === "license_annual" || bk === "license_monthly" || bk === "subscription") {
      return [
        {
          id: "annual_upfront",
          mult: 1.0,
          default: true,
          badge: { zh: "最优基准价", "zh-tw": "最優基準價", en: "Best Value 1.00×", ja: "標準最安 1.00×" },
          title: { zh: "年约年付 (Annual Upfront)", "zh-tw": "年約年付 (Annual Upfront)", en: "Annual Commitment · Upfront", ja: "年間契約・年額一括払い" },
          schedule: {
            zh: "签约开通时一次性支付 12 个月总价；全年锁死阶梯折扣，中途扩编增席按剩余天数精确折算 (Co-Terming)。",
            "zh-tw": "開通時一次性支付 12 個月總價；全年鎖定階梯折扣，中途增席按剩餘天數折算。",
            en: "Billed 100% upfront for 12-month term; locks volume tier rate with pro-rata co-termed mid-year seat add-ons.",
            ja: "12ヶ月分を一括請求。年間ボリューム単価を固定し、期中シート追加は残存期間の日割/月割で統合可能。"
          }
        },
        {
          id: "annual_monthly_bill",
          mult: 1.05,
          badge: { zh: "平滑现金流", "zh-tw": "平滑現金流", en: "12m Term / Mo Bill", ja: "12ヶ月契約・月次払" },
          title: { zh: "年约月付 (12期按月出账 · ×1.05)", "zh-tw": "年約月付 (12期按月出賬 · ×1.05)", en: "Annual Term · Monthly Billing (×1.05)", ja: "年間契約・月次分割請求 (×1.05)" },
          schedule: {
            zh: "承诺 12 个月订阅期，分 12 期按月自动扣款或月结出票（含原厂 NCE 分期系数 +5%），大幅降低年度一次性预算占用。",
            "zh-tw": "承諾 12 個月訂閱期，分 12 期按月出單付款（+5% 分期係數），降低一次性現金流壓力。",
            en: "12-month commitment invoiced in 12 monthly installments (+5% OEM NCE installment factor) to smooth OpEx cash flow.",
            ja: "12ヶ月契約を毎月分割で請求（+5%係数）。初期キャッシュアウトを抑えたOpEx平準化に最適。"
          }
        },
        {
          id: "monthly_flex",
          mult: 1.20,
          badge: { zh: "随时减席/退订", "zh-tw": "隨時減席/退訂", en: "No Lock-In ×1.20", ja: "縛りなし月次 ×1.20" },
          title: { zh: "按月灵活无绑定 (Monthly Flex · ×1.20)", "zh-tw": "按月靈活無綁定 (Monthly Flex · ×1.20)", en: "Monthly Flex · Cancel Anytime (×1.20)", ja: "月次フレキシブル契約 (×1.20)" },
          schedule: {
            zh: "无年度死约绑定（遵循微软 NCE / 托管月结 ×1.20 灵活系数），适合短期项目组、外包团队或人员弹性波动期，下月可随时减席。",
            "zh-tw": "無年度綁定（×1.20 靈活係數），適合短期專案或人員波動期，次月可自由減席或終止。",
            en: "Zero annual lock-in (1.20× NCE monthly flex rate); ideal for seasonal contractors or pilot rollouts — reduce or cancel monthly.",
            ja: "年間拘束なし（1.20×月次係数）。短期プロジェクトや検証導入に向き、翌月からの減席・解約が可能。"
          }
        },
        {
          id: "multiyear_3y_lock",
          mult: 0.93,
          badge: { zh: "3年锁价省7%", "zh-tw": "3年鎖價省7%", en: "3-Yr Hedge -7%/yr", ja: "3年一括ロック -7%" },
          title: { zh: "3 年长期锁价计划 (年均 ×0.93)", "zh-tw": "3 年長期鎖價計劃 (年均 ×0.93)", en: "3-Year Multi-Year Price Lock (0.93×/yr)", ja: "3年間一括価格ロック (年平均 ×0.93)" },
          schedule: {
            zh: "一次性锁定 36 个月目录优惠价，彻底规避各大软件原厂每年 8%–15% 常规普涨，支持三年合并开具全额进项抵扣税票。",
            "zh-tw": "一次性鎖定 36 個月優惠單價，徹底免疫原廠年度普漲，支援合併開具全額稅務發票。",
            en: "Locks 36-month unit pricing upfront (-7% annualized) to immunize IT budgets against annual 8%–15% OEM list price hikes.",
            ja: "36ヶ月間の優遇単価を確定し、メーカーの年次値上げリスクを完全回避。一括適格請求書の発行に対応。"
          }
        }
      ];
    }

    if (bk === "hardware" || bk === "hardware_rfq") {
      return [
        {
          id: "hw_100_upfront",
          mult: 1.0,
          default: true,
          badge: { zh: "现货极速发运", "zh-tw": "現貨極速發運", en: "Fastest Dispatch", ja: "最短出荷・標準" },
          title: { zh: "100% 现货全款直付 (在线支付 / 对公电汇)", "zh-tw": "100% 現貨全款直付 (網上付款 / 電匯)", en: "100% Upfront (Gateway or Corporate Wire)", ja: "100% 出荷前一括決済（カード/銀行振込）" },
          schedule: {
            zh: "款到即刻锁定总代仓现货批次排仓出库（1–3 工作日发运），收款后在 FINOS 门户自助核对抬头开具全额增值税专票/税票。",
            "zh-tw": "款到即刻鎖定總代現貨出庫（1–3 工作日發運），付款後於 FINOS 門戶自助申請全額法定發票。",
            en: "Immediate regional distributor stock allocation & 1–3 BD dispatch upon payment; self-service statutory tax invoice in FINOS.",
            ja: "入金確認後ただちに正規代理店在庫を引き当て1〜3営業日で出荷。決済後にFINOSから法定請求書を発行。"
          }
        },
        {
          id: "hw_50_50_milestone",
          mult: 1.0,
          badge: { zh: "大额/CTO适用", "zh-tw": "大額/CTO適用", en: "CTO / Bulk PO", ja: "CTO/大口PO分割" },
          title: { zh: "50% 预付锁货排产 + 50% 到货验收结清", "zh-tw": "50% 預付鎖貨排產 + 50% 到貨驗收結清", en: "50% PO Deposit + 50% Upon Delivery", ja: "発注時50%前受＋納品検収後50%精算" },
          schedule: {
            zh: "适用于单笔满 US$5,000 的批量采购或原厂 CTO 定制服务器/笔记本：签发 PO 支付 50% 启动备货，设备送达签收 S/N 清单后 7 日内付清尾款。",
            "zh-tw": "適用於單筆滿 US$5,000 批量採購或原廠 CTO 定制機：50% 預付排產，到貨核對 S/N 簽收後 7 日內結清尾款。",
            en: "For orders ≥ US$5,000 or custom CTO builds: 50% deposit with PO to allocate production, 50% balance due within 7 days of delivery.",
            ja: "US$5,000以上の大口調達・CTO構成向け：PO発行時50%着手金、納品・S/N検収後7日以内に残金50%をお支払い。"
          }
        },
        {
          id: "hw_net30_credit",
          mult: 1.0,
          badge: { zh: "授信老客专享", "zh-tw": "授信老客專享", en: "Approved MSA", ja: "与信承認企業向け" },
          title: { zh: "Net 30 企业月结授信 (凭 PO 零预付直发)", "zh-tw": "Net 30 企業月結授信 (憑 PO 直發)", en: "Net 30 Corporate Credit (Ship on PO)", ja: "Net 30 掛け払い（PO受領後即時出荷）" },
          schedule: {
            zh: "已通过博迅 FINOS 信用核准的签约企业客户，结算页通过 6 位企业邮箱验证码即可调用授信额度，凭正式 PO 先行发货，收货后 30 天对公月结。",
            "zh-tw": "已獲 FINOS 授信批核之簽約客戶，憑正式 PO 零預付先行發貨，簽收後 30 天對公結算。",
            en: "FINOS credit-approved corporate accounts dispatch immediately against an official PO with 30-day net settlement terms.",
            ja: "FINOS与信枠承認済みの法人様は、メールOTP認証により発注書(PO)のみで即時出荷、納品30日後払いに対応。"
          }
        },
        {
          id: "hw_36m_opex_daas",
          mult: 0.033,
          isMonthlyInstallment: true,
          badge: { zh: "CapEx 转 OpEx", "zh-tw": "CapEx 轉 OpEx", en: "36m HaaS / DaaS", ja: "36ヶ月OpEx月額化" },
          title: { zh: "36 个月企业设备订阅租赁 (按月约 ×3.3% OpEx)", "zh-tw": "36 個月設備訂閱租賃 (按月約 ×3.3%)", en: "36-Month HaaS / DaaS OpEx Subscription", ja: "36ヶ月 DaaS/HaaS サブスクリプション" },
          schedule: {
            zh: "满 US$5,000 硬件项目可申请转为 36 期按月固定运营费用（OpEx），包含全周期原厂上门保修与博迅备机兜底，无需一次性占用固定资产预算。",
            "zh-tw": "滿 US$5,000 硬件專案可轉為 36 期按月固定營運支出（OpEx），含全週期保修與備機保障。",
            en: "Convert ≥ US$5,000 CapEx hardware fleets into predictable 36-month OpEx monthly billing bundled with lifecycle warranty & spares.",
            ja: "US$5,000以上の機器導入を36ヶ月の定額OpEx費用へ転換可能（保守・代替機サポート込み、固定資産計上不要）。"
          }
        }
      ];
    }

    /* Prepaid Tokens, Audits & Turnkey Office Projects */
    return [
      {
        id: "proj_100_upfront",
        mult: 1.0,
        default: true,
        badge: { zh: "即刻排期启动", "zh-tw": "即刻排期啟動", en: "Instant Kickoff", ja: "即時キックオフ" },
        title: { zh: "100% 标准预付锁价 (工时卡激活 12 个月有效)", "zh-tw": "100% 標準預付鎖價 (工時卡 12 個月有效)", en: "100% Standard Upfront Lock", ja: "100% 事前一括決済（12ヶ月有効ロック）" },
        schedule: {
          zh: "工时令牌卡及中小型标准安全审计付款后即刻激活工时池并指派项目顾问启动排期。",
          "zh-tw": "工時令牌卡及標準安全審計付款後即刻啟動工時池並指派專案顧問。",
          en: "Activates 12-month global engineering token pool or schedules lead security consultant kickoff immediately.",
          ja: "決済完了後ただちに12ヶ月有効のトークンプールを有効化、または監査リードコンサルタントをアサイン。"
        }
      },
      {
        id: "proj_50_50_milestone",
        mult: 1.0,
        badge: { zh: "工程里程碑付款", "zh-tw": "工程里程碑付款", en: "50% / 50% Milestone", ja: "着手50%・完了50%" },
        title: { zh: "50% 签约进场预付 + 50% 竣工/终版报告验收付清", "zh-tw": "50% 簽約進場預付 + 50% 竣工/報告驗收結清", en: "50% Kickoff + 50% Upon Final Deliverable", ja: "契約着手時50%＋納品検収完了後50%" },
        schedule: {
          zh: "适用于新办公室弱电建设、机房搬迁及大型渗透测试项目：签约支付 50% 进场实施，交付竣工文档或终版审计报告验收后支付 50% 尾款。",
          "zh-tw": "適用於辦公室弱電建設、機房搬遷及滲透測試：50% 進場啟動，竣工驗收或交付終版報告後結清 50% 尾款。",
          en: "Standard for office IT fit-outs, relocations & red-team engagements: 50% at kickoff, 50% upon sign-off of final report / as-built handover.",
          ja: "オフィス構築・移設・ペネトレーションテスト標準条件：着手時50%、最終報告書または竣工検収完了時に残50%。"
        }
      },
      {
        id: "proj_net30_credit",
        mult: 1.0,
        badge: { zh: "FINOS 授信月结", "zh-tw": "FINOS 授信月結", en: "Net 30 MSA", ja: "Net 30 月末締翌月払" },
        title: { zh: "Net 30 签约老客户月结授信通道", "zh-tw": "Net 30 簽約老客戶月結授信通道", en: "Net 30 Corporate Credit Order", ja: "Net 30 法人与信掛け払い" },
        schedule: {
          zh: "已签约 FINOS 主服务协议（MSA）客户凭企业邮箱 OTP 验证即可直接派单实施，按月汇总开票结算。",
          "zh-tw": "已簽約 FINOS 主服務協議客戶憑企業電郵驗證即可直接派單，按月對賬結算。",
          en: "Existing FINOS MSA clients can dispatch field engineers or audits immediately against approved Net 30 credit.",
          ja: "FINOS基本契約締結済みのお客様は、承認済み与信枠にて即時エンジニア手配・月末締め請求が可能。"
        }
      }
    ];
  }

  /* =========================================================================
     6. STANDARDIZED 4-POINT PRICING & TAX BASIS EXPLANATION
     ========================================================================= */
  function getPricingNotes(product, countryObj, lang) {
    var l = lang || "zh";
    var cid = (countryObj && countryObj.id) || "HK";
    var cname = countryObj && countryObj.name ? (countryObj.name[l] || countryObj.name.zh || cid) : cid;
    var notes = {
      zh: [
        { k: "计价与税费口径", v: cid === "CN" ? "当前选定中国大陆（CNY）：页面展示为未税目录基准单价；进入一屏结算页选择【北京博迅尼科】本地含税签约时，系统自动按国家法定税率核算（软件订阅/技术服务 6% 增值税数电专票，实体硬件设备 13% 增值税数电专票）。" : "当前选定 " + cname + "：展示价格均为不含税目录净价（Excl. VAT/GST）。在一屏结算页可自由切换「博迅当地子公司含税开票签约」或「香港/新加坡/波兰离岸枢纽 0% 销项税跨境签约」。" },
        { k: "价格包含与不含边界", v: product.visual && product_is_hw(product) ? "包含：官方授权总代全新原封正品硬件、标准原厂保修及同区商业标准派送、S/N 序列号出库资产清单。不含：跨国异地完税调拨进项税补偿（仅跨境买硬件异地交付 T4/T5 模式触发，结算页透明单列）及工程师上门拆箱上架人工费（可勾选加购）。" : "包含：原厂官方正版云授权/服务配额、版本期内安全更新及博迅多币种合规账单管家服务。不含：定制化租户迁移或人工安全策略配置（可在上方一键勾选「博迅代办实施包」合并结算）。" },
        { k: "汇率与书面锁价保护", v: "页面外币折算基于 FINOS 企业结算汇率基准；一旦在结算页点击【生成正式锁价报价单 PDF】，单据编号与本币金额将刚性锁定 14 个自然日（动态现货硬件锁定 7 天），锁定期内不受汇率或原厂调价影响。" },
        { k: "付款后自助开票机制", v: "遵循中国金税四期数电票、新加坡 InvoiceNow、台湾统一发票、马来 MyInvois、越南红票及波兰 KSeF 严格监管：付款瞬间不盲目强开发票，付款到账后您可随时在 FINOS 客户门户核对准确税号抬头，一键自助申领法定电子税票。" }
      ],
      "zh-tw": [
        { k: "計價與稅費口徑", v: "展示價格均為不含稅目錄淨價（Excl. VAT/GST）。結算頁可按 T1–T6 引擎自由選擇「博迅當地法人含稅發票簽約（如台灣 5% 統一發票 / 新加坡 9% GST / 大陸專票）」或「香港/新加坡/波蘭樞紐 0% 銷項稅跨境簽約」。" },
        { k: "價格包含與不含邊界", v: "軟件授權含原廠正式許可與版本更新；硬件含授權總代全新原封行貨、原廠標準保修與 S/N 序列號清單（跨區完稅調撥或工程師上門上架按需透明選配）。" },
        { k: "匯率與書面鎖價保護", v: "於結算頁生成【FINOS 正式鎖價報價單 PDF】後，本幣金額剛性鎖定 14 個自然日（現貨鎖價硬件 7 天），期間免疫匯率波動。" },
        { k: "付款後自助開票機制", v: "付款完成瞬間先簽發收款憑證，不預設盲目開票；到帳後可隨時於 FINOS 門戶核對統編/稅號一鍵申請當地法定電子稅票或 Commercial Invoice。" }
      ],
      en: [
        { k: "Tax & Currency Basis", v: "All catalog prices are shown net of tax (Excl. VAT/GST/SST). At One-Screen Checkout, our 11-Entity T1–T6 Tax Engine lets you select either Onshore Local Subsidiary Contracting (deductible local e-invoice) or 0% Output-Tax Offshore Hub Contracting (HK / SG / PL EU VIES Reverse Charge)." },
        { k: "Inclusions & Scope", v: "Software licenses include official OEM tenant entitlement, product updates & FINOS billing governance (turnkey migration/hardening optional). Hardware includes factory-sealed tier-1 distributor stock, standard OEM warranty & S/N manifest." },
        { k: "14-Day Formal Quote Lock", v: "Generating an official FINOS Formal Quote PDF at checkout locks your local-currency unit pricing and FX rate for 14 calendar days (7 days for spot-locked channel hardware)." },
        { k: "Post-Payment Self-Service E-Invoice", v: "To prevent statutory tax-ID errors across strict government e-invoice regimes (CN Golden Tax, SG Peppol, TW GUI, MY MyInvois, VN e-VAT, PL KSeF), official tax invoices are requested self-service in FINOS after payment clears." }
      ],
      ja: [
        { k: "税抜表示と11法人税務判定", v: "表示価格はすべて税抜カタログ単価です。決済画面にて博迅日本株式会社等の現地法人契約（適格請求書発行）または香港・シンガポール・ポーランド拠点オフショア契約（0%課税）を選択可能です。" },
        { k: "価格に含まれる範囲", v: "ソフトウェアはメーカー公式テナント発行・アップデート権を包含（初期構築代行はオプション追加可能）。ハードウェアは正規一次代理店新品・メーカー標準保証・S/N資産一覧表を含みます。" },
        { k: "14日間公式見積ロック保証", v: "決済画面で「FINOS公式ロック見積書PDF」を発行すると、現地通貨建て単価および為替レートが14日間（スポット在庫機器は7日間）確定ロックされます。" },
        { k: "決済後の電子インボイス自己申請", v: "各国の厳格な電子インボイス制度に準拠し、お支払い完了後にFINOSポータルから法人番号・宛名を確認のうえワンクリックで適格請求書を発行できます。" }
      ]
    };
    return notes[l] || notes.en;
  }

  function product_is_hw(p) {
    return p && (p.billingKind === "hardware" || p.billingKind === "hardware_rfq" || p.delivery === "channel");
  }

  /* =========================================================================
     7. UNIFIED VISUAL RENDERERS FOR CARDS & MULTI-ANGLE PDP GALLERIES
     Guarantees 100% consistent visual framing across Hardware, Software & Services!
     ========================================================================= */
  function getGalleryDefinition(product, lang) {
    var l = lang || "zh";
    var reg = PRODUCT_GALLERIES[product.id];
    var bmeta = BRAND_META[product.brand] || BRAND_META.Brocent;

    if (reg && (reg.visualType === "hardware" || reg.visualType === "service") && reg.slides) {
      return {
        visualType: reg.visualType,
        modelCode: reg.modelCode || (product.variants && product.variants[0] ? product.variants[0].sku : product.id.toUpperCase()),
        brandMeta: bmeta,
        slides: reg.slides.map(function (s, idx) {
          return {
            idx: idx,
            kind: "image",
            src: s.src,
            tag: typeof s.tag === "string" ? s.tag : (s.tag[l] || s.tag.zh || s.tag.en),
            caption: typeof s.caption === "string" ? s.caption : (s.caption[l] || s.caption.zh || s.caption.en)
          };
        })
      };
    }

    /* Type S — Standardized Commercial Software & Cloud SaaS 4-Slide Visual System */
    var shots = (reg && reg.consoleShots) ? reg.consoleShots : ["./assets/oem/sw-m365-arch.webp", "./assets/oem/sw-entra-sso.webp"];
    var primarySku = (product.variants && product.variants[0]) ? product.variants[0].sku : product.id.toUpperCase();
    return {
      visualType: "software",
      modelCode: primarySku,
      brandMeta: bmeta,
      slides: [
        {
          idx: 0,
          kind: "software_hero",
          src: shots[0],
          tag: { zh: "官方正版授权与控制台主视图", "zh-tw": "官方正版授權與控制台主視圖", en: "Official License & Console View", ja: "公式ライセンス＆管理画面外観" }[l],
          caption: { zh: product.brand + " 官方商业授权 (" + bmeta.partnerTier + ") · 1–4h 直发贵司独立租户", en: product.brand + " commercial license (" + bmeta.partnerTier + ") · 1–4h direct tenant provisioning" }[l] || product.brand
        },
        {
          idx: 1,
          kind: "image",
          src: shots[0],
          tag: { zh: "原厂管理后台策略界面", "zh-tw": "原廠管理後台策略介面", en: "Admin Console & Policy UI", ja: "管理コンソール・ポリシー画面" }[l],
          caption: { zh: "企业管理员在原厂官方云控制台拥有 100% Global Admin 权限与完整审计日志", en: "100% client Global Admin ownership in the official OEM cloud management console" }[l] || ""
        },
        {
          idx: 2,
          kind: "image",
          src: shots[1] || shots[0],
          tag: { zh: "安全合规与跨终端治理视图", "zh-tw": "安全合規與跨終端治理視圖", en: "Security & Multi-Device Governance", ja: "セキュリティ統制・マルチ端末管理" }[l],
          caption: { zh: "支持平台：" + bmeta.platforms + " · 支持中途按日折算增席 (Co-Terming)", en: "Supported platforms: " + bmeta.platforms + " · Mid-term pro-rata seat expansion" }[l] || ""
        },
        {
          idx: 3,
          kind: "tenant_topology",
          src: shots[0],
          tag: { zh: "原厂直发与 11 国合规开票拓扑", "zh-tw": "原廠直發與 11 國合規開票拓撲", en: "Direct Provisioning & Tax Topology", ja: "テナント直接発行＆11法人請求フロー" }[l],
          caption: { zh: "原厂 CSP/云接口直发客户自有租户 + 博迅全球 11 家法人出具本币可抵扣法定税票", en: "Direct OEM cloud provisioning paired with local statutory tax invoicing across 11 Brocent entities" }[l] || ""
        }
      ]
    };
  }

  /**
   * Renders the standardized 4:3 Studio Card Header on the Storefront Hub
   * (Hardware = pure normalized OEM studio photo; Service = verified Brocent field/report photo;
   * Software = Standardized OEM Brand Header + Authentic Admin Console Window preview!)
   */
  function renderUnifiedCardVisualHtml(product, lang) {
    var l = lang || "zh";
    var g = getGalleryDefinition(product, l);
    var st = getListingStatus(product, product.variants ? product.variants[0] : null);
    var primarySku = (product.variants && product.variants[0]) ? product.variants[0].sku : product.id.toUpperCase();
    var isOff = st.code === "off_shelf";

    var topBadges =
      '<div class="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between gap-1.5 pointer-events-none">' +
        '<span class="px-2 py-0.5 rounded-full bg-white/90 dark:bg-black/70 backdrop-blur-md border border-black/[0.07] dark:border-white/[0.12] font-mono text-[10px] font-medium text-[#6e6e73] dark:text-[#d2d2d7] truncate max-w-[54%]">' + primarySku + '</span>' +
        '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border backdrop-blur-md text-[10px] font-semibold shrink-0 ' + st.pillCls + '">' +
          '<span class="w-1.5 h-1.5 rounded-full ' + st.dotCls + '"></span>' +
          '<span>' + (st.label[l] || st.label.en) + '</span>' +
        '</span>' +
      '</div>';

    var angleCountBadge = g.visualType === "hardware"
      ? '<span class="absolute bottom-2.5 left-2.5 z-10 px-2 py-0.5 rounded-full bg-black/65 text-white font-mono text-[10px] font-medium backdrop-blur-sm">' + g.slides.length + (l === "en" ? " Angles" : " 角度真机图") + '</span>'
      : "";

    var varCountBadge = (product.variants && product.variants.length > 1)
      ? '<span class="absolute bottom-2.5 right-2.5 z-10 px-2 py-0.5 rounded-full bg-white/90 dark:bg-black/70 border border-black/[0.07] dark:border-white/[0.12] text-[10px] font-medium text-[#6e6e73] dark:text-[#d2d2d7]">' + product.variants.length + (l === "en" ? " SKUs" : " 款规格") + '</span>'
      : "";

    if (g.visualType === "software") {
      var bm = g.brandMeta;
      var logoHtml = bm.logo
        ? '<img src="' + bm.logo + '" alt="' + product.brand + '" class="h-5 w-auto max-w-[92px] object-contain" loading="lazy" />'
        : '<span class="px-2 py-0.5 rounded bg-[#1d1d1f] text-white font-mono text-[11px] font-bold">' + (bm.monogram || product.brand.slice(0, 3).toUpperCase()) + '</span>';

      return (
        '<div class="relative aspect-[4/3] w-full overflow-hidden rounded-t-[19px] bg-[#f5f5f7] dark:bg-[#1c1c1e] border-b border-black/[0.05] dark:border-white/[0.07] ' + (isOff ? 'grayscale opacity-75' : '') + '">' +
          topBadges + varCountBadge +
          '<div class="w-full h-full pt-10 px-3.5 pb-3 flex flex-col justify-between">' +
            '<div class="bg-white dark:bg-[#242426] rounded-xl border border-black/[0.07] dark:border-white/[0.1] px-3 py-2 flex items-center justify-between gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">' +
              '<div class="flex items-center gap-2 min-w-0">' + logoHtml + '</div>' +
              '<span class="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#0071e3] dark:text-[#2997ff] truncate">' + bm.partnerTier.split(" ").slice(0, 3).join(" ") + '</span>' +
            '</div>' +
            '<div class="mt-2 flex-1 rounded-xl overflow-hidden border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-black shadow-[0_4px_14px_rgba(0,0,0,0.05)]">' +
              '<img src="' + g.slides[0].src + '" alt="' + product.brand + ' Console" class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500" loading="lazy" />' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    /* Hardware (Type H) & Brocent Field/Deliverable Service (Type B) */
    var fitCls = g.visualType === "hardware" ? "object-contain" : "object-cover";
    return (
      '<div class="relative aspect-[4/3] w-full overflow-hidden rounded-t-[19px] bg-[#f5f5f7] dark:bg-[#1c1c1e] border-b border-black/[0.05] dark:border-white/[0.07] ' + (isOff ? 'grayscale opacity-70' : '') + '">' +
        topBadges + angleCountBadge + varCountBadge +
        '<img src="' + g.slides[0].src + '" alt="' + (product.title[l] || product.title.en) + '" class="w-full h-full ' + fitCls + ' group-hover:scale-[1.03] transition-transform duration-500" loading="lazy" />' +
      '</div>'
    );
  }

  /**
   * Renders the active PDP Gallery Stage slide (Hardware Multi-Angle / Software Official Lockup + Console / Service Field Evidence)
   */
  function renderPdpGallerySlideHtml(product, slideIdx, countryObj, lang) {
    var l = lang || "zh";
    var g = getGalleryDefinition(product, l);
    var slide = g.slides[slideIdx] || g.slides[0];
    var bm = g.brandMeta;
    var st = getListingStatus(product, product.variants ? product.variants[0] : null);

    if (slide.kind === "software_hero") {
      var logoNode = bm.logo
        ? '<img src="' + bm.logo + '" alt="' + product.brand + '" class="h-7 w-auto max-w-[140px] object-contain" />'
        : '<span class="px-2.5 py-1 rounded-lg bg-[#1d1d1f] text-white font-mono text-xs font-bold">' + (bm.monogram || product.brand) + '</span>';

      return (
        '<div class="w-full h-full bg-[#f5f5f7] dark:bg-[#1c1c1e] p-5 sm:p-6 flex flex-col justify-between gap-3">' +
          '<div class="bg-white dark:bg-[#242426] rounded-2xl border border-black/[0.07] dark:border-white/[0.1] px-4 py-3 flex items-center justify-between gap-3 shadow-xs">' +
            '<div class="flex items-center gap-3 min-w-0">' + logoNode + '</div>' +
            '<div class="text-right">' +
              '<div class="font-mono text-[10px] font-semibold text-[#0071e3] dark:text-[#2997ff]">' + bm.partnerTier + '</div>' +
              '<div class="text-[10px] text-[#6e6e73] dark:text-[#a1a1a6]">' + bm.platforms + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex-1 rounded-2xl overflow-hidden border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-black shadow-md relative">' +
            '<img src="' + slide.src + '" alt="' + slide.tag + '" class="w-full h-full object-cover object-top" />' +
          '</div>' +
        '</div>'
      );
    }

    if (slide.kind === "tenant_topology") {
      var cname = countryObj && countryObj.name ? (countryObj.name[l] || countryObj.name.zh) : "HK";
      var cur = (countryObj && countryObj.currency) || "HKD";
      return (
        '<div class="w-full h-full bg-[#f5f5f7] dark:bg-[#1c1c1e] p-5 sm:p-7 flex flex-col justify-between text-xs">' +
          '<div class="flex items-center justify-between border-b border-black/[0.08] dark:border-white/[0.1] pb-3">' +
            '<span class="font-semibold text-[#1d1d1f] dark:text-white">' + product.brand + ' — 原厂云端直发与 11 法人税务结算链路</span>' +
            '<span class="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#0071e3]/10 text-[#0071e3] dark:text-[#2997ff]">1–4h SLA</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 gap-2.5 my-auto py-2">' +
            '<div class="p-3 rounded-xl bg-white dark:bg-[#242426] border border-black/[0.07] dark:border-white/[0.1] flex items-center justify-between">' +
              '<div><div class="font-mono text-[10px] text-[#6e6e73]">STEP 01 · OEM CLOUD</div><div class="font-semibold text-[#1d1d1f] dark:text-white">' + product.brand + ' 官方 CSP / 商业授权总库</div></div>' +
              '<span class="font-mono text-[10px] text-emerald-600 font-semibold">100% 原厂正版溯源</span>' +
            '</div>' +
            '<div class="p-3 rounded-xl bg-white dark:bg-[#242426] border border-[#0071e3]/40 flex items-center justify-between">' +
              '<div><div class="font-mono text-[10px] text-[#0071e3]">STEP 02 · CLIENT TENANT</div><div class="font-semibold text-[#1d1d1f] dark:text-white">直发贵司独立官方租户 (保留 100% Global Admin)</div></div>' +
              '<span class="font-mono text-[10px] text-[#0071e3] font-semibold">Co-Terming 按日增席</span>' +
            '</div>' +
            '<div class="p-3 rounded-xl bg-white dark:bg-[#242426] border border-black/[0.07] dark:border-white/[0.1] flex items-center justify-between">' +
              '<div><div class="font-mono text-[10px] text-[#6e6e73]">STEP 03 · 11 BROCENT ENTITIES</div><div class="font-semibold text-[#1d1d1f] dark:text-white">' + cname + ' (' + cur + ') 本地法定税票或跨境 0% 税签约</div></div>' +
              '<span class="font-mono text-[10px] text-[#1d1d1f] dark:text-white font-semibold">付款后门户自助开票</span>' +
            '</div>' +
          '</div>' +
          '<div class="text-[11px] text-[#6e6e73] font-mono">FINOS Automated License &amp; E-Invoice Provisioning Architecture</div>' +
        '</div>'
      );
    }

    var fit = g.visualType === "hardware" ? "object-contain" : "object-cover";
    return (
      '<div class="w-full h-full bg-[#f5f5f7] dark:bg-[#1c1c1e] relative flex items-center justify-center ' + (st.code === "off_shelf" ? "grayscale opacity-80" : "") + '">' +
        '<img src="' + slide.src + '" alt="' + slide.tag + '" class="w-full h-full ' + fit + '" />' +
      '</div>'
    );
  }

  /* Inject the 2 benchmark lifecycle products (EOS Off-Shelf + Renewal-Only) into BROCENT_MALL_V3 if present */
  function registerLifecycleProducts() {
    var mall = window.BROCENT_MALL_V3;
    if (!mall || !Array.isArray(mall.products)) return;
    LIFECYCLE_BENCHMARK_PRODUCTS.forEach(function (lp) {
      if (!mall.products.some(function (x) { return x.id === lp.id; })) {
        mall.products.push(lp);
      }
    });
  }

  registerLifecycleProducts();

  window.BROCENT_V8_MERCH = {
    TODAY_ISO: TODAY_ISO,
    BRAND_META: BRAND_META,
    PRODUCT_GALLERIES: PRODUCT_GALLERIES,
    LISTING_STATUS_META: LISTING_STATUS_META,
    getListingStatus: getListingStatus,
    getPriceValidityMeta: getPriceValidityMeta,
    getPaymentPlans: getPaymentPlans,
    getPricingNotes: getPricingNotes,
    getGalleryDefinition: getGalleryDefinition,
    renderUnifiedCardVisualHtml: renderUnifiedCardVisualHtml,
    renderPdpGallerySlideHtml: renderPdpGallerySlideHtml,
    registerLifecycleProducts: registerLifecycleProducts
  };
})();
