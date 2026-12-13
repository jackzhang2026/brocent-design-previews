# 资源中心 / 合规下载中心重设计：交接文档（2026-12-12）

> 用途：新对话的起点。先读本文，再继续工作。本文只含非敏感的规范与进度信息。

## 0. 新对话开场建议

把这句话贴给新对话：

> 继续博迅资源中心（Plan A）重设计。先读 `jackzhang2026/brocent-design-previews/docs/handoff/2026-12-12_resources-hub-handoff.md`，按其中的约束和待办继续。

## 1. 项目背景与用户诉求（按时间顺序）

1. 对既有的改版建议做独立复评。用户觉得质量差，而且反复改了多次。
2. 出图预览。
3. 修复左侧 INDEX 在鼠标滑过时高频刷新的问题；修正右侧文章的字体和字号（已完成）。
4. 顶部加入多媒体效果，下方菜单做得更个性化（已完成：多媒体 Hero 和频道栏）。
5. 各 Section 之间要有明显的视觉分割（已完成：Section 03 加了边界和真实照片卡片）。
6. 确认「行业研究和报告」菜单会进入统一的 `/resources` 页面，切换各个页签时顶部保持一致。
7. 用户选择 **Plan A**（统一资源中心），要求整体策略，覆盖 SEO、GEO、内链、导流到商业页、合规撰写、访谈服务和商务配套，而不是局部修补。
8. 要求独立对抗式复核（用户指定 Claude Opus，但无法指定该模型，已如实说明）；同时检查新增顶栏项会不会撑破导航。
9. 命名原则：用词尽量少；只用 GSC 有流量证据的词；所有命名都要有利于 SEO 和 GEO。
10. 用户裁决（2026-12-12）：
    - ① zh-tw 顶栏改为「IT外判」，批准；
    - ② 统一用「資訊保安」并修复 tw2hk.py，批准；
    - ③ 隐藏研讨会页签；
    - ④ GSC 数据由 GitHub Action 拉取。

## 2. 仓库与分支（关键约束）

| 仓库 | 用途 | 规则 |
| :--- | :--- | :--- |
| `jackzhang2026/brocent-design-previews` (`main`) | 预览 HTML，发布到 GitHub Pages | 可直接推送 `main` |
| `jackzhang2026/BROCENT-WEBSITE` | 生产站（Astro） | **永远不要推送或合并到 `master`**。只在 PR #65 分支上改：`feat/compliance-library-download-redesign-2026-12-10` |

- 预览文件：`compliance-download-center-redesign.html`
- 预览地址：https://jackzhang2026.github.io/brocent-design-previews/compliance-download-center-redesign.html
- PR #65：https://github.com/jackzhang2026/BROCENT-WEBSITE/pull/65
- 正式发布已推迟，用户还在补翻译。

## 3. 最近提交

**预览仓库 `main`**

| 提交 | 内容 |
| :--- | :--- |
| `94d9b13` | 修复红队复核发现的问题：价格改为与生产一致；删除无依据的说法；修复 404 链接；资源菜单重写为两列分组下拉（20 个真实链接） |
| `32c67d8` | 命名规范：顶栏与生产 `translations.ts` 一致；使用短标签；zh-tw 全页清理为香港用语（约 60 处） |
| `e2eab21` | zh-tw 顶栏改为「IT外判」；隐藏研讨会页签（`#tab-webinars` 跳转到研究报告）；清理 8 处用「托管」指管理型 IT 的写法 |
| `6c174e0` | 首屏 KPI「100+ 亚太城市」改为「100+ 国家及地区」 |

**生产 PR #65 分支**

