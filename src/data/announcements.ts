import type { Localized } from '../i18n/content';

export interface Announcement {
  date: string;
  title: Localized;
}

/** 页脚「动态」栏目。按日期倒序显示。 */
export const announcements: Announcement[] = [
  {
    date: '2026-12-28',
    title: {
      zh: '课题组双语主页全新上线',
      en: 'The group’s bilingual website is now live',
    },
  },
  {
    date: '2026-01-01',
    title: {
      zh: 'RGC GRF 项目「轨迹不确定性建模」启动',
      en: 'New RGC GRF project on trajectory uncertainty begins',
    },
  },
  {
    date: '2025-12-01',
    title: {
      zh: '运输署重点项目「智能路线规划系统」启动',
      en: 'Smart Route Planning System with the Transport Department begins',
    },
  },
];
