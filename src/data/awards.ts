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

/** 获奖与荣誉；目前按用户要求仅展示 IPIN 2018 / 2020 两项竞赛冠军。 */
export const awards: Award[] = [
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
];
