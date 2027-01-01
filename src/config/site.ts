import type { Lang } from '../i18n/routing';

type Localized = Record<Lang, string>;

/**
 * 站點基礎配置
 *
 * 團隊介紹、研究方向、個人經歷等正文位於 `src/i18n/content.ts`；
 * 論文位於 `src/data/papers.bib`；項目、專利、獲獎位於 `src/data/`。
 */
export const site = {
  /** 站點地址，來自 Astro 的 SITE / ASTRO_SITE。 */
  url: import.meta.env.SITE.replace(/\/$/, ''),
  /** 部署路徑，來自 Astro 的 BASE_URL / ASTRO_BASE。 */
  base: import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, ''),

  title: {
    zh: '智能空間感知與導航工作室',
    en: 'Intelligent Spatial Sensing and Navigation Studio',
  } satisfies Localized,
  description: {
    zh: '智能空間感知與導航工作室（STIN Studio）依託香港大學，專注城市級非暴露空間精準可信定位。',
    en: 'The Intelligent Spatial Sensing and Navigation Studio at The University of Hong Kong advances precise and trustworthy positioning in urban non-exposed spaces.',
  } satisfies Localized,

  /** 導航欄、頁腳和編輯式分隔線使用的品牌縮寫。 */
  brand: {
    mark: 'STIN',
    shortZh: '香港大學 · 城市規劃及設計系',
    shortEn: 'HKU · Department of Urban Planning and Design',
  },

  author: {
    name: { zh: '余躍', en: 'Yue Yu' } satisfies Localized,
    email: 'yueyu08@hku.hk',
    office: '',
    title: {
      zh: '助理教授（研究）',
      en: 'Research Assistant Professor',
    } satisfies Localized,
    affiliation: {
      zh: '香港大學 城市規劃及設計系',
      en: 'Department of Urban Planning and Design, The University of Hong Kong',
    } satisfies Localized,
  },

  /** 公開學術與機構鏈接；在頁腳和負責人信息區顯示。 */
  socials: [
    {
      label: { zh: 'Google Scholar', en: 'Google Scholar' } satisfies Localized,
      href: 'https://scholar.google.com/citations?hl=zh-TW&user=_9vKqfcAAAAJ&view_op=list_works&sortby=pubdate',
    },
    {
      label: { zh: 'ORCID', en: 'ORCID' } satisfies Localized,
      href: 'https://orcid.org/0000-0003-3529-585X',
    },
    {
      label: { zh: '院系主頁', en: 'Department Page' } satisfies Localized,
      href: 'https://www.arch.hku.hk/departments-and-divisions/department-of-urban-planning-and-design/',
    },
    {
      label: { zh: 'Scopus', en: 'Scopus' } satisfies Localized,
      href: 'https://www.scopus.com/authid/detail.uri?authorId=57207816457',
    },
  ],

  footer: {
    text: {
      zh: '基於 <a href="https://github.com/dadangnh/as-folio" target="_blank" rel="noopener noreferrer">as-folio</a> 模板構建',
      en: 'Built on the <a href="https://github.com/dadangnh/as-folio" target="_blank" rel="noopener noreferrer">as-folio</a> template',
    } satisfies Localized,
  },

  og: {
    enabled: true,
    image: '/assets/img/hero-city.webp',
  },
} as const;
