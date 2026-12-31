import type { Lang } from './routing';

export type Localized = Record<Lang, string>;
export type DirectionId = 'ai' | 'physics' | 'trust';

export const lab = {
  name: {
    zh: '智能空间感知与导航',
    en: 'Intelligent Spatial Sensing and Navigation Group',
  },
  shortName: {
    zh: '智能空间感知与导航',
    en: 'STIN Group',
  },
  heroSubtitle: {
    zh: '专注城市级非暴露空间精准可信定位',
    en: 'Precise and trustworthy positioning in urban non-exposed spaces',
  },
  about: [
    {
      zh: '智能空间感知与导航（STIN Group）依托香港大学，专注城市级非暴露空间的精准可信定位。课题组围绕三大研究方向，融合人工智能、物理建模、多源感知与空间数据分析，构建从信号解译、协同定位到可信决策的完整研究链条。',
      en: 'Based at The University of Hong Kong, the Intelligent Spatial Sensing and Navigation Group (STIN Group) focuses on precise and trustworthy positioning in urban non-exposed spaces. Across three research directions, the group integrates artificial intelligence, physical modelling, multi-source sensing, and spatial data analytics to build a research pipeline from signal interpretation and collaborative localization to trustworthy decision-making.',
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
      zh: 'AI驱动下的众源众包信号智能解译定位',
      en: 'AI-Driven Intelligent Interpretation and Localization from Crowdsourced Signals',
    },
    description: {
      zh: '面向众源众包信号，利用人工智能方法完成信号特征解译、导航库构建与精准定位。',
      en: 'Turning crowdsourced and crowdsensing signals into interpretable features, navigation databases, and accurate location estimates with AI.',
    },
    image: '/assets/img/research-ai.webp',
    imageWidth: 1002,
    imageHeight: 545,
    imageAlt: {
      zh: 'AI驱动下的众源众包信号智能解译定位示意图',
      en: 'Diagram of AI-driven intelligent interpretation and localization from crowdsourced signals',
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
    image: '/assets/img/research-physics.webp',
    imageWidth: 2002,
    imageHeight: 952,
    imageAlt: {
      zh: '从 PDR/VDR 到 X-DR 的协同定位与智能导航示意图',
      en: 'Diagram of collaborative localization and intelligent navigation from PDR/VDR to X-DR',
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
    image: '/assets/img/research-trust.webp',
    imageWidth: 2068,
    imageHeight: 886,
    imageAlt: {
      zh: '物理模型与深度学习双驱动的轨迹误差与可信区间示意图',
      en: 'Diagram of a physics- and deep-learning dual-driven model showing trajectory error and a trustworthy interval',
    },
  },
];

export const principalInvestigator = {
  name: { zh: '余跃', en: 'Yue Yu' },
  role: { zh: '助理教授（研究）', en: 'Research Assistant Professor' },
  affiliation: {
    zh: '香港大学 城市规划及设计系',
    en: 'Department of Urban Planning and Design, The University of Hong Kong',
  },
  bio: [
    {
      zh: '余跃，男，武汉大学、香港理工大学双学位博士，现任香港大学城市规划及设计系助理教授（研究），硕/博士生导师，从事多模态泛在北斗智能融合定位及可信度评估前沿领域研究，先后在剑桥大学、伦敦大学学院担任访问研究员。',
      en: 'Yue Yu (male) holds dual Ph.D. degrees from Wuhan University and The Hong Kong Polytechnic University. He is currently a Research Assistant Professor in the Department of Urban Planning and Design at The University of Hong Kong and supervises master’s and doctoral students. His research focuses on multimodal ubiquitous BeiDou intelligent fusion positioning and trustworthiness assessment. He has served as a visiting researcher at the University of Cambridge and University College London.',
    },
    {
      zh: '主持/参与国家级、省部级科研项目10余项，发表国内外高水平学术论文百余篇，其中 2 篇入选 ESI 高被引论文；申请发明专利、软件著作权20余项。受聘《测绘学报》青年编委、JAG等若干领域内一区及Top期刊客座编辑和IEEE TMC等40余个顶级SCI期刊及会议审稿人。',
      en: 'He has led or participated in more than 10 national and provincial/ministerial research projects and has published more than 100 high-quality academic papers in China and abroad, including two ESI Highly Cited Papers. He has applied for more than 20 invention patents and software copyrights. He serves as a Young Editorial Board Member of Acta Geodaetica et Cartographica Sinica, a guest editor for several Q1 and top journals in the field such as JAG, and a reviewer for more than 40 leading SCI journals and conferences, including IEEE TMC.',
    },
    {
      zh: '带领团队多次获得国际导航定位比赛冠军，含2018/2020年IPIN室内定位比赛冠军，2024年IPIN人-车混合定位赛道 winner等。研究成果被包括美国麻省理工学院、牛津大学、芬兰大地所等国际顶尖机构引用和推荐。',
      en: 'He has led his team to multiple championship titles in international navigation and positioning competitions, including the IPIN indoor positioning competitions in 2018 and 2020 and the 2024 IPIN Human–Vehicle Hybrid Positioning Track. His research has been cited and recommended by leading international institutions, including the Massachusetts Institute of Technology, the University of Oxford, and the Finnish Geodetic Institute.',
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
        zh: '香港大学 城市规划及设计系',
        en: 'Department of Urban Planning and Design, The University of Hong Kong',
      },
      role: { zh: '助理教授（研究）', en: 'Research Assistant Professor' },
    },
    {
      period: { zh: '2023.04 — 2026.11', en: 'Apr 2023 — Nov 2026' },
      organisation: {
        zh: '香港理工大学 土地测量与地理空间科学系',
        en: 'Department of Land Surveying and Geospatial Science, The Hong Kong Polytechnic University',
      },
      role: { zh: '助理教授（研究）', en: 'Research Assistant Professor' },
    },
    {
      period: { zh: '2026.03 — 至今', en: 'Mar 2026 — Present' },
      organisation: {
        zh: '剑桥大学、伦敦大学学院',
        en: 'University of Cambridge; University College London',
      },
      role: { zh: '访问研究员（兼职）', en: 'Visiting Researcher (Part-time)' },
    },
    {
      period: { zh: '2020.09 — 2023.03', en: 'Sep 2020 — Mar 2023' },
      organisation: {
        zh: '香港理工大学 土地测量与地理空间科学系',
        en: 'Department of Land Surveying and Geospatial Science, The Hong Kong Polytechnic University',
      },
      role: {
        zh: '哲学博士，博士后研究员',
        en: 'Ph.D. and Postdoctoral Fellow',
      },
    },
    {
      period: { zh: '2018.09 — 2021.12', en: 'Sep 2018 — Dec 2021' },
      organisation: {
        zh: '武汉大学 测绘遥感信息工程全国重点实验室',
        en: 'Wuhan University, State Key Laboratory of Information Engineering in Surveying, Mapping and Remote Sensing',
      },
      role: {
        zh: '工学博士',
        en: 'Ph.D. in Engineering',
      },
    },
    {
      period: { zh: '2011.09 — 2018.06', en: 'Sep 2011 — Jun 2018' },
      organisation: {
        zh: '重庆邮电大学 电子科学与工程学院',
        en: 'Chongqing University of Posts and Telecommunications, School of Electronic Science and Engineering',
      },
      role: {
        zh: '学士 / 硕士',
        en: 'B.Eng. & M.Eng.',
      },
    },
  ],
} as const;