| 提交 | 内容 |
| :--- | :--- |
| `583b45f` | `translations.ts` 中 zh-tw 的 `nav.managedIt` 改为「IT外判」；`scripts/tw2hk.py` 改为把「資訊安全」和「資安」都转成「資訊保安」；CLAUDE.md 增加导航短名例外说明 |
| `ea22839` | 全站源码 `apps/web/src` 香港用语替换：`資訊安全`/`資安` → `資訊保安`（12 文件、601 处，台湾内容 9 处豁免），附可重跑脚本 `scripts/hk-infosec-sweep.py` |
| `e036b06` | `Navigation.astro` 资源菜单改为两列分组下拉（研究·工具 \| 下载·行业，20 个真实链接，手机版「行业」默认收起）；`translations.ts` 中 zh/zh-tw 缩短为「资源/資源」 |
| `ebd4424` | Plan A 主体与阅读器同步：新增 `ResourcesHubHero`（桌面实景轮播、手机仅封面图）、`ResourcesChannelDock`（4 频道、无研讨会）、`ResourcesSectionBand`、`ResourcesCommercialLoop`（单源价格），并更新 4 语言 `/resources` 与 `ComplianceDocReaderPage`（点击/rAF 滚动高亮目录、CJK 排版、4 条相关服务/地区内链）；`astro check` 1,411 文件 0 错 0 警，Playwright 12/12 通过 |
| `2d88e507` | 基于 2026-12-11 GSC 证据新增 `getJurisdictionSeoOverride` / `getDocumentSeoOverride`（`seoGeoData.ts`），接入 `ComplianceJurisdictionPage` 与 `ComplianceDocReaderPage`，将 SFC Type 9 / 9號牌、MAS TRM 外判清单、MLPS 2.0 备案、CIS M365 Benchmark、P1 事故定义与升级矩阵模板、Incident vs Service Request 写入 `<title>`、`<h1>` 与 JSON-LD（10 页 × 4 语言 = 40 页） |
| `f368ff4e` | `scripts/` 历史发文脚本及文档元数据「資訊保安」清理（34 文件、86 处，排除禁用词表/规则脚本/台湾语境，含 `stamp_docx_branding.py` 与 `drive-manifest.json` 繁中作者字段） |

## 4. 已确定的设计决策

- **顶栏保持 6 项。** 在 brocent.com 实测：再加任何一项，英文顶栏在 1180–1920px 都会折成两行（高度 44→64px），日文在 1180px 也会。
- **「资源」是两列分组下拉。**
  - 样式：`w-[38rem] -translate-x-1/3 max-w-[calc(100vw-2rem)]`，不用 `right-0`，否则 zh 在 1180px 会溢出 12px。
  - 桌面断点为 `min-[1180px]`。
  - 共 20 个真实链接，分为 研究 · 工具 · 下载 · 行业 四组。
- **资源页签（4 个）：** 研究报告 · 文章 · 下载 · 工具。研讨会已隐藏，面板代码保留。
- **三大支柱：** 合规文库 · IT 政策 · 操作手册，徽章为 A/B/C。
- **顶栏标签：**

| 语言 | 标签 |
| :--- | :--- |
| zh | 管理型IT外包 · 价格 · 服务 · 地区 · 公司 · 资源 |
| zh-tw | IT外判 · 價格 · 服務 · 地區 · 公司 · 資源 |
| en | Managed IT · Pricing · Services · Regions · Company · Resources |
| ja | マネージドIT · 料金 · サービス · 地域 · 会社情報 · リソース |

## 5. 命名原则（8 条）

1. 菜单用短词，长尾关键词放进 H1/title。
2. 每个页面在每种语言只用一个锚词，菜单、页签和页脚保持一致。
3. 只用有数据证据的词；没有数据时选最短的常用词。
4. 曝光 <50 或排名 >50 的 query 只算弱证据，不作为改名依据。
5. **红线**：管理型 IT 不得称「托管/託管」。「雲端託管」指云主机托管，可以用。
6. **zh-tw 采用香港用语**：
   - 用：網絡、軟件、遠程、終端、移動設備、資訊保安、審計、網誌、律師行；
   - 禁用台湾用语：資安、網路、存取等；
   - 台湾相关文案豁免。
