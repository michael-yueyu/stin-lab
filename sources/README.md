# 论文清单来源快照

`citations-2026-12-29.csv` 是课题组于 2026-12-29 提供的论文清单（102 条，Google Scholar 导出格式），作为网站论文页的主要参考。

站点没有直接把 CSV 原样渲染，而是将其与既有 ORCID / Crossref / OpenAlex 记录合并、去重并补全链接与摘要。最终论文库为 96 条（85 篇期刊论文、8 篇会议论文、2 篇书籍章节、1 篇博士学位论文），其中 74 条含摘要。

## CSV 条目处理说明

已收录：

- 62 条与既有论文库匹配的条目（保留既有 DOI、摘要与出版社元数据，同时修正了少量作者缩写、姓名顺序与标题排版）；
- 33 条新增条目：6 篇早期论文（2017–2019，含中文期刊论文）、博士学位论文 1 篇、书籍章节 2 篇，以及 24 篇其他期刊或会议论文；
- 旧论文库中未出现在 CSV 的 1 篇论文（`yang2023-analysis-spatial-distribution`，ISPRS IJGI 2023）保留。

未收录（CSV 原始行号）：

| 行号    | 标题 / 内容                                                                                                               | 原因                                                                                   |
| ------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 027     | A Systematic Mapping Framework for Backpack Mobile Mapping System in Degenerate Environments（Available at SSRN 4047148） | SSRN 预印本，与已收录的 Measurement 2022 正式论文重复                                  |
| 054     | Pedestrian Indoor Autonomous Navigation Algorithm Based on Portable Intelligent Terminal                                  | 无年份、期刊、卷期或来源，无法核实                                                     |
| 063–065 | 三种中文专利标题                                                                                                          | 已列入 `/patents/` 专利页，不作为论文重复展示                                          |
| 090     | Deep 14 Modeling Learning-Based of Human Trajectory Uncertainty in Urban Environments                                     | 与已收录的 CRC Press 书籍章节（行 079）重复                                            |
| 092     | Short-Range Indoor Positioning and Tracking Under Monochromatic Illuminations                                             | 作者为浙江大学的另一位 Yue Yu（ORCID `0009-0006-4271-5014`），经单位核实不属于本课题组 |

经 PolyU 机构库 / ORCID 与论文作者单位核实，行 076（Advanced Science）与行 081（IEEE Electron Device Letters）中的 Yue Yu 为香港理工大学土地测量及地理资讯学系同一作者，因此按 CSV 收录。

## 方向归类

论文的 `direction` 字段（`ai` / `physics` / `trust`）是编辑部初步归类：AI 方向 32 条、物理方向 42 条、可信方向 22 条。少数跨学科论文（如器件、城市应用、公共卫生、遥感分类）按主要主题归入最接近的方向；如课题组希望调整，只需修改 `src/data/papers.bib` 对应条目的 `direction` 字段。
