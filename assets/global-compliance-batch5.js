// Lightweight Batch 5 Metadata (35 KB) — Full text lazy-loaded from ./assets/shards/compliance-{tw,vn,uk,eu,us}.js
(function () {
  const STATS = {"IRP-TW-001":{"chapters":17,"wordCount":18709},"PB-TW-001":{"chapters":13,"wordCount":9828},"PB-TW-002":{"chapters":12,"wordCount":8377},"PB-TW-003":{"chapters":13,"wordCount":9391},"DISC-TW-001":{"chapters":10,"wordCount":5510},"COMP-TW-001":{"chapters":6,"wordCount":3864},"TTX-TW-001":{"chapters":6,"wordCount":6412},"IRP-UK-001":{"chapters":17,"wordCount":6957},"PB-UK-001":{"chapters":13,"wordCount":3421},"PB-UK-002":{"chapters":12,"wordCount":2822},"PB-UK-003":{"chapters":13,"wordCount":3481},"DISC-UK-001":{"chapters":10,"wordCount":1892},"COMP-UK-001":{"chapters":6,"wordCount":1448},"TTX-UK-001":{"chapters":6,"wordCount":2052},"IRP-EU-001":{"chapters":17,"wordCount":7188},"PB-EU-001":{"chapters":13,"wordCount":3484},"PB-EU-002":{"chapters":12,"wordCount":2916},"PB-EU-003":{"chapters":13,"wordCount":3614},"DISC-EU-001":{"chapters":10,"wordCount":2075},"COMP-EU-001":{"chapters":6,"wordCount":1510},"TTX-EU-001":{"chapters":6,"wordCount":2223},"IRP-VN-001":{"chapters":17,"wordCount":6960},"PB-VN-001":{"chapters":13,"wordCount":3435},"PB-VN-002":{"chapters":12,"wordCount":2917},"PB-VN-003":{"chapters":13,"wordCount":3522},"DISC-VN-001":{"chapters":10,"wordCount":2000},"COMP-VN-001":{"chapters":6,"wordCount":1342},"TTX-VN-001":{"chapters":6,"wordCount":2171},"IRP-US-001":{"chapters":17,"wordCount":7032},"PB-US-001":{"chapters":13,"wordCount":3466},"PB-US-002":{"chapters":12,"wordCount":2839},"PB-US-003":{"chapters":13,"wordCount":3529},"DISC-US-001":{"chapters":10,"wordCount":2025},"COMP-US-001":{"chapters":6,"wordCount":1444},"TTX-US-001":{"chapters":6,"wordCount":2168}};

  function pick(lang, tw, cn, en, ja) {
    return lang === 'en' ? en : (lang === 'zh' ? cn : (lang === 'ja' ? ja : tw));
  }

  const BANNERS = {
    tw: (l) => ({
      crumb: pick(l, '台灣銀行業合規套件（7 份）', '台湾银行业合规套件（7 份）', 'Taiwan Banking Compliance Suite (7 Docs)', '台湾 銀行業コンプライアンス套件（7文書）'),
      suiteNav: pick(l, '切換台灣全套 7 份文件', '切换台湾全套 7 份文档', 'Switch Among 7 Taiwan Docs', '台湾版7文書を切替'),
      title: pick(l, '台灣銀行業資安事件應變與合規套件（金管會・資安法・新版個資法）', '台湾银行业资安事件应变与合规套件（金管会・资安法・新版个资法）', 'Taiwan Banking IR & Compliance Suite (FSC · CSMA · PDPA)', '台湾銀行業 インシデント対応・規制準拠パック（FSC・資安法・PDPA）'),
      date: 'v1.1 · 99/100',
      tier: pick(l, '繁體中文官方原版（簡中站附 OpenCC 簡體全文）', '简体中文 OpenCC 全文（繁體原版同步）', 'Official Traditional Chinese (EN Guide)', '繁体字中国語公式原典（日本語ガイド）'),
      desc: pick(l, '完整對齊金管會銀行局 30 分鐘重大偶發通報、資通安全管理法 1 小時初報／36 小時復原、新版個資法 72 小時通報與 F-ISAC 情資通報規範。', '完整对齐金管会银行局 30 分钟重大偶发通报、资通安全管理法 1 小时初报／36 小时复原、新版个资法 72 小时通报与 F-ISAC 情资通报规范。', 'Aligned with Taiwan FSC Banking Bureau 30-min major incident reporting, Cyber Security Management Act (1h/36h), amended PDPA 72h breach notice, and F-ISAC rules.', '台湾金管会（FSC）30分初報、資通安全管理法（1時間/36時間）、改正PDPA（72時間）およびF-ISAC報告要件に完全準拠。'),
      url: '/resources/compliance-library/taiwan/',
      clocks: [
        { reg: 'FSC Banking Bureau', val: pick(l, '30 分鐘內', '30 分钟内', 'Within 30 mins', '30分以内'), desc: pick(l, '重大偶發事件電話初報', '重大偶发事件电话初报', 'Major incident initial notice', '重大偶発事案の初回報告') },
        { reg: 'CSMA 資安法', val: pick(l, '1 小時內', '1 小时内', 'Within 1 hour', '1時間以内'), desc: pick(l, '知悉資安事件初報', '知悉资安事件初报', 'Cyber incident initial report', 'サイバー事案初報') },
        { reg: 'CSMA L3/L4', val: pick(l, '36 小時內', '36 小时内', 'Within 36 hours', '36時間以内'), desc: pick(l, '損害控制與復原通報', '损害控制与复原通报', 'Containment & recovery', '封じ込め・復旧報告') },
        { reg: 'PDPA 個資法', val: pick(l, '72 小時內', '72 小时内', 'Within 72 hours', '72時間以内'), desc: pick(l, '新版個資外洩法定通報', '新版个资外泄法定通报', 'Amended PDPA breach notice', '改正PDPA漏洩通知') }
      ]
    }),
    uk: (l) => ({
      crumb: pick(l, '英國銀行業合規套件（7 份）', '英国银行业合规套件（7 份）', 'UK Banking Compliance Suite (7 Docs)', '英国 銀行業コンプライアンス套件（7文書）'),
      suiteNav: pick(l, '切換英國全套 7 份文件', '切换英国全套 7 份文档', 'Switch Among 7 UK Docs', '英国版7文書を切替'),
      title: pick(l, '英國銀行業營運韌性與事件應變套件（PRA/FCA・CBEST・SM&CR・UK GDPR）', '英国银行业运营韧性与事件应变套件（PRA/FCA・CBEST・SM&CR・UK GDPR）', 'UK Banking Operational Resilience & IR Suite (PRA/FCA · CBEST · UK GDPR)', '英国銀行業 運用レジリエンス・IRパック（PRA/FCA・CBEST・UK GDPR）'),
      date: 'v1.1 · 99/100',
      tier: pick(l, '英文官方原版（中文頁採方案 A 純淨導讀）', '英文官方原版（中文页采方案 A 纯净导读）', '100% Unabridged Official English', '英語公式原典（日本語ガイド）'),
      desc: pick(l, '完整對齊 PRA/FCA Operational Resilience（PS7/26 & PS26/2）、CBEST 威脅導向測試、SM&CR 高管問責制、NCSC CAF 及 ICO UK GDPR 72 小時通報要求。', '完整对齐 PRA/FCA Operational Resilience（PS7/26 & PS26/2）、CBEST 威胁导向测试、SM&CR 高管问责制、NCSC CAF 及 ICO UK GDPR 72 小时通报要求。', 'Aligned with PRA/FCA Operational Resilience (PS7/26 & PS26/2), CBEST threat-led testing, SM&CR senior manager accountability, NCSC CAF, and ICO UK GDPR 72h reporting.', '英国PRA/FCA運用レジリエンス（PS7/26・PS26/2）、CBEST、SM&CR役員責任、NCSC CAFおよびICO UK GDPR（72時間）に準拠。'),
      url: '/resources/compliance-library/united-kingdom/',
      clocks: [
        { reg: 'PRA / FCA', val: pick(l, '即時／無不當延遲', '即时／无不当延迟', 'Immediate / Without Delay', '即時・遅滞なく'), desc: pick(l, '重要業務服務中斷初報', '重要业务服务中断初报', 'IBS impact tolerance breach', '重要業務サービス許容値超過') },
        { reg: 'ICO UK GDPR', val: pick(l, '72 小時內', '72 小时内', 'Within 72 hours', '72時間以内'), desc: pick(l, '個資外洩監管通報', '个资外泄监管通报', 'Personal data breach notice', '個人データ侵害報告') },
        { reg: 'NCSC / Action Fraud', val: pick(l, '24 小時內', '24 小时内', 'Within 24 hours', '24時間以内'), desc: pick(l, '重大勒索／網攻通報', '重大勒索／网攻通报', 'Major ransomware / cyber report', '重大ランサムウェア報告') },
        { reg: 'PRA / FCA Final', val: pick(l, '30 天內', '30 天内', 'Within 30 days', '30日以内'), desc: pick(l, '完整根因與 SM&CR 簽核', '完整根因与 SM&CR 签核', 'Full RCA & SMF24 sign-off', '根本原因分析・SMF24承認') }
      ]
    }),
    eu: (l) => ({
      crumb: pick(l, '歐盟 DORA 合規套件（7 份）', '欧盟 DORA 合规套件（7 份）', 'EU DORA Compliance Suite (7 Docs)', 'EU DORA コンプライアンス套件（7文書）'),
      suiteNav: pick(l, '切換歐盟全套 7 份文件', '切换欧盟全套 7 份文档', 'Switch Among 7 EU Docs', 'EU版7文書を切替'),
      title: pick(l, '歐盟銀行業數碼營運韌性套件（EU DORA・TLPT・NIS2・GDPR・EBA/ECB SSM）', '欧盟银行业数字运营韧性套件（EU DORA・TLPT・NIS2・GDPR・EBA/ECB SSM）', 'EU Banking Digital Operational Resilience Suite (DORA · NIS2 · GDPR)', 'EU銀行業 デジタル運用レジリエンスパック（DORA・NIS2・GDPR）'),
      date: 'v1.1 · 99/100',
      tier: pick(l, '英文官方原版（中文頁採方案 A 純淨導讀）', '英文官方原版（中文页采方案 A 纯净导读）', '100% Unabridged Official English', '英語公式原典（日本語ガイド）'),
      desc: pick(l, '嚴格對齊歐盟 DORA（4 小時初報／24 小時上限／72 小時中期／1 個月最終報告）、TIBER-EU TLPT 演練、NIS2、EU GDPR 72 小時及 EBA/ECB SSM 監管標準。', '严格对齐欧盟 DORA（4 小时初报／24 小时上限／72 小时中期／1 个月最终报告）、TIBER-EU TLPT 演练、NIS2、EU GDPR 72 小时及 EBA/ECB SSM 监管标准。', 'Strictly aligned with EU DORA (4h initial / 24h cap / 72h intermediate / 1m final), TIBER-EU TLPT, NIS2, EU GDPR 72h breach notification, and EBA/ECB SSM templates.', 'EU DORA（分類から4時間・発生24時間以内初報／72時間中間／1ヶ月最終）、TLPT、NIS2、GDPRおよびECB SSMに完全準拠。'),
      url: '/resources/compliance-library/european-union/',
      clocks: [
        { reg: 'EU DORA Initial', val: pick(l, '4 小時（≤24h）', '4 小时（≤24h）', '4h (24h max)', '4時間（上限24h）'), desc: pick(l, '重大 ICT 事件初報', '重大 ICT 事件初报', 'Major ICT incident initial notice', '重大ICT事案の初回報告') },
        { reg: 'EU DORA Mid', val: pick(l, '72 小時內', '72 小时内', 'Within 72 hours', '72時間以内'), desc: pick(l, '中期處置與影響更新', '中期处置与影响更新', 'Intermediate report update', '中間状況・影響報告') },
        { reg: 'EU GDPR Art.33', val: pick(l, '72 小時內', '72 小时内', 'Within 72 hours', '72時間以内'), desc: pick(l, '個資外洩向主導 DPA 通報', '个资外泄向主导 DPA 通报', 'Lead supervisory authority notice', '監督機関（DPA）への報告') },
        { reg: 'EU DORA Final', val: pick(l, '1 個月內', '1 个月内', 'Within 1 month', '1ヶ月以内'), desc: pick(l, '最終根因與改善報告', '最终根因与改善报告', 'Final RCA & remediation report', '最終根本原因・是正報告') }
      ]
    }),
    vn: (l) => ({
      crumb: pick(l, '越南銀行業合規套件（7 份）', '越南银行业合规套件（7 份）', 'Vietnam Banking Compliance Suite (7 Docs)', 'ベトナム 銀行業コンプライアンス套件（7文書）'),
      suiteNav: pick(l, '切換越南全套 7 份文件', '切换越南全套 7 份文档', 'Switch Among 7 Vietnam Docs', 'ベトナム版7文書を切替'),
      title: pick(l, '越南銀行業資訊安全應變套件（SBV Circular 09/2020 & 50/2024・PDPL／Decree 13）', '越南银行业信息安全应变套件（SBV Circular 09/2020 & 50/2024・PDPL／Decree 13）', 'Vietnam Banking Cybersecurity IR Suite (SBV Circular 09/50 · PDPL)', 'ベトナム銀行業 サイバーセキュリティIRパック（SBV通達09/50・PDPL）'),
      date: 'v1.1 · 99/100',
      tier: pick(l, '英文官方原版（中文頁採方案 A 純淨導讀）', '英文官方原版（中文页采方案 A 纯净导读）', '100% Unabridged Official English', '英語公式原典（日本語ガイド）'),
      desc: pick(l, '完整涵蓋越南國家銀行（SBV）第 09/2020 號與第 50/2024 號通告、越南個人資料保護法（PDPL / Decree 13 72 小時通報）及越南網絡安全法（MPS / VNCERT）通報規範。', '完整涵盖越南国家银行（SBV）第 09/2020 号与第 50/2024 号通告、越南个人资料保护法（PDPL / Decree 13 72 小时通报）及越南网络安全法（MPS / VNCERT）通报规范。', 'Covers State Bank of Vietnam (SBV) Circulars 09/2020 & 50/2024, Personal Data Protection Law (PDPL / Decree 13 72h breach notice), and Cybersecurity Law (MPS/VNCERT).', 'ベトナム国家銀行（SBV）通達09/2020・50/2024、個人データ保護法（PDPL/政令13・72時間）、サイバーセキュリティ法（MPS/VNCERT）に準拠。'),
      url: '/resources/compliance-library/vietnam/',
      clocks: [
        { reg: 'SBV IT Dept', val: pick(l, '24 小時內', '24 小时内', 'Within 24 hours', '24時間以内'), desc: pick(l, '重大資訊系統事件初報', '重大信息系统事件初报', 'Major IT incident initial report', '重大IT事案の初回報告') },
        { reg: 'PDPL / Decree 13', val: pick(l, '72 小時內', '72 小时内', 'Within 72 hours', '72時間以内'), desc: pick(l, '向公安部 A05 個資通報', '向公安部 A05 个资通报', 'MPS (A05) personal data breach', '公安省A05への個人データ漏洩報告') },
        { reg: 'SBV Final', val: pick(l, '5 個工作日', '5 个工作日', '5 Business Days', '5営業日以内'), desc: pick(l, '事件詳情與處置總結', '事件详情与处置总结', 'Detailed incident summary report', '詳細インシデント総括報告') },
        { reg: 'VNCERT / MPS', val: pick(l, '即時協同', '即时协同', 'Immediate Coord.', '即時連携'), desc: pick(l, '關鍵系統網絡攻擊應急', '关键系统网络攻击应急', 'Critical cyberattack response', '重要システム攻撃の緊急連携') }
      ]
    }),
    us: (l) => ({
      crumb: pick(l, '美國銀行業合規套件（7 份）', '美国银行业合规套件（7 份）', 'US Banking Compliance Suite (7 Docs)', '米国 銀行業コンプライアンス套件（7文書）'),
      suiteNav: pick(l, '切換美國全套 7 份文件', '切换美国全套 7 份文档', 'Switch Among 7 US Docs', '米国版7文書を切替'),
      title: pick(l, '美國銀行業聯邦及州級應急合規套件（OCC/FRB/FDIC 36h・NYDFS 500・SEC Item 1.05）', '美国银行业联邦及州级应急合规套件（OCC/FRB/FDIC 36h・NYDFS 500・SEC Item 1.05）', 'US Banking Federal & State IR Suite (OCC/FRB/FDIC 36h · NYDFS 500 · SEC)', '米国銀行業 連邦・州規制対応パック（OCC/FRB/FDIC 36h・NYDFS 500・SEC）'),
      date: 'v1.1 · 99/100',
      tier: pick(l, '英文官方原版（中文頁採方案 A 純淨導讀）', '英文官方原版（中文页采方案 A 纯净导读）', '100% Unabridged Official English', '英語公式原典（日本語ガイド）'),
      desc: pick(l, '完整對齊聯邦銀行監管機構（OCC/FRB/FDIC）36 小時通報規則、NYDFS 23 NYCRR Part 500（72h／24h 勒索贖金通報）、SEC Form 8-K Item 1.05（4 工作日）、Reg S-P 與 GLBA。', '完整对齐联邦银行监管机构（OCC/FRB/FDIC）36 小时通报规则、NYDFS 23 NYCRR Part 500（72h／24h 勒索赎金通报）、SEC Form 8-K Item 1.05（4 工作日）、Reg S-P 与 GLBA。', 'Aligned with OCC/FRB/FDIC 36-Hour Rule, NYDFS 23 NYCRR 500 (72h incident / 24h extortion payment), SEC Form 8-K Item 1.05 (4 business days), Reg S-P (30d), and GLBA.', '米連邦銀行当局（OCC/FRB/FDIC）36時間規則、NYDFS 500（72h/身代金24h）、SEC Item 1.05（4営業日）、Reg S-P・GLBAに完全準拠。'),
      url: '/resources/compliance-library/united-states/',
      clocks: [
        { reg: 'OCC / FRB / FDIC', val: pick(l, '36 小時內', '36 小时内', 'Within 36 hours', '36時間以内'), desc: pick(l, '聯邦銀行電腦安全事故通報', '联邦银行电脑安全事故通报', 'Computer-security incident rule', '連邦銀行サイバー事案報告') },
        { reg: 'NYDFS Part 500', val: pick(l, '72h / 24h 贖金', '72h / 24h 赎金', '72h / 24h Extortion', '72h / 身代金24h'), desc: pick(l, '紐約金融服務局強制通報', '纽约金融服务局强制通报', 'Cyber event & extortion notice', 'NYDFS事案・身代金支払報告') },
        { reg: 'SEC Item 1.05', val: pick(l, '4 個工作日', '4 个工作日', '4 Business Days', '4営業日以内'), desc: pick(l, '重大資安事件 Form 8-K 披露', '重大资安事件 Form 8-K 披露', 'Material cyber event Form 8-K', '重要サイバー事案の8-K開示') },
        { reg: 'SEC Reg S-P', val: pick(l, '30 天內', '30 天内', 'Within 30 days', '30日以内'), desc: pick(l, '受影響客戶書面通知', '受影响客户书面通知', 'Affected customer notice rule', '影響顧客への書面通知') }
      ]
    })
  };

  function makeSuiteDocs(jur, lang) {
    const u = jur.toUpperCase();
    const meta = {
      tw: {
        name: pick(lang, '台灣版', '台湾版', 'Taiwan', '台湾版'),
        stds: [pick(lang, 'FSC 金管會', 'FSC 金管会', 'Taiwan FSC', '台湾FSC'), pick(lang, 'CSMA 資安法', 'CSMA 资安法', 'CSMA (1h/36h)', '資通安全管理法'), pick(lang, 'PDPA 個資法', 'PDPA 个资法', 'Amended PDPA', '改正PDPA'), 'F-ISAC'],
        l1: pick(lang, '台灣本國銀行、外商在台分行與金融機構', '台湾本国银行、外商在台分行与金融机构', 'Taiwan domestic banks, foreign branches & FIs', '台湾国内銀行・外資系支店・金融機関'),
        l2: 'FSC Banking Bureau · CSMA · Amended PDPA · ISO 27035',
        kpis: [
          { k: pick(lang, '金管會銀行局', '金管会银行局', 'FSC Banking Bureau', '台湾FSC銀行局'), v: pick(lang, '30 分鐘初報', '30 分钟初报', '30-Min Notice', '30分以内初報') },
          { k: pick(lang, '資安法初報', '资安法初报', 'CSMA Initial', '資安法初報'), v: pick(lang, '1 小時內', '1 小时内', 'Within 1h', '1時間以内') },
          { k: pick(lang, '新版個資法', '新版个资法', 'Amended PDPA', '改正PDPA'), v: pick(lang, '72 小時通報', '72 小时通报', '72h Notice', '72時間報告') },
          { k: pick(lang, '版本等級', '版本等级', 'Audit Grade', '監査グレード'), v: 'v1.1 · 99/100' }
        ]
      },
      uk: {
        name: pick(lang, '英國版', '英国版', 'UK', '英国版'),
        stds: ['PRA / FCA', 'PS7/26 & PS26/2', 'CBEST', 'UK GDPR'],
        l1: pick(lang, '英國 PRA／FCA 受規管銀行、建築協會與金融機構', '英国 PRA／FCA 受规管银行、建筑协会与金融机构', 'PRA/FCA-regulated UK banks, building societies & FIs', '英国PRA/FCA規制下の銀行・金融機関'),
        l2: 'PRA/FCA Operational Resilience · CBEST · SM&CR · NCSC CAF',
        kpis: [
          { k: 'PRA / FCA', v: pick(lang, '即時通報', '即时通报', 'Immediate', '即時報告') },
          { k: 'ICO UK GDPR', v: pick(lang, '72 小時內', '72 小时内', 'Within 72h', '72時間以内') },
          { k: 'SM&CR', v: 'SMF24 / SMF4' },
          { k: pick(lang, '版本等級', '版本等级', 'Audit Grade', '監査グレード'), v: 'v1.1 · 99/100' }
        ]
      },
      eu: {
        name: pick(lang, '歐盟版', '欧盟版', 'EU', 'EU版'),
        stds: ['EU DORA', 'NIS2', 'EU GDPR', 'EBA / ECB SSM'],
        l1: pick(lang, '歐盟受 DORA 規管金融實體、銀行與跨境 ICT 機構', '欧盟受 DORA 规管金融实体、银行与跨境 ICT 机构', 'EU DORA financial entities, ECB SSM banks & ICT providers', 'EU DORA対象金融機関・ECB SSM監督下銀行'),
        l2: 'EU DORA (Reg. 2022/2554) · TIBER-EU TLPT · NIS2 · GDPR',
        kpis: [
          { k: 'DORA Initial', v: pick(lang, '4h（≤24h）', '4h（≤24h）', '4h (24h max)', '4時間（上限24h）') },
          { k: 'DORA Mid / GDPR', v: pick(lang, '72 小時內', '72 小时内', 'Within 72h', '72時間以内') },
          { k: 'DORA Final', v: pick(lang, '1 個月內', '1 个月内', '1 Month', '1ヶ月以内') },
          { k: pick(lang, '版本等級', '版本等级', 'Audit Grade', '監査グレード'), v: 'v1.1 · 99/100' }
        ]
      },
      vn: {
        name: pick(lang, '越南版', '越南版', 'Vietnam', 'ベトナム版'),
        stds: ['SBV Circ. 09/2020', 'SBV Circ. 50/2024', 'PDPL / Decree 13', 'VNCERT'],
        l1: pick(lang, '越南商業銀行、外資銀行子行與支付中介機構', '越南商业银行、外资银行子行与支付中介机构', 'Vietnam commercial banks, foreign bank subsidiaries & PSPs', 'ベトナム商業銀行・外資系現地法人・決済事業者'),
        l2: 'SBV Circular 09/2020 & 50/2024 · PDPL · Cybersecurity Law',
        kpis: [
          { k: 'SBV IT Dept', v: pick(lang, '24 小時初報', '24 小时初报', '24h Initial', '24時間初報') },
          { k: 'PDPL / A05', v: pick(lang, '72 小時通報', '72 小时通报', '72h Notice', '72時間報告') },
          { k: 'SBV Detailed', v: pick(lang, '5 工作日內', '5 工作日内', '5 Bus. Days', '5営業日以内') },
          { k: pick(lang, '版本等級', '版本等级', 'Audit Grade', '監査グレード'), v: 'v1.1 · 99/100' }
        ]
      },
      us: {
        name: pick(lang, '美國版', '美国版', 'US', '米国版'),
        stds: ['OCC/FRB/FDIC 36h', 'NYDFS 500', 'SEC Item 1.05', 'GLBA / Reg S-P'],
        l1: pick(lang, '美國聯邦／州立銀行、外資銀行在美分行與上市金融機構', '美国联邦／州立银行、外资银行在美分行与上市金融机构', 'US national/state banks, foreign US branches & SEC issuers', '米国連邦・州立銀行・外資系米国支店・上場金融機関'),
        l2: 'OCC/FRB/FDIC 36h Rule · NYDFS 23 NYCRR 500 · SEC 8-K · GLBA',
        kpis: [
          { k: 'OCC/FRB/FDIC', v: pick(lang, '36 小時通報', '36 小时通报', '36-Hour Rule', '36時間規則') },
          { k: 'NYDFS 500', v: pick(lang, '72h / 24h 贖金', '72h / 24h 赎金', '72h / 24h', '72h / 24h') },
          { k: 'SEC Item 1.05', v: pick(lang, '4 個工作日', '4 个工作日', '4 Bus. Days', '4営業日以内') },
          { k: pick(lang, '版本等級', '版本等级', 'Audit Grade', '監査グレード'), v: 'v1.1 · 99/100' }
        ]
      }
    }[jur];

    const defs = [
      {
        id: `IRP-${u}-001`, catColor: 'text-teal-700 dark:text-teal-400',
        cat: pick(lang, '核心總綱', '核心总纲', 'Master IRP', '基本計画'),
        title: pick(lang, `資訊安全事件應變計畫總綱（${meta.name}）`, `信息安全事件应变计划总纲（${meta.name}）`, `Incident Response Plan (${meta.name})`, `インシデント対応基本計画（${meta.name}）`),
        sub: `${meta.l2}`,
        sum: pick(lang, '完整定義事件分級、三道防線治理、法定監管通報時限、取證留存鏈與事後根因覆盤（PIR）總綱。', '完整定义事件分级、三道防线治理、法定监管通报时限、取证留存链与事后根因复盘（PIR）总纲。', 'End-to-end master incident response plan covering severity tiers, statutory reporting clocks, forensic preservation, and post-incident review.', '事案分類、三線防衛、法定報告タイムライン、フォレンジック保全および事後レビューを網羅した基本計画。')
      },
      {
        id: `PB-${u}-001`, catColor: 'text-red-600 dark:text-red-400',
        cat: pick(lang, '勒索應急劇本', '勒索应急剧本', 'Ransomware', 'ランサムウェア'),
        title: pick(lang, `勒索軟件應急響應手冊（${meta.name}）`, `勒索软件应急响应手册（${meta.name}）`, `Ransomware Response Playbook (${meta.name})`, `ランサムウェア対応プレイブック（${meta.name}）`),
        sub: pick(lang, '黃金一小時遏制、不可變備份潔淨室恢復與制裁／贖金合規決策', '黄金一小时遏制、不可变备份洁净室恢复与制裁／赎金合规决策', 'Golden-hour containment, clean-room immutable recovery & sanctions/extortion legal controls', '初動1時間封じ込め、イミュータブル復旧・制裁法令チェック手順'),
        sum: pick(lang, '涵蓋勒索加密橫向阻斷、AD 憑證重置、潔淨室系統重建及執法與監管雙軌上報。', '涵盖勒索加密横向阻断、AD 凭证重置、洁净室系统重建及执法与监管双轨上报。', 'Step-by-step ransomware containment, AD reset, clean-room rebuild, and dual regulatory/law-enforcement reporting.', '暗号化拡大の遮断、AD資格情報リセット、クリーンルーム復旧および当局報告手順を詳述。')
      },
      {
        id: `PB-${u}-002`, catColor: 'text-amber-600 dark:text-amber-400',
        cat: pick(lang, '惡意程式劇本', '恶意程序剧本', 'Malware', 'マルウェア'),
        title: pick(lang, `惡意軟件感染響應手冊（${meta.name}）`, `恶意软件感染响应手册（${meta.name}）`, `Malware Infection Playbook (${meta.name})`, `マルウェア感染対応プレイブック（${meta.name}）`),
        sub: pick(lang, 'EDR 隔離、IOC 威脅狩獵、C2 阻斷與核心伺服器清除驗證', 'EDR 隔离、IOC 威胁狩猎、C2 阻断与核心服务器清除验证', 'EDR isolation, IOC threat hunting, C2 blocking & eradication verification', 'EDR隔離、IOC脅威ハンティング、C2遮断・駆除検証手順'),
        sum: pick(lang, '針對木馬、竊密程式與 APT 持久化後門提供標準化取證、清除與防復發驗證步驟。', '针对木马、窃密程序与 APT 持久化后门提供标准化取证、清除与防复发验证步骤。', 'Standardized forensics, eradication, and persistence-hunting steps for trojans, infostealers, and APT malware.', 'トロイの木馬やAPTバックドアに対する証跡保全・駆除・再発防止検証手順。')
      },
      {
        id: `PB-${u}-003`, catColor: 'text-purple-600 dark:text-purple-400',
        cat: pick(lang, '個資外洩劇本', '个资外泄剧本', 'Data Breach', 'データ侵害'),
        title: pick(lang, `資料與個人資料外洩事件響應手冊（${meta.name}）`, `数据与个人资料外泄事件响应手册（${meta.name}）`, `Data Breach Incident Playbook (${meta.name})`, `データ・個人情報侵害対応プレイブック（${meta.name}）`),
        sub: pick(lang, '外洩範圍界定、法定通報時限評估與受影響當事人通知', '外泄范围界定、法定通报时限评估与受影响当事人通知', 'Exfiltration scoping, statutory breach notification clocks & affected-individual notice', '漏洩範囲特定、法定報告判定および影響本人への通知手順'),
        sum: pick(lang, '系統化界定資料外流規模、法務特權保護、隱私監管通報表單與客戶危機溝通模板。', '系统化界定数据外流规模、法务特权保护、隐私监管通报表单与客户危机沟通模板。', 'Structured scoping of data exfiltration, legal privilege, privacy authority filing forms, and customer notices.', '漏洩規模の特定、法的特権保護、個人情報保護当局への届出および顧客通知テンプレート。')
      },
      {
        id: `DISC-${u}-001`, catColor: 'text-sky-600 dark:text-sky-400',
        cat: pick(lang, '現場調研清單', '现场调研清单', 'Discovery Kit', '現地調査リスト'),
        title: pick(lang, `現場調研與訪談清單（${meta.name}）`, `现场调研与访谈清单（${meta.name}）`, `On-Site Consultation & Discovery Checklist (${meta.name})`, `現地ヒアリング・調査チェックリスト（${meta.name}）`),
        sub: pick(lang, '高管／IT／風控／法務訪談提綱與現有系統架構盤點表', '高管／IT／风控／法务访谈提纲与现有系统架构盘点表', 'Executive, IT, Risk & Legal interview guide and architecture discovery worksheet', '経営・IT・リスク・法務ヒアリング項目および構成棚卸シート'),
        sum: pick(lang, '配合博迅現場調研與客製化服務之標準化訪談問題庫，快速盤點貴司監管差距與系統邊界。', '配合博迅现场调研与定制化服务之标准化访谈问题库，快速盘点贵司监管差距与系统边界。', 'Structured on-site discovery questionnaire to rapidly map architecture, roles, and regulatory gaps.', '現地ヒアリング調査でシステム境界・体制・規制ギャップを迅速に把握するための実務リスト。')
      },
      {
        id: `COMP-${u}-001`, catColor: 'text-blue-600 dark:text-blue-400',
        cat: pick(lang, '合規映射總覽', '合规映射总览', 'Compliance Map', '規制マッピング'),
        title: pick(lang, `監管法規與國際標準合規映射總覽（${meta.name}）`, `监管法规与国际标准合规映射总览（${meta.name}）`, `Regulatory & Standards Compliance Mapping Summary (${meta.name})`, `規制・国際規格コンプライアンス対照表（${meta.name}）`),
        sub: meta.l2,
        sum: pick(lang, '逐條對應當地金融與隱私法規條文至套件章節與審計證據，供內外部稽核快速查驗。', '逐条对应当地金融与隐私法规条文至套件章节与审计证据，供内外部稽核快速查验。', 'Clause-by-clause traceability mapping local banking and privacy statutes directly to suite controls and audit evidence.', '現地の金融・プライバシー法令条項と本文書群の統制項目・監査証跡を逐条マッピング。')
      },
      {
        id: `TTX-${u}-001`, catColor: 'text-emerald-600 dark:text-emerald-400',
        cat: pick(lang, '桌面推演套件', '桌面推演套件', 'Tabletop (TTX)', '机上演習キット'),
        title: pick(lang, `銀行業資安桌面推演套件（${meta.name}）`, `银行业资安桌面推演套件（${meta.name}）`, `Cybersecurity Tabletop Exercise Pack (${meta.name})`, `サイバーセキュリティ机上演習パック（${meta.name}）`),
        sub: pick(lang, '實戰危機劇本注入卡、主持指南與董事會評分卡', '实战危机剧本注入卡、主持指南与董事会评分卡', 'Live crisis injects, facilitator guide & Board readiness scorecard', '実践危機シナリオ・進行台本・取締役会評価スコアカード'),
        sum: pick(lang, '開箱即用的雙重勒索與監管通報計時演練劇本，附時間軸注入卡與改進追蹤表。', '开箱即用的双重勒索与监管通报计时演练剧本，附时间轴注入卡与改进追踪表。', 'Turnkey crisis simulation with timed injects, regulatory reporting drills, and post-exercise scoring.', '二重恐喝や法定報告期限を再現した即戦力の机上演習シナリオおよび評価表。')
      }
    ];

    return defs.map(d => {
      const st = STATS[d.id] || { chapters: 10, wordCount: 3000 };
      const isTw = jur === 'tw';
      return {
        id: d.id,
        version: 'v1.1',
        category: d.cat,
        catColor: d.catColor,
        title: d.title,
        subtitle: d.sub,
        summary: d.sum,
        standards: meta.stds,
        readMins: Math.max(6, Math.round(st.wordCount / (isTw ? 420 : 240))),
        metaLen: isTw
          ? pick(lang, `${st.chapters} 章 · ${st.wordCount.toLocaleString()} 字`, `${st.chapters} 章 · ${st.wordCount.toLocaleString()} 字`, `${st.chapters} Ch. · ${st.wordCount.toLocaleString()} chars`, `全${st.chapters}章 · ${st.wordCount.toLocaleString()}文字`)
          : pick(lang, `${st.chapters} 章 · ${st.wordCount.toLocaleString()} 詞`, `${st.chapters} 章 · ${st.wordCount.toLocaleString()} 词`, `${st.chapters} Ch. · ${st.wordCount.toLocaleString()} words`, `全${st.chapters}章 · ${st.wordCount.toLocaleString()}語`),
        metaApp: pick(lang, '99/100 審計加固版', '99/100 审计加固版', '99/100 Audit-Hardened', '99/100 監査対応版'),
        l1: meta.l1,
        l2: meta.l2,
        l3: pick(lang, '99/100 銀行級審計加固定稿（v1.1）', '99/100 银行级审计加固定稿（v1.1）', '99/100 Bank-Grade Audit-Hardened (v1.1)', '99/100 金融機関監査対応済（v1.1）'),
        kpis: meta.kpis,
        appendices: [
          ['APP-01', pick(lang, '法定監管通報檢核表與時鐘追蹤單', '法定监管通报检核表与时钟追踪单', 'Statutory Regulator Notification Checklist & Clock', '法定当局報告チェックリスト・タイムライン表')],
          ['APP-02', pick(lang, '事件指揮體系（CSIRT）與 RACI 矩陣', '事件指挥体系（CSIRT）与 RACI 矩阵', 'CSIRT Command Structure & RACI Matrix', 'CSIRT指揮体制・RACI責任分担表')],
          ['APP-03', pick(lang, '法證證據保管鏈與事後根因覆盤（PIR）範本', '法证证据保管链与事后根因复盘（PIR）模板', 'Forensic Chain-of-Custody & PIR Template', 'フォレンジック証跡保全・事後レビュー様式')]
        ]
      };
    });
  }

  function getHubRows(l) {
    return [
      { id: 'tw', region: 'east-asia', name: pick(l, '台灣', '台湾', 'Taiwan', '台湾'), frameworks: 'FSC Banking Bureau · CSMA · Amended PDPA · F-ISAC', clock: pick(l, '金管會 30分鐘 / 資安法 1小時 / 個資法 72小時', '金管会 30分钟 / 资安法 1小时 / 个资法 72小时', 'FSC 30m / CSMA 1h & 36h / PDPA 72h', 'FSC 30分 / 資安法 1時間 / PDPA 72時間'), srcLang: pick(l, '繁體原版＋OpenCC 簡體雙中文全文', '繁体原版＋OpenCC 简体双中文全文', 'Traditional & Simplified Chinese (EN Guide)', '中国語公式全文（日本語ガイド付）'), count: '7' },
      { id: 'vn', region: 'sea', name: pick(l, '越南', '越南', 'Vietnam', 'ベトナム'), frameworks: 'SBV Circular 09/2020 & 50/2024 · PDPL / Decree 13', clock: pick(l, 'SBV 24小時 / PDPL(A05) 72小時 / 5工作日總結', 'SBV 24小时 / PDPL(A05) 72小时 / 5工作日总结', 'SBV 24h / PDPL (A05) 72h / 5d final', 'SBV 24時間 / PDPL 72時間 / 5営業日総括'), srcLang: pick(l, '英文原版全文（中文頁附純淨導讀）', '英文原版全文（中文页附纯净导读）', 'English Official Full Text', '英語公式全文（日本語ガイド付）'), count: '7' },
      { id: 'uk', region: 'eu-us', name: pick(l, '英國', '英国', 'United Kingdom', '英国'), frameworks: 'PRA/FCA PS7/26 & PS26/2 · CBEST · SM&CR · UK GDPR', clock: pick(l, 'PRA/FCA 即時 / ICO UK GDPR 72小時 / 30日根因', 'PRA/FCA 即时 / ICO UK GDPR 72小时 / 30日根因', 'PRA/FCA Immediate / ICO 72h / 30d RCA', 'PRA/FCA 即時 / ICO 72時間 / 30日RCA'), srcLang: pick(l, '英文原版全文（中文頁附純淨導讀）', '英文原版全文（中文页附纯净导读）', 'English Official Full Text', '英語公式全文（日本語ガイド付）'), count: '7' },
      { id: 'eu', region: 'eu-us', name: pick(l, '歐盟', '欧盟', 'European Union', '欧州連合（EU）'), frameworks: 'EU DORA · TIBER-EU TLPT · NIS2 · EU GDPR · ECB SSM', clock: pick(l, 'DORA 4小時(≤24h) / 72小時中期 / 1個月最終', 'DORA 4小时(≤24h) / 72小时中期 / 1个月最终', 'DORA 4h (24h cap) / 72h mid / 1m final', 'DORA 4時間 / 72時間中間 / 1ヶ月最終'), srcLang: pick(l, '英文原版全文（中文頁附純淨導讀）', '英文原版全文（中文页附纯净导读）', 'English Official Full Text', '英語公式全文（日本語ガイド付）'), count: '7' },
      { id: 'us', region: 'eu-us', name: pick(l, '美國', '美国', 'United States', '米国'), frameworks: 'OCC/FRB/FDIC 36h · NYDFS 500 · SEC Item 1.05 · GLBA', clock: pick(l, '聯邦銀行 36h / NYDFS 72h(贖金24h) / SEC 4工作日', '联邦银行 36h / NYDFS 72h(赎金24h) / SEC 4工作日', 'OCC/FRB/FDIC 36h / NYDFS 72h(24h) / SEC 4d', '連邦36h / NYDFS 72h(24h) / SEC 4営業日'), srcLang: pick(l, '英文原版全文（中文頁附純淨導讀）', '英文原版全文（中文页附纯净导读）', 'English Official Full Text', '英語公式全文（日本語ガイド付）'), count: '7' }
    ];
  }

  window.GLOBAL_BATCH5_BANNERS = (jur, lang) => BANNERS[jur] ? BANNERS[jur](lang) : null;
  window.GLOBAL_BATCH5_DOCS = (jur, lang) => BANNERS[jur] ? makeSuiteDocs(jur, lang) : [];
  window.GLOBAL_BATCH5_HUB_ROWS = getHubRows;
})();
