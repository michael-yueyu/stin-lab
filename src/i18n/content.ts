import type { Lang } from './routing';

export type Localized = Record<Lang, string>;
export type DirectionId = 'ai' | 'physics' | 'trust';

export const lab = {
  name: {
    zh: '智能空間感知與導航工作室',
    en: 'Intelligent Spatial Sensing and Navigation Studio',
  },
  shortName: {
    zh: '智能空間感知與導航工作室',
    en: 'STIN Studio',
  },
  heroSubtitle: {
    zh: '專注城市級非暴露空間精準可信定位',
    en: 'Precise and trustworthy positioning in urban non-exposed spaces',
  },
  about: [
    {
      zh: '智能空間感知與導航工作室（STIN Studio）依託香港大學，專注城市級非暴露空間的精準可信定位。工作室圍繞三大研究方向，融合人工智能、物理建模、多源感知與空間數據分析，構建從信號解譯、協同定位到可信決策的完整研究鏈條。',
      en: 'Based at The University of Hong Kong, the Intelligent Spatial Sensing and Navigation Studio (STIN Studio) focuses on precise and trustworthy positioning in urban non-exposed spaces. Across three research directions, the studio integrates artificial intelligence, physical modelling, multi-source sensing, and spatial data analytics to build a research pipeline from signal interpretation and collaborative localization to trustworthy decision-making.',
    },
  ],
} as const;

export interface ResearchDirection {
  id: DirectionId;
  number: string;
  title: Localized;
  description: Localized;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: Localized;
}

export const directions: ResearchDirection[] = [
  {
    id: 'ai',
    number: '01',
    title: {
      zh: 'AI驅動下的眾源眾包信號智能解譯定位',
      en: 'AI-Driven Intelligent Interpretation and Localization from Crowdsourced Signals',
    },
    description: {
      zh: '面向眾源眾包信號，利用人工智能方法完成信號特徵解譯、導航庫構建與精準定位。',
      en: 'Turning crowdsourced and crowdsensing signals into interpretable features, navigation databases, and accurate location estimates with AI.',
    },
    image: '/assets/img/research-ai.webp',
    imageWidth: 1002,
    imageHeight: 545,
    imageAlt: {
      zh: 'AI驅動下的眾源眾包信號智能解譯定位示意圖',
      en: 'Diagram of AI-driven intelligent interpretation and localization from crowdsourced signals',
    },
  },
  {
    id: 'physics',
    number: '02',
    title: {
      zh: '物理-AI雙驅動的自主協同定位與空間探索',
      en: 'Physics–AI Dual-Driven Collaborative Localization and Spatial Exploration',
    },
    description: {
      zh: '融合物理模型與人工智能，研究多源自主協同定位、連續導航與未知空間探索。',
      en: 'Fusing physical models with AI for multi-source collaborative localization, continuous navigation, and exploration of unknown spaces.',
    },
    image: '/assets/img/research-physics.webp',
    imageWidth: 2002,
    imageHeight: 952,
    imageAlt: {
      zh: '從 PDR/VDR 到 X-DR 的協同定位與智能導航示意圖',
      en: 'Diagram of collaborative localization and intelligent navigation from PDR/VDR to X-DR',
    },
  },
  {
    id: 'trust',
    number: '03',
    title: {
      zh: '空間數據可信度建模與不確定性分析',
      en: 'Spatial Data Trustworthiness Modeling and Uncertainty Analysis',
    },
    description: {
      zh: '研究時空軌跡與空間數據的質量評估、不確定性建模和可信決策，讓定位與空間智能可靠可用。',
      en: 'Modeling the quality, uncertainty, and trustworthiness of spatial and trajectory data for reliable positioning and spatial intelligence.',
    },
    image: '/assets/img/research-trust.webp',
    imageWidth: 2068,
    imageHeight: 886,
    imageAlt: {
      zh: '物理模型與深度學習雙驅動的軌跡誤差與可信區間示意圖',
      en: 'Diagram of a physics- and deep-learning dual-driven model showing trajectory error and a trustworthy interval',
    },
  },
];

