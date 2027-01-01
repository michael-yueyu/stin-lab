# 智能空间感知与导航工作室 · 双语主页

香港大学智能空间感知与导航工作室（**STIN Studio**）的官方双语主页。站点使用 Astro 6 构建为纯静态网站：香港繁體中文位于根路径（`zh-HK`），英文位于 `/en/`。工作室宗旨为**专注城市级非暴露空间精准可信定位**。

视觉方向参考 [Mobility Science Lab](https://mobility-science-lab.com/) 的编辑式学术主页风格：酒红与暖白配色、夜景联网首屏、宽幅研究方向配图纵向版式、编号论文列表和三栏页脚。工程结构基于 [as-folio](https://github.com/dadangnh/as-folio)（MIT License）重构。

![中文首页](preview/home-desktop.png)

更多截图见 [`preview/`](preview/)：英文首页、移动端、论文&专利、项目、获奖、应用占位页和论文详情页。

## 当前部署

- 仓库：[`michael-yueyu/stin-lab`](https://github.com/michael-yueyu/stin-lab)
- 在线站点：<https://michael-yueyu.github.io/stin-lab/>
- GitHub Actions 仓库变量：`ASTRO_SITE=https://michael-yueyu.github.io`、`ASTRO_BASE=/stin-lab`
- 推送到 `main` 后，由 `.github/workflows/deploy.yml` 构建并部署到 GitHub Pages；`.github/workflows/ci.yml` 运行类型检查、lint、单元测试和构建。

## 当前内容

| 栏目      | 当前内容                                                                                                                                                                                                                                                                    |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 首页      | 工作室名称与宗旨、工作室简介、PI 余跃博士介绍与经历、三大研究方向、最新论文与动态                                                                                                                                                                                           |
| 论文&专利 | 96 条论文与学位论文记录（85 篇期刊论文、8 篇会议论文、2 篇书籍章节、1 篇博士学位论文），按三大方向和年份分组；论文按全列表顺序连续编号；支持搜索、年份筛选、摘要、BibTeX、原文与详情页；74 条含摘要。页面末尾展示 8 项已授权发明专利                                        |
| 项目      | 9 项科研项目，按研究方向分组；展示资助方、编号、经费、周期、角色和状态；顶部展示合作与资助机构标识                                                                                                                                                                          |
| 应用      | 占位页。工作室尚未提供可公开的应用 / 平台资料                                                                                                                                                                                                                               |
| 获奖      | 8 条记录：IPIN 2018 / 2020 Track 3 冠军、IPIN 2024 人车混合赛道冠军、2023 年日内瓦国际发明展评审团嘉许金奖、ISPRS Geospatial Week 2023 最佳研讨会论文奖、第三届全国博士后创新创业大赛海外境外（“一带一路”）赛金奖、GSCS & ICUI 2025 最佳会议论文奖、UPINLBS 2025 最佳论文奖 |

三大研究方向：

1. AI 驱动下的众源众包信号智能解译定位
2. 物理–AI 双驱动的自主协同定位与空间探索
3. 空间数据可信度建模与不确定性分析

## 页面与路由

中文页面在根路径，英文页面在 `/en/` 下，两者一一对应。

| 页面      | 中文                   | 英文                      |
| --------- | ---------------------- | ------------------------- |
| 首页      | `/`                    | `/en/`                    |
| 论文&专利 | `/publications/`       | `/en/publications/`       |
| 项目      | `/projects/`           | `/en/projects/`           |
| 应用      | `/products/`           | `/en/products/`           |
| 获奖      | `/awards/`             | `/en/awards/`             |
| 论文详情  | `/publications/[key]/` | `/en/publications/[key]/` |
| 404       | `/404.html`            | `/en/404/`                |

专利内容已并入“论文&专利”页面底部的 `#patents` 区域；旧地址 `/patents/` 与 `/en/patents/` 保留为自动跳转页。另自动生成 `sitemap.xml`、`robots.txt`、`pagefind/` 搜索索引。导航栏和移动菜单中的 `中 / EN` 按钮会保留当前页面和 `#hash` 锚点；404 页面的语言按钮回到对应语言首页。页面输出 canonical、`hreflang`、Open Graph 和首页 `Organization` JSON-LD。

## 双语实现

- `src/i18n/routing.ts`：语言类型、导航项、当前路径归一化、语言路径生成、404 语言切换。
- `src/i18n/ui.ts`：所有界面文案的中英文（导航、页脚、论文字段、项目字段、专利、获奖、应用占位、404、SEO）。
- `src/i18n/content.ts`：工作室名称 / 宗旨 / 简介、三大研究方向、PI 介绍、研究兴趣与经历；`Localized` 类型为 `{ zh, en }`。
- `src/pages/`：各路由的薄包装页；页面主体在 `src/views/`，中英文共用同一视图组件。
- `src/layouts/Base.astro`：语言属性、SEO、hreflang、页眉页脚装配。

新增任何可见文案时，必须同时提供中英文。论文标题、摘要、专利名称等数据本身按原语言保存；界面标签按当前语言显示。

## 内容维护

| 要修改的内容                                                    | 文件                                                                                                                               |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 工作室名称、宗旨、简介、三大方向、PI 介绍、研究兴趣、经历时间线 | `src/i18n/content.ts`                                                                                                              |
| 站点标题、描述、品牌缩写、PI 联系方式 / 职称 / 单位、社交链接   | `src/config/site.ts`                                                                                                               |
| 导航、页脚、各页面界面文字与 SEO 描述                           | `src/i18n/ui.ts`                                                                                                                   |
| 论文元数据、方向、链接、BibTeX 展示                             | `src/data/papers.bib`                                                                                                              |
| 论文摘要（按 BibTeX key 索引）                                  | `src/data/publication-abstracts.ts`                                                                                                |
| 科研项目                                                        | `src/data/projects.ts`                                                                                                             |
| 合作与资助机构标识顺序与链接                                    | `src/data/partners.ts`                                                                                                             |
| 专利                                                            | `src/data/patents.ts`                                                                                                              |
| 获奖与荣誉                                                      | `src/data/awards.ts`                                                                                                               |
| 页脚「动态 / News」                                             | `src/data/announcements.ts`                                                                                                        |
| 应用页占位内容                                                  | `src/views/ProductsView.astro`                                                                                                     |
| 页眉、页脚、论文浏览器、专利区、合作方标识                      | `src/components/Navbar.astro`、`Footer.astro`、`publications/PublicationBrowser.tsx`、`PatentsSection.astro`、`PartnerLogos.astro` |
| 全局视觉样式                                                    | `src/styles/global.css`                                                                                                            |

### 论文

`papers.bib` 当前包含 96 个条目。除标准 BibTeX 字段外，站内使用以下自定义字段：

- `direction = {ai | physics | trust}`：归入三大研究方向；缺省会落入 `physics`。
- `bibtex_show = {true}`：在列表显示 BibTeX 按钮。
- `doi`、`url`、`html`、`pdf`、`arxiv`：确定「原文 / Source」链接；`doi` 优先生成 `https://doi.org/...`。
- `abbr`：保留的短标签字段。

论文摘要可直接写在 BibTeX 的 `abstract` 字段中，也可写入 `src/data/publication-abstracts.ts`（按 BibTeX key）。后者优先。新增论文时请保证 key 唯一；论文页和详情页由构建时自动生成，方向内按年份倒序。论文编号按列表显示顺序（AI → 物理 → 可信，方向内按年份倒序）在整个页面连续编号，不再按方向重新起编；筛选后保持原编号。年份筛选、关键词搜索（标题 / 作者 / 期刊 / 年份 / 摘要）在浏览器端完成。

### 项目、专利、获奖与动态

均为 `src/data/*.ts` 中的类型化数组，每条记录的标题、资助方、金额、角色、说明等使用 `{ zh, en }` 双语字段。项目还带 `direction`（`ai | physics | trust`）、`status`（`active | completed`）和 `role`（`pi | coPi`）。专利的 `grantDate` 为授权公告日；尚未核实授权公告日的记录用 `applicationDate` 显示申请公布日，不要把它写成授权日。专利数据由 `PatentsSection.astro` 呈现在“论文&专利”页面末尾，不显示记录数量标签。获奖记录可选 `date` / `year`，按日期倒序排列；当前共 8 条记录，详情见 `src/data/awards.ts`。页脚“论文&专利”栏固定展示 UAO 论文（`lin2026-uao-unlocking-pedestrian`）。

### 图片与字体

- 首页首屏：`public/assets/img/hero-city.webp`，叠加 `hero-network.svg` 网络线条。
- 三大方向配图：`public/assets/img/research-ai.webp`（1002 × 545）、`research-physics.webp`（2002 × 952）、`research-trust.webp`（2068 × 886）。三张图均为工作室提供的科研示意图，在首页每个研究方向下以完整宽幅图片纵向排列；方向 01 图中原“训练”标注已改为“智能解译”。
- 站点未使用 PI 个人照片。
- 字体：DM Sans 自托管于 `src/assets/fonts/`（SIL OFL，许可文件随附）；中文回退到系统字体。
- 站点图标：`public/favicon.svg`、`public/favicon.ico`。
- 项目页合作方标识：`public/assets/img/partners/`；来源与替换说明见 [`sources/partners.md`](sources/partners.md)。

## 数据来源与待核对事项

整理时点为 2026-12-29。详细核对清单见 [`CONTENT_CHECKLIST.md`](CONTENT_CHECKLIST.md)。

- **论文**：Google Scholar 在此制作网络下无法稳定访问；论文清单以工作室提供的 `citations.csv`（2026-12-29，102 条）为主要参考，结合 ORCID（`0000-0003-3529-585X`）、Crossref / OpenAlex 的作者、卷期、页码与摘要，并与既有清单交叉补充。最终 96 条（85 篇期刊论文、8 篇会议论文、2 篇书籍章节、1 篇博士学位论文；约 74 条有摘要），按主题归入三个方向（AI 32 / 物理 42 / 可信 22）。该归类是初步编辑判断，建议工作室复核；Google Scholar 若仍有新增条目，可直接在 `papers.bib` 追加。
- **citations.csv 的处理**：其中 3 条专利记录已合并到论文&专利页面底部；1 条 SSRN 预印本、1 条重复的书籍章节记录、1 条缺少年份 / 来源的条目不重复收录；另经核实，1 条与浙江大学同名作者（ORCID `0009-0006-4271-5014`）的论文不属于本工作室，亦未收录。旧清单中另有 1 条未出现在 CSV 的 COVID-19 空间分布论文（2023）予以保留。数据来源快照见 `sources/`。
- **项目**：9 项由工作室提供。项目页的合作与资助机构标识区包含华为、字节跳动、香港研究资助局（RGC）、香港运输署、香港创新科技署（ITC）、国家自然科学基金委员会（NSFC）、香港理工大学与国家电网；标识来源见 `sources/partners.md`。新增项目为国家自然科学基金项目“非暴露空间众源异构信号智能解译定位方法研究”（2027.01–2029.12，30.00 万元）与国家电网合作项目“基于泛在北斗技术的地空两栖电力巡检机器人设计研究”（2026.03–2027.03，40 万元），均标注为在研。项目资助方按批准号 / 合作方分别标注为国家自然科学基金与国家电网有限公司，待工作室确认。华为“低密众包楼栋楼层识别技术”项目按用户说明标记为结题。
- **专利**：8 项已授权发明专利，证据来自 PolyU 机构库 / 理大深圳研究院专利页、CNIPA 全文和公开专利数据库。`CN115435782B` 已确认授权，但授权公告日未在多个公开数据库中一致确认，因此页面显示申请公布日 `2022.12.06`。
- **获奖**：共 8 条记录。2023 年日内瓦国际发明展评审团嘉许金奖依据证书（获奖发明“Rescue AI”，证书日期 2023-04-28）；ISPRS Geospatial Week 2023 最佳研讨会论文奖依据 ISSDQ 2023 Workshop 证书（2023-09，开罗）；IPIN 2024 人车混合赛道冠军依据第十一届 IPIN 竞赛 Track 6 奖牌；第三届全国博士后创新创业大赛海外境外（“一带一路”）赛金奖依据 PDF 证书（2025-10）；GSCS & ICUI 2025 最佳会议论文奖（Merit Award）依据 ISUI 证书（2025-08）；UPINLBS 2025 最佳论文奖目前仅依据工作室提供的奖项名称收录，证书图片尚未收到，暂不填写论文题名与作者。IPIN 2020 / 2018 Track 3 冠军与 PI 简介中的其他荣誉表述来自用户提供的资料。
- **获奖证书文字**：证书提取文字、作者与论文题名见 [`sources/awards.md`](sources/awards.md)。
- **应用**：暂无真实资料，当前为诚实占位页。页面文案使用“应用 / Applications”，内部继续沿用 `ProductsView`、`products` 导航键与 `/products/` 路由以保持兼容。
- **英文名称**：`Intelligent Spatial Sensing and Navigation Studio` 为工作译名，可在 `src/i18n/content.ts`、`src/config/site.ts`、`src/i18n/ui.ts` 和 `src/layouts/Base.astro` 中同步修改。网站继续沿用既有品牌标识 `STIN` / 简称 `STIN Studio`，仓库名与站点地址保持不变。

## 本地开发

环境：Node.js 24+、Yarn 4（`packageManager` 已锁定版本，可通过 Corepack 启用）。

```bash
yarn install
yarn dev
```

常用检查与构建：

```bash
yarn check          # astro check
yarn test:types     # astro check + tsc --noEmit
yarn lint:ci        # ESLint（不自动修复）
yarn test           # Vitest 单元测试
yarn format         # Prettier 写入
yarn build          # 生产构建 + Pagefind 索引
yarn preview        # 预览 dist
```

`yarn build` 之后，把 `dist/` 部署到任意静态托管即可。构建是主要验收步骤：必须退出码 0，并生成中英文页面、论文详情页、`sitemap.xml` 和 `pagefind/`。

## 部署

构建前请把 `ASTRO_SITE` 设为正式站点根地址（例如 `https://www.example.com`），否则 canonical、Open Graph 和 sitemap 会使用占位地址 `https://your-domain.com`。若部署在子路径下，再设置 `ASTRO_BASE`（例如 `/lab`）。本地可复制 `.env.example` 为 `.env`。

- **GitHub Pages**：仓库已附带 `.github/workflows/deploy.yml`，在仓库 Settings → Pages 选择 GitHub Actions，并在 Actions 变量中设置 `ASTRO_SITE` 与可选的 `ASTRO_BASE`。CI 工作流会运行类型检查、lint、单元测试和构建。
- **Netlify / Vercel / Cloudflare Pages**：构建命令 `yarn build`，输出目录 `dist`，设置 `ASTRO_SITE`（及需要时的 `ASTRO_BASE`）。

## 许可与素材

- 代码基于 [Dadang NH 的 as-folio](https://github.com/dadangnh/as-folio) 修改，遵循 MIT License（见 [`LICENSE`](LICENSE)）；页面结构、视觉系统和数据内容已为本工作室重写。
- 首屏夜景照片来自 [Unsplash](https://images.unsplash.com/photo-1536599018102-9f803c140fc1)，遵循 Unsplash License。方向配图中沿用前版的部分同样来源于项目早期站内素材；方向 03 插画为原创。
- [DM Sans](https://fonts.google.com/specimen/DM+Sans) 遵循 SIL Open Font License。
