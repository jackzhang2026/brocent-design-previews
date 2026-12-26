/**
 * Brocent Global 11-Entity Registry & 142-Country Standard Transaction/Tax Rule Engine (V6.1)
 * Data Source: FINOS MCP (issuing_entities, signing_center.organizations, vendors, customers, tax_rates)
 * Architecture: Pure declarative configuration — adding Entity #12 requires 0 code changes.
 */
(function () {
  const EU27 = new Set([
    "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
    "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE"
  ]);

  /* 1. Master Registry of All 11 Active FINOS Issuing Organizations */
  const ENTITIES = {
    SG: {
      orgId: 1,
      code: "SG",
      prefix: "SG",
      legalName: "BROCENT ASIA CLOUD SERVICE PTE. LTD.",
      localLabel: "新加坡全球总部 · BROCENT ASIA CLOUD SERVICE PTE. LTD.",
      regLabel: "ACRA UEN: 201832261R",
      regNo: "201832261R",
      finosStatus: "FINOS 已核验录入 (Vendor #6081 / CS #3280)",
      sealVerified: true,
      sealTypes: "official / contract / finance / hr",
      address: "151 Chin Swee Road, #14-05, Manhattan House, Singapore 169876",
      defaultCurrency: "SGD",
      acceptedCurrencies: ["SGD", "USD"],
      canActAsHub: true,
      serviceTaxPct: 9.0,
      goodsTaxPct: 9.0,
      taxName: "SG GST 9%",
      offshoreZeroRatedName: "SG GST 0% (Zero-rated International Service s21(3))",
      bankChannel: "DBS Corporate Account Singapore (SGD / USD / PayNow UEN 201832261R)",
      onlineGateway: "Stripe Singapore Enterprise (Visa / Master / Amex / PayNow 动态码)",
      eInvoiceName: "新加坡 IRAS 标准 Tax Invoice / InvoiceNow (Peppol)",
      eInvoiceFields: ["买方新加坡企业全称", "ACRA UEN 编号", "新加坡注册账单地址"]
    },
    HK: {
      orgId: 2,
      code: "HK",
      prefix: "HK",
      legalName: "BROCENT CLOUD SERVICE CO., LIMITED",
      localLabel: "香港全球跨境结算中心 · BROCENT CLOUD SERVICE CO., LIMITED",
      regLabel: "HK BR No.: 64102064 · CR No.: 2172298",
      regNo: "BR 64102064 / CR 2172298",
      finosStatus: "FINOS 已核验录入 (Vendor #4320 / CS #62)",
      sealVerified: true,
      sealTypes: "official / contract / finance / hr",
      address: "Workshop E, 3/F, Capital Trade Centre, No. 62 Tsun Yip Street, Kwun Tong, Kowloon, Hong Kong",
      defaultCurrency: "HKD",
      acceptedCurrencies: ["HKD", "USD", "EUR"],
      canActAsHub: true,
      serviceTaxPct: 0.0,
      goodsTaxPct: 0.0,
      taxName: "No Tax (HK 0%)",
      offshoreZeroRatedName: "HK Offshore Commercial Invoice (0% GST/VAT)",
      bankChannel: "HSBC Hong Kong Commercial Banking (HKD / USD / EUR / FPS 转数快)",
      onlineGateway: "Stripe Hong Kong Enterprise (Visa / Master / Amex / FPS 转数快 / Apple Pay)",
      eInvoiceName: "香港正式商业发票 Commercial Invoice & Official Receipt (0% Tax)",
      eInvoiceFields: ["买方法定公司英文/中文全称", "注册或账单地址"]
    },
    IN: {
      orgId: 3,
      code: "IN",
      prefix: "IN",
      legalName: "BROCENT INDIA CLOUD SERVICE PRIVATE LIMITED",
      localLabel: "印度本地主体 · BROCENT INDIA CLOUD SERVICE PRIVATE LIMITED",
      regLabel: "MCA CIN: U72200OR2022PTC039125 (GSTIN 待同步 FINOS)",
      regNo: "U72200OR2022PTC039125",
      finosStatus: "MCA 工商已核验 · FINOS 档案待补录 CIN/GSTIN",
      sealVerified: true,
      sealTypes: "official / contract",
      address: "Flat No- 301, Plot No-1551/2748, Metro Satelite Hanspal, Bhubaneswar, Khordha, Odisha 752101, India",
      defaultCurrency: "INR",
      acceptedCurrencies: ["INR"],
      canActAsHub: false,
      serviceTaxPct: 18.0,
      goodsTaxPct: 18.0,
      taxName: "India GST 18% (IGST 18% / CGST 9%+SGST 9%)",
      bankChannel: "India Domestic Corporate INR Account (NEFT / RTGS / IMPS)",
      onlineGateway: "印度境内 INR 对公转账 / 本地网关 (开票后 24h IRP 锁死)",
      eInvoiceName: "印度 GSTN / IRP 法定电子发票 (带 IRN 哈希与防伪 QR 码)",
      eInvoiceFields: ["买方印度法定全称", "15 位买方 GSTIN 税号", "Place of Supply 邦属代码"]
    },
    CN: {
      orgId: 4,
      code: "CN",
      prefix: "CN",
      legalName: "北京博迅尼科科技有限公司",
      localLabel: "中国大陆主体 · 北京博迅尼科科技有限公司",
      regLabel: "统一社会信用代码: 91110105565788739G",
      regNo: "91110105565788739G",
      finosStatus: "FINOS 已核验录入 (Vendor #3645)",
      sealVerified: true,
      sealTypes: "official / contract / finance / hr",
      address: "北京市朝阳区广渠路8号优士阁A座2511室 (上海行谷园区/致远大厦 · 广州天河运营中心)",
      defaultCurrency: "CNY",
      acceptedCurrencies: ["CNY"],
      canActAsHub: false,
      serviceTaxPct: 6.0,
      goodsTaxPct: 13.0,
      taxName: "中国大陆增值税 (技术服务/云 6% · 硬件设备 13%)",
      bankChannel: "招商银行/境内企业人民币对公基本户 (支持银企直联水单核销)",
      onlineGateway: "境内直连：支付宝企业支付 / 微信支付本土商户 / 企业网银公对公 (物理隔离境外 Stripe)",
      eInvoiceName: "金税四期全面数字化电子发票 (6% / 13% 增值税专用发票或普票)",
      eInvoiceFields: ["买方营业执照企业全称", "18 位统一社会信用代码", "开户行及账号(专票选填)"]
    },
    JP: {
      orgId: 5,
      code: "JP",
      prefix: "JP",
      legalName: "博迅日本株式會社 (Brocent Japan K.K.)",
      localLabel: "日本本地主体 · 博迅日本株式會社",
      regLabel: "法人番号: 1010001214464",
      regNo: "1010001214464",
      finosStatus: "FINOS 已录入法人番号 (CS #2186) · 待同步秋叶原新址",
      sealVerified: true,
      sealTypes: "contract",
      address: "〒110-0016 東京都台東区台東1丁目24番9号 ブライト秋葉原B1F",
      defaultCurrency: "JPY",
      acceptedCurrencies: ["JPY", "USD"],
      canActAsHub: false,
      serviceTaxPct: 10.0,
      goodsTaxPct: 10.0,
      taxName: "日本消费税 10% (Consumption Tax)",
      bankChannel: "日本国内法人银行口座 (銀行振込 JPY Corporate Transfer)",
      onlineGateway: "Stripe Japan / 銀行振込 (Konbini / Furikomi / JCB / Visa)",
      eInvoiceName: "日本適格請求書 (インボイス 10% 消費税明記)",
      eInvoiceFields: ["貴社正式法人名（株式会社前/後置）", "請求書送付先住所"]
    },
    TW: {
      orgId: 6,
      code: "TW",
      prefix: "TW",
      legalName: "台灣博森特資訊技術服務有限公司",
      localLabel: "中国台湾主体 · 台灣博森特資訊技術服務有限公司 (法定登记字号)",
      regLabel: "營業人統一編號: 90224109",
      regNo: "90224109",
      finosStatus: "FINOS 已核验录入 (Vendor #6196)",
      sealVerified: true,
      sealTypes: "official",
      address: "臺北市信義區基隆路一段393號11樓之3 (110058)",
      defaultCurrency: "TWD",
      acceptedCurrencies: ["TWD", "USD"],
      canActAsHub: false,
      serviceTaxPct: 5.0,
      goodsTaxPct: 5.0,
      taxName: "台湾营业税 5% (Business Tax)",
      bankChannel: "台湾本地新台币企业对公账户 (TWD 银行汇款)",
      onlineGateway: "台湾本地对公转账 / 企业信用卡 (付款后凭8位统编开立云端统一发票)",
      eInvoiceName: "台湾财政部 B2B 云端电子统一发票 (5% 三联式)",
      eInvoiceFields: ["买受人公司法定抬头", "8 位营业人统一编号 (统编)", "电子发票接收信箱"]
    },
    MY: {
      orgId: 8,
      code: "MY",
      prefix: "MY",
      legalName: "BROCENT CLOUD SERVICE (MALAYSIA) SDN. BHD.",
      localLabel: "马来西亚主体 · BROCENT CLOUD SERVICE (MALAYSIA) SDN. BHD.",
      regLabel: "SSM Reg No.: 202401039515 (1585362-D)",
      regNo: "202401039515 (1585362-D)",
      finosStatus: "FINOS 已录入 SSM 号 (Vendor #6808) · 待上传电子签章",
      sealVerified: false,
      sealTypes: "待上传至 FINOS Signing Center",
      address: "Level 7, Mercu 2, No. 3, Jalan Bangsar, KL Eco City, 59200 Kuala Lumpur, Malaysia",
      defaultCurrency: "MYR",
      acceptedCurrencies: ["MYR", "USD"],
      canActAsHub: false,
      serviceTaxPct: 8.0,
      goodsTaxPct: 10.0,
      taxName: "马来西亚 SST (服务税 8% · 销售税 10%)",
      bankChannel: "Malaysia Corporate MYR Account (DuitNow / FPX / GIRO)",
      onlineGateway: "Stripe MY / FPX 企业网银 / 对公转账 (MyInvois 72h 锁定期保护)",
      eInvoiceName: "马来西亚内陆税收局 LHDN MyInvois 实时验证电子发票",
      eInvoiceFields: ["买方法定公司全称", "LHDN TIN 纳税识别号", "12 位新 SSM 注册号"]
    },
    PL: {
      orgId: 9,
      code: "PL",
      prefix: "PL",
      legalName: "BROCENT CLOUD SERVICE (POLAND) LLC SP. Z O.O.",
      localLabel: "波兰及欧盟27国枢纽 · BROCENT CLOUD SERVICE (POLAND) LLC SP. Z O.O.",
      regLabel: "EU VAT / NIP: PL5214064537 · KRS: 0001098247 · REGON: 528275604",
      regNo: "PL5214064537 / KRS 0001098247",
      finosStatus: "波兰 KRS 官方核验 · FINOS 档案待补录 NIP 与电子章",
      sealVerified: false,
      sealTypes: "待上传至 FINOS Signing Center",
      address: "ul. Domaniewska 37, lok. 2.43, 02-672 Warszawa, Poland",
      defaultCurrency: "EUR",
      acceptedCurrencies: ["EUR", "USD"],
      canActAsHub: true,
      serviceTaxPct: 23.0,
      goodsTaxPct: 23.0,
      taxName: "Poland VAT 23%",
      offshoreZeroRatedName: "EU Intra-Community Reverse Charge VAT 0% (Art. 196)",
      bankChannel: "European SEPA EUR Corporate Account (IBAN Zero-Fee SEPA Credit Transfer)",
      onlineGateway: "Stripe Europe (SEPA Direct Debit / Corporate Card / Apple Pay)",
      eInvoiceName: "波兰 KSeF 结构化电子发票 / 欧盟 VIES Reverse-Charge Invoice",
      eInvoiceFields: ["欧盟企业法定名称", "欧盟 VIES VAT 税号 (如 DE/FR/NL/PL + 税号)", "注册地址"]
    },
    TH: {
      orgId: 10,
      code: "TH",
      prefix: "TH",
      legalName: "BROCENT CLOUD SERVICE (THAILAND) CO., LTD.",
      localLabel: "泰国本地主体 · BROCENT CLOUD SERVICE (THAILAND) CO., LTD.",
      regLabel: "DBD & Tax ID: 0105567192940",
      regNo: "0105567192940",
      finosStatus: "FINOS 已核验录入 (Vendor #6370) · 待上传电子签章",
      sealVerified: false,
      sealTypes: "待上传至 FINOS Signing Center",
      address: "785/5 Pracha Uthit Rd, Samsen Nok, Huai Khwang, Bangkok 10310, Thailand",
      defaultCurrency: "THB",
      acceptedCurrencies: ["THB", "USD"],
      canActAsHub: false,
      serviceTaxPct: 7.0,
      goodsTaxPct: 7.0,
      taxName: "Thailand VAT 7% (服务费支持 3% WHT 扣税凭证抵减)",
      bankChannel: "Thailand Corporate THB Account (PromptPay B2B / BAHTNET)",
      onlineGateway: "泰国本地对公转账 / PromptPay / 企业卡",
      eInvoiceName: "泰国税务局 RD e-Tax Invoice (7% VAT)",
      eInvoiceFields: ["泰文/英文法定企业全称", "13 位税务登记号", "Head Office (00000) 或 5 位 Branch Code"]
    },
    VN: {
      orgId: 11,
      code: "VN",
      prefix: "VN",
      legalName: "BROCENT CLOUD SERVICE (VIETNAM) CO., LTD.",
      localLabel: "越南本地主体 · BROCENT CLOUD SERVICE (VIETNAM) CO., LTD.",
      regLabel: "企业代码 / 税号 (MST): 0318976727",
      regNo: "0318976727",
      finosStatus: "FINOS 已录入 (#6809 需补前导 0 为 0318976727) · 待上传电子章",
      sealVerified: false,
      sealTypes: "待上传至 FINOS Signing Center",
      address: "46th Floor, Bitexco Financial Tower, No. 2, Hai Trieu Street, Ben Nghe Ward, District 1, Ho Chi Minh City, Vietnam",
      defaultCurrency: "VND",
      acceptedCurrencies: ["VND", "USD"],
      canActAsHub: false,
      serviceTaxPct: 8.0,
      goodsTaxPct: 10.0,
      taxName: "Vietnam VAT (技术服务优惠 8% · 标准硬件 10%)",
      bankChannel: "Vietnam Corporate VND Account (NAPAS 247 / Domestic Wire)",
      onlineGateway: "越南境内对公越南盾转账 (开具 GDT 官方防伪码电子红票)",
      eInvoiceName: "越南税务总局 GDT Hóa đơn GTGT 法定电子增值税红票",
      eInvoiceFields: ["越南文营业执照法定全称", "10/13 位税号 (Mã số thuế)", "法定越南文注册地址"]
    },
    US: {
      orgId: 12,
      code: "US",
      prefix: "US",
      legalName: "BROCENT CLOUD SERVICE (USA) LLC",
      localLabel: "美国本地主体 · BROCENT CLOUD SERVICE (USA) LLC",
      regLabel: "Delaware LLC (EIN / State File No. 待财务同步 FINOS)",
      regNo: "FINOS 待补录 EIN (W-9)",
      finosStatus: "FINOS 已建签约主体 (Org #12) · 待统一官网名 Brocent Americas Inc. 及 EIN",
      sealVerified: false,
      sealTypes: "待上传至 FINOS Signing Center",
      address: "Delaware Registered Entity · USCA Service Coordination Center (FINOS 待补录街道)",
      defaultCurrency: "USD",
      acceptedCurrencies: ["USD"],
      canActAsHub: true,
      serviceTaxPct: 0.0,
      goodsTaxPct: 8.0,
      taxName: "US State Sales Tax (远程服务免税 0% · 硬件按州 NEXUS 如 NY 8% / CA 7.25%)",
      offshoreZeroRatedName: "US Commercial Invoice (0% Export Tax)",
      bankChannel: "US Domestic Corporate USD Account (ACH Direct Debit / Fedwire)",
      onlineGateway: "Stripe US Enterprise (ACH Direct Debit 封顶 $5 手续费 / 企业信用卡)",
      eInvoiceName: "美国标准 Commercial Tax Invoice (支持附 W-9 表格)",
      eInvoiceFields: ["Company Legal Name", "Billing Street, State & ZIP", "Resale Exemption Cert (选填)"]
    }
  };

  /* 2. Country Cross-Border Friction, Withholding Tax (WHT) & Trapped Hardware VAT Matrix */
  const COUNTRY_TAX_RULES = {
    CN: { localEntity: "CN", defaultHub: "HK", goodsVat: 13.0, serviceVat: 6.0, crossBorderWht: 6.0, icFxBuffer: 2.0, strictRingfence: true },
    HK: { localEntity: "HK", defaultHub: "HK", goodsVat: 0.0, serviceVat: 0.0, crossBorderWht: 0.0, icFxBuffer: 0.0, strictRingfence: false },
    SG: { localEntity: "SG", defaultHub: "HK", goodsVat: 9.0, serviceVat: 9.0, crossBorderWht: 0.0, icFxBuffer: 1.5, strictRingfence: false },
    TW: { localEntity: "TW", defaultHub: "HK", goodsVat: 5.0, serviceVat: 5.0, crossBorderWht: 20.0, icFxBuffer: 2.0, strictRingfence: false },
    JP: { localEntity: "JP", defaultHub: "HK", goodsVat: 10.0, serviceVat: 10.0, crossBorderWht: 0.0, icFxBuffer: 1.5, strictRingfence: false },
    MY: { localEntity: "MY", defaultHub: "SG", goodsVat: 10.0, serviceVat: 8.0, crossBorderWht: 10.0, icFxBuffer: 2.0, strictRingfence: false },
    TH: { localEntity: "TH", defaultHub: "SG", goodsVat: 7.0, serviceVat: 7.0, crossBorderWht: 15.0, icFxBuffer: 2.0, strictRingfence: false },
    VN: { localEntity: "VN", defaultHub: "HK", goodsVat: 10.0, serviceVat: 8.0, crossBorderWht: 10.0, icFxBuffer: 2.0, strictRingfence: false },
    IN: { localEntity: "IN", defaultHub: "SG", goodsVat: 18.0, serviceVat: 18.0, crossBorderWht: 10.0, icFxBuffer: 2.5, strictRingfence: true },
    PL: { localEntity: "PL", defaultHub: "PL", goodsVat: 23.0, serviceVat: 23.0, crossBorderWht: 0.0, icFxBuffer: 1.5, strictRingfence: false },
    US: { localEntity: "US", defaultHub: "HK", goodsVat: 8.0, serviceVat: 0.0, crossBorderWht: 0.0, icFxBuffer: 1.0, strictRingfence: false },
    /* Sample Partner Countries among remaining 131 countries */
    DE: { localEntity: null, defaultHub: "PL", goodsVat: 19.0, serviceVat: 19.0, crossBorderWht: 0.0, icFxBuffer: 1.5, strictRingfence: false },
    FR: { localEntity: null, defaultHub: "PL", goodsVat: 20.0, serviceVat: 20.0, crossBorderWht: 0.0, icFxBuffer: 1.5, strictRingfence: false },
    NL: { localEntity: null, defaultHub: "PL", goodsVat: 21.0, serviceVat: 21.0, crossBorderWht: 0.0, icFxBuffer: 1.5, strictRingfence: false },
    GB: { localEntity: null, defaultHub: "HK", goodsVat: 20.0, serviceVat: 20.0, crossBorderWht: 0.0, icFxBuffer: 1.5, strictRingfence: false },
    AU: { localEntity: null, defaultHub: "SG", goodsVat: 10.0, serviceVat: 10.0, crossBorderWht: 0.0, icFxBuffer: 1.5, strictRingfence: false },
    AE: { localEntity: null, defaultHub: "SG", goodsVat: 5.0, serviceVat: 5.0, crossBorderWht: 0.0, icFxBuffer: 1.5, strictRingfence: false },
    KR: { localEntity: null, defaultHub: "HK", goodsVat: 10.0, serviceVat: 10.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    ID: { localEntity: null, defaultHub: "SG", goodsVat: 11.0, serviceVat: 11.0, crossBorderWht: 10.0, icFxBuffer: 2.5, strictRingfence: false },
    PH: { localEntity: null, defaultHub: "SG", goodsVat: 12.0, serviceVat: 12.0, crossBorderWht: 25.0, icFxBuffer: 2.5, strictRingfence: false },
    MX: { localEntity: null, defaultHub: "HK", goodsVat: 16.0, serviceVat: 16.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false }
  };

  function getCountryRule(iso2, continent) {
    if (COUNTRY_TAX_RULES[iso2]) return COUNTRY_TAX_RULES[iso2];
    if (EU27.has(iso2)) {
      return { localEntity: null, defaultHub: "PL", goodsVat: 21.0, serviceVat: 21.0, crossBorderWht: 0.0, icFxBuffer: 1.5, strictRingfence: false };
    }
    const defaultHub = continent === "europe" ? "PL" : continent === "americas" ? "HK" : "SG";
    return { localEntity: null, defaultHub, goodsVat: 10.0, serviceVat: 10.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false };
  }

  /**
   * Evaluate the deterministic 6-Mode Global Transaction & Tax Engine
   * @param {Object} opts
   *   buyerCountryId: ISO2 of buyer paying entity
   *   deliveryCountryId: ISO2 of actual delivery site
   *   deliveryContinent: continent string
   *   contractPreference: 'local_tax_invoice' | 'offshore_hub'
   *   needLocalTaxInvoice: boolean (strict fapiao / local VAT credit lock)
   *   hasValidEuVat: boolean
   *   serviceSubtotal: numeric subtotal of Cloud + Remote + Onsite services in display currency
   *   hardwareSubtotal: numeric subtotal of Physical Hardware in display currency
   *   hasHardware: boolean (including RFQ hardware)
   *   hasOnsite: boolean
   */
  function evaluateTransaction(opts) {
    const buyerIso = opts.buyerCountryId || opts.deliveryCountryId || "HK";
    const delivIso = opts.deliveryCountryId || "HK";
    const delivRule = getCountryRule(delivIso, opts.deliveryContinent);
    const buyerRule = getCountryRule(buyerIso, opts.deliveryContinent);

    let modeCode = "T1";
    let modeTitle = "T1 · 本国对本国标准含税闭环";
    let sellingEntityCode = delivRule.localEntity || delivRule.defaultHub;
    let outputServiceTaxPct = 0;
    let outputGoodsTaxPct = 0;
    let hwCrossBorderUpliftPct = 0;
    let whtGrossUpAlertPct = 0;
    let warnings = [];
    let benefits = [];
    let canSwitchToOffshore = false;
    let canSplitHwToLocal = false;

    const localDelivEntity = delivRule.localEntity ? ENTITIES[delivRule.localEntity] : null;
    const localBuyerEntity = buyerRule.localEntity ? ENTITIES[buyerRule.localEntity] : null;

    /* Check if offshore option exists for this buyer/delivery */
    if (delivIso !== "HK" && (localDelivEntity || localBuyerEntity)) {
      canSwitchToOffshore = true;
    }

    /* CASE A: Buyer explicitly requires local statutory deductible tax invoice (Fapiao / Red Invoice / GST Credit) */
    if (opts.needLocalTaxInvoice && localDelivEntity && buyerIso === delivIso) {
      sellingEntityCode = localDelivEntity.code;
      modeCode = delivRule.strictRingfence ? "T6" : "T1";
      modeTitle = delivRule.strictRingfence
        ? `T6 · 法定强监管三流合一硬锁 (${localDelivEntity.code} 本地签约+收款+税票)`
        : `T1 · 本国对本国标准含税闭环 (${localDelivEntity.code} 本地主体)`;
      outputServiceTaxPct = localDelivEntity.serviceTaxPct;
      outputGoodsTaxPct = localDelivEntity.goodsTaxPct;
      benefits.push(`付款核销后可在 FINOS 门户自助申领【${localDelivEntity.eInvoiceName}】，进项税 100% 合规抵扣`);
      if (opts.hasHardware) {
        benefits.push(`硬件由 ${localDelivEntity.legalName} 本地含税采购并平进平出抵扣进项税，0 跨境溢价损耗`);
      }
    }
    /* CASE B: Intra-EU 26 countries routed via Poland Hub (PL5214064537) */
    else if (EU27.has(buyerIso) && buyerIso !== "PL" && (opts.contractPreference === "offshore_hub" || !localBuyerEntity)) {
      sellingEntityCode = "PL";
      modeCode = "T3";
      modeTitle = "T3 · 欧盟27国统一枢纽反向征收闭环 (波兰主体 PL5214064537)";
      if (opts.hasValidEuVat !== false) {
        outputServiceTaxPct = 0.0;
        outputGoodsTaxPct = 0.0;
        benefits.push("适用欧盟指令 Art. 196 Intra-EU B2B Reverse Charge：0% 现金增值税，SEPA 欧元公对公零汇损");
      } else {
        outputServiceTaxPct = 23.0;
        outputGoodsTaxPct = 23.0;
        warnings.push("未填写有效欧盟 VIES VAT 税号，按欧盟税法默认计收 23% 波兰 VAT（补充税号立减为 0%）");
      }
    }
    /* CASE C: Domestic Local-to-Local selected (when buyer == delivery == one of 11 Brocent entity countries) */
    else if (opts.contractPreference !== "offshore_hub" && localDelivEntity && buyerIso === delivIso) {
      sellingEntityCode = localDelivEntity.code;
      modeCode = "T1";
      modeTitle = `T1 · 本国对本国标准闭环 (${localDelivEntity.code} 本地签约主体)`;
      outputServiceTaxPct = localDelivEntity.serviceTaxPct;
      outputGoodsTaxPct = localDelivEntity.goodsTaxPct;
      benefits.push(`由本地法人 ${localDelivEntity.legalName} 签约收款，付款后可在门户自助申请本地法定电子税票`);
      if (delivIso === "SG" && !opts.hasHardware) {
        benefits.push("提示：若贵司无需新加坡本地 GST 抵扣发票，可点选右侧【切换香港主体跨境签约】合法免除 9% SG GST");
      }
    }
    /* CASE D: Offshore Hub Contracting (HK #2 or SG #1) — covers T2, T4, and T5! */
    else {
      /* Important rule: If Buyer is in Singapore and wants 0% GST, MUST use HK (#2), NOT SG (#1)! */
      if (buyerIso === "SG") {
        sellingEntityCode = "HK";
      } else if (EU27.has(buyerIso) && buyerIso !== "PL") {
        sellingEntityCode = "PL";
      } else {
        sellingEntityCode = delivRule.defaultHub === "SG" && buyerIso !== "SG" ? "SG" : "HK";
      }

      outputServiceTaxPct = 0.0;
      outputGoodsTaxPct = 0.0;

      /* Subcase D1: Delivery is in one of Brocent's 11 subsidiary countries, different from Selling Hub -> T4 vs T2 */
      if (localDelivEntity && localDelivEntity.code !== sellingEntityCode && (opts.hasHardware || opts.hasOnsite)) {
        modeCode = "T4";
        modeTitle = `T4 · 离岸枢纽统签 (${sellingEntityCode}) + 博迅${delivIso}子公司本地履约`;
        if (opts.hasHardware) {
          hwCrossBorderUpliftPct = delivRule.goodsVat + delivRule.icFxBuffer;
          canSplitHwToLocal = true;
          warnings.push(
            `检测到【${sellingEntityCode} 离岸收款 + ${delivIso} 本地采购硬件交付】三角贸易：博迅 ${delivIso} 子公司本地含税购入硬件的 ${delivRule.goodsVat}% 进项税将沉淀无法抵扣，且存在 ${delivRule.icFxBuffer}% 集团跨境资金调拨损耗。系统已按标准规则对硬件行自动计入 +${hwCrossBorderUpliftPct}% 完税落地包干溢价（且锁死不重开 ${delivIso} 本地红票/税票）；您亦可一键切回【${delivIso} 子公司本地直签】立省该溢价并获本地抵扣税票！`
          );
        } else {
          benefits.push(`现场人力服务通过集团内部《Intercompany SLA 转移定价协议》由 ${localDelivEntity.legalName} 合规派单履约`);
        }
      }
      /* Subcase D2: Delivery is in one of the 131 non-entity partner countries -> T5 */
      else if (!localDelivEntity) {
        modeCode = "T5";
        modeTitle = `T5 · 区域枢纽统签 (${sellingEntityCode}) + ${delivIso} 认证伙伴完税交付 (131国无实体网络)`;
        if (opts.hasHardware) {
          hwCrossBorderUpliftPct = delivRule.goodsVat + delivRule.icFxBuffer;
          warnings.push(
            `博迅在 ${delivIso} 暂无本地注册税号（严禁冒充当地海关进口商 IOR）：物理硬件统一由当地认证总代/伙伴按 DDP 完税落地价供货，硬件行自动计入 +${hwCrossBorderUpliftPct}% 当地流转税及清关包干成本。`
          );
        }
        benefits.push(`对客账单适用 ${ENTITIES[sellingEntityCode].offshoreZeroRatedName}，支持客户跨国总部或新加坡/德国区域中心代付 (Regional Payer)`);
      }
      /* Subcase D3: Pure Cloud SaaS or Remote Technical Service billed from HK/SG Offshore Hub -> T2 */
      else {
        modeCode = "T2";
        modeTitle = `T2 · 离岸枢纽跨境纯云/远程服务 0% 免税直签 (${sellingEntityCode} 中心)`;
        benefits.push(
          sellingEntityCode === "HK"
            ? `由香港主体 BROCENT CLOUD SERVICE CO., LIMITED (BR 64102064) 跨境直签，法定 0% 增值税/GST（对比本地含税签约立省 ${buyerRule.serviceVat}% 现金流税负）`
            : `由新加坡总部按《GST Act s21(3)》国际服务出口零税率 (0% Zero-Rated) 开具正式英文账单`
        );
      }

      /* Check Cross-Border Service Withholding Tax (WHT) from Buyer Country -> MSA Clause 7.3 Protection */
      if (buyerIso !== sellingEntityCode && buyerRule.crossBorderWht > 0 && opts.serviceSubtotal > 0) {
        whtGrossUpAlertPct = buyerRule.crossBorderWht;
        warnings.push(
          `跨境预提税 (WHT) 合规预警：${buyerIso} 税法对向境外支付技术服务费课征约 ${buyerRule.crossBorderWht}% 预提税/FCT。依博迅《MSA 第 7.3 条》报价为不含预提税净额（若银行扣缴须由买方 Gross-Up 补足，确保博迅实收 100%）；${localBuyerEntity ? `强烈建议切回【${localBuyerEntity.code} 本地主体直签】彻底免除跨境预提税！` : ""}`
        );
      }
    }

    const entity = ENTITIES[sellingEntityCode] || ENTITIES.HK;
    const serviceTaxAmt = (opts.serviceSubtotal || 0) * (outputServiceTaxPct / 100);
    const hwUpliftAmt = (opts.hardwareSubtotal || 0) * (hwCrossBorderUpliftPct / 100);
    const goodsTaxAmt = ((opts.hardwareSubtotal || 0) + hwUpliftAmt) * (outputGoodsTaxPct / 100);
    const totalTaxAmt = serviceTaxAmt + goodsTaxAmt;
    const grandTotal = (opts.serviceSubtotal || 0) + (opts.hardwareSubtotal || 0) + hwUpliftAmt + totalTaxAmt;

    return {
      modeCode,
      modeTitle,
      entity,
      buyerIso,
      delivIso,
      localDelivEntity,
      localBuyerEntity,
      outputServiceTaxPct,
      outputGoodsTaxPct,
      hwCrossBorderUpliftPct,
      whtGrossUpAlertPct,
      serviceTaxAmt,
      goodsTaxAmt,
      hwUpliftAmt,
      totalTaxAmt,
      grandTotal,
      canSwitchToOffshore,
      canSplitHwToLocal,
      warnings,
      benefits
    };
  }

  window.BROCENT_ENTITY_TAX_ENGINE = {
    ENTITIES,
    ENTITY_LIST: Object.values(ENTITIES),
    COUNTRY_TAX_RULES,
    EU27,
    getCountryRule,
    evaluateTransaction
  };
})();
