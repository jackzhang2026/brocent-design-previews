/**
 * Brocent Global Contracting Entities & Cross-Border Tax Calculation Engine
 * Declarative configuration covering 11 direct contracting entities and 142 delivery countries.
 */
(function () {
  const EU27 = new Set([
    "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
    "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE"
  ]);

  const ENTITIES = {
    SG: {
      code: "SG",
      prefix: "SG",
      legalName: "BROCENT ASIA CLOUD SERVICE PTE. LTD.",
      localLabel: "新加坡 · BROCENT ASIA CLOUD SERVICE PTE. LTD.",
      regLabel: "ACRA UEN: 201832261R",
      regNo: "201832261R",
      address: "151 Chin Swee Road, #14-05, Manhattan House, Singapore 169876",
      defaultCurrency: "SGD",
      acceptedCurrencies: ["SGD", "USD"],
      canActAsHub: true,
      serviceTaxPct: 9.0,
      goodsTaxPct: 9.0,
      taxName: "新加坡消费税 (GST 9%)",
      offshoreZeroRatedName: "新加坡跨境服务零税率账单 (0% GST)",
      bankChannel: "DBS 新加坡企业账户 (SGD / USD / PayNow UEN 201832261R)",
      onlineGateway: "企业信用卡 / PayNow 扫码支付",
      eInvoiceName: "新加坡税务发票 (Tax Invoice / InvoiceNow)",
      eInvoiceFields: ["企业注册全称", "ACRA UEN 编号", "接收邮箱或账单地址"]
    },
    HK: {
      code: "HK",
      prefix: "HK",
      legalName: "BROCENT CLOUD SERVICE CO., LIMITED",
      localLabel: "中国香港 · BROCENT CLOUD SERVICE CO., LIMITED",
      regLabel: "HK BR No.: 64102064 · CR No.: 2172298",
      regNo: "BR 64102064 / CR 2172298",
      address: "Workshop E, 3/F, Capital Trade Centre, No. 62 Tsun Yip Street, Kwun Tong, Kowloon, Hong Kong",
      defaultCurrency: "HKD",
      acceptedCurrencies: ["HKD", "USD", "EUR", "GBP", "AUD"],
      canActAsHub: true,
      serviceTaxPct: 0.0,
      goodsTaxPct: 0.0,
      taxName: "免征增值税 (0%)",
      offshoreZeroRatedName: "香港正式商业发票 (0% Tax)",
      bankChannel: "汇丰银行香港企业账户 (HKD / USD / EUR / 转数快 FPS)",
      onlineGateway: "企业信用卡 / 转数快 FPS / AlipayHK / WeChat Pay HK",
      eInvoiceName: "香港正式商业发票与收据 (Commercial Invoice)",
      eInvoiceFields: ["企业英文或中文全称", "账单地址", "收票邮箱"]
    },
    IN: {
      code: "IN",
      prefix: "IN",
      legalName: "BROCENT INDIA CLOUD SERVICE PRIVATE LIMITED",
      localLabel: "印度 · BROCENT INDIA CLOUD SERVICE PRIVATE LIMITED",
      regLabel: "MCA CIN: U72200OR2022PTC039125",
      regNo: "U72200OR2022PTC039125",
      address: "Flat No- 301, Plot No-1551/2748, Metro Satelite Hanspal, Bhubaneswar, Khordha, Odisha 752101, India",
      defaultCurrency: "INR",
      acceptedCurrencies: ["INR"],
      canActAsHub: false,
      serviceTaxPct: 18.0,
      goodsTaxPct: 18.0,
      taxName: "印度商品与服务税 (GST 18%)",
      bankChannel: "印度本地卢比对公账户 (NEFT / RTGS / IMPS)",
      onlineGateway: "印度本地企业银行转账",
      eInvoiceName: "印度法定电子税票 (GST E-Invoice)",
      eInvoiceFields: ["企业注册全称", "15 位 GSTIN 税号", "收票邮箱"]
    },
    CN: {
      code: "CN",
      prefix: "CN",
      legalName: "北京博迅尼科科技有限公司",
      localLabel: "中国大陆 · 北京博迅尼科科技有限公司",
      regLabel: "统一社会信用代码: 91110105565788739G",
      regNo: "91110105565788739G",
      address: "北京市朝阳区广渠路8号优士阁A座2511室",
      defaultCurrency: "CNY",
      acceptedCurrencies: ["CNY"],
      canActAsHub: false,
      serviceTaxPct: 6.0,
      goodsTaxPct: 13.0,
      taxName: "中国增值税 (软件与技术服务 6% · 硬件设备 13%)",
      bankChannel: "招商银行人民币对公基本户",
      onlineGateway: "支付宝 / 微信支付 / 企业网银对公转账",
      eInvoiceName: "增值税电子发票（专用发票 / 普通发票）",
      eInvoiceFields: ["企业发票抬头", "18 位统一社会信用代码", "开户银行及账号（专票必填）"]
    },
    JP: {
      code: "JP",
      prefix: "JP",
      legalName: "博迅日本株式会社",
      localLabel: "日本 · 博迅日本株式会社",
      regLabel: "法人番号: 1010001214464",
      regNo: "1010001214464",
      address: "〒110-0016 東京都台東区台東1丁目24番9号 ブライト秋葉原B1F",
      defaultCurrency: "JPY",
      acceptedCurrencies: ["JPY", "USD"],
      canActAsHub: false,
      serviceTaxPct: 10.0,
      goodsTaxPct: 10.0,
      taxName: "日本消费税 (10%)",
      bankChannel: "日本国内法人银行账户 (銀行振込 JPY)",
      onlineGateway: "企业信用卡 / 日本国内银行转账",
      eInvoiceName: "日本适格请求书 (インボイス 10%)",
      eInvoiceFields: ["法人正式名称", "13 位法人番号", "收票邮箱"]
    },
    TW: {
      code: "TW",
      prefix: "TW",
      legalName: "台灣博森特資訊技術服務有限公司",
      localLabel: "中国台湾 · 台灣博森特資訊技術服務有限公司 (Brocent Taiwan)",
      regLabel: "統一編號: 90224109",
      regNo: "90224109",
      address: "臺北市信義區基隆路一段393號11樓之3 (110058)",
      defaultCurrency: "TWD",
      acceptedCurrencies: ["TWD", "USD"],
      canActAsHub: false,
      serviceTaxPct: 5.0,
      goodsTaxPct: 5.0,
      taxName: "营业税 (5%)",
      bankChannel: "台湾本地新台币企业对公账户",
      onlineGateway: "企业信用卡 / 本地银行转账",
      eInvoiceName: "三联式云端电子统一发票 (5%)",
      eInvoiceFields: ["公司发票抬头", "8 位统一编号", "电子发票接收邮箱"]
    },
    MY: {
      code: "MY",
      prefix: "MY",
      legalName: "BROCENT CLOUD SERVICE (MALAYSIA) SDN. BHD.",
      localLabel: "马来西亚 · BROCENT CLOUD SERVICE (MALAYSIA) SDN. BHD.",
      regLabel: "SSM Reg No.: 202401039515 (1585362-D)",
      regNo: "202401039515 (1585362-D)",
      address: "Level 7, Mercu 2, No. 3, Jalan Bangsar, KL Eco City, 59200 Kuala Lumpur, Malaysia",
      defaultCurrency: "MYR",
      acceptedCurrencies: ["MYR", "USD"],
      canActAsHub: false,
      serviceTaxPct: 8.0,
      goodsTaxPct: 10.0,
      taxName: "马来西亚销售与服务税 (服务 8% · 硬件 10%)",
      bankChannel: "马来西亚企业对公账户 (FPX / DuitNow / 银行转账)",
      onlineGateway: "FPX 企业网银 / 企业信用卡",
      eInvoiceName: "马来西亚电子税票 (LHDN MyInvois)",
      eInvoiceFields: ["企业注册全称", "TIN 税号 / SSM 注册号", "收票邮箱"]
    },
    PL: {
      code: "PL",
      prefix: "PL",
      legalName: "BROCENT CLOUD SERVICE (POLAND) LLC SP. Z O.O.",
      localLabel: "波兰及欧盟区 · BROCENT CLOUD SERVICE (POLAND) LLC SP. Z O.O.",
      regLabel: "EU VAT / NIP: PL5214064537 · KRS: 0001098247",
      regNo: "PL5214064537",
      address: "ul. Domaniewska 37, lok. 2.43, 02-672 Warszawa, Poland",
      defaultCurrency: "EUR",
      acceptedCurrencies: ["EUR", "PLN", "USD"],
      canActAsHub: true,
      serviceTaxPct: 23.0,
      goodsTaxPct: 23.0,
      taxName: "波兰增值税 (VAT 23%)",
      offshoreZeroRatedName: "欧盟企业反向征收发票 (0% VAT Reverse Charge)",
      bankChannel: "欧洲 SEPA 欧元企业账户 (IBAN)",
      onlineGateway: "SEPA 企业转账 / 企业信用卡",
      eInvoiceName: "欧盟/波兰电子增值税发票 (KSeF / EU VAT Invoice)",
      eInvoiceFields: ["企业法定名称", "欧盟 VAT 税号 / NIP", "收票邮箱"]
    },
    TH: {
      code: "TH",
      prefix: "TH",
      legalName: "BROCENT CLOUD SERVICE (THAILAND) CO., LTD.",
      localLabel: "泰国 · BROCENT CLOUD SERVICE (THAILAND) CO., LTD.",
      regLabel: "Tax ID: 0105567192940",
      regNo: "0105567192940",
      address: "785/5 Pracha Uthit Rd, Samsen Nok, Huai Khwang, Bangkok 10310, Thailand",
      defaultCurrency: "THB",
      acceptedCurrencies: ["THB", "USD"],
      canActAsHub: false,
      serviceTaxPct: 7.0,
      goodsTaxPct: 7.0,
      taxName: "泰国增值税 (VAT 7%)",
      bankChannel: "泰国本地泰铢企业账户 (PromptPay / 银行转账)",
      onlineGateway: "PromptPay / 企业信用卡 / 本地银行转账",
      eInvoiceName: "泰国电子税务发票 (e-Tax Invoice 7%)",
      eInvoiceFields: ["企业法定全称", "13 位税务登记号", "总公司 (00000) 或分支编号"]
    },
    VN: {
      code: "VN",
      prefix: "VN",
      legalName: "BROCENT CLOUD SERVICE (VIETNAM) CO., LTD.",
      localLabel: "越南 · BROCENT CLOUD SERVICE (VIETNAM) CO., LTD.",
      regLabel: "企业税号 (MST): 0318976727",
      regNo: "0318976727",
      address: "46th Floor, Bitexco Financial Tower, No. 2, Hai Trieu Street, District 1, Ho Chi Minh City, Vietnam",
      defaultCurrency: "VND",
      acceptedCurrencies: ["VND", "USD"],
      canActAsHub: false,
      serviceTaxPct: 8.0,
      goodsTaxPct: 10.0,
      taxName: "越南增值税 (技术服务 8% · 硬件 10%)",
      bankChannel: "越南本地越南盾对公账户 (NAPAS / 银行转账)",
      onlineGateway: "越南本地对公银行转账",
      eInvoiceName: "越南法定电子增值税发票 (Hóa đơn GTGT)",
      eInvoiceFields: ["越南文企业法定名称", "10 位或 13 位税号 (MST)", "注册地址或收票邮箱"]
    },
    US: {
      code: "US",
      prefix: "US",
      legalName: "BROCENT CLOUD SERVICE (USA) LLC",
      localLabel: "美国 · BROCENT CLOUD SERVICE (USA) LLC",
      regLabel: "Delaware Registered LLC",
      regNo: "Delaware LLC",
      address: "United States (Delaware Registered Entity)",
      defaultCurrency: "USD",
      acceptedCurrencies: ["USD"],
      canActAsHub: true,
      serviceTaxPct: 0.0,
      goodsTaxPct: 8.0,
      taxName: "美国销售税 (远程技术服务 0% · 硬件按收货州税率核算)",
      offshoreZeroRatedName: "美国商业发票 (0% Export Tax)",
      bankChannel: "美国企业美元账户 (ACH / Fedwire)",
      onlineGateway: "企业信用卡 / ACH 企业银行扣款",
      eInvoiceName: "美国商业税务发票 (Commercial Tax Invoice)",
      eInvoiceFields: ["企业法定名称", "联邦税号 EIN（选填）", "账单地址或收票邮箱"]
    }
  };

  const COUNTRY_TAX_RULES = {
    CN: { localEntity: "CN", defaultHub: "HK", goodsVat: 13.0, serviceVat: 6.0, crossBorderWht: 6.0, icFxBuffer: 2.0, strictRingfence: true },
    HK: { localEntity: "HK", defaultHub: "HK", goodsVat: 0.0, serviceVat: 0.0, crossBorderWht: 0.0, icFxBuffer: 0.0, strictRingfence: false },
    SG: { localEntity: "SG", defaultHub: "HK", goodsVat: 9.0, serviceVat: 9.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    TW: { localEntity: "TW", defaultHub: "HK", goodsVat: 5.0, serviceVat: 5.0, crossBorderWht: 20.0, icFxBuffer: 2.0, strictRingfence: false },
    JP: { localEntity: "JP", defaultHub: "HK", goodsVat: 10.0, serviceVat: 10.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    MY: { localEntity: "MY", defaultHub: "SG", goodsVat: 10.0, serviceVat: 8.0, crossBorderWht: 10.0, icFxBuffer: 2.0, strictRingfence: false },
    TH: { localEntity: "TH", defaultHub: "SG", goodsVat: 7.0, serviceVat: 7.0, crossBorderWht: 15.0, icFxBuffer: 2.0, strictRingfence: false },
    VN: { localEntity: "VN", defaultHub: "HK", goodsVat: 10.0, serviceVat: 8.0, crossBorderWht: 10.0, icFxBuffer: 2.0, strictRingfence: false },
    IN: { localEntity: "IN", defaultHub: "SG", goodsVat: 18.0, serviceVat: 18.0, crossBorderWht: 10.0, icFxBuffer: 2.0, strictRingfence: true },
    PL: { localEntity: "PL", defaultHub: "PL", goodsVat: 23.0, serviceVat: 23.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    US: { localEntity: "US", defaultHub: "HK", goodsVat: 8.0, serviceVat: 0.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    DE: { localEntity: null, defaultHub: "PL", goodsVat: 19.0, serviceVat: 19.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    FR: { localEntity: null, defaultHub: "PL", goodsVat: 20.0, serviceVat: 20.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    NL: { localEntity: null, defaultHub: "PL", goodsVat: 21.0, serviceVat: 21.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    GB: { localEntity: null, defaultHub: "HK", goodsVat: 20.0, serviceVat: 20.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    AU: { localEntity: null, defaultHub: "SG", goodsVat: 10.0, serviceVat: 10.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    NZ: { localEntity: null, defaultHub: "SG", goodsVat: 15.0, serviceVat: 15.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    AE: { localEntity: null, defaultHub: "SG", goodsVat: 5.0, serviceVat: 5.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    SA: { localEntity: null, defaultHub: "SG", goodsVat: 15.0, serviceVat: 15.0, crossBorderWht: 5.0, icFxBuffer: 2.0, strictRingfence: false },
    KR: { localEntity: null, defaultHub: "HK", goodsVat: 10.0, serviceVat: 10.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    MO: { localEntity: null, defaultHub: "HK", goodsVat: 0.0, serviceVat: 0.0, crossBorderWht: 0.0, icFxBuffer: 0.0, strictRingfence: false },
    ID: { localEntity: null, defaultHub: "SG", goodsVat: 11.0, serviceVat: 11.0, crossBorderWht: 10.0, icFxBuffer: 2.0, strictRingfence: false },
    PH: { localEntity: null, defaultHub: "SG", goodsVat: 12.0, serviceVat: 12.0, crossBorderWht: 25.0, icFxBuffer: 2.0, strictRingfence: false },
    CA: { localEntity: null, defaultHub: "US", goodsVat: 5.0, serviceVat: 5.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    MX: { localEntity: null, defaultHub: "HK", goodsVat: 16.0, serviceVat: 16.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false },
    BR: { localEntity: null, defaultHub: "HK", goodsVat: 17.0, serviceVat: 17.0, crossBorderWht: 15.0, icFxBuffer: 2.0, strictRingfence: false }
  };

  function getCountryRule(iso2, continent) {
    if (COUNTRY_TAX_RULES[iso2]) return COUNTRY_TAX_RULES[iso2];
    if (EU27.has(iso2)) {
      return { localEntity: null, defaultHub: "PL", goodsVat: 21.0, serviceVat: 21.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false };
    }
    const defaultHub = (continent === "europe" || continent === "americas") ? "HK" : "SG";
    return { localEntity: null, defaultHub, goodsVat: 10.0, serviceVat: 10.0, crossBorderWht: 0.0, icFxBuffer: 2.0, strictRingfence: false };
  }

  function evaluateTransaction(opts) {
    const buyerIso = (opts.buyerCountryId || opts.deliveryCountryId || "HK").toUpperCase();
    const delivIso = (opts.deliveryCountryId || "HK").toUpperCase();
    const delivRule = getCountryRule(delivIso, opts.deliveryContinent);
    const buyerRule = getCountryRule(buyerIso, opts.deliveryContinent);

    let taxMode = "local_standard";
    let modeTitle = "本地公司签约与开票";
    let sellingEntityCode = delivRule.localEntity || delivRule.defaultHub;
    let outputServiceTaxPct = 0;
    let outputGoodsTaxPct = 0;
    let hwCrossBorderUpliftPct = 0;
    let whtGrossUpAlertPct = 0;
    let warnings = [];
    let benefits = [];
    let canSplitHwToLocal = false;

    const localDelivEntity = delivRule.localEntity ? ENTITIES[delivRule.localEntity] : null;
    const localBuyerEntity = buyerRule.localEntity ? ENTITIES[buyerRule.localEntity] : null;

    const isDomesticRingfenced = Boolean(
      buyerIso === delivIso && delivRule.strictRingfence && localDelivEntity
    );
    const canSwitchToOffshore = Boolean(
      !isDomesticRingfenced && delivIso !== "HK" && (localDelivEntity || localBuyerEntity)
    );
    const isIntraEu = EU27.has(buyerIso) && EU27.has(delivIso) && buyerIso !== "PL";

    if (isDomesticRingfenced && localDelivEntity) {
      sellingEntityCode = localDelivEntity.code;
      taxMode = "statutory_local";
      modeTitle = "本地法定主体含税签约";
      outputServiceTaxPct = localDelivEntity.serviceTaxPct;
      outputGoodsTaxPct = localDelivEntity.goodsTaxPct;
      benefits.push(`依据当地税务与结算合规要求，由 ${localDelivEntity.legalName} 本币含税签约，付款后可在线申请【${localDelivEntity.eInvoiceName}】。`);
    } else if (opts.needLocalTaxInvoice && localDelivEntity && buyerIso === delivIso) {
      sellingEntityCode = localDelivEntity.code;
      taxMode = delivRule.strictRingfence ? "statutory_local" : "local_standard";
      modeTitle = "本地公司签约（含本地法定税票）";
      outputServiceTaxPct = localDelivEntity.serviceTaxPct;
      outputGoodsTaxPct = localDelivEntity.goodsTaxPct;
      benefits.push(`付款完成后可在线申请【${localDelivEntity.eInvoiceName}】。`);
    } else if (isIntraEu && (opts.contractPreference === "offshore_hub" || !localBuyerEntity)) {
      sellingEntityCode = "PL";
      taxMode = "eu_reverse_charge";
      modeTitle = "欧盟跨境结算（波兰主体签约）";
      if (opts.hasValidEuVat === true) {
        outputServiceTaxPct = 0.0;
        outputGoodsTaxPct = 0.0;
        benefits.push("凭有效欧盟企业 VIES VAT 税号适用 0% 反向征收（Intra-EU Reverse Charge）。");
      } else {
        outputServiceTaxPct = 23.0;
        outputGoodsTaxPct = 23.0;
        warnings.push("未提供有效欧盟 VIES VAT 税号时需按 23% 计收增值税；补充有效欧盟税号后可减免为 0%。");
      }
    } else if (opts.contractPreference !== "offshore_hub" && localDelivEntity && buyerIso === delivIso) {
      sellingEntityCode = localDelivEntity.code;
      taxMode = "local_standard";
      modeTitle = "本地公司签约与开票";
      outputServiceTaxPct = localDelivEntity.serviceTaxPct;
      outputGoodsTaxPct = localDelivEntity.goodsTaxPct;
      benefits.push(`由 ${localDelivEntity.legalName} 本地签约收款，付款后可在线申请本地电子税票。`);
      if (delivIso === "SG" && !opts.hasHardware) {
        benefits.push("如无需新加坡本地 GST 发票，可切换为跨境结算免收 9% GST。");
      }
    } else {
      if (buyerIso === "SG") {
        sellingEntityCode = "HK";
      } else if (isIntraEu) {
        sellingEntityCode = "PL";
      } else if (delivRule.defaultHub && delivRule.defaultHub !== buyerIso) {
        sellingEntityCode = delivRule.defaultHub;
      } else {
        sellingEntityCode = "HK";
      }

      outputServiceTaxPct = 0.0;
      outputGoodsTaxPct = 0.0;

      if (localDelivEntity && localDelivEntity.code !== sellingEntityCode && (opts.hasHardware || opts.hasOnsite)) {
        taxMode = "crossborder_hardware_local";
        modeTitle = "跨境签约 + 当地交付";
        if (opts.hasHardware) {
          hwCrossBorderUpliftPct = delivRule.goodsVat + delivRule.icFxBuffer;
          canSplitHwToLocal = true;
          warnings.push(
            `跨境结算包含硬件当地采购税费调整（+${hwCrossBorderUpliftPct}%），且仅开具商业发票。如需当地税务发票并免除该项费用，可切换为当地公司签约。`
          );
        } else {
          benefits.push("跨境统一结算，现场服务由博迅当地团队执行交付。");
        }
      } else if (!localDelivEntity) {
        taxMode = "partner_market_delivery";
        modeTitle = "跨境签约 + 当地完税配送";
        if (opts.hasHardware) {
          hwCrossBorderUpliftPct = delivRule.goodsVat + delivRule.icFxBuffer;
          warnings.push(
            `硬件按交付地完税价格配送（含当地流转税与跨境结算调整 +${hwCrossBorderUpliftPct}%），无需贵司另行办理进口手续。`
          );
        }
        benefits.push(`开具 ${ENTITIES[sellingEntityCode].offshoreZeroRatedName || "正式商业发票"}，支持企业总部或区域中心统一结算。`);
      } else {
        taxMode = "crossborder_zero";
        modeTitle = "跨境结算（0% 税率）";
        benefits.push(`由 ${ENTITIES[sellingEntityCode].legalName} 跨境签约，适用 0% 销项税并开具正式商业发票。`);
      }

      if (buyerIso !== sellingEntityCode && buyerRule.crossBorderWht > 0 && opts.serviceSubtotal > 0) {
        whtGrossUpAlertPct = buyerRule.crossBorderWht;
        warnings.push(
          `跨境支付技术服务费可能涉及付款地银行约 ${whtGrossUpAlertPct}% 代扣预提税（订单金额为不含代扣税净额）${localBuyerEntity ? "；建议选择当地公司签约以简化税务手续。" : "。"}`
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
      taxMode,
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
      isDomesticRingfenced,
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
