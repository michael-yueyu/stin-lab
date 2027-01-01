import type { Localized } from '../i18n/content';

export interface Announcement {
  date: string;
  title: Localized;
}

/** 頁腳「動態」欄目。按日期倒序顯示。 */
export const announcements: Announcement[] = [
  {
    date: '2026-12-28',
    title: {
      zh: '工作室雙語主頁全新上線',
      en: 'The studio’s bilingual website is now live',
    },
  },
  {
    date: '2026-01-01',
    title: {
      zh: 'RGC GRF 項目「軌跡不確定性建模」啓動',
      en: 'New RGC GRF project on trajectory uncertainty begins',
    },
  },
  {
    date: '2025-12-01',
    title: {
      zh: '運輸署重點項目「智能路線規劃系統」啓動',
      en: 'Smart Route Planning System with the Transport Department begins',
    },
  },
];
