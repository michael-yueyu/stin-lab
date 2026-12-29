import type { Localized } from '../i18n/content';

export interface Partner {
  id: string;
  name: Localized;
  logo: string;
  logoAlt: Localized;
  href: string;
}

/**
 * 项目页展示的合作与资助机构。
 *
 * 标识来自各机构官方网站；RGC 使用其官网所采用的 UGC / RGC 标识，
 * ByteDance 标识原为白色版本，已调整为适合浅色背景的深色版本。
 * 所有商标归各机构所有，仅用于识别合作关系。
 */
export const partners: Partner[] = [
  {
    id: 'huawei',
    name: { zh: '华为', en: 'Huawei' },
    logo: '/assets/img/partners/huawei.png',
    logoAlt: { zh: '华为标识', en: 'Huawei logo' },
    href: 'https://www.huawei.com/',
  },
  {
    id: 'bytedance',
    name: { zh: '字节跳动', en: 'ByteDance' },
    logo: '/assets/img/partners/bytedance.svg',
    logoAlt: { zh: '字节跳动标识', en: 'ByteDance logo' },
    href: 'https://www.bytedance.com/',
  },
  {
    id: 'rgc',
    name: { zh: '香港研究资助局（RGC）', en: 'Research Grants Council (RGC)' },
    logo: '/assets/img/partners/rgc.svg',
    logoAlt: {
      zh: '大学教育资助委员会 / 研究资助局标识',
      en: 'University Grants Committee / Research Grants Council logo',
    },
    href: 'https://www.ugc.edu.hk/eng/rgc/',
  },
  {
    id: 'transport-department',
    name: { zh: '香港运输署', en: 'Transport Department, HKSAR' },
    logo: '/assets/img/partners/transport-department.svg',
    logoAlt: { zh: '香港运输署标识', en: 'Transport Department logo' },
    href: 'https://www.td.gov.hk/',
  },
  {
    id: 'itc',
    name: { zh: '香港创新科技署（ITC）', en: 'Innovation and Technology Commission (ITC)' },
    logo: '/assets/img/partners/itc.svg',
    logoAlt: { zh: '创新科技署标识', en: 'Innovation and Technology Commission logo' },
    href: 'https://www.itc.gov.hk/',
  },
  {
    id: 'nsfc',
    name: {
      zh: '国家自然科学基金委员会（NSFC）',
      en: 'National Natural Science Foundation of China (NSFC)',
    },
    logo: '/assets/img/partners/nsfc.png',
    logoAlt: { zh: '国家自然科学基金委员会标识', en: 'NSFC logo' },
    href: 'https://www.nsfc.gov.cn/',
  },
  {
    id: 'polyu',
    name: { zh: '香港理工大学', en: 'The Hong Kong Polytechnic University' },
    logo: '/assets/img/partners/polyu.png',
    logoAlt: { zh: '香港理工大学标识', en: 'The Hong Kong Polytechnic University logo' },
    href: 'https://www.polyu.edu.hk/en/',
  },
  {
    id: 'state-grid',
    name: { zh: '国家电网', en: 'State Grid Corporation of China' },
    logo: '/assets/img/partners/state-grid.jpg',
    logoAlt: { zh: '国家电网标识', en: 'State Grid Corporation of China logo' },
    href: 'https://www.sgcc.com.cn/',
  },
];
