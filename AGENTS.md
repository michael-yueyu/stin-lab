# AGENTS.md — STIN Studio 双语主页

面向在本仓库中工作的编码代理。这是香港大学智能空间感知与导航工作室（STIN Studio）的正式双语主页，**不是**上游 as-folio 模板仓库；上游的示例内容、内容集合与大部分文档已移除。

## 技术架构

- Astro 6 静态输出（`output: 'static'`），React 仅用于论文列表交互岛（`client:load`）。
- 页面主体在 `src/views/*.astro`；`src/pages/` 下只是中英文路由包装页。
- 视觉系统在 `src/styles/global.css`（CSS 自定义属性与 scoped style）；Tailwind v4 已接入但不是主要书写方式。
- 无内容集合（content collections）。数据来源：
  - 论文：`src/data/papers.bib` + `src/data/publication-abstracts.ts`
  - 项目 / 合作与资助机构 / 专利 / 获奖 / 动态：`src/data/*.ts`
  - 工作室、PI、研究方向：`src/i18n/content.ts`
  - 界面文案：`src/i18n/ui.ts`
- 双语路由规则在 `src/i18n/routing.ts`：中文（香港繁體，`zh-HK`）在根路径，英文在 `/en/`。
- 专利并入“论文&专利”页面底部的 `#patents` 区域；`/patents/` 与 `/en/patents/` 仅为保留旧链接的跳转页。

## 必须遵守

1. **保持双语对等**：任何用户可见文案都必须有香港繁體中文和英文。中文版统一使用香港繁體字（`zh-HK`），不得混入簡體字；界面字符串放 `src/i18n/ui.ts`；内容放 `Localized`（`{ zh, en }`）字段。新增语言相关逻辑时复用 `routing.ts` 的 `Lang` 与 `localizedHref`。
2. **保持页面与数据驱动**：论文、项目、专利、获奖从 `src/data/` 读取。不要在组件中硬编码人物、论文、奖项或年份。
3. **不编造事实**：专利、论文、获奖必须来自可指出处。无法核实的日期宁可不写，或用准确的字段（如 `applicationDate`）表达，注释说明情况。
4. **隐私**：不使用 PI 个人照片；不新增手机号、出生年月、政治面貌、籍贯等敏感个人信息。公开邮箱与办公室沿用 `src/config/site.ts`。
5. **视觉延续**：酒红 + 暖白、DM Sans、夜景联网首屏、宽幅研究方向配图纵向排布、编号论文列表、三栏酒红页脚。不要恢复通用博客、松石绿或旧模板 demo 版块。
6. **应用页现状**：`src/views/ProductsView.astro` 是诚实占位，用户尚未提供真实应用 / 平台资料；不要用虚构内容填充。页面文案统一使用“应用 / Applications”，内部导航键与 `/products/` 路由为兼容旧链接继续保留。
7. **不要手改 `dist/`、`.astro/`、`node_modules/`、`yarn.lock`**。不要提交 `dist/`（构建产物）。
8. **404 / 错误页**没有双语对应页：语言切换按钮应回到对应语言首页（`Base.astro` 通过 `noindex` 传入 `switchPath="/"`）。改 `Base` / `Navbar` 时保留此行为。
9. **BibTeX**：`papers.bib` 中的站内字段 `direction`、`bibtex_show` 等会由 `getCleanBibtex` 从复制结果中剔除；新增站内字段时同步更新 `src/utils/bibtex.ts` 的 `BIBTEX_INTERNAL_FIELDS`。
10. **来源数据**：目前有 96 条论文 / 学位论文记录（85 篇期刊论文、8 篇会议论文、2 篇书籍章节、1 篇博士学位论文）、9 个项目、8 家合作与资助机构、8 项授权专利、8 条获奖。改动前先读对应数据文件；不要用未经验证的检索结果覆盖。`sources/README.md` 记录了工作室提供的 `citations.csv` 与排除条目；`sources/citations-2026-12-29.csv` 为来源快照，`sources/partners.md` 记录机构标识来源。

## 常用命令

```bash
yarn install
yarn dev
yarn check          # astro check
yarn test:types     # astro check + tsc --noEmit
yarn lint:ci        # ESLint，不自动修复
yarn test           # Vitest
yarn format         # Prettier 写入
yarn build          # astro build + pagefind
```

改动后至少跑 `yarn test:types`、`yarn test`、`yarn build`。`yarn build` 必须退出码 0，并生成约 206 个页面（192 个论文详情页 + 中英文栏目页）。

## 关键文件

| 文件                                                                                     | 作用                                               |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `src/i18n/routing.ts`                                                                    | 语言、导航、路径与 404 切换逻辑                    |
| `src/i18n/ui.ts`                                                                         | 全部界面标签与 SEO 文案（双语）                    |
| `src/i18n/content.ts`                                                                    | 工作室、PI、三大方向内容（双语）                   |
| `src/config/site.ts`                                                                     | 站点地址、标题、品牌、联系方式、社交链接           |
| `src/layouts/Base.astro`                                                                 | SEO、hreflang、canonical、页眉页脚                 |
| `src/components/Navbar.astro` / `Footer.astro`                                           | 导航 / 页脚                                        |
| `src/components/publications/PublicationBrowser.tsx`                                     | 论文搜索、年份筛选、方向 / 年份分组、摘要与 BibTeX |
| `src/views/*.astro`                                                                      | 各页面主体                                         |
| `src/data/papers.bib`                                                                    | 论文 / 章节 / 学位论文数据（96 条）                |
| `src/data/projects.ts` / `partners.ts` / `patents.ts` / `awards.ts` / `announcements.ts` | 项目 / 合作机构 / 专利 / 获奖 / 动态               |
| `src/components/PartnerLogos.astro` / `PatentsSection.astro`                             | 项目页机构标识区 / 论文&专利页的专利区             |
| `src/pages/**`                                                                           | 路由包装与 `sitemap.xml` / `robots.txt`            |
| `scripts/`                                                                               | 已清空旧的 citation 脚本；当前无构建前脚本         |
| `README.md` / `CONTENT_CHECKLIST.md`                                                     | 维护说明与上线核对                                 |

## 数据与部署提醒

- 论文清单以工作室提供的 `citations.csv` 为主要参考，并结合 ORCID / Crossref / OpenAlex 等公开来源；三个方向的归类是初步编辑判断，见 `CONTENT_CHECKLIST.md` 与 `sources/README.md`。
- PI 当前单位为香港大学城市规划及设计系，职称为助理教授（研究）/ Research Assistant Professor，邮箱 `yueyu08@hku.hk`。PolyU 的相关记录属于历史经历。
- `CN115435782B` 已授权但授权公告日未核实，页面显示 `applicationDate`（申请公布日）；不要改成授权日。
- `UPINLBS 2025` 获奖条目目前仅有工作室提供的奖项名称，第五张证书图片尚未收到；论文题名与作者信息待收到证书后补充，不要自行推测。其余新获奖条目的证书提取文字见 `sources/awards.md`。
- 上线必须设置 `ASTRO_SITE`；未设置时 canonical / OG / sitemap 使用占位域名 `https://your-domain.com`。
- 工作室中文名称为 _智能空间感知与导航工作室_，英文工作译名为 _Intelligent Spatial Sensing and Navigation Studio_。网站继续沿用既有品牌标识 _STIN_ / 简称 _STIN Studio_，仓库名与站点地址保持不变。
- 当前没有真实应用资料；应用页（内部沿用 `ProductsView`、`products` 导航键与 `/products/` 路由）为占位。
