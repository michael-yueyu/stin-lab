import type { Lang } from '../i18n/routing';

type Localized = Record<Lang, string>;

/**
 * 站点基础配置
 *
 * 课题组介绍、研究方向、个人经历等正文位于 `src/i18n/content.ts`；
 * 论文位于 `src/data/papers.bib`；项目、专利、获奖位于 `src/data/`。
 */
export const site = {
  /** 站点地址，来自 Astro 的 SITE / ASTRO_SITE。 */
  url: import.meta.env.SITE.replace(/\/$/, ''),
  /** 部署路径，来自 Astro 的 BASE_URL / ASTRO_BASE。 */
  base: import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, ''),

  title: {
    zh: '时空智能感知与导航课题组',
    en: 'Spatiotemporal Intelligence, Sensing and Navigation Group',
  } satisfies Localized,
  description: {
    zh: '时空智能感知与导航课题组（STIN Group）依托香港大学，专注城市级非暴露空间精准可信定位。',
    en: 'The Spatiotemporal Intelligence, Sensing and Navigation Group at The University of Hong Kong advances precise and trustworthy positioning in urban non-exposed spaces.',
  } satisfies Localized,

  /** 导航栏、页脚和编辑式分隔线使用的品牌缩写。 */
  brand: {
    mark: 'STIN',
    shortZh: '香港大学 · 城市规划及设计系',
    shortEn: 'HKU · Department of Urban Planning and Design',
  },

  author: {
    name: { zh: '余跃', en: 'Yue Yu' } satisfies Localized,
    email: 'yueyu08@hku.hk',
    office: '',
    title: {
      zh: '助理教授（研究）',
      en: 'Research Assistant Professor',
    } satisfies Localized,
    affiliation: {
      zh: '香港大学 城市规划及设计系',
      en: 'Department of Urban Planning and Design, The University of Hong Kong',
    } satisfies Localized,
  },

  /** 公开学术与机构链接；在页脚和负责人信息区显示。 */
  socials: [
    {
      label: { zh: 'Google Scholar', en: 'Google Scholar' } satisfies Localized,
      href: 'https://scholar.google.com/citations?hl=zh-CN&user=_9vKqfcAAAAJ&view_op=list_works&sortby=pubdate',
    },
    {
      label: { zh: 'ORCID', en: 'ORCID' } satisfies Localized,
      href: 'https://orcid.org/0000-0003-3529-585X',
    },
    {
      label: { zh: '院系主页', en: 'Department Page' } satisfies Localized,
      href: 'https://www.arch.hku.hk/departments-and-divisions/department-of-urban-planning-and-design/',
    },
    {
      label: { zh: 'Scopus', en: 'Scopus' } satisfies Localized,
      href: 'https://www.scopus.com/authid/detail.uri?authorId=57207816457',
    },
  ],

  footer: {
    text: {
      zh: '基于 <a href="https://github.com/dadangnh/as-folio" target="_blank" rel="noopener noreferrer">as-folio</a> 模板构建',
      en: 'Built on the <a href="https://github.com/dadangnh/as-folio" target="_blank" rel="noopener noreferrer">as-folio</a> template',
    } satisfies Localized,
  },

  og: {
    enabled: true,
    image: '/assets/img/hero-city.webp',
  },
} as const;
