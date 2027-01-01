import type { Localized } from '../i18n/content';

export interface Patent {
  id: string;
  title: Localized;
  subtitle?: Localized;
  inventors: Localized;
  patentNumber: string;
  publicationNumber: string;
  /** 授權公告日（B 文獻）。 */
  grantDate?: string;
  /** 申請公佈日（A 文獻）；僅用於授權公告日尚未核實的已授權專利。 */
  applicationDate?: string;
  assignee: Localized;
  status: 'granted';
  url?: string;
}

/**
 * 已授權專利，按授權公告日倒序；授權公告日尚未核實的按申請公佈日排列。
 *
 * 來源：PolyU 機構庫 / 理大深圳研究院專利頁、CNIPA 專利全文、
 * 公開專利數據庫（Google Patents / PatentGuru / 天眼查等）。
 */
export const patents: Patent[] = [
  {
    id: 'cn115752447b',
    title: {
      zh: '針對行人連續軌跡的不確定性區域獲取方法及相關設備',
      en: 'Method and related equipment for acquiring the uncertainty region of continuous pedestrian trajectories',
    },
    inventors: {
      zh: '史文中、余躍',
      en: 'Wenzhong Shi, Yue Yu',
    },
    patentNumber: 'ZL202211344854.2',
    publicationNumber: 'CN115752447B',
    grantDate: '2025.07.18',
    assignee: {
      zh: '卓宇智能科技有限公司',
      en: 'Zhuoyu Intelligent Technology Co., Ltd.',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN115752447B/zh',
  },
  {
    id: 'cn115420291b',
    title: {
      zh: '一種大範圍室內場景下的多源融合定位方法及裝置',
      en: 'Multi-source fusion positioning method and device for large-scale indoor scenes',
    },
    inventors: {
      zh: '史文中、余躍',
      en: 'Wenzhong Shi, Yue Yu',
    },
    patentNumber: 'ZL202211040328.7',
    publicationNumber: 'CN115420291B',
    grantDate: '2025.03.14',
    assignee: {
      zh: '卓宇智能科技有限公司',
      en: 'Zhuoyu Intelligent Technology Co., Ltd.',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN115420291B/zh',
  },
  {
    id: 'cn114353787b',
    title: {
      zh: '一種多源融合定位方法',
      en: 'Multi-source fusion positioning method',
    },
    subtitle: {
      zh: '一種新型的 Wi-Fi 精密測距、指紋、微傳感器多源融合定位方法',
      en: 'A novel multi-source fusion positioning method integrating Wi-Fi ranging, fingerprinting, and micro-sensors',
    },
    inventors: {
      zh: '史文中、余躍',
      en: 'Wenzhong Shi, Yue Yu',
    },
    patentNumber: 'ZL202111482055.7',
    publicationNumber: 'CN114353787B',
    grantDate: '2024.05.10',
    assignee: {
      zh: '理大產學研基地（深圳）有限公司',
      en: 'PolyU Industry-Academia-Research Base (Shenzhen) Co., Ltd.',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN114353787B/zh',
  },
  {
    id: 'cn114383605b',
    title: {
      zh: '基於 MEMS 傳感器和稀疏地標點的室內定位及優化方法',
      en: 'Indoor positioning and optimization method based on MEMS sensors and sparse landmarks',
    },
    inventors: {
      zh: '史文中、余躍',
      en: 'Wenzhong Shi, Yue Yu',
    },
    patentNumber: 'ZL202111470294.0',
    publicationNumber: 'CN114383605B',
    grantDate: '2024.04.02',
    assignee: {
      zh: '理大產學研基地（深圳）有限公司',
      en: 'PolyU Industry-Academia-Research Base (Shenzhen) Co., Ltd.',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN114383605B/zh',
  },
  {
    id: 'cn113608249b',
    title: {
      zh: '一種室內外無縫定位及導航庫自構建方法',
      en: 'Indoor and outdoor seamless positioning and navigation library self-construction method',
    },
    inventors: {
      zh: '史文中、余躍',
      en: 'Wenzhong Shi, Yue Yu',
    },
    patentNumber: 'ZL202110805104.X',
    publicationNumber: 'CN113608249B',
    grantDate: '2024.01.12',
    assignee: {
      zh: '香港理工大學深圳研究院',
      en: 'PolyU Shenzhen Research Institute',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN113608249B/zh',
  },
  {
    id: 'cn115435782b',
    title: {
      zh: '一種多源信息約束下的抗干擾位置估計方法及裝置',
      en: 'Anti-interference position estimation method and device under multi-source information constraints',
    },
    inventors: {
      zh: '史文中、余躍',
      en: 'Wenzhong Shi, Yue Yu',
    },
    patentNumber: 'ZL202211047449.4',
    publicationNumber: 'CN115435782B',
    // 該專利已獲授權（B 文獻），但公開數據庫中授權公告日不一致，頁面保守顯示申請公佈日。
    applicationDate: '2022.12.06',
    assignee: {
      zh: '卓宇智能科技有限公司',
      en: 'Zhuoyu Intelligent Technology Co., Ltd.',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN115435782A/zh',
  },
  {
    id: 'cn112923922b',
    title: {
      zh: '一種計步和確定行人的位置信息的方法、系統及存儲介質',
      en: 'Method, system, and storage medium for counting steps and determining pedestrian position information',
    },
    inventors: {
      zh: '史文中、包勝、余躍',
      en: 'Wenzhong Shi, Sheng Bao, Yue Yu',
    },
    patentNumber: 'ZL202110241308.5',
    publicationNumber: 'CN112923922B',
    grantDate: '2022.01.25',
    assignee: {
      zh: '香港理工大學深圳研究院',
      en: 'PolyU Shenzhen Research Institute',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN112923922B/zh',
  },
  {
    id: 'cn112188405b',
    title: {
      zh: '一種基於智能手機的安全距離感知與追溯系統及方法',
      en: 'Smartphone-based safe-distance sensing and tracing system and method',
    },
    inventors: {
      zh: '陳鋭志、鄭星雨、吳德文、余躍、閆科',
      en: 'Ruizhi Chen, Xingyu Zheng, Dewen Wu, Yue Yu, Ke Yan',
    },
    patentNumber: 'ZL202011045749.X',
    publicationNumber: 'CN112188405B',
    grantDate: '2021.07.13',
    assignee: {
      zh: '武漢大學',
      en: 'Wuhan University',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN112188405B/zh',
  },
];
