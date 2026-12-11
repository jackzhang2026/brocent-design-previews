// Enterprise IT Management Policies, SOPs & Standards Library (34 Documents × 4 Native Languages)
// Pure single-language metadata & rich native-language chapter builder for the 99/100 reader preview.
(function () {
  const DOMAINS = [
    {
      id: 'all',
      tw: '全部領域 (34)', cn: '全部领域 (34)', en: 'All Domains (34)', ja: '全領域 (34)'
    },
    {
      id: 'gov',
      tw: '01 治理與安全總綱', cn: '01 治理与安全总纲', en: '01 IT Governance & Policy', ja: '01 ITガバナンス総則'
    },
    {
      id: 'iam',
      tw: '02 身份與存取控制', cn: '02 身份与访问控制', en: '02 Identity & Access (IAM)', ja: '02 ID・アクセス制御'
    },
    {
      id: 'endpoint',
      tw: '03 終端、資產與物理', cn: '03 终端、资产与物理', en: '03 Endpoint, Asset & Physical', ja: '03 端末・資産・物理管理'
    },
    {
      id: 'ops',
      tw: '04 網路、雲端與運維', cn: '04 网络、云端与运维', en: '04 Network, Cloud & Ops', ja: '04 ネットワーク・クラウド運用'
    },
    {
      id: 'bcp',
      tw: '05 備份、容災與服務台', cn: '05 备份、容灾与服务台', en: '05 Backup, DR & Service Desk', ja: '05 バックアップ・DR・ヘルプデスク'
    },
    {
      id: 'vendor',
      tw: '06 供應商、軟體與人員', cn: '06 供应商、软件与人员', en: '06 Vendor, Software & HR IT', ja: '06 委託先・ソフトウェア・人事IT'
    }
  ];

  const TYPES = {
    all:       { tw: '全部類型', cn: '全部类型', en: 'All Types', ja: '全種別' },
    policy:    { tw: '管理政策', cn: '管理政策', en: 'Policy', ja: 'ポリシー' },
    sop:       { tw: '作業流程', cn: '作业流程', en: 'SOP', ja: '手順書 (SOP)' },
    standard:  { tw: '技術規範', cn: '技术规范', en: 'Standard', ja: '技術基準' },
    checklist: { tw: '檢核表單', cn: '检核表单', en: 'Checklist', ja: 'チェックリスト' }
  };

  // 34 Universal Enterprise IT Management Policies, SOPs & Standards (each 4-language native)
  const RAW_POLICIES = [
    // 01. Governance & Security Policy (6)
    ['IT-POL-001', 'gov', 'policy', 'v2.1', ['ISO 27001 A.5.1', 'COBIT 2019'], 8, 12,
      ['企業資訊安全總政策', '企业信息安全总政策', 'Enterprise Information Security Master Policy', '企業情報セキュリティ基本方針'],
      ['界定企業資訊安全治理架構、管理層職責、風險容忍度與年度審查機制。', '界定企业信息安全治理架构、管理层职责、风险容忍度与年度审查机制。', 'Defines enterprise security governance, executive accountability, risk appetite, and annual review cadence.', '全社情報セキュリティ統治体制、経営層責任、リスク許容度および年次見直し基準を規定。']],
    ['IT-POL-002', 'gov', 'policy', 'v2.0', ['ISO 27001 A.5.10', 'CIS v8'], 6, 9,
      ['企業 IT 資源可接受使用政策（AUP）', '企业 IT 资源可接受使用政策（AUP）', 'Acceptable Use Policy (AUP) for Corporate IT Assets', '企業IT資産の適正利用規程（AUP）'],
      ['規範員工使用公司電郵、網路、筆電與雲端協作工具的行為紅線與合規義務。', '规范员工使用公司电邮、网络、笔电与云端协作工具的行为红线与合规义务。', 'Establishes permissible use boundaries for corporate email, internet, laptops, and collaboration suites.', '社用メール、ネットワーク、PCおよびクラウド協業ツールの適正利用ルールと禁止事項を規定。']],
    ['IT-POL-003', 'gov', 'policy', 'v1.4', ['ISO 42001', 'NIST AI RMF'], 7, 10,
      ['企業生成式 AI 工具安全使用規範', '企业生成式 AI 工具安全使用规范', 'Generative AI & LLM Acceptable Use & Data Guardrails Policy', '生成AIツール安全利用ガイドライン'],
      ['禁止將機密代碼、客戶個資與財務報表輸入未授權公開大模型，建立白名單審批流程。', '禁止将机密代码、客户个资与财务报表输入未授权公开大模型，建立白名单审批流程。', 'Prohibits pasting confidential code, PII, or financials into unapproved LLMs; defines AI tool approval.', '機密コードや顧客個人情報の未承認AI入力を禁止し、利用承認ワークフローを整備。']],
    ['IT-POL-004', 'gov', 'standard', 'v2.0', ['ISO 27001 A.5.12', 'GDPR / PDPO'], 7, 11,
      ['企業資料分類分級與標記規範', '企业数据分类分级与标记规范', 'Enterprise Data Classification, Labeling & Handling Standard', '企業データ分類・ラベリング・取扱基準'],
      ['定義公開、內部、機密、絕密四級資料之加密、傳輸、儲存與銷毀控制要求。', '定义公开、内部、机密、绝密四级数据之加密、传输、存储与销毁控制要求。', 'Defines 4-tier data classification (Public, Internal, Confidential, Restricted) with handling controls.', '公開・社内・機密・極秘の4段階分類と暗号化・保管・廃棄ルールを定義。']],
    ['IT-POL-005', 'gov', 'policy', 'v1.6', ['ISO 27001 A.6.3', 'NIST CSF'], 5, 8,
      ['資訊安全意識培訓與釣魚演練管理辦法', '信息安全意识培训与钓鱼演练管理办法', 'Security Awareness Training & Phishing Simulation Policy', 'セキュリティ意識向上教育・標的型メール訓練規程'],
      ['規範新進員工入職培訓、年度必修課程與季度釣魚電郵模擬演練之考核指標。', '规范新进员工入职培训、年度必修课程与季度钓鱼电邮模拟演练之考核指标。', 'Mandates onboarding security training, annual refreshers, and quarterly phishing simulation KPIs.', '入社時研修、年次必須教育および四半期フィッシング訓練の実施基準と評価指標を規定。']],
    ['IT-POL-006', 'gov', 'sop', 'v1.5', ['ISO 27001 A.5.36', 'ITIL 4'], 6, 9,
      ['IT 政策例外申請與風險豁免審批流程', 'IT 政策例外申请与风险豁免审批流程', 'IT Policy Exception & Risk Waiver Approval SOP', 'ITポリシー例外申請・リスク承認手順書'],
      ['針對特殊業務需求建立具時效性（最長 90 天）之補償控制審查與豁免到期追蹤機制。', '针对特殊业务需求建立具时效性（最长 90 天）之补偿控制审查与豁免到期追踪机制。', 'Establishes time-bound (max 90-day) compensating control review and waiver expiry tracking.', '業務上やむを得ない例外申請に対し、最長90日の期限付き承認と代替統制を管理。']],

    // 02. Identity & Access Management (6)
    ['IT-POL-007', 'iam', 'policy', 'v2.2', ['ISO 27001 A.5.15', 'NIST 800-53 AC'], 8, 12,
      ['企業身分驗證與存取控制管理政策', '企业身份验证与访问控制管理政策', 'Identity & Access Control Management Policy (RBAC / Least Privilege)', 'ID・アクセス制御管理ポリシー（最小権限原則）'],
      ['落實最小權限與職責分離（SoD），規範 AD、SSO、ERP 與雲端平台之授權模型。', '落实最小权限与职责分离（SoD），规范 AD、SSO、ERP 与云端平台之授权模型。', 'Enforces least privilege and Segregation of Duties across Active Directory, SSO, ERP, and cloud.', '最小権限および職務分掌（SoD）に基づき、AD・SSO・ERP・クラウドの権限モデルを規定。']],
    ['IT-POL-008', 'iam', 'standard', 'v2.1', ['NIST 800-63B', 'CIS v8 #6'], 6, 9,
      ['密碼複雜度、多因素驗證（MFA）與單一登入規範', '密码复杂度、多因素验证（MFA）与单点登录规范', 'Password, Multi-Factor Authentication (MFA) & SSO Standard', 'パスワード・多要素認証（MFA）・SSO 技術基準'],
      ['強制全體遠端存取、管理員與 SaaS 應用啟用抗釣魚 MFA，並明確密碼鎖定與輪換規則。', '强制全体远程访问、管理员与 SaaS 应用启用抗钓鱼 MFA，并明确密码锁定与轮换规则。', 'Mandates phishing-resistant MFA for remote access, admins, and SaaS; sets lockout and rotation baselines.', 'リモート接続・特権・SaaSへの耐フィッシングMFA強制と認証ロック基準を規定。']],
    ['IT-POL-009', 'iam', 'sop', 'v1.8', ['ISO 27001 A.8.2', 'PCI-DSS 8'], 7, 11,
      ['特權帳號（PAM）與超級管理員作業流程', '特权账号（PAM）与超级管理员作业流程', 'Privileged Access Management (PAM) & Break-Glass SOP', '特権アカウント（PAM）・緊急アカウント運用手順書'],
      ['規範 Root、Domain Admin 憑證保險庫託管、臨時提權審批（JIT）與會話錄影審計。', '规范 Root、Domain Admin 凭证保险库托管、临时提权审批（JIT）与会话录影审计。', 'Governs Root/Domain Admin vaulting, Just-in-Time elevation approvals, and session recording audits.', 'Root・ドメイン管理者のパスワード保管庫管理、JIT昇格承認および操作録画監査を規定。']],
    ['IT-POL-010', 'iam', 'sop', 'v1.9', ['ISO 27001 A.5.18', 'SOX ITGC'], 6, 10,
      ['帳號生命週期與季度權限覆核作業流程', '账号生命周期与季度权限复核作业流程', 'User Account Lifecycle & Quarterly Access Recertification SOP', 'アカウントライフサイクル・四半期権限棚卸手順書'],
      ['涵蓋帳號開立、異動調崗與離職當日 4 小時內註銷，以及每季主管權限覆核簽署。', '涵盖账号开立、异动调岗与离职当日 4 小时内注销，以及每季主管权限复核签署。', 'Covers joiner-mover-leaver provisioning (deprovision within 4h) and quarterly manager recertification.', '入社・異動・退職（当日4時間以内停止）と四半期ごとの部門長権限棚卸手順を規定。']],
    ['IT-POL-011', 'iam', 'policy', 'v1.7', ['ISO 27001 A.6.7', 'NIST 800-46'], 6, 9,
      ['遠端辦公、居家工作與企業 VPN 存取政策', '远程办公、居家工作与企业 VPN 访问政策', 'Remote Work, Telecommuting & Corporate VPN Security Policy', 'リモートワーク・在宅勤務・企業VPN利用ポリシー'],
      ['規範加密隧道、公共 Wi-Fi 防護、螢幕防窺與境外登入地理圍欄（Geo-Fencing）控制。', '规范加密隧道、公共 Wi-Fi 防护、屏幕防窥与境外登录地理围栏（Geo-Fencing）控制。', 'Mandates encrypted VPN/ZTNA tunnels, public Wi-Fi controls, screen privacy, and geo-fencing alerts.', '暗号化VPN/ZTNA必須化、公衆Wi-Fi禁止、覗き見防止および海外ログイン制御を規定。']],
    ['IT-POL-012', 'iam', 'checklist', 'v1.3', ['SOX ITGC', 'ISO 27001'], 4, 6,
      ['特權帳號與關鍵系統季度權限稽核檢核表', '特权账号与关键系统季度权限稽核检核表', 'Quarterly Privileged & Critical System Access Audit Checklist', '特権・重要システム四半期権限監査チェックリスト'],
      ['提供 IT 主管與內審團隊直接使用的權限清理、休眠帳號檢出與異常登入對帳清單。', '提供 IT 主管与内审团队直接使用的权限清理、休眠账号检出与异常登录对账清单。', 'Ready-to-use audit checklist for dormant account cleanup, orphan IDs, and privileged log sign-off.', '休眠アカウント抽出、退職者残存確認、特権操作ログ突合用の実務チェックリスト。']],

    // 03. Endpoint, Asset & Physical Security (6)
    ['IT-POL-013', 'endpoint', 'policy', 'v2.0', ['ISO 27001 A.5.9', 'ITIL 4'], 7, 10,
      ['企業 IT 軟硬體資產全生命週期管理政策', '企业 IT 软硬件资产全生命周期管理政策', 'Enterprise IT Hardware & Software Asset Management Policy', '企業ITハードウェア・ソフトウェア資産管理ポリシー'],
      ['建立從採購驗收、資產貼標、領用歸還、年度盤點到報廢銷毀的 CMDB 單一台帳制度。', '建立从采购验收、资产贴标、领用归还、年度盘点到报废销毁的 CMDB 单一台账制度。', 'Establishes end-to-end CMDB asset tracking from procurement and tagging to annual audit and disposal.', '調達・資産ラベル貼付・貸与・年次棚卸・廃棄までのCMDB一元台帳管理を規定。']],
    ['IT-POL-014', 'endpoint', 'standard', 'v2.1', ['CIS v8 #4/#10', 'ISO 27001 A.8.1'], 7, 11,
      ['終端設備安全加固、防毒（EDR）與磁碟加密規範', '终端设备安全加固、防毒（EDR）与磁盘加密规范', 'Endpoint Hardening, EDR & Full-Disk Encryption Standard', '端末セキュリティ強化・EDR・ディスク暗号化基準'],
      ['強制全公司 Windows / macOS 啟用 BitLocker / FileVault 全碟加密、EDR 及 USB 埠控管。', '强制全公司 Windows / macOS 启用 BitLocker / FileVault 全碟加密、EDR 及 USB 端口控管。', 'Mandates BitLocker/FileVault disk encryption, managed EDR, auto-lock, and USB storage restrictions.', '全社PCへのBitLocker/FileVault暗号化、EDR導入、画面ロックおよびUSB制限を規定。']],
    ['IT-POL-015', 'endpoint', 'policy', 'v1.6', ['ISO 27001 A.8.1', 'CIS v8'], 6, 9,
      ['個人自攜設備（BYOD）與行動裝置管理（MDM）政策', '个人自携设备（BYOD）与移动装置管理（MDM）政策', 'BYOD & Mobile Device Management (MDM) Security Policy', 'BYOD・モバイル端末管理（MDM）ポリシー'],
      ['規範手機收發公司郵件之 MDM 沙盒隔離、遺失遠端抹除授權與越獄設備阻斷規則。', '规范手机收发公司邮件之 MDM 沙盒隔离、遗失远程抹除授权与越狱设备阻断规则。', 'Defines MDM containerization for corporate email/chat, remote wipe consent, and jailbreak blocking.', '社用メール利用時のMDMコンテナ分離、紛失時リモートワイプ同意、脱獄端末遮断を規定。']],
    ['IT-POL-016', 'endpoint', 'sop', 'v1.7', ['ISO 27001 A.8.8', 'CIS v8 #7'], 6, 9,
      ['作業系統與應用程式補丁更新管理流程', '操作系统与应用软件补丁更新管理流程', 'OS & Enterprise Application Patch Management SOP', 'OS・業務用アプリ パッチ適用管理手順書'],
      ['定義高危漏洞（CVSS ≥ 9.0）72 小時緊急修補、常規月度測試環與灰度發布驗證流程。', '定义高危漏洞（CVSS ≥ 9.0）72 小时紧急修补、常规月度测试环与灰度发布验证流程。', 'Sets 72h emergency patching SLA for critical CVEs (CVSS >= 9.0) and staged monthly deployment rings.', '緊急脆弱性（CVSS 9.0以上）72時間以内適用と月次検証リング展開手順を規定。']],
    ['IT-POL-017', 'endpoint', 'policy', 'v1.8', ['ISO 27001 A.7.1–7.4', 'TIA-942'], 6, 9,
      ['機房物理安全、門禁管理與環境監控規範', '机房物理安全、门禁管理与环境监控规范', 'Server Room Physical Security, Access & Environmental Policy', 'サーバ室物理セキュリティ・入退室・環境監視規程'],
      ['規範雙因素門禁、訪客陪同登記、CCTV 90 天保留、UPS 電力與溫濕度漏水告警。', '规范双因素门禁、访客陪同登记、CCTV 90 天保留、UPS 电力与温湿度漏水告警。', 'Covers dual-factor badge entry, visitor escort logs, 90-day CCTV retention, UPS, and environmental alarms.', '二要素入退室、来訪者同行記録、CCTV 90日保管、UPSおよび温湿度監視基準を規定。']],
    ['IT-POL-018', 'endpoint', 'sop', 'v1.5', ['NIST 800-88', 'ISO 27001 A.7.14'], 5, 8,
      ['IT 媒體與報廢硬碟安全銷毀作業流程', 'IT 媒体与报废硬盘安全销毁作业流程', 'IT Media Sanitization & Secure Hardware Disposal SOP', 'IT記録媒体・廃棄機器セキュア消去・廃棄手順書'],
      ['依據 NIST 800-88 規範硬碟消磁、物理粉碎、第三方銷毀證明歸檔與資產銷帳程序。', '依据 NIST 800-88 规范硬盘消磁、物理粉碎、第三方销毁证明归档与资产销账程序。', 'Follows NIST SP 800-88 for cryptographic erase, physical shredding, disposal certificates, and CMDB write-off.', 'NIST 800-88準拠のデータ消去、物理破壊、廃棄証明書保管および台帳抹消手順を規定。']],

    // 04. Network, Cloud & Operations (6)
    ['IT-POL-019', 'ops', 'standard', 'v2.0', ['ISO 27001 A.8.20', 'CIS v8 #12'], 7, 11,
      ['企業網路架構分段、防火牆與無線網路安全規範', '企业网络架构分段、防火墙与无线网络安全规范', 'Network Segmentation, Firewall & Corporate Wi-Fi Standard', 'ネットワーク分離・ファイアウォール・Wi-Fi基準'],
      ['要求辦公網、訪客網、伺服器區與 IoT VLAN 嚴格隔離，並規範防火牆規則半年審查。', '要求办公网、访客网、服务器区与 IoT VLAN 严格隔离，并规范防火墙规则半年审查。', 'Enforces VLAN isolation across Corp, Guest, DMZ, and IoT plus semi-annual firewall rule recertification.', '業務・ゲスト・DMZ・IoTのVLAN分離と半期ごとのファイアウォールルール棚卸を規定。']],
    ['IT-POL-020', 'ops', 'standard', 'v1.9', ['CIS Cloud Benchmarks', 'ISO 27017'], 8, 12,
      ['公有雲安全配置基線（AWS / Azure / M365 / 阿里雲）', '公有云安全配置基线（AWS / Azure / M365 / 阿里云）', 'Public Cloud Security Baseline (AWS / Azure / M365 / Alibaba)', 'パブリッククラウド安全設定ベースライン基準'],
      ['禁止 S3/OSS 儲存桶公開暴露、強制 CloudTrail 稽核日誌、最小化 IAM 角色與金鑰輪換。', '禁止 S3/OSS 存储桶公开暴露、强制 CloudTrail 稽核日志、最小化 IAM 角色与密钥轮换。', 'Blocks public object storage, enforces immutable audit trails, least-privilege IAM, and KMS key rotation.', 'ストレージ公開遮断、監査ログ保全、最小権限IAMおよび暗号鍵ローテーションを規定。']],
    ['IT-POL-021', 'ops', 'sop', 'v2.1', ['ITIL 4 Change Enablement', 'SOX ITGC'], 7, 11,
      ['IT 系統變更管理（Change Management）與 CAB 審批流程', 'IT 系统变更管理（Change Management）与 CAB 审批流程', 'IT Change Management & CAB Approval SOP', 'IT変更管理（Change Management）・CAB承認手順書'],
      ['區分標準、常規與緊急變更，強制要求變更前回滾方案、測試簽核與變更委員會評審。', '区分标准、常规与紧急变更，强制要求变更前回滚方案、测试签核与变更委员会评审。', 'Classifies Standard, Normal, and Emergency changes with mandatory rollback plans and CAB sign-off.', '標準・通常・緊急変更の分類、ロールバック計画必須化およびCAB承認プロセスを規定。']],
    ['IT-POL-022', 'ops', 'standard', 'v1.8', ['ISO 27001 A.8.15', 'CIS v8 #8'], 6, 9,
      ['系統日誌集中收集、監控與保留規範', '系统日志集中收集、监控与保留规范', 'Centralized Logging, SIEM Monitoring & Retention Standard', 'システムログ集中収集・監視・保管基準'],
      ['定義關鍵伺服器、防火牆與身份驗證日誌集中上傳 SIEM、NTP 時間同步及 180–365 天保留期。', '定义关键服务器、防火墙与身份验证日志集中上传 SIEM、NTP 时间同步及 180–365 天保留期。', 'Defines SIEM ingestion for servers, firewalls, and IdPs, NTP clock sync, and 180–365 day retention.', 'サーバ・FW・認証ログのSIEM集約、NTP時刻同期および180〜365日保管期間を規定。']],
    ['IT-POL-023', 'ops', 'sop', 'v1.7', ['ISO 27001 A.8.8', 'NIST 800-40'], 6, 10,
      ['漏洞掃描、滲透測試與修復追蹤管理流程', '漏洞扫描、渗透测试与修复追踪管理流程', 'Vulnerability Scanning, Pen-Test & Remediation SOP', '脆弱性診断・ペネトレーションテスト・是正手順書'],
      ['規範月度內外網漏洞掃描、年度第三方滲透測試及按風險等級設定修復 SLA（7/30/90 天）。', '规范月度内外网漏洞扫描、年度第三方渗透测试及按风险等级设定修复 SLA（7/30/90 天）。', 'Establishes monthly vulnerability scans, annual external pen-tests, and tiered remediation SLAs.', '月次脆弱性スキャン、年次外部侵入テストおよびリスク別是正SLA（7/30/90日）を規定。']],
    ['IT-POL-024', 'ops', 'standard', 'v1.6', ['ISO 27001 A.8.24', 'NIST 800-57'], 6, 9,
      ['企業密碼學、TLS 憑證與金鑰管理規範', '企业密码学、TLS 证书与密钥管理规范', 'Cryptography, TLS Certificate & Key Management Standard', '暗号化・TLS証明書・鍵管理技術基準'],
      ['淘汰弱加密演算法（TLS 1.0/1.1、MD5、SHA-1），規範 AES-256、TLS 1.3 與憑證到期自動告警。', '淘汰弱加密算法（TLS 1.0/1.1、MD5、SHA-1），规范 AES-256、TLS 1.3 与证书到期自动告警。', 'Deprecates weak ciphers (TLS 1.0/1.1, SHA-1); mandates AES-256, TLS 1.3, and certificate expiry alerts.', '旧暗号（TLS 1.0/1.1等）を廃止し、AES-256・TLS 1.3および証明書期限監視を規定。']],

    // 05. Backup, DR & Service Desk (5)
    ['IT-POL-025', 'bcp', 'policy', 'v2.1', ['ISO 27001 A.8.13', 'NIST CSF'], 7, 11,
      ['企業資料備份與不可變快照（3-2-1-1-0）管理政策', '企业数据备份与不可变快照（3-2-1-1-0）管理政策', 'Enterprise Data Backup & Immutable Snapshot (3-2-1-1-0) Policy', '企業データバックアップ・イミュータブル保護ポリシー'],
      ['落實 3 份副本、2 種介質、1 份異地、1 份防勒索不可變備份及每季恢復性驗證。', '落实 3 份副本、2 种介质、1 份异地、1 份防勒索不可变备份及每季恢复性验证。', 'Enforces 3-2-1-1-0 ransomware-resilient immutable backups with quarterly bare-metal restore tests.', 'ランサムウェア耐性のある3-2-1-1-0バックアップ構成と四半期リストア検証を規定。']],
    ['IT-POL-026', 'bcp', 'sop', 'v1.9', ['ISO 22301', 'ISO 27001 A.5.30'], 8, 12,
      ['IT 災難復原計畫（DRP）與年度切換演練流程', 'IT 灾难恢复计划（DRP）与年度切换演练流程', 'IT Disaster Recovery Plan (DRP) & Annual Failover Drill SOP', 'IT災害復旧計画（DRP）・年次切替訓練手順書'],
      ['明確核心 ERP/郵件/資料庫之 RTO 與 RPO 指標、災備啟動決策樹及年度實戰演練報告。', '明确核心 ERP/邮件/数据库之 RTO 与 RPO 指标、灾备启动决策树及年度实战演练报告。', 'Defines Tier-1 RTO/RPO targets, failover invocation trees, and annual live DR drill documentation.', '基幹システムのRTO/RPO目標、切替発動基準および年次実機DR訓練手順を規定。']],
    ['IT-POL-027', 'bcp', 'sop', 'v2.0', ['ITIL 4 Incident Mgmt', 'ISO 20000'], 7, 10,
      ['IT 服務台（Service Desk）報修分級與 SLA 作業流程', 'IT 服务台（Service Desk）报修分级与 SLA 作业流程', 'IT Service Desk Ticketing, Severity & SLA Operations SOP', 'ITヘルプデスク・インシデント分類・SLA運用手順書'],
      ['定義 P1–P4 故障優先級、15 分鐘首次響應承諾、升級路徑與用戶滿意度追蹤機制。', '定义 P1–P4 故障优先级、15 分钟首次响应承诺、升级路径与用户满意度追踪机制。', 'Defines P1–P4 ticket severity, 15-min initial response SLAs, escalation paths, and CSAT tracking.', 'P1〜P4優先度判定、15分初回応答SLA、エスカレーション基準およびCSAT管理を規定。']],
    ['IT-POL-028', 'bcp', 'sop', 'v1.6', ['ITIL 4 Problem Mgmt', 'ISO 20000'], 6, 9,
      ['重大 IT 故障根因分析（RCA）與問題管理流程', '重大 IT 故障根因分析（RCA）与问题管理流程', 'Major IT Outage Root Cause Analysis (RCA) & Problem Mgmt SOP', '重大障害根本原因分析（RCA）・問題管理手順書'],
      ['針對 P1/P2 事故建立 5-Whys 無指責覆盤、5 個工作日內提交 RCA 與預防性改善追蹤。', '针对 P1/P2 事故建立 5-Whys 无指责复盘、5 个工作日内提交 RCA 与预防性改善追踪。', 'Establishes blameless 5-Whys post-mortems, 5-day RCA delivery, and preventive action tracking.', 'P1/P2障害に対する5-Whys振り返り、5営業日以内のRCA提出および再発防止策を規定。']],
    ['IT-POL-029', 'bcp', 'checklist', 'v1.4', ['ISO 22301', 'CIS v8 #11'], 4, 6,
      ['季度資料備份恢復驗證與演練驗收檢核表', '季度数据备份恢复验证与演练验收检核表', 'Quarterly Backup Restore Verification & DR Sign-Off Checklist', '四半期バックアップ復元検証・DR承認チェックリスト'],
      ['標準化記錄恢復耗時、校驗碼比對、應用層可用性測試及 IT 總監簽核欄位。', '标准化记录恢复耗时、校验码比对、应用层可用性测试及 IT 总监签核栏位。', 'Standardized evidence sheet capturing restore duration, checksum integrity, app smoke test, and sign-off.', '復元所要時間、整合性チェック、アプリ疎通確認および責任者承認欄を備えた実務表。']],

    // 06. Vendor, Software & HR IT (5)
    ['IT-POL-030', 'vendor', 'policy', 'v1.9', ['ISO 27001 A.5.19–5.22', 'SOC 2'], 7, 11,
      ['第三方 IT 供應商與 SaaS 雲服務安全評估政策', '第三方 IT 供应商与 SaaS 云服务安全评估政策', 'Third-Party IT Vendor & SaaS Security Assessment Policy', '外部IT委託先・SaaSセキュリティ評価ポリシー'],
      ['規範供應商分級盡職調查、SOC 2 / ISO 27001 報告審核、資料處理協議（DPA）與退出條款。', '规范供应商分级尽职调查、SOC 2 / ISO 27001 报告审核、数据处理协议（DPA）与退出条款。', 'Mandates tiered vendor due diligence, SOC 2/ISO 27001 review, DPA clauses, and offboarding controls.', '委託先リスク格付け、SOC 2/ISO 27001確認、DPA契約条項および契約終了時データ削除を規定。']],
    ['IT-POL-031', 'vendor', 'policy', 'v1.7', ['ISO 19770', 'ISO 27001 A.5.32'], 6, 9,
      ['企業軟體採購、正版授權合規與影子 IT 管控政策', '企业软件采购、正版授权合规与影子 IT 管控政策', 'Software Procurement, License Compliance & Shadow IT Policy', 'ソフトウェア調達・ライセンス遵守・シャドーIT規程'],
      ['嚴禁安裝盜版及未經授權免費軟體，建立年度授權盤點與開源組件合規審查機制。', '严禁安装盗版及未经授权免费软件，建立年度授权盘点与开源组件合规审查机制。', 'Prohibits unlicensed software and shadow SaaS; enforces annual license true-up and OSS compliance.', '不正コピーや未承認フリーソフト導入を禁止し、年次ライセンス棚卸とOSS管理を規定。']],
    ['IT-POL-032', 'vendor', 'sop', 'v2.0', ['ISO 27001 A.6.1–6.5', 'SOX ITGC'], 6, 9,
      ['員工入職、轉崗與離職 IT 權限及設備交接流程', '员工入职、转岗与离职 IT 权限及设备交接流程', 'Employee Onboarding, Transfer & Offboarding IT Handover SOP', '社員入社・異動・退職時 IT権限・機器引継手順書'],
      ['打通 HR 與 IT 工單聯動，確保入職首日設備就緒、離職當日收回資產並封鎖帳號。', '打通 HR 与 IT 工单联动，确保入职首日设备就绪、离职当日收回资产并封锁账号。', 'Aligns HR and IT ticketing for Day-1 readiness, role-change re-scoping, and same-day offboarding revocation.', '人事部門とITのチケット連携により、入社初日準備と退職当日アカウント停止・機器回収を徹底。']],
    ['IT-POL-033', 'vendor', 'policy', 'v1.5', ['ISO 27001 A.8.10', 'GDPR / PDPO'], 6, 9,
      ['企業電子郵件、即時通訊與資料留存歸檔政策', '企业电子邮件、即时通讯与数据留存归档政策', 'Corporate Email, Instant Messaging & Retention Archiving Policy', '企業メール・ビジネスチャット・保管アーカイブ規程'],
      ['規範公司郵箱、Teams/Slack 歸檔年限、防資料外洩（DLP）關鍵字攔截及法律保全。', '规范公司邮箱、Teams/Slack 归档年限、防数据泄露（DLP）关键字拦截及法律保全。', 'Sets retention schedules for email/Teams/Slack, DLP outbound inspection rules, and legal hold procedures.', 'メール・Teams等の保管年限、DLP送信検知ルールおよび法的保全（Legal Hold）手順を規定。']],
    ['IT-POL-034', 'vendor', 'checklist', 'v1.6', ['ISO 27001', 'ITIL 4'], 5, 8,
      ['年度企業 IT 內控與資訊安全自評總檢核表', '年度企业 IT 内控与信息安全自评总检核表', 'Annual Enterprise IT Governance & Security Self-Audit Checklist', '年次企業IT内部統制・セキュリティ自己点検チェックリスト'],
      ['彙整 34 項制度核心控制點之 100 題自評計分表，協助 IT 主管於外部審計前快速查漏補缺。', '汇总 34 项制度核心控制点之 100 题自评计分表，协助 IT 主管于外部审计前快速查漏补缺。', '100-point executive self-assessment mapping all 34 policies to verify audit readiness before external review.', '全34規程の主要統制項目を網羅した100項目自己評価シート。外部監査前の事前点検に最適。']]
  ];

  function getPolicies(lang) {
    const idx = lang === 'en' ? 2 : (lang === 'zh' ? 1 : (lang === 'ja' ? 3 : 0));
    const typeKey = lang === 'en' ? 'en' : (lang === 'zh' ? 'cn' : (lang === 'ja' ? 'ja' : 'tw'));
    return RAW_POLICIES.map(r => {
      const domainObj = DOMAINS.find(d => d.id === r[1]);
      return {
        id: r[0],
        domain: r[1],
        domainLabel: domainObj ? domainObj[typeKey] : r[1],
        type: r[2],
        typeLabel: TYPES[r[2]][typeKey],
        version: r[3],
        standards: r[4],
        chaptersCount: r[5],
        readMins: r[6],
        title: r[7][idx],
        summary: r[8][idx]
      };
    });
  }

  // Generate rich, 100% pure target-language full-text chapters for any of the 34 policies
  function getItPolicyFullDoc(docId, lang) {
    const list = getPolicies(lang);
    const item = list.find(p => p.id === docId);
    if (!item) return null;
    const p = (tw, cn, en, ja) => lang === 'en' ? en : (lang === 'zh' ? cn : (lang === 'ja' ? ja : tw));

    const ch1Title = p('第 1 章 · 文件目的、適用範圍與治理原則', '第 1 章 · 文档目的、适用范围与治理原则', 'Chapter 1 · Purpose, Scope & Governance Principles', '第1章 · 目的、適用範囲およびガバナンス原則');
    const ch2Title = p('第 2 章 · 角色與職責分工矩陣（RACI）', '第 2 章 · 角色与职责分工矩阵（RACI）', 'Chapter 2 · Roles & Responsibilities Matrix (RACI)', '第2章 · 役割および責任分担マトリクス（RACI）');
    const ch3Title = p('第 3 章 · 核心強制控制條款與技術基線', '第 3 章 · 核心强制控制条款与技术基线', 'Chapter 3 · Mandatory Control Clauses & Technical Baselines', '第3章 · 必須統制条項および技術ベースライン');
    const ch4Title = p('第 4 章 · 標準作業流程與執行時效（SLA）', '第 4 章 · 标准作业流程与执行时效（SLA）', 'Chapter 4 · Standard Operating Procedures & Execution SLAs', '第4章 · 標準運用手順および実行SLA');
    const ch5Title = p('第 5 章 · 例外豁免、違規處置與審計留痕', '第 5 章 · 例外豁免、违规处置与审计留痕', 'Chapter 5 · Policy Exceptions, Enforcement & Audit Evidence', '第5章 · 例外承認、違反対応および監査証跡');
    const ch6Title = p('第 6 章 · 合規標準映射與年度覆核紀錄', '第 6 章 · 合规标准映射与年度复核记录', 'Chapter 6 · Standards Traceability & Annual Review Log', '第6章 · 規格マッピングおよび年次見直し履歴');

    const chapters = [
      {
        title: ch1Title,
        subsections: [
          { id: 'it-1-1', label: p('1.1 制定目的與業務背景', '1.1 制定目的与业务背景', '1.1 Policy Objective & Business Context', '1.1 制定目的と背景') },
          { id: 'it-1-2', label: p('1.2 適用人員、系統與分支機構', '1.2 适用人员、系统与分支机构', '1.2 Applicability Across Entities & Systems', '1.2 適用対象者・システム・拠点') }
        ],
        html: `
          <h2>${ch1Title}</h2>
          <h3 id="it-1-1">${p('1.1 制定目的與業務背景', '1.1 制定目的与业务背景', '1.1 Policy Objective & Business Context', '1.1 制定目的と背景')}</h3>
          <p>${item.summary} ${p(
            '本文件屬於博迅（Brocent）《企業 IT 管理政策、流程與規範庫（34 份四語原生全套）》核心標準範本，專為亞太及跨國企業建立可落地、可稽核、可量化之日常 IT 內控體系而設計。',
            '本文档属于博迅（Brocent）《企业 IT 管理政策、流程与规范库（34 份四语原生全套）》核心标准模板，专为亚太及跨国企业建立可落地、可稽核、可量化之日常 IT 内控体系而设计。',
            'This document is part of the Brocent 34-Document Enterprise IT Governance & Management Policy Suite (4-Language Native Editions), engineered for APAC and multinational organizations seeking auditable, operational IT internal controls.',
            '本書は博迅（Brocent）の「企業IT管理ポリシー・SOP・標準規格ライブラリ（全34文書・4言語ネイティブ版）」の中核テンプレートであり、監査対応可能で実効性の高いIT内部統制の確立を目的としています。'
          )}</p>
          <h3 id="it-1-2">${p('1.2 適用人員、系統與分支機構', '1.2 适用人员、系统与分支机构', '1.2 Applicability Across Entities & Systems', '1.2 適用対象者・システム・拠点')}</h3>
          <p>${p(
            '本規範適用於集團總部及亞太各地區子公司之全體正式員工、派遣人員、外部駐場顧問及所有納入企業 CMDB 管理的雲端、地端伺服器、網路設備與終端工作站。',
            '本规范适用于集团总部及亚太各地区子公司之全体正式员工、派遣人员、外部驻场顾问及所有纳入企业 CMDB 管理的云端、本地服务器、网络设备与终端工作站。',
            'Applies to all full-time staff, contractors, third-party consultants, and all cloud workloads, on-premises servers, network appliances, and endpoints registered in the corporate CMDB across APAC offices.',
            '本社およびアジア太平洋各拠点の全正社員、派遣社員、外部委託先、ならびにCMDBに登録されたすべてのクラウド・オンプレミス環境、ネットワーク機器および端末に適用されます。'
          )}</p>
          <div class="table-wrap">
            <table class="doc-table">
              <colgroup><col style="width:24%"><col style="width:26%"><col style="width:25%"><col style="width:25%"></colgroup>
              <thead><tr>
                <th>${p('文件編號', '文档编号', 'Document ID', '文書番号')}</th>
                <th>${p('治理領域', '治理领域', 'Governance Domain', 'ガバナンス領域')}</th>
                <th>${p('文件類型與版本', '文档类型与版本', 'Type & Version', '種別・版数')}</th>
                <th>${p('對標國際標準', '对标国际标准', 'Aligned Standards', '準拠規格')}</th>
              </tr></thead>
              <tbody><tr>
                <td><strong>${item.id}</strong></td>
                <td>${item.domainLabel}</td>
                <td>${item.typeLabel} · ${item.version}</td>
                <td>${item.standards.join(' / ')}</td>
              </tr></tbody>
            </table>
          </div>
        `
      },
      {
        title: ch2Title,
        subsections: [
          { id: 'it-2-1', label: p('2.1 關鍵治理角色職責劃分', '2.1 关键治理角色职责划分', '2.1 Governance Accountability Matrix', '2.1 主要役割と責任範囲') }
        ],
        html: `
          <h2>${ch2Title}</h2>
          <h3 id="it-2-1">${p('2.1 關鍵治理角色職責劃分', '2.1 关键治理角色职责划分', '2.1 Governance Accountability Matrix', '2.1 主要役割と責任範囲')}</h3>
          <p>${p(
            '為避免跨部門推諉，本制度將日常執行（R）、最終問責（A）、專業諮詢（C）與知會通報（I）明確落實至各級角色。',
            '为避免跨部门推诿，本制度将日常执行（R）、最终问责（A）、专业咨询（C）与知会通报（I）明确落实至各级角色。',
            'To eliminate operational ambiguity, every control activity is assigned explicit Responsible (R), Accountable (A), Consulted (C), and Informed (I) owners.',
            '部門間の責任の曖昧さを排除するため、実行責任（R）、説明責任（A）、相談先（C）、報告先（I）を明確に定義します。'
          )}</p>
          <div class="table-wrap">
            <table class="doc-table">
              <colgroup><col style="width:36%"><col style="width:16%"><col style="width:16%"><col style="width:16%"><col style="width:16%"></colgroup>
              <thead><tr>
                <th>${p('核心控制活動', '核心控制活动', 'Control Activity', '主要統制活動')}</th>
                <th>${p('CIO / IT 總監', 'CIO / IT 总监', 'CIO / IT Dir.', 'CIO / IT部長')}</th>
                <th>${p('資訊安全官', '信息安全官', 'CISO / SecOps', 'CISO / セキュリティ')}</th>
                <th>${p('IT 運維團隊', 'IT 运维团队', 'IT Operations', 'IT運用チーム')}</th>
                <th>${p('業務部門主管', '业务部门主管', 'Dept. Heads', '事業部門長')}</th>
              </tr></thead>
              <tbody>
                <tr>
                  <td>${p('年度政策審查與管理層核准發布', '年度政策审查与管理层核准发布', 'Annual policy review & executive sign-off', '年次ポリシー見直し・経営承認')}</td>
                  <td><strong>A</strong></td><td>R</td><td>C</td><td>I</td>
                </tr>
                <tr>
                  <td>${p('技術基線配置落地與自動化巡檢', '技术基线配置落地与自动化巡检', 'Technical baseline enforcement & checks', '技術ベースライン適用・自動点検')}</td>
                  <td>I</td><td>C</td><td><strong>R / A</strong></td><td>I</td>
                </tr>
                <tr>
                  <td>${p('例外申請評估與 90 天到期覆核', '例外申请评估与 90 天到期复核', 'Exception review & 90-day expiry audit', '例外申請評価・90日期限確認')}</td>
                  <td><strong>A</strong></td><td>R</td><td>C</td><td>C</td>
                </tr>
                <tr>
                  <td>${p('季度合規抽檢與內審證據歸檔', '季度合规抽检与内审证据归档', 'Quarterly sampling & audit evidence pack', '四半期抜き取り点検・監査証跡保管')}</td>
                  <td>I</td><td><strong>R / A</strong></td><td>R</td><td>I</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        title: ch3Title,
        subsections: [
          { id: 'it-3-1', label: p('3.1 強制控制基線要求', '3.1 强制控制基线要求', '3.1 Mandatory Control Baselines', '3.1 必須統制ベースライン') }
        ],
        html: `
          <h2>${ch3Title}</h2>
          <h3 id="it-3-1">${p('3.1 強制控制基線要求', '3.1 强制控制基线要求', '3.1 Mandatory Control Baselines', '3.1 必須統制ベースライン')}</h3>
          <ul>
            <li><strong>${p('最小權限與預設拒絕：', '最小权限与默认拒绝：', 'Least Privilege & Default Deny: ', '最小権限とデフォルト拒否：')}</strong>${p('所有存取權限、系統介面與例外開放必須基於業務必要原則申請並留存電子簽核紀錄。', '所有访问权限、系统接口与例外开放必须基于业务必要原则申请并留存电子签核记录。', 'All access rights, interfaces, and configuration exceptions require documented business justification and digital approval.', 'すべての権限付与や設定例外は業務上の必要性を明記した電子承認を必須とします。')}</li>
            <li><strong>${p('全鏈路稽核日誌留痕：', '全链路稽核日志留痕：', 'Immutable Audit Trail: ', '改ざん防止監査ログ：')}</strong>${p('關鍵配置變更、管理員操作與異常告警必須即時同步至集中日誌平台並至少保留 180 天以上。', '关键配置变更、管理员操作与异常告警必须实时同步至集中日志平台并至少保留 180 天以上。', 'All privileged actions, baseline changes, and security alerts must ship to centralized logging with >=180-day retention.', '特権操作や設定変更ログは集中ログ基盤へリアルタイム転送し、180日以上保管します。')}</li>
            <li><strong>${p('持續監控與合規驗證：', '持续监控与合规验证：', 'Continuous Verification: ', '継続的モニタリング：')}</strong>${p('每季度執行一次覆蓋率盤點，針對未達基線之資產於 14 個工作日內完成閉環整改。', '每季度执行一次覆盖率盘点，针对未达基线之资产于 14 个工作日内完成闭环整改。', 'Quarterly coverage checks verify baseline compliance; non-conforming assets must be remediated within 14 business days.', '四半期ごとに適用率を点検し、基準未達資産は14営業日以内に是正を完了します。')}</li>
          </ul>
        `
      },
      {
        title: ch4Title,
        subsections: [
          { id: 'it-4-1', label: p('4.1 標準作業節點與時效承諾', '4.1 标准作业节点与时效承诺', '4.1 Workflow Milestones & Target SLAs', '4.1 業務フローおよび目標SLA') }
        ],
        html: `
          <h2>${ch4Title}</h2>
          <h3 id="it-4-1">${p('4.1 標準作業節點與時效承諾', '4.1 标准作业节点与时效承诺', '4.1 Workflow Milestones & Target SLAs', '4.1 業務フローおよび目標SLA')}</h3>
          <div class="table-wrap">
            <table class="doc-table">
              <colgroup><col style="width:20%"><col style="width:35%"><col style="width:20%"><col style="width:25%"></colgroup>
              <thead><tr>
                <th>${p('作業階段', '作业阶段', 'Workflow Stage', '工程ステージ')}</th>
                <th>${p('關鍵執行動作', '关键执行动作', 'Key Operational Action', '主要実施事項')}</th>
                <th>${p('目標時效 (SLA)', '目标时效 (SLA)', 'Target SLA', '目標SLA')}</th>
                <th>${p('必留存產出物', '必留存产出物', 'Required Evidence', '必須証跡')}</th>
              </tr></thead>
              <tbody>
                <tr>
                  <td><strong>${p('01 申請與分級', '01 申请与分级', '01 Intake & Triage', '01 受付・分類')}</strong></td>
                  <td>${p('透過企業 ITSM 服務台提交標準工單並標註風險級別', '通过企业 ITSM 服务台提交标准工单并标注风险级别', 'Submit standardized ITSM ticket with risk classification', 'ITSMチケット起票およびリスクレベル判定')}</td>
                  <td>${p('≤ 4 工作小時', '≤ 4 工作小时', '<= 4 Business Hours', '4営業時間以内')}</td>
                  <td>${p('ITSM 工單編號與申請表', 'ITSM 工单编号与申请表', 'ITSM Ticket & Form', 'ITSMチケット番号')}</td>
                </tr>
                <tr>
                  <td><strong>${p('02 審核與授權', '02 审核与授权', '02 Review & Approval', '02 審査・承認')}</strong></td>
                  <td>${p('部門主管與資訊安全團隊執行雙重風險簽核', '部门主管与信息安全团队执行双重风险签核', 'Dual sign-off by line manager and IT Security', '部門長およびセキュリティ部門の二重承認')}</td>
                  <td>${p('≤ 1 工作日', '≤ 1 工作日', '<= 1 Business Day', '1営業日以内')}</td>
                  <td>${p('電子審批時間戳紀錄', '电子审批时间戳记录', 'Timestamped Approval Log', '電子承認ログ')}</td>
                </tr>
                <tr>
                  <td><strong>${p('03 執行與驗證', '03 执行与验证', '03 Execute & Verify', '03 実施・検証')}</strong></td>
                  <td>${p('IT 運維按標準作業手冊落實配置並執行回歸驗證', 'IT 运维按标准作业手册落实配置并执行回归验证', 'IT Ops implements change and runs verification check', '手順書に沿った設定実施および疎通検証')}</td>
                  <td>${p('≤ 2 工作日', '≤ 2 工作日', '<= 2 Business Days', '2営業日以内')}</td>
                  <td>${p('截圖證據與工單關單紀錄', '截图证据与工单关单记录', 'Verification & Closure Log', '検証証跡・クローズ記録')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        title: ch5Title,
        subsections: [
          { id: 'it-5-1', label: p('5.1 例外豁免與違規處置準則', '5.1 例外豁免与违规处置准则', '5.1 Exceptions & Non-Compliance Handling', '5.1 例外承認と違反時対応') }
        ],
        html: `
          <h2>${ch5Title}</h2>
          <h3 id="it-5-1">${p('5.1 例外豁免與違規處置準則', '5.1 例外豁免与违规处置准则', '5.1 Exceptions & Non-Compliance Handling', '5.1 例外承認と違反時対応')}</h3>
          <p>${p(
            '任何因老舊系統限制或緊急專案需要暫時偏離本規範之情況，必須依《IT-POL-006 例外申請流程》提交風險豁免申請，並部署補償控制措施；豁免最長有效期為 90 天，不得自動展延。未經核准之蓄意違規將依企業員工手冊與合規問責制度處理。',
            '任何因老旧系统限制或紧急项目需要暂时偏离本规范之情况，必须依《IT-POL-006 例外申请流程》提交风险豁免申请，并部署补偿控制措施；豁免最长有效期为 90 天，不得自动展延。未经核准之蓄意违规将依企业员工手册与合规问责制度处理。',
            'Any temporary deviation due to legacy constraints requires a formal waiver under IT-POL-006 with documented compensating controls (maximum validity 90 days, no auto-renewal). Unapproved willful violations are subject to disciplinary action.',
            'レガシーシステム等の制約で一時的な例外が必要な場合は、IT-POL-006に基づき代替統制を付した例外申請（最長90日・自動延長不可）を行う必要があります。無断違反は就業規則に基づき対処されます。'
          )}</p>
        `
      },
      {
        title: ch6Title,
        subsections: [
          { id: 'it-6-1', label: p('6.1 文件版本與修訂紀錄', '6.1 文档版本与修订记录', '6.1 Document Control & Revision History', '6.1 改訂履歴および管理情報') }
        ],
        html: `
          <h2>${ch6Title}</h2>
          <h3 id="it-6-1">${p('6.1 文件版本與修訂紀錄', '6.1 文档版本与修订记录', '6.1 Document Control & Revision History', '6.1 改訂履歴および管理情報')}</h3>
          <div class="table-wrap">
            <table class="doc-table">
              <colgroup><col style="width:14%"><col style="width:18%"><col style="width:16%"><col style="width:52%"></colgroup>
              <thead><tr>
                <th>${p('版本', '版本', 'Version', '版数')}</th>
                <th>${p('生效日期', '生效日期', 'Effective Date', '発効日')}</th>
                <th>${p('狀態', '状态', 'Status', '状態')}</th>
                <th>${p('修訂摘要', '修订摘要', 'Summary of Changes', '改訂概要')}</th>
              </tr></thead>
              <tbody>
                <tr>
                  <td><strong>${item.version}</strong></td>
                  <td>2026-12-10</td>
                  <td><span class="status-pill status-approved">${p('現行有效', '现行有效', 'Approved', '承認済')}</span></td>
                  <td>${p('四語原生同步定稿（繁體中文／簡體中文／English／日本語），完整對標 ' + item.standards.join('、') + '。', '四语原生同步定稿（繁体中文／简体中文／English／日本語），完整对标 ' + item.standards.join('、') + '。', 'Synchronized 4-language native release aligned with ' + item.standards.join(', ') + '.', '4言語ネイティブ同期リリース（' + item.standards.join('・') + ' 準拠）。')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      }
    ];

    const normalized = chapters.map(ch => ({
      ...ch,
      searchText: (ch.title + ' ' + ch.html.replace(/<[^>]+>/g, ' ')).toLowerCase()
    }));

    return {
      id: item.id,
      wordCount: lang === 'en' ? 3200 : 4800,
      chapters: normalized
    };
  }

  window.IT_POLICY_DOMAINS = DOMAINS;
  window.IT_POLICY_TYPES = TYPES;
  window.getItPolicies = getPolicies;
  window.getItPolicyFullDoc = getItPolicyFullDoc;
})();
