import type { Localized } from '../i18n/content';

export type AwardCategory = 'competition' | 'honor' | 'scholarship';

export interface Award {
  id: string;
  year?: string;
  /** 年月，用于排序与展示，例如 `2020.12`。 */
  date?: string;
  category: AwardCategory;
  title: Localized;
  issuer: Localized;
  detail?: Localized;
}

/**
 * 学术竞赛、荣誉与奖学金，按时间倒序显示。
 *
 * 官方来源（IPIN 2018/2020、PolyU 官方个人页）与本人公开简历来源混编；
 * 简历条目标注为「较可信」，如后续发现出入可直接在本文件修改或删除。
 */
export const awards: Award[] = [
  {
    id: 'whu-academic-innovation-award',
    year: '2022',
    date: '2022.11',
    category: 'honor',
    title: {
      zh: '武汉大学学术创新奖二等奖',
      en: 'Second Prize, Academic Innovation Award, Wuhan University',
    },
    issuer: {
      zh: '武汉大学',
      en: 'Wuhan University',
    },
    detail: {
      zh: '2021、2022 年获奖',
      en: 'Awarded in 2021 and 2022',
    },
  },
  {
    id: 'wuhan-excellent-dissertation-nomination-2021',
    year: '2021',
    date: '2021.12',
    category: 'honor',
    title: {
      zh: '武汉大学优秀博士学位论文提名',
      en: 'Nomination for Excellent Doctoral Dissertation, Wuhan University',
    },
    issuer: {
      zh: '武汉大学',
      en: 'Wuhan University',
    },
  },
  {
    id: 'ipin-2020-champion',
    year: '2020',
    date: '2020.12',
    category: 'competition',
    title: {
      zh: 'IPIN 2020 国际室内定位竞赛 Track 3 冠军',
      en: 'Champion, IPIN 2020 Indoor Positioning Competition — Track 3',
    },
    issuer: {
      zh: '国际室内定位与室内导航会议（IPIN）',
      en: 'International Conference on Indoor Positioning and Indoor Navigation (IPIN)',
    },
    detail: {
      zh: '团队冠军（WHU-FIVE 队，武汉大学）· 智能手机离线定位',
      en: 'Team champion (WHU-FIVE, Wuhan University) · Offline smartphone positioning',
    },
  },
  {
    id: 'polyu-research-scholarship-2020',
    year: '2020',
    date: '2020.12',
    category: 'scholarship',
    title: {
      zh: '香港理工大学研究奖学金',
      en: 'Research Scholarship, The Hong Kong Polytechnic University',
    },
    issuer: {
      zh: '香港理工大学',
      en: 'The Hong Kong Polytechnic University',
    },
  },
  {
    id: 'whu-outstanding-research-graduate-2019',
    year: '2019',
    date: '2019.11',
    category: 'honor',
    title: {
      zh: '武汉大学优秀研究生',
      en: 'Outstanding Research Graduate, Wuhan University',
    },
    issuer: {
      zh: '武汉大学',
      en: 'Wuhan University',
    },
  },
  {
    id: 'whu-first-class-academic-scholarship-2019',
    year: '2019',
    date: '2019.10',
    category: 'scholarship',
    title: {
      zh: '武汉大学学业奖学金一等奖',
      en: 'First-Class Academic Scholarship, Wuhan University',
    },
    issuer: {
      zh: '武汉大学',
      en: 'Wuhan University',
    },
  },
  {
    id: 'ipin-2018-champion',
    year: '2018',
    date: '2018.09',
    category: 'competition',
    title: {
      zh: 'IPIN 2018 国际室内定位竞赛 Track 3 冠军',
      en: 'Champion, IPIN 2018 Indoor Positioning Competition — Track 3',
    },
    issuer: {
      zh: '国际室内定位与室内导航会议（IPIN）',
      en: 'International Conference on Indoor Positioning and Indoor Navigation (IPIN)',
    },
    detail: {
      zh: '团队冠军（WHU 队，武汉大学）· 离线智能手机定位',
      en: 'Team champion (WHU, Wuhan University) · Offline smartphone positioning',
    },
  },
  {
    id: 'national-scholarship-2017',
    year: '2017',
    date: '2017.11',
    category: 'scholarship',
    title: {
      zh: '国家奖学金',
      en: 'National Scholarship',
    },
    issuer: {
      zh: '教育部',
      en: 'Ministry of Education of the People’s Republic of China',
    },
  },
  {
    id: 'esi-highly-cited-papers',
    category: 'honor',
    title: {
      zh: 'ESI 高被引论文（2 篇）',
      en: 'ESI Highly Cited Papers (2 papers)',
    },
    issuer: {
      zh: 'Essential Science Indicators（ESI）',
      en: 'Essential Science Indicators (ESI)',
    },
    detail: {
      zh: '含 IEEE Sensors Journal 论文 “Autonomous 3D Indoor Localization Based on Crowdsourced Wi-Fi Fingerprinting and MEMS Sensors”（2022）',
      en: 'Includes “Autonomous 3D Indoor Localization Based on Crowdsourced Wi-Fi Fingerprinting and MEMS Sensors,” IEEE Sensors Journal (2022)',
    },
  },
];