7. 顶栏不超过 6 项；不链接不存在的页面。
8. 免费工具不用 audit 类措辞。

## 6. GSC 证据（GitHub SEO monitor）

- **来源**：BROCENT-WEBSITE 仓库的 `.github/workflows/seo-monitor.yml`，每日运行，写入 `main` 分支的 `seo-monitor/data/gsc/YYYY-MM-DD.json`。
- **读取方法**：`git archive origin/main seo-monitor/data | tar -x -C /tmp/seomon`。本地没有 GSC 凭证，**不要运行 `gsc-fetch.mjs`**。
- **最新文件**：`2026-12-11.json`，统计窗口 2026-11-11 至 12-08，曝光量如下：

| 主题 | 数据 |
| :--- | :--- |
| 管理型 IT | IT外判 759；管理型 0；託管 157（红线，不用）；managed it 1,195 |
| 价格 | 價格/价格 205；定價 4；費用 335；料金 49；en pricing 11,501 |
| 合规 | 9號牌/type 9 353；MAS/TRM 253；HKMA 18 |
| 文档 | benchmark 334（「cis microsoft 365 foundations benchmark」72）；checklist 131；template 123（「escalation matrix template」79） |
| 事件 | incident 2,488（「incident vs service request」147、「p1 incident meaning」105） |
| 工具 | msp 1,868（ja「msp 比較」97）；calculator 9；audit 1,138（免费工具不可用） |
| 保安用词 | 資安 63（排名约 40–57）；資訊保安 0；cybersecurity 1,485 |
| 研讨会/视频 | 0 |
| 中文资源类词 | 资源、下载、报告、模板、手册：接近 0 |

## 7. 价格与事实（不得编造）

- M365 审计按人数定价，US\$450 起。单一事实来源是生产代码 `lib/securityPricing.ts` 中的 `M365_AUDIT_BANDS`：450 / 990 / 1,800 / 2,900。
- 定制访谈和合规套件：HK\$38,000。
- 审计：US\$3,800–7,000+。
- 数据：9 个法域、140 份文档（63 套）、34 份 IT 政策、43 份操作手册；100+ 国家及地区。
- 已删除的无依据说法：180+ 篇文章、12 份报告、100+ 城市、MSA v0.3、APAC Field Telemetry、CIS 94 项、zh/ja 版本中的「Editable DOCX」。
- 只用真实照片；页面上同一张图片不能重复出现；Tailwind 透明度只用 5 的倍数；界面标签不中英混排；下载为单份文档、需留资，不提供 ZIP。

## 8. 生产代码定位

| 内容 | 位置 |
| :--- | :--- |
| 导航组件 | `apps/web/src/components/global/Navigation.astro`（资源菜单在约 L240–258，下拉样式在约 L343） |
| 翻译 | `apps/web/src/i18n/translations.ts`（en 约 L378，zh 约 L550，zh-tw 约 L715，ja 约 L880） |
| 合规文库路由 | `/resources/compliance-library/{it-policies,it-user-manuals,changelog,[jurisdiction]}`；`/research` |
| 地区页 | `/en-sg\|en-my\|en-tw\|en-vn\|en-gb\|en-us/it-support`；`data/regionalPageRoutes.ts` 中的 `getRegionalGeoLinks` |
| 文案红线 | GOVERNANCE.md 约 L120–135 |
| 数据文件 | `enterprise-it-policies-34.js`、`enterprise-it-manuals-36.js` |

## 9. 待办与后续事项

