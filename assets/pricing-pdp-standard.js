/* ==========================================================================
   BROCENT GLOBAL STORE — V5 STANDARDIZED INDEPENDENT PRODUCT PAGE ENGINE
   Purpose:
     1) Defines a single, standardized 6-module Enterprise PDP Schema that gives
        EVERY product (33 flagship product families / 122 MPNs today, scaling to
        128,640+ FINOS SKUs) its own rich, authoritative, SEO/GEO-ready independent page.
     2) Combines 4 Standardized Commercial Archetypes (Cloud SaaS / Commercial Hardware /
        Managed IT & Tokens / Fixed-Scope Audits & Office Projects) with category &
        product-specific technical specification sheets, variant comparison matrices,
        subscription & licensing rules, delivery timelines, and procurement FAQs.
   STRICT GUARDRAIL: Public list prices & customer rules ONLY. Zero cost/margin data.
   ========================================================================== */
(function () {
  /* ------------------------------------------------------------------------
     1. FOUR STANDARDIZED COMMERCIAL ARCHETYPES (订阅/采购/保修规则标准化母版)
     Every SKU in a 100,000+ catalog belongs to one of these 4 rule engines.
     ------------------------------------------------------------------------ */
  const ARCHETYPES = {
    cloud_subscription: {
      id: "cloud_subscription",
      badge: { zh: "标准模版 A · 云端订阅与软件授权", "zh-tw": "標準模版 A · 雲端訂閱與軟件授權", en: "Template A · Cloud SaaS & Software Licensing", ja: "標準テンプレートA · クラウド・ソフトウェア契約" },
      quickPills: {
        zh: ["✓ 原厂直发客户独立租户", "✓ 支持中途增席按日折算 (Co-terming)", "✓ 网页阶梯价即正式合同锁价", "✓ 支持老租户零停机平滑续费"],
        "zh-tw": ["✓ 原廠直發客戶獨立租戶", "✓ 支援中途增席按日折算", "✓ 網頁階梯價即正式合約鎖價", "✓ 支援舊租戶零停機續費"],
        en: ["✓ Provisioned to Your Own Tenant", "✓ Pro-Rata Mid-Term Seat Add-On", "✓ Automatic Volume Tier Lock", "✓ Zero-Downtime Renewal Transfer"],
        ja: ["✓ 自社専用テナントへ直接発行", "✓ 期中追加シートの日割・月割統合", "✓ ボリューム段階割引自動適用", "✓ 既存テナント無停止移管対応"]
      },
      rulesTitle: { zh: "订阅计费、增减席位与授权归属规则", "zh-tw": "訂閱計費、增減席位與授權歸屬規則", en: "Subscription Billing, Seat Flexibility & Licensing Rules", ja: "サブスクリプション課金・シート増減・ライセンス規約" },
      rules: [
        {
          code: "SUB-01",
          title: { zh: "计费周期与多年锁价保护", "zh-tw": "計費週期與多年鎖價保護", en: "Billing Cycle & Multi-Year Price Lock", ja: "契約期間と価格ロック保護" },
          desc: {
            zh: "支持 1 年标准订阅及 2 年 / 3 年长期锁价订阅（多年期一次性锁定目录折扣，免受原厂年度普涨影响）；微软 CSP 等部分品项亦支持按月灵活计费（通常按年约单价 ×1.2 系数执行）。",
            "zh-tw": "支援 1 年標準訂閱及 2/3 年鎖價訂閱（免受原廠年度調價影響）；部分雲服務支援按月靈活訂閱。",
            en: "Available in 1-year standard or 2/3-year price-locked terms to hedge against OEM price hikes; select CSP SKUs also offer monthly flex billing.",
            ja: "1年標準契約のほか、メーカー値上げリスクを回避できる2年・3年一括価格ロック契約に対応（一部月次柔軟契約も選択可能）。"
          }
        },
        {
          code: "SUB-02",
          title: { zh: "中途增席与统一到期日 (Co-Terming)", "zh-tw": "中途增席與統一到期日 (Co-Terming)", en: "Pro-Rata Seat Expansion & Co-Terming", ja: "期中シート追加と満了日統一 (Co-Terming)" },
          desc: {
            zh: "合约有效期内可随时按业务扩编增购席位，新增席位严格按距离主合约到期日的剩余天数/月数折算计费，自动与主合约对齐同一到期日，财务无需管理多张碎片化续费单。",
            "zh-tw": "合約期內可隨時增購席位，新增席位按剩餘天數/月數精確折算並自動對齊主合約到期日。",
            en: "Add seats anytime mid-term billed strictly pro-rata for remaining days/months, automatically co-termed to your master anniversary date.",
            ja: "契約期間中の追加ライセンスは残存期間に応じた日割/月割計算となり、既存契約と満了日が自動的に統一されます。"
          }
        },
        {
          code: "SUB-03",
          title: { zh: "阶梯跳档计费机制", "zh-tw": "階梯跳檔計費機制", en: "Volume Tier Threshold Mechanics", ja: "ボリューム段階割引の適用ルール" },
          desc: {
            zh: "单次采购或同一企业租户累计有效席位跨入更高阶梯档位（如 ≥25 席、≥50 席、≥100 席）时，全量席位自动按对应阶梯优惠单价核算，购物车与正式报价单实时透明展示。",
            "zh-tw": "單次採購或累計席位達更高階梯（如 ≥25、≥50、≥100 席）時，自動適用該檔位優惠單價。",
            en: "Crossing volume tier thresholds (e.g., 25+, 50+, 100+ seats) automatically unlocks wholesale tier unit pricing across the entire order.",
            ja: "発注数量が上位ティア（25+、50+、100+席など）に到達すると、自動的に該当ティアの優遇単価が適用されます。"
          }
        },
        {
          code: "SUB-04",
          title: { zh: "冷静期退改与到期减席窗口", "zh-tw": "冷靜期退改與到期減席窗口", en: "Cancellation Window & Renewal Seat Reduction", ja: "クーリングオフ期間と更新時シート削減" },
          desc: {
            zh: "遵循微软 NCE 及各原厂全球商业规范：新购开通后 72 小时（部分安全厂商为 7 天）内享有原厂退改窗口；年约锁定期内不支持中途削减已锁定席位，合约到期前 15–30 天可自由减席、改版或关闭自动续期。",
            "zh-tw": "遵循原廠 NCE 商業規範：開通後 72 小時內可退改；年約期內席位鎖定，到期前 15–30 天可自由減席或調整版本。",
            en: "Follows OEM NCE commercial policy: 72-hour post-provisioning cancellation window; seat reductions apply freely 15–30 days prior to annual renewal.",
            ja: "メーカーNCE規定に準拠：発行後72時間以内はキャンセル・変更可能。契約満了15〜30日前に次年度の減席・プラン変更が自由に行えます。"
          }
        },
        {
          code: "SUB-05",
          title: { zh: "原位平滑升级 (In-Place Upgrade)", "zh-tw": "原位平滑升級 (In-Place Upgrade)", en: "Zero-Disruption Tier Upgrades", ja: "データ無停止の上位プランアップグレード" },
          desc: {
            zh: "支持在订阅期内随时由基础版补齐剩余周期差价平滑升级至高阶版（如 M365 Business Standard 升至 Premium，或 EDR 升至 MDR），员工邮箱、云盘数据与终端探针无需重装。",
            "zh-tw": "支援合約期內隨時補差價由基礎版升級至高階版，員工數據與終端探針零中斷。",
            en: "Upgrade from base to advanced editions mid-term by paying only the pro-rated price difference — zero data migration or agent reinstallation.",
            ja: "契約途中でも差額精算のみで上位エディションへ即時アップグレード可能。メールデータや端末エージェントの再導入は不要です。"
          }
        },
        {
          code: "SUB-06",
          title: { zh: "100% 客户自有租户主权", "zh-tw": "100% 客戶自有租戶主權", en: "100% Client Tenant Sovereignty", ja: "100% お客様自身のテナント所有権" },
          desc: {
            zh: "所有云端许可证均直接下发至贵司名下独立官方租户（贵司保留最高 Global Admin 所有权）；支持其他代理商存量租户通过官方合作伙伴关联链接零停机转入博迅统一开票与运维。",
            "zh-tw": "授權直接下發至貴司名下獨立官方租戶（貴司保留最高管理權），支援存量租戶零停機平滑轉入。",
            en: "Licenses bind directly to your corporate tenant where you retain full Global Admin ownership; existing tenants transfer with zero downtime.",
            ja: "すべてのライセンスは貴社名義の公式テナントに直接紐付き、最高管理者権限は貴社が保持します。他社からの無停止商流移管にも対応。"
          }
        }
      ],
      timeline: [
        { step: "T + 0.5h", title: { zh: "锁定商城阶梯价与租户域名核验", "zh-tw": "鎖定商城階梯價與租戶域名核驗", en: "Price Lock & Tenant ID Verification", ja: "価格ロックとテナントID確認" }, desc: { zh: "提交报价结算单，确认新开企业租户域名或现有 Tenant ID / Partner Link。", "zh-tw": "確認新開租戶或現有 Tenant ID 關聯。", en: "Confirm new tenant domain or existing Tenant ID link.", ja: "新規ドメインまたは既存テナントIDを確認します。" } },
        { step: "T + 1~4h", title: { zh: "原厂云后台直发正式授权", "zh-tw": "原廠雲後台直發正式授權", en: "Direct OEM License Provisioning", ja: "メーカークラウドから即時ライセンス発行" }, desc: { zh: "通过 Ingram Cloud / 原厂 CSP 接口自动注入席位，管理后台立即可见可用数量。", "zh-tw": "自動注入授權席位，管理後台即時生效。", en: "Seats appear live in your Admin Center within 1–4 business hours.", ja: "1〜4営業時間以内に管理コンソールへ自動反映されます。" } },
        { step: "T + 1d", title: { zh: "安全基线初始化与策略交付（可选加购）", "zh-tw": "保安基線初始化與策略交付", en: "Security Baseline & Policy Rollout", ja: "初期ポリシー設定・導入支援" }, desc: { zh: "如勾选博迅部署服务包，工程师远程协助完成 DNS/MFA/条件访问或终端探针静默分发。", "zh-tw": "工程師協助完成 DNS、MFA 或探針靜默分發。", en: "Optional Brocent engineer setup for DNS, MFA, Conditional Access or silent agent push.", ja: "オプション選択時、博迅エンジニアがMFAやエージェント配布を代行。" } },
        { step: "持续履约", title: { zh: "多币种合规发票与到期前 30 天续费预警", "zh-tw": "多幣種合規發票與續費預警", en: "Local Tax Invoicing & Renewal Alerts", ja: "現地通貨請求書発行と更新アラート" }, desc: { zh: "按所选国家出具本地对公账单/6%增值税专票，并提供合约期内随时增席与技术升级通道。", "zh-tw": "出具本地合規發票並提供合約期技術支援。", en: "Receive local corporate tax invoice plus 30-day pre-renewal optimization review.", ja: "各国通貨での適格請求書発行と満了30日前の構成見直しを実施。" } }
      ]
    },

    commercial_hardware: {
      id: "commercial_hardware",
      badge: { zh: "标准模版 B · 商用硬件设备与原厂备件", "zh-tw": "標準模版 B · 商用硬件設備與原廠備件", en: "Template B · Commercial Hardware & OEM Spares", ja: "標準テンプレートB · 法人ハードウェア・純正保守部品" },
      quickPills: {
        zh: ["✓ 授权总代全新原封正品", "✓ 出库附 S/N 序列号溯源清单", "✓ 支持 ABM / Autopilot 企业预注册", "✓ 142 国当地电压制式与上门联保"],
        "zh-tw": ["✓ 授權總代全新原封正品", "✓ 出庫附 S/N 序列號溯源清單", "✓ 支援 ABM / Autopilot 預註冊", "✓ 142 國當地電壓與上門聯保"],
        en: ["✓ Factory-Sealed Authorized Stock", "✓ Full S/N Asset Provenance List", "✓ ABM / Autopilot Pre-Enrollment", "✓ Local Power Cord & OEM Onsite SLA"],
        ja: ["✓ 正規ディストリビューター新品未開封", "✓ 出荷時S/Nシリアル一覧提出", "✓ ABM / Autopilot事前登録対応", "✓ 現地電源規格＆メーカー訪問保守"]
      },
      rulesTitle: { zh: "硬件锁价、渠道溯源、原厂保修与退换规则", "zh-tw": "硬件鎖價、渠道溯源、原廠保修與退換規則", en: "Hardware Price Lock, OEM Provenance, Warranty & Return Policy", ja: "ハードウェア価格ロック・正規保証・検収・返品規約" },
      rules: [
        {
          code: "HW-01",
          title: { zh: "目录现货价与「当日渠道锁价」机制", "zh-tw": "目錄現貨價與「當日渠道鎖價」機制", en: "Published Stock Price & 2-Hour Channel Lock", ja: "在庫定価および当日2時間ディストリビューター価格ロック" },
          desc: {
            zh: "标有明确单价的机型在有效期内可直接锁价下单；标有「当日渠道锁价」的机型（受全球晶圆/内存/汇率日波动或跨区现货批次影响），加入购物车提交后 2 工作小时内出具当地总代实时库存书面锁价单，锁价单有效期内（通常 7–14 天）绝不涨价。",
            "zh-tw": "現貨機型直接鎖價；「當日渠道鎖價」機型提交後 2 小時內反饋當地總代即時庫存與書面鎖價單。",
            en: "Priced models lock immediately; 'Same-Day Price Lock' SKUs return a binding 7–14 day distributor stock & price confirmation within 2 business hours.",
            ja: "表示価格モデルは即時ロック。「当日価格ロック」対象品は2営業時間以内に現地代理店の最新在庫・確定見積書（7〜14日間有効）を回答します。"
          }
        },
        {
          code: "HW-02",
          title: { zh: "100% 授权总代溯源与箱标验收", "zh-tw": "100% 授權總代溯源與箱標驗收", en: "Authorized Distributor Provenance & S/N Manifest", ja: "正規一次代理店ルート証明とシリアル番号管理" },
          desc: {
            zh: "所有硬件均采购自 Ingram Micro（英迈）等各国官方授权总代，拒绝水货、翻新或拆封改配机；发货随附《设备交付与 S/N 序列号验收报告》，可直接导入企业固定资产台账。",
            "zh-tw": "全線採購自英邁等官方授權總代，全新未拆封，隨附 S/N 序列號清單供企業資產入庫。",
            en: "Sourced strictly through tier-1 authorized distributors (Ingram Micro, etc.), factory-sealed with pre-shipment S/N asset CSV/PDF manifests.",
            ja: "Ingram Micro等の正規ディストリビューター経由の新品未開封品のみを供給。資産台帳にそのまま登録可能なS/N一覧表を納品します。"
          }
        },
        {
          code: "HW-03",
          title: { zh: "企业零接触入库 (ABM / Windows Autopilot)", "zh-tw": "企業零接觸入庫 (ABM / Windows Autopilot)", en: "Apple ABM & Windows Autopilot Zero-Touch", ja: "Apple ABM / Windows Autopilot ゼロタッチ登録" },
          desc: {
            zh: "采购商用 Mac / iPad 可免费关联贵司 Apple Business Manager Organization ID；采购联想/戴尔/惠普商用电脑可提供 Hardware Hash 导入 Microsoft Intune Autopilot，直发居家或异地员工开机自动加域受控。",
            "zh-tw": "支援出廠寫入企業 ABM 監管鎖或提取 Autopilot Hash，直發異地員工開機自動受控。",
            en: "Commercial Macs enroll directly into your ABM Org ID; Windows PCs support Intune Autopilot hardware hash upload for direct-to-employee drop shipping.",
            ja: "法人Macは貴社ABMへ出荷時紐付け、Windows機はAutopilotハッシュ登録に対応。社員宅や海外支社へ直送しても初回起動時に自動管理化されます。"
          }
        },
        {
          code: "HW-04",
          title: { zh: "原厂商用上门联保与 SLA 升级", "zh-tw": "原廠商用上門聯保與 SLA 升級", en: "OEM Commercial Warranty & Onsite SLA Tiers", ja: "メーカー純正オンサイト保守とSLA拡張" },
          desc: {
            zh: "商用终端与服务器默认含 1–3 年原厂保修；可在规格区一键选配「3年次营业日上门 (NBD Onsite)」或机房核心设备「5年 7×24×4h 备件先行现场换修」，保修权益直接绑定设备 S/N 在交付国当地生效。",
            "zh-tw": "支援同單升級 3 年次營業日上門 (NBD) 或 5 年 7×24×4h 關鍵備件先行服務，於交付國當地生效。",
            en: "Upgrade seamlessly on the product page to 3-Year Next-Business-Day (NBD) Onsite or 5-Year 24×7×4hr mission-critical hardware replacement in the destination country.",
            ja: "標準保証に加え、3年翌営業日オンサイト保守(NBD)やデータセンター向け5年24時間365日4時間対応パックを同時手配でき、納品国現地で有効化されます。"
          }
        },
        {
          code: "HW-05",
          title: { zh: "142 国电源插头、电压与键盘制式本地化", "zh-tw": "142 國電源插頭、電壓與鍵盤制式本地化", en: "Destination-Country Power, Voltage & Keyboard Match", ja: "納品国の電源プラグ・電圧・キーボード配列適合" },
          desc: {
            zh: "优先从交付国本地或邻近区域枢纽仓（HK / SG / CN / JP / EU / US / AU / AE）调拨当地行货，自动匹配当地市电电压、安规认证电源线（英标/美标/欧标/国标/澳标）及指定语言键盘（US英文/繁体/日文JIS/德法文等）。",
            "zh-tw": "自動匹配交付國電源插頭制式、安規認證與指定語言鍵盤（英文/繁體/日文等）。",
            en: "Dispatched from regional hubs matching destination AC voltage, safety compliance, plug type (UK Type-G, EU, US, CN, JP, AU) and requested keyboard layout.",
            ja: "納品国の電圧・安全規格・電源コード形状および希望キーボード配列（US英語・日本語JIS・繁体字など）に適合した現地正規モデルを手配します。"
          }
        },
        {
          code: "HW-06",
          title: { zh: "DOA 到货即损换新与商用定制条款", "zh-tw": "DOA 到貨即損換新與商用定制條款", en: "DOA Replacement & CTO Commercial Terms", ja: "初期不良(DOA)交換および法人CTO規定" },
          desc: {
            zh: "设备签收后 7–14 日内如出现非人为原厂硬件故障（DOA），经原厂或博迅工程师核验后走快速换新流程；企业按单定制（CTO）机型、已写入企业 ABM 锁或已拆封激活的商用设备不支持无理由退货。",
            "zh-tw": "簽收 7–14 日內原廠硬件故障（DOA）支援快速換新；CTO 定制或已拆封激活商用設備按原廠保修執行。",
            en: "Verified Dead-on-Arrival (DOA) units within 7–14 days qualify for priority replacement; CTO custom builds and ABM-locked/opened commercial units are non-returnable.",
            ja: "納品後7〜14日以内の初期不良(DOA)は迅速に新品交換対応。CTOカスタム構成品や開封・ABM登録済みの法人機器は原則返品不可となります。"
          }
        }
      ],
      timeline: [
        { step: "T + 2h", title: { zh: "库存核验与正式书面锁价", "zh-tw": "庫存核驗與正式書面鎖價", en: "Regional Stock Check & Price Lock", ja: "現地在庫確保と確定見積ロック" }, desc: { zh: "锁定交付国总代批次库存、电源键盘制式与阶梯总价。", "zh-tw": "鎖定交付國總代現貨批次與制式。", en: "Confirm hub inventory, regional power/keyboard spec, and binding price.", ja: "納品国ハブ在庫・電源/キーボード仕様・価格を確定します。" } },
        { step: "T + 1~3d", title: { zh: "出库预检、ABM/MDM 预注册与物流派送", "zh-tw": "出庫預檢、ABM 預註冊與派送", en: "ABM/Autopilot Enrollment & Dispatch", ja: "ABM/Autopilot登録および出荷配送" }, desc: { zh: "现货机型 1–3 工作日出库（CTO 定制机按原厂排期），同步上传设备 S/N 清单。", "zh-tw": "現貨 1–3 工作日出庫並同步 S/N 清單。", en: "In-stock units ship in 1–3 business days with digital S/N tracking manifest.", ja: "在庫品は1〜3営業日で出荷し、S/N資産リストを事前共有します。" } },
        { step: "到货当日", title: { zh: "箱标核验与现场上架/装机（可选加购）", "zh-tw": "箱標核驗與現場上架/裝機", en: "Delivery Sign-Off & Optional Rack/Desk Setup", ja: "納品検収および現地キッティング・設置" }, desc: { zh: "支持加购博迅当地工程师拆箱上架、系统镜像刷写、旧机数据迁移与线缆整理。", "zh-tw": "可選配博迅當地工程師拆箱上架與裝機遷移。", en: "Optional onsite unpacking, rack mounting, OS imaging & cable dressing by Brocent engineers.", ja: "オプションで現地エンジニアによる開梱・ラッキング・初期設定を実施。" } },
        { step: "质保期内", title: { zh: "原厂当地上门保修 + 博迅托管代维协同", "zh-tw": "原廠當地上門保修 + 博迅協同", en: "OEM Onsite Warranty & Brocent Care", ja: "メーカー現地訪問修理＋博迅窓口サポート" }, desc: { zh: "故障时可由博迅代报原厂上门换件并提供备机/远程应急支撑。", "zh-tw": "故障可由博迅代報原廠上門換件。", en: "Brocent coordinates OEM onsite part dispatch and remote troubleshooting.", ja: "障害時は博迅がメーカー訪問修理手配や切り分けを一元代行可能。" } }
      ]
    },

    managed_service: {
      id: "managed_service",
      badge: { zh: "标准模版 C · 博迅全球自营 IT 托管与现场工时", "zh-tw": "標準模版 C · 博迅全球自營 IT 託管與現場工時", en: "Template C · Brocent Global Managed IT & Field Tokens", ja: "標準テンプレートC · 博迅グローバルIT運用保守・時間トークン" },
      quickPills: {
        zh: ["✓ 全球 142 国统一 SLA 交付", "✓ 官方 PRICE_BOARD 明码实价", "✓ 支持年约优惠或按月灵活签约", "✓ 每月出具透明工时与巡检健康报告"],
        "zh-tw": ["✓ 全球 142 國統一 SLA 交付", "✓ 官方 PRICE_BOARD 明碼實價", "✓ 支援年約優惠或按月靈活簽約", "✓ 每月出具工時與巡檢報告"],
        en: ["✓ Unified 142-Country Service SLA", "✓ Official Transparent Rate Card", "✓ Annual Standard or Monthly Flex", "✓ Monthly Ticket & Token Ledger Report"],
        ja: ["✓ 世界142カ国統一SLA対応", "✓ 公式レートカード明朗会計", "✓ 年間契約または月次柔軟契約", "✓ 月次チケット・工数消化レポート提出"]
      },
      rulesTitle: { zh: "服务合约周期、SLA 响应、工时核销与服务边界规则", "zh-tw": "服務合約週期、SLA 響應、工時核銷與服務邊界規則", en: "Service Commitment, SLA Response, Token Deduction & Scope Rules", ja: "保守契約期間・SLA応答・トークン消化粒度・サービス範囲規約" },
      rules: [
        {
          code: "SVC-01",
          title: { zh: "年约标准价与按月灵活协议切换", "zh-tw": "年約標準價與按月靈活協議切換", en: "Annual Commitment vs. Monthly Flex Terms", ja: "年間標準契約と月次フレキシブル契約" },
          desc: {
            zh: "包月托管支持「年约标准价（按月或按季付款，单价最优）」与「按月灵活协议（无长期绑定，单价为年约 ×1.2 系数，提前 30 天书面通知即可退订或调整方案）」。",
            "zh-tw": "支援年約標準優惠價及按月靈活協議（×1.2 係數，提前 30 天通知即可調整）。",
            en: "Choose Annual Commitment for lowest per-seat/device rates, or Monthly Flex (1.2× rate) with 30-day notice cancellation freedom.",
            ja: "単価が最もお得な「年間契約」と、長期拘束なしで30日前通知で解約可能な「月次契約（×1.2係数）」から選択可能です。"
          }
        },
        {
          code: "SVC-02",
          title: { zh: "分级 SLA 响应与全球 142 国现场到场时效", "zh-tw": "分級 SLA 響應與全球 142 國現場到場時效", en: "Tiered Response SLA & 142-Country Field Dispatch", ja: "優先度別SLA応答時間と世界142カ国オンサイト駆けつけ" },
          desc: {
            zh: "P1 严重中断事件远程 15 分钟内响应，日常桌面请求 30 分钟内响应；现场工程师覆盖全球 142 个国家 NBD（次营业日）上门，亚太及欧美核心商业城市支持 4h / 6h 紧急到场。",
            "zh-tw": "P1 嚴重故障遠程 15 分鐘內響應；全球 142 國支援次營業日 (NBD) 上門，核心城市支援 4h/6h 緊急到場。",
            en: "15-min remote response for P1 outages (30-min standard); NBD onsite field dispatch across 142 countries plus 4h/6h urgent dispatch in major metros.",
            ja: "P1重大障害は15分以内リモート応答（通常30分以内）。世界142カ国で翌営業日(NBD)訪問、主要都市では4〜6時間緊急駆けつけに対応。"
          }
        },
        {
          code: "SVC-03",
          title: { zh: "预付工时卡有效期与最小核销粒度", "zh-tw": "預付工時卡有效期與最小核銷粒度", en: "Token Validity & Minimum Billing Granularity", ja: "時間トークンの有効期限と最小消化単位" },
          desc: {
            zh: "预付工时令牌卡（20h / 50h / 100h）自激活日起有效期 12 个月；远程技术支持按 0.5 小时为最小单位核销，现场工程师上门按当地标准 2 小时起步（超出按 0.5h 累加），每次服务须经客户指定联系人确认签单。",
            "zh-tw": "預付工時卡有效期 12 個月；遠程按 0.5 小時核銷，現場上門按 2 小時起步，每次核銷均經客戶簽單確認。",
            en: "Prepaid token packs remain valid for 12 months; remote support deducts in 0.5-hour increments and onsite visits have a 2-hour minimum with user sign-off.",
            ja: "プリペイド時間パックは発行から12カ月有効。リモート作業は0.5時間単位、現地訪問は最低2時間単位（以降0.5h単位）でお客様承認のもと消化します。"
          }
        },
        {
          code: "SVC-04",
          title: { zh: "跨国集团额度共享与多专业系数折算", "zh-tw": "跨國集團額度共享與多專業係數折算", en: "Cross-Border Token Pooling & Engineer Tier Multipliers", ja: "複数国拠点でのトークン共有とエンジニアスキル係数" },
          desc: {
            zh: "集团总部采购的工时池或托管合约可跨全球 142 国子公司共享；工时卡支持按标准比率自动折算调派桌面工程师 (EUC 1.0×)、网络无线专家 (1.2×)、服务器虚拟化专家 (1.35×) 或网络安全顾问 (1.5×)。",
            "zh-tw": "工時池可跨全球 142 國分支共享，並支援按標準係數調派桌面、網絡、伺服器或網絡保安專家。",
            en: "Pool prepaid hours across all 142 country branches and dispatch EUC (1.0×), Network (1.2×), Server (1.35×), or SecOps (1.5×) specialists from one contract.",
            ja: "購入した時間パックは世界142カ国の海外拠点間で共有でき、PC保守(1.0×)・NW(1.2×)・サーバー(1.35×)・セキュリティ(1.5×)の各専門家を柔軟に呼出せます。"
          }
        },
        {
          code: "SVC-05",
          title: { zh: "席位动态浮动核算机制", "zh-tw": "席位動態浮動核算機制", en: "Monthly Seat Count True-Up", ja: "月次実ユーザー数に応じた柔軟精算" },
          desc: {
            zh: "包月托管按每月实际在册活跃员工/设备数核算：月度人员小幅入离职（±5% 以内）免频繁改签合同，季度或月度账单按实际管理台账透明对齐。",
            "zh-tw": "按實際在冊活躍員工與設備台賬動態對齊，入離職增減透明核算。",
            en: "Managed IT seat counts true up cleanly against your active monthly employee/asset roster without punitive administrative fees.",
            ja: "入退社に伴う管理対象ユーザー・端末数の増減は、月次・四半期の資産台帳レビューに基づいて透明に精算されます。"
          }
        },
        {
          code: "SVC-06",
          title: { zh: "清晰的服务边界 (RACI 纳入与排除项)", "zh-tw": "清晰的服務邊界 (納入與排除項)", en: "Clear In-Scope vs. Project Out-of-Scope Boundary", ja: "定額保守に含まれる範囲と個別プロジェクト境界" },
          desc: {
            zh: "包月全包版涵盖无限次日常远程排障、入离职账号配置、系统补丁、EDR 告警处置与约定现场支持；大规模新办公室装修弱电布线、整机房搬迁及第三方软硬件采购费用按独立商城订单透明计价。",
            "zh-tw": "涵蓋日常排障、入離職配置、補丁與監控；新辦裝修弱電工程與第三方軟硬件採購按獨立訂單透明計價。",
            en: "Covers unlimited daily BAU helpdesk, onboarding/offboarding, patching & monitoring; major office fit-outs, relocations & OEM licenses quote separately.",
            ja: "日常ヘルプデスク・入退社アカウント設定・パッチ管理・監視を定額包含。オフィス新設工事やハード/ソフト実費は個別明細として明確に分離します。"
          }
        }
      ],
      timeline: [
        { step: "第 1–2 天", title: { zh: "环境接管盘点与 ITSM 工单通道开通", "zh-tw": "環境接管盤點與工單通道開通", en: "IT Onboarding & Helpdesk Portal Setup", ja: "環境棚卸しとヘルプデスク窓口開設" }, desc: { zh: "建立企业专属中/英/日多语服务台入口（Teams / 邮件 / 热线）并梳理现有资产台账。", "zh-tw": "開通多語服務台入口並梳理現有 IT 台賬。", en: "Activate multilingual Teams/Email/Phone helpdesk and baseline asset inventory.", ja: "日・英・中対応ヘルプデスク窓口を開設し、既存IT資産を台帳化。" } },
        { step: "第 3–5 天", title: { zh: "RMM 监控探针、补丁策略与备份巡检部署", "zh-tw": "監控探針與補丁策略部署", en: "RMM Monitoring & Patch Policy Rollout", ja: "監視エージェント・パッチポリシー適用" }, desc: { zh: "静默纳管员工电脑、网络防火墙与服务器，消除未打补丁与裸奔盲区。", "zh-tw": "靜默納管終端與網絡設備，消除安全盲區。", en: "Enroll endpoints, firewalls and servers into proactive 24×7 health monitoring.", ja: "端末・NW機器へ監視設定を展開し、未適用パッチやバックアップ漏れを解消。" } },
        { step: "日常运营", title: { zh: "15–30 分钟极速响应 + 142 国按需现场派遣", "zh-tw": "極速遠程響應 + 142 國現場派遣", en: "15–30m Remote Desk + 142-Country Onsite", ja: "迅速リモート対応＋142カ国現地訪問" }, desc: { zh: "新员工 Day-1 设备准备、离职秒级锁号、故障远程与上门闭环。", "zh-tw": "新員工入職準備、離職鎖號與故障閉環。", en: "Seamless Day-1 onboarding, instant offboarding lock, and onsite field support.", ja: "入退社キッティングから現地機器トラブル駆けつけまでワンストップ運用。" } },
        { step: "每月/每季", title: { zh: "月度运维健康度与工时账单复盘 (QBR)", "zh-tw": "月度運維健康報告與工時對賬", en: "Monthly SLA Report & Quarterly Review", ja: "月次運用レポート提出・定例レビュー" }, desc: { zh: "提交工单分布、SLA 达成率、安全拦截统计与生命周期换机预算建议。", "zh-tw": "提交 SLA 達成率、安全統計與優化建議。", en: "Receive executive ticket metrics, security posture score, and IT budget roadmap.", ja: "SLA達成率・インシデント傾向・機器更新計画を経営層へ可視化報告。" } }
      ]
    },

    fixed_project_audit: {
      id: "fixed_project_audit",
      badge: { zh: "标准模版 D · 固定总价安全审计与办公室交钥匙工程", "zh-tw": "標準模版 D · 固定總價保安審計與辦公室工程", en: "Template D · Fixed-Scope Security Audits & Office Engineering", ja: "標準テンプレートD · 定額セキュリティ監査・オフィスIT構築工事" },
      quickPills: {
        zh: ["✓ 固定总价零隐形增项", "✓ 审计只读权限 / 割接非工作时段零停机", "✓ 交付中英双语正式验收报告/证书", "✓ 含上线后 14–30 天免费护航期"],
        "zh-tw": ["✓ 固定總價零隱形增項", "✓ 零業務停機安全邊界", "✓ 交付中英雙語正式驗收報告", "✓ 含上線後免費護航期"],
        en: ["✓ Fixed Scope & Locked Deliverable Price", "✓ Zero Business Downtime Guarantee", "✓ Bilingual Executive & Audit Reports", "✓ 14–30 Day Post-Go-Live Hypercare"],
        ja: ["✓ スコープ明確な定額パッケージ", "✓ 業務無停止（読取専用監査・休日切替）", "✓ 日英/中英バイリンガル完了報告書", "✓ 完了後14〜30日間の無償ハイパーケア"]
      },
      rulesTitle: { zh: "项目里程碑付款、零停机边界、变更管理与验收规则", "zh-tw": "項目里程碑付款、零停機邊界、變更管理與驗收規則", en: "Milestone Billing, Zero-Downtime Governance & Acceptance Rules", ja: "マイルストーン決済・業務無停止保証・検収およびアフターケア規約" },
      rules: [
        {
          code: "PRJ-01",
          title: { zh: "标准固定总价与里程碑付款条款", "zh-tw": "標準固定總價與里程碑付款條款", en: "Fixed Package Pricing & Milestone Billing", ja: "明朗な定額パッケージとマイルストーン決済" },
          desc: {
            zh: "按用户规模或办公工位数透明分档一口价（不含暗箱工时膨胀）：小额标准审计支持下单锁价即刻排期；大中型办公室建设与搬迁工程支持「立项预付 50% + 竣工验收签字后支付 50%」。",
            "zh-tw": "按用戶規模或工位數一口價：標準審計即刻排期；辦公室工程支援 50% 立項 + 50% 竣工驗收分期結算。",
            en: "Transparent band pricing by user/seat tier: instant booking for standard audits, or 50% kickoff / 50% acceptance milestone billing for office build/relocation projects.",
            ja: "ユーザー数・席数に応じた明快な定額料金。標準監査は即時手配、オフィス構築・移設工事は着手50%・検収完了後50%の分割決済に対応します。"
          }
        },
        {
          code: "PRJ-02",
          title: { zh: "生产环境零停机与最小权限安全红线", "zh-tw": "生產環境零停機與最小權限安全紅線", en: "Zero Production Disruption & Least-Privilege Access", ja: "本番業務無停止と最小権限アクセスの徹底" },
          desc: {
            zh: "所有项目开工前签署双向 NDA 保密协议：M365 CIS 审计仅需临时只读 Global Reader 角色，不改动任何线上策略；办公室网络割接与搬迁均安排在周五晚间或周末窗口完成并执行 Day-1 晨检。",
            "zh-tw": "開工前簽署 NDA：安全審計僅需唯讀權限零停機；辦公室割接與搬遷統一於週末非辦公時段完成。",
            en: "Mutual NDA signed pre-kickoff: CIS audits use strictly read-only Global Reader access; physical cutovers execute over weekend maintenance windows.",
            ja: "開始前にNDAを締結。クラウド監査は読み取り専用権限のみで本番変更ゼロ、オフィス移設・NW切替は週末・夜間帯に実施し営業影響を排除します。"
          }
        },
        {
          code: "PRJ-03",
          title: { zh: "标准交付工期与点位增补规则", "zh-tw": "標準交付工期與點位增補規則", en: "Guaranteed Lead Times & Transparent Change Orders", ja: "標準納期とスコープ変更時の事前合意ルール" },
          desc: {
            zh: "M365 CIS 审计标准 5–7 个工作日交付完整报告；渗透测试 7–10 个工作日；办公室开荒配合装修进度按里程碑推进。任何超出原定范围的新增需求必须事先出具书面增补单经客户确认后方可执行。",
            "zh-tw": "M365 審計 5–7 工作日交付，滲透測試 7–10 工作日；任何範圍外增項須事先書面確認。",
            en: "5–7 business days for M365 CIS audits, 7–10 days for pen-tests; any out-of-band physical drops require pre-approved written unit-rate sign-off.",
            ja: "M365監査は5〜7営業日、脆弱性診断は7〜10営業日で納品。追加配線等のスコープ変更は必ず事前に単価明記の書面承認を経て実施します。"
          }
        },
        {
          code: "PRJ-04",
          title: { zh: "权威合规交付物与审计留痕", "zh-tw": "權威合規交付物與審計留痕", en: "Audit-Ready Documentation & Certificates", ja: "監査提出可能な公式ドキュメント・証明書一式" },
          desc: {
            zh: "严格按国际基准交付完整文档包：如 CIS Benchmark 红黄绿得分卡 + 30-60-90 天整改表、网络拓扑与机柜端接竣工图、Wi-Fi 实测热力图，或符合 ISO 27001 / NIST 800-88 的序列号级硬盘销毁证书。",
            "zh-tw": "交付完整合規文檔：CIS 評分卡與修復路線圖、機櫃竣工圖與 Wi-Fi 熱力圖、或 ISO 序列號級數據銷毀證書。",
            en: "Deliverables meet external auditor scrutiny: CIS RAG scorecards, as-built rack/port diagrams, Wi-Fi heatmaps, or serialized NIST 800-88 / ISO ITAD certificates.",
            ja: "本社監査やISO審査にそのまま提出できるCISスコアカード、竣工配線図・Wi-Fiヒートマップ、シリアル番号入りデータ消去証明書を納品。"
          }
        },
        {
          code: "PRJ-05",
          title: { zh: "免费复测验证 / 上线护航期 (Hypercare)", "zh-tw": "免費複測驗證 / 上線護航期 (Hypercare)", en: "Included Retest Validation & Post-Go-Live Hypercare", ja: "無償再診断（リテスト）および稼働後ハイパーケア保証" },
          desc: {
            zh: "安全审计与渗透测试在客户完成高危项修复后，包含 1 次免费复测并出具复测闭环证明；新办公室工程竣工投产后享 14–30 天 Hypercare 护航期，免费微调无线信道、VLAN 策略与工位连通性。",
            "zh-tw": "安全測試含修復後 1 次免費複測閉環；辦公室工程竣工後享 14–30 天免費護航微調期。",
            en: "Security assessments include 1 complimentary remediation re-verification; office fit-outs include 14–30 days of post-move hypercare tuning.",
            ja: "セキュリティ診断は是正後の無償再テスト1回を標準包含。オフィス構築工事は稼働開始後14〜30日間の無償微調整（ハイパーケア）を保証します。"
          }
        },
        {
          code: "PRJ-06",
          title: { zh: "跨国总部标准在海外分支的 1:1 复刻", "zh-tw": "跨國總部標準在海外分支的 1:1 復刻", en: "Global HQ Standard Replicated Across 142 Countries", ja: "本社IT・セキュリティ基準の海外拠点1:1展開" },
          desc: {
            zh: "博迅工程项目管理办公室（PMO）采用统一施工与验收模版，无论新办公室位于香港、新加坡、上海、东京、胡志明市、迪拜还是法兰克福，均按总部统一网络命名、安防标准与文档规范交付。",
            "zh-tw": "博迅 PMO 採用統一驗收標準，無論香港、新加坡、東京、越南或歐美分支均 1:1 落地總部規範。",
            en: "Brocent PMO enforces identical cabling, VLAN, Wi-Fi and security templates whether your branch opens in HK, Singapore, Tokyo, Vietnam, Dubai or London.",
            ja: "香港・シンガポール・中国・東京・ベトナム・欧米など142カ国どこでも、本社のVLAN・Wi-Fi・セキュリティ標準を同一品質で構築します。"
          }
        }
      ],
      timeline: [
        { step: "阶段 01", title: { zh: "签署 NDA、范围锁定与启动会 (Kickoff)", "zh-tw": "簽署 NDA、範圍鎖定與啟動會", en: "NDA, Scope Freeze & Technical Kickoff", ja: "NDA締結・要件確定・キックオフ" }, desc: { zh: "确认租户规模或办公室平面图、排期表与双方接口人。", "zh-tw": "確認租戶規模或平面圖與項目排期。", en: "Confirm tenant scope or floorplan CAD, schedule & stakeholders.", ja: "対象テナントまたはフロア図面・工程表を確定します。" } },
        { step: "阶段 02", title: { zh: "深度取证扫描 / 现场弱电机柜施工", "zh-tw": "深度掃描取證 / 現場機櫃施工", en: "Deep Assessment / On-Site Engineering Execution", ja: "詳細診断実施 / 現地ケーブリング・機器構築" }, desc: { zh: "顾问逐项采集基线证据，或驻场工程队完成布线、上架与无线调优。", "zh-tw": "顧問採集配置證據，或工程隊完成布線上架。", en: "Consultants audit 85+ controls or field engineers build racks & Wi-Fi.", ja: "専門コンサルタントによる診断、または現地構築工事を実施。" } },
        { step: "阶段 03", title: { zh: "正式双语报告汇编 / 竣工压力测试验收", "zh-tw": "雙語報告交付 / 竣工測試驗收", en: "Executive Report / As-Built UAT Sign-Off", ja: "バイリンガル報告書提出 / 竣工テスト検収" }, desc: { zh: "管理层汇报解读会（Walkthrough）并移交全套可审计交付文档。", "zh-tw": "舉辦管理層解讀會並移交全套驗收文檔。", en: "Executive readout session plus full handover documentation pack.", ja: "経営層向け報告会および全竣工図書・証明書の引き渡し。" } },
        { step: "阶段 04", title: { zh: "整改复测闭环与长期托管无缝衔接", "zh-tw": "整改複測閉環與長期託管銜接", en: "Remediation Retest & Hypercare Handover", ja: "是正確認・ハイパーケアおよび運用保守移行" }, desc: { zh: "提供修复验证或 Day-1 驻场护航，可按需一键转入日常包月托管。", "zh-tw": "提供修復複測與上線護航，可無縫轉入日常託管。", en: "Complimentary retest / Day-1 hypercare with optional ongoing Managed IT.", ja: "是正後の再確認と初期稼働フォローを実施。定額保守への移行も可能。" } }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. PRODUCT-SPECIFIC RICH DOSSIERS FOR ALL 33 PRODUCT FAMILIES
     (详细产品描述 · 痛点与架构价值 · 3大企业选型场景 · 12+项核心技术规格参数 ·
      产品专属订阅/采购补充规则 · 交付清单 · 深度采购FAQ)
     ------------------------------------------------------------------------ */
  const PRODUCT_DOSSIERS = {
    "m365-cis-audit": {
      archetype: "fixed_project_audit",
      overview: [
        "超过 82% 的企业商业邮件诈骗（BEC 财务汇款劫持）并非因为微软云本身被攻破，而是企业开通 Microsoft 365 后长期沿用松散的出厂默认配置：例如旧版协议未封禁、管理员未强制防钓鱼 MFA、黑客潜伏后植入「隐藏收件箱自动转发并删除规则」、或 SharePoint 存在大量任何人可访问的匿名外链。",
        "博迅（Brocent）Microsoft 365 CIS 安全基准深度审计严格对标国际互联网安全中心《CIS Microsoft 365 Foundations Benchmark v3.1》L1/L2 标准，由博迅资深信息安全顾问通过只读权限对 Entra ID、Exchange Online、SharePoint/OneDrive、Microsoft Teams 与 Defender 审计日志进行 85+ 项配置级排查，在 5–7 个工作日内交付董事会可读的红黄绿风险评分卡与 30-60-90 天可执行加固路线图。"
      ],
      capabilities: [
        { title: "Entra ID 身份与特权账户治理", desc: "全面核查 Global Admin 特权账号数量、紧急破窗账号配置、旧版认证协议拦截、异地不可能旅行告警及条件访问（Conditional Access）覆盖盲区。" },
        { title: "Exchange 邮件防钓鱼与隐藏规则取证", desc: "逐个邮箱扫描异常自动外部转发规则、隐藏委派权限，深度校验 SPF / DKIM / DMARC 强拒策略及外部仿冒高管同名邮件醒目标记。" },
        { title: "SharePoint / OneDrive 敏感数据外泄排查", desc: "盘点全租户对外公开的匿名分享链接（Anyone Links）、外部来宾（Guest）过期滞留权限与非受管个人电脑同步下载控制。" },
        { title: "Teams 外部协作与安全审计日志留存", desc: "检查外部陌生域私聊与恶意文件投递权限、第三方未授权 OAuth 应用高危授权（Consent Phishing），以及统一审计日志（UAL）留存合规性。" }
      ],
      scenarios: [
        { tag: "高频刚需 · 10–35人企业", title: "从未做过安全体检、依赖默认配置的成长型企业", rec: "推荐选择 1–10 或 11–25 用户档位 + 勾选代办加固整改包，一周内堵死 BEC 邮件诈骗与密码喷洒漏洞。" },
        { tag: "合规迎审 · 35–150人机构", title: "面临母公司审计、ISO 27001 / SOC2 或金融客户尽调", rec: "推荐 26–60 或 61–150 用户档位，交付的中英双语 CIS Benchmark 对照报告可直接作为第三方客户安全尽调证明。" },
        { tag: "事后加固 · 疑似异常租户", title: "曾发生员工收到钓鱼邮件或异地异常登录告警", rec: "先通过深度审计彻底清查潜伏的 OAuth 恶意应用与隐藏收件箱规则，避免单改密码后黑客依然保持持久化后门。" }
      ],
      specs: [
        ["审计遵循国际基准", "CIS Microsoft 365 Foundations Benchmark v3.1 (Level 1 & Level 2)"],
        ["核查安全控制项数量", "85+ 项标准化技术配置点 + 租户恶意持久化后门排查"],
        ["覆盖 M365 核心组件", "Entra ID (Azure AD) · Exchange Online · SharePoint · OneDrive · Teams · Purview 审计日志"],
        ["所需客户授权级别", "仅需临时只读 Global Reader + Security Reader（零写入权限、零停机风险）"],
        ["适用许可证版本", "兼容 Business Basic / Standard / Premium 及 Enterprise E3 / E5 混合租户"],
        ["标准交付周期", "授权开通后 5–7 个工作日完成取证、分析与管理层解读汇报"],
        ["报告语言与格式", "中英双语（支持繁/日定制）：高管摘要 PDF + 85项逐条配置证据 Excel 矩阵"],
        ["限时优惠规则", "年终促销码 YE26-M365AUDIT 已自动扣减 15%（有效期至 2026-12-31）"],
        ["整改后免费复测", "客户或博迅完成 P1/P2 高危项修复后，30 天内免费执行 1 次复测并更新达标分数"]
      ],
      ruleOverrides: [
        { code: "AUD-优惠", title: "年终 85 折自动锁价（YE26-M365AUDIT）", desc: "当前商城展示价格已自动扣减 15% 优惠（如 11–25 用户档由原价 US$990 直降至 US$841.50），生成正式报价单后价格锁定至 2026-12-31。" },
        { code: "AUD-超限", title: "150 用户以上或跨多租户集团计费规则", desc: "单租户超过 150 名活跃授权用户、或集团拥有多个独立 M365 Tenant 需合并审计时，按多租户合并工程量阶梯核定，绝不按人头线性暴涨。" }
      ],
      deliverables: [
        "《Microsoft 365 CIS 安全基准高管风险评分报告》（PDF 双语版，含当前得分 vs 行业基线对比）",
        "《85+ 项安全控制点逐项取证与修复操作手册》（Excel 工程师落地表，精确到管理后台开关路径）",
        "《全租户外部转发规则、特权管理员与高危第三方 OAuth 应用清册》",
        "60 分钟管理层与 IT 负责人线上报告解读会（Walkthrough）+ 30 天内整改后免费复测验证 1 次"
      ],
      extraFaqs: [
        { q: "我们只有 Microsoft 365 Business Basic / Standard（没有 E5），也能做这项审计吗？", a: "完全可以。审计顾问会根据您当前持有的许可证级别（如 Basic/Standard vs Premium/E3），区分哪些高危项无需增购任何许可证即可立即免费加固（通常占 70% 以上风险点！），哪些进阶能力建议仅针对高管财务核心席位按需升级。" },
        { q: "审计报告发现问题后，我们内部没有专职安全人员怎么落地修改？", a: "您可以在详情页直接勾选「加购：博迅安全工程师代办加固整改包（US$950）」，博迅工程师将制定分批灰度计划（先小范围测试再全员启用 MFA/条件访问/DMARC），确保员工办公不中断的前提下把安全分提升至 90+。" }
      ]
    },

    "managed-it-plan": {
      archetype: "managed_service",
      overview: [
        "对于在亚太、欧美多地设有办公室的跨国企业或 15–200 人成长型团队，自聘专职 IT 往往面临「成本高昂（单名工程师年薪加社保动辄数万美金）、请假离职即断档、懂桌面却不懂网络安全与防火墙、外地分支无人管」四大困境。",
        "博迅（Brocent）企业 IT 全面托管外包（Managed IT Support）将您全球分支的日常桌面支持、入离职设备与账号流转、24×7 终端监控补丁、云租户管理及当地现场上门整合成透明的「按席位包月订阅」。一套合同覆盖全球 142 个国家，直接调取官方 PRICING_CARD 与 PRICE_BOARD 当地货币标准单价，花费不到半名全职员工的成本即可拥有完整的多语种二三线专家团队。"
      ],
      capabilities: [
        { title: "多语种服务台极速响应 (中/粤/英/日)", desc: "员工通过 Teams、邮件或直线电话一键报障，商业版与旗舰版享 15–30 分钟首次响应，解决 Outlook、打印、VPN、系统卡顿与软件安装。" },
        { title: "标准化入离职 IT 全生命周期闭环", desc: "新员工入职前完成电脑装机、标准软件与邮箱权限准备；员工离职通知发出后 15 分钟内跨平台锁定 M365、VPN、云盘与终端设备锁。" },
        { title: "主动式 RMM 监控、自动补丁与防勒索巡检", desc: "后台自动推送 Windows / macOS 安全更新与高危漏洞补丁，实时监测硬盘寿命、防病毒探针在线率与备份任务成败，防患于未然。" },
        { title: "142 国本地现场工程师联动上门", desc: "遇到断网、硬件损坏或会议室故障无法远程解决时，直接触发当地博迅驻地工程师上门排障（Business / Premium 方案已含现场支持权益）。" }
      ],
      scenarios: [
        { tag: "轻量起步 · Essentials 基础远程版", title: "纯云端办公、几乎无本地机房的 10–30 人精简办公室", rec: "选 Essentials 版：享完整工作时间无限次远程帮助台 + 自动补丁与基础监控，偶尔需要上门时按单次或工时卡按需呼叫。" },
        { tag: "主力首选 ★ · Business 商业全包版", title: "需要远程+定期/故障现场上门全兜底的 20–150 人主力分支", rec: "80% 企业客户首选 Business 版：包含远程无限支持 + 现场上门排障 + 入离职管理 + 供应商宽带代协调，预算完全封顶可控。" },
        { tag: "高敏金融/高管 · Premium 7×24 旗舰版", title: "跨时区运营、私募基金/律所/医疗或需满足监管合规审计", rec: "选 Premium 版：升级 7×24 全天候关键响应、高级威胁检测策略运营、季度安全合规基线审计与虚拟 CIO 预算规划。" }
      ],
      specs: [
        ["计费基准单位", "按受管活跃员工席位 / 月（每位员工默认含 1 台主力电脑 + 1 台移动设备支持）"],
        ["全球直营本币定价市场", "香港(HKD) · 新加坡(SGD) · 中国大陆(CNY) · 日本(JPY) · 台湾(TWD) · 马来(MYR) · 越南 · 泰国 · 印尼 · 印度 · 韩国 · 菲律宾 · 澳门 · 澳大利亚 + 其余128国"],
        ["服务台支持语言", "普通话 · 粤语 · 英语 · 日语（按分支机构所在地习惯无缝服务）"],
        ["首次响应 SLA", "Premium: ≤15 分钟 (7×24 P1) · Business: ≤30 分钟 · Essentials: ≤1 工作小时"],
        ["现场上门排障权益", "Essentials: 远程为主(现场按工时计) · Business: 含约定现场故障上门 · Premium: 含优先现场与驻场巡检"],
        ["终端纳管工具栈", "企业级 RMM 远程监控与补丁引擎 + ITSM 透明工单系统 + IT 资产配置库 (CMDB)"],
        ["入离职账号与整机准备", "全版本包含远程账号开通与离职秒级封禁；Business/Premium 含标准新机初始化装机"],
        ["机房网络与服务器协同", "免费提供基础连通性监控与运营商报修协调；深度核心机房运维可叠加设备维保包"],
        ["月度运维报告", "每月 5 号前自动投递上月工单明细、SLA 达成率、补丁合规率与资产异动报表"]
      ],
      deliverables: [
        "企业专属多语种 IT 服务台接入指南（员工一页纸报障卡：热线 / 专属邮箱 / Teams 插件）",
        "《企业 IT 资产与软件许可初始化盘点台账 (CMDB Excel/在线视图)》",
        "全员终端 RMM 健康监控与自动化安全补丁策略部署",
        "月度《IT 服务 SLA 与安全健康度运营报告》及季度架构优化复盘会"
      ],
      extraFaqs: [
        { q: "我们在香港有 25 人、新加坡有 10 人、东京有 8 人，需要签三份不同供应商的合同吗？", a: "不需要！这正是博迅的核心优势——您既可以由总部统一签一份主服务协议（MSA）合并结算，也可以按香港 HKD、新加坡 SGD、日本 JPY 分别向当地子公司开具本地合规账单，三地共享同一套 ITSM 工单台账与统一安全标准。" },
        { q: "公司已经有内部 IT 经理了，还可以采购博迅包月托管吗？", a: "非常普遍（Co-Managed IT 共管模式）：内部 IT 总监专注于集团 ERP/AI 数字化项目与业务系统，把繁琐的一线员工日常报障、海外分支现场跑腿与 7×24 监控补丁交给博迅团队兜底。" }
      ]
    },

    "bitdefender-gravityzone": {
      archetype: "cloud_subscription",
      overview: [
        "传统免费杀毒或系统自带防护面对现代无文件勒索软件（Fileless Ransomware）、凭证窃取与供应链攻击时极易被静默绕过；而部分欧美顶级 EDR 动辄每台每年近 200 美金且必须另配专职安全分析师才能看懂告警。",
        "Bitdefender GravityZone 是连续多年在 AV-Comparatives 与 MITRE ATT&CK 评测中斩获最高检出率与最低误报率的企业级统一终端安全平台。博迅通过 FINOS 渠道直连亚太官方阶梯价格库（有效期至 2027-05-04），将防病毒、反勒索自动回滚、风险漏洞评估、EDR 攻击链可视化乃至 24×7 原厂安全专家代值守（MDR）整合在极轻量的单一探针内，数量满 25 / 50 / 100 席自动触发大幅阶梯直降。"
      ],
      capabilities: [
        { title: "勒索软件实时行为拦截与自动回滚", desc: "一旦监测到异常进程试图批量加密文档，毫秒级终止恶意进程并自动从安全缓存无损恢复被篡改文件。" },
        { title: "单一轻量探针覆盖全平台系统", desc: "同一套云端控制台统一纳管 Windows 10/11、macOS、Linux 物理机及 VMware/Hyper-V/公有云 Windows/Linux 服务器，无需自建本地管理服务器。" },
        { title: "跨端点 EDR 攻击溯源与一键隔离", desc: "ATS / Ultra / MDR 版本完整记录黑客入侵入口（如钓鱼宏文档 → PowerShell → 横向移动），支持管理员远程一键断网隔离受感染主机。" },
        { title: "24×7 原厂 MDR 威胁狩猎专家值守", desc: "MDR Foundations / Enterprise 版本由 Bitdefender 全球 SOC 资深分析师 7×24 全天候实时研判告警并主动遏制真实入侵，解决中小企业缺安全专家痛点。" }
      ],
      scenarios: [
        { tag: "高性价比合规基线 · 5–50台", title: "替代个人版杀毒、满足防勒索与基础合规的办公电脑", rec: "选 Core 或 Advanced Business Security (5席起订)：百席单价低至 US$24.30–$34.45/席/年，即刻拥有集中云管控与勒索防护。" },
        { tag: "主流企业推荐 ★ · 25–200台", title: "需要完整 EDR 入侵溯源、漏洞扫描与无文件攻击拦截", rec: "选 Enterprise Security (ATS/EDR) 或 GravityZone Ultra：满足集团网络安全保险（Cyber Insurance）与客户安全审计对 EDR 的硬性要求。" },
        { tag: "7×24 托管安全 · 50台以上", title: "没有专职 24 小时安全值班团队、怕半夜被勒索加密", rec: "选 MDR Foundations (50席起订)：平均每台每月仅约 3.5–5 美金即可获得原厂 24×7 人类安全专家全天候监控与应急隔离。" }
      ],
      specs: [
        ["部署架构", "Bitdefender GravityZone 云端多租户/独立控制台（无需采购本地管理服务器硬件）"],
        ["支持终端操作系统", "Windows 10 / 11 · macOS (Intel & Apple Silicon M1–M4) · 主流企业版 Linux"],
        ["支持服务器工作负载", "Windows Server 2016 / 2019 / 2022 / 2025 · RHEL / Ubuntu / Debian / SUSE · VMware / AWS / Azure"],
        ["核心防护模块", "机器学习反恶意软件 · 勒索软件自动缓解回滚 · 网络攻击防御 (Exploit Defense) · 网页反钓鱼过滤 · 外设U盘管控"],
        ["EDR / XDR 溯源能力", "ATS (含 Cloud Sandbox 沙箱与风险管理) · Ultra & MDR (含全量 EDR 攻击链图谱与远程终端响应)"],
        ["终端资源占用", "单一融合探针架构，日常空闲内存占用极低，不拖慢办公笔记本编译与表格运算"],
        ["阶梯计价跳档节点", "Core/Adv/ATS/Ultra: 5–24席 / 25–49席 / 50–99席 / 100+席 四级自动降价；MDR 系列: 50–99席 / 100+席"],
        ["FINOS 目录价有效期", "当前公开阶梯目录价锁定有效至 2027-05-04（支持选配 1年 / 2年 / 3年锁价周期）"]
      ],
      ruleOverrides: [
        { code: "BD-起订", title: "各版本最低起订席位数 (MOQ) 规则", desc: "Core / Advanced / ATS / Ultra 标准最低起订量为 5 席；含 24×7 人工 SOC 值守的 MDR Foundations 与 MDR Enterprise 原厂最低起订量为 50 席（切换至 MDR 版本时系统自动将起订数量对齐至 50 席）。" },
        { code: "BD-混配", title: "办公电脑与服务器混合授权规则", desc: "标准重力区商业套件支持按原厂比例覆盖办公 PC 与常规 Windows/Linux 服务器（通常服务器占比不超过总授权数的 30–35%）；纯数据中心大量虚拟机可联系博迅配置 Server 专项授权。" }
      ],
      deliverables: [
        "企业专属 Bitdefender GravityZone 云端管理控制台管理员账号与激活许可证密钥",
        "Windows / macOS / Linux 定制静默安装包（支持通过 Intune / Jamf / 域控 GPO 一键批量推送）",
        "如勾选加购部署包：含博迅工程师防勒索强策略调优、旧杀毒软件干净卸载脚本与测试演练验证",
        "正式商业发票与原厂授权书（可供客户合规审计备案）"
      ],
      extraFaqs: [
        { q: "员工电脑原本装了其他杀毒软件（如趋势、赛门铁克、卡巴斯基或迈克菲），切换麻烦吗？", a: "GravityZone 安装包内置主流竞品自动检测与静默卸载模块，配合博迅工程师分批灰度推送策略，员工在后台无感重启一次即可平滑完成替换。" },
        { q: "订购 1 年和订购 3 年锁价版在价格上怎么计算？", a: "在上方规格区点击「2年订阅 (省5%)」或「3年锁价订阅 (省10%)」，系统会在当前命中的数量阶梯价基础上再叠加多年期折扣，并在三年内彻底免疫汇率与原厂涨价。" }
      ]
    },

    "prepaid-token-card": {
      archetype: "managed_service",
      overview: [
        "许多跨国企业在亚太、欧洲、美洲或新兴市场设有 3–15 人的销售代表处、研发小组或零售门店——平时总部远程就能管，但一旦遇到当地断网、路由器死机、新买服务器要上架、高管电脑黑屏或员工离职要现场收电脑，总部 IT 飞过去既来不及、差旅费又高达数千美金。",
        "博迅（Brocent）全球 142 国预付工程师工时令牌卡（Global IT Engineering Token Card）直接绑定官网公开 `PRICE_BOARD` 全球 142 国实时工时费率表：一次充值 20h / 50h / 100h（相比零散单次呼叫立省 5%–15%），即可按需在东京、新加坡、香港、上海、胡志明市、悉尼、迪拜、伦敦、法兰克福、圣保罗等全球 142 个国家随时呼叫当地博迅双语工程师现场或远程支援。"
      ],
      capabilities: [
        { title: "全球 142 国官方标准费率一键切换", desc: "支持 19 种主要国家本地货币开票结算及全球 USD/EUR 统签，彻底告别每次临时找陌生外包询价议价的漫长审批。" },
        { title: "四大技术专业栈按透明系数随心调派", desc: "同一张工时卡既可呼叫桌面支持 EUC (1.0×)，也可按标准系数呼叫网络无线工程师 (1.2×)、服务器存储专家 (1.35×) 或网络安全应急专家 (1.5×)。" },
        { title: "NBD 次日上门与核心城市 4h/6h 紧急救援", desc: "覆盖全球 142 国 NBD 次营业日现场派遣，并在官方 PRICE_BOARD 标注的核心商业城市支持 6 小时内紧急带备件/工具上门。" },
        { title: "每单电子签收与月度余额流水账单", desc: "每次远程或现场服务完成后发送工时核销单（列明处理人、时长与剩余小时数），财务与 IT 总监随时掌控全球运维消耗。" }
      ],
      scenarios: [
        { tag: "灵活用工 · 20 小时入门卡", title: "海外分支刚设立、偶发需要现场跑腿与远程二线支援", rec: "选 20 小时标准令牌卡：免去每次走采购立项审批流程，12 个月内随叫随到。" },
        { tag: "跨国主力 ★ · 50 小时进阶卡 (约95折)", title: "在 2–5 个国家设有小型办公室或门店的跨国团队", rec: "选 50 小时进阶卡：支持多国分支共用同一工时池，兼顾日常排障与小型设备更换上架。" },
        { tag: "集团储备 · 100 小时企业池 (约9折)", title: "总部集中管控全球数十个网点，需兜底全球现场 Smart Hands", rec: "选 100 小时集团年框池：单价最优，配备专属调度经理协调全球多时区并发工单。" }
      ],
      specs: [
        ["覆盖国家与地区数量", "全球 142 个官方直达国家（亚洲38 · 欧洲45 · 美洲23 · 非洲32 · 大洋洲4）"],
        ["可选工时卡面额", "20 小时标准卡 · 50 小时进阶卡 · 100 小时集团共享池 · 10 小时后付费单次包 (+5%)"],
        ["工时卡有效期", "自订单生效日起 12 个自然月（到期续购可将未使用余量平滑顺延 90 天）"],
        ["专业级别折算系数", "桌面/终端 EUC: 1.0× · 网络与Wi-Fi: 1.2× · 服务器与虚拟化: 1.35× · 网络安全加固: 1.5×"],
        ["最小计费核销粒度", "远程技术支持：0.5 小时起（超出按 0.5h 计）；现场工程师上门：2.0 小时起（超出按 0.5h 计）"],
        ["工作时段与非工作时段", "标准费率适用于当地周一至周五 09:00–18:00；夜间/周末/法定假日紧急割接按 1.5×–2.0× 倍率扣减工时"],
        ["紧急上门 SLA (6h)", "支持香港、新加坡、上海/北京/深圳、东京、台北、吉隆坡、伦敦、阿姆斯特丹等核心城市 6h 快速到场"],
        ["结算与开票币种", "支持 19 种当地货币直接开具对公发票，或集团总部 USD / HKD / SGD / EUR 统一结算"]
      ],
      deliverables: [
        "企业专属《博迅全球 142 国工时令牌账户激活函》与唯一集团调度编号",
        "全球 7×24 紧急报障与现场派遣预约直通入口",
        "每次现场/远程任务《工程师服务完工确认单 (Service Worksheet)》",
        "月度《全球各分支工时消耗与余额对账单》"
      ],
      extraFaqs: [
        { q: "如果我在香港买了 50 小时工时卡，中途需要派工程师去德国慕尼黑或越南河内办公室现场处理断网，怎么扣工时？", a: "完全无需重新签合同！系统直接按官网公开 `PRICE_BOARD` 中德国（US$86/h）与香港基线费率的透明等值比例自动折算扣减小时数，一张卡即可通行全球 142 国。" },
        { q: "现场工程师上门可以帮忙带网线、模块或做机柜理线吗？", a: "工程师上门标配便携测线仪、Console 调试线、电动工具与常规水晶头扎带；如需采购交换机、AP、跳线或大容量硬盘，可在商城同单选购由工程师带货上门安装。" }
      ]
    },

    "microsoft-365-csp": {
      archetype: "cloud_subscription",
      overview: [
        "Microsoft 365 是全球企业协同办公与零信任身份管理的数字底座。然而企业直接用信用卡在官网零散绑卡购买常遇到三大痛点：缺乏香港/新加坡本地商业账单或中国大陆 6% 增值税专用发票、员工离职与跨区主体许可证混乱、以及缺乏双语 CSP 工程师协助排查邮件退信与租户安全策略。",
        "博迅作为微软授权云解决方案提供商（CSP），通过 FINOS 实时同步中国香港（HKD）、新加坡（SGD）及中国大陆（CNY 含 6% 专票，世纪互联或全球版合规路由）三大结算区公开目录价：不仅与官方透明对标、支持对公月结/年结开票，更支持将分散在信用卡或其他代理商的现有租户零停机平滑纳管。"
      ],
      capabilities: [
        { title: "港 / 新 / 中三地主体合规分账与 6% 专票", desc: "支持集团按员工所属劳动合同主体分别开具香港 HKD Invoice、新加坡 SGD Tax Invoice 或中国大陆 6% 增值税专用发票。" },
        { title: "全版本灵活混搭 (Mix & Match)", desc: "同一企业租户内可自由混配：一线门店员工用 Business Basic，职能部门用 Business Standard，高管研发配 Business Premium 或 E3，大幅节省 25%–40% 许可总成本。" },
        { title: "Business Premium 一站式替代多重单点软件", desc: "商业高级版原生包含桌面版 Office + Intune 跨平台设备管控 + Entra ID 条件访问 + Defender 商业防勒索，是 300 人以下企业性价比最高的安全办公底座。" },
        { title: "Copilot AI 与 Teams 会议室无缝扩展", desc: "支持随时在同一租户叠加 Microsoft 365 Copilot 企业级 AI 助手、Teams Rooms Pro 会议室许可或 Exchange Online 大容量归档包。" }
      ],
      scenarios: [
        { tag: "轻量云协作 · Business Basic", title: "一线门店、客服或仅需企业邮箱 + Teams + 网页版 Office 岗位", rec: "选 Business Basic：含 50GB 企业邮箱与 1TB OneDrive，成本极低且全员纳入统一组织架构。" },
        { tag: "办公主力 ★ · Business Standard", title: "需要正版桌面端 Word / Excel / PowerPoint / Outlook 的标准岗位", rec: "选 Business Standard：每账号最多可在 5 台电脑 + 5 台平板 + 5 部手机激活正版桌面客户端。" },
        { tag: "安全合规首选 ★ · Business Premium", title: "希望统一管控公司电脑/手机、防范邮件诈骗与数据外泄的企业", rec: "选 Business Premium：相比单买 Office + MDM + 条件访问立省超 40%，强烈推荐财务、高管与全员标配。" }
      ],
      specs: [
        ["授权供应渠道", "Microsoft 官方授权 CSP (New Commerce Experience / NCE 商业协议)"],
        ["单租户席位上限", "Business 系列各版本最高 300 席/版本（超出可无缝混配 Enterprise E3 / E5 无上限）"],
        ["桌面版 Office 客户端", "Standard / Premium / Apps / E3 均支持每用户 5 台 PC/Mac + 5 台平板 + 5 部手机安装"],
        ["Exchange 企业邮箱容量", "Basic / Standard / Premium 标配 50GB 邮箱；Enterprise E3 标配 100GB + 无限自动扩展归档"],
        ["OneDrive 云存储空间", "全系用户标配 1TB 企业级加密 OneDrive 云盘（加上全公司共享 SharePoint 站点库）"],
        ["Intune & 条件访问安全", "Business Premium 与 Enterprise E3 原生包含 Microsoft Intune MDM/MAM 及 Entra ID P1 条件访问"],
        ["支持结算币种与税票", "香港区 HKD (未税) · 新加坡区 SGD (未税) · 中国大陆区 CNY (已含 6% 增值税专用发票)"],
        ["开通与增席时效", "工作时间确认订单后 1–4 小时自动注入客户现有或新建 Microsoft 365 租户"]
      ],
      ruleOverrides: [
        { code: "MS-NCE", title: "微软全球 NCE 订阅承诺与 72 小时退改窗口", desc: "本目录展示价格为微软 NCE「年约承诺（Annual Commitment）」标准月折算单价：订单开通后 72 小时内可免费退订或减席；超过 72 小时后该年度周期内席位数锁定（可随时增席或原位升级更高版本，不可中途减席，到期续约前可自由减席）。如需随时可减席的 NCE 按月灵活计划，按微软全球政策加收 20% 溢价。" },
        { code: "MS-CN", title: "中国大陆区（CNY 含 6% 专票）版本说明", desc: "切换至「中国大陆 (CNY 含6%专票)」时，价格直接同步 FINOS 大陆正规渠道含税人民币目录价，可用于一般纳税人进项抵扣；请注意大陆世纪互联运营版与全球版租户数据物理隔离，下单时博迅顾问将为您二次确认租户归属区。" }
      ],
      deliverables: [
        "Microsoft 365 官方商业授权席位（直接注入贵司 `*.onmicrosoft.com` 独立租户后台）",
        "对公商业账单（HKD / SGD）或中国大陆 6% 增值税专用发票（CNY）",
        "《现有租户 CSP 合作伙伴关联零停机指引》（适用于老租户平滑转入续费客户）",
        "如勾选迁移部署包：含企业自定义域名 DNS/SPF/DKIM 解析配置与历史邮件平滑搬家"
      ],
      extraFaqs: [
        { q: "我们公司现在已经在用 Microsoft 365（之前绑老板个人信用卡或在别家代理买的），转到博迅开票会影响员工收发邮件吗？", a: "100% 零停机、零数据变动！只需在贵司 M365 管理中心点击一次微软官方合作伙伴授权链接，即可在同一租户内新增或接力续费博迅 CSP 许可证，所有员工邮箱、Teams 聊天记录与 OneDrive 文件原封不动。" },
        { q: "Microsoft 365 自带回收站，为什么很多企业还会顺带加购 AvePoint 第三方云备份？", a: "微软遵循「责任共担模型」——微软保障机房不宕机，但如果员工离职恶意彻底清空回收站、或中了勒索病毒同步加密了 OneDrive，超过保留期后微软无法为您恢复。因此合规企业通常会搭配 AvePoint 每日 4 次独立异地备份。" }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     3. SMART CATEGORY & PRODUCT SPEC GENERATOR FOR REMAINING 28 FAMILIES
        (& ANY FUTURE 100,000+ FINOS INGESTED SKUs!)
     Guarantees EVERY SINGLE ONE of the 33 products has rich, domain-accurate
     overview paragraphs, 4 capability cards, 3 sizing scenarios, 10-12 spec rows,
     standardized subscription/hardware/service rules, deliverables & 4 FAQs!
     ------------------------------------------------------------------------ */
  const CATEGORY_TEMPLATES = {
    "pc-office": {
      archetype: "commercial_hardware",
      specBuilder: function (p, v, cty) {
        const isApple = p.brand === "Apple";
        const isMini = p.l2 === "desktops";
        const isWs = p.l2 === "workstations";
        return [
          ["品牌与产品线", `${p.brand} 企业商用原厂直采系列（非家用消费级产品线）`],
          ["当前选中原厂料号 (MPN)", `${v.sku} — ${v.label.zh || v.label.en}`],
          ["设备形态与定位", isMini ? "1L 超小型商用微型台式主机（支持显示器 VESA 隐身背挂）" : isWs ? "ISV 专业认证移动图形/AI 工程工作站" : isApple ? "Apple Silicon M系列企业商用笔记本（支持 ABM 监管锁）" : "轻薄高耐久旗舰商用办公笔记本（通过 MIL-STD-810H 军规测试）"],
          ["预装商业操作系统", isApple ? "macOS 企业版（原生兼容 Jamf Pro / Microsoft Intune DEP 零接触纳管）" : "正版 Windows 11 Pro 商用专业版（支持 BitLocker 全盘加密、域加入与 Intune Autopilot）"],
          ["企业级硬件安全芯片", isApple ? "Apple Secure Enclave 安全隔区芯片 + Touch ID 生物识别 + 硬件级文件保险箱" : "独立硬件 dTPM 2.0 安全芯片 + 物理防窥摄像头快门 + 企业级 BIOS 固件防护"],
          ["接口与扩展性", isMini ? "双 DisplayPort/HDMI 多屏输出 · 千兆 RJ45 有线网口 · 多组高速 USB-A / USB-C" : "双 Thunderbolt 4 / USB4 全功能雷电口 · HDMI 外接投影 · 高速 Wi-Fi 6E / Wi-Fi 7"],
          ["跨国键盘与电源适配", `支持按交付国 (${cty.name.zh} ${cty.id}) 选配 US英文 / 繁体 / 日文JIS / 欧洲键盘及当地认证电源线`],
          ["原厂商用保修基准", "标配原厂商用保修（可在上方规格栏一键升级至 3年 NBD 次营业日上门或 5年全保修）"],
          ["供货与调拨枢纽", `${cty.hub} 授权总代（Ingram Micro 等）全新未拆封直供，附完整 S/N 序列号验收单`]
        ];
      },
      capabilities: [
        { title: "商用长周期稳定供货与统一镜像", desc: "不同于消费级电脑每季度频繁换代改配置，商用系列保障跨国批次驱动与模具一致性，大幅降低企业 IT 维护复杂度。" },
        { title: "出厂零接触 MDM 监管绑定", desc: "支持出厂关联 Apple Business Manager (ABM) 或上传 Windows Autopilot 硬件哈希，新机直寄员工家中拆箱联网即自动装齐办公软件与安全策略。" },
        { title: "军规级抗摔防泼溅与硬件加密", desc: "内置 TPM 2.0 / Secure Enclave 硬件加密锁与物理防窥摄像头盖板，硬盘拔出亦无法读取商业机密。" },
        { title: "全球 142 国当地上门联保兜底", desc: "支持绑定原厂次营业日（NBD）现场换件保修，配合博迅当地工程师提供备用机与数据无缝迁移。" }
      ],
      scenarios: [
        { tag: "标准职能办公 · 16GB/512GB", title: "财务、销售、HR、咨询与日常多窗口重度网页/表格办公", rec: "选择主力 ★ 推荐规格（16GB 内存 + 512GB NVMe），兼顾 3–4 年流畅服役周期与优异单台采购成本。" },
        { tag: "研发与数据分析 · 32GB/1TB", title: "软件开发工程师、大型 BI 模型、多容器本地编译与高管长续航", rec: "建议升级至 24GB/32GB 内存与 1TB SSD 高配版，避免内存瓶颈拖慢编译与多屏会议效率。" },
        { tag: "跨国批量换机 · 10台以上集采", title: "年度老旧电脑分批淘汰或新设海外办公室整建制配发", rec: "勾选加购「博迅零接触装机策略注入」，由博迅完成标准化预配后按工位贴标直送，外地办公室零 IT 人员也能当日开箱即用。" }
      ],
      deliverables: [
        "原厂全新未拆封主机、当地安规电源适配器及原厂商用保修凭证",
        "《博迅企业硬件交付与 S/N 序列号资产清册》（可直接导入公司固定资产与 CMDB 系统）",
        "Apple ABM 设备归属推送确认单 / Windows Autopilot Hardware Hash CSV 文件（按需免费提供）",
        "如勾选装机服务包：含企业标准软件预装、BitLocker/FileVault 加密策略启用与工位签收单"
      ],
      faqs: [
        { q: "为什么部分电脑型号显示「当日渠道锁价」而不是固定死的价格？", a: "联想、戴尔、惠普与苹果商用电脑在亚太及全球总代仓存在每日批次特价、大单阶梯折让以及内存/汇率实时波动。您只需将心仪型号与台数加入购物车提交，博迅商务会在 2 工作小时内向交付国当地授权总代锁定最新现货底盘并向您出具书面有效锁价单（通常锁价 7–14 天），往往比挂固定虚高零售价更实惠。" },
        { q: "我们可以总部在香港或新加坡统一付款，但要求把电脑分别寄到上海、东京和吉隆坡的员工手里吗？", a: "完全支持！博迅依托 8 大区域供货枢纽，在各交付国当地调拨合规电压与当地保修的行货，避免了总部买完再跨国邮寄产生的高额关税、锂电池清关扣货与异地无保修风险。" },
        { q: "旧电脑淘汰下来的硬盘数据怎么安全处理？", a: "您可同步搭配商城内的「ITAD 认证资产回收与销毁服务」，博迅当地工程师上门回收旧机并出具符合 NIST 800-88 / ISO 标准的序列号级数据擦除或物理消磁粉碎证书。" }
      ]
    },

    "peripherals-av": {
      archetype: "commercial_hardware",
      specBuilder: function (p, v, cty) {
        const isAv = p.l2 === "av-rooms";
        return [
          ["品牌与产品系列", `${p.brand} 企业级商用音视频与外设配件系列`],
          ["当前选中原厂料号 (MPN)", `${v.sku} — ${v.label.zh || v.label.en}`],
          ["核心应用场景", isAv ? "Microsoft Teams Rooms / Zoom Rooms 原生认证智能视频会议室" : "现代混合办公一线通工位扩展与机柜结构化工程辅材"],
          ["平台兼容性认证", isAv ? "Microsoft Teams Rooms 官方认证 · Zoom Rooms 认证 · 支持 USB-C BYOD 腾讯会议/飞书/Webex 全兼容" : "全面兼容 Windows 10/11 笔记本、macOS (M1–M4) 及主流交换机光口标准"],
          ["音视频/传输规格", isAv ? "4K 超清广角+AI 发言人自动框选特写镜头 · 阵列波束成形拾音麦 · 智能回声与键盘降噪" : "4K@60Hz 双屏输出 + 90W–100W PD 反向快充 + 千兆有线网口（线材符合 Fluke 信道测试标准）"],
          ["部署与布线方式", isAv ? "支持电视下方挂墙或立式支架安装，桌面仅需一根 PoE 网线连接触控入会平板" : "即插即用免驱部署，支持工位理线槽隐藏固定"],
          ["交付国电源与质保", `匹配 ${cty.name.zh} (${cty.id}) 电源插头标准 · 享原厂 1–3 年商业换修质保（可升级 3 年换新）`],
          ["可选现场工程交付", isAv ? "支持同单勾选博迅当地工程师挂墙安装、会议桌穿管暗线与账号联调（US$550/间）" : "支持随新办公室开荒或整批终端采购同箱配发至各工位"]
        ];
      },
      capabilities: [
        { title: "终结会议室「前 10 分钟找转接头调声音」顽疾", desc: "会议室触控屏日历自动同步，走进会议室轻触一键即刻入会，无线/有线双模 4K 投屏。" },
        { title: "一线通工位提升员工双屏办公效率", desc: "员工回到工位仅需插上一根 USB-C 线，瞬间同时接通双 4K 显示器、有线千兆内网、键鼠耳机与 100W 笔记本满速充电。" },
        { title: "机房原厂兼容光模块与阻燃工程跳线", desc: "采用康普 CommScope 六类/超六类低烟无卤工程网线与高兼容万兆 SFP+ 模块，杜绝劣质线材引发的丢包降速。" },
        { title: "硬件采购+现场暗线施工一站包干", desc: "普通电商只管把电视和摄像头丢在门口；博迅可在全球 142 国派遣弱电工程师完成墙面加固、桌面暗管穿线与云后台策略联调。" }
      ],
      scenarios: [
        { tag: "中小型会议室 · 4–10人", title: "日常跨国周会、客户远程提案的高频会议空间", rec: "推荐一体化视频会议棒（如 Yealink A30 + 触控平板），免独立主机、布线极简、1 小时即可改造升级完毕。" },
        { tag: "大型董事会议室 · 12–25人", title: "长条会议桌、需多镜头特写与桌面扩展麦克风级联", rec: "推荐分体式双镜头追踪系统（如 MVC860）并勾选博迅现场暗线穿管安装服务，呈现董事会级整洁视听体验。" },
        { tag: "流动共享工位 (Hot-Desking)", title: "混合办公办公室、咨询律所与研发双屏标准工位", rec: "每个工位标配「27寸 Type-C 显示器或雷电4扩展坞 + 商用超六类跳线」，不管是 Mac 还是 ThinkPad 员工坐下即用。" }
      ],
      deliverables: [
        "原厂全新会议硬件套装 / 扩展坞 / 工程线缆箱装正品及配件包",
        "设备 S/N 清单与原厂商业保修卡",
        "如勾选会议室现场安装：含墙面/挂架施工、线缆隐藏整理、Teams/Zoom 会议室资源账号配置与现场实测验收单"
      ],
      faqs: [
        { q: "购买 Teams / Zoom 智能会议室一体机后，还需要买什么软件许可证？", a: "每间会议室建议在商城搭配 1 个「Microsoft Teams Rooms Pro（或 Basic 免费版，限最多25间基础功能）」设备资源许可证，即可为该会议室赋予独立日历邮箱（员工发日历邀请时直接勾选会议室名称即可预约）。" },
        { q: "会议室只有玻璃隔断墙不能打孔挂装怎么办？", a: "博迅现场工程师支持提供免打孔落地移动推车支架或玻璃夹具走线方案，在开工前会根据您会议室现场照片确认最佳安装方式。" }
      ]
    },

    "server-power": {
      archetype: "commercial_hardware",
      specBuilder: function (p, v, cty) {
        const isUps = p.l2 === "ups-rack";
        const isParts = p.l2 === "server-parts";
        return [
          ["品牌与产品家族", `${p.brand} 企业数据中心与边缘机房商用系列`],
          ["当前选中原厂料号 (MPN)", `${v.sku} — ${v.label.zh || v.label.en}`],
          ["机柜安装形态", isParts ? "企业服务器热插拔/标准槽位原厂认证配件" : "标准 19 英寸 EIA 机架式安装（附导轨/挂耳配件）"],
          ["核心可靠性设计", isUps ? "纯正弦波在线互动/双变换稳压输出 + 智能电池热插拔自检 + 网络远程管理卡选配" : isParts ? "DDR5 ECC RDIMM 多位纠错内存 / 企业级高耐久 PLP 掉电保护 NVMe/SAS 固态硬盘" : "Intel Xeon 企业级处理器 + 双热插拔冗余铂金电源 + 硬件 RAID 阵列卡"],
          ["带外远程管理 (OOBM)", isUps ? "支持 SNMP / NMC 网络管理卡联动服务器断电前自动优雅关机" : isParts ? "兼容 Dell PowerEdge / HPE ProLiant / Lenovo ThinkSystem 带外固件健康监控" : "内置 iDRAC9 Enterprise / HPE iLO Advanced 独立远程 KVM 与硬件故障预警"],
          ["推荐工作负载", isUps ? "保护核心防火墙、PoE 交换机、NAS 存储与虚拟化宿主机免受市电闪断损坏" : isParts ? "虚拟化集群内存扩容、数据库高 IOPS 读写加速与现场紧急坏盘备件替换" : "VMware ESXi / Hyper-V / Proxmox 虚拟化、本地 AD 域控、ERP 数据库与边缘文件服务器"],
          ["质保与紧急 SLA", "支持升级 3年 NBD 次营业日现场保修 或 5年 7×24×4h 关键业务现场换件 SLA"],
          ["交付国市电与供货仓", `自动匹配 ${cty.name.zh} (${cty.id}) 机房 PDU 插座制式 · 由 ${cty.hub} 授权总代直供`]
        ];
      },
      capabilities: [
        { title: "7×24 企业级冗余与防宕机架构", desc: "采用 ECC 纠错内存、硬件 RAID 磁盘阵列与双路冗余热插拔电源，任一单电源或单块硬盘故障均不会导致业务中断。" },
        { title: "独立带外远程控制 (iDRAC / iLO)", desc: "即使操作系统蓝屏死机或远在海外无人值守机房，管理员也能通过加密带外管理口远程开关机、挂载 ISO 重装系统。" },
        { title: "掉电保护与优雅自动关机联动", desc: "APC Smart-UPS 在市电突发停电时毫秒级无缝接管供电，并在电池耗尽前自动通知 ESXi / NAS 安全落盘关机，彻底杜绝阵列崩溃。" },
        { title: "全球机房上架、RAID 初始化与维保一条龙", desc: "可连带选购博迅当地机房工程师上门导轨安装、iDRAC/RAID 配置、虚拟化部署及 7×24 NOC 监控代维。" }
      ],
      scenarios: [
        { tag: "分支弱电间 · 1U 紧凑机柜", title: "30–100 人海外分支机构本地域控、打印服务器或轻量虚拟化", rec: "推荐 1U 单路机架服务器（如 PowerEdge R360）+ APC 1500VA 2U 机架式 UPS，600mm–800mm 浅机柜亦可轻松部署。" },
        { tag: "核心虚拟化集群 · 双路高密", title: "承载 ERP、SQL 数据库与多台业务虚机的总部或区域中心机房", rec: "推荐双路 128GB+ ECC 内存机架服务器（如 R660xs / DL380 Gen11）+ 3000VA 在线式 UPS + 5年 7×24×4h 原厂金牌现场保修。" },
        { tag: "存量服务器延寿扩容 · 原厂备件", title: "现有虚拟化宿主机内存吃紧或硬盘健康度预警需紧急扩容更换", rec: "直接按原厂兼容料号选购 DDR5/DDR4 ECC RDIMM 与企业级高耐久 SSD，避免误用家用级 SSD 几天写满掉盘的灾难。" }
      ],
      deliverables: [
        "原厂全新箱装服务器/UPS/企业备件、机柜上架导轨套件与机房 PDU 匹配电源线",
        "《设备硬件配置单与部件级 S/N 序列号溯源表》",
        "原厂保修服务编码激活确认单（Service Tag / Care Pack 绑定证明）",
        "如勾选现场上架部署包：含机柜上架理线、RAID 磁盘阵列初始化、iDRAC/iLO 安全加固与断电联动测试报告"
      ],
      faqs: [
        { q: "服务器买普通家用 NVMe SSD 和买商城里的企业级 U.2/SATA SSD 有什么本质区别？", a: "家用 SSD 没有 PLP（硬件掉电保护电容）且持续写入寿命（DWPD）极低，放在 RAID 阵列或虚拟化服务器上遇到突发断电极易全盘掉线损毁分区表；企业级服务器 SSD 具备硬件级断电瞬间刷写保护与 1–3 DWPD 高耐久颗粒，是生产机房的强制底线。" },
        { q: "我们在海外机房（如新加坡、东京或法兰克福 IDC）托管了机柜，博迅可以把服务器直接寄到机房并派工程师持证进机房上架吗？", a: "完全可以！博迅工程师熟悉全球主流 IDC（Equinix、NTT、万国数据、SUNeVision 等）入场审批规范，可代办收货验箱、机柜导轨上架、双路 A/B 电源接入、贴标理线与带外 IP 连通交付。" }
      ]
    },

    "network-nas": {
      archetype: "commercial_hardware",
      specBuilder: function (p, v, cty) {
        const isFw = p.l2 === "firewalls";
        const isNas = p.l2 === "nas-optics";
        return [
          ["品牌与硬件系列", `${p.brand} 企业级网络与边缘存储商用设备`],
          ["当前选中原厂料号 (MPN)", `${v.sku} — ${v.label.zh || v.label.en}`],
          ["设备核心角色", isFw ? "下一代企业边界防火墙 (NGFW) + IPS 入侵防御 + SD-WAN 安全网关" : isNas ? "企业级多盘位文件共享、异地同步与不可变防勒索备份存储阵列" : "企业接入/核心千兆与万兆 PoE+ 供电交换机及高密 Wi-Fi 7 无线覆盖系统"],
          ["集中云管与可视化", isFw ? "FortiOS 安全操作系统（支持 FortiCloud / FortiManager 跨国策略统管）" : isNas ? "Synology DSM 企业操作系统（内置 Snapshot Replication 秒级快照与 Active Backup 免授权整机备份）" : "支持云端可视化拓扑管理（Meraki Dashboard / UniFi Network 控制器），跨国分支零接触下发 VLAN 与 SSID"],
          ["高可用与供电特性", isFw ? "支持双宽带自动故障切换 (Dual-WAN Failover)、IPSec/SSL VPN 跨国组网与双机 HA 热备" : isNas ? "支持 Btrfs 文件系统自愈校验、RAID 5/6/10 冗余保护与万兆网卡扩展" : "支持 IEEE 802.3af/at PoE+ 网线直供无线 AP、IP 电话与会议平板，免额外电源布线"],
          ["维保与特征库订阅", isFw ? "可在规格区选配 1年 / 3年 FortiCare + FortiGuard UTP 安全特征库捆绑包" : "享原厂硬件质保，可叠加博迅 7×24 网络设备监控与配置备份代维服务"],
          ["交付枢纽与制式", `${cty.hub} 授权渠道正规行货（符合 ${cty.name.zh} 当地无线电频段认证与电源标准）`]
        ];
      },
      capabilities: [
        { title: "跨国多分支安全组网与双宽带不掉线", desc: "支持主备运营商宽带秒级无感切换（SD-WAN），并建立总部至全球分支机构的加密 IPSec VPN 专线隧道。" },
        { title: "办公网 / 访客网 / 会议物联网精细 VLAN 隔离", desc: "通过 802.1X 或身份认证自动将员工电脑、访客手机、打印机与监控摄像头隔离在不同安全域，阻断内网横向感染。" },
        { title: "漫游零卡顿的企业级 Wi-Fi 6E / Wi-Fi 7", desc: "告别家用路由器的死角与断流，高密吸顶 AP 支持员工拿着笔记本边开 Teams 视频会议边走动无感无缝漫游。" },
        { title: "本地高速图纸共享 + 云端双重防勒索备份", desc: "企业 NAS 既提供局域网万兆高速共享盘，又自带免按年收软件费的整机 PC/服务器与 M365 本地冷备能力。" }
      ],
      scenarios: [
        { tag: "标准海外办公室 · 15–50人", title: "新租写字楼需要防火墙、PoE 交换机与 2–4 颗吸顶无线 AP", rec: "推荐 FortiGate 40F/60F（或 UniFi UDM-Pro-Max）+ 24口 PoE+ 交换机 + Wi-Fi 7 吸顶 AP 黄金组合，稳定省心。" },
        { tag: "中大型区域总部 · 60–250人", title: "多会议室高并发视频、严格内网安全审计与核心双机冗余", rec: "推荐 FortiGate 100F + Cisco Catalyst 9200L / Meraki 48口万兆上联交换机 + 双机 HA 架构。" },
        { tag: "设计研发与本地灾备 · 企业 NAS", title: "大量 CAD/视频大文件局域网协作及服务器定时落盘快照", rec: "推荐 Synology Plus / RackStation 机架式 NAS，搭配企业级高耐久硬盘组建 RAID 5/6 冗余保护。" }
      ],
      deliverables: [
        "原厂全新网络/存储设备主机、机架挂耳配件与当地安规电源线",
        "设备序列号（S/N）与安全订阅许可证绑定确认单",
        "如勾选工程师上门调试包：含宽带拨号、VLAN 划分、VPN 互联、Wi-Fi 漫游调优及《网络端口与 IP 规划竣工表》"
      ],
      faqs: [
        { q: "无线 AP 可以从中国买完带到新加坡、日本或欧洲办公室插上用吗？", a: "强烈不建议！各国无线电管理局（如日本 TELEC、新加坡 IMDA、欧盟 CE、美国 FCC）对 5GHz / 6GHz Wi-Fi 信道与发射功率有严格法律限制，跨区水货 AP 不仅违法且部分手机搜不到跨区信道。在博迅商城切换至对应交付国即可直接采购符合当地无线电认证的正规行货。" },
        { q: "防火墙第二年如果不续费 UTP 安全特征库订阅还能正常上网吗？", a: "基础路由、NAT 上网、VLAN 与 IPSec VPN 功能依然正常可用；但实时 IPS 新漏洞特征库、病毒库与恶意钓鱼网址拦截库将停止每日更新。因此生产边界防火墙强烈建议直接选配 3 年 UTP 捆绑锁价套装。" }
      ]
    },

    "cloud-suite": {
      archetype: "cloud_subscription",
      specBuilder: function (p, v) {
        return [
          ["软件厂商与授权体系", `${p.brand} 官方企业商业版云端订阅（Authorized Commercial Channel）`],
          ["当前选中许可证料号", `${v.sku} — ${v.label.zh || v.label.en}`],
          ["授权分配方式", "按实名企业用户席位（Named User）绑定，支持员工离职后随时在后台收回并重新分配给新入职员工"],
          ["管理后台权限", "100% 客户独立官方 Admin Console 管理控制台（支持 SSO 单点登录与 MFA 双重验证）"],
          ["支持客户端平台", "Web 浏览器 · Windows 10/11 · macOS · iOS (iPhone/iPad) · Android 全平台同步"],
          ["企业数据安全与隐私", "商业版承诺客户业务数据绝不用于公共大模型训练，符合 GDPR / ISO 27001 / SOC2 Type II 国际认证"],
          ["中途增席与版本升级", "支持合约期内随时增席（按剩余周期折算对齐同一到期日）及原位补差价升级更高版本"],
          ["开通交付时效", "订单确认后 1–4 个工作小时原厂云后台直发激活，支持老租户无感续约"]
        ];
      },
      capabilities: [
        { title: "企业级集中账号生命周期管控", desc: "彻底告别员工用个人账号买软件报销、离职把客户合同和设计原稿一并带走的资产流失隐患，管理员一键收回换人复用。" },
        { title: "商业级 AI 隐私隔离保障", desc: "企业版 Gemini / Copilot / Adobe 企业云严格承诺企业输入的财务表格、法务合同与商业代码永不进入公共训练池。" },
        { title: "跨国对公结算与集中合规开票", desc: "免除跨国绑外币信用卡风控拒付烦恼，支持港币、新币、人民币、日元、美元、欧元等 19 种货币正规对公发票。" },
        { title: "一站式 SSO 单点登录与迁移辅导", desc: "支持与贵司现有 Microsoft Entra ID / Okta 打通统一登录，并可加购博迅工程师历史数据平滑迁移包。" }
      ],
      scenarios: [
        { tag: "标准部门采购 · 5–30席", title: "业务、法务、设计或财务团队正版化合规采购", rec: "按实际使用人数精准购买商业席位，集中挂在公司企业控制台名下，随时按需调配。" },
        { tag: "全员办公底座 · 30–300席", title: "跨国协同文档、视频会议与企业知识库 AI 提效", rec: "采用基础版+高阶版混合配比策略，核心管理与外勤团队叠加电子签章或 AI 助手扩展包。" },
        { tag: "存量续费降本 · 代理商整合", title: "目前分散在多张信用卡或不同国家零散续费的集团客户", rec: "由博迅协助将各分子公司零散订阅合并至统一企业 VIP / CSP 阶梯合同，统一到期日并降低综合单价。" }
      ],
      deliverables: [
        "官方企业管理控制台（Admin Console）正式商业授权席位注入通知单",
        "管理员席位分配、离职回收与 SSO 集成快速操作手册",
        "对应结算币种正式商业发票 / 增值税专用发票"
      ],
      faqs: [
        { q: "员工年中离职了，给他买的年度软件许可证会作废浪费吗？", a: "绝不会浪费！企业商业版许可证归属于贵司企业控制台而非员工个人——管理员只需在后台一键移除离职员工邮箱，该席位立即释放，可随时指派给任何新入职员工继续使用。" },
        { q: "中途临时新招了 5 名员工，再补买 5 个席位怎么算钱？", a: "系统按您主合同剩余的月数/天数精确折算（Pro-rata）这 5 个席位的费用，使新增席位与您原有的全部席位在同一天到期，次年续费清清楚楚一张单。" }
      ]
    },

    "cyber-sec": {
      archetype: "cloud_subscription",
      specBuilder: function (p, v) {
        return [
          ["安全厂商与平台", `${p.brand} 全球企业级零信任与网络安全官方商业订阅`],
          ["当前选中安全料号", `${v.sku} — ${v.label.zh || v.label.en}`],
          ["交付与架构形态", "100% 云原生 SaaS 安全控制平面 + 极轻量终端/身份连接器（零本地硬件维护负担）"],
          ["身份与日志生态集成", "原生支持 Microsoft Entra ID · Google Workspace · Okta · 主流 VPN 防火墙及 SIEM 日志对接"],
          ["合规对标框架", "助力满足 ISO 27001 · SOC 2 · PCI-DSS · 网络安全保险投保要求 · 香港金管局/新加坡 MAS 技术风险指引"],
          ["阶梯优惠与多年锁价", "支持席位阶梯折扣及 1年 / 3年多年期价格锁定（防止年度安全预算通胀）"],
          ["应急响应联动", "可无缝衔接博迅 7×24 安全运维团队提供策略基线调优、告警代研判与应急隔离处置"],
          ["授权下发时效", "官方正规渠道直发，确认租户信息后 1–4 工作小时开通生效"]
        ];
      },
      capabilities: [
        { title: "零信任最小权限与防钓鱼强认证", desc: "即使员工密码在外部网站撞库泄露，攻击者没有受信任公司设备与推送生物验证也无法登入企业邮箱、VPN 与核心财务系统。" },
        { title: "DNS 与端点层双重事前阻断", desc: "在员工点击钓鱼短信/邮件链接解析域名的第一毫秒即在云端阻断恶意 C2 回连，将勒索风险挡在下载之前。" },
        { title: "全集团可视化安全态势评分", desc: "实时盘点哪些员工电脑系统过期、未开全盘加密、装有高危漏洞软件或易受钓鱼欺骗，量化风险整改成效。" },
        { title: "合规迎审与网络保险硬指标达标", desc: "快速补齐欧美及亚太跨国网络保险核保必查的「全员 MFA + 商业级 EDR/MDR + 员工反钓鱼演练」三大硬性门槛。" }
      ],
      scenarios: [
        { tag: "快速补齐短板 · 10–50席", title: "VPN、RDP 远程桌面或核心业务系统急需加上双因素认证与终端防护", rec: "选择核心标准版（如 Cisco Duo Essentials 或入门商业安全版），1 天内即可完成全员无痛上线。" },
        { tag: "全面零信任合规 ★ · 50–300席", title: "禁止非公司受管私人电脑偷登企业云盘、防范高管钓鱼欺诈", rec: "选择进阶企业版（如 Duo Advantage + EDR/MDR + 钓鱼演练），实现「验证身份 + 校验设备健康度」双重准入。" },
        { tag: "托管安全运营 · 缺专职SecOps", title: "买了安全软件但内部没人每天盯控制台与微调拦截策略", rec: "勾选加购博迅安全工程师初始加固与策略代运营服务，把买回来的顶级安全工具真正发挥出 100% 防御力。" }
      ],
      deliverables: [
        "原厂官方企业独立安全控制台账号与正式商业订阅许可证凭证",
        "企业管理员 SSO/网关对接标准配置指南",
        "如勾选部署加购包：含博迅安全顾问灰度上线方案、防锁死破窗账号配置与验收测试报告"
      ],
      faqs: [
        { q: "上线零信任 MFA 或终端安全软件会不会把高管或出差员工锁在系统外面登不进去？", a: "遵循博迅标准灰度上线规范绝不会发生：我们先建立双紧急破窗账号，第一阶段开启「仅记录不拦截（Audit Mode）」观察 3–5 天，再按 IT 部 → 试点部门 → 全员分批平滑切换强制模式，并提供中英双语图文手机激活指引。" },
        { q: "中国大陆境内的员工使用国际零信任推送或云安全连接稳定吗？", a: "博迅顾问会根据您员工分布（如大陆 + 香港 + 海外混合），为您验证推送通道、离线动态口令（TOTP / Passkey）与合规漫游节点策略，确保境内外差旅体验顺畅。" }
      ]
    },

    "backup-migr": {
      archetype: "cloud_subscription",
      specBuilder: function (p, v) {
        return [
          ["厂商与产品平台", `${p.brand} 企业级数据灾备、跨云迁移与远程终端管理官方订阅`],
          ["当前选中原厂料号", `${v.sku} — ${v.label.zh || v.label.en}`],
          ["保护/纳管数据源", "支持 Microsoft 365 (邮件/Teams/SharePoint/OneDrive) · Google Workspace · VMware/Hyper-V 虚机 · 物理服务器与跨平台终端"],
          ["加密与不可变防勒索", "传输 TLS 1.3 + 静态 AES-256 强加密 · 支持异地隔离存储与防篡改不可变备份 (Immutable Backup)"],
          ["恢复颗粒度 (RTO/RPO)", "支持从整租户/整台虚拟机一键灾难恢复，精准下钻至单封误删邮件、单个文件夹或单条权限级秒级还原"],
          ["数据驻留合规选区", "云备份支持按合规要求指定数据中心落地区域（如新加坡、中国香港、日本东京、欧洲法兰克福、美国、澳洲）"],
          ["授权计费规则", "按受保护活跃用户数、工作负载实例数或迁移邮箱席位数透明计费（共享邮箱通常免费保护）"],
          ["交付开通时效", "官方正规渠道 1–4 工作小时签发许可证密钥或直连开通 SaaS 备份租户"]
        ];
      },
      capabilities: [
        { title: "填补公有云「责任共担模型」致命盲区", desc: "微软与谷歌只负责云机房硬件不坏，不负责员工误删、离职恶意清空或黑客勒索加密后的历史回滚——独立第三方每日自动备份是数据最后一道保险。" },
        { title: "单封邮件与单个文档级自助秒级找回", desc: "无需为了找回高管半年前误删的一份合同而回滚整个公司站点，支持关键词搜索一键原位无损恢复。" },
        { title: "跨租户并购拆分零停机平滑搬家", desc: "集团收购拆分、域名更换或从 Google/自建邮箱迁往 M365 时，后台增量同步历史邮件与云盘权限，周末无感完成切换。" },
        { title: "满足 3-2-1-1-0 黄金灾备审计硬指标", desc: "轻松实现本地+异地云端双副本与不可变防篡改锁定，从容通过金融、医药、制造业与上市公司 IT 内控审计。" }
      ],
      scenarios: [
        { tag: "M365 / Workspace 必配 ★", title: "所有使用 Microsoft 365 或 Google Workspace 的企业租户", rec: "强烈建议按活跃邮箱人数 1:1 配置 AvePoint 云到云每日 4 次自动无限容量备份（每席每月仅需一两杯咖啡钱）。" },
        { tag: "本地机房与混合云 · Veeam/Acronis", title: "拥有本地 PowerEdge/HPE 虚拟化服务器或关键 ERP 数据库", rec: "选 Veeam Data Platform 或 Acronis 整机防勒索备份套件，实现本地 NAS 秒级拉起 + 云端异地容灾。" },
        { tag: "企业并购/邮箱搬家 · 一次性许可", title: "老旧企业邮箱迁上 M365，或两个 M365 租户合并拆分", rec: "按待迁移邮箱数量选购一次性迁移许可证（如 AvePoint FLY / BitTitan），搭配博迅迁移工程服务包零丢信交付。" }
      ],
      deliverables: [
        "原厂正式商业订阅许可证密钥 / 云端备份独立管理租户开通函",
        "数据驻留区域（Data Residency Region）合规配置确认",
        "如勾选初始化实施包：含备份策略配置、首次全量备份监控与真实灾难恢复演练测试记录"
      ],
      faqs: [
        { q: "离职员工的邮箱如果我们不想继续每年交微软 M365 许可证的钱，历史邮件怎么长期保留备查？", a: "通过 AvePoint 云备份完成归档后，您可以安全释放该离职员工昂贵的 M365 许可证给新人复用，而该离职员工的历史邮件与云盘文档依然保留在备份库中随时可检索导出，仅这一项每年就能帮企业省回备份软件费！" },
        { q: "云端备份会不会占用我们自己的 OneDrive 或 SharePoint 存储配额？", a: "完全不占用！AvePoint Cloud Backup 等 SaaS 方案自带原厂托管的独立加密云存储空间（Unlimited / Fair-Use 策略），与您主业务租户物理逻辑隔离，即使主租户被黑客锁死也能从外部独立恢复。" }
      ]
    },

    "os-db-infra": {
      archetype: "cloud_subscription",
      specBuilder: function (p, v) {
        return [
          ["厂商与底层软件架构", `${p.brand} 企业数据中心操作系统与关系型数据库商业许可`],
          ["当前选中原厂料号", `${v.sku} — ${v.label.zh || v.label.en}`],
          ["核心授权计量标准", "遵循微软 / Red Hat 官方商业计量规范：按物理 CPU 核心数（Per-Core，单服务器最低16核起授权）或按实例/订阅年费计量"],
          ["虚拟化实例权限", "Windows Server Standard 每次完整核心授权含 2 个虚拟 OSE；Datacenter 版享无限量 Windows Server 虚拟机授权"],
          ["老旧系统停服续命 (ESU)", "针对即将于 2027-01-12 终止支持的 Windows Server 2016 及存量 2012 R2，提供官方 ESU 扩展安全补丁或平滑升级路径"],
          ["合规审计免责保障", "100% 绑定客户企业官方租户 / VLSC / M365 Admin Center 名下，彻底杜绝盗版 KMS 激活带来的原厂法务函与巨额罚款风险"],
          ["混合云软件保障权益", "CSP 软件订阅版原生支持 Azure Hybrid Benefit 混合云上云权益与版本升级弹性"],
          ["交付时效", "1–4 工作小时签发官方商业授权密钥与微软/红帽门户许可证注入"]
        ];
      },
      capabilities: [
        { title: "100% 经得起原厂 SAM 正版化合规审计", desc: "企业采购新服务器或迎审上市尽调时，提供清晰的物理核心数核算出具官方正版许可证凭证，远离非正规激活工具隐患。" },
        { title: "Windows Server 2016 停服（2027-01-12）平滑过渡", desc: "协助企业评估现有老旧域控与 ERP 宿主机，提供原地升级 Windows Server 2025 或订阅官方 ESU 安全热补丁的最低成本组合。" },
        { title: "高密虚拟化集群按 Datacenter 封顶省钱", desc: "单台物理宿主机运行超过 8–10 台 Windows 虚机时，直接配置 Datacenter 核心授权即可无限开虚机，大幅降低单虚机授权均摊成本。" },
        { title: "RHEL 企业级 Linux 关键任务支持", desc: "为 SAP、Oracle 及容器底层提供带 Red Hat 官方 10 年生命周期补丁与内核级技术工单兜底的企业订阅。" }
      ],
      scenarios: [
        { tag: "单机/轻量虚拟化 · 1–4台虚机", title: "新购 1 台双路/单路机架服务器，运行本地 AD 域控与文件打印服务", rec: "选购 Windows Server 2025 Standard (16核基础包) + 对应访问人数 User CALs，一步到位合规稳定。" },
        { tag: "高密虚拟化集群 · 10+台虚机", title: "VMware / Hyper-V 集群宿主机承载数十台 Windows 业务服务器", rec: "按宿主机实际物理核心数配置 Windows Server 2025 Datacenter 版，虚机随便扩容无需再追买 OS 授权。" },
        { tag: "老旧 ERP 无法立刻升级 · ESU", title: "核心老业务绑死在旧版 Windows Server 短期内无法重写迁移", rec: "及时配置官方 Extended Security Updates (ESU) 扩展安全补丁订阅，防止停服后沦为零日漏洞勒索重灾区。" }
      ],
      deliverables: [
        "Microsoft Admin Center / Red Hat Customer Portal 官方商业授权注入证明与激活密钥",
        "《服务器物理核心数与 CAL 访问许可合规配比核算单》",
        "正式商业发票 / 增值税专票"
      ],
      faqs: [
        { q: "为什么买 Windows Server 服务器系统默认按 16 核起步计算？", a: "这是微软全球统一的商业授权硬性规则：每台物理服务器最低必须覆盖 16 个物理处理器核心（即 8 套 2-Core Pack），且每个物理 CPU 至少覆盖 8 核。例如一台单颗 8 核或 12 核 CPU 的服务器，均需购买 1 套 16-Core 基础授权包；若为双颗 16 核（共 32 核）服务器，则购买 2 套 16-Core 授权包即可完全合规。" },
        { q: "买了 Windows Server 系统本身，还需要买 User CAL 或 Device CAL 吗？", a: "遵循微软商业许可协议，凡访问 Windows Server（如登录 AD 域、读写共享文件夹、打印或获取 DHCP）的员工或设备均需具备对应版本的 CAL（客户端访问许可）：一人多设备推荐买 User CAL，工厂倒班多人共用一台电脑推荐买 Device CAL。博迅顾问可在报价单中帮您精准配齐不买贵、不漏买。" }
      ]
    },

    "managed-ops": {
      archetype: "managed_service",
      specBuilder: function (p, v, cty) {
        return [
          ["服务提供商", "博迅（Brocent）全球自营 NOC 网络与服务器运维中心（非转包撮合平台）"],
          ["当前选中服务规格", `${v.sku} — ${v.label.zh || v.label.en}`],
          ["服务覆盖国家", `支持 ${cty.name.zh} (${cty.iso3}) 及全球 142 个国家分支机房与云环境统一纳管`],
          ["监控告警值守", "7×24 全天候自动化 SNMP / ICMP / Agent 存活、性能阈值与硬件健康度（RAID/电源/温度）监测"],
          ["日常变更与配置备份", "防火墙/交换机配置自动定期版本备份 · 固件安全漏洞评估与非工作时段补丁升级窗口执行"],
          ["严重故障 SLA 响应", "P1 核心断网/宕机告警 ≤15 分钟启动技术排查，联动当地 ISP 运营商与原厂硬件保修上门换件"],
          ["合约计费灵活性", "按受管设备台数/实例数按月透明计费，支持随时按机房扩缩容增减纳管设备"],
          ["月度审计可追溯性", "每月交付设备可用率（Uptime）、带宽峰值、安全拦截及变更审计月报"]
        ];
      },
      capabilities: [
        { title: "比员工更早发现机房隐患", desc: "在服务器某块 RAID 硬盘刚亮黄灯预警、UPS 电池老化或宽带主线丢包激增的第一分钟即触发工单处置，把宕机消灭在发生前。" },
        { title: "防火墙与核心交换机变更零失误", desc: "每次 ACL 策略变更、VPN 开通或高危 CVE 固件升级均执行「事前自动备份配置 + 审批回滚预案」，告别误改配置断网事故。" },
        { title: "代管全球各地运营商与原厂报修", desc: "海外办公室宽带断线时，无需总部跨时区用外语打当地电信客服，由博迅团队直接协调当地 ISP 与思科/戴尔/飞塔原厂闭环。" },
        { title: "按设备台数积木式精准订阅", desc: "有几台防火墙、交换机、服务器就订几台，无需捆绑冗余套餐，财务成本清晰映射至每个分支机构。" }
      ],
      scenarios: [
        { tag: "分支无人值守弱电间", title: "海外办公室机柜里有 1 台防火墙 + 2 台交换机 + 1 台 NAS 无人看管", rec: "按实际台数勾选对应设备代维包（每月仅百余美金），即可为无人弱电间装上 7×24 专业 NOC 守护哨兵。" },
        { tag: "混合云与虚拟化机房", title: "核心业务跑在本地 ESXi/Hyper-V 与 AWS/Azure 云主机上", rec: "按宿主机与关键虚机数量配置服务器全托管运维，全面接管系统补丁、快照备份校验与资源告警。" },
        { tag: "终端+机房全栈外包", title: "希望把员工电脑支持与后端机房网络统一交给同一家团队负责", rec: "采用「员工席位包月托管 + 机房核心设备 NOC 维保包」组合，彻底消除桌面外包与网络外包互相推诿。" }
      ],
      deliverables: [
        "《受管网络与服务器设备纳管基线台账 & 拓扑纳管确认单》",
        "7×24 NOC 自动化监控探针部署与防火墙/交换机配置定时自动备份库",
        "运营商与原厂硬件保修代报修授权对接表",
        "月度《基础设施可用率、容量趋势与安全补丁巡检报告》"
      ],
      faqs: [
        { q: "购买了员工按席位包月托管（Managed IT），还需要单独买机房网络与服务器设备维保吗？", a: "如果办公室仅有简易家用/入门级路由器且无独立服务器，员工席位包月已含基础连网协调；若机房部署了企业级防火墙（如 FortiGate）、三层核心交换机集群、本地 AD/ERP 虚拟化服务器或企业 NAS，按实际核心设备台数叠加本专项 NOC 维保包可获得 7×24 深度监控、固件升级与配置容灾保障。" },
        { q: "博迅远程监控我们的防火墙和服务器会不会有安全风险？", a: "博迅监控探针采用只读性能采集或加密单向外连通道，所有高权限维护操作均通过客户授权堡垒机/带 MFA 的独立审计账号执行，全程保留操作日志供客户安全审计复核。" }
      ]
    },

    "audit-project": {
      archetype: "fixed_project_audit",
      specBuilder: function (p, v, cty) {
        const isReloc = p.id === "office-relocation-itad";
        const isPentest = p.id === "penetration-testing";
        return [
          ["交付主体与项目管理", "博迅（Brocent）自营跨国基础设施 PMO / 资深信息安全顾问团队直接交付"],
          ["当前选中工程/测试档位", `${v.sku} — ${v.label.zh || v.label.en}`],
          ["服务执行国家与城市", `支持 ${cty.name.zh} (${cty.iso3}) 本地落地及全球 142 国跨国分支统一标准复制`],
          ["遵循国际技术规范", isPentest ? "OWASP Top 10 · PTES 渗透测试执行标准 · OSSTMM · CWE/CVSS v3.1 风险评级" : isReloc ? "ISO/IEC 27001 资产处置控制 · NIST SP 800-88 Rev.1 介质清理规范 · 环保合规拆解链条" : "TIA/EIA-568 结构化综合布线标准 · Fluke 链路通断/衰减测试 · 企业 Wi-Fi 漫游热力仿真"],
          ["业务连续性保障", isPentest ? "严格限定授权靶标与测试窗口，禁止破坏性 DoS 压测，全程可控可随时熔断" : "周末/夜间非工作时段割接搬迁，周一早晨（Day-1）工程师现场驻守保障全员开箱即办公"],
          ["交付语言与总部汇报", "全程提供中/英（或日/英）双语项目周报、现场实拍验收照片与竣工汇报包"],
          ["完工质保 / 复测权益", isPentest ? "高危漏洞修复后 30 天内免费包含 1 次人工验证复测并签发干净复测报告" : isReloc ? "全套 S/N 序列号级资产签收与不可逆销毁合规证书永久归档备查" : "竣工投产后享 14–30 天 Hypercare 免费护航期及弱电工艺质保"]
        ];
      },
      capabilities: [
        { title: "跨国开新办公室无需总部 IT 飞赴现场", desc: "从本地运营商企业光纤申请督办、与装修总包弱电图纸交底、机柜与吸顶 AP 定位、门禁考勤会议室安装到开机联调，博迅当地工程团队一站交钥匙。" },
        { title: "周末零停机办公室搬迁与机柜精密平移", desc: "周五下班后贴标防震打包，周末完成新址机柜上架、防火墙运营商 IP 割接与全工位双屏连线测试，周一早 9 点员工坐下直接办公。" },
        { title: "序列号级合规 ITAD 硬盘销毁与残值抵扣", desc: "针对淘汰电脑服务器执行 NIST 800-88 软件深度覆写或现场物理穿孔粉碎，逐块硬盘核对 S/N 出具脱敏合规销毁证书。" },
        { title: "真人安全专家手工渗透测试（拒绝纯扫描器糊弄）", desc: "结合自动化探测与资深白帽顾问手工业务逻辑绕过测试（越权访问、接口注入、身份伪造），挖出扫描器看不见的真实致命漏洞。" }
      ],
      scenarios: [
        { tag: "出海新设分支 · 15–150工位", title: "企业在香港、新加坡、东京、东南亚、中东或欧美新租写字楼开荒", rec: "选择对应工位规模的「新办公室 IT 交钥匙建设包」，可在商城同单把交换机、AP、UPS 与会议平板一并配齐直发工地。" },
        { tag: "租约到期搬迁 / 撤点退租", title: "办公室跨区搬家，或海外办事处缩编撤点需安全清理设备与销毁数据", rec: "选择「周末零停机搬迁 / ISO 认证 ITAD 销毁包」，彻底杜绝公司旧硬盘流入二手市场泄露商业机密。" },
        { tag: "产品上线 / 客户安全尽调", title: "对外 SaaS 业务系统、官网门户或公网 IP 需出具第三方渗透测试报告", rec: "选择「Web 应用与外网资产渗透测试包」，7–10 工作日获双语漏洞证明与免费修复复测报告。" }
      ],
      deliverables: [
        "项目启动《范围确认书 (SOW)、双向 NDA 保密协议与里程碑甘特图》",
        "施工过程透明记录（含设备到货箱标实拍、机柜正背面理线图或漏洞复现 PoC 截图）",
        "正式双语《竣工验收手册 / 端口拓扑图 / ISO 数据销毁证书 / 渗透测试评估与复测报告》",
        "14–30 天完工护航响应通道"
      ],
      faqs: [
        { q: "新办公室 IT 建设一口价服务包里，包含网线、水晶头施工人工和交换机设备本身吗？", a: "商城展示的工程服务包涵盖完整的 IT 弱电深化设计、项目经理与装修队交底协调、机柜设备上架、网络防火墙/VLAN/Wi-Fi 调优、会议室联调与 Day-1 驻场验收服务费；物理硬件设备（如 FortiGate、交换机、AP、UPS）与大规模穿管线材可在商城透明自选品牌型号同单加购，绝无传统弱电包工头「拿低端杂牌硬件报天价黑盒总包」的猫腻。" },
        { q: "旧电脑和旧服务器做 ITAD 回收销毁时，有残值的设备可以折价抵扣费用吗？", a: "可以！对于成色较好、仍在主流配置周期内的笔记本与服务器，在执行完 NIST 800-88 认证数据彻底擦除并出具证书后，可评估合规环保回购残值直接冲抵项目服务费；涉密硬盘则可指定现场物理粉碎留存录像与证书。" }
      ]
    }
  };

  /* Helper: Build complete standardized dossier for ANY product p and active variant v */
  function getStandardDossier(product, activeVariant, countryObj) {
    const v = activeVariant || (product.variants && product.variants[0]) || { sku: "STD-SKU", label: product.title };
    const cty = countryObj || { id: "HK", iso3: "HKG", currency: "HKD", hub: "HK-HUB", localBilling: true, usdHr: 75, s6: 120, name: { zh: "中国香港", "zh-tw": "中國香港", en: "Hong Kong", ja: "香港" } };
    const custom = PRODUCT_DOSSIERS[product.id] || null;
    const catTpl = CATEGORY_TEMPLATES[product.cat] || CATEGORY_TEMPLATES["cloud-suite"];
    const archKey = (custom && custom.archetype) || catTpl.archetype || "cloud_subscription";
    const arch = ARCHETYPES[archKey] || ARCHETYPES.cloud_subscription;

    /* 1. Rich Product Narrative Paragraphs */
    const overview = (custom && custom.overview) || [
      `${product.title.zh} 是由 ${product.brand} 原厂出品、面向现代跨国企业与高成长团队打造的专业级商业解决方案（核心定位：${product.oneLiner.zh}）。相较于个人零售渠道或缺乏技术兜底的纯牌照倒卖，企业通过博迅（Brocent）全球官方商城直采，可一次性获得原厂正规商业授权/总代原封硬件溯源、透明阶梯集采价格与全球 142 国本地化交付协同。`,
      `在当前所选交付国家/地区（${cty.name.zh} · ${cty.iso3}，由 ${cty.hub} 枢纽与本地服务网络支撑），本产品支持 ${cty.currency} 等 19 种结算货币合规对公账单/发票结算，并可在订单页直接连带勾选博迅工程师初始化部署、策略加固或长期托管代维服务，真正实现「软硬件采买 + 落地实施 + 全球售后」一张合同闭环。`
    ];

    /* 2. 4 Core Capability Cards (Merge product highlights with category deep capabilities) */
    let capabilities = [];
    if (custom && custom.capabilities) {
      capabilities = custom.capabilities;
    } else {
      const hls = (product.highlights && product.highlights.zh) || [];
      hls.forEach((txt, idx) => {
        const fallbackCap = catTpl.capabilities[idx] || { title: `核心企业特性 0${idx + 1}`, desc: txt };
        capabilities.push({
          title: txt.length <= 22 ? txt : fallbackCap.title,
          desc: txt
        });
      });
      for (let i = capabilities.length; i < 4 && i < catTpl.capabilities.length; i++) {
        capabilities.push(catTpl.capabilities[i]);
      }
    }

    /* 3. 3 Sizing & Buyer Scenarios */
    const scenarios = (custom && custom.scenarios) || catTpl.scenarios;

    /* 4. Complete Structured Technical Specification Sheet (3 Standardized Groups!) */
    const billingNature = product.billingKind === "onetime"
      ? "一次性固定项目 / 审计服务 (CapEx / OpEx 可选)"
      : (product.billingKind === "hardware" || product.billingKind === "hardware_rfq")
      ? "企业固定资产硬件 / 原厂备件采购 (CapEx)"
      : product.billingKind === "prepaid"
      ? "预付工时额度储值卡（12个月有效期）"
      : "企业商业周期订阅 / 软件许可证 (OpEx)";

    const groupGeneral = [
      ["商品标准编码 (SPU ID)", product.id.toUpperCase()],
      ["当前选定原厂料号 (MPN)", v.sku],
      ["品牌 / 服务商", `${product.brand} ${product.selfOperated ? "（博迅全球官方自营）" : "（FINOS / 官方授权商业渠道直供）"}`],
      ["计费与财务核算属性", billingNature],
      ["报价锁价有效期", product.rfqMode ? "提交后 2 工作小时出具当地总代实时书面锁价单（有效 7–14 天）" : `目录明码实价有效至 ${product.validUntil}（生成报价单即刻锁价）`]
    ];

    const groupTech = (custom && custom.specs) ? custom.specs : catTpl.specBuilder(product, v, cty);

    const groupFulfillment = [
      ["全球支持交付范围", "博迅官方覆盖 142 个国家与地区（亚洲38 · 欧洲45 · 美洲23 · 非洲32 · 大洋洲4）"],
      ["当前所选交付国与调拨仓", `${cty.name.zh} (${cty.iso3}) — ${product.delivery === "cloud" ? "原厂云后台全球直发 (1–4h)" : product.delivery === "engineer" ? `博迅当地工程师直达 (L1 基线 US$${cty.usdHr}/h)` : `${cty.hub} 区域授权总代仓供货`}`],
      ["支持对公结算货币", `当前选定 ${cty.currency}（全站支持 HKD / SGD / CNY含6%专票 / JPY / EUR / GBP / USD 等 19 种货币）`],
      ["连带实施与托管支持", product.addon ? `支持同单选配：${product.addon.label.zh}` : "支持搭配博迅全球 142 国工时令牌卡或按席位包月托管服务"]
    ];

    /* 5. Standardized Commercial / Subscription / Warranty Rules (Product Overrides + Archetype 6 Rules) */
    const combinedRules = [];
    if (custom && custom.ruleOverrides) {
      custom.ruleOverrides.forEach(r => {
        combinedRules.push({
          code: r.code,
          isHighlight: true,
          title: { zh: r.title, "zh-tw": r.title, en: r.title, ja: r.title },
          desc: { zh: r.desc, "zh-tw": r.desc, en: r.desc, ja: r.desc }
        });
      });
    }
    /* Automatic MOQ / Volume Tier Rule Injection if product has volume tiers! */
    if (v.tiers && v.tiers.length && !(custom && custom.ruleOverrides && custom.ruleOverrides.some(x => x.code.includes("起订")))) {
      const minQ = v.tiers[0].min;
      const ladderStr = v.tiers.map(t => `≥${t.min}单位: US$${t.usd.toFixed(2)}`).join(" → ");
      combinedRules.push({
        code: "TIER-阶梯",
        isHighlight: true,
        title: { zh: `当前规格起订量 (${minQ} 起订) 与阶梯自动降价表`, "zh-tw": `當前規格起訂量 (${minQ} 起) 與階梯自動降價`, en: `MOQ (${minQ}+) & Automatic Tier Pricing`, ja: `最小発注数 (${minQ}+) および段階割引テーブル` },
        desc: { zh: `本规格最低起订数量为 ${minQ}，随采购数量增加自动触发阶梯折让（${ladderStr}），无需人工申请特批。`, "zh-tw": `最低起訂量為 ${minQ}，階梯基準：${ladderStr}。`, en: `Minimum order quantity is ${minQ} units with automatic tier breaks (${ladderStr}).`, ja: `最小発注数は ${minQ} です。数量に応じた段階単価（${ladderStr}）が自動適用されます。` }
      });
    }
    arch.rules.forEach(r => combinedRules.push(r));

    /* 6. Deliverables & 4-Step Timeline */
    const deliverables = (custom && custom.deliverables) || catTpl.deliverables;
    const timeline = arch.timeline;

    /* 7. Comprehensive FAQs (Product primary FAQ + Product extra FAQs + Category FAQs = 4~5 rich Q&As!) */
    const faqs = [];
    if (product.faq && product.faq.q) {
      faqs.push({ q: product.faq.q, a: product.faq.a });
    }
    if (custom && custom.extraFaqs) {
      custom.extraFaqs.forEach(f => faqs.push({ q: { zh: f.q }, a: { zh: f.a } }));
    }
    if (catTpl.faqs) {
      catTpl.faqs.forEach(f => {
        if (faqs.length < 5) faqs.push({ q: { zh: f.q }, a: { zh: f.a } });
      });
    }

    /* Canonical Independent Product URL Path */
    const canonicalSlug = `/pricing/products/${product.id}`;
    const canonicalSkuUrl = `https://www.brocent.com/pricing/products/${product.id}?sku=${encodeURIComponent(v.sku)}`;

    return {
      archetype: arch,
      canonicalSlug,
      canonicalSkuUrl,
      overview,
      capabilities,
      scenarios,
      specGroups: [
        { groupTitle: { zh: "一、 商品基础与授权溯源档案", "zh-tw": "一、 商品基礎與授權溯源檔案", en: "1. Product Identity & Authorized Provenance", ja: "1. 商品基本情報・正規調達証明" }, rows: groupGeneral },
        { groupTitle: { zh: "二、 核心技术规格与功能参数", "zh-tw": "二、 核心技術規格與功能參數", en: "2. Core Technical Specifications & Capabilities", ja: "2. 主要技術仕様・機能スペック" }, rows: groupTech },
        { groupTitle: { zh: "三、 全球 142 国交付、开票与售后保障", "zh-tw": "三、 全球 142 國交付、開票與售後保障", en: "3. 142-Country Fulfillment, Tax Invoicing & SLA", ja: "3. 世界142カ国納品・請求通貨・保守SLA" }, rows: groupFulfillment }
      ],
      rules: combinedRules,
      deliverables,
      timeline,
      faqs
    };
  }

  /* ------------------------------------------------------------------------
     4. SHARED CROSS-PAGE PERSISTENT STATE HELPER (localStorage Sync)
     Keeps Cart, Country (142), Currency (19), Language (4) synced seamlessly
     between pricing-marketplace-redesign.html and pricing-product-detail.html!
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = "brocent_mall_v5_shared_state";

  function loadSharedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function saveSharedState(partial) {
    try {
      const prev = loadSharedState() || {};
      const next = Object.assign({}, prev, partial, { updatedAt: Date.now() });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {}
  }

  window.BROCENT_PDP_STANDARD = {
    ARCHETYPES,
    PRODUCT_DOSSIERS,
    CATEGORY_TEMPLATES,
    getStandardDossier,
    loadSharedState,
    saveSharedState
  };
})();
