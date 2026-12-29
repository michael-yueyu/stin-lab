# 内容清单与上线前核对

更新时点：2026-12-29。本文件记录已上线的信息、仍待确认的事项和后续补充入口。

## 已上线内容

- 课题组中英文名称、宗旨、简介与三大研究方向（`src/i18n/content.ts`）
- PI 余跃博士的中英文简介、职称（助理教授（研究）/ Research Assistant Professor）、单位（香港大学城市规划及设计系）、联系方式、研究兴趣与 6 条教育与工作经历
- 96 条论文与学位论文记录（2026–2017：85 篇期刊论文、8 篇会议论文、2 篇书籍章节、1 篇博士学位论文），三大方向分别为 32 / 42 / 22 条，74 条有摘要
- 7 项科研项目：AI 方向 1 项、物理方向 3 项、可信方向 3 项；华为“低密众包楼栋楼层识别技术”标记为结题
- 论文与专利合并展示：论文列表末尾为专利区，页面名称为“论文&专利 / Publications & Patents”；8 项已授权发明专利
- 7 家合作与资助机构的标识：华为、字节跳动、香港研究资助局（RGC）、香港运输署、香港创新科技署（ITC）、国家自然科学基金委员会（NSFC）、香港理工大学
- 2 条获奖记录：仅保留 IPIN 2020 / 2018 国际室内定位竞赛 Track 3 冠军
- 产品页诚实占位（暂无真实产品 / 平台资料）
- 首页与页脚的最新论文、3 条动态、社交链接与邮箱 `yueyu08@hku.hk`

## 上线前请确认

- [x] **正式域名**：已设置 `ASTRO_SITE=https://michael-yueyu.github.io`、`ASTRO_BASE=/stin-lab`，部署于 [GitHub Pages](https://michael-yueyu.github.io/stin-lab/)。
- [x] **单位与职称**：单位已改为香港大学城市规划及设计系，职称为助理教授（研究）/ Research Assistant Professor，邮箱为 `yueyu08@hku.hk`；简介与经历时间线已按用户提供内容更新。香港大学办公地址 / 房间号尚未提供，页面暂未显示办公室。
- [x] **英文课题组名与缩写**：_Spatiotemporal Intelligence, Sensing and Navigation Group_，缩写 _STIN_、简称 _STIN Group_。如需修改，请同步更新 `src/i18n/content.ts`、`src/config/site.ts`、`src/i18n/ui.ts`、`src/layouts/Base.astro`。
- [ ] **论文清单与分类**：已以 2026-12-29 提供的 `citations.csv` 为主要参考，最终 96 条（处理明细见 [`sources/README.md`](sources/README.md)）。请复核三个方向的归类（AI 32 / 物理 42 / 可信 22），尤其是器件、城市应用等跨学科条目。
- [ ] **论文摘要与链接**：74 条有摘要（主要来自 OpenAlex）；其余 22 条可在 `src/data/publication-abstracts.ts` 补充摘要，或在 `papers.bib` 补 `doi` / `url` / `pdf`。6 篇早期论文（2017–2019）与学位论文未检索到 DOI。
- [ ] **专利**：核对 8 项已授权专利的发明人排序、权利人名称与年份；`CN115435782B` 的授权公告日尚未核实，当前显示申请公布日 `2022.12.06`。另有约 8 件公开申请与软件著作权未列入。
- [x] **获奖**：按用户要求暂仅保留 IPIN 2020 / 2018 国际室内定位竞赛 Track 3 冠军。PI 简介中的其他荣誉表述来自用户提供的个人介绍。
- [ ] **产品 / 平台**：提供真实名称、简介、状态、链接、截图 / 封面后，可将 `src/views/ProductsView.astro` 的占位替换为数据列表页。
- [ ] **课题组成员**：当前没有成员名单页。如需要，可新增 People 页与成员数据（含照片时请确认授权）。
- [ ] **方向配图**：方向 01、02 沿用前版主题插画；方向 03 为本次原创。可替换为课题组真实研究图或实验照片。
- [ ] **其他待补充内容**：招生信息、开放职位、学术服务、教学、媒体报告等目前未展示。

## 已主动省略的隐私信息

主页不使用个人照片；未公开手机号、出生年月、政治面貌、籍贯等与学术展示无关的敏感个人信息。PI 联系方式仅使用公开邮箱 `yueyu08@hku.hk`；香港大学办公室信息待补充。

## 后续更新入口

| 内容                   | 位置                                                       |
| ---------------------- | ---------------------------------------------------------- |
| 论文                   | `src/data/papers.bib`、`src/data/publication-abstracts.ts` |
| 论文来源快照           | `sources/citations-2026-12-29.csv`、`sources/README.md`    |
| 项目                   | `src/data/projects.ts`                                     |
| 专利                   | `src/data/patents.ts`                                      |
| 获奖                   | `src/data/awards.ts`                                       |
| 页脚动态               | `src/data/announcements.ts`                                |
| 课题组 / PI / 方向文案 | `src/i18n/content.ts`                                      |
| 界面文案               | `src/i18n/ui.ts`                                           |
| 站点元信息与社交链接   | `src/config/site.ts`                                       |
| 产品占位 / 列表        | `src/views/ProductsView.astro`                             |

## 发布前检查清单

- [ ] `yarn test:types` 通过
- [ ] `yarn lint:ci` 通过
- [ ] `yarn test` 通过
- [ ] `yarn build` 成功并生成页面与 `pagefind/`
- [ ] 检查中英文导航与 `中 / EN` 切换、移动菜单
- [ ] 检查论文搜索 / 年份筛选 / 摘要 / BibTeX 展开、论文详情与锚点
- [ ] 设置 `ASTRO_SITE` 后检查 canonical、hreflang、OG 与 `sitemap.xml`
