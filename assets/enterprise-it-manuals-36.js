// Enterprise IT System End-User Manuals Library (36 Guides × 4 Native Languages)
// Human-friendly, step-by-step illustrated walkthroughs for everyday employees.
(function () {
  const CATEGORIES = [
    { id: 'all',    icon: 'grid',   tw: '全部使用手冊', cn: '全部使用手册', en: 'All User Manuals', ja: '全マニュアル' },
    { id: 'm365',   icon: 'mail',   tw: '辦公協作與郵件', cn: '办公协作与邮件', en: 'Email & Collaboration', ja: 'メール・協業ツール' },
    { id: 'remote', icon: 'shield', tw: '帳號、MFA 與遠端', cn: '账号、MFA 与远程', en: 'Account, MFA & VPN', ja: 'アカウント・MFA・VPN' },
    { id: 'device', icon: 'laptop', tw: '新員工電腦上手', cn: '新员工电脑上手', en: 'New Hire & Devices', ja: 'PC初期設定・入社案内' },
    { id: 'office', icon: 'wifi',   tw: '網路、列印與會議室', cn: '网络、打印与会议室', en: 'Wi-Fi, Print & AV', ja: 'Wi-Fi・印刷・会議室' },
    { id: 'cloud',  icon: 'cloud',  tw: '雲盤與業務系統', cn: '云盘与业务系统', en: 'Cloud Drive & ERP', ja: 'クラウド・業務システム' },
    { id: 'safety', icon: 'help',   tw: '資安防騙與自助報修', cn: '资安防骗与自助报修', en: 'Safety & IT Helpdesk', ja: '安全対策・ヘルプデスク' }
  ];

  // [id, cat, readMins, level, appTag, [tw,cn,en,ja title], [tw,cn,en,ja summary]]
  const RAW_MANUALS = [
    // 01. Email & Collaboration (7)
    ['IT-MAN-001', 'm365', 4, 'beginner', 'Outlook',
      ['Outlook 桌面版與手機端收發郵件設定指南', 'Outlook 桌面版与手机端收发邮件设置指南', 'Outlook Desktop & Mobile Email Setup Guide', 'Outlook デスクトップ・スマホ初期設定ガイド'],
      ['3 分鐘完成公司信箱登入、簽名檔套用與自動回覆（OOO）設定。', '3 分钟完成公司邮箱登录、签名档套用与自动回复（OOO）设置。', 'Sign in to corporate email, apply your signature, and set out-of-office replies in 3 minutes.', '社内メールのログイン、署名設定、不在通知（OOO）を3分で完了。']],
    ['IT-MAN-002', 'm365', 5, 'beginner', 'Microsoft Teams',
      ['Microsoft Teams 視訊會議、螢幕共享與錄影操作手冊', 'Microsoft Teams 视频会议、屏幕共享与录影操作手册', 'Microsoft Teams Meetings, Screen Sharing & Recording Guide', 'Microsoft Teams 会議・画面共有・録画マニュアル'],
      ['圖解發起內外部會議、切換背景模糊、共享簡報與匯出雲端錄影檔。', '图解发起内外部会议、切换背景模糊、共享简报与导出云端录影档。', 'Host internal/external meetings, blur backgrounds, present slides, and retrieve recordings.', '社内外会議の開催、背景ぼかし、資料共有および録画データ取得手順を図解。']],
    ['IT-MAN-003', 'm365', 4, 'beginner', 'Outlook Calendar',
      ['行事曆會議室預約、跨時區排程與代理人授權指南', '日历会议室预约、跨时区排程与代理人授权指南', 'Shared Calendars, Room Booking & Cross-Timezone Scheduling', '共有カレンダー・会議室予約・時差調整ガイド'],
      ['快速查詢香港／新加坡／東京同事空檔，一鍵預約實體會議室並指派行政代理。', '快速查询香港／新加坡／东京同事空档，一键预约实体会议室并指派行政代理。', 'Check APAC teammate availability, book physical rooms, and assign executive delegates.', '各拠点メンバーの空き状況確認、会議室予約、代理アクセス設定を手早く実施。']],
    ['IT-MAN-004', 'm365', 5, 'intermediate', 'Outlook Security',
      ['加密郵件發送、大型附件安全分享與郵件撤回教學', '加密邮件发送、大型附件安全分享与邮件撤回教学', 'Sending Encrypted Emails, Large Files & Message Recall', '暗号化メール送信・大容量ファイル共有・送信取消ガイド'],
      ['對外寄送敏感合約或報表時啟用防轉寄加密，並安全分享超過 25MB 的大型檔案。', '对外寄送敏感合同或报表时启用防转发加密，并安全分享超过 25MB 的大型文件。', 'Protect sensitive contracts with Do-Not-Forward encryption and share files over 25MB safely.', '機密書類の転送禁止暗号化および25MB超ファイル的安全共有手順を解説。']],
    ['IT-MAN-005', 'm365', 4, 'beginner', 'Teams Channels',
      ['Teams 專案頻道管理、檔案共同編輯與訊息降噪設定', 'Teams 项目频道管理、文件共同编辑与消息降噪设置', 'Teams Channels, Co-Authoring & Notification Hygiene', 'Teams チャネル運用・共同編集・通知整理ガイド'],
      ['學會建立部門頻道、多人同時編輯 Excel/PPT，並設定勿擾時段減少訊息干擾。', '学会建立部门频道、多人同时编辑 Excel/PPT，并设定勿扰时段减少消息干扰。', 'Organize project channels, co-edit Office files live, and configure quiet hours.', '部門チャネル整理、Office同時編集および業務集中用の通知ミュート設定。']],
    ['IT-MAN-006', 'm365', 3, 'beginner', 'Zoom / Webex',
      ['外部客戶 Zoom／Webex 會議加入與麥克風測試指南', '外部客户 Zoom／Webex 会议加入与麦克风测试指南', 'Joining External Zoom & Webex Client Calls Smoothly', '社外向け Zoom・Webex 会議参加・音声テスト手順'],
      ['免安裝權限即可安全加入客戶外部會議，快速排除沒有聲音或鏡頭黑屏問題。', '免安装权限即可安全加入客户外部会议，快速排除没有声音或镜头黑屏问题。', 'Join client calls securely without admin rights and fix mic/camera issues in seconds.', '管理者権限不要で社外会議へ安全に参加し、音声・カメラ不具合を即座に解消。']],
    ['IT-MAN-007', 'm365', 4, 'intermediate', 'Shared Mailbox',
      ['部門共用信箱（如 sales@ / hr@）掛載與權限使用手冊', '部门共用邮箱（如 sales@ / hr@）挂载与权限使用手册', 'Accessing & Replying from Department Shared Mailboxes', '部門共有メールボックス（sales@等）利用マニュアル'],
      ['教您如何在 Outlook 中以部門共用信箱身份回覆客戶，避免個人信箱遺漏重要來信。', '教您如何在 Outlook 中以部门共用邮箱身份回复客户，避免个人邮箱遗漏重要来信。', 'Reply on behalf of shared team addresses in Outlook so customer requests never slip.', 'Outlook上で共有アドレスから返信し、チーム内の対応漏れを防ぐ手順。']],

    // 02. Account, MFA & Remote Work (6)
    ['IT-MAN-008', 'remote', 4, 'beginner', 'Authenticator',
      ['Microsoft Authenticator 手機多因素驗證（MFA）綁定指南', 'Microsoft Authenticator 手机多因素验证（MFA）绑定指南', 'Setting Up Microsoft Authenticator (MFA) on Your Phone', 'Microsoft Authenticator（MFA）初期登録ガイド'],
      ['新員工必看：4 步掃描 QR Code 完成雙重驗證，更換新手機時的無痛轉移方法。', '新员工必看：4 步扫描 QR Code 完成双重验证，更换新手机时的无痛转移方法。', '4-step QR setup for new hires plus seamless MFA transfer when upgrading your phone.', '新入社員必見：4ステップでQR登録完了、機種変更時の安全な移行手順も解説。']],
    ['IT-MAN-009', 'remote', 3, 'beginner', 'Password Self-Service',
      ['忘記密碼自助重設（SSPR）與帳號鎖定解除教學', '忘记密码自助重设（SSPR）与账号锁定解除教学', 'Self-Service Password Reset (SSPR) & Account Unlock Guide', 'パスワード自己リセット（SSPR）・ロック解除手順'],
      ['無須致電 IT 服務台，24 小時透過手機驗證碼自助重設密碼與解鎖企業帳號。', '无须致电 IT 服务台，24 小时通过手机验证码自助重设密码与解锁企业账号。', 'Reset forgotten passwords or unlock your corporate account 24/7 without calling IT.', 'ヘルプデスクへの電話不要で、24時間いつでもパスワード再設定・ロック解除が可能。']],
    ['IT-MAN-010', 'remote', 5, 'beginner', 'Corporate VPN',
      ['居家與出差遠端辦公企業 VPN 連線操作手冊', '居家与出差远程办公企业 VPN 连接操作手册', 'Corporate VPN Connection Guide for Remote & Travel Work', '在宅・出張向け 企業VPN接続操作マニュアル'],
      ['涵蓋 Windows 與 macOS 連線步驟、節點選擇，以及連上 VPN 後無法存取內網的快速排查。', '涵盖 Windows 与 macOS 连接步骤、节点选择，以及连上 VPN 后无法访问内网的快速排查。', 'Step-by-step Windows/macOS VPN login, region selection, and quick intranet troubleshooting.', 'Windows・macOS別のVPN接続手順、拠点選択、接続後トラブルの解決方法。']],
    ['IT-MAN-011', 'remote', 4, 'beginner', 'Single Sign-On',
      ['企業單一登入（SSO）工作台與常用系統入口總覽', '企业单点登录（SSO）工作台与常用系统入口总览', 'Using the Corporate SSO Portal (MyApps / Okta) Daily', '企業シングルサインオン（SSO）ポータル活用ガイド'],
      ['記住一組企業帳號密碼，從統一入口安全直達 HR、報銷、CRM 與雲端辦公系統。', '记住一组企业账号密码，从统一入口安全直达 HR、报销、CRM 与云端办公系统。', 'Launch HR, expenses, CRM, and cloud apps securely from one unified company dashboard.', '1つの企業IDでHR・経費精算・CRM・クラウドアプリへ安全にアクセスする方法。']],
    ['IT-MAN-012', 'remote', 4, 'intermediate', 'BYOD / MDM',
      ['個人手機安全安裝公司郵件（Intune 公司入口網站）指南', '个人手机安全安装公司邮件（Intune 公司门户）指南', 'Enrolling Your Personal Phone Safely with Intune Company Portal', '個人スマホへの社用メール設定（Intune ポータル）手順'],
      ['清楚說明工作區與私人照片完全隔離原理，教您安全在 iOS／Android 上處理公事。', '清楚说明工作区与私人照片完全隔离原理，教您安全在 iOS／Android 上处理公事。', 'Explains how work apps stay isolated from personal photos while enabling mobile email.', '私用写真と業務領域が完全分離される仕組みと、iOS/Android登録手順を解説。']],
    ['IT-MAN-013', 'remote', 3, 'beginner', 'Travel IT',
      ['海外出差與跨境辦公 IT 連線與網路安全小貼士', '海外出差与跨境办公 IT 连接与网络安全小贴士', 'International Business Travel IT & Public Wi-Fi Checklist', '海外出張・越境リモートワーク IT安全チェックリスト'],
      ['出國前必做清單：開啟漫遊驗證備用碼、飯店網路 VPN 保護與防螢幕窺視提醒。', '出国前必做清单：开启漫游验证备用码、酒店网络 VPN 保护与防屏幕窥视提醒。', 'Pre-flight checklist: backup MFA codes, hotel Wi-Fi VPN habits, and physical screen privacy.', '渡航前準備：MFA予備コード確認、ホテルWi-FiでのVPN必須化、覗き見対策。']],

    // 03. New Hire & Devices (6)
    ['IT-MAN-014', 'device', 6, 'beginner', 'New Hire Day 1',
      ['新員工入職首日（Day 1）電腦開機與軟體就緒快速手冊', '新员工入职首日（Day 1）电脑开机与软件就绪快速手册', 'New Employee Day-1 Laptop Setup & Software Quickstart', '新入社員 初日（Day 1）PCセットアップ完全ガイド'],
      ['一步步帶新同事完成開機登入、連網、裝好 Teams/Outlook 與領取門禁權限。', '一步步带新同事完成开机登录、连网、装好 Teams/Outlook 与领取门禁权限。', 'Friendly first-day walkthrough: laptop login, Wi-Fi, Teams/Outlook, and essential apps.', '入社初日のPC起動、Wi-Fi接続、主要アプリ準備までを分かりやすく案内。']],
    ['IT-MAN-015', 'device', 4, 'beginner', 'Windows 11',
      ['Windows 11 企業筆電常用快捷鍵、多螢幕與省電設定', 'Windows 11 企业笔电常用快捷键、多屏幕与省电设置', 'Windows 11 Work Laptop Essentials, Dual Monitors & Battery', 'Windows 11 業務PC基本操作・マルチ画面・省電力設定'],
      ['掌握視窗分割、外接雙螢幕調整、截圖工具與企業自動系統更新配合技巧。', '掌握窗口分割、外接双屏幕调整、截图工具与企业自动系统更新配合技巧。', 'Snap layouts, external monitor scaling, Snipping Tool, and smooth Windows Update timing.', '画面分割、外部モニター設定、画面キャプチャおよび更新再起動のコツを紹介。']],
    ['IT-MAN-016', 'device', 4, 'beginner', 'macOS',
      ['macOS 企業 MacBook 快速上手與 Windows 轉換指南', 'macOS 企业 MacBook 快速上手与 Windows 转换指南', 'macOS Corporate MacBook Quickstart for Windows Switchers', 'macOS 社用MacBook 初期ガイド（Windowsからの移行）'],
      ['專為剛改用 Mac 的同事整理：鍵盤對應、公司軟體商店安裝與檔案共享操作。', '专为刚改用 Mac 的同事整理：键盘对应、公司软件商店安装与文件共享操作。', 'Key mappings, corporate Self-Service app store, and SMB file share mounting on Mac.', 'キーボード対応表、社内アプリストア利用、共有フォルダ接続手順を網羅。']],
    ['IT-MAN-017', 'device', 4, 'beginner', 'Software Center',
      ['從企業軟體商店自助安裝正版軟體（無須管理員密碼）', '从企业软件商店自助安装正版软件（无须管理员密码）', 'Installing Approved Software via Corporate Software Center', '社内ソフトウェアセンターからの承認済アプリ導入手順'],
      ['如何在 Company Portal / Self Service 一鍵安裝 Adobe、Visio、Zoom 等已授權軟體。', '如何在 Company Portal / Self Service 一键安装 Adobe、Visio、Zoom 等已授权软件。', 'One-click installation of pre-approved tools like Adobe, Visio, and Zoom without IT tickets.', '管理者パスワード不要でAdobeやZoom等の承認済ソフトをワンクリック導入。']],
    ['IT-MAN-018', 'device', 3, 'beginner', 'BitLocker / FileVault',
      ['筆電全碟加密恢復金鑰查詢與送修前資料備份提醒', '笔电全碟加密恢复密钥查询与送修前数据备份提醒', 'Laptop Disk Encryption Recovery Key & Pre-Repair Backup', 'ディスク暗号化回復キー確認・修理前バックアップ手順'],
      ['遇到藍屏或系統升級要求輸入 BitLocker 恢復金鑰時，如何 1 分鐘快速取得。', '遇到蓝屏或系统升级要求输入 BitLocker 恢复密钥时，如何 1 分钟快速取得。', 'Retrieve your BitLocker/FileVault recovery key fast and back up files before hardware repair.', 'BitLocker回復キー入力画面が出た際の1分取得手順と修理前のデータ退避方法。']],
    ['IT-MAN-019', 'device', 4, 'beginner', 'Offboarding / Return',
      ['筆電換機資料無痛遷移與設備歸還交接清單', '笔电换机数据无痛迁移与设备归还交接清单', 'Laptop Upgrade Data Migration & Hardware Return Checklist', 'PC機種変更データ移行・機器返却チェックリスト'],
      ['更換新筆電前自動同步桌面與瀏覽器書籤，確保專案檔案零遺失、安心交回舊機。', '更换新笔电前自动同步桌面与浏览器书签，确保项目文件零遗失、安心交回旧机。', 'Sync desktop folders and browser bookmarks automatically before returning your old laptop.', '新PCへの切替前にデスクトップやブックマークを自動同期しデータ紛失を防止。']],

    // 04. Office Network, Printing & Meeting Rooms (6)
    ['IT-MAN-020', 'office', 3, 'beginner', 'Office Wi-Fi',
      ['辦公室企業 Wi-Fi 連線與訪客網路申請操作指南', '办公室企业 Wi-Fi 连接与访客网络申请操作指南', 'Connecting to Corporate Wi-Fi & Sponsoring Guest Access', '社内Wi-Fi接続および来客用ゲストWi-Fi発行手順'],
      ['自動憑證登入高速辦公無線網，以及 30 秒為來訪客戶產生當日有效訪客 Wi-Fi 密碼。', '自动凭证登录高速办公无线网，以及 30 秒为来访客户产生当日有效访客 Wi-Fi 密码。', 'Connect automatically to Corp Wi-Fi and generate a temporary guest passcode for visitors.', '社員用高速Wi-Fi接続と、来訪者向け一時ゲストWi-Fiの30秒発行手順。']],
    ['IT-MAN-021', 'office', 4, 'beginner', 'Follow-Me Print',
      ['跨樓層刷卡安全列印（Follow-Me Print）與掃描到信箱指南', '跨楼层刷卡安全打印（Follow-Me Print）与扫描到邮箱指南', 'Secure Badge Printing (Follow-Me Print) & Scan-to-Email', 'ICカード認証プリント・メール宛スキャン操作ガイド'],
      ['按下送印後至任一樓層事務機感應員工證取件，杜絕機密文件遺留在出紙槽。', '按下送印后至任一楼层一体机感应员工证取件，杜绝机密文件遗留在出纸槽。', 'Release print jobs at any floor with your badge and scan contracts directly to your inbox.', '社員証タッチで任意フロアから印刷出力し、機密書類の取り忘れを防止。']],
    ['IT-MAN-022', 'office', 4, 'beginner', 'Meeting Room AV',
      ['智能會議室無線投屏（Teams Room / ClickShare）操作手冊', '智能会议室无线投屏（Teams Room / ClickShare）操作手册', 'Meeting Room Wireless Casting & Teams Room Console Guide', '会議室ワイヤレス投影（Teams Room等）操作マニュアル'],
      ['一鍵無線投影簡報、切換 HDMI 備援線、調整會議室收音麥克風與鏡頭視角。', '一键无线投影简报、切换 HDMI 备援线、调整会议室收音麦克风与镜头视角。', 'Cast slides wirelessly, switch to HDMI backup, and control room cameras and speakers.', 'ワンタッチ画面投影、HDMI予備接続、会議室マイク・カメラ調整方法を図解。']],
    ['IT-MAN-023', 'office', 3, 'beginner', 'Desk Docking',
      ['彈性工位（Hot-Desking）Type-C 擴充座與雙螢幕連接指南', '弹性工位（Hot-Desking）Type-C 扩展坞与双屏幕连接指南', 'Hot-Desking USB-C Dock & Dual Display Quick Setup', 'フリーアドレス USB-Cドック・デュアル画面接続手順'],
      ['一條 Type-C 線同時充電、連有線網與雙螢幕，解決外接螢幕不亮或解析度模糊問題。', '一条 Type-C 线同时充电、连有线网与双屏幕，解决外接屏幕不亮或分辨率模糊问题。', 'Single USB-C cable for power, Ethernet, and dual displays plus quick no-signal fixes.', 'USB-Cケーブル1本での充電・有線LAN・2画面出力および映らない時の対処法。']],
    ['IT-MAN-024', 'office', 4, 'beginner', 'IP Phone / Softphone',
      ['企業雲端分機（Teams Phone / IP 電話）轉接與語音信箱手冊', '企业云端分机（Teams Phone / IP 电话）转接与语音信箱手册', 'Corporate Softphone Call Transfer, Forwarding & Voicemail', '企業クラウド内線（Teams Phone）転送・留守電ガイド'],
      ['在筆電或手機接聽公司座機號碼、設定轉接分機與外出語音信箱通知。', '在笔电或手机接听公司座机号码、设置转接分机与外出语音信箱通知。', 'Answer office extensions on laptop or mobile, transfer calls, and configure voicemail.', 'PC・スマホでの代表番号応答、内線転送、不在時ボイスメール設定方法。']],
    ['IT-MAN-025', 'office', 3, 'beginner', 'Multi-Office Roaming',
      ['跨地區辦公室（香港／新加坡／上海／吉隆坡）無縫連網手冊', '跨地区办公室（香港／新加坡／上海／吉隆坡）无缝连网手册', 'Roaming Seamlessly Across APAC Offices (HK / SG / CN / MY)', 'アジア太平洋各拠点（香港・シンガポール等）共通接続案内'],
      ['出差至集團其他亞太分公司時，Wi-Fi、印表機與門禁網路自動漫遊使用說明。', '出差至集团其他亚太分公司时，Wi-Fi、打印机与门禁网络自动漫游使用说明。', 'Automatic Wi-Fi, printer, and meeting-room roaming when visiting regional APAC offices.', '他国拠点への出張時にWi-Fiやプリンタへそのまま接続できるローミング案内。']],

    // 05. Cloud Drive & Business Systems (6)
    ['IT-MAN-026', 'cloud', 5, 'beginner', 'OneDrive',
      ['OneDrive 桌面自動備份、隨選檔案與誤刪還原操作手冊', 'OneDrive 桌面自动备份、随选文件与误删还原操作手册', 'OneDrive Auto-Backup, Files On-Demand & Version Restore', 'OneDrive 自動バックアップ・ファイル復元マニュアル'],
      ['開啟桌面與文件夾自動雲端同步，隨時找回 30 天內誤刪檔案或還原舊版本。', '开启桌面与文件夹自动云端同步，随时找回 30 天内误删文件或还原旧版本。', 'Enable automatic Desktop/Documents backup and restore deleted or older file versions.', 'デスクトップ自動同期を有効化し、誤削除や過去バージョンを30日以内なら即時復元。']],
    ['IT-MAN-027', 'cloud', 5, 'intermediate', 'SharePoint',
      ['SharePoint 部門知識庫權限管理與外部安全分享連結教學', 'SharePoint 部门知识库权限管理与外部安全分享链接教学', 'SharePoint Document Libraries & Secure External Sharing', 'SharePoint 部門ライブラリ権限・社外安全共有ガイド'],
      ['正確區分「僅限組織內部」與「指定外部對象＋到期日」分享連結，避免資料外洩。', '正确区分“仅限组织内部”与“指定外部对象＋到期日”分享链接，避免数据泄露。', 'Configure internal vs. expiring external links with view-only protection to prevent leaks.', '社内限定リンクと期限付き社外共有リンクの使い分けによる情報漏洩防止手順。']],
    ['IT-MAN-028', 'cloud', 5, 'beginner', 'ERP / Finance',
      ['企業財務報銷、請購審批與發票上傳系統操作手冊', '企业财务报销、请购审批与发票上传系统操作手册', 'Expense Reimbursement, PO Approval & Invoice Upload Guide', '経費精算・購買申請・請求書アップロード操作ガイド'],
      ['圖解差旅費用填報、多幣種匯率選擇、單據掃描上傳與主管線上簽核進度查詢。', '图解差旅费用填报、多币种汇率选择、单据扫描上传与主管在线签核进度查询。', 'Submit multi-currency travel expenses, attach receipts, and track approval status online.', '多通貨出張経費の申請、領収書添付、承認ステータス確認までの操作手順。']],
    ['IT-MAN-029', 'cloud', 4, 'beginner', 'HRIS / Leave',
      ['員工自助系統（請假、排班、薪資單查詢與個人資料維護）', '员工自助系统（请假、排班、薪资单查询与个人资料维护）', 'Employee Self-Service Portal (Leave, Payslips & Profile)', '社員セルフサービス（休暇申請・給与明細・住所変更）'],
      ['手機與網頁快速申請年假／病假、下載加密月度薪資單與更新緊急聯絡人。', '手机与网页快速申请年假／病假、下载加密月度薪资单与更新紧急联系人。', 'Apply for annual/sick leave, download encrypted payslips, and update emergency contacts.', '有給・病欠申請、暗号化給与明細のダウンロード、緊急連絡先の更新手順。']],
    ['IT-MAN-030', 'cloud', 5, 'intermediate', 'CRM / Sales',
      ['CRM 客戶建檔、商機推進與報價單生成日常操作指南', 'CRM 客户建档、商机推进与报价单生成日常操作指南', 'CRM Account Creation, Pipeline Updates & Quote Generation', 'CRM 顧客登録・商談管理・見積書作成マニュアル'],
      ['業務團隊日常指南：快速建立客戶資料、記錄拜訪紀要並匯出標準化報價單。', '业务团队日常指南：快速建立客户资料、记录拜访纪要并导出标准化报价单。', 'Create accounts, log meeting notes, move pipeline stages, and export branded quotes.', '顧客登録、商談履歴入力、標準見積書エクスポートまでの営業実務ガイド。']],
    ['IT-MAN-031', 'cloud', 4, 'beginner', 'E-Signature',
      ['企業電子簽署平台（DocuSign / Adobe Sign）合約發起與簽核手冊', '企业电子签署平台（DocuSign / Adobe Sign）合同发起与签核手册', 'Sending & Signing Contracts via Corporate E-Signature', '電子契約（DocuSign / Adobe Sign）送付・署名ガイド'],
      ['5 分鐘學會上傳合約、指定簽署欄位與簽署順序，並歸檔具法律效力之完工憑證。', '5 分钟学会上传合同、指定签署栏位与签署顺序，并归档具法律效力之完工凭证。', 'Upload contracts, place signature tags, set routing order, and archive signed certificates.', '契約書アップロード、署名欄配置、承認順設定および完了証明書保管手順。']],

    // 06. Everyday Safety & IT Helpdesk (5)
    ['IT-MAN-032', 'safety', 4, 'beginner', 'Phishing Defense',
      ['5 招一眼識破釣魚郵件與「一鍵舉報」按鈕使用指南', '5 招一眼识破钓鱼邮件与“一键举报”按钮使用指南', '5 Signs of a Phishing Email & One-Click Report Button Guide', 'フィッシングメールを見抜く5つのポイントと通報手順'],
      ['看懂偽造寄件人網域、假冒高管匯款與惡意 QR Code，善用 Outlook 舉報按鈕保護同事。', '看懂伪造寄件人域名、假冒高管汇款与恶意 QR Code，善用 Outlook 举报按钮保护同事。', 'Spot spoofed domains, fake CEO requests, and malicious QR codes; report with one click.', 'なりすましドメインや偽役員依頼の見分け方と、Outlook通報ボタンの使い方。']],
    ['IT-MAN-033', 'safety', 4, 'beginner', 'AI Safety',
      ['員工日常使用 ChatGPT／Copilot 等 AI 工具安全指南（簡明版）', '员工日常使用 ChatGPT／Copilot 等 AI 工具安全指南（简明版）', 'Safe Everyday Use of Copilot & Generative AI Tools', '社員向け Copilot・生成AIツール安全活用クイックガイド'],
      ['用實例告訴您哪些資料能貼給企業版 Copilot 提效，哪些客戶與財務資料絕對不可上傳。', '用实例告诉您哪些数据能贴给企业版 Copilot 提效，哪些客户与财务数据绝对不可上传。', 'Clear do-and-don’t examples for boosting productivity with Copilot without leaking data.', '業務効率化に使えるデータと、絶対に入力してはいけない機密データの具体例。']],
    ['IT-MAN-034', 'safety', 3, 'beginner', 'IT Helpdesk',
      ['如何提交高效 IT 報修工單與追蹤處理進度（含截圖教學）', '如何提交高效 IT 报修工单与追踪处理进度（含截图教学）', 'How to Submit an IT Support Ticket & Track Resolution', 'ITヘルプデスク問い合わせ起票・進捗確認ガイド'],
      ['附上錯誤截圖與資產編號讓 IT 工程師 15 分鐘內精準定位，並了解緊急故障熱線。', '附上错误截图与资产编号让 IT 工程师 15 分钟内精准定位，并了解紧急故障热线。', 'Include screenshots and asset tags for 15-minute triage plus P1 emergency hotline info.', 'エラー画面と資産番号の添付で迅速解決。緊急障害時の専用ホットラインも記載。']],
    ['IT-MAN-035', 'safety', 3, 'beginner', 'Lost Device',
      ['筆電或公司手機遺失／被竊時的 10 分鐘黃金處置手冊', '笔电或公司手机遗失／被窃时的 10 分钟黄金处置手册', 'Lost or Stolen Laptop / Phone: 10-Minute Action Checklist', '社用PC・スマホ紛失・盗難時の初動10分対応手順'],
      ['不要慌張！立即致電 IT 鎖定帳號、啟動遠端抹除並配合備案，將資料外洩風險降為零。', '不要慌张！立即致电 IT 锁定账号、启动远程抹除并配合备案，将数据泄露风险降为零。', 'Stay calm: call IT immediately to lock sessions, trigger remote wipe, and file a report.', '慌てずITへ連絡し、セッション遮断・リモートワイプ・届出を10分以内に実施。']],
    ['IT-MAN-036', 'safety', 4, 'beginner', 'Clean Desk',
      ['辦公室潔淨桌面（Clean Desk）與鎖屏習慣日常手冊', '办公室洁净桌面（Clean Desk）与锁屏习惯日常手册', 'Clean Desk, Screen Lock & Secure Printing Everyday Habits', 'クリアデスク・画面ロック・日常セキュリティ習慣ガイド'],
      ['離開座位 Win+L / Control+Cmd+Q 一秒鎖屏、紙本機密碎紙銷毀與白板擦拭提醒。', '离开座位 Win+L / Control+Cmd+Q 一秒锁屏、纸本机密碎纸销毁与白板擦拭提醒。', 'One-second screen lock shortcuts, shredding paper drafts, and wiping meeting whiteboards.', '離席時の1秒ロックショートカット、紙資料シュレッダー処理、ホワイトボード消去。']]
  ];

  function getManuals(lang) {
    const idx = lang === 'en' ? 2 : (lang === 'zh' ? 1 : (lang === 'ja' ? 3 : 0));
    const key = lang === 'en' ? 'en' : (lang === 'zh' ? 'cn' : (lang === 'ja' ? 'ja' : 'tw'));
    const levelMap = {
      beginner:     { tw: '快速上手', cn: '快速上手', en: 'Quickstart', ja: '入門・基本' },
      intermediate: { tw: '進階技巧', cn: '进阶技巧', en: 'Intermediate', ja: '応用・実務' }
    };
    return RAW_MANUALS.map(r => {
      const catObj = CATEGORIES.find(c => c.id === r[1]);
      return {
        id: r[0],
        cat: r[1],
        catLabel: catObj ? catObj[key] : r[1],
        readMins: r[2],
        level: r[3],
        levelLabel: levelMap[r[3]][key],
        appTag: r[4],
        title: r[5][idx],
        summary: r[6][idx]
      };
    });
  }

  // Generate friendly, illustrated Step-by-Step Guide chapters for any of the 36 User Manuals
  function getItManualFullDoc(docId, lang) {
    const item = getManuals(lang).find(m => m.id === docId);
    if (!item) return null;
    const p = (tw, cn, en, ja) => lang === 'en' ? en : (lang === 'zh' ? cn : (lang === 'ja' ? ja : tw));

    const ch1Title = p('步驟總覽 · 開始前的準備事項', '步骤总览 · 开始前的准备事项', 'Overview · Before You Begin', '概要 · 開始前の準備');
    const ch2Title = p('圖解步驟 · 3 步快速完成設定與操作', '图解步骤 · 3 步快速完成设置与操作', 'Step-by-Step · 3-Step Visual Walkthrough', 'ステップ図解 · 3ステップ操作手順');
    const ch3Title = p('常見問題排查 · 快速自助解決（FAQ）', '常见问题排查 · 快速自助解决（FAQ）', 'Troubleshooting · Common Issues & Quick Fixes', 'トラブルシューティング · よくある解決策');

    const chapters = [
      {
        title: ch1Title,
        subsections: [
          { id: 'man-1-1', label: p('1.1 本手冊能幫您完成什麼', '1.1 本手册能帮您完成什么', '1.1 What You Will Accomplish', '1.1 本マニュアルでできること') }
        ],
        html: `
          <div class="rounded-xl overflow-hidden mb-5 border border-zinc-200 dark:border-zinc-800">
            <img src="./assets/images/pillar-user-manuals.jpg" alt="${item.title}" class="w-full h-48 sm:h-60 object-cover" />
          </div>
          <h2>${ch1Title}</h2>
          <h3 id="man-1-1">${p('1.1 本手冊能幫您完成什麼', '1.1 本手册能帮您完成什么', '1.1 What You Will Accomplish', '1.1 本マニュアルでできること')}</h3>
          <p>${item.summary} ${p(
            '本操作手冊專為企業日常辦公同事編寫，無須任何 IT 專業背景，只需約 ' + item.readMins + ' 分鐘即可照著步驟完成設定。',
            '本操作手册专为企业日常办公同事编写，无须任何 IT 专业背景，只需约 ' + item.readMins + ' 分钟即可照着步骤完成设置。',
            'Written in plain, friendly language for everyday employees — no technical background needed. Follow the 3 visual steps below in about ' + item.readMins + ' minutes.',
            'IT専門知識は不要です。普段の業務ですぐに使えるよう分かりやすく整理されており、約' + item.readMins + '分で設定を完了できます。'
          )}</p>
          <div class="grid sm:grid-cols-3 gap-3 my-4 not-prose">
            <div class="p-3.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <div class="text-[11px] text-zinc-500">${p('適用系統／工具', '适用系统／工具', 'Target System / App', '対象システム')}</div>
              <div class="text-sm font-bold text-zinc-950 dark:text-white mt-0.5">${item.appTag}</div>
            </div>
            <div class="p-3.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <div class="text-[11px] text-zinc-500">${p('預計耗時', '预计耗时', 'Estimated Time', '所要時間')}</div>
              <div class="text-sm font-bold text-teal-700 dark:text-teal-400 mt-0.5">${p(item.readMins + ' 分鐘完成', item.readMins + ' 分钟完成', item.readMins + ' min walkthrough', '約' + item.readMins + '分')}</div>
            </div>
            <div class="p-3.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <div class="text-[11px] text-zinc-500">${p('所需準備', '所需准备', 'Prerequisites', '必要な準備')}</div>
              <div class="text-sm font-bold text-zinc-950 dark:text-white mt-0.5">${p('公司信箱 + 手機 MFA', '公司邮箱 + 手机 MFA', 'Work Email + Phone MFA', '社用メール + スマホMFA')}</div>
            </div>
          </div>
        `
      },
      {
        title: ch2Title,
        subsections: [
          { id: 'man-2-1', label: p('步驟 1 · 開啟系統與企業帳號登入', '步骤 1 · 打开系统与企业账号登录', 'Step 1 · Open App & Sign In', 'ステップ1 · アプリ起動とログイン') },
          { id: 'man-2-2', label: p('步驟 2 · 完成核心偏好與安全設定', '步骤 2 · 完成核心偏好与安全设置', 'Step 2 · Apply Recommended Settings', 'ステップ2 · 推奨設定の適用') },
          { id: 'man-2-3', label: p('步驟 3 · 驗證測試與日常快捷技巧', '步骤 3 · 验证测试与日常快捷技巧', 'Step 3 · Verify & Everyday Tips', 'ステップ3 · 動作確認と活用コツ') }
        ],
        html: `
          <h2>${ch2Title}</h2>
          <div class="space-y-4 my-4">
            <div id="man-2-1" class="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800">
              <div class="flex items-center gap-2.5 mb-2">
                <span class="w-7 h-7 rounded-full bg-teal-600 text-white text-xs font-bold inline-flex items-center justify-center shrink-0">1</span>
                <strong class="text-sm sm:text-base text-zinc-950 dark:text-white">${p('開啟 ' + item.appTag + ' 並使用企業單一登入（SSO）', '打开 ' + item.appTag + ' 并使用企业单点登录（SSO）', 'Open ' + item.appTag + ' and Sign In with Corporate SSO', item.appTag + ' を起動して企業SSOでログイン')}</strong>
              </div>
              <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 m-0 pl-9">${p('輸入您的完整公司電子郵件地址（例如 name@company.com），點擊「下一步」後在手機 Microsoft Authenticator 點擊「核准」即可安全登入，無須重複記憶多組密碼。', '输入您的完整公司电子邮件地址（例如 name@company.com），点击“下一步”后在手机 Microsoft Authenticator 点击“批准”即可安全登录，无须重复记忆多组密码。', 'Enter your full corporate email address (e.g., name@company.com), click Next, and tap Approve in Microsoft Authenticator on your phone.', '社用メールアドレスを入力して「次へ」を押し、スマートフォンの Microsoft Authenticator で承認をタップします。')}</p>
            </div>
            <div id="man-2-2" class="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800">
              <div class="flex items-center gap-2.5 mb-2">
                <span class="w-7 h-7 rounded-full bg-teal-600 text-white text-xs font-bold inline-flex items-center justify-center shrink-0">2</span>
                <strong class="text-sm sm:text-base text-zinc-950 dark:text-white">${p('套用標準偏好設定與自動雲端同步', '套用标准偏好设置与自动云端同步', 'Apply Standard Preferences & Cloud Sync', '標準設定およびクラウド自動同期を有効化')}</strong>
              </div>
              <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 m-0 pl-9">${p('於右上角「設定（齒輪圖示）」確認時區、通知靜音時段及自動同步選項已開啟，確保您的操作紀錄與檔案在筆電與手機端無縫同步。', '于右上角“设置（齿轮图标）”确认时区、通知静音时段及自动同步选项已开启，确保您的操作记录与文件在笔电与手机端无缝同步。', 'Open Settings (gear icon) to verify timezone, quiet hours, and automatic cloud sync so your work stays seamless across laptop and mobile.', '右上の歯車アイコンからタイムゾーン、通知設定、自動同期が有効になっていることを確認します。')}</p>
            </div>
            <div id="man-2-3" class="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800">
              <div class="flex items-center gap-2.5 mb-2">
                <span class="w-7 h-7 rounded-full bg-teal-600 text-white text-xs font-bold inline-flex items-center justify-center shrink-0">3</span>
                <strong class="text-sm sm:text-base text-zinc-950 dark:text-white">${p('執行 10 秒快速測試並收藏常用功能', '执行 10 秒快速测试并收藏常用功能', 'Run a 10-Second Verification & Pin Favorites', '10秒動作確認とお気に入り固定')}</strong>
              </div>
              <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 m-0 pl-9">${p('測試一次收發／連線或文件開啟確認一切正常；如需含完整紅框標註截圖之高解析 PDF 列印版，歡迎填寫表單免費下載。', '测试一次收发／连接或文件打开确认一切正常；如需含完整红框标注截图之高解析 PDF 打印版，欢迎填写表单免费下载。', 'Run a quick test action to confirm everything works smoothly. Need the print-ready PDF with annotated UI screenshots? Request it via our form.', 'テスト操作で正常動作を確認してください。画面注釈付きのPDF印刷版はフォームより無料でダウンロード可能です。')}</p>
            </div>
          </div>
        `
      },
      {
        title: ch3Title,
        subsections: [
          { id: 'man-3-1', label: p('3.1 常見報錯與自助排除對照表', '3.1 常见报错与自助排除对照表', '3.1 Quick Troubleshooting Table', '3.1 よくあるエラーと対処法') }
        ],
        html: `
          <h2>${ch3Title}</h2>
          <h3 id="man-3-1">${p('3.1 常見報錯與自助排除對照表', '3.1 常见报错与自助排除对照表', '3.1 Quick Troubleshooting Table', '3.1 よくあるエラーと対処法')}</h3>
          <div class="table-wrap">
            <table class="doc-table">
              <colgroup><col style="width:32%"><col style="width:34%"><col style="width:34%"></colgroup>
              <thead><tr>
                <th>${p('常見現象', '常见现象', 'Symptom', 'よくある症状')}</th>
                <th>${p('可能原因', '可能原因', 'Likely Cause', '主な原因')}</th>
                <th>${p('1 分鐘自助解決方法', '1 分钟自助解决方法', '1-Minute Self-Fix', '1分セルフ解決手順')}</th>
              </tr></thead>
              <tbody>
                <tr>
                  <td><strong>${p('登入時收不到手機驗證推播', '登录时收不到手机验证推送', 'MFA Push Not Arriving', 'MFA通知が届かない')}</strong></td>
                  <td>${p('手機處於弱訊號或開啟省電模式攔截推播', '手机处于弱信号或开启省电模式拦截推送', 'Weak signal or battery saver blocking push', '電波状況または省電力モードによる通知制限')}</td>
                  <td>${p('直接打開 Authenticator App 手動輸入 6 位動態驗證碼', '直接打开 Authenticator App 手动输入 6 位动态验证码', 'Open Authenticator app and type the 6-digit TOTP code', 'Authenticatorアプリを開き6桁コードを手動入力')}</td>
                </tr>
                <tr>
                  <td><strong>${p('提示「無存取權限」', '提示“无访问权限”', 'Access Denied Prompt', 'アクセス拒否エラー')}</strong></td>
                  <td>${p('新入職或調崗後群組權限尚未開通', '新入职或调岗后群组权限尚未开通', 'New hire or transfer group not yet provisioned', '入社・異動後のグループ権限未付与')}</td>
                  <td>${p('透過 IT 服務台提交「權限申請」工單並標註直屬主管', '通过 IT 服务台提交“权限申请”工单并标注直属主管', 'Submit an Access Request ticket tagging your line manager', 'ITヘルプデスクへ上長承認付きで権限申請を起票')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      }
    ];

    return {
      id: item.id,
      wordCount: lang === 'en' ? 1400 : 2100,
      chapters: chapters.map(ch => ({
        ...ch,
        searchText: (ch.title + ' ' + ch.html.replace(/<[^>]+>/g, ' ')).toLowerCase()
      }))
    };
  }

  window.IT_MANUAL_CATEGORIES = CATEGORIES;
  window.getItManuals = getManuals;
  window.getItManualFullDoc = getItManualFullDoc;
})();
