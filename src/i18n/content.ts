import type { Lang } from './routing';

export type Localized = Record<Lang, string>;
export type DirectionId = 'ai' | 'physics' | 'trust';

export const lab = {
  name: {
    zh: '时空智能感知与导航实验室',
    en: 'Spatiotemporal Intelligence, Sensing and Navigation Lab',
  },
  shortName: {
    zh: '时空智能感知与导航实验室',
    en: 'STIN Lab',
  },
  heroSubtitle: {
    zh: '专注城市级非暴露空间精准可信定位',
    en: 'Precise and trustworthy positioning in urban non-exposed spaces',
  },
  about: [
    {
      zh: '时空智能感知与导航实验室（STIN Lab）依托香港大学，专注城市级非暴露空间的精准可信定位。实验室围绕三大研究方向，融合人工智能、物理建模、多源感知与空间数据分析，构建从信号解译、协同定位到可信决策的完整研究链条。',
      en: 'Based at The University of Hong Kong, the Spatiotemporal Intelligence, Sensing and Navigation Lab (STIN Lab) focuses on precise and trustworthy positioning in urban non-exposed spaces. Across three research directions, the lab integrates artificial intelligence, physical modelling, multi-source sensing, and spatial data analytics to build a research pipeline from signal interpretation and collaborative localization to trustworthy decision-making.',
    },
  ],
} as const;

export interface ResearchDirection {
  id: DirectionId;
  number: string;
  title: Localized;
  description: Localized;
  image: string;
  imageAlt: Localized;
}

export const directions: ResearchDirection[] = [
  {
    id: 'ai',
    number: '01',
    title: {
      zh: 'AI驱动下的众源众包信号智能解译定位',
      en: 'AI-Driven Intelligent Interpretation and Localization from Crowdsourced Signals',
    },
    description: {
      zh: '面向众源众包信号，利用人工智能方法完成信号特征解译、指纹建库与精准定位。',
      en: 'Turning crowdsourced and crowdsensing signals into interpretable features, navigation databases, and accurate location estimates with AI.',
    },
    image: '/assets/img/direction-ai.webp',
    imageAlt: {
      zh: '众源信号与声学感知示意图',
      en: 'Signal and acoustic sensing illustration',
    },
  },
  {
    id: 'physics',
    number: '02',
    title: {
      zh: '物理-AI双驱动的自主协同定位与空间探索',
      en: 'Physics–AI Dual-Driven Collaborative Localization and Spatial Exploration',
    },
    description: {
      zh: '融合物理模型与人工智能，研究多源自主协同定位、连续导航与未知空间探索。',
      en: 'Fusing physical models with AI for multi-source collaborative localization, continuous navigation, and exploration of unknown spaces.',
    },
    image: '/assets/img/direction-physics.webp',
    imageAlt: {
      zh: '路径规划与空间探索示意图',
      en: 'Path planning and spatial exploration illustration',
    },
  },
  {
    id: 'trust',
    number: '03',
    title: {
      zh: '空间数据可信度建模与不确定性分析',
      en: 'Spatial Data Trustworthiness Modeling and Uncertainty Analysis',
    },
    description: {
      zh: '研究时空轨迹与空间数据的质量评估、不确定性建模和可信决策，让定位与空间智能可靠可用。',
      en: 'Modeling the quality, uncertainty, and trustworthiness of spatial and trajectory data for reliable positioning and spatial intelligence.',
    },
    image: '/assets/img/direction-trust.webp',
    imageAlt: {
      zh: '空间数据分析示意图',
      en: 'Spatial data analytics illustration',
    },
  },
];

