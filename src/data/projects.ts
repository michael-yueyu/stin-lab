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

/** 團隊科研項目。修改/新增項目時，直接編輯本數組。 */
export const projects: Project[] = [
  {
    id: 'rgc-grf-trajectory-uncertainty',
    direction: 'trust',
    title: {
      zh: '物理與數據雙驅動的時空人類軌跡不確定性建模',
      en: 'Physical and Data Dual-driven Approach for Modeling Uncertainty of Spatial-temporal Human Trajectory',
    },
    funder: {
      zh: '香港研資局優配研究金（面上）',
      en: 'RGC General Research Fund (GRF)',
    },
    grantId: 'P0057164',
    period: '2026.01 — 2028.12',
    amount: { zh: '87.7 萬港幣', en: 'HK$877,000' },
    status: 'active',
    role: 'pi',
  },
  {
    id: 'smart-route-planning-system',
    direction: 'physics',
    title: {
      zh: '智能路線規劃系統',
      en: 'Smart Route Planning System',
    },
    funder: {
      zh: '香港運輸署重點項目',
      en: 'Key Project of the Hong Kong Transport Department',
    },
    grantId: 'P0049871',
    period: '2025.12 — 2027.08',
    amount: { zh: '353.6 萬港幣', en: 'HK$3,536,000' },
    status: 'active',
    role: 'pi',
  },
  {
    id: 'huawei-crowdsourced-floor-recognition',
    direction: 'ai',
    title: {
      zh: '低密眾包樓棟樓層識別技術',
      en: 'Low-Density Crowdsourced Building and Floor Recognition Technology',
    },
    funder: {
      zh: '華為青年學者合作項目',
      en: 'Huawei Young Scholar Collaboration Program',
    },
    grantId: 'P0054568',
    period: '2025.03 — 2027.03',
    amount: { zh: '163 萬港幣', en: 'HK$1,630,000' },
    status: 'completed',
    role: 'pi',
  },
  {
    id: 'nsfc-heterogeneous-crowdsourced-signal-localization',
    direction: 'ai',
    title: {
      zh: '非暴露空間眾源異構信號智能解譯定位方法研究',
      en: 'Research on Intelligent Interpretation and Localization Methods for Heterogeneous Crowdsourced Signals in Non-Exposed Spaces',
    },
    funder: {
      zh: '國家自然科學基金',
      en: 'National Natural Science Foundation of China',
    },
    grantId: '42604065',
    period: '2027.01 — 2029.12',
    amount: { zh: '30.00 萬元人民幣', en: 'RMB 300,000' },
    status: 'active',
    role: 'pi',
  },
  {
    id: 'sgcc-beidou-air-ground-inspection-robot',
    direction: 'physics',
    title: {
      zh: '基於泛在北斗技術的地空兩棲電力巡檢機器人設計研究',
      en: 'Design and Research of Air–Ground Amphibious Power Inspection Robots Based on Ubiquitous BeiDou Technology',
    },
    funder: {
      zh: '國家電網有限公司',
      en: 'State Grid Corporation of China',
    },
    grantId: '2026121801X',
    period: '2026.03 — 2027.03',
    amount: { zh: '40 萬元人民幣', en: 'RMB 400,000' },
    status: 'active',
    role: 'pi',
  },
  {
    id: 'polyu-rap-hybrid-wireless-acoustic',
    direction: 'physics',
    title: {
      zh: '混合無線-聲學定位理論與關鍵技術研究',
      en: 'Research on Theories and Key Technologies for Hybrid Wireless-Acoustic Positioning',
    },
    funder: {
      zh: '香港理工大學研究助理教授啓動金（UGC）',
      en: 'PolyU Research Assistant Professor Start-up Fund (UGC)',
    },
    grantId: 'P0045937',
    period: '2023.05 — 2025.03',
    amount: { zh: '25 萬港幣', en: 'HK$250,000' },
    status: 'completed',
    role: 'pi',
  },
  {
    id: 'skl-wifi-acoustic-indoor-localization',
    direction: 'physics',
    title: {
      zh: '大規模複雜室內場景下的 Wi-Fi / 音頻混合定位',
      en: 'Wi-Fi/Acoustic Hybrid Localization in Large-Scale Complex Indoor Environments',
    },
    funder: {
      zh: '測繪遙感信息工程國家重點實驗室開放基金',
      en: 'Open Fund of the State Key Laboratory of Information Engineering in Surveying, Mapping and Remote Sensing',
    },
    grantId: '23P04',
    period: '2024.01 — 2025.12',
    amount: { zh: '5 萬元人民幣', en: 'RMB 50,000' },
    status: 'completed',
    role: 'pi',
  },
  {
    id: 'itf-covid-decision-support-platform',
    direction: 'trust',
    title: {
      zh: 'COVID-19 疫情控制與決策平台',
      en: 'A Decision-Support Platform for COVID-19 Pandemic Control',
    },
    funder: {
      zh: '香港 ITF 研究人才庫支持基金',
      en: 'Hong Kong ITF Research Talent Hub Support Fund',
    },
    period: '2022.02 — 2023.12',
    amount: { zh: '72.8 萬港幣', en: 'HK$728,000' },
    status: 'completed',
    role: 'pi',
  },
  {
    id: 'enterprise-spatial-data-fusion',
    direction: 'trust',
    title: {
      zh: '時空數據融合與軌跡建模',
      en: 'Spatial Data Fusion and Trajectory Modelling',
    },
    funder: {
      zh: '香港企業合作項目',
      en: 'Hong Kong Enterprise Collaboration Project',
    },
    period: '2023.01 — 2023.12',
    amount: { zh: '12 萬港幣', en: 'HK$120,000' },
    status: 'completed',
    role: 'coPi',
  },
];
