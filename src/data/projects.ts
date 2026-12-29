import type { DirectionId, Localized } from '../i18n/content';

export type ProjectStatus = 'active' | 'completed';
export type ProjectRole = 'pi' | 'coPi';

export interface Project {
  id: string;
  direction: DirectionId;
  title: Localized;
  funder: Localized;
  grantId?: string;
  period: string;
  amount: Localized;
  status: ProjectStatus;
  role: ProjectRole;
}

/** 课题组科研项目。修改/新增项目时，直接编辑本数组。 */
export const projects: Project[] = [
  {
    id: 'rgc-grf-trajectory-uncertainty',
    direction: 'trust',
    title: {
      zh: '物理与数据双驱动的时空人类轨迹不确定性建模',
      en: 'Physical and Data Dual-driven Approach for Modeling Uncertainty of Spatial-temporal Human Trajectory',
    },
    funder: {
      zh: '香港研资局优配研究金（面上）',
      en: 'RGC General Research Fund (GRF)',
    },
    grantId: 'P0057164',
    period: '2026.01 — 2028.12',
    amount: { zh: '87.7 万港币', en: 'HK$877,000' },
    status: 'active',
    role: 'pi',
  },
  {
    id: 'smart-route-planning-system',
    direction: 'physics',
    title: {
      zh: '智能路线规划系统',
      en: 'Smart Route Planning System',
    },
    funder: {
      zh: '香港运输署重点项目',
      en: 'Key Project of the Hong Kong Transport Department',
    },
    grantId: 'P0049871',
    period: '2025.12 — 2027.08',
    amount: { zh: '353.6 万港币', en: 'HK$3,536,000' },
    status: 'active',
    role: 'pi',
  },
  {
    id: 'huawei-crowdsourced-floor-recognition',
    direction: 'ai',
    title: {
      zh: '低密众包楼栋楼层识别技术',
      en: 'Low-Density Crowdsourced Building and Floor Recognition Technology',
    },
    funder: {
      zh: '华为青年学者合作项目',
      en: 'Huawei Young Scholar Collaboration Program',
    },
    grantId: 'P0054568',
    period: '2025.03 — 2027.03',
    amount: { zh: '163 万港币', en: 'HK$1,630,000' },
    status: 'completed',
    role: 'pi',
  },
  {
    id: 'nsfc-heterogeneous-crowdsourced-signal-localization',
    direction: 'ai',
    title: {
      zh: '非暴露空间众源异构信号智能解译定位方法研究',
      en: 'Research on Intelligent Interpretation and Localization Methods for Heterogeneous Crowdsourced Signals in Non-Exposed Spaces',
    },
    funder: {
      zh: '国家自然科学基金',
      en: 'National Natural Science Foundation of China',
    },
    grantId: '42604065',
    period: '2027.01 — 2029.12',
    amount: { zh: '30.00 万元人民币', en: 'RMB 300,000' },
    status: 'active',
    role: 'pi',
  },
  {
    id: 'sgcc-beidou-air-ground-inspection-robot',
    direction: 'physics',
    title: {
      zh: '基于泛在北斗技术的地空两栖电力巡检机器人设计研究',
      en: 'Design and Research of Air–Ground Amphibious Power Inspection Robots Based on Ubiquitous BeiDou Technology',
    },
    funder: {
      zh: '国家电网有限公司',
      en: 'State Grid Corporation of China',
    },
    grantId: '2026121801X',
    period: '2026.03 — 2027.03',
    amount: { zh: '40 万元人民币', en: 'RMB 400,000' },
    status: 'active',
    role: 'pi',
  },
  {
    id: 'polyu-rap-hybrid-wireless-acoustic',
    direction: 'physics',
    title: {
      zh: '混合无线-声学定位理论与关键技术研究',
      en: 'Research on Theories and Key Technologies for Hybrid Wireless-Acoustic Positioning',
    },
    funder: {
      zh: '香港理工大学研究助理教授启动金（UGC）',
      en: 'PolyU Research Assistant Professor Start-up Fund (UGC)',
    },
    grantId: 'P0045937',
    period: '2023.05 — 2025.03',
    amount: { zh: '25 万港币', en: 'HK$250,000' },
    status: 'completed',
    role: 'pi',
  },
  {
    id: 'skl-wifi-acoustic-indoor-localization',
    direction: 'physics',
    title: {
      zh: '大规模复杂室内场景下的 Wi-Fi / 音频混合定位',
      en: 'Wi-Fi/Acoustic Hybrid Localization in Large-Scale Complex Indoor Environments',
    },
    funder: {
      zh: '测绘遥感信息工程国家重点实验室开放基金',
      en: 'Open Fund of the State Key Laboratory of Information Engineering in Surveying, Mapping and Remote Sensing',
    },
    grantId: '23P04',
    period: '2024.01 — 2025.12',
    amount: { zh: '5 万元人民币', en: 'RMB 50,000' },
    status: 'completed',
    role: 'pi',
  },
  {
    id: 'itf-covid-decision-support-platform',
    direction: 'trust',
    title: {
      zh: 'COVID-19 疫情控制与决策平台',
      en: 'A Decision-Support Platform for COVID-19 Pandemic Control',
    },
    funder: {
      zh: '香港 ITF 研究人才库支持基金',
      en: 'Hong Kong ITF Research Talent Hub Support Fund',
    },
    period: '2022.02 — 2023.12',
    amount: { zh: '72.8 万港币', en: 'HK$728,000' },
    status: 'completed',
    role: 'pi',
  },
  {
    id: 'enterprise-spatial-data-fusion',
    direction: 'trust',
    title: {
      zh: '时空数据融合与轨迹建模',
      en: 'Spatial Data Fusion and Trajectory Modelling',
    },
    funder: {
      zh: '香港企业合作项目',
      en: 'Hong Kong Enterprise Collaboration Project',
    },
    period: '2023.01 — 2023.12',
    amount: { zh: '12 万港币', en: 'HK$120,000' },
    status: 'completed',
    role: 'coPi',
  },
];