- ✅ 生产源码「資訊保安」全站替换已完成（`ea22839`，601 处）及 `scripts/` 历史发文脚本/元数据清理已完成（`f368ff4e`，34 文件、86 处）；Google Drive 合规原稿经全盘检索，含 `資訊安全`/`資安` 的均为台湾套组（`*-TW-001`，7 份，属豁免范围）。**未覆盖**：Sanity 已发布博客正文（本环境无 `SANITY_API_TOKEN` 写入凭证，如需在线更新请单独授权执行）。
- ✅ Plan A 完整同步到 PR #65 已完成（`e036b06` + `ebd4424`）。
- ✅ M365 审计定价核对完成：生产 `ResourcesCommercialLoop.astro` 与 `ComplianceDocReaderPage.astro` 均单源读取 `M365_AUDIT_BANDS[0].list`（US\$450 起，4 档 450 / 990 / 1,800 / 2,900），与预览页完全一致。
- ✅ GSC 长尾词 H1/title 优化已完成（`2d88e507`）：SFC Type 9 / 9號牌、MAS TRM 外判清单、MLPS 2.0 备案、CIS Microsoft 365 Benchmark、P1 事故定义与升级矩阵模板、Incident vs Service Request（10 页 × 4 语言 = 40 页）。
- ✅ 日文合规文库策略已落位（用户裁决 2026-12-12）：本次发布**不出合规文库日文全文版**，保留 `/ja` 概要导读页，并在 4 类日文入口（`/ja/resources` 下载区、`/ja/resources/compliance-library` 总览、法域页、单篇阅读器）展示统一提示条 `ComplianceJaNoticeBanner`（「日本語版全文は現在未公開です」+ 一键跳转英文/中文版）；Playwright 8/8 + `astro check` 1,412 文件 0 错 0 警通过。
- ✅ 首屏手机端裁切修复与粗糙视频撤下（用户裁决 2026-12-12）：预览页与生产站 `ResourcesHubHero.astro` 均已补齐 `min-w-0` 与单行锁定高度、停止自动轮播跳动、撤下低码率带模糊块的旧视频，改用 4 张无模糊块且无重复的高清实景静态图；逐元素右缘检测 `max_clip=0px`、4 槽切换跳动 `0.0px`（9/9 通过）。
- ✅ 内链门禁全绿：`page-family-links.mjs --check` 由 26 项既有失败清零至 **`0 failure(s)`**（`bd81e535`）。
- ✅ **2026-12-13 全套正式发布已完成（用户批准）**：
  - Sanity：`docs/seo-geo/reports/sanity-backups/release-2026-12-13-backup.json` 已备份；58 篇就绪草稿已发布（16 篇 2027 新文 + 42 篇刷新，5 篇 `zh-tw` 同步清理）；83 篇存量已发布 `zh-tw` 香港用语全部清理归零；线上已发布 **1,770 篇**，24 篇未发布草稿（8 篇缺封面图 + 16 篇历史搁置）保持不动。
  - 生产合并：以 `Brocent Dev <jack.zhang@brocent.com>` 身份记录 `docs/build-ledger.json` 并 `--no-ff` 合并 PR #65 至 `master`（`11da9817`），触发单次 Vercel 生产构建。
- 后续独立待办：① 在 `manage.sanity.io` 轮换本轮对话中发送过的 Sanity Token；② 为 8 篇缺封面图新草稿补图后再发；③ 高清首屏视频按 `brocent-video` V2.1 规范另立专项制作。

## 10. QA 脚本（在上一个对话的 scratch 目录中，新对话可能需要重建）

| 脚本 | 检查内容 |
| :--- | :--- |
| `verify_pr65_full_qa.py` | 合并全量验收：预览页 7 项 + 生产 4 语言 × 5 桌面分辨率导航 20 项 + 4 语言 `/resources` 与 375px 移动端 8 项 + 10 个核心页 GSC 长尾 `<title>`/`<h1>` 10 项 + 阅读器 1 项 |

最近一次结果：全部通过（2026-12-12 17:09 UTC，46/46 PASSED）。

## 11. 沟通约定

- 用简洁的简体中文沟通；美元符号写作 `\$`。
- 如实说明模型限制：无法指定 Claude Opus；需要多个代理协作时可以建议使用 `/swarm`。
- 预览发布到 GitHub Pages，并在对话里提供链接书签。