export const principalInvestigator = {
  name: { zh: '余跃', en: 'Yue Yu' },
  role: { zh: '助理教授', en: 'Assistant Professor' },
  affiliation: {
    zh: '香港大学 城市规划与设计系',
    en: 'Department of Urban Planning and Design, The University of Hong Kong',
  },
  bio: [
    {
      zh: '余跃，香港大学城市规划与设计系助理教授，分别于武汉大学和香港理工大学获得博士学位。研究方向涵盖城市智能导航、无缝定位与导航、移动测量和地理空间数据分析，致力于推动城市级非暴露空间中的精准可信定位。',
      en: 'Yue Yu is an Assistant Professor in the Department of Urban Planning and Design at The University of Hong Kong. He received his Ph.D. degrees from Wuhan University and The Hong Kong Polytechnic University. His research spans urban intelligent navigation, seamless positioning and navigation, mobile mapping, and geospatial data analytics, with a focus on precise and trustworthy positioning in urban non-exposed spaces.',
    },
    {
      zh: '他在室内定位、众源信号智能解译与多源融合导航等方向发表论文 90 余篇，其中 2 篇入选 ESI 高被引论文；曾作为团队成员获 2018 年和 2020 年 IPIN 国际室内定位竞赛冠军，并获武汉大学 2021 年优秀博士学位论文提名。',
      en: 'He has published more than 90 papers on indoor positioning, crowdsourced signal intelligence, and multi-source navigation, including two ESI Highly Cited Papers. He was a member of the winning teams at the IPIN International Indoor Positioning Competition in 2018 and 2020, and was nominated for the Excellent Ph.D. Dissertation Award at Wuhan University in 2021.',
    },
  ],
  interests: [
    { zh: '城市智能导航', en: 'Urban Intelligent Navigation' },
    { zh: '无缝定位与导航', en: 'Seamless Positioning and Navigation' },
    { zh: '移动测量', en: 'Mobile Mapping' },
    { zh: '地理空间数据分析', en: 'Geospatial Data Analytics' },
  ],
  timeline: [
    {
      period: { zh: '2026.12 — 至今', en: 'Dec 2026 — Present' },
      organisation: {
        zh: '香港大学 城市规划与设计系',
        en: 'Department of Urban Planning and Design, The University of Hong Kong',
      },
      role: { zh: '助理教授', en: 'Assistant Professor' },
    },
    {
      period: { zh: '2023.04 — 2026.11', en: 'Apr 2023 — Nov 2026' },
      organisation: { zh: '香港理工大学', en: 'The Hong Kong Polytechnic University' },
      role: { zh: '助理教授（研究）', en: 'Assistant Professor (Research)' },
    },
    {
      period: { zh: '2026.03 — 2026.09', en: 'Mar 2026 — Sep 2026' },
      organisation: { zh: '伦敦大学学院', en: 'University College London' },
      role: { zh: '访问研究员（兼职）', en: 'Visiting Research Fellow (Part-time)' },
    },
    {
      period: { zh: '2022.03 — 2023.03', en: 'Mar 2022 — Mar 2023' },
      organisation: { zh: '香港理工大学', en: 'The Hong Kong Polytechnic University' },
      role: { zh: '博士后研究员', en: 'Postdoctoral Fellow' },
    },
    {
      period: { zh: '2018.09 — 2023.01', en: 'Sep 2018 — Jan 2023' },
      organisation: { zh: '香港理工大学', en: 'The Hong Kong Polytechnic University' },
      role: {
        zh: '哲学博士 · 土地测量及地理资讯学系',
        en: 'Ph.D. · Land Surveying and Geo-Informatics',
      },
    },
    {
      period: { zh: '2018.09 — 2021.12', en: 'Sep 2018 — Dec 2021' },
      organisation: { zh: '武汉大学', en: 'Wuhan University' },
      role: {
        zh: '工学博士 · 测绘遥感信息工程全国重点实验室',
        en: 'Ph.D. in Engineering · State Key Laboratory of Information Engineering in Surveying, Mapping and Remote Sensing',
      },
    },
    {
      period: { zh: '2015.09 — 2018.06', en: 'Sep 2015 — Jun 2018' },
      organisation: {
        zh: '重庆邮电大学',
        en: 'Chongqing University of Posts and Telecommunications',
      },
      role: {
        zh: '学士 / 硕士 · 电子科学与工程学院',
        en: 'B.Eng. & M.Eng. · School of Electronic Science and Engineering',
      },
    },
  ],
} as const;
