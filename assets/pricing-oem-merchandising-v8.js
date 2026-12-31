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
  var TODAY_ISO = new Date().toISOString().slice(0, 10);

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
    Lenovo: { logo: "./assets/logos/lenovo.svg", partnerTier: "Authorized Commercial Partner", accent: "#e11d48", platforms: "ThinkPad · ThinkCentre · Autopilot" },
    Dell: { logo: "./assets/logos/dell.svg", partnerTier: "Authorized Commercial & Server Partner", accent: "#0071e3", platforms: "Latitude · Precision · PowerEdge" },
    Apple: { logo: "./assets/logos/apple.svg", partnerTier: "Commercial ABM Zero-Touch Channel", accent: "#1d1d1f", platforms: "Apple Silicon · ABM Pre-Enrolled" },
    Yealink: { logo: "./assets/logos/yealink.png", partnerTier: "Certified Teams & Zoom Rooms AV", accent: "#0d9488", platforms: "Teams Rooms · Zoom Rooms · BYOD" },
    CommScope: { logo: "./assets/logos/commscope.svg", partnerTier: "Enterprise Workspace & Cabling", accent: "#0369a1", platforms: "Thunderbolt 4 · Cat6A · Fiber" },
    Kingston: { logo: "./assets/logos/kingston.svg", partnerTier: "Kingston Server Premier Datacenter", accent: "#be123c", platforms: "DDR5 ECC RDIMM · Enterprise NVMe" },
    APC: { logo: "./assets/logos/apc.svg", partnerTier: "Schneider Electric APC Partner", accent: "#059669", platforms: "Smart-UPS On-Line 2U · NMC3" },
    HPE: { logo: "./assets/logos/hpe.svg", partnerTier: "Authorized Enterprise Server & Care", accent: "#01a982", platforms: "ProLiant · Pointnext · ProSupport" },
    Brocent: { logo: "./assets/logos/brocent-logo-alpha.png", partnerTier: "Brocent Global Enterprise Services", accent: "#0071e3", platforms: "142 Countries · 24×7 Multilingual Support" }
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
        { src: "./assets/oem/parts-4-wms.webp", zoomable: true, tag: { zh: "通道对称扩容与序列号核验规格", "zh-tw": "通道對稱擴容與序列號核驗規格", en: "Channel & S/N Verification Spec", ja: "メモリチャネル構成＆S/N検品仕様" }, caption: { zh: "原厂全新防静电包装直供，发货随附完整 S/N 序列号清单供企业固定资产入库", en: "Factory-sealed genuine components shipped with a complete S/N manifest for enterprise asset tracking" } }
      ]
    },
    "fortinet-fortigate-60e-eos": {
      visualType: "hardware",
      modelCode: "FG-60E-BDL",
      slides: [
        { src: "./assets/oem/fortigate-1-hero.webp", zoomable: true, tag: { zh: "停产型号外观参考", "zh-tw": "停產型號外觀參考", en: "Discontinued Model Reference", ja: "販売終了モデル参考外観" }, caption: { zh: "FortiGate 60E 已停止新机销售，由新一代 FortiGate 60F 全面替代", en: "FortiGate 60E has reached End-of-Sale and is replaced by FortiGate 60F" } },
        { src: "./assets/oem/fortigate-4-sdwan.webp", zoomable: true, tag: { zh: "替代款 FG-60F 端口规格图", "zh-tw": "替代款 FG-60F 端口規格圖", en: "Successor FG-60F Port Map", ja: "後継機 FG-60F ポート仕様図" }, caption: { zh: "现行 FortiGate 60F 保持相同的 10 端口桌面机身尺寸，防火墙吞吐性能提升至 10 Gbps", en: "Active FortiGate 60F keeps the same 10-port desktop footprint while increasing firewall throughput to 10 Gbps" } }
      ]
    },

    "microsoft-365-csp": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-m365.webp", zoomable: false, tag: { zh: "微软官方商业订阅授权", "zh-tw": "微軟官方商業訂閱授權", en: "Official Microsoft CSP License", ja: "Microsoft CSP 公式ライセンス" }, caption: { zh: "微软官方 CSP 订阅直发企业独立租户（1–4 工作小时开通），企业保留完整管理员权限，支持按需增购席位", en: "Direct Microsoft CSP provisioning to your tenant (1–4h) with full Global Admin ownership" } }
      ]
    },
    "microsoft-office365-e3-legacy": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-o365-legacy.webp", zoomable: false, tag: { zh: "存量续期专用订阅", "zh-tw": "存量續期專用訂閱", en: "Existing Renewal Subscription", ja: "既存契約更新専用ライセンス" }, caption: { zh: "仅面向已签约企业租户续期使用；新购企业请选择现行 Microsoft 365 商业订阅", en: "Available for existing tenant renewals only; new deployments should select active Microsoft 365 plans" } }
      ]
    },
    "bitdefender-gravityzone": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-bitdefender.webp", zoomable: false, tag: { zh: "Bitdefender 企业版官方授权", "zh-tw": "Bitdefender 企業版官方授權", en: "Official Bitdefender License", ja: "Bitdefender 公式法人ライセンス" }, caption: { zh: "Bitdefender 官方企业授权，支持 5–500+ 终端阶梯报价，1–4 小时开通 GravityZone 云端管理控制台", en: "Official Bitdefender commercial license with 5–500+ endpoint volume tiers and cloud console access" } },
        { src: "./assets/oem/sw-ui-bitdefender-1.webp", zoomable: true, tag: { zh: "GravityZone 云控制台界面", "zh-tw": "GravityZone 雲控制台介面", en: "GravityZone Console UI", ja: "GravityZone 管理画面" }, caption: { zh: "Bitdefender GravityZone 管理后台：集中查看 Windows / macOS / Linux 终端风险评分与安全策略", en: "Bitdefender GravityZone Control Center showing endpoint risk posture and threat protection telemetry" } }
      ]
    },
    "cisco-cloud-security": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-cisco-sec.webp", zoomable: false, tag: { zh: "思科云安全官方订阅授权", "zh-tw": "思科雲安全官方訂閱授權", en: "Official Cisco Security License", ja: "Cisco Security 公式ライセンス" }, caption: { zh: "思科官方授权订阅：包含 Duo 多因素身份认证与 Umbrella DNS 云端威胁防护", en: "Authorized Cisco Duo MFA & Umbrella DNS cloud security subscription" } },
        { src: "./assets/oem/sw-ui-cisco.webp", zoomable: true, tag: { zh: "思科云端安全管理界面", "zh-tw": "思科雲端安全管理介面", en: "Cisco Cloud Dashboard", ja: "Cisco クラウド管理画面" }, caption: { zh: "思科云端管理控制台：统一监控分支网络健康度、终端接入状态与异常请求拦截", en: "Cisco cloud administration dashboard for branch health and security policy enforcement" } }
      ]
    },
    "avepoint-m365-backup": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-avepoint.webp", zoomable: false, tag: { zh: "AvePoint M365 云备份授权", "zh-tw": "AvePoint M365 雲備份授權", en: "Official AvePoint SaaS License", ja: "AvePoint Cloud Backup 公式ライセンス" }, caption: { zh: "每日 4 次自动备份 Exchange、OneDrive、SharePoint、Teams 与 Entra ID 数据，支持单封邮件或文件级恢复", en: "Automated 4x daily immutable M365 backup with granular item-level recovery" } }
      ]
    },
    "dynamics-gemini-ai": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-google-ai.webp", zoomable: false, tag: { zh: "Google Workspace 与企业 AI 订阅", "zh-tw": "Google Workspace 與企業 AI 訂閱", en: "Official Workspace & AI License", ja: "Google Workspace & 法人AIライセンス" }, caption: { zh: "Google Workspace、Gemini 企业版与 Microsoft 365 Copilot 官方商业订阅，企业数据不用于公共模型训练", en: "Commercial Google Workspace, Gemini & Copilot subscriptions with enterprise data privacy protection" } }
      ]
    },
    "dropbox-business-sign": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-dropbox.webp", zoomable: false, tag: { zh: "Dropbox Business 企业订阅", "zh-tw": "Dropbox Business 企業訂閱", en: "Official Dropbox Business License", ja: "Dropbox Business 公式法人ライセンス" }, caption: { zh: "Dropbox 企业团队版与 Dropbox Sign 电子签章订阅，支持大文件增量同步与 180 天版本恢复", en: "Dropbox Business & Dropbox Sign team subscription with 180-day version recovery" } }
      ]
    },
    "crowdstrike-falcon": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-crowdstrike.webp", zoomable: false, tag: { zh: "CrowdStrike Falcon 企业授权", "zh-tw": "CrowdStrike Falcon 企業授權", en: "Official CrowdStrike Falcon License", ja: "CrowdStrike Falcon 公式法人ライセンス" }, caption: { zh: "开通企业独立 Falcon 云控制台，通过轻量级终端探针提供 EDR / XDR 威胁检测与响应", en: "CrowdStrike Falcon Pro / Enterprise / OverWatch MDR provisioned to your dedicated Falcon console" } }
      ]
    },
    "veeam-acronis-dr": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-veeam-acronis.webp", zoomable: false, tag: { zh: "Veeam 与 Acronis 备份容灾授权", "zh-tw": "Veeam 與 Acronis 備份容災授權", en: "Official Veeam & Acronis License", ja: "Veeam / Acronis 公式ライセンス" }, caption: { zh: "Veeam 与 Acronis 通用工作负载备份订阅，支持虚拟机、物理服务器与云主机备份恢复", en: "Veeam Universal License (VUL) & Acronis Cyber Protect with immutable backup protection" } }
      ]
    },
    "adobe-acrobat-creative": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-adobe.webp", zoomable: false, tag: { zh: "Adobe VIP 企业团队版授权", "zh-tw": "Adobe VIP 企業團隊版授權", en: "Official Adobe VIP Commercial License", ja: "Adobe VIP 法人チーム版ライセンス" }, caption: { zh: "Adobe VIP 企业版直发企业 Admin Console，支持管理员随时回收并重新分配许可证", en: "Official Adobe VIP commercial subscription with central seat reassignment in Admin Console" } }
      ]
    },
    "okta-1password-iam": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-okta-1password.webp", zoomable: false, tag: { zh: "Okta 与 1Password 企业版授权", "zh-tw": "Okta 與 1Password 企業版授權", en: "Official Okta & 1Password License", ja: "Okta & 1Password 公式法人ライセンス" }, caption: { zh: "单点登录身份管理与团队密码库商业订阅，集成 7,000+ 企业应用连接器", en: "Okta Workforce Identity & 1Password Business subscriptions for unified SSO and credential management" } }
      ]
    },
    "digicert-knowbe4-sec": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-digicert-knowbe4.webp", zoomable: false, tag: { zh: "DigiCert SSL 证书与安全意识培训", "zh-tw": "DigiCert SSL 證書與安全意識培訓", en: "Official DigiCert & KnowBe4 License", ja: "DigiCert SSL & KnowBe4 公式ライセンス" }, caption: { zh: "DigiCert 企业级 OV/EV 通配符 SSL 证书与 KnowBe4 多语种反钓鱼演练订阅", en: "DigiCert OV/EV TLS certificates & KnowBe4 security awareness training subscriptions" } }
      ]
    },
    "jamf-splashtop-bittitan": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-jamf-splashtop.webp", zoomable: false, tag: { zh: "Jamf Apple 设备管理与远程支持", "zh-tw": "Jamf Apple 設備管理與遠程支援", en: "Official Jamf & Splashtop License", ja: "Jamf Pro & Splashtop 公式ライセンス" }, caption: { zh: "Jamf Pro Apple 设备零接触管理与 Splashtop 企业远程支持软件订阅", en: "Jamf Pro Apple MDM, Splashtop Enterprise remote support & BitTitan mailbox migration licenses" } }
      ]
    },
    "windows-server-sql-rhel": {
      visualType: "software",
      slides: [
        { src: "./assets/oem/sw-card-winserver-rhel.webp", zoomable: false, tag: { zh: "服务器操作系统与数据库软件许可", "zh-tw": "伺服器作業系統與資料庫軟件許可", en: "Server OS & Database Licensing", ja: "Windows Server / SQL / RHEL ライセンス" }, caption: { zh: "商业服务器软件数字许可（不含物理硬件）：涵盖 Windows Server 核心包、SQL Server 与 Red Hat Enterprise Linux", en: "Commercial server software licensing (hardware sold separately): Windows Server, SQL Server & RHEL" } }
      ]
    },

    "oem-prosupport-forticare": {
      visualType: "oem_service",
      slides: [
        { src: "./assets/oem/oem-care-support.webp", zoomable: false, tag: { zh: "原厂维保与延保电子合约", "zh-tw": "原廠維保與延保電子合約", en: "Official OEM Care & Support Pack", ja: "メーカー公式保守契約" }, caption: { zh: "涵盖 Dell ProSupport 4h、Fortinet FortiCare/FortiGuard UTP、Cisco Smart Net 及服务器延保服务（按设备序列号绑定生效）", en: "Official OEM warranty extensions, FortiGuard UTP / Smart Net renewals & 24x7x4hr onsite hardware support" } }
      ]
    },

    "managed-it-plan": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-managed-it.webp", zoomable: false, tag: { zh: "企业 IT 托管服务方案概览", "zh-tw": "企業 IT 託管服務方案概覽", en: "Managed IT Service Overview", ja: "マネージドIT運用サービス概要" }, caption: { zh: "多语种（中/英/粤/日）远程服务台与现场技术支持，紧急故障 15 分钟内响应", en: "Per-seat Managed IT support with 15-minute critical response, endpoint patching & monthly IT reporting" } }
      ]
    },
    "prepaid-token-card": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-token-card.webp", zoomable: false, tag: { zh: "全球 142 国预付技术工时包", "zh-tw": "全球 142 國預付技術工時包", en: "142-Country Engineering Token Pack", ja: "世界142カ国対応 技術時間パック" }, caption: { zh: "统一预付工时池支持全球 142 个国家与地区分支机构通用核销，按远程与现场服务标准透明扣减", en: "Prepaid engineering hours valid across 142 countries with transparent remote and onsite rates" } },
        { src: "./assets/oem/svc-delivery-manifest.webp", zoomable: true, tag: { zh: "交付样本：服务签收与工时确认单", "zh-tw": "交付樣本：服務簽收與工時確認單", en: "Sample — Signed Work-Order Manifest", ja: "納品サンプル：作業完了確認票" }, caption: { zh: "每次远程或现场服务完成后均出具标准化签收单，经客户确认后核销工时", en: "Every service dispatch generates a signed work-order manifest before hours are deducted" } }
      ]
    },
    "m365-cis-audit": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-cis-audit.webp", zoomable: false, tag: { zh: "Microsoft 365 安全基准审计方案", "zh-tw": "Microsoft 365 保安基準審計方案", en: "M365 CIS Security Audit Overview", ja: "M365 CISセキュリティ監査概要" }, caption: { zh: "以只读权限核查 85+ 项 CIS Microsoft 365 v3.1 安全配置基线，5–7 个工作日交付双语评估报告与加固建议", en: "Read-only assessment of 85+ CIS v3.1 controls delivered within 5–7 business days" } },
        { src: "./assets/oem/svc-cis-audit-report.webp", zoomable: true, tag: { zh: "交付样本：CIS 安全审计报告", "zh-tw": "交付樣本：CIS 保安審計報告", en: "Sample — CIS Security Audit Report", ja: "納品サンプル：CISセキュリティ監査報告書" }, caption: { zh: "脱敏版《Microsoft 365 CIS 安全审计报告》封面与风险评分体系样本", en: "Redacted sample of the Brocent CIS Microsoft 365 Security Audit Report" } }
      ]
    },
    "penetration-testing": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-pentest.webp", zoomable: false, tag: { zh: "人工渗透测试与安全评估方案", "zh-tw": "人工滲透測試與安全評估方案", en: "Manual Penetration Testing Overview", ja: "手動ペネトレーションテスト概要" }, caption: { zh: "安全顾问人工开展业务逻辑与权限漏洞测试，签署保密协议，包含 1 次修复后免费复测", en: "Manual OSCP/CREST penetration testing under mutual NDA, including 1 complimentary remediation re-test" } },
        { src: "./assets/oem/svc-cis-audit-report.webp", zoomable: true, tag: { zh: "交付样本：安全评估报告", "zh-tw": "交付樣本：安全評估報告", en: "Sample — Security Assessment Report", ja: "納品サンプル：脆弱性診断報告書" }, caption: { zh: "包含管理层评估摘要证明与研发团队漏洞复现及修复建议文档", en: "Includes executive attestation summary and technical CVSS remediation guide" } }
      ]
    },
    "network-server-ops": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-netops.webp", zoomable: false, tag: { zh: "7×24 网络与服务器运维方案", "zh-tw": "7×24 網絡與伺服器運維方案", en: "24×7 Network & Server Operations", ja: "24時間NW・サーバー監視運用概要" }, caption: { zh: "按设备数量包月管理：包含 7×24 监控告警响应、配置文件每日自动备份与安全补丁升级", en: "Per-device monthly operations covering 24x7 monitoring, nightly config backups & security patching" } },
        { src: "./assets/oem/svc-netops-cabling.webp", zoomable: true, tag: { zh: "工程标准：核心机柜规范理线", "zh-tw": "工程標準：核心機櫃規範理線", en: "Engineering Standard — Rack Cabling", ja: "施工基準：コアスイッチ整線ラック" }, caption: { zh: "标准化机柜理线与端口双标签台账，便于日常维护与快速排障", en: "Standardized switch cable management and dual-end port labeling" } }
      ]
    },
    "office-turnkey-setup": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-turnkey.webp", zoomable: false, tag: { zh: "新办公室弱电与机房建设方案", "zh-tw": "新辦公室弱電與機房建設方案", en: "Office IT Fit-Out & Cabling Overview", ja: "新オフィス弱電・IT構築概要" }, caption: { zh: "涵盖弱电图纸设计、综合布线、机房机柜建设与办公室无线网络覆盖调优", en: "End-to-end office IT fit-out: structured cabling, server rack build & Ekahau Wi-Fi survey" } },
        { src: "./assets/oem/svc-wifi-heatmap.webp", zoomable: true, tag: { zh: "交付样本：Ekahau 无线热力图", "zh-tw": "交付樣本：Ekahau 無線熱力圖", en: "Sample — Ekahau Wi-Fi Heatmap", ja: "納品サンプル：Ekahau Wi-Fiヒートマップ" }, caption: { zh: "基于办公室平面图输出的 5GHz / 6GHz 无线信号覆盖与漫游热力图样本", en: "Ekahau 5GHz/6GHz RF coverage and roaming heatmap deliverable sample" } },
        { src: "./assets/oem/svc-turnkey-rack.webp", zoomable: true, tag: { zh: "工程标准：配线架端接与测试", "zh-tw": "工程標準：配線架端接與測試", en: "Engineering Standard — Patch Panel", ja: "施工基準：パッチパネル成端" }, caption: { zh: "信息点规范端接并通过 Fluke 导通测试，随竣工文档移交完整点位表", en: "Structured Cat6A patch panel termination certified with Fluke test reports" } }
      ]
    },
    "office-relocation-itad": {
      visualType: "service",
      slides: [
        { src: "./assets/oem/svc-plate-itad.webp", zoomable: false, tag: { zh: "设备暂存、机房搬迁与数据销毁方案", "zh-tw": "設備暫存、機房搬遷與數據銷毀方案", en: "Staging, Relocation & ITAD Overview", ja: "機器保管・移設・データ消去概要" }, caption: { zh: "涵盖办公电脑预装派发、机房设备搬迁及符合 NIST 800-88 标准的硬盘数据销毁服务", en: "Device pre-staging, weekend server relocation & certified NIST 800-88 data destruction" } },
        { src: "./assets/oem/svc-itad-cert.webp", zoomable: true, tag: { zh: "交付样本：数据销毁证明书", "zh-tw": "交付樣本：數據銷毀證明書", en: "Sample — Data Destruction Certificate", ja: "納品サンプル：データ消去証明書" }, caption: { zh: "逐盘登记硬盘序列号并签发满足合规审计要求的数据销毁证明书", en: "Redacted sample Certificate of Data Destruction with serialized drive logging" } },
        { src: "./assets/oem/svc-delivery-manifest.webp", zoomable: true, tag: { zh: "交付样本：设备序列号验收报告", "zh-tw": "交付樣本：設備序列號驗收報告", en: "Sample — Hardware Delivery Report", ja: "納品サンプル：機器検収報告書" }, caption: { zh: "逐台核对设备序列号与外观状态，交付标准化到货验收报告", en: "Serialized hardware delivery and acceptance report sample" } }
      ]
    }
  };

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
      title: {
        zh: "原厂维保与延保服务包 (Dell ProSupport · FortiCare · Cisco Smart Net)",
        "zh-tw": "原廠維保與延保服務包 (Dell ProSupport · FortiCare · Cisco Smart Net)",
        en: "Official OEM Support & Care Packs (Dell ProSupport · FortiCare · Smart Net)",
        ja: "メーカー公式保守・延長保証パック (Dell ProSupport · FortiCare · Smart Net)"
      },
      oneLiner: {
        zh: "按现有服务器与网络设备序列号续订原厂 7×24×4h 上门维保或延保服务",
        "zh-tw": "按現有伺服器與網絡設備序列號續訂原廠 7×24×4h 上門保養或延保服務",
        en: "Renew official OEM 24x7x4hr onsite warranty or hardware support packs by device serial number",
        ja: "既存サーバー・NW機器のシリアル番号で更新できるメーカー公式オンサイト保守契約"
      },
      tags: { zh: ["原厂延保", "7×24×4h上门"], "zh-tw": ["原廠延保", "7×24×4h上門"], en: ["OEM Care Pack", "24×7×4h SLA"], ja: ["メーカー保守", "24×7×4h SLA"] },
      unitLabel: { zh: "台/年", "zh-tw": "台/年", en: "device/yr", ja: "台/年" },
      defaultQty: 2,
      variants: [
        { id: "forticare-utp-1y", label: { zh: "Fortinet FortiCare + FortiGuard UTP 年度续保 (60F/80F)", "zh-tw": "FortiCare + FortiGuard UTP 年度續保", en: "FortiCare 24×7 + UTP Renewal (1Yr)", ja: "FortiCare 24×7 + UTP 更新 (1年)" }, sku: "FC-10-0060F-950-02-12", usd: 395, default: true },
        { id: "dell-prosupport-4h", label: { zh: "Dell ProSupport 7×24×4h 服务器年度延保", "zh-tw": "Dell ProSupport 7×24×4h 伺服器延保", en: "Dell ProSupport 24×7×4hr Server Care (1Yr)", ja: "Dell ProSupport 24×7×4h サーバー保守 (1年)" }, sku: "DL-PS4H-1U-1YR", usd: 680 },
        { id: "cisco-smartnet-8x5", label: { zh: "Cisco Smart Net 8×5×NBD 交换机年度维保", "zh-tw": "Cisco Smart Net 8×5×NBD 交換機維保", en: "Cisco Smart Net Total Care 8×5×NBD (1Yr)", ja: "Cisco Smart Net 8×5×NBD 保守 (1年)" }, sku: "CON-SNT-C1300-24P", usd: 210 }
      ],
      highlights: {
        zh: ["电子维保合约直接绑定企业设备序列号（S/N / Service Tag），原厂官网可查保修到期日", "支持将多批次采购设备的维保到期日对齐至同一天（Co-Terming），方便年度统一续费管理", "对于已过原厂维保年限的旧服务器，可选配多品牌备件上门维保方案"],
        "zh-tw": ["電子保養合約直綁設備序列號，原廠官網可查到期日", "支援多台設備按統一截止日對齊續保，簡化年度管理"],
        en: ["Electronic support contract registered directly against your hardware S/N or Service Tag", "Supports fleet co-terming to align scattered warranty expiration dates"],
        ja: ["サポート契約IDを機器シリアル番号へ直接登録", "複数機器の保守満了日を単一日に揃える期間調整更新に対応"]
      },
      faq: {
        q: { zh: "购买原厂延保服务需要寄送设备吗？", "zh-tw": "購買原廠延保服務需要寄送設備嗎？", en: "How is an OEM Care Pack activated?", ja: "メーカー保守パックの有効化方法は？" },
        a: { zh: "无需寄送硬件。下单时填写设备序列号（S/N 或 Service Tag），1–3 个工作日内完成原厂电子合约绑定并顺延保修期。", "zh-tw": "無需寄送硬件，提供設備序列號後 1–3 個工作日內完成原廠系統綁定。", en: "No hardware shipment needed — provide your device S/N at checkout and entitlement activates electronically within 1–3 business days.", ja: "機器の送付は不要です。シリアル番号をご指定いただくだけで1〜3営業日以内に電子登録されます。" }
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
        zh: "该型号已由原厂停止新机销售，请选购现行替代型号 FortiGate 60F。",
        "zh-tw": "該型號已由原廠停止新機銷售，請選購現行替代型號 FortiGate 60F。",
        en: "Discontinued by manufacturer; replaced by FortiGate 60F.",
        ja: "メーカー販売終了モデルです。後継機 FortiGate 60F をお選びください。"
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
      title: {
        zh: "Fortinet FortiGate 60E 硬件防火墙（已停产）",
        "zh-tw": "Fortinet FortiGate 60E 硬件防火牆（已停產）",
        en: "Fortinet FortiGate 60E Appliance (Discontinued)",
        ja: "Fortinet FortiGate 60E アプライアンス（販売終了）"
      },
      oneLiner: {
        zh: "历史型号规格查询页，新采购请选择现行型号 FortiGate 60F",
        "zh-tw": "歷史型號規格查詢頁，新採購請選擇現行型號 FortiGate 60F",
        en: "Archived specification page — select active model FortiGate 60F for new orders",
        ja: "旧モデル仕様ページ。新規導入は現行モデル FortiGate 60F をご選択ください"
      },
      tags: { zh: ["已停产", "可看替代款"], "zh-tw": ["已停產", "可看替代款"], en: ["Discontinued", "Replacement Available"], ja: ["販売終了", "後継機あり"] },
      unitLabel: { zh: "台", "zh-tw": "台", en: "unit", ja: "台" },
      defaultQty: 1,
      variants: [
        { id: "fg60e-eos", label: { zh: "FortiGate 60E 整机（已停产）", "zh-tw": "FortiGate 60E 整機（已停產）", en: "FortiGate 60E Base (Discontinued)", ja: "FortiGate 60E 本体（販売終了）" }, sku: "FG-60E-BDL-EOS", usd: 690, default: true }
      ],
      highlights: {
        zh: ["保留历史型号技术规格供企业资产核对与升级选型参考", "新项目可直接切换至现行款 FortiGate 60F（防火墙吞吐性能提升至 10 Gbps）", "现有 FortiGate 60E 在保设备可联系顾问评估续保或以旧换新方案"],
        "zh-tw": ["保留歷史型號規格供企業資產核對，新購請切換至現行款 FortiGate 60F", "現有 60E 設備可聯繫顧問評估續保或升級換新方案"],
        en: ["Specifications retained for legacy asset reference and upgrade planning", "Switch directly to active FortiGate 60F (10 Gbps firewall throughput)", "Trade-up options available for existing FG-60E deployments"],
        ja: ["既存資産の仕様確認・リプレース検討用アーカイブ", "新規導入は現行モデル FortiGate 60F へ切り替え可能", "既存 60E 保有企業向けアップグレード相談に対応"]
      },
      faq: {
        q: { zh: "为什么已停产型号仍保留产品页？", "zh-tw": "為什麼已停產型號仍保留產品頁？", en: "Why is this discontinued model still listed?", ja: "販売終了モデルが掲載されている理由は？" },
        a: { zh: "方便企业采购按既有清单料号核对参数并快速找到对应的新一代替代型号，同时已关闭下单按钮避免误购。", "zh-tw": "方便企業按既有料號核對規格並快速找到現行替代型號，同時關閉下單按鈕避免誤購。", en: "Retained so buyers searching legacy part numbers can compare specs and jump directly to the active replacement model without mis-ordering.", ja: "旧型番から後継モデルを正確に確認できるよう仕様を掲載しており、誤発注防止のため購入ボタンは無効化しています。" }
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
        zh: "旧版许可仅面向现有签约租户续期开放；新采购企业请选择现行 Microsoft 365 商业订阅。",
        "zh-tw": "舊版授權僅面向現有簽約租戶續期開放；新採購企業請選擇現行 Microsoft 365 商業訂閱。",
        en: "Available for existing contract renewals only; new deployments should select active Microsoft 365 plans.",
        ja: "既存ご契約テナントの更新専用です。新規導入は現行 Microsoft 365 プランをお選びください。"
      },
      replacementProductId: "microsoft-365-csp",
      replacementLabel: {
        zh: "Microsoft 365 企业云订阅 (Business Premium / E3)",
        "zh-tw": "Microsoft 365 企業雲訂閱 (Business Premium / E3)",
        en: "Microsoft 365 Commercial Plans (Business Premium / E3)",
        ja: "Microsoft 365 法人プラン (Business Premium / E3)"
      },
      billingKind: "license_annual",
      validUntil: "2027-02-28",
      effectiveFrom: "2026-10-01",
      title: {
        zh: "Office 365 E3 企业订阅（仅限存量续期）",
        "zh-tw": "Office 365 E3 企業訂閱（僅限存量續期）",
        en: "Office 365 E3 Subscription (Existing Renewals Only)",
        ja: "Office 365 E3 サブスクリプション（既存更新専用）"
      },
      oneLiner: {
        zh: "仅供现有在约企业租户续期使用；新购企业推荐选择 Microsoft 365 Business Premium 或 E3",
        "zh-tw": "僅供現有在約企業租戶續期使用；新購企業推薦選擇 Microsoft 365 Business Premium 或 E3",
        en: "For existing tenant renewals only; new buyers should select Microsoft 365 Business Premium or E3",
        ja: "既存ご契約企業の継続更新専用。新規導入は現行 Microsoft 365 プランをご選択ください"
      },
      tags: { zh: ["仅限续期", "可升级新版"], "zh-tw": ["僅限續期", "可升級新版"], en: ["Renewal Only", "Upgrade Available"], ja: ["既存更新専用", "現行版移行可"] },
      unitLabel: { zh: "席/年", "zh-tw": "席/年", en: "user/yr", ja: "席/年" },
      defaultQty: 20,
      variants: [
        { id: "o365-e3-ren", label: { zh: "Office 365 E3 年度续期", "zh-tw": "Office 365 E3 年度續期", en: "Office 365 E3 Annual Renewal", ja: "Office 365 E3 年間更新" }, sku: "MS-LEG-O365E3-REN", usd: 276.00, default: true }
      ],
      highlights: {
        zh: ["仅限现有已登记企业租户续期使用", "支持无停机平滑升级至现行 Microsoft 365 Business Premium / E3 订阅"],
        "zh-tw": ["僅限現有已登記企業租戶續期使用", "支援無停機平滑升級至現行 Microsoft 365 訂閱"],
        en: ["Available exclusively for existing registered tenant renewals", "Supports zero-downtime upgrade to active Microsoft 365 plans"],
        ja: ["登録済み既存テナントの更新専用", "無停止で現行 Microsoft 365 プランへの切り替えが可能"]
      },
      faq: {
        q: { zh: "从旧版升级到新版 Microsoft 365 会影响现有邮件或文件吗？", "zh-tw": "從舊版升級到新版 Microsoft 365 會影響現有電郵或檔案嗎？", en: "Does upgrading affect existing mailboxes or OneDrive files?", ja: "現行プランへの切替でメールやファイルに影響はありますか？" },
        a: { zh: "不影响任何数据。仅在管理后台更新许可证分配，员工账号、历史邮件、OneDrive 与 Teams 数据均完整保留。", "zh-tw": "不影響任何數據，僅於後台更新授權分配，所有電郵與雲端檔案完整保留。", en: "No data impact — only license assignments are updated in Admin Center while all mailboxes and files remain intact.", ja: "データへの影響は一切ありません。管理センター上でライセンス割当を更新するのみで移行できます。" }
      }
    }
  ];

  var LISTING_STATUS_META = {
    on_sale: {
      code: "on_sale",
      canBuyNew: true,
      canRenew: true,
      schemaOrg: "https://schema.org/InStock",
      dotCls: "bg-emerald-500",
      pillCls: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-emerald-500/25",
      label: { zh: "现货在售", "zh-tw": "現貨在售", en: "In Stock", ja: "在庫あり" },
      detail: {
        zh: "支持直接下单：云端软件 1–4 工作小时开通，现货硬件 1–3 工作日安排发出。",
        "zh-tw": "支援直接下單：雲端軟件 1–4 工作小時開通，現貨硬件 1–3 工作日安排發出。",
        en: "Available for immediate order: 1–4h cloud license delivery or 1–3 business day hardware dispatch.",
        ja: "即時注文対応：クラウドライセンスは1〜4時間発行、在庫機器は1〜3営業日で出荷。"
      }
    },
    channel_lock: {
      code: "channel_lock",
      canBuyNew: true,
      canRenew: true,
      schemaOrg: "https://schema.org/PreOrder",
      dotCls: "bg-[#0071e3]",
      pillCls: "bg-[#0071e3]/10 text-[#0066cc] dark:text-[#2997ff] border-[#0071e3]/25",
      label: { zh: "按单报价", "zh-tw": "按單報價", en: "Quote on Request", ja: "都度見積" },
      detail: {
        zh: "受配置定制与批次库存影响，提交清单后 2 个工作小时内确认实时库存与正式报价单。",
        "zh-tw": "受配置定制與批次庫存影響，提交清單後 2 個工作小時內確認即時庫存與正式報價單。",
        en: "Add to cart and submit to receive confirmed stock availability and a formal locked quote within 2 business hours.",
        ja: "カートから送信後、2営業時間以内に最新在庫と確定見積書をご案内いたします。"
      }
    },
    renewal_only: {
      code: "renewal_only",
      canBuyNew: false,
      canRenew: true,
      schemaOrg: "https://schema.org/LimitedAvailability",
      dotCls: "bg-amber-500",
      pillCls: "bg-amber-500/12 text-amber-800 dark:text-amber-300 border-amber-500/30",
      label: { zh: "仅限续期", "zh-tw": "僅限續期", en: "Renewal Only", ja: "更新専用" },
      detail: {
        zh: "仅面向现有在约客户续期开放；新采购企业请选择下方推荐的现行型号。",
        "zh-tw": "僅面向現有在約客戶續期開放；新採購企業請選擇下方推薦的現行型號。",
        en: "Available for existing contract renewals only; new customers should select the active replacement model below.",
        ja: "既存ご契約のお客様の更新専用です。新規導入は下記の現行推奨モデルをご選択ください。"
      }
    },
    off_shelf: {
      code: "off_shelf",
      canBuyNew: false,
      canRenew: false,
      schemaOrg: "https://schema.org/Discontinued",
      dotCls: "bg-[#6e6e73]",
      pillCls: "bg-black/[0.06] dark:bg-white/[0.1] text-[#6e6e73] dark:text-[#a1a1a6] border-black/[0.12] dark:border-white/[0.16]",
      label: { zh: "已停产", "zh-tw": "已停產", en: "Discontinued", ja: "販売終了" },
      detail: {
        zh: "该型号已停止销售并关闭下单通道，您可核对历史规格或跳转至现行替代型号。",
        "zh-tw": "該型號已停止銷售並關閉下單通道，您可核對歷史規格或跳轉至現行替代型號。",
        en: "This model has been discontinued. Review legacy specs below or switch to the active replacement model.",
        ja: "本モデルは販売を終了しております。下記の後継現行モデルをご検討ください。"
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
        pricebookRef: "Archived",
        shortBadge: { zh: "已停产", "zh-tw": "已停產", en: "Discontinued", ja: "販売終了" }[l],
        fullText: {
          zh: "该型号已于 " + eosDate + " 停止销售",
          "zh-tw": "該型號已於 " + eosDate + " 停止銷售",
          en: "Discontinued on " + eosDate,
          ja: eosDate + " 販売終了"
        }[l]
      };
    }

    var vu = (variant && variant.validUntil) || product.validUntil || "2027-06-30";
    var eff = product.effectiveFrom || "2026-10-01";

    if (!/^\d{4}-\d{2}-\d{2}$/.test(vu) || product.rfqMode || (variant && variant.rfq)) {
      return {
        isExpired: false,
        isLiveLock: true,
        effectiveFrom: TODAY_ISO,
        validUntil: "Quote +14 Days",
        daysRemaining: 14,
        pricebookRef: "Spot Quote",
        shortBadge: { zh: "按单报价 · 报价有效 7–14 天", "zh-tw": "按單報價 · 報價有效 7–14 天", en: "Quoted within 2h · Valid 7–14d", ja: "2時間以内回答 · 7〜14日有効" }[l],
        fullText: {
          zh: "提交清单后 2 个工作小时内出具正式报价单，报价单有效锁定期为 7–14 天",
          "zh-tw": "提交清單後 2 個工作小時內出具正式報價單，報價單有效鎖定期為 7–14 天",
          en: "Formal written quote issued within 2 business hours and locked for 7–14 calendar days",
          ja: "ご依頼後2営業時間以内に正式見積書を発行し、7〜14日間価格を保証いたします"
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
        pricebookRef: "Refresh",
        shortBadge: { zh: "提交获取最新报价", "zh-tw": "提交獲取最新報價", en: "Request Updated Quote", ja: "最新見積対応" }[l],
        fullText: {
          zh: "当前批次目录价正在更新，提交清单后将按最新价格出具正式报价单。",
          "zh-tw": "當前批次目錄價正在更新，提交清單後將按最新價格出具正式報價單。",
          en: "Catalog pricing is refreshing; submit your cart for an updated formal quote.",
          ja: "価格改定中のため、最新単価にて正式見積書を発行いたします。"
        }[l]
      };
    }

    return {
      isExpired: false,
      isLiveLock: false,
      effectiveFrom: eff,
      validUntil: vu,
      daysRemaining: days,
      pricebookRef: "Published",
      shortBadge: {
        zh: "价格有效至 " + vu,
        "zh-tw": "價格有效至 " + vu,
        en: "Valid thru " + vu,
        ja: vu + " まで有効"
      }[l],
      fullText: {
        zh: "当前目录价有效期至 " + vu + "（生成正式报价单后锁定价格 14 天）",
        "zh-tw": "當前目錄價有效期至 " + vu + "（生成正式報價單後鎖定價格 14 天）",
        en: "Published pricing valid through " + vu + " (formal quotes lock pricing for 14 days)",
        ja: "掲載価格有効期限：" + vu + "（正式見積書の発行後14日間価格を固定）"
      }[l]
    };
  }

  function getPaymentPlans(product) {
    var bk = product.billingKind || "onetime";
    if (bk === "license_monthly" || bk === "subscription") {
      return [
        {
          id: "annual_monthly_std",
          mult: 1.0,
          default: true,
          badge: { zh: "标准月付", "zh-tw": "標準月付", en: "Standard", ja: "標準月払" },
          title: { zh: "年约月付（标准价）", "zh-tw": "年約月付（標準價）", en: "Annual Commitment · Monthly Billing", ja: "年間契約・月次払い" },
          schedule: {
            zh: "签订 12 个月服务期并按月结算，锁定年度单价，期中可随时增配席位。",
            "zh-tw": "簽訂 12 個月服務期並按月結算，鎖定年度單價，期中可隨時增配席位。",
            en: "12-month commitment billed monthly at standard catalog rate.",
            ja: "12ヶ月契約で毎月ご請求。期中のシート追加にも柔軟に対応。"
          }
        },
        {
          id: "annual_prepaid_save5",
          mult: 0.95,
          badge: { zh: "年付省 5%", "zh-tw": "年付省 5%", en: "Save 5%", ja: "年払 5%OFF" },
          title: { zh: "按年预付 (×0.95)", "zh-tw": "按年預付 (×0.95)", en: "Annual Prepaid (-5%)", ja: "年間一括前払い (-5%)" },
          schedule: {
            zh: "一次性预付 12 个月费用享 95 折优惠，全年锁定汇率与单价。",
            "zh-tw": "一次性預付 12 個月費用享 95 折優惠，全年鎖定匯率與單價。",
            en: "Prepay 12 months upfront for a 5% discount with full-year price protection.",
            ja: "12ヶ月分の一括前払いで5%割引を適用。"
          }
        },
        {
          id: "monthly_flex",
          mult: 1.20,
          badge: { zh: "按月灵活", "zh-tw": "按月靈活", en: "Flexible", ja: "月単位契約" },
          title: { zh: "按月灵活订阅 (×1.20)", "zh-tw": "按月靈活訂閱 (×1.20)", en: "Month-to-Month Flex (×1.20)", ja: "月次フレキシブル (×1.20)" },
          schedule: {
            zh: "无年度绑定，适合短期项目或人数波动团队，次月可按需调整或取消。",
            "zh-tw": "無年度綁定，適合短期專案或人數波動團隊，次月可按需調整或取消。",
            en: "No annual commitment; adjust seat counts or cancel at the end of any month.",
            ja: "年間拘束なし。短期プロジェクト向けに翌月からの減席・解約が可能。"
          }
        },
        {
          id: "multiyear_3y_lock",
          mult: 0.93,
          badge: { zh: "3年省 7%", "zh-tw": "3年省 7%", en: "Save 7%", ja: "3年 7%OFF" },
          title: { zh: "3 年长期锁价 (×0.93)", "zh-tw": "3 年長期鎖價 (×0.93)", en: "3-Year Price Lock (-7%)", ja: "3年間価格ロック (-7%)" },
          schedule: {
            zh: "锁定 36 个月优惠单价，规避厂商年度调价风险。",
            "zh-tw": "鎖定 36 個月優惠單價，規避廠商年度調價風險。",
            en: "Locks 36-month unit pricing (-7%) against vendor price increases.",
            ja: "36ヶ月間の優遇単価を確定し、メーカーの年次価格改定リスクを回避。"
          }
        }
      ];
    }

    if (bk === "license_annual") {
      return [
        {
          id: "annual_upfront",
          mult: 1.0,
          default: true,
          badge: { zh: "标准年付", "zh-tw": "標準年付", en: "Standard", ja: "標準年払" },
          title: { zh: "按年预付（标准年费）", "zh-tw": "按年預付（標準年費）", en: "Annual Upfront", ja: "年間一括払い" },
          schedule: {
            zh: "一次性支付 12 个月授权费用，全年锁定阶梯单价；期中新增席位按剩余天数折算。",
            "zh-tw": "一次性支付 12 個月授權費用，全年鎖定階梯單價；期中新增席位按剩餘天數折算。",
            en: "Billed upfront for 12 months with locked tier pricing and pro-rata mid-term seat additions.",
            ja: "12ヶ月分を一括請求。期中のシート追加は残存期間の日割・月割計算に対応。"
          }
        },
        {
          id: "annual_monthly_bill",
          mult: 1.05,
          badge: { zh: "分月付款", "zh-tw": "分月付款", en: "12 Installments", ja: "月次分割" },
          title: { zh: "年约分期月付 (×1.05)", "zh-tw": "年約分期月付 (×1.05)", en: "Annual Plan · Monthly Installments (×1.05)", ja: "年間契約・月次分割請求 (×1.05)" },
          schedule: {
            zh: "12 个月年度授权分 12 期按月对公结算，减轻一次性预算支出。",
            "zh-tw": "12 個月年度授權分 12 期按月對公結算，減輕一次性預算支出。",
            en: "12-month annual license billed in 12 monthly corporate installments (+5%).",
            ja: "12ヶ月ライセンスを毎月分割でご請求（+5%）。"
          }
        },
        {
          id: "multiyear_3y_lock",
          mult: 0.93,
          badge: { zh: "3年省 7%", "zh-tw": "3年省 7%", en: "Save 7%/yr", ja: "3年 7%OFF" },
          title: { zh: "3 年长期锁价 (×0.93/年)", "zh-tw": "3 年長期鎖價 (×0.93/年)", en: "3-Year Price Lock (-7%/yr)", ja: "3年間価格ロック (-7%/年)" },
          schedule: {
            zh: "锁定 3 年优惠年费单价，规避原厂年度调价风险。",
            "zh-tw": "鎖定 3 年優惠年費單價，規避原廠年度調價風險。",
            en: "Locks 3-year annual licensing rate (-7%/yr) against OEM price increases.",
            ja: "3年間の優遇年額単価を確定し、メーカーの年次価格改定リスクを回避。"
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
          badge: { zh: "优先发货", "zh-tw": "優先發貨", en: "Standard", ja: "標準決済" },
          title: { zh: "全款支付", "zh-tw": "全款支付", en: "100% Payment Before Dispatch", ja: "出荷前一括決済" },
          schedule: {
            zh: "确认收款后 1–3 个工作日安排现货发出，付款后可在线申请发票。",
            "zh-tw": "確認收款後 1–3 個工作日安排現貨發出，付款後可在線申請發票。",
            en: "In-stock orders ship within 1–3 business days after payment confirmation.",
            ja: "ご入金確認後1〜3営業日で出荷手配。お支払い後にオンラインで請求書・インボイスを発行可能。"
          }
        },
        {
          id: "hw_50_50_milestone",
          mult: 1.0,
          badge: { zh: "大额/定制适用", "zh-tw": "大額/定制適用", en: "Bulk / CTO", ja: "大口・CTO" },
          title: { zh: "50% 预付款 + 50% 到货验收结清", "zh-tw": "50% 預付款 + 50% 到貨驗收結清", en: "50% Deposit + 50% on Delivery", ja: "発注時50%＋納品後50%" },
          schedule: {
            zh: "适用于满 US$5,000 批量订单或定制机型：预付 50% 启动备货，到货签收后 7 日内结清尾款。",
            "zh-tw": "適用於滿 US$5,000 批量訂單或定制機型：預付 50% 啟動備貨，到貨簽收後 7 日內結清尾款。",
            en: "Available for orders ≥ US$5,000 or custom builds: 50% deposit on order, 50% within 7 days of delivery.",
            ja: "US$5,000以上の大口注文・CTO構成向け：発注時50%、納品検収後7日以内に残50%のお支払い。"
          }
        },
        {
          id: "hw_net30_credit",
          mult: 1.0,
          badge: { zh: "签约客户", "zh-tw": "簽約客戶", en: "Net 30", ja: "掛け払い" },
          title: { zh: "企业月结（Net 30）", "zh-tw": "企業月結（Net 30）", en: "Net 30 Corporate Credit", ja: "法人月次掛け払い（Net 30）" },
          schedule: {
            zh: "已开通月结授信的企业客户验证企业邮箱后即可凭采购单先行发货，收货 30 天内结算。",
            "zh-tw": "已開通月結授信的企業客戶驗證企業電郵後即可憑採購單先行發貨，收貨 30 天內結算。",
            en: "Approved credit accounts ship immediately against your PO with 30-day payment terms.",
            ja: "与信登録済みの法人様は発注書のみで即時出荷、納品後30日以内の請求書払いに対応。"
          }
        },
        {
          id: "hw_36m_opex_daas",
          mult: 0.033,
          isMonthlyInstallment: true,
          badge: { zh: "按月租赁", "zh-tw": "按月租賃", en: "36m Leasing", ja: "36ヶ月月額" },
          title: { zh: "36 个月企业设备租赁", "zh-tw": "36 個月企業設備租賃", en: "36-Month Device Subscription", ja: "36ヶ月法人デバイスリース" },
          schedule: {
            zh: "满 US$5,000 硬件采购可转为 36 期按月付费，包含在租期内的原厂上门保修服务。",
            "zh-tw": "滿 US$5,000 硬件採購可轉為 36 期按月付費，包含租期內原廠上門保養服務。",
            en: "For hardware fleets ≥ US$5,000: fixed monthly payments over 36 months including warranty coverage.",
            ja: "US$5,000以上の機器導入を36ヶ月の定額払いに変換可能（期間中のオンサイト保守込み）。"
          }
        }
      ];
    }

    return [
      {
        id: "proj_100_upfront",
        mult: 1.0,
        default: true,
        badge: { zh: "标准方案", "zh-tw": "標準方案", en: "Standard", ja: "標準一括" },
        title: { zh: "一次性预付", "zh-tw": "一次性預付", en: "100% Upfront", ja: "一括前払い" },
        schedule: {
          zh: "付款确认后立即激活工时包或安排顾问启动项目排期。",
          "zh-tw": "付款確認後立即激活工時包或安排顧問啟動專案排期。",
          en: "Activates prepaid hours or schedules project kickoff immediately upon payment.",
          ja: "お支払い確認後ただちに時間パックを有効化、または担当エンジニアを手配します。"
        }
      },
      {
        id: "proj_50_50_milestone",
        mult: 1.0,
        badge: { zh: "分阶段付款", "zh-tw": "分階段付款", en: "Milestone", ja: "分割払い" },
        title: { zh: "50% 启动款 + 50% 验收尾款", "zh-tw": "50% 啟動款 + 50% 驗收尾款", en: "50% Kickoff + 50% on Completion", ja: "着手時50%＋検収完了後50%" },
        schedule: {
          zh: "适用于办公室弱电建设、机房搬迁与渗透测试项目：签约支付 50% 进场，交付验收后支付 50%。",
          "zh-tw": "適用於辦公室弱電建設、機房搬遷與滲透測試專案：簽約支付 50% 進場，交付驗收後支付 50%。",
          en: "For office fit-outs, relocations & security testing: 50% at kickoff, 50% upon final acceptance.",
          ja: "オフィス構築・移設・診断案件向け：着手時50%、完了報告・検収時に残50%をお支払い。"
        }
      },
      {
        id: "proj_net30_credit",
        mult: 1.0,
        badge: { zh: "签约客户", "zh-tw": "簽約客戶", en: "Net 30", ja: "掛け払い" },
        title: { zh: "企业月结（Net 30）", "zh-tw": "企業月結（Net 30）", en: "Net 30 Corporate Credit", ja: "法人月次掛け払い（Net 30）" },
        schedule: {
          zh: "已签约月结客户验证企业邮箱后可直接安排实施，按月对账结算。",
          "zh-tw": "已簽約月結客戶驗證企業電郵後可直接安排實施，按月對賬結算。",
          en: "Existing MSA accounts can schedule services immediately under Net 30 monthly billing.",
          ja: "基本契約締結済みの法人様は与信枠にて即時手配・月末締め請求に対応。"
        }
      }
    ];
  }

  function getPricingNotes(product, countryObj, lang) {
    var l = lang || "zh";
    var cid = (countryObj && countryObj.id) || "HK";
    var cname = countryObj && countryObj.name ? (countryObj.name[l] || countryObj.name.zh || cid) : cid;
    var notes = {
      zh: [
        { k: "税费说明", v: cid === "CN" ? "页面展示为不含税单价。结算时如选择北京博迅尼科本地开票，按国家税率加计增值税（软件与技术服务 6%，硬件设备 13%）。" : "当前地区（" + cname + "）展示价格为不含税单价。结算时可选择当地公司含税开票或香港/新加坡/波兰跨境免税结算。" },
        { k: "费用包含范围", v: product_is_hw(product) ? "包含原厂全新正品设备、标准原厂保修及设备序列号清单；上门安装上架服务可按需勾选加购。" : "包含官方商业授权或对应技术服务配额；迁移部署与定制实施可按需勾选加购。" },
        { k: "报价有效期", v: "在结算页生成正式报价单后，单价与结算汇率自动锁定 14 天（按单报价硬件锁定 7 天）。" },
        { k: "发票申请", v: "付款完成后，可直接在订单确认页填写开票抬头与税号，在线申请增值税发票或商业发票。" }
      ],
      "zh-tw": [
        { k: "稅費說明", v: "頁面展示價格均為未稅單價。結算時可選擇當地分公司含稅開票，或選擇香港/新加坡/波蘭主體跨境結算。" },
        { k: "費用包含範圍", v: "軟件含官方正式授權與版本更新；硬件含原廠全新正品、標準保養與序列號清單（上門安裝可按需選配）。" },
        { k: "報價有效期", v: "生成正式報價單後，單價與匯率鎖定 14 天（按單報價硬件鎖定 7 天）。" },
        { k: "發票申請", v: "付款完成後，可於訂單確認頁填寫公司抬頭與統編/稅號，在線申請電子發票或商業發票。" }
      ],
      en: [
        { k: "Tax Basis", v: "Displayed prices exclude tax. At checkout, choose local subsidiary billing with domestic tax invoice or 0% cross-border commercial invoicing." },
        { k: "What's Included", v: "Software includes official tenant licensing and updates. Hardware includes factory-sealed genuine units, OEM warranty, and S/N manifest." },
        { k: "Quote Validity", v: "Formal quotes generated at checkout lock your pricing and exchange rate for 14 days (7 days for spot-quoted hardware)." },
        { k: "Invoicing", v: "After payment, submit or confirm your company tax ID online to receive your official tax invoice or commercial invoice." }
      ],
      ja: [
        { k: "税表示について", v: "表示価格はすべて税抜です。決済画面にて現地法人契約（適格請求書対応）またはオフショア拠点契約を選択できます。" },
        { k: "価格に含まれる内容", v: "ソフトウェアは公式ライセンス発行権、ハードウェアは新品本体・メーカー標準保証・シリアル番号一覧を含みます。" },
        { k: "見積有効期限", v: "決済画面で正式見積書を発行すると、単価と為替レートが14日間（都度見積機器は7日間）保証されます。" },
        { k: "請求書・インボイス発行", v: "お支払い完了後、宛名と登録番号をご入力いただくことで適格請求書または商業インボイスを発行できます。" }
      ]
    };
    return notes[l] || notes.en;
  }

  function product_is_hw(p) {
    return p && (p.billingKind === "hardware" || p.billingKind === "hardware_rfq" || p.delivery === "channel");
  }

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
          tag: { zh: "官方商业授权", "zh-tw": "官方商業授權", en: "Official Commercial License", ja: "公式法人ライセンス" }[l] || "Official Commercial License",
          caption: { zh: product.brand + " 官方商业订阅授权 · 1–4 工作小时开通", en: product.brand + " official commercial subscription · 1–4h provisioning" }[l] || product.brand
        }
      ]
    };
  }

  var HARDWARE_SCALE_BOOST = {
    "server-ram-ssd-parts": "scale-[1.24] group-hover:scale-[1.30]",
    "apc-smart-ups-rack": "scale-[1.18] group-hover:scale-[1.24]",
    "cisco-catalyst-meraki-switches": "scale-[1.16] group-hover:scale-[1.22]",
    "dell-hpe-rack-servers": "scale-[1.16] group-hover:scale-[1.22]",
    "ubiquiti-unifi-network": "scale-[1.15] group-hover:scale-[1.21]",
    "docks-cabling-accessories": "scale-[1.14] group-hover:scale-[1.20]"
  };

  var CARD_VISUAL_THEMES = {
    /* ---- 14 COMMERCIAL CLOUD & SOFTWARE PRODUCTS ---- */
    "microsoft-365-csp": {
      kind: "software",
      bg: "linear-gradient(135deg, #091e42 0%, #123e82 55%, #0284c7 130%)",
      glow: "rgba(56, 189, 248, 0.28)",
      logos: ["./assets/logos/microsoft.svg"],
      eyebrow: { zh: "微软官方 CSP 直发订阅", "zh-tw": "微軟官方 CSP 直發訂閱", en: "OFFICIAL MICROSOFT CSP", ja: "Microsoft 公式 CSP" },
      display: { zh: "Microsoft 365 & Copilot", "zh-tw": "Microsoft 365 & Copilot", en: "Microsoft 365 & Copilot", ja: "Microsoft 365 & Copilot" },
      sub: { zh: "Business Basic / Standard / Premium / E3", "zh-tw": "Business Basic / Standard / Premium / E3", en: "Business Basic · Standard · Premium · E3", ja: "Business Basic / Standard / Premium / E3" },
      chips: {
        zh: ["1–4h 直发租户", "本地专票 / 多币种"],
        "zh-tw": ["1–4h 直發租戶", "多幣種本地稅票"],
        en: ["1–4h Provisioning", "Local Tax Invoice"],
        ja: ["1〜4時間即時発行", "適格請求書対応"]
      }
    },
    "microsoft-office365-e3-legacy": {
      kind: "software",
      bg: "linear-gradient(135deg, #1e293b 0%, #334155 60%, #475569 130%)",
      glow: "rgba(148, 163, 184, 0.22)",
      logos: ["./assets/logos/microsoft.svg"],
      eyebrow: { zh: "存量签约租户续期专用", "zh-tw": "存量簽約租戶續期專用", en: "EXISTING TENANT RENEWAL", ja: "既存契約テナント更新専用" },
      display: { zh: "Office 365 E3 续期许可", "zh-tw": "Office 365 E3 續期授權", en: "Office 365 E3 Renewal", ja: "Office 365 E3 更新版" },
      sub: { zh: "支持平滑升级至现行 Microsoft 365", "zh-tw": "支援平滑升級至現行 Microsoft 365", en: "Zero-Downtime Upgrade to M365 Available", ja: "現行 Microsoft 365 への無停止移行対応" },
      chips: {
        zh: ["仅限存量续期", "零停机升级"],
        "zh-tw": ["僅限存量續期", "零停機升級"],
        en: ["Renewal Only", "Seamless Upgrade"],
        ja: ["既存更新専用", "無停止移行可"]
      }
    },
    "bitdefender-gravityzone": {
      kind: "software",
      bg: "linear-gradient(135deg, #1c060c 0%, #650f23 58%, #be123c 130%)",
      glow: "rgba(251, 113, 133, 0.26)",
      logos: ["./assets/logos/bitdefender-mark.svg"],
      eyebrow: { zh: "企业终端防勒索与托管检测", "zh-tw": "企業終端防勒索與託管檢測", en: "ENDPOINT EDR · XDR · MDR", ja: "法人向け EDR · XDR · MDR" },
      display: { zh: "Bitdefender GravityZone", "zh-tw": "Bitdefender GravityZone", en: "Bitdefender GravityZone", ja: "Bitdefender GravityZone" },
      sub: { zh: "Win · macOS · Linux · Server 统一防护", "zh-tw": "Win · macOS · Linux · Server 統一防護", en: "Unified Win · macOS · Linux · Server Defense", ja: "Win・macOS・Linux・サーバー統合保護" },
      chips: {
        zh: ["15/25/50/100席阶梯价", "云端控制台直开"],
        "zh-tw": ["15/25/50/100席階梯價", "雲端控制台直開"],
        en: ["Volume Tier Pricing", "Cloud Console"],
        ja: ["数量階層割引", "クラウド管理"]
      }
    },
    "cisco-cloud-security": {
      kind: "software",
      bg: "linear-gradient(135deg, #062033 0%, #075985 58%, #0284c7 130%)",
      glow: "rgba(56, 189, 248, 0.26)",
      logos: ["./assets/logos/cisco.svg"],
      eyebrow: { zh: "思科零信任身份与 DNS 防护", "zh-tw": "思科零信任身份與 DNS 防護", en: "CISCO ZERO-TRUST SECURITY", ja: "Cisco ゼロトラストセキュリティ" },
      display: { zh: "Cisco Duo & Umbrella", "zh-tw": "Cisco Duo & Umbrella", en: "Cisco Duo & Umbrella", ja: "Cisco Duo & Umbrella" },
      sub: { zh: "一键推送 MFA 多因素认证 + 恶意域名拦截", "zh-tw": "一鍵推送 MFA 多因素認證 + 惡意域名攔截", en: "1-Tap Push MFA · DNS-Layer Threat Block", ja: "ワンタップMFA認証・DNS脅威ブロック" },
      chips: {
        zh: ["VPN / SSO 双重认证", "DNS 钓鱼阻断"],
        "zh-tw": ["VPN / SSO 雙重認證", "DNS 釣魚阻斷"],
        en: ["SSO & VPN MFA", "DNS Threat Shield"],
        ja: ["SSO/VPN 多要素認証", "DNS層防御"]
      }
    },
    "avepoint-m365-backup": {
      kind: "software",
      bg: "linear-gradient(135deg, #210812 0%, #701433 58%, #be123c 130%)",
      glow: "rgba(244, 63, 94, 0.24)",
      logos: ["./assets/logos/avepoint.svg"],
      eyebrow: { zh: "SaaS 云端不可篡改数据保护", "zh-tw": "SaaS 雲端不可篡改資料保護", en: "IMMUTABLE M365 CLOUD BACKUP", ja: "M365 クラウド不変バックアップ" },
      display: { zh: "AvePoint Cloud Backup", "zh-tw": "AvePoint Cloud Backup", en: "AvePoint Cloud Backup", ja: "AvePoint Cloud Backup" },
      sub: { zh: "Exchange · SharePoint · OneDrive · Teams", "zh-tw": "Exchange · SharePoint · OneDrive · Teams", en: "Exchange · SharePoint · OneDrive · Teams", ja: "Exchange・SharePoint・OneDrive・Teams" },
      chips: {
        zh: ["每日 4 次自动备份", "FLY 跨租户迁移"],
        "zh-tw": ["每日 4 次自動備份", "FLY 跨租戶遷移"],
        en: ["4× Daily Backup", "Granular Restore"],
        ja: ["1日4回自動保護", "メール/ファイル単位復旧"]
      }
    },
    "dynamics-gemini-ai": {
      kind: "software",
      bg: "linear-gradient(135deg, #0d1b42 0%, #1d4ed8 58%, #3b82f6 130%)",
      glow: "rgba(96, 165, 250, 0.28)",
      logos: ["./assets/logos/google-workspace.svg"],
      eyebrow: { zh: "企业云办公与商业数据隔离 AI", "zh-tw": "企業雲辦公與商業資料隔離 AI", en: "WORKSPACE & ENTERPRISE AI", ja: "法人クラウド＆データ保護AI" },
      display: { zh: "Workspace + Gemini AI", "zh-tw": "Workspace + Gemini AI", en: "Google Workspace & AI", ja: "Google Workspace & AI" },
      sub: { zh: "Gmail / Docs 企业套件 · Dynamics 365 ERP", "zh-tw": "Gmail / Docs 企業套件 · Dynamics 365 ERP", en: "Enterprise Gmail & Docs · Zero-Training AI", ja: "学習利用されない法人専用 Gemini AI 統合" },
      chips: {
        zh: ["企业数据零训练外泄", "多币种 ERP 协同"],
        "zh-tw": ["企業資料零訓練外洩", "多幣種 ERP 協同"],
        en: ["Zero-Training Privacy", "Business / Enterprise"],
        ja: ["法人データ隔離保護", "即日テナント発行"]
      }
    },
    "dropbox-business-sign": {
      kind: "software",
      bg: "linear-gradient(135deg, #06153d 0%, #0047b3 58%, #0061ff 130%)",
      glow: "rgba(59, 130, 246, 0.28)",
      logos: ["./assets/logos/dropbox.svg"],
      eyebrow: { zh: "跨国大文件极速同步与电子签", "zh-tw": "跨國大檔案極速同步與電子簽", en: "TEAM CLOUD & LEGAL ESIGN", ja: "大容量高速同期＆電子署名" },
      display: { zh: "Dropbox Business & Sign", "zh-tw": "Dropbox Business & Sign", en: "Dropbox Business & Sign", ja: "Dropbox Business & Sign" },
      sub: { zh: "CAD / 视频块级增量同步 · 180 天版本回滚", "zh-tw": "CAD / 影片區塊級增量同步 · 180 天版本回滾", en: "Block-Level Delta Sync · 180-Day Rewind", ja: "ブロック差分同期・180日バージョン復元" },
      chips: {
        zh: ["5TB+ 团队共享空间", "合规电子签署"],
        "zh-tw": ["5TB+ 團隊共享空間", "合規電子簽署"],
        en: ["5TB+ Team Storage", "Legally-Binding eSign"],
        ja: ["5TB+ チーム容量", "法的効力のある電子署名"]
      }
    },
    "crowdstrike-falcon": {
      kind: "software",
      bg: "linear-gradient(135deg, #131316 0%, #4c080f 60%, #b91c1c 130%)",
      glow: "rgba(239, 68, 68, 0.26)",
      logos: ["./assets/logos/crowdstrike.svg"],
      eyebrow: { zh: "云原生轻量级探针与威胁狩猎", "zh-tw": "雲原生輕量級探針與威脅狩獵", en: "CLOUD-NATIVE NGAV & XDR", ja: "クラウドネイティブ NGAV & XDR" },
      display: { zh: "CrowdStrike Falcon", "zh-tw": "CrowdStrike Falcon", en: "CrowdStrike Falcon", ja: "CrowdStrike Falcon" },
      sub: { zh: "Pro · Enterprise · OverWatch 7×24 狩猎", "zh-tw": "Pro · Enterprise · OverWatch 7×24 狩獵", en: "Single Lightweight Agent · Instant Cloud Telemetry", ja: "単一軽量センサーによるリアルタイム脅威検知" },
      chips: {
        zh: ["独立 Falcon 控制台", "零重启极速部署"],
        "zh-tw": ["獨立 Falcon 控制台", "零重啟極速部署"],
        en: ["Dedicated Console", "Zero-Reboot Sensor"],
        ja: ["専用コンソール発行", "再起動不要導入"]
      }
    },
    "veeam-acronis-dr": {
      kind: "software",
      bg: "linear-gradient(135deg, #042215 0%, #065f46 58%, #059669 130%)",
      glow: "rgba(52, 211, 153, 0.25)",
      logos: ["./assets/logos/veeam.svg", "./assets/logos/acronis.png"],
      eyebrow: { zh: "虚拟机与物理服务器秒级容灾", "zh-tw": "虛擬機與物理伺服器秒級容災", en: "INSTANT VM & HYBRID CLOUD DR", ja: "仮想・物理サーバー即時BCP復旧" },
      display: { zh: "Veeam & Acronis 灾备", "zh-tw": "Veeam & Acronis 災備", en: "Veeam & Acronis DR", ja: "Veeam & Acronis DR" },
      sub: { zh: "VMware · Hyper-V · 物理机不可变防勒索备份", "zh-tw": "VMware · Hyper-V · 物理機不可變防勒索備份", en: "VMware · Hyper-V · Bare-Metal Immutable Backup", ja: "VMware・Hyper-V・物理サーバー不変バックアップ" },
      chips: {
        zh: ["VUL 通用工作负载", "分钟级整机拉起"],
        "zh-tw": ["VUL 通用工作負載", "分鐘級整機拉起"],
        en: ["Universal License", "Instant VM Recovery"],
        ja: ["ユニバーサルライセンス", "即時VM起動"]
      }
    },
    "adobe-acrobat-creative": {
      kind: "software",
      bg: "linear-gradient(135deg, #210708 0%, #7f1d1d 58%, #dc2626 130%)",
      glow: "rgba(248, 113, 113, 0.26)",
      logos: ["./assets/logos/adobe-acrobat.svg"],
      eyebrow: { zh: "Adobe VIP 企业团队商业授权", "zh-tw": "Adobe VIP 企業團隊商業授權", en: "ADOBE VIP COMMERCIAL", ja: "Adobe VIP 法人ライセンス" },
      display: { zh: "Acrobat Pro & Creative", "zh-tw": "Acrobat Pro & Creative", en: "Acrobat Pro & Creative", ja: "Acrobat Pro & Creative" },
      sub: { zh: "企业 Admin Console 席位随时回收与重分配", "zh-tw": "企業 Admin Console 席位隨時回收與重分配", en: "Central Admin Console Seat Reassignment", ja: "管理コンソールでライセンスの自由な付け替え可能" },
      chips: {
        zh: ["PDF 编辑与电子签", "离职席位随时回收"],
        "zh-tw": ["PDF 編輯與電子簽", "離職席位隨時回收"],
        en: ["PDF & Adobe Sign", "Reassignable Seats"],
        ja: ["PDF編集・電子サイン", "シート再割当自由"]
      }
    },
    "okta-1password-iam": {
      kind: "software",
      bg: "linear-gradient(135deg, #0b132b 0%, #1e3a8a 58%, #2563eb 130%)",
      glow: "rgba(96, 165, 250, 0.25)",
      logos: ["./assets/logos/okta.svg", "./assets/logos/1password.svg"],
      eyebrow: { zh: "统一单点登录与企业密码金库", "zh-tw": "統一單點登入與企業密碼金庫", en: "WORKFORCE SSO & VAULT", ja: "統合SSO認証＆法人パスワード管理" },
      display: { zh: "Okta & 1Password 企业版", "zh-tw": "Okta & 1Password 企業版", en: "Okta & 1Password IAM", ja: "Okta & 1Password 法人版" },
      sub: { zh: "7,000+ SaaS 应用 SAML/SCIM 自动入离职同步", "zh-tw": "7,000+ SaaS 應用 SAML/SCIM 自動入離職同步", en: "7,000+ Pre-Built SAML / OIDC / SCIM Integrations", ja: "7,000以上のSaaSとSAML/SCIMアカウント自動連携" },
      chips: {
        zh: ["入离职账号自动收回", "端到端零知识加密"],
        "zh-tw": ["入離職賬號自動收回", "端到端零知識加密"],
        en: ["Automated SCIM", "Zero-Knowledge Vault"],
        ja: ["入退社ID自動連携", "ゼロ知識暗号化"]
      }
    },
    "digicert-knowbe4-sec": {
      kind: "software",
      bg: "linear-gradient(135deg, #171717 0%, #431407 58%, #c2410c 130%)",
      glow: "rgba(251, 146, 60, 0.25)",
      logos: ["./assets/logos/digicert.svg", "./assets/logos/knowbe4.svg"],
      eyebrow: { zh: "企业身份 SSL 证书与反钓鱼演练", "zh-tw": "企業身份 SSL 證書與反釣魚演練", en: "ENTERPRISE TLS & PHISHING DRILL", ja: "企業認証SSL＆標的型メール訓練" },
      display: { zh: "DigiCert & KnowBe4", "zh-tw": "DigiCert & KnowBe4", en: "DigiCert & KnowBe4", ja: "DigiCert & KnowBe4" },
      sub: { zh: "OV / EV / 通配符数字证书 · 多语种钓鱼模拟", "zh-tw": "OV / EV / 通配符數碼證書 · 多語種釣魚模擬", en: "CertCentral OV/EV TLS · Multilingual Phishing Sims", ja: "OV/EVサーバー証明書・多言語フィッシング訓練" },
      chips: {
        zh: ["组织实名认证签发", "合规安全意识考核"],
        "zh-tw": ["組織實名認證簽發", "合規安全意識考核"],
        en: ["Verified Org TLS", "Audit-Ready KMSAT"],
        ja: ["企業実在証明TLS", "監査対応セキュリティ教育"]
      }
    },
    "jamf-splashtop-bittitan": {
      kind: "software",
      bg: "linear-gradient(135deg, #151336 0%, #3730a3 58%, #6366f1 130%)",
      glow: "rgba(129, 140, 248, 0.26)",
      logos: ["./assets/logos/jamf.svg", "./assets/logos/splashtop.png"],
      eyebrow: { zh: "Apple 零接触设备管理与远程支持", "zh-tw": "Apple 零接觸設備管理與遠程支援", en: "APPLE MDM & REMOTE SOS", ja: "Apple MDM管理＆高速リモート保守" },
      display: { zh: "Jamf Pro & Splashtop", "zh-tw": "Jamf Pro & Splashtop", en: "Jamf Pro & Splashtop", ja: "Jamf Pro & Splashtop" },
      sub: { zh: "Mac / iPad 开箱自动纳管 · 跨国低延迟远程桌面", "zh-tw": "Mac / iPad 開箱自動納管 · 跨國低延遲遠程桌面", en: "ABM Zero-Touch Mac MDM · High-FPS Remote Support", ja: "ABMゼロタッチMac管理・高画質リモートサポート" },
      chips: {
        zh: ["ABM 开箱自动配置", "BitTitan 邮箱迁移"],
        "zh-tw": ["ABM 開箱自動配置", "BitTitan 電郵遷移"],
        en: ["Apple Zero-Touch", "Enterprise SOS"],
        ja: ["Mac自動キッティング", "法人リモートSOS"]
      }
    },
    "windows-server-sql-rhel": {
      kind: "software",
      bg: "linear-gradient(135deg, #0f172a 0%, #1f2937 55%, #7f1d1d 130%)",
      glow: "rgba(248, 113, 113, 0.22)",
      logos: ["./assets/logos/microsoft.svg", "./assets/logos/redhat.svg"],
      eyebrow: { zh: "数据中心操作系统与数据库商用许可", "zh-tw": "數據中心作業系統與資料庫商用許可", en: "DATACENTER OS & DB LICENSING", ja: "サーバーOS・データベース商用ライセンス" },
      display: { zh: "Win Server · SQL · RHEL", "zh-tw": "Win Server · SQL · RHEL", en: "Win Server · SQL · RHEL", ja: "Win Server · SQL · RHEL" },
      sub: { zh: "Standard / Datacenter 核心包 · Red Hat 官方订阅", "zh-tw": "Standard / Datacenter 核心包 · Red Hat 官方訂閱", en: "2-Core / 16-Core Packs · SQL CALs · Red Hat Linux", ja: "コアライセンス・SQL Server・Red Hat 公式保守付" },
      chips: {
        zh: ["合规商业审计授权", "支持买断或年度订阅"],
        "zh-tw": ["合規商業審計授權", "支援買斷或年度訂閱"],
        en: ["Audit-Compliant", "Per-Core / Subscription"],
        ja: ["ライセンス監査準拠", "コア単位・年間契約"]
      }
    },

    /* ---- 1 THIRD-PARTY OEM CARE PACK ---- */
    "oem-prosupport-forticare": {
      kind: "oem_service",
      bg: "linear-gradient(135deg, #0b1324 0%, #163256 58%, #0284c7 135%)",
      glow: "rgba(56, 189, 248, 0.26)",
      logos: ["./assets/logos/dell.svg", "./assets/logos/fortinet.svg", "./assets/logos/cisco.svg"],
      eyebrow: { zh: "原厂电子维保与序列号直绑延保", "zh-tw": "原廠電子保養與序列號直綁延保", en: "OFFICIAL OEM WARRANTY & CARE", ja: "メーカー公式保守・S/N電子登録" },
      display: { zh: "ProSupport · FortiCare", "zh-tw": "ProSupport · FortiCare", en: "ProSupport · FortiCare", ja: "ProSupport · FortiCare" },
      sub: { zh: "Cisco Smart Net · 7×24×4h 备件上门与多机统一对齐到期日", "zh-tw": "Cisco Smart Net · 7×24×4h 備件上門與統一對齊到期日", en: "Cisco Smart Net · 24×7×4h Parts & Onsite · Fleet Co-Terming", ja: "Cisco Smart Net・24時間4h駆けつけ・満了日一括調整" },
      chips: {
        zh: ["直绑设备 S/N 序列号", "7×24×4h 备件上门"],
        "zh-tw": ["直綁設備 S/N 序列號", "7×24×4h 備件上門"],
        en: ["Direct S/N Binding", "24×7×4h Onsite SLA"],
        ja: ["シリアル番号直接登録", "24×7×4h 現地保守"]
      }
    },

    /* ---- 7 BROCENT DIRECT ENGINEERING, MANAGED IT & SECURITY SERVICES ---- */
    "managed-it-plan": {
      kind: "service",
      photo: "./assets/turnkey-build/brocent-office-day1-dual-monitors.webp",
      accent: "#14b8a6",
      eyebrow: { zh: "博迅自营 · 14 国多语种企业 IT 包月托管", "zh-tw": "博迅自營 · 14 國多語種企業 IT 包月託管", en: "BROCENT DIRECT · 14 APAC MARKETS", ja: "博迅直営 · アジア14拠点マネージドIT" },
      display: { zh: "企业 IT 全面托管外包", "zh-tw": "企業 IT 全面託管外包", en: "Managed IT Support Plan", ja: "法人ITフルマネージド保守" },
      metric: { zh: "15 分钟 P1 响应", "zh-tw": "15 分鐘 P1 響應", en: "15-Min P1 SLA", ja: "P1障害 15分応答" },
      chips: {
        zh: ["无限次远程服务台", "含补丁管理与定期驻场"],
        "zh-tw": ["無限次遠程服務台", "含修補程式與定期駐場"],
        en: ["Unlimited Helpdesk", "RMM & Onsite Visits"],
        ja: ["無制限ヘルプデスク", "端末管理＋オンサイト"]
      }
    },
    "prepaid-token-card": {
      kind: "service",
      photo: "./assets/turnkey-build/real-cisco-aruba-rack.webp",
      accent: "#38bdf8",
      eyebrow: { zh: "博迅自营 · 全球 142 国通用工程师工时池", "zh-tw": "博迅自營 · 全球 142 國通用工程師工時池", en: "BROCENT DIRECT · 142 COUNTRIES", ja: "博迅直営 · 世界142カ国エンジニア派遣" },
      display: { zh: "全球预付技术工时令牌包", "zh-tw": "全球預付技術工時令牌包", en: "Global Engineer Token Pack", ja: "グローバル技術時間パック" },
      metric: { zh: "20h / 30h / 50h 通用", "zh-tw": "20h / 30h / 50h 通用", en: "20h · 30h · 50h Pool", ja: "20h・30h・50h 共通枠" },
      chips: {
        zh: ["跨国分支共享核销", "远程排障 + 现场上门"],
        "zh-tw": ["跨國分支共享核銷", "遠程排障 + 現場上門"],
        en: ["Multi-Branch Shared", "Remote & Onsite Dispatch"],
        ja: ["海外拠点で共通利用", "リモート＋現地駆けつけ"]
      }
    },
    "m365-cis-audit": {
      kind: "service",
      photo: "./assets/oem/svc-cis-audit-report.webp",
      accent: "#10b981",
      eyebrow: { zh: "博迅自营 · 只读零中断云安全深度核查", "zh-tw": "博迅自營 · 唯讀零中斷雲保安深度核查", en: "BROCENT SECURITY · CIS v3.1 AUDIT", ja: "博迅セキュリティ · CIS v3.1 基準監査" },
      display: { zh: "M365 CIS 安全基准审计", "zh-tw": "M365 CIS 保安基準審計", en: "M365 CIS Security Audit", ja: "M365 CISセキュリティ監査" },
      metric: { zh: "85+ 项基线核查", "zh-tw": "85+ 項基線核查", en: "85+ CIS Controls", ja: "85項目以上の基準診断" },
      chips: {
        zh: ["排查隐藏转发与MFA盲区", "5–7 工作日双语报告"],
        "zh-tw": ["排查隱藏轉發與MFA盲區", "5–7 工作日雙語報告"],
        en: ["BEC & MFA Gap Check", "5–7d Executive Report"],
        ja: ["不正転送・MFA不備検出", "5〜7営業日で報告書納品"]
      }
    },
    "penetration-testing": {
      kind: "service",
      photo: "./assets/turnkey-build/drive-access-control-server.webp",
      accent: "#f43f5e",
      eyebrow: { zh: "博迅自营 · 资深顾问人工实战攻防评估", "zh-tw": "博迅自營 · 資深顧問人工實戰攻防評估", en: "BROCENT RED TEAM · OSCP / CREST", ja: "博迅レッドチーム · 手動脆弱性診断" },
      display: { zh: "红队人工渗透与安全评估", "zh-tw": "紅隊人工滲透與安全評估", en: "Manual Penetration Testing", ja: "手動ペネトレーションテスト" },
      metric: { zh: "保密 NDA + 免费复测", "zh-tw": "保密 NDA + 免費複測", en: "Mutual NDA + Retest", ja: "NDA締結＋修正後再診断" },
      chips: {
        zh: ["Web / API / 内网域控", "满足监管与客户审计"],
        "zh-tw": ["Web / API / 內網域控", "滿足監管與客戶審計"],
        en: ["Web · API · Cloud · AD", "Compliance Attestation"],
        ja: ["Web・API・クラウド・AD", "監査提出用診断証明書"]
      }
    },
    "network-server-ops": {
      kind: "service",
      photo: "./assets/oem/svc-netops-cabling.webp",
      accent: "#38bdf8",
      eyebrow: { zh: "博迅自营 · 7×24 核心网络与服务器托管监控", "zh-tw": "博迅自營 · 7×24 核心網絡與伺服器託管監控", en: "BROCENT 24×7 NOC & INFRA OPS", ja: "博迅直営 · 24時間365日NW・サーバー監視" },
      display: { zh: "7×24 网络与服务器代维", "zh-tw": "7×24 網絡與伺服器代維", en: "24×7 Network & Server Ops", ja: "24×7 NW・サーバー運用保守" },
      metric: { zh: "7×24 实时告警值守", "zh-tw": "7×24 即時告警值守", en: "24×7 NOC Coverage", ja: "24時間NOC有人監視" },
      chips: {
        zh: ["防火墙/交换机配置日备", "安全补丁窗口升级"],
        "zh-tw": ["防火牆/交換機配置日備", "安全修補程式升級"],
        en: ["Daily Config Backup", "Managed Patch Windows"],
        ja: ["構成日次バックアップ", "計画パッチ適用"]
      }
    },
    "office-turnkey-setup": {
      kind: "service",
      photo: "./assets/turnkey-build/real-structured-cabling-rack.webp",
      accent: "#2dd4bf",
      eyebrow: { zh: "博迅自营 · 新办公室弱电综合布线与机房交付", "zh-tw": "博迅自營 · 新辦公室弱電綜合佈線與機房交付", en: "BROCENT TURNKEY OFFICE IT BUILD", ja: "博迅直営 · 新オフィス弱電・サーバラック構築" },
      display: { zh: "新办公室弱电与机房建设", "zh-tw": "新辦公室弱電與機房建設", en: "Office IT Fit-Out & Cabling", ja: "新オフィスIT・弱電一括構築" },
      metric: { zh: "Cat6A + Fluke 认证", "zh-tw": "Cat6A + Fluke 認證", en: "Cat6A & Ekahau Wi-Fi", ja: "Cat6A配線＋Wi-Fi設計" },
      chips: {
        zh: ["机柜理线与门禁考勤", "Ekahau 无线覆盖调优"],
        "zh-tw": ["機櫃理線與門禁考勤", "Ekahau 無線覆蓋調優"],
        en: ["Rack & Access Control", "Turnkey Day-1 Ready"],
        ja: ["ラック整線・入退室管理", "竣工図書一式納品"]
      }
    },
    "office-relocation-itad": {
      kind: "service",
      photo: "./assets/turnkey-build/brocent-new-server-room-apc-commissioning.webp",
      accent: "#fbbf24",
      eyebrow: { zh: "博迅自营 · 机房搬迁、设备预装与合规销毁", "zh-tw": "博迅自營 · 機房搬遷、設備預裝與合規銷毀", en: "BROCENT RELOCATION & CERTIFIED ITAD", ja: "博迅直営 · サーバー移設＆データ消去証明" },
      display: { zh: "机房搬迁与资产数据销毁", "zh-tw": "機房搬遷與資產數據銷毀", en: "Server Move & NIST ITAD", ja: "機器移設・NIST準拠データ消去" },
      metric: { zh: "NIST 800-88 销毁证书", "zh-tw": "NIST 800-88 銷毀證書", en: "NIST 800-88 Certified", ja: "NIST 800-88 消去証明書" },
      chips: {
        zh: ["周末零停机机房搬迁", "逐盘序列号销毁证明"],
        "zh-tw": ["週末零停機機房搬遷", "逐盤序列號銷毀證明"],
        en: ["Weekend Zero-Downtime", "Serialized Audit Cert"],
        ja: ["週末無停止オフィス移転", "シリアル記載消去証明"]
      }
    }
  };

  function escAttr(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pickLoc(obj, l) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[l] || obj.en || obj.zh || "";
  }

  function renderThematicPlateInnerHtml(product, theme, bmeta, l, isHeroStage) {
    var logos = (theme.logos && theme.logos.length) ? theme.logos : (bmeta && bmeta.logo ? [bmeta.logo] : []);
    var eyebrow = pickLoc(theme.eyebrow, l);
    var display = pickLoc(theme.display, l);
    var sub = pickLoc(theme.sub, l);
    var chips = (theme.chips && (theme.chips[l] || theme.chips.en || theme.chips.zh)) || [];
    var padCls = isHeroStage ? "p-6 sm:p-8" : "p-2.5 sm:p-4";
    var titleCls = isHeroStage ? "text-xl sm:text-3xl" : "text-[13px] sm:text-[17.5px]";

    if (theme.kind === "service") {
      var metric = pickLoc(theme.metric, l);
      return (
        '<div class="relative w-full h-full overflow-hidden select-none bg-[#07131c]">' +
          (theme.photo
            ? '<img src="' + escAttr(theme.photo) + '" alt="' + escAttr(display) + '" class="absolute inset-0 w-full h-full object-cover object-center opacity-65 group-hover:scale-[1.05] transition-transform duration-700" decoding="async" />'
            : '') +
          '<div class="absolute inset-0" style="background:linear-gradient(180deg, rgba(6,16,26,0.22) 0%, rgba(6,18,29,0.62) 56%, rgba(5,14,23,0.93) 100%);"></div>' +
          '<div class="relative z-10 w-full h-full ' + padCls + ' flex flex-col justify-between text-left">' +
            '<div class="flex items-center justify-between gap-2 pr-14 sm:pr-20">' +
              '<span class="inline-flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-white/95 text-[#0f172a] shadow-sm text-[9px] sm:text-[10px] font-bold tracking-tight">' +
                '<span class="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded bg-[#0f172a] text-white inline-flex items-center justify-center font-extrabold text-[9px] sm:text-[10px]">B</span>' +
                '<span>BROCENT</span>' +
              '</span>' +
            '</div>' +
            '<div class="space-y-1 sm:space-y-1.5">' +
              '<div class="flex flex-wrap items-center gap-1">' +
                '<span class="inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-bold tracking-wide text-white border border-white/25" style="background:rgba(20,184,166,0.34);">' + escAttr(metric) + '</span>' +
              '</div>' +
              (isHeroStage ? '<div class="text-[11px] font-medium text-white/80 tracking-wide truncate">' + escAttr(eyebrow) + '</div>' : '') +
              '<div class="' + titleCls + ' font-bold text-white tracking-tight leading-tight line-clamp-1">' + escAttr(display) + '</div>' +
              (isHeroStage
                ? '<div class="flex flex-wrap items-center gap-1.5 pt-0.5">' +
                    chips.map(function (c) {
                      return '<span class="px-2 py-0.5 rounded-md bg-white/14 border border-white/18 backdrop-blur-sm text-[10px] font-medium text-white/90 truncate">' + escAttr(c) + '</span>';
                    }).join("") +
                  '</div>'
                : '') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    /* Software & OEM Care Architectural Chromatic Stage (Clean Iconic Brand Plate — Zero Copy Duplication) */
    var primaryChip = chips.length ? chips[0] : "";
    return (
      '<div class="relative w-full h-full overflow-hidden select-none" style="background:' + theme.bg + ';">' +
        '<div class="absolute inset-0 opacity-[0.07]" style="background-image:linear-gradient(to right,#ffffff 1px,transparent 1px),linear-gradient(to bottom,#ffffff 1px,transparent 1px);background-size:26px 26px;"></div>' +
        '<div class="absolute -top-10 -right-10 w-36 sm:w-44 h-36 sm:h-44 rounded-full blur-2xl pointer-events-none" style="background:' + (theme.glow || 'rgba(255,255,255,0.2)') + ';"></div>' +
        '<div class="relative z-10 w-full h-full ' + padCls + ' flex flex-col justify-between text-left">' +
          '<div class="flex items-center gap-1 sm:gap-1.5 pr-14 sm:pr-20 flex-wrap">' +
            (isHeroStage ? logos : logos.slice(0, 2)).map(function (lg) {
              return (
                '<span class="inline-flex items-center justify-center h-5 sm:h-7 px-1.5 sm:px-2.5 rounded-md sm:rounded-lg bg-white/95 border border-white/40 shadow-sm">' +
                  '<img src="' + escAttr(lg) + '" alt="' + escAttr(product.brand) + '" class="h-3 sm:h-4 w-auto max-w-[54px] sm:max-w-[78px] object-contain" decoding="async" />' +
                '</span>'
              );
            }).join("") +
          '</div>' +
          '<div class="space-y-1">' +
            (isHeroStage
              ? '<div class="text-[11px] font-semibold uppercase tracking-wider text-white/75 truncate">' + escAttr(eyebrow) + '</div>'
              : '') +
            '<div class="' + (isHeroStage ? titleCls + ' line-clamp-1' : 'text-[12.5px] sm:text-[17.5px] line-clamp-2 sm:line-clamp-1') + ' font-extrabold text-white tracking-tight leading-tight">' + escAttr(display) + '</div>' +
            (isHeroStage && sub ? '<div class="text-xs text-white/80 line-clamp-1 leading-snug">' + escAttr(sub) + '</div>' : '') +
            (isHeroStage
              ? '<div class="flex flex-wrap items-center gap-1.5 pt-1">' +
                  chips.map(function (c) {
                    return '<span class="px-2 py-0.5 rounded-md bg-white/15 border border-white/20 backdrop-blur-sm text-[10px] font-medium text-white/95 truncate">' + escAttr(c) + '</span>';
                  }).join("") +
                '</div>'
              : (primaryChip
                  ? '<div class="pt-0.5"><span class="inline-block max-w-full px-1.5 sm:px-2 py-0.5 rounded bg-white/15 border border-white/20 text-[9px] sm:text-[10px] font-medium text-white/95 truncate">' + escAttr(primaryChip) + '</span></div>'
                  : '')) +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderUnifiedCardVisualHtml(product, lang) {
    var l = lang || "zh";
    var g = getGalleryDefinition(product, l);
    var st = getListingStatus(product, product.variants ? product.variants[0] : null);
    var isOff = st.code === "off_shelf";
    var bmeta = g.brandMeta || BRAND_META[product.brand] || BRAND_META.Brocent;
    var theme = CARD_VISUAL_THEMES[product.id];

    var isDarkStage = Boolean(theme) || g.visualType !== "hardware";
    var statusPillStyle = isDarkStage
      ? "bg-black/55 text-white border-white/25 backdrop-blur-md"
      : "bg-white/92 dark:bg-slate-900/80 " + st.pillCls;

    var fullStText = st.label[l] || st.label.en;
    var mobStText = (st.code === "channel_lock" && l === "en") ? "On Request" : fullStText;

    var statusBadge =
      '<div class="absolute top-2 right-2 sm:top-3 sm:right-3 z-20 pointer-events-none">' +
        '<span class="inline-flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full border text-[9px] sm:text-[10px] font-semibold shadow-2xs ' + statusPillStyle + '">' +
          '<span class="w-1.5 h-1.5 rounded-full shrink-0 ' + st.dotCls + '"></span>' +
          '<span class="sm:hidden whitespace-nowrap">' + escAttr(mobStText) + '</span>' +
          '<span class="hidden sm:inline whitespace-nowrap">' + escAttr(fullStText) + '</span>' +
        '</span>' +
      '</div>';

    if (theme) {
      return (
        '<div class="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-t-[14px] sm:rounded-t-[19px] border-b border-black/[0.06] dark:border-white/[0.08] ' + (isOff ? 'grayscale opacity-75' : '') + '">' +
          statusBadge +
          renderThematicPlateInnerHtml(product, theme, bmeta, l, false) +
        '</div>'
      );
    }

    /* Category 1: Enterprise Hardware — Seamless Multiply Studio Well + Top Badge Clearance */
    var scaleCls = product.id === "lenovo-thinkpad-enterprise"
      ? "scale-[0.94] sm:scale-[1.03] group-hover:scale-[1.08]"
      : (HARDWARE_SCALE_BOOST[product.id] || "scale-[1.04] sm:scale-[1.07] group-hover:scale-[1.13]");
    return (
      '<div class="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-t-[14px] sm:rounded-t-[19px] hw-studio-well border-b border-black/[0.06] dark:border-white/[0.08] ' + (isOff ? 'grayscale opacity-70' : '') + '">' +
        statusBadge +
        (bmeta && bmeta.logo
          ? '<div class="absolute top-2 left-2 sm:top-3 sm:left-3 z-20 pointer-events-none">' +
              '<span class="inline-flex items-center justify-center h-5 sm:h-6 px-1.5 sm:px-2 rounded-md sm:rounded-lg bg-white/95 border border-black/[0.07] shadow-2xs">' +
                '<img src="' + escAttr(bmeta.logo) + '" alt="' + escAttr(product.brand) + '" class="h-2.5 sm:h-3.5 w-auto max-w-[52px] sm:max-w-[68px] object-contain" decoding="async" />' +
              '</span>' +
            '</div>'
          : '') +
        '<div class="w-full h-full pt-6 pb-1.5 px-2.5 sm:pt-6 sm:pb-3 sm:px-4 flex items-center justify-center">' +
          '<img src="' + escAttr(g.slides[0].src) + '" alt="' + escAttr(product.title[l] || product.title.en) + '" class="w-full h-full object-contain transition-transform duration-500 hw-cutout-shadow ' + scaleCls + '" decoding="async" />' +
        '</div>' +
        (g.modelCode
          ? '<div class="hidden sm:block absolute bottom-2.5 left-3 z-20 pointer-events-none">' +
              '<span class="inline-block max-w-[210px] truncate px-2 py-0.5 rounded-md bg-black/[0.055] backdrop-blur-xs font-mono text-[10px] font-semibold text-[#1d1d1f]/80">' + escAttr(g.modelCode) + '</span>' +
            '</div>'
          : '') +
      '</div>'
    );
  }

  function renderPdpGallerySlideHtml(product, slideIdx, countryObj, lang) {
    var l = lang || "zh";
    var g = getGalleryDefinition(product, l);
    var idx = slideIdx || 0;
    var slide = g.slides[idx] || g.slides[0];
    var st = getListingStatus(product, product.variants ? product.variants[0] : null);
    var theme = CARD_VISUAL_THEMES[product.id];
    var isLegacySvgPlate = slide && /\/(sw-card-|svc-plate-|oem-care-support)/.test(slide.src || "");

    if (idx === 0 && theme && isLegacySvgPlate) {
      return (
        '<div class="w-full h-full relative flex items-center justify-center ' + (st.code === "off_shelf" ? "grayscale opacity-80" : "") + '">' +
          renderThematicPlateInnerHtml(product, theme, g.brandMeta, l, true) +
        '</div>'
      );
    }

    return (
      '<div class="w-full h-full hw-studio-well relative flex items-center justify-center p-4 ' + (st.code === "off_shelf" ? "grayscale opacity-80" : "") + '">' +
        '<img src="' + escAttr(slide.src) + '" alt="' + escAttr(slide.tag) + '" class="w-full h-full object-contain hw-cutout-shadow" />' +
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
    CARD_VISUAL_THEMES: CARD_VISUAL_THEMES,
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
