import type { Localized } from '../i18n/content';

export interface Partner {
  id: string;
  name: Localized;
  logo: string;
  logoAlt: Localized;
  href: string;
}

/**
 * 項目頁展示的合作與資助機構。
 *
 * 標識來自各機構官方網站；RGC 使用其官網所採用的 UGC / RGC 標識，
 * ByteDance 標識原為白色版本，已調整為適合淺色背景的深色版本。
 * 所有商標歸各機構所有，僅用於識別合作關係。
 */
export const partners: Partner[] = [
  {
    id: 'huawei',
    name: { zh: '華為', en: 'Huawei' },
    logo: '/assets/img/partners/huawei.png',
    logoAlt: { zh: '華為標識', en: 'Huawei logo' },
    href: 'https://www.huawei.com/',
  },
  {
    id: 'bytedance',
    name: { zh: '字節跳動', en: 'ByteDance' },
    logo: '/assets/img/partners/bytedance.svg',
    logoAlt: { zh: '字節跳動標識', en: 'ByteDance logo' },
    href: 'https://www.bytedance.com/',
  },
  {
    id: 'rgc',
    name: { zh: '香港研究資助局（RGC）', en: 'Research Grants Council (RGC)' },
    logo: '/assets/img/partners/rgc.svg',
    logoAlt: {
      zh: '大學教育資助委員會 / 研究資助局標識',
      en: 'University Grants Committee / Research Grants Council logo',
    },
    href: 'https://www.ugc.edu.hk/eng/rgc/',
  },
  {
    id: 'transport-department',
    name: { zh: '香港運輸署', en: 'Transport Department, HKSAR' },
    logo: '/assets/img/partners/transport-department.svg',
    logoAlt: { zh: '香港運輸署標識', en: 'Transport Department logo' },
    href: 'https://www.td.gov.hk/',
  },
  {
    id: 'itc',
    name: { zh: '香港創新科技署（ITC）', en: 'Innovation and Technology Commission (ITC)' },
    logo: '/assets/img/partners/itc.svg',
    logoAlt: { zh: '創新科技署標識', en: 'Innovation and Technology Commission logo' },
    href: 'https://www.itc.gov.hk/',
  },
  {
    id: 'nsfc',
    name: {
      zh: '國家自然科學基金委員會（NSFC）',
      en: 'National Natural Science Foundation of China (NSFC)',
    },
    logo: '/assets/img/partners/nsfc.png',
    logoAlt: { zh: '國家自然科學基金委員會標識', en: 'NSFC logo' },
    href: 'https://www.nsfc.gov.cn/',
  },
  {
    id: 'polyu',
    name: { zh: '香港理工大學', en: 'The Hong Kong Polytechnic University' },
    logo: '/assets/img/partners/polyu.png',
    logoAlt: { zh: '香港理工大學標識', en: 'The Hong Kong Polytechnic University logo' },
    href: 'https://www.polyu.edu.hk/en/',
  },
  {
    id: 'state-grid',
    name: { zh: '國家電網', en: 'State Grid Corporation of China' },
    logo: '/assets/img/partners/state-grid.jpg',
    logoAlt: { zh: '國家電網標識', en: 'State Grid Corporation of China logo' },
    href: 'https://www.sgcc.com.cn/',
  },
];
