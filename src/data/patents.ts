import type { Localized } from '../i18n/content';

export interface Patent {
  id: string;
  title: Localized;
  subtitle?: Localized;
  inventors: Localized;
  patentNumber: string;
  publicationNumber: string;
  /** 授权公告日（B 文献）。 */
  grantDate?: string;
  /** 申请公布日（A 文献）；仅用于授权公告日尚未核实的已授权专利。 */
  applicationDate?: string;
  assignee: Localized;
  status: 'granted';
  url?: string;
}

/**
 * 已授权专利，按授权公告日倒序；授权公告日尚未核实的按申请公布日排列。
 *
 * 来源：PolyU 机构库 / 理大深圳研究院专利页、CNIPA 专利全文、
 * 公开专利数据库（Google Patents / PatentGuru / 天眼查等）。
 */
export const patents: Patent[] = [
  {
    id: 'cn115752447b',
    title: {
      zh: '针对行人连续轨迹的不确定性区域获取方法及相关设备',
      en: 'Method and related equipment for acquiring the uncertainty region of continuous pedestrian trajectories',
    },
    inventors: {
      zh: '史文中、余跃',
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
      zh: '一种大范围室内场景下的多源融合定位方法及装置',
      en: 'Multi-source fusion positioning method and device for large-scale indoor scenes',
    },
    inventors: {
      zh: '史文中、余跃',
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
      zh: '一种多源融合定位方法',
      en: 'Multi-source fusion positioning method',
    },
    subtitle: {
      zh: '一种新型的 Wi-Fi 精密测距、指纹、微传感器多源融合定位方法',
      en: 'A novel multi-source fusion positioning method integrating Wi-Fi ranging, fingerprinting, and micro-sensors',
    },
    inventors: {
      zh: '史文中、余跃',
      en: 'Wenzhong Shi, Yue Yu',
    },
    patentNumber: 'ZL202111482055.7',
    publicationNumber: 'CN114353787B',
    grantDate: '2024.05.10',
    assignee: {
      zh: '理大产学研基地（深圳）有限公司',
      en: 'PolyU Industry-Academia-Research Base (Shenzhen) Co., Ltd.',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN114353787B/zh',
  },
  {
    id: 'cn114383605b',
    title: {
      zh: '基于 MEMS 传感器和稀疏地标点的室内定位及优化方法',
      en: 'Indoor positioning and optimization method based on MEMS sensors and sparse landmarks',
    },
    inventors: {
      zh: '史文中、余跃',
      en: 'Wenzhong Shi, Yue Yu',
    },
    patentNumber: 'ZL202111470294.0',
    publicationNumber: 'CN114383605B',
    grantDate: '2024.04.02',
    assignee: {
      zh: '理大产学研基地（深圳）有限公司',
      en: 'PolyU Industry-Academia-Research Base (Shenzhen) Co., Ltd.',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN114383605B/zh',
  },
  {
    id: 'cn113608249b',
    title: {
      zh: '一种室内外无缝定位及导航库自构建方法',
      en: 'Indoor and outdoor seamless positioning and navigation library self-construction method',
    },
    inventors: {
      zh: '史文中、余跃',
      en: 'Wenzhong Shi, Yue Yu',
    },
    patentNumber: 'ZL202110805104.X',
    publicationNumber: 'CN113608249B',
    grantDate: '2024.01.12',
    assignee: {
      zh: '香港理工大学深圳研究院',
      en: 'PolyU Shenzhen Research Institute',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN113608249B/zh',
  },
  {
    id: 'cn115435782b',
    title: {
      zh: '一种多源信息约束下的抗干扰位置估计方法及装置',
      en: 'Anti-interference position estimation method and device under multi-source information constraints',
    },
    inventors: {
      zh: '史文中、余跃',
      en: 'Wenzhong Shi, Yue Yu',
    },
    patentNumber: 'ZL202211047449.4',
    publicationNumber: 'CN115435782B',
    // 该专利已获授权（B 文献），但公开数据库中授权公告日不一致，页面保守显示申请公布日。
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
      zh: '一种计步和确定行人的位置信息的方法、系统及存储介质',
      en: 'Method, system, and storage medium for counting steps and determining pedestrian position information',
    },
    inventors: {
      zh: '史文中、包胜、余跃',
      en: 'Wenzhong Shi, Sheng Bao, Yue Yu',
    },
    patentNumber: 'ZL202110241308.5',
    publicationNumber: 'CN112923922B',
    grantDate: '2022.01.25',
    assignee: {
      zh: '香港理工大学深圳研究院',
      en: 'PolyU Shenzhen Research Institute',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN112923922B/zh',
  },
  {
    id: 'cn112188405b',
    title: {
      zh: '一种基于智能手机的安全距离感知与追溯系统及方法',
      en: 'Smartphone-based safe-distance sensing and tracing system and method',
    },
    inventors: {
      zh: '陈锐志、郑星雨、吴德文、余跃、闫科',
      en: 'Ruizhi Chen, Xingyu Zheng, Dewen Wu, Yue Yu, Ke Yan',
    },
    patentNumber: 'ZL202011045749.X',
    publicationNumber: 'CN112188405B',
    grantDate: '2021.07.13',
    assignee: {
      zh: '武汉大学',
      en: 'Wuhan University',
    },
    status: 'granted',
    url: 'https://patents.google.com/patent/CN112188405B/zh',
  },
];