export const principalInvestigator = {
  name: { zh: '余躍', en: 'Yue Yu' },
  role: { zh: '助理教授（研究）', en: 'Research Assistant Professor' },
  affiliation: {
    zh: '香港大學 城市規劃及設計系',
    en: 'Department of Urban Planning and Design, The University of Hong Kong',
  },
  bio: [
    {
      zh: '余躍，男，武漢大學、香港理工大學雙學位博士，現任香港大學城市規劃及設計系助理教授（研究），碩/博士生導師，從事多模態泛在北斗智能融合定位及可信度評估前沿領域研究，先後在劍橋大學、倫敦大學學院擔任訪問研究員。',
      en: 'Yue Yu (male) holds dual Ph.D. degrees from Wuhan University and The Hong Kong Polytechnic University. He is currently a Research Assistant Professor in the Department of Urban Planning and Design at The University of Hong Kong and supervises master’s and doctoral students. His research focuses on multimodal ubiquitous BeiDou intelligent fusion positioning and trustworthiness assessment. He has served as a visiting researcher at the University of Cambridge and University College London.',
    },
    {
      zh: '主持/參與國家級、省部級科研項目10餘項，發表國內外高水平學術論文百餘篇，其中 2 篇入選 ESI 高被引論文；申請發明專利、軟件著作權20餘項。受聘《測繪學報》青年編委、JAG等若干領域內一區及Top期刊客座編輯和IEEE TMC等40餘個頂級SCI期刊及會議審稿人。',
      en: 'He has led or participated in more than 10 national and provincial/ministerial research projects and has published more than 100 high-quality academic papers in China and abroad, including two ESI Highly Cited Papers. He has applied for more than 20 invention patents and software copyrights. He serves as a Young Editorial Board Member of Acta Geodaetica et Cartographica Sinica, a guest editor for several Q1 and top journals in the field such as JAG, and a reviewer for more than 40 leading SCI journals and conferences, including IEEE TMC.',
    },
    {
      zh: '帶領團隊多次獲得國際導航定位比賽冠軍，含2018/2020年IPIN室內定位比賽冠軍，2024年IPIN人-車混合定位賽道 winner等。研究成果被包括美國麻省理工學院、牛津大學、芬蘭大地所等國際頂尖機構引用和推薦。',
      en: 'He has led his team to multiple championship titles in international navigation and positioning competitions, including the IPIN indoor positioning competitions in 2018 and 2020 and the 2024 IPIN Human–Vehicle Hybrid Positioning Track. His research has been cited and recommended by leading international institutions, including the Massachusetts Institute of Technology, the University of Oxford, and the Finnish Geodetic Institute.',
    },
  ],
  interests: [
    { zh: '城市智能導航', en: 'Urban Intelligent Navigation' },
    { zh: '無縫定位與導航', en: 'Seamless Positioning and Navigation' },
    { zh: '移動測量', en: 'Mobile Mapping' },
    { zh: '地理空間數據分析', en: 'Geospatial Data Analytics' },
  ],
  timeline: [
    {
      period: { zh: '2026.12 — 至今', en: 'Dec 2026 — Present' },
      organisation: {
        zh: '香港大學 城市規劃及設計系',
        en: 'Department of Urban Planning and Design, The University of Hong Kong',
      },
      role: { zh: '助理教授（研究）', en: 'Research Assistant Professor' },
    },
    {
      period: { zh: '2023.04 — 2026.11', en: 'Apr 2023 — Nov 2026' },
      organisation: {
        zh: '香港理工大學 土地測量與地理空間科學系',
        en: 'Department of Land Surveying and Geospatial Science, The Hong Kong Polytechnic University',
      },
      role: { zh: '助理教授（研究）', en: 'Research Assistant Professor' },
    },
    {
      period: { zh: '2026.03 — 至今', en: 'Mar 2026 — Present' },
      organisation: {
        zh: '劍橋大學、倫敦大學學院',
        en: 'University of Cambridge; University College London',
      },
      role: { zh: '訪問研究員（兼職）', en: 'Visiting Researcher (Part-time)' },
    },
    {
      period: { zh: '2020.09 — 2023.03', en: 'Sep 2020 — Mar 2023' },
      organisation: {
        zh: '香港理工大學 土地測量與地理空間科學系',
        en: 'Department of Land Surveying and Geospatial Science, The Hong Kong Polytechnic University',
      },
      role: {
        zh: '哲學博士，博士後研究員',
        en: 'Ph.D. and Postdoctoral Fellow',
      },
    },
    {
      period: { zh: '2018.09 — 2021.12', en: 'Sep 2018 — Dec 2021' },
      organisation: {
        zh: '武漢大學 測繪遙感信息工程全國重點實驗室',
        en: 'Wuhan University, State Key Laboratory of Information Engineering in Surveying, Mapping and Remote Sensing',
      },
      role: {
        zh: '工學博士',
        en: 'Ph.D. in Engineering',
      },
    },
    {
      period: { zh: '2011.09 — 2018.06', en: 'Sep 2011 — Jun 2018' },
      organisation: {
        zh: '重慶郵電大學 電子科學與工程學院',
        en: 'Chongqing University of Posts and Telecommunications, School of Electronic Science and Engineering',
      },
      role: {
        zh: '學士 / 碩士',
        en: 'B.Eng. & M.Eng.',
      },
    },
  ],
} as const;
