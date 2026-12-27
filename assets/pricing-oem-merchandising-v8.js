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
    Bitdefender: { logo: "./assets/logos/bitdefender-mark.svg", partnerTier: "Bitdefender APAC Tier-3 Partner", accent: "#e11d48", platforms: "Win · macOS · Linux · Server · Cloud" },
    Cisco: { logo: "./assets/logos/cisco.svg", partnerTier: "Cisco Authorized Partner", accent: "#0284c7", platforms: "Cloud · iOS · Android · Win · macOS" },
    AvePoint: { logo: "./assets/logos/avepoint.svg", partnerTier: "AvePoint Authorized MSP Partner", accent: "#be123c", platforms: "M365 · Exchange · SharePoint · Teams" },
    Google: { logo: "./assets/logos/google-workspace.svg", partnerTier: "Google Cloud & Workspace Partner", accent: "#1d4ed8", platforms: "Web · iOS · Android · Gemini AI" },
    Dropbox: { logo: "./assets/logos/dropbox.svg", partnerTier: "Dropbox Business Channel Partner", accent: "#0061ff", platforms: "Win · macOS · Web · iOS · Android" },
    CrowdStrike: { logo: "./assets/logos/crowdstrike.svg", partnerTier: "CrowdStrike Falcon Channel Partner", accent: "#dc2626", platforms: "Win · macOS · Linux · K8s Sensor" },
    Veeam: { logo: "./assets/logos/veeam.svg", partnerTier: "Veeam VCSP & ProPartner", accent: "#059669", platforms: "VMware · Hyper-V · Win/Linux · Cloud" },
    Acronis: { logo: "./assets/logos/acronis.png", partnerTier: "Acronis Cyber Cloud Partner", accent: "#0284c7", platforms: "Bare-Metal · VM · M365 · Endpoint" },
    Adobe: { logo: "./assets/logos/adobe-acrobat.svg", partnerTier: "Adobe VIP Marketplace Reseller", accent: "#dc2626", platforms: "Win · macOS · Web · Adobe Sign" },
    Okta: { logo: "./assets/logos/okta.svg", partnerTier: "Okta Workforce Identity Partner", accent: "#1d4ed8", platforms: "7,000+ SAML / OIDC / SCIM Apps" },
    "1Password": { logo: "./assets/logos/1password.svg", partnerTier: "1Password Enterprise Partner", accent: "#0284c7", platforms: "Win · macOS · iOS · Android · CLI" },
    DigiCert: { logo: "./assets/logos/digicert.svg", partnerTier: "DigiCert CertCentral Partner", accent: "#0369a1", platforms: "TLS 1.3 · OV / EV · Wildcard · SAN" },
    KnowBe4: { logo: "./assets/logos/knowbe4.svg", partnerTier: "KnowBe4 Authorized Channel Partner", accent: "#ea580c", platforms: "Cloud KMSAT · M365 / GWS PhishER" },
    Jamf: { logo: "./assets/logos/jamf.svg", partnerTier: "Jamf Enterprise Apple MDM Partner", accent: "#4f46e5", platforms: "macOS · iOS · iPadOS · tvOS · ABM" },
    Splashtop: { logo: "./assets/logos/splashtop.png", partnerTier: "Splashtop Enterprise Partner", accent: "#0284c7", platforms: "Win · macOS · iOS · Android SOS" },
    Fortinet: { logo: "./assets/logos/fortinet.svg", partnerTier: "Fortinet Engage Partner", accent: "#dc2626", platforms: "FortiOS · FortiASIC SOC4 · FortiGuard" },
    Ubiquiti: { logo: "./assets/logos/ubiquiti.svg", partnerTier: "Enterprise UniFi Integrator", accent: "#0071e3", platforms: "UniFi OS · Wi-Fi 7 · 10G SFP+" },
    Synology: { logo: "./assets/logos/synology.svg", partnerTier: "Synology Enterprise Partner", accent: "#334155", platforms: "DSM 7.2 · Active Backup · Btrfs" },
    Lenovo: { logo: "./assets/logos/lenovo.svg", partnerTier: "Ingram Micro Authorized Commercial", accent: "#e11d48", platforms: "ThinkPad · ThinkCentre · Autopilot" },
    Dell: { logo: "./assets/logos/dell.svg", partnerTier: "Ingram Micro Commercial & Server", accent: "#0071e3", platforms: "Latitude · Precision · PowerEdge" },
    Apple: { logo: "./assets/logos/apple.svg", partnerTier: "Commercial ABM Zero-Touch Channel", accent: "#1d1d1f", platforms: "Apple Silicon · ABM Pre-Enrolled" },
    Yealink: { logo: "./assets/logos/yealink.png", partnerTier: "Certified Teams & Zoom Rooms AV", accent: "#0d9488", platforms: "Teams Rooms · Zoom Rooms · BYOD" },
    CommScope: { logo: "./assets/logos/commscope.svg", partnerTier: "Enterprise Workspace & Cabling", accent: "#0369a1", platforms: "Thunderbolt 4 · Cat6A · Fiber" },
    Kingston: { logo: "./assets/logos/kingston.svg", partnerTier: "Kingston Server Premier Datacenter", accent: "#be123c", platforms: "DDR5 ECC RDIMM · Enterprise NVMe" },
    APC: { logo: "./assets/logos/apc.svg", partnerTier: "Schneider Electric APC Partner", accent: "#059669", platforms: "Smart-UPS On-Line 2U · NMC3" },
    HPE: { logo: "./assets/logos/hpe.svg", partnerTier: "Authorized Enterprise Server & Care", accent: "#01a982", platforms: "ProLiant · Pointnext · ProSupport" },
    Brocent: { logo: "./assets/logos/brocent-logo-alpha.png", partnerTier: "Brocent Direct Global SLA (142 Countries)", accent: "#0071e3", platforms: "11 Legal Entities · 24×7 Multilingual Desk" }
  };

  /* =========================================================================
     2. V9 4-CATEGORY UNIFIED PRODUCT VISUAL REGISTRY (APPLE × UBIQUITI × CDW × DELL)
     - Category 1 ('hardware'): Pure #F5F5F7 Multi-Angle OEM Hardware Cutouts + Numbered Port Specs (Zoomable)
     - Category 2 ('software'): Standardized Official Digital Software License Plate (+ Same-Brand Native UI only)
     - Category 3 ('oem_service'): Standardized Third-Party OEM Care & Support Contract Plate
     - Category 4 ('service'): Standardized Brocent Official SLA Blueprint Plate (+ Boardroom Deliverable Samples only)
     ========================================================================= */
  var PRODUCT_GALLERIES = {
    /* ---------------- CATEGORY 1: ENTERPRISE HARDWARE (4 PURE STUDIO ANGLES EACH) ---------------- */
    "fortinet-fortigate": {
      visualType: "hardware",
      modelCode: "FG-60F / FG-100F",
      slides: [
        { src: "./assets/oem/fortigate-1-hero.webp", zoomable: true, tag: { zh: "正面 45° 真机主视图", "zh-tw": "正面 45° 真機主視圖", en: "Front 3/4 Studio View", ja: "前面 3/4 スタジオ外観" }, caption: { zh: "FortiGate 60F 企业全金属无风扇静音机身，内置 FortiSOC4 专用硬件加速芯片", en: "FortiGate 60F fanless metal chassis powered by FortiSOC4 SD-WAN ASIC" } },
        { src: "./assets/oem/fortigate-2-ports.webp", zoomable: true, tag: { zh: "正前面板状态指示灯平视图", "zh-tw": "正前面板狀態指示燈平視圖", en: "1:1 Front LED Bezel View", ja: "前面ステータスLEDパネル正面図" }, caption: { zh: "前面板配备电源、HA 高可用双机热备状态灯及 10 端口双色链路速率/活动 LED 矩阵", en: "Front panel featuring PWR, STATUS, HA indicators and 10-port link/speed LED matrix" } },
        { src: "./assets/oem/fortigate-3-console.webp", zoomable: true, tag: { zh: "正后面板 10 端口物理接口图", "zh-tw": "正後面板 10 端口物理介面圖", en: "1:1 Rear 10-Port RJ45 I/O", ja: "背面 10× GE RJ45・Console端子正面図" }, caption: { zh: "背板直视：DC+12V 电源口、USB 3.0、RJ45 Console 串口、2× WAN、DMZ、2× FortiLink 及 5× 内网千兆口", en: "Rear panel: 12V DC, USB, RJ45 Console, WAN1/2, DMZ, FortiLink A/B & 5x Internal GE ports" } },
        { src: "./assets/oem/fortigate-4-sdwan.webp", zoomable: true, tag: { zh: "带编号端口定义工程导览图", "zh-tw": "帶編號端口定義工程導覽圖", en: "Numbered Ports & Slots Map", ja: "ポート番号・インターフェース仕様図" }, caption: { zh: "原厂 1–6 号接口对照表：放大可逐口核对 USB、Console、双 WAN、DMZ、FortiLink 与内网交换口定义", en: "Official 1–6 numbered port specification diagram for network rack & patch-cord planning" } }
      ]
    },
    "ubiquiti-unifi-network": {
      visualType: "hardware",
      modelCode: "UDM-Pro-Max",
      slides: [
        { src: "./assets/oem/unifi-1-hero.webp", zoomable: true, tag: { zh: "1U 机架 45° 真机主视图", "zh-tw": "1U 機架 45° 真機主視圖", en: "1U Rack 3/4 Studio View", ja: "1Uラック 3/4 外観" }, caption: { zh: "UniFi Dream Machine Pro Max 1U CNC 铝合金机箱，支持 5 Gbps IPS 全开吞吐", en: "UDM-Pro-Max 1U CNC aluminum chassis supporting 5 Gbps IPS routing" } },
        { src: "./assets/oem/unifi-2-front.webp", zoomable: true, tag: { zh: "正前面板触控屏与万兆端口图", "zh-tw": "正前面板觸控屏與萬兆端口圖", en: "1:1 Front LCM, NVR & SFP+", ja: "前面タッチ画面・NVRベイ・10G SFP+" }, caption: { zh: "1.3 英寸彩色触控屏、双 3.5 寸 RAID 监控硬盘托架、8× GbE RJ45 + 2× 10G SFP+ 万兆光口", en: "1.3\" LCM touchscreen, dual RAID NVR bays, 8x GbE RJ45 + 2x 10G SFP+ WAN/LAN ports" } },
        { src: "./assets/oem/unifi-3-rear.webp", zoomable: true, tag: { zh: "正后面板 AC 与 RPS 冗余电源", "zh-tw": "正後面板 AC 與 RPS 冗餘電源", en: "1:1 Rear RPS & AC Power View", ja: "背面 USP-RPS冗長電源＆AC入力" }, caption: { zh: "背板配备宽幅 100–240V AC 电源接口及 UniFi SmartPower USP-RPS 直流冗余电源热备接口", en: "Rear panel equipped with universal AC inlet and SmartPower USP-RPS redundant DC failover input" } },
        { src: "./assets/oem/unifi-4-u7pro.webp", zoomable: true, tag: { zh: "原厂包装随附机柜挂耳与配件", "zh-tw": "原廠包裝隨附機櫃掛耳與配件", en: "In the Box — Rack Ears & Kit", ja: "同梱品（19インチラック金具・電源コード）" }, caption: { zh: "随箱标配 19 英寸标准机柜不锈钢安装挂耳、笼母螺丝包、防滑脚垫、认证跳线与国标/当地制式电源线", en: "Includes 19\" stainless rack-mount ears, cage nuts, locking power cord & patch cable" } }
      ]
    },
    "synology-enterprise-nas": {
      visualType: "hardware",
      modelCode: "RS1221+ / RS1221RP+",
      slides: [
        { src: "./assets/oem/synology-1-hero.webp", zoomable: true, tag: { zh: "2U 短进深机架 45° 主视图", "zh-tw": "2U 短進深機架 45° 主視圖", en: "3/4 Short-Depth 2U View", ja: "短奥行き 2U シャーシ斜視図" }, caption: { zh: "Synology RackStation RS1221+ 仅 30–38cm 短机身进深设计，可直接装入标准浅型弱电机柜与双柱机架", en: "Compact 30–38 cm short-depth 2U enclosure fits standard office wall & 2-post racks" } },
        { src: "./assets/oem/synology-2-front.webp", zoomable: true, tag: { zh: "正前面板 8 盘位热插拔托架", "zh-tw": "正前面板 8 槽位熱插拔托架", en: "1:1 Front 8-Bay Hot-Swap", ja: "前面 8ベイ ホットスワップ正面図" }, caption: { zh: "前置 8 个 3.5/2.5 英寸 SATA HDD/SSD 热插拔硬盘托架，均配独立状态灯与防误拔物理钥匙锁", en: "8 hot-swap 3.5\"/2.5\" SATA drive bays with individual drive LEDs and physical key locks" } },
        { src: "./assets/oem/synology-4-angle.webp", zoomable: true, tag: { zh: "正后面板四千兆口与万兆槽", "zh-tw": "正後面板四千兆口與萬兆槽", en: "1:1 Rear 4× GbE & PCIe Slot", ja: "背面 4x 1GbE・PCIe万兆スロット・双ファン" }, caption: { zh: "背板原生 4× 1GbE 聚合网口、Console 口、eSATA 扩充口、PCIe 3.0 x8 万兆网卡插槽及双模块化风扇", en: "Rear I/O: 4x 1GbE RJ45, Console, eSATA expansion, PCIe 3.0 x8 10GbE slot & dual modular fans" } },
        { src: "./assets/oem/synology-3-rear.webp", zoomable: true, tag: { zh: "机身侧面滑动导轨锁点结构", "zh-tw": "機身側面滑動導軌鎖點結構", en: "Side Profile & Rail Mounts", ja: "側面プロファイル・RKS-02レール取付部" }, caption: { zh: "侧面预留标准 RKS-02 滑动导轨安装孔位，方便机房不停机抽出维护", en: "Side chassis mounting points compatible with Synology RKS-02 sliding rail kit" } }
      ]
    },
    "lenovo-thinkpad-enterprise": {
      visualType: "hardware",
      modelCode: "ThinkPad X1 Carbon Gen 12 / T14 Gen 5",
      slides: [
        { src: "./assets/oem/thinkpad-1-hero.webp", zoomable: true, tag: { zh: "左侧 45° 展开影棚主视图", "zh-tw": "左側 45° 展開影棚主視圖", en: "Left 3/4 Open Studio View", ja: "左斜め前面オープン外観" }, caption: { zh: "航空级碳纤维与再生镁铝合金机身，1.09 kg 超轻薄商用旗舰，通过 MIL-STD-810H 军规测试", en: "1.09 kg carbon-fiber & recycled magnesium chassis tested to MIL-STD-810H standards" } },
        { src: "./assets/oem/thinkpad-2-front.webp", zoomable: true, tag: { zh: "右侧 45° 与顶部通信阵列栏", "zh-tw": "右側 45° 與頂部通訊陣列欄", en: "Right 3/4 & Camera Bar", ja: "右斜め外観・FHD IRカメラバー" }, caption: { zh: "顶部集成 FHD + 红外人脸识别摄像头（带物理防窥快门）与 AI 降噪双阵列麦克风", en: "Communications Bar housing FHD + Windows Hello IR camera with physical privacy shutter" } },
        { src: "./assets/oem/thinkpad-3-ports-left.webp", zoomable: true, tag: { zh: "正视 16:10 防眩屏与小红点键盘", "zh-tw": "正視 16:10 防眩屏與小紅點鍵盤", en: "Front Display & TrackPoint", ja: "16:10非光沢画面・TrackPointキーボード" }, caption: { zh: "14 英寸 16:10 低蓝光防眩光屏 + 经典防泼溅背光 TrackPoint 键盘与玻璃触控板", en: "14\" 16:10 Eyesafe anti-glare display, spill-resistant backlit keyboard & glass TrackPad" } },
        { src: "./assets/oem/thinkpad-4-ports-right.webp", zoomable: true, tag: { zh: "双雷电 4 / USB-A / HDMI 接口", "zh-tw": "雙 Thunderbolt 4 / HDMI 介面", en: "Dual TB4, USB-A & HDMI 2.1", ja: "Thunderbolt 4・USB-A・HDMI 2.1搭載" }, caption: { zh: "无需转接头自带 2× Thunderbolt 4 + 2× USB-A 5Gbps + 全尺寸 HDMI 2.1 会议投屏口", en: "No-dongle enterprise I/O: 2x Thunderbolt 4, 2x USB-A 5Gbps, HDMI 2.1 & optional 5G WWAN" } }
      ]
    },
    "dell-hp-workstations": {
      visualType: "hardware",
      modelCode: "Latitude 5450 / Precision 3591",
      slides: [
        { src: "./assets/oem/dell-laptop-1-hero.webp", zoomable: true, tag: { zh: "正面直视展开主视图", "zh-tw": "正面直視展開主視圖", en: "Front Open Studio View", ja: "正面オープン・スタジオ外観" }, caption: { zh: "Dell Latitude 5450 14 英寸企业主力商用本，搭载 Intel Core Ultra vPro 与硬件级 SafeBIOS", en: "Dell Latitude 5450 commercial laptop with Intel Core Ultra vPro & Dell SafeBIOS" } },
        { src: "./assets/oem/dell-laptop-2-front.webp", zoomable: true, tag: { zh: "右侧 45° 千兆 RJ45 与 HDMI 口", "zh-tw": "右側 45° 千兆 RJ45 與 HDMI 口", en: "3/4 Right I/O — RJ45 & HDMI", ja: "右側面 RJ45有線LAN・HDMI 2.1・USB-A" }, caption: { zh: "保留企业刚需原生千兆 RJ45 有线网口、HDMI 2.1、双 USB-A 3.2 及防盗锁孔", en: "Built-in RJ45 Gigabit Ethernet, HDMI 2.1, dual USB-A 3.2 & wedge lock slot" } },
        { src: "./assets/oem/dell-laptop-3-ports.webp", zoomable: true, tag: { zh: "左侧正剖面双雷电 4 接口图", "zh-tw": "左側正剖面雙 Thunderbolt 4 圖", en: "Left Profile — Dual TB4", ja: "左側面プロファイル・デュアルTB4" }, caption: { zh: "左侧配备双 Thunderbolt 4 (USB4) 全功能供电/显示接口及可选企业智能卡读卡器", en: "Left side profile showing dual Thunderbolt 4 Type-C Power Delivery & SmartCard option" } },
        { src: "./assets/oem/dell-laptop-4-rear.webp", zoomable: true, tag: { zh: "泰坦灰防指纹顶盖俯视图", "zh-tw": "泰坦灰防指紋頂蓋俯視圖", en: "Titan Gray Top Cover View", ja: "タイタングレー天板外観" }, caption: { zh: "泰坦灰商用涂层顶盖，支持出厂预注 Windows Autopilot 硬件哈希直发全球员工", en: "Titan Gray commercial chassis eligible for factory Windows Autopilot hash enrollment" } }
      ]
    },
    "apple-macbook-commercial": {
      visualType: "hardware",
      modelCode: "MacBook Pro 14\" / 16\" (ABM Direct)",
      slides: [
        { src: "./assets/oem/macbook-1-hero.webp", zoomable: true, tag: { zh: "正面 Liquid Retina XDR 视图", "zh-tw": "正面 Liquid Retina XDR 視圖", en: "Front Liquid Retina XDR View", ja: "正面 Liquid Retina XDR 外観" }, caption: { zh: "14 / 16 英寸深空黑商用 MacBook Pro，出厂直绑贵司 Apple Business Manager (ABM) Org ID", en: "14\"/16\" Space Black MacBook Pro pre-enrolled into your Apple Business Manager Org ID" } },
        { src: "./assets/oem/macbook-2-angle.webp", zoomable: true, tag: { zh: "一体成型铝金属机身侧面流线", "zh-tw": "一體成型鋁金屬機身側面流線", en: "Angled Unibody Profile View", ja: "スペースブラック筐体アングル" }, caption: { zh: "阳极氧化抗指纹深空黑一体成型铝金属机身，最长 24 小时跨国差旅续航", en: "Anodized fingerprint-resistant Space Black aluminum unibody with up to 24-hr battery" } },
        { src: "./assets/oem/macbook-3-ports.webp", zoomable: true, tag: { zh: "俯视妙控键盘布局与 Touch ID", "zh-tw": "俯視巧控鍵盤佈局與 Touch ID", en: "Top-Down Keyboard & Touch ID", ja: "キーボード配列＆Touch ID上面図" }, caption: { zh: "支持按交付国免费指定 US 英文、繁体中文、日文 JIS 或欧版 ISO 原厂键盘布局", en: "Configurable at order with US English, Traditional Chinese, Japanese JIS, or UK/EU ISO keyboard" } },
        { src: "./assets/oem/macbook-4-top.webp", zoomable: true, tag: { zh: "左右两侧全尺寸端口正剖面图", "zh-tw": "左右兩側全尺寸端口正剖面圖", en: "Left & Right I/O Port Profiles", ja: "左右側面ポート配列（MagSafe 3・TB・HDMI）" }, caption: { zh: "左侧 MagSafe 3 + 双雷电端口 + 耳机孔；右侧全尺寸 HDMI + 第三个雷电口 + SDXC 卡槽", en: "Left: MagSafe 3, 2x Thunderbolt, Audio; Right: HDMI, 3rd Thunderbolt & SDXC slot" } }
      ]
    },
    "commercial-mini-desktops": {
      visualType: "hardware",
      modelCode: "ThinkCentre M70q Gen 5 / OptiPlex Micro",
      slides: [
        { src: "./assets/oem/thinkcentre-1-hero.webp", zoomable: true, tag: { zh: "1L 微型商用主机立式主视图", "zh-tw": "1L 微型商用主機立式主視圖", en: "1L Tiny Chassis 3/4 View", ja: "1L超小型デスクトップ本体外観" }, caption: { zh: "1 升超紧凑金属机箱，搭载桌面级 Intel Core vPro 处理器，支持免工具 30 秒快拆扩容", en: "1-liter enterprise metal desktop powered by desktop-socket Intel Core vPro processors" } },
        { src: "./assets/oem/thinkcentre-2-front.webp", zoomable: true, tag: { zh: "主机前置 USB-C 与音频接口视角", "zh-tw": "主機前置 USB-C 與音訊介面視角", en: "Front Bezel USB-C & Fast USB-A", ja: "前面 USB-C・高速USB-A端子アングル" }, caption: { zh: "前置高速 USB-C、Always-On 快充 USB-A 与耳麦口；背板原生支持 HDMI 2.1 + DP 1.4a 三屏异显", en: "Front high-speed USB-C & Always-On USB-A; rear HDMI 2.1 + DP 1.4a + Flex IO triple-4K output" } },
        { src: "./assets/oem/thinkcentre-3-rear.webp", zoomable: true, tag: { zh: "显示器 VESA 背挂一体部署形态", "zh-tw": "顯示器 VESA 背掛一體部署形態", en: "VESA Monitor-Back Mount View", ja: "VESAモニター背面マウント一体構成" }, caption: { zh: "可直接隐藏挂载于商用显示器背部 VESA 支架，打造零杂线极简企业工位与前台", en: "Mounts cleanly behind VESA commercial displays for zero-clutter corporate workspaces" } },
        { src: "./assets/oem/thinkcentre-4-desk.webp", zoomable: true, tag: { zh: "背部 VESA 快拆夹具支架结构图", "zh-tw": "背部 VESA 快拆夾具支架結構圖", en: "Rear VESA Sandwich Bracket", ja: "背面VESAブラケット装着斜視図" }, caption: { zh: "原厂 VESA 夹具滑轨设计，不拆卸显示器即可单手抽出主机维护，支持键盘 Alt+P 快捷开机", en: "Factory VESA rail bracket allows tool-free chassis slide-out and keyboard Smart Power-On" } }
      ]
    },
    "dell-hpe-rack-servers": {
      visualType: "hardware",
      modelCode: "PowerEdge R660xs / R760xs · ProLiant DL380",
      slides: [
        { src: "./assets/oem/poweredge-1-hero.webp", zoomable: true, tag: { zh: "1U 双路机架服务器 45° 主视图", "zh-tw": "1U 雙路機架伺服器 45° 主視圖", en: "1U Rack Server 3/4 Studio View", ja: "1Uラックサーバー 3/4 外観" }, caption: { zh: "Dell PowerEdge R660xs 双路至强可扩展 1U 机架服务器，专为高密虚拟化与数据库打造", en: "Dell PowerEdge R660xs dual-socket Xeon Scalable 1U server for virtualization & VDI" } },
        { src: "./assets/oem/poweredge-2-front.webp", zoomable: true, tag: { zh: "正前面板 2.5寸热插拔 NVMe/SAS 仓", "zh-tw": "正前面板 2.5吋熱插拔硬碟倉", en: "1:1 Front 10× 2.5\" Drive Bays", ja: "前面 2.5インチ NVMe/SAS ホットプラグベイ" }, caption: { zh: "前置最多 10 个 2.5 英寸 SAS/SATA/NVMe 热插拔硬盘位、PERC H755 硬件阵列与 iDRAC Direct 管理口", en: "Front hot-plug 2.5\" SAS/NVMe bays, PERC H755 hardware RAID & iDRAC9 Direct port" } },
        { src: "./assets/oem/poweredge-3-rear.webp", zoomable: true, tag: { zh: "背板双冗余电源与 OCP 3.0 规格图", "zh-tw": "背板雙冗餘電源與 OCP 3.0 規格圖", en: "Rear 1+1 PSU, iDRAC9 & OCP 3.0", ja: "背面 1+1冗長電源・iDRAC9・OCP 3.0仕様" }, caption: { zh: "背板架构：1+1 热插拔钛金双冗余电源、独立 iDRAC9 带外网口、OCP 3.0 万兆/25G 网卡位及 PCIe Gen5 扩展槽", en: "Rear architecture: 1+1 hot-plug Titanium PSUs, dedicated iDRAC9 GbE, OCP 3.0 10G/25G & PCIe Gen5" } },
        { src: "./assets/oem/poweredge-4-rack.webp", zoomable: true, tag: { zh: "原厂蜂窝防尘安全锁前面板视图", "zh-tw": "原廠蜂窩防塵安全鎖前面板視圖", en: "Optional Locking Security Bezel", ja: "純正セキュリティロックベゼル装着外観" }, caption: { zh: "可选配原厂物理钥匙锁金属蜂窝前面板，防止托管机柜内硬盘被误拔", en: "Optional factory key-locked metallic security bezel prevents unauthorized drive removal in colocation racks" } }
      ]
    },
    "cisco-catalyst-meraki-switches": {
      visualType: "hardware",
      modelCode: "Catalyst C1300 / Meraki MS130 PoE+",
      slides: [
        { src: "./assets/oem/cisco-switch-1-hero.webp", zoomable: true, tag: { zh: "思科 Catalyst 1300 系列 45° 实拍图", "zh-tw": "思科 Catalyst 1300 系列 45° 實拍圖", en: "Catalyst 1300 Family 3/4 View", ja: "Catalyst 1300 シリーズ 3/4 外観" }, caption: { zh: "Cisco Catalyst 1300 企业全网管二/三层千兆 PoE+ 接入交换机家族（8口 / 24口 / 48口 + SFP+ 光口上联）", en: "Cisco Catalyst 1300 managed Layer 2/3 PoE+ enterprise switches with 1G/10G SFP+ fiber uplinks" } },
        { src: "./assets/oem/cisco-switch-2-48p.webp", zoomable: true, tag: { zh: "24口千兆 PoE+ + 4光口前面板图", "zh-tw": "24口千兆 PoE+ + 4光口前面板圖", en: "1:1 24-Port PoE+ & 4× SFP+ Front", ja: "24ポートPoE+＋4x SFP+ 前面パネル図" }, caption: { zh: "24× 千兆 802.3at PoE+ 供电端口（375W 供电预算）+ 4× 独立万兆 SFP+ 上联光口正视图", en: "1:1 Front panel: 24x GbE 802.3at PoE+ ports (375W budget) + 4x dedicated SFP+ fiber uplinks" } },
        { src: "./assets/oem/cisco-switch-3-rear.webp", zoomable: true, tag: { zh: "48口高密 PoE+ (740W) 前面板图", "zh-tw": "48口高密 PoE+ (740W) 前面板圖", en: "1:1 48-Port High-Density PoE+", ja: "48ポート高密度 PoE+ (740W) 前面パネル図" }, caption: { zh: "48× 千兆 PoE+ 高密楼层接入型号（最高 740W 供电），单台驱动整层 Wi-Fi 7 AP、IP 话机与门禁", en: "48-port PoE+ configuration delivering up to 740W for high-density Wi-Fi 7 APs & VoIP" } },
        { src: "./assets/oem/cisco-switch-4-rack.webp", zoomable: true, tag: { zh: "正后面板散热风道与防脱电源口", "zh-tw": "正後面板散熱風道與防脫電源口", en: "1:1 Rear Cooling & Locking AC", ja: "背面ファン排気・電源コードロック端子図" }, caption: { zh: "背板静音温控风扇排风设计、防松脱电源线锁扣及机柜标准接地端子", en: "Rear acoustic fan exhaust, power cord retention clip & chassis grounding lug" } }
      ]
    },
    "apc-smart-ups-rack": {
      visualType: "hardware",
      modelCode: "APC Smart-UPS SRT / SMT 2U Rackmount",
      slides: [
        { src: "./assets/oem/apc-ups-1-hero.webp", zoomable: true, tag: { zh: "SRT 在线双变换 2U 右侧 45° 视图", "zh-tw": "SRT 在線雙變換 2U 右側 45° 視圖", en: "SRT 3000VA 2U Right 3/4 View", ja: "SRT 3000VA 常時インバータ 2U 右斜視図" }, caption: { zh: "APC Smart-UPS SRT 2200VA/3000VA 2U 机架式在线双变换纯正弦波 UPS，零毫秒断电切换", en: "APC Smart-UPS SRT 2U double-conversion on-line UPS with 0ms transfer time & rail kit" } },
        { src: "./assets/oem/apc-ups-2-lcd.webp", zoomable: true, tag: { zh: "正前面板图形化 LCD 监控控制台", "zh-tw": "正前面板圖形化 LCD 監控控制台", en: "1:1 Front Graphic LCD Bezel", ja: "前面マルチファンクションLCD正面図" }, caption: { zh: "前面板多语种 LCD 状态屏实时显示负载率、电池预计续航分钟数、输入输出电压与健康告警", en: "1:1 Front LCD console displaying live load %, runtime remaining, input/output V & battery health" } },
        { src: "./assets/oem/apc-ups-3-runtime.webp", zoomable: true, tag: { zh: "SMT 2U 机架式左侧 45° 导轨视图", "zh-tw": "SMT 2U 機架式左側 45° 導軌視圖", en: "SMT 2200VA 2U Left 3/4 View", ja: "SMT 2200VA 2U 左斜視・ラックマウント外観" }, caption: { zh: "标配 19 英寸四柱服务器机柜重型承重导轨，支持前面板不停机热插拔更换原厂电池包（RBC）", en: "Includes 4-post heavy-duty rackmount rails and front hot-swappable battery module access" } },
        { src: "./assets/oem/apc-ups-4-rack.webp", zoomable: true, tag: { zh: "正后面板 8× C13 + C19 与 NMC 卡槽", "zh-tw": "正後面板 8× C13 + C19 與 NMC 卡槽", en: "1:1 Rear IEC Outlets & SmartSlot", ja: "背面 IEC C13/C19出力・SmartSlot正面図" }, caption: { zh: "背板直视：分组可控 8× IEC C13 + 1/2× IEC C19 输出插座、SmartConnect 云监控网口、EPO 急停口及 NMC3 网络卡槽", en: "Rear I/O: switched IEC C13 & high-amp C19 outlets, SmartConnect Ethernet, USB/Serial, EPO & SmartSlot" } }
      ]
    },
    "yealink-logitech-rooms": {
      visualType: "hardware",
      modelCode: "Yealink MeetingBar A30 / A40 · Rally Bar",
      slides: [
        { src: "./assets/oem/yealink-1-hero.webp", zoomable: true, tag: { zh: "双摄音视频一体机 + 触控屏套装", "zh-tw": "雙攝音視訊一體機 + 觸控屏套裝", en: "Video Bar + Touch Console Kit", ja: "ビデオバー本体＋タッチコントローラー構成" }, caption: { zh: "原生通过 Microsoft Teams Rooms 与 Zoom Rooms 双认证，含一体机与桌面 PoE 触控会控屏", en: "Certified for Microsoft Teams Rooms & Zoom Rooms, complete with tabletop touch console" } },
        { src: "./assets/oem/yealink-2-front.webp", zoomable: true, tag: { zh: "正前面板双 48MP AI 镜头与扬声器", "zh-tw": "正前面板雙 48MP AI 鏡頭與揚聲器", en: "1:1 Front Dual-48MP AI Cameras", ja: "前面 デュアルAIカメラ＆スピーカー正面図" }, caption: { zh: "双镜头超清拼接 120° 广角视野，内置 8 麦克风波束成形阵列、发言人追踪与物理电动隐私盖", en: "Dual-eye camera system with IntelliFocus speaker framing, 8-MEMS mic array & privacy shutter" } },
        { src: "./assets/oem/yealink-3-rear.webp", zoomable: true, tag: { zh: "正后面板双 HDMI 输出与 PoE 接口仓", "zh-tw": "正後面板雙 HDMI 輸出與 PoE 介面倉", en: "1:1 Rear Dual-HDMI, PoE & USB-C", ja: "背面 デュアルHDMI出力・LAN・USB-C端子正面図" }, caption: { zh: "背板隐藏式理线槽配备 2× HDMI 双电视显示输出、千兆网口、VCH 触控屏网口及一线通 USB-C BYOD 口", en: "Recessed rear cable bay: 2x HDMI display out, GbE LAN, VCH PoE controller port & USB-C BYOD" } },
        { src: "./assets/oem/yealink-4-a30.webp", zoomable: true, tag: { zh: "MeetingBar A30 光学变焦双目型号", "zh-tw": "MeetingBar A30 光學變焦雙目型號", en: "MeetingBar A30 Dual-Eye Model", ja: "MeetingBar A30 10倍ハイブリッドズーム機正面" }, caption: { zh: "10 倍混合变焦特写主摄 + 120° 广角全景副摄双目设计，适配 8–15 人中大型董事会议室", en: "MeetingBar A30 featuring dedicated 10x hybrid zoom camera + 120° panoramic lens for medium rooms" } }
      ]
    },
    "docks-cabling-accessories": {
      visualType: "hardware",
      modelCode: "Dell WD22TB4 / ThinkPad TB4 Dock · Cat6A",
      slides: [
        { src: "./assets/oem/dock-1-hero.webp", zoomable: true, tag: { zh: "雷电 4 模块化扩展坞 45° 主视图", "zh-tw": "Thunderbolt 4 擴充塢 45° 主視圖", en: "Thunderbolt 4 Dock 3/4 View", ja: "Thunderbolt 4 ドック 3/4 外観" }, caption: { zh: "商用级模块化 Thunderbolt 4 扩展坞，一线直连提供最高 130W PD 快充、多屏 4K60 输出与千兆有线网", en: "Modular Thunderbolt 4 commercial dock delivering up to 130W PD, multi-4K60 & PXE GbE" } },
        { src: "./assets/oem/dock-2-front.webp", zoomable: true, tag: { zh: "正前面板 USB-C 与 PowerShare 口", "zh-tw": "正前面板 USB-C 與 PowerShare 口", en: "1:1 Front USB-C & PowerShare", ja: "前面 USB-C＆PowerShare USB-A正面図" }, caption: { zh: "前置便捷 USB-C 3.2 Gen 2 多功能接口与带电快充 USB-A 3.2 口，方便外接加密狗与移动存储", en: "Front-access USB-C 3.2 Gen 2 multifunction port and USB-A 3.2 Gen 1 with PowerShare" } },
        { src: "./assets/oem/dock-3-rear.webp", zoomable: true, tag: { zh: "正后面板双 DP + HDMI + 网口 + 双雷电4", "zh-tw": "正後面板雙 DP + HDMI + 網口 + 雙雷電4", en: "1:1 Rear 2× DP, HDMI, GbE & 2× TB4", ja: "背面 2x DP 1.4・HDMI 2.0・GbE・2x TB4正面図" }, caption: { zh: "背板满配接口：2× DisplayPort 1.4 + HDMI 2.0 + USB-C MFDP + 2× USB-A + 千兆 RJ45（支持 MAC 透传）+ 2× 雷电4", en: "Full rear I/O: 2x DP 1.4, HDMI 2.0, USB-C MFDP, 2x USB-A, GbE (MAC pass-through) & 2x TB4" } },
        { src: "./assets/oem/dock-4-patch.webp", zoomable: true, tag: { zh: "前后全端口带宽与多屏规格矩阵图", "zh-tw": "前後全端口帶寬與多屏規格矩陣圖", en: "Ports & Display Bandwidth Spec", ja: "全ポート帯域・マルチ4K出力仕様マトリクス" }, caption: { zh: "工程级端口规格表：清晰列明前置/后置全部视频、雷电 4 菊花链与供电功率分配参数", en: "Engineering I/O specification matrix detailing front/rear ports, 4K60 display combinations & PD wattage" } }
      ]
    },
    "server-ram-ssd-parts": {
      visualType: "hardware",
      modelCode: "Kingston Server Premier DDR5 ECC · DC3000ME NVMe",
      slides: [
        { src: "./assets/oem/parts-1-ddr5.webp", zoomable: true, tag: { zh: "DDR5 ECC RDIMM 服务器注册内存条", "zh-tw": "DDR5 ECC RDIMM 伺服器記憶體", en: "DDR5 ECC Registered DIMM", ja: "DDR5 ECC Registered サーバーメモリ正面" }, caption: { zh: "Kingston Server Premier 锁定 BOM 颗粒企业级 DDR5/DDR4 ECC RDIMM，通过 Intel Xeon / AMD EPYC 双认证", en: "Kingston Server Premier locked-BOM DDR5 ECC RDIMM validated on Intel Xeon & AMD EPYC" } },
        { src: "./assets/oem/parts-2-nvme.webp", zoomable: true, tag: { zh: "数据中心级 PLP 掉电保护 U.2 NVMe", "zh-tw": "數據中心級 PLP 掉電保護 U.2 NVMe", en: "Enterprise U.2 NVMe PLP SSD", ja: "PLP電源喪失保護搭載 U.2 NVMe SSD外観" }, caption: { zh: "内置硬件级板载钽电容掉电保护（PLP）与端到端数据路径保护，满足高并发数据库与 vSAN 混合读写", en: "Hardware Power Loss Protection (PLP) & predictable QoS latency for RAID, SQL & VMware vSAN" } },
        { src: "./assets/oem/parts-3-family.webp", zoomable: true, tag: { zh: "服务器对称内存 + 企业固态扩容组合", "zh-tw": "伺服器對稱記憶體 + 企業固態擴容組合", en: "Matched Memory & NVMe Upgrade Kit", ja: "サーバー増設用 ECC RDIMM＋U.2 NVMe 構成" }, caption: { zh: "下单提供服务器 Service Tag / 序列号，博迅架构师免费核验通道插法、Rank 规则与原厂热插拔托架兼容性", en: "Provide your server Service Tag / S/N at checkout for free DIMM channel & drive caddy verification" } },
        { src: "./assets/oem/parts-4-wms.webp", zoomable: true, tag: { zh: "通道对称扩容与原厂序列号溯源规格", "zh-tw": "通道對稱擴容與原廠序列號溯源規格", en: "Channel & S/N Provenance Spec", ja: "メモリチャネル構成＆正規S/N検品仕様" }, caption: { zh: "100% 英迈总代原封防静电托盘直供，出库逐件登记原厂 S/N 序列号写入 FINOS 资产台账", en: "100% tier-1 distributor factory-sealed stock with individual S/N recorded in your FINOS asset ledger" } }
      ]
    },
    "fortinet-fortigate-60e-eos": {
      visualType: "hardware",
      modelCode: "FG-60E-BDL (End-of-Sale Archived)",
      slides: [
        { src: "./assets/oem/fortigate-1-hero.webp", zoomable: true, tag: { zh: "历史停售型号归档参考图", "zh-tw": "歷史停售型號歸檔參考圖", en: "Archived EOS Reference View", ja: "販売終了モデル参考外観" }, caption: { zh: "FortiGate 60E 上一代硬件已由原厂停止新机销售（End-of-Sale），全面由 FortiSOC4 架构 FortiGate 60F 替代", en: "FortiGate 60E hardware has reached OEM End-of-Sale (EOS); superseded by FortiGate 60F" } },
        { src: "./assets/oem/fortigate-4-sdwan.webp", zoomable: true, tag: { zh: "升级替代款 FG-60F 10端口兼容对照", "zh-tw": "升級替代款 FG-60F 10端口兼容對照", en: "Successor FG-60F Port Map", ja: "後継機 FG-60F ポート互換仕様図" }, caption: { zh: "升级替代款 FortiGate 60F 保持完全一致的 10× GE RJ45 桌面尺寸，防火墙吞吐性能由 3 Gbps 跃升至 10 Gbps", en: "Successor FortiGate 60F maintains a drop-in 10x GE RJ45 footprint while boosting firewall throughput to 10 Gbps" } }
      ]
    },

    /* ---------------- CATEGORY 2: THIRD-PARTY COMMERCIAL SOFTWARE & CLOUD SAAS ----------------
       Standardized Official Digital Software License Plate (CDW / Dell / Azure Marketplace standard).
       Zero cross-brand borrowed screenshots; Slide 2 ONLY present when 100% authentic full-width native UI exists! */
    "microsoft-365-csp": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-m365.webp", zoomable: false, tag: { zh: "微软 CSP 官方数字订阅授权立牌", "zh-tw": "微軟 CSP 官方數字訂閱授權立牌", en: "Official Microsoft CSP License", ja: "Microsoft CSP 公式デジタルライセンス" }, caption: { zh: "微软官方 CSP Direct 直发贵司独立租户（1–4 工作小时生效），客户保留 100% Global Admin 最高权限，支持期中按天折算增席", en: "Direct Microsoft CSP NCE provisioning to your tenant (1–4h) with 100% client Global Admin ownership" } }
      ]
    },
    "microsoft-office365-e3-legacy": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-o365-legacy.webp", zoomable: false, tag: { zh: "存量续期专用数字授权归档立牌", "zh-tw": "存量續期專用數字授權歸檔立牌", en: "Legacy Renewal Entitlement Card", ja: "旧契約更新専用デジタルライセンス" }, caption: { zh: "仅限已在 FINOS 登记的存量老租户续期使用；新采购企业请点击右侧一键切换至现行 Microsoft 365 CSP NCE", en: "Restricted to grandfathered tenant renewals; net-new deployments should select active Microsoft 365 CSP NCE" } }
      ]
    },
    "bitdefender-gravityzone": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-bitdefender.webp", zoomable: false, tag: { zh: "Bitdefender 官方商业授权立牌", "zh-tw": "Bitdefender 官方商業授權立牌", en: "Official Bitdefender License", ja: "Bitdefender 公式法人ライセンス" }, caption: { zh: "Bitdefender 亚太 Tier-3 授权直供，支持 5–500+ 终端阶梯自动折算，1–4h 开通官方 GravityZone 云端独立租户", en: "Authorized Bitdefender APAC Tier-3 channel license with automated 5–500+ endpoint volume tiers" } },
        { src: "./assets/oem/sw-ui-bitdefender-1.webp", zoomable: true, tag: { zh: "GravityZone 原厂云控制台真实界面", "zh-tw": "GravityZone 原廠雲控制台真實介面", en: "Native GravityZone Console UI", ja: "GravityZone 管理コンソール実画面" }, caption: { zh: "Bitdefender GravityZone Control Center 原生管理台：集中查看全网 Windows/macOS/Linux 终端风险评分与防勒索拦截态势", en: "Authentic Bitdefender GravityZone Control Center dashboard showing live endpoint security & XDR telemetry" } }
      ]
    },
    "cisco-cloud-security": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-cisco-sec.webp", zoomable: false, tag: { zh: "思科安全云官方商业订阅立牌", "zh-tw": "思科安全雲官方商業訂閱立牌", en: "Official Cisco Security License", ja: "Cisco Security 公式サブスクリプション" }, caption: { zh: "Cisco Authorized Partner 正版直供：涵盖 Duo 零信任多因素认证与 Umbrella DNS 边界威胁拦截订阅", en: "Authorized Cisco Duo MFA & Umbrella DNS cloud security subscription delivered directly to your org" } },
        { src: "./assets/oem/sw-ui-cisco.webp", zoomable: true, tag: { zh: "思科云端安全与网络可视化原生后台", "zh-tw": "思科雲端安全與網絡可視化原生後台", en: "Native Cisco Cloud Dashboard", ja: "Cisco クラウド管理ダッシュボード実画面" }, caption: { zh: "思科原生 Web 与移动端管理视图：统一监控多分支网络健康度、终端接入合规与异常 DNS 请求拦截", en: "Authentic Cisco cloud & mobile administration dashboard for branch health and policy enforcement" } }
      ]
    },
    "avepoint-m365-backup": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-avepoint.webp", zoomable: false, tag: { zh: "AvePoint M365 云备份官方授权立牌", "zh-tw": "AvePoint M365 雲備份官方授權立牌", en: "Official AvePoint SaaS License", ja: "AvePoint Cloud Backup 公式ライセンス" }, caption: { zh: "AvePoint 官方授权直发：每日 4 次全自动不可变备份 Exchange、OneDrive、SharePoint、Teams 与 Entra ID", en: "Authorized AvePoint Cloud Backup subscription with 4x daily immutable M365 protection & granular restore" } }
      ]
    },
    "dynamics-gemini-ai": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-google-ai.webp", zoomable: false, tag: { zh: "Google Workspace 与企业 AI 授权立牌", "zh-tw": "Google Workspace 與企業 AI 授權立牌", en: "Official Workspace & AI License", ja: "Google Workspace & 法人AIライセンス" }, caption: { zh: "官方商业版 Google Workspace / Gemini / M365 Copilot 席位直发，严格执行商业数据不用于公网模型训练隔离协议", en: "Official commercial Google Workspace, Gemini & Copilot seats with zero-training enterprise data privacy" } }
      ]
    },
    "dropbox-business-sign": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-dropbox.webp", zoomable: false, tag: { zh: "Dropbox Business 官方商业授权立牌", "zh-tw": "Dropbox Business 官方商業授權立牌", en: "Official Dropbox Business License", ja: "Dropbox Business 公式法人ライセンス" }, caption: { zh: "Dropbox 商业渠道正版授权：包含跨国大文件增量秒传、180 天防勒索版本回滚与 Dropbox Sign 电子签章", en: "Authorized Dropbox Business & Dropbox Sign commercial team subscription with 180-day ransomware rewind" } }
      ]
    },
    "crowdstrike-falcon": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-crowdstrike.webp", zoomable: false, tag: { zh: "CrowdStrike Falcon 官方授权立牌", "zh-tw": "CrowdStrike Falcon 官方授權立牌", en: "Official CrowdStrike Falcon License", ja: "CrowdStrike Falcon 公式法人ライセンス" }, caption: { zh: "CrowdStrike 授权渠道直开客户独立 Falcon CID 云租户，单一极轻量探针实现 AI 原生 EDR/XDR 与威胁狩猎", en: "Authorized CrowdStrike Falcon Pro / Enterprise / OverWatch MDR provisioned to your dedicated Falcon CID" } }
      ]
    },
    "veeam-acronis-dr": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-veeam-acronis.webp", zoomable: false, tag: { zh: "Veeam 与 Acronis 容灾软件授权立牌", "zh-tw": "Veeam 與 Acronis 容災軟件授權立牌", en: "Official Veeam & Acronis License", ja: "Veeam / Acronis 公式バックアップライセンス" }, caption: { zh: "Veeam VCSP / ProPartner 与 Acronis Cyber Cloud 官方通用工作负载许可（VUL），支持虚拟机、物理机与云主机自由迁移", en: "Authorized Veeam Universal License (VUL) & Acronis Cyber Protect with immutable WORM ransomware defense" } }
      ]
    },
    "adobe-acrobat-creative": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-adobe.webp", zoomable: false, tag: { zh: "Adobe VIP 商业团队版官方授权立牌", "zh-tw": "Adobe VIP 商業團隊版官方授權立牌", en: "Official Adobe VIP Commercial License", ja: "Adobe VIP 法人チーム版公式ライセンス" }, caption: { zh: "Adobe VIP Marketplace 商业授权直发贵司 Admin Console，员工离职可随时一键回收并重新分配许可证", en: "Official Adobe VIP Marketplace commercial subscription with instant seat reassignment in Admin Console" } }
      ]
    },
    "okta-1password-iam": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-okta-1password.webp", zoomable: false, tag: { zh: "Okta SSO 与 1Password 官方授权立牌", "zh-tw": "Okta SSO 與 1Password 官方授權立牌", en: "Official Okta & 1Password License", ja: "Okta & 1Password 公式法人ライセンス" }, caption: { zh: "企业身份治理与特权密钥保险库商业订阅：预置 7,000+ SAML/OIDC/SCIM 应用连接器，离职一键全局断权", en: "Authorized Okta Workforce Identity & 1Password Business zero-knowledge enterprise vault subscriptions" } }
      ]
    },
    "digicert-knowbe4-sec": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-digicert-knowbe4.webp", zoomable: false, tag: { zh: "DigiCert 证书与 KnowBe4 授权立牌", "zh-tw": "DigiCert 證書與 KnowBe4 授權立牌", en: "Official DigiCert & KnowBe4 License", ja: "DigiCert SSL & KnowBe4 公式ライセンス" }, caption: { zh: "DigiCert CertCentral 企业级 OV/EV 通配符 SSL 证书与 KnowBe4 KMSAT 多语种反钓鱼演练平台正版订阅", en: "Official DigiCert OV/EV TLS certificates & KnowBe4 KMSAT security awareness training subscriptions" } }
      ]
    },
    "jamf-splashtop-bittitan": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-jamf-splashtop.webp", zoomable: false, tag: { zh: "Jamf Apple MDM 与 Splashtop 授权立牌", "zh-tw": "Jamf Apple MDM 與 Splashtop 授權立牌", en: "Official Jamf & Splashtop License", ja: "Jamf Pro & Splashtop 公式法人ライセンス" }, caption: { zh: "Jamf Pro 苹果生态零接触 MDM 管理订阅与 Splashtop Enterprise 企业远程支持中心正版授权", en: "Authorized Jamf Pro Apple MDM, Splashtop Enterprise remote support & BitTitan UserWiz migration licenses" } }
      ]
    },
    "windows-server-sql-rhel": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-winserver-rhel.webp", zoomable: false, tag: { zh: "数据中心操作系统与数据库数字许可证", "zh-tw": "數據中心作業系統與資料庫數字許可證", en: "Datacenter OS & SQL Digital License", ja: "Windows Server / SQL / RHEL 公式ライセンス" }, caption: { zh: "明确标注为纯商业软件数字许可（不含物理服务器硬件）：涵盖 Windows Server 核心包、SQL Server 与 Red Hat Enterprise Linux", en: "Pure digital software licensing (hardware sold separately): Windows Server Core packs, SQL Server & RHEL" } }
      ]
    },

    /* ---------------- CATEGORY 3: THIRD-PARTY OEM CARE & SUPPORT CONTRACTS ---------------- */
    "oem-prosupport-forticare": {
      visualType: "oem_service",
      slides: [
        { src: "./assets/oem/oem-care-support.webp", zoomable: false, tag: { zh: "第三方原厂维保与续保电子合约立牌", "zh-tw": "第三方原廠維保與續保電子合約立牌", en: "Official OEM Care & Support Pack", ja: "メーカー公式保守（Care Pack）電子契約" }, caption: { zh: "涵盖 Dell ProSupport 4h、Fortinet FortiCare/FortiGuard UTP、Cisco Smart Net 及过保服务器第三方维保（按设备 S/N 绑定生效）", en: "Official OEM warranty extensions, FortiGuard UTP / Smart Net renewals & 24x7x4hr mission-critical support" } }
      ]
    },

    /* ---------------- CATEGORY 4: BROCENT FIRST-PARTY MANAGED IT, AUDITS & ENGINEERING ----------------
       Slide 1 is ALWAYS the uniform Swiss-editorial Brocent Official SLA Service Blueprint Plate (zero random office photos).
       Slide 2+ ONLY includes verified clean Boardroom Deliverable Report Samples or cropped patch-panel proof! */
    "managed-it-plan": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-managed-it.webp", zoomable: false, tag: { zh: "博迅自营包月 IT 托管 SLA 标准规格牌", "zh-tw": "博迅自營包月 IT 託管 SLA 標準規格牌", en: "Brocent Managed IT SLA Blueprint", ja: "博迅マネージドIT運用 SLA標準仕様プレート" }, caption: { zh: "博迅自营多语种（中/英/粤/日）服务台 + 亚太及全球现场巡检 SLA 标准合约，P1 故障 15 分钟首次响应", en: "Standardized per-seat Managed IT SLA contract with 15-minute P1 response, RMM patching & vCIO governance" } }
      ]
    },
    "prepaid-token-card": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-token-card.webp", zoomable: false, tag: { zh: "全球 142 国预付技术工时令牌规格牌", "zh-tw": "全球 142 國預付技術工時令牌規格牌", en: "142-Country Engineering Token Card", ja: "世界142カ国共通 技術トークン仕様プレート" }, caption: { zh: "一份预付工时池跨全球 142 国分支办公室通用核销，按 0.5h 远程 / 2h 上门及标准技术等级系数透明扣减", en: "Single prepaid engineering token pool valid across 142 countries with transparent skill multipliers" } },
        { src: "./assets/oem/svc-delivery-manifest.webp", zoomable: true, tag: { zh: "真实交付样本：工时签收与验收清单", "zh-tw": "真實交付樣本：工時簽收與驗收清單", en: "Deliverable Sample — Signed Manifest", ja: "納品サンプル：作業完了サイン＆検収明細票" }, caption: { zh: "每次现场或远程支持均出具标准化服务签收单，经客户确认后在 FINOS 门户实时扣减并留存审计凭证", en: "Every service dispatch generates a signed acceptance manifest logged in your FINOS token ledger" } }
      ]
    },
    "m365-cis-audit": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-cis-audit.webp", zoomable: false, tag: { zh: "M365 CIS 安全基准审计服务规格牌", "zh-tw": "M365 CIS 保安基準審計服務規格牌", en: "CIS M365 Audit Service Blueprint", ja: "M365 CISセキュリティ監査 仕様プレート" }, caption: { zh: "全程只读权限非侵入式核查 85+ 项 CIS Microsoft 365 v3.1 安全基线，5–7 工作日输出董事会级双语加固路线图", en: "Non-intrusive read-only assessment of 85+ CIS v3.1 controls delivered within 5–7 business days" } },
        { src: "./assets/oem/svc-cis-audit-report.webp", zoomable: true, tag: { zh: "真实交付样本：CIS 安全审计报告样张", "zh-tw": "真實交付樣本：CIS 保安審計報告樣張", en: "Deliverable Sample — CIS Audit Report", ja: "納品サンプル：CISセキュリティ監査報告書" }, caption: { zh: "可点击右上角高清放大检视：真实脱敏《Microsoft 365 CIS 安全审计报告》封面与合规评分体系样张", en: "Click Zoom to inspect the authentic redacted Brocent CIS Microsoft 365 Security Audit Report cover" } }
      ]
    },
    "penetration-testing": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-pentest.webp", zoomable: false, tag: { zh: "OSCP/CREST 人工渗透测试服务规格牌", "zh-tw": "OSCP/CREST 人工滲透測試服務規格牌", en: "Manual Penetration Test Blueprint", ja: "OSCP/CREST準拠 手動ペネトレーション仕様" }, caption: { zh: "资深安全顾问 100% 人工深度构造业务逻辑与越权漏洞验证，签署双向 NDA 与零停机 ROE，包含 1 次免费复测", en: "100% manual OSCP/CREST exploitation governed by mutual NDA & non-disruptive ROE, including 1 free re-test" } },
        { src: "./assets/oem/svc-cis-audit-report.webp", zoomable: true, tag: { zh: "真实交付样本：安全评估报告装帧样张", "zh-tw": "真實交付樣本：安全評估報告裝幀樣張", en: "Deliverable Sample — Executive Report", ja: "納品サンプル：経営層・開発者向け診断報告書" }, caption: { zh: "交付物包含面向管理层与外部审计的《安全评估结项证明》及面向研发团队的《CVSS 复现步骤与修复代码指南》", en: "Includes bilingual executive attestation letter and developer-level CVSS PoC remediation guide" } }
      ]
    },
    "network-server-ops": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-netops.webp", zoomable: false, tag: { zh: "7×24 网络与服务器 NOC 纳管规格牌", "zh-tw": "7×24 網絡與伺服器 NOC 納管規格牌", en: "24×7 Network & Server NOC Blueprint", ja: "24時間NW・サーバー監視運用 仕様プレート" }, caption: { zh: "按实际设备台数透明包月纳管：涵盖 7×24 SNMP/Syslog 告警响应、配置每日自动备份与高危 CVE 固件窗口升级", en: "Predictable per-device monthly NOC operations: 24x7 alerting, nightly config backups & CVE firmware patching" } },
        { src: "./assets/oem/svc-netops-cabling.webp", zoomable: true, tag: { zh: "工程交付标准：双标签规范核心交换机柜", "zh-tw": "工程交付標準：雙標籤規範核心交換機櫃", en: "Engineering Standard — Core Switch Rack", ja: "施工品質基準：コアスイッチ標準整線ラック" }, caption: { zh: "博迅网络工程团队标准化机柜理线与端口双标签台账规范，确保后期远程与现场排障零误拔", en: "Brocent standardized core switch cable dressing and dual-end port labeling for error-free maintenance" } }
      ]
    },
    "office-turnkey-setup": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-turnkey.webp", zoomable: false, tag: { zh: "新办公室弱电总包与无线勘测规格牌", "zh-tw": "新辦公室弱電總包與無線勘測規格牌", en: "Turnkey Office IT & Cabling Blueprint", ja: "新オフィス弱電構築・Wi-Fi設計 仕様プレート" }, caption: { zh: "从装修图纸弱电交底、六类/超六类综合布线、42U 机房机柜建设到 Ekahau 无线热力图调优的一站式交钥匙工程", en: "End-to-end office IT fit-out: MEP blueprint review, Cat6A cabling, MDF rack build & Ekahau Wi-Fi survey" } },
        { src: "./assets/oem/svc-wifi-heatmap.webp", zoomable: true, tag: { zh: "真实交付样本：Ekahau 无线覆盖热力图", "zh-tw": "真實交付樣本：Ekahau 無線覆蓋熱力圖", en: "Deliverable Sample — Ekahau RF Heatmap", ja: "納品サンプル：Ekahau 5GHz/6GHz 電波ヒートマップ" }, caption: { zh: "可点击高清放大检视：基于办公室 CAD 墙体衰减建模输出的 5GHz/6GHz 信号强度与漫游覆盖热力图报告样页", en: "Click Zoom to inspect the authentic Ekahau 5GHz/6GHz predictive RF coverage heatmap deliverable sample" } },
        { src: "./assets/oem/svc-turnkey-rack.webp", zoomable: true, tag: { zh: "工程交付标准：配线架端接与理线工艺", "zh-tw": "工程交付標準：配線架端接與理線工藝", en: "Deliverable Standard — Patch Panel Build", ja: "施工品質基準：パッチパネル成端・Fluke認証" }, caption: { zh: "所有信息点均执行配线架规范端接与 Fluke Networks 逐点导通测试，随竣工包移交完整点位对照表", en: "Every Cat6A drop is terminated to structured patch panels and certified with Fluke test reports" } }
      ]
    },
    "office-relocation-itad": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-itad.webp", zoomable: false, tag: { zh: "全球统采暂存、机房搬迁与 ITAD 规格牌", "zh-tw": "全球統採暫存、機房搬遷與 ITAD 規格牌", en: "Global Staging, Relocation & ITAD Plate", ja: "グローバル保管・移設・ITADデータ消去 仕様" }, caption: { zh: "涵盖跨国员工电脑预装暂存直发、周末零停机机房搬迁，以及符合 NIST 800-88 标准的退役硬盘物理销毁", en: "Regional hub buffer staging, weekend zero-downtime server relocation & certified NIST 800-88 ITAD" } },
        { src: "./assets/oem/svc-itad-cert.webp", zoomable: true, tag: { zh: "真实交付样本：NIST 数据销毁官方证书", "zh-tw": "真實交付樣本：NIST 數據銷毀官方證書", en: "Deliverable Sample — Destruction Cert", ja: "納品サンプル：データ消去・物理破壊証明書" }, caption: { zh: "可点击高清放大检视：每一块退役硬盘均登记唯一 S/N 序列号并签发满足 ISO 27001 / SOX 审计的数据销毁证明", en: "Click Zoom to inspect the authentic redacted Certificate of Data Destruction with per-drive S/N logging" } },
        { src: "./assets/oem/svc-delivery-manifest.webp", zoomable: true, tag: { zh: "真实交付样本：S/N 设备出库与验收单", "zh-tw": "真實交付樣本：S/N 設備出庫與驗收單", en: "Deliverable Sample — S/N Asset Manifest", ja: "納品サンプル：S/Nシリアル資産引渡・検収票" }, caption: { zh: "可点击高清放大检视：统采出库与搬迁复原逐台核验原厂 S/N 序列号与实物照片，交付标准化签收报告", en: "Click Zoom to inspect the serialized hardware delivery & photographic acceptance report sample" } }
      ]
    }
  };

  /* =========================================================================
     3. BENCHMARK DELISTED (EOS), RENEWAL-ONLY & 3RD-PARTY OEM CARE CATALOG ITEMS
     ========================================================================= */
  var LIFECYCLE_BENCHMARK_PRODUCTS = [
    {
      id: "oem-prosupport-forticare",
      cat: "server-power",
      brand: "Dell",
      delivery: "cloud",
      route: "/pricing/hardware",
      visual: "oem-care",
      listingStatus: "on_sale",
      billingKind: "license_annual",
      validUntil: "2027-03-31",
      effectiveFrom: "2026-10-01",
      pricebookRef: "FINOS #OEM-CARE-2026",
      title: {
        zh: "第三方原厂维保与续保服务包 (Dell ProSupport 4h · FortiCare UTP · Cisco Smart Net)",
        "zh-tw": "第三方原廠維保與續保服務包 (Dell ProSupport 4h · FortiCare UTP · Cisco Smart Net)",
        en: "Authorized OEM Support & Care Packs (Dell ProSupport 4h · FortiCare · Smart Net)",
        ja: "メーカー公式保守・延長保証パック (Dell ProSupport 4h · FortiCare · Smart Net)"
      },
      oneLiner: {
        zh: "按存量服务器/防火墙 S/N 序列号一键续订原厂 7×24×4h 关键业务备件上门维保或跨品牌第三方维保（TPM）",
        "zh-tw": "按存量伺服器/防火牆 S/N 序列號續訂原廠 7×24×4h 備件上門保養或跨品牌第三方維保（TPM）",
        en: "Bind official OEM 24x7x4hr onsite mission-critical warranty or multi-vendor TPM directly to existing hardware S/Ns",
        ja: "既存サーバー・NW機器のS/Nに紐づくメーカー公式24時間4時間オンサイト保守・延長保証契約"
      },
      tags: { zh: ["第三方原厂服务", "7×24×4h备件"], "zh-tw": ["第三方原廠服務", "7×24×4h備件"], en: ["3rd-Party OEM Care", "24×7×4h SLA"], ja: ["メーカー公式保守", "24×7×4h SLA"] },
      unitLabel: { zh: "台/年", "zh-tw": "台/年", en: "device/yr", ja: "台/年" },
      defaultQty: 2,
      variants: [
        { id: "forticare-utp-1y", label: { zh: "Fortinet FortiCare + FortiGuard UTP 年度续保 (60F/80F)", "zh-tw": "FortiCare + FortiGuard UTP 年度續保", en: "FortiCare 24×7 + UTP Renewal (1Yr)", ja: "FortiCare 24×7 + UTP 更新 (1年)" }, sku: "FC-10-0060F-950-02-12", usd: 395, default: true },
        { id: "dell-prosupport-4h", label: { zh: "Dell ProSupport Mission Critical 7×24×4h 服务器年度延保", "zh-tw": "Dell ProSupport 7×24×4h 伺服器延保", en: "Dell ProSupport 24×7×4hr Server Care (1Yr)", ja: "Dell ProSupport 24×7×4h サーバー保守 (1年)" }, sku: "DL-PS4H-1U-1YR", usd: 680 },
        { id: "cisco-smartnet-8x5", label: { zh: "Cisco Smart Net Total Care 8×5×NBD 交换机原厂维保", "zh-tw": "Cisco Smart Net 8×5×NBD 原廠維保", en: "Cisco Smart Net Total Care 8×5×NBD (1Yr)", ja: "Cisco Smart Net 8×5×NBD 公式保守 (1年)" }, sku: "CON-SNT-C1300-24P", usd: 210 }
      ],
      highlights: {
        zh: ["原厂官方电子维保合约号（Service Contract ID）直绑贵司设备 S/N / Service Tag，原厂官网实时可查到期日", "支持将多批不同月份采购的防火墙/服务器按统一截止日对齐续保（Co-Terming），告别碎片化漏续断保风险", "对于已过原厂 EOSL 停保年限的核心旧服务器，可无缝切换博迅多品牌第三方备件库 4h 上门维保（TPM）"],
        "zh-tw": ["原廠官方電子合約號直綁設備 S/N，原廠官網實時可查", "支援多台不同到期日設備按統一財年截止日對齊續保（Co-Terming）"],
        en: ["Official OEM electronic contract ID registered directly against your hardware S/N or Service Tag", "Supports fleet-wide co-terming to align scattered hardware warranty expirations to a single annual date"],
        ja: ["メーカー公式サポート契約IDを機器シリアル番号へ直接登録（メーカーポータルで確認可能）", "複数機器の保守満了日を単一日に揃えるコターム（期間調整）更新に対応"]
      },
      faq: {
        q: { zh: "购买第三方原厂维保需要寄送设备吗？", "zh-tw": "購買第三方原廠維保需要寄送設備嗎？", en: "How is an OEM Care Pack delivered and activated?", ja: "メーカー保守パックの納品・有効化方法は？" },
        a: { zh: "无需寄送任何硬件。下单或结算时备注设备原厂序列号（S/N 或 Dell Service Tag），1–3 工作日内由原厂签发电子维保授权书并自动顺延官网保修期。", "zh-tw": "無需寄送硬件，備註設備 S/N 後 1–3 工作日內直綁原廠系統生效。", en: "100% electronic activation — provide your hardware S/N or Service Tag at checkout and official OEM entitlement activates within 1–3 business days.", ja: "機器の送付は不要です。シリアル番号をご指定いただくだけで1〜3営業日以内にメーカー保守契約が電子登録されます。" }
      }
    },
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
     7. V9 UNIFIED 4-CATEGORY VISUAL RENDERERS (100% WYSIWYG IMAGE PARITY)
     Card == PDP Stage == Thumbnail == Lightbox (Zero HTML-inside-Lightbox bugs!)
     ========================================================================= */
  function getGalleryDefinition(product, lang) {
    var l = lang || "zh";
    var reg = PRODUCT_GALLERIES[product.id];
    var bmeta = BRAND_META[product.brand] || BRAND_META.Brocent;
    var primarySku = (product.variants && product.variants[0]) ? product.variants[0].sku : product.id.toUpperCase();

    if (reg && reg.slides && reg.slides.length) {
      return {
        visualType: reg.visualType,
        modelCode: reg.modelCode || primarySku,
        brandMeta: bmeta,
        slides: reg.slides.map(function (s, idx) {
          return {
            idx: idx,
            kind: "image",
            zoomable: s.zoomable !== false,
            src: s.src,
            tag: typeof s.tag === "string" ? s.tag : (s.tag[l] || s.tag.zh || s.tag.en),
            caption: typeof s.caption === "string" ? s.caption : (s.caption[l] || s.caption.zh || s.caption.en)
          };
        })
      };
    }

    /* Fallback for any future dynamically-added software SKU */
    return {
      visualType: "software",
      modelCode: primarySku,
      brandMeta: bmeta,
      slides: [
        {
          idx: 0,
          kind: "image",
          zoomable: false,
          src: "./assets/oem/sw-card-collab-remote.webp",
          tag: { zh: "官方商业数字授权立牌", "zh-tw": "官方商業數字授權立牌", en: "Official Digital License", ja: "公式デジタルライセンス" }[l] || "Official Digital License",
          caption: { zh: product.brand + " 官方商业授权 (" + bmeta.partnerTier + ") · 1–4h 直发贵司独立租户", en: product.brand + " commercial license (" + bmeta.partnerTier + ") · 1–4h direct tenant provisioning" }[l] || product.brand
        }
      ]
    };
  }

  /**
   * Renders the standardized 1200x900 (4:3) Studio Card Header on the Storefront Hub.
   * Every category (Hardware / 3rd-Party Software / 3rd-Party OEM Care / Brocent SLA Service)
   * renders a pure #F5F5F7 studio-proportioned 1200x900 WebP asset with object-contain!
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

    var typePillText = "";
    if (g.visualType === "hardware") {
      typePillText = g.slides.length + (l === "en" ? " Studio Angles" : " 角度真机图");
    } else if (g.visualType === "software") {
      typePillText = l === "en" ? "Digital License" : (l === "ja" ? "デジタルライセンス" : "官方数字授权");
    } else if (g.visualType === "oem_service") {
      typePillText = l === "en" ? "OEM Care Pack" : (l === "ja" ? "メーカー公式保守" : "第三方原厂维保");
    } else {
      typePillText = g.slides.length > 1
        ? (l === "en" ? "Brocent SLA + Sample" : "博迅 SLA · 含交付样张")
        : (l === "en" ? "Brocent Direct SLA" : "博迅自营 SLA");
    }

    var bottomLeftBadge =
      '<span class="absolute bottom-2.5 left-2.5 z-10 px-2 py-0.5 rounded-full bg-black/65 text-white font-mono text-[10px] font-medium backdrop-blur-sm pointer-events-none">' +
        typePillText +
      '</span>';

    var varCountBadge = (product.variants && product.variants.length > 1)
      ? '<span class="absolute bottom-2.5 right-2.5 z-10 px-2 py-0.5 rounded-full bg-white/90 dark:bg-black/70 border border-black/[0.07] dark:border-white/[0.12] text-[10px] font-medium text-[#6e6e73] dark:text-[#d2d2d7] pointer-events-none">' + product.variants.length + (l === "en" ? " SKUs" : " 款规格") + '</span>'
      : "";

    return (
      '<div class="relative aspect-[4/3] w-full overflow-hidden rounded-t-[19px] bg-[#f5f5f7] dark:bg-[#1c1c1e] border-b border-black/[0.05] dark:border-white/[0.07] ' + (isOff ? 'grayscale opacity-70' : '') + '">' +
        topBadges + bottomLeftBadge + varCountBadge +
        '<img src="' + g.slides[0].src + '" alt="' + (product.title[l] || product.title.en) + '" class="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500" loading="lazy" />' +
      '</div>'
    );
  }

  /**
   * Renders the active PDP Gallery Stage slide (100% pure 1200x900 studio WebP image)
   */
  function renderPdpGallerySlideHtml(product, slideIdx, countryObj, lang) {
    var l = lang || "zh";
    var g = getGalleryDefinition(product, l);
    var slide = g.slides[slideIdx] || g.slides[0];
    var st = getListingStatus(product, product.variants ? product.variants[0] : null);

    return (
      '<div class="w-full h-full bg-[#f5f5f7] dark:bg-[#1c1c1e] relative flex items-center justify-center ' + (st.code === "off_shelf" ? "grayscale opacity-80" : "") + '">' +
        '<img src="' + slide.src + '" alt="' + slide.tag + '" class="w-full h-full object-contain" />' +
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
