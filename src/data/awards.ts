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

/**
 * 获奖与荣誉。
 *
 * 2023 年以来的条目依据课题组提供的证书整理；UPINLBS 2025 条目目前依据
 * 课题组提供的奖项名称收录，证书图片尚未收到，暂不填写论文题名与作者。
 */
export const awards: Award[] = [
  {
    id: 'upinlbs-2025-best-paper',
    year: '2025',
    date: '2025.12',
    category: 'honor',
    title: {
      zh: '2025 UPINLBS 国际会议最佳论文奖',
      en: 'Best Paper Award, UPINLBS 2025',
    },
    issuer: {
      zh: '第九届普适定位、室内导航与基于位置服务国际会议（UPINLBS 2025）',
      en: 'The 9th International Conference on Ubiquitous Positioning, Indoor Navigation and Location-Based Services (UPINLBS 2025)',
    },
  },
  {
    id: 'postdoc-2025-gold',
    year: '2025',
    date: '2025.10',
    category: 'competition',
    title: {
      zh: '第三届全国博士后创新创业大赛海外境外（“一带一路”）赛金奖',
      en: 'Gold Award, Overseas (Belt and Road) Track, The 3rd China Postdoctoral Innovation and Entrepreneurship Competition',
    },
    issuer: {
      zh: '中华人民共和国人力资源和社会保障部、全国博士后管理委员会',
      en: 'Ministry of Human Resources and Social Security of the People’s Republic of China; National Postdoctoral Management Committee',
    },
    detail: {
      zh: '项目：寻途科技-室内外高精度实时定位系统项目；团队成员：杨先圣、余跃、包胜、罗亚荣、黄天明、周嘉升、姜家乐、张昊。',
      en: 'Project: Xuntu Technology — High-Precision Real-Time Indoor and Outdoor Positioning System Project; team members: Yang Xiansheng, Yue Yu, Bao Sheng, Luo Yarong, Huang Tianming, Zhou Jiasheng, Jiang Jiale, and Zhang Hao.',
    },
  },
  {
    id: 'gscs-icui-2025-best-conference-paper',
    year: '2025',
    date: '2025.08',
    category: 'honor',
    title: {
      zh: '2025年全球智慧城市峰会暨第四届国际城市信息学大会最佳会议论文奖（Merit Award）',
      en: 'Best Conference Paper Award (Merit Award), GSCS & ICUI 2025',
    },
    issuer: {
      zh: '国际城市信息学会（ISUI）',
      en: 'International Society for Urban Informatics (ISUI)',
    },
    detail: {
      zh: '获奖论文：An Enhanced Indoor Positioning Framework using IMU Array and Barometer；作者：Chaoliang Wang、Tao Feng、Feifan Lin、Shiyu Bai、Shiliang Wang、Yue Yu；会议日期：2025年8月5–8日。',
      en: 'Paper: An Enhanced Indoor Positioning Framework using IMU Array and Barometer; authors: Chaoliang Wang, Tao Feng, Feifan Lin, Shiyu Bai, Shiliang Wang, and Yue Yu; conference dates: 5–8 August 2025.',
    },
  },
  {
    id: 'ipin-2024-winner',
    year: '2024',
    date: '2024.10',
    category: 'competition',
    title: {
      zh: 'IPIN 2024 国际室内定位竞赛人车混合赛道（Track 6）冠军',
      en: 'Winner, IPIN 2024 Indoor Positioning Competition — Human–Vehicle Hybrid Track (Track 6)',
    },
    issuer: {
      zh: 'IPIN 2024 国际室内定位与室内导航会议',
      en: 'IPIN 2024 International Conference on Indoor Positioning and Indoor Navigation',
    },
    detail: {
      zh: '第十一届 IPIN 竞赛；City Navigators 队；Track 6: Smartphone on vehicle (offsite with onsite survey)。',
      en: '11th IPIN Competition; City Navigators team; Track 6: Smartphone on vehicle (offsite with onsite survey).',
    },
  },
  {
    id: 'isprs-2023-best-workshop-paper',
    year: '2023',
    date: '2023.09',
    category: 'honor',
    title: {
      zh: 'ISPRS Geospatial Week 2023 最佳研讨会论文奖（ISSDQ 2023 Workshop）',
      en: 'Best Workshop Paper Award, ISPRS Geospatial Week 2023 (ISSDQ 2023 Workshop)',
    },
    issuer: {
      zh: '国际摄影测量与遥感学会（ISPRS）',
      en: 'International Society for Photogrammetry and Remote Sensing (ISPRS)',
    },
    detail: {
      zh: '获奖论文：LSTM-MLP Based Uncertainty Modelling Approach for Complex Human Indoor Trajectory；作者：Yue Yu、Wenzhong Shi、Zhewei Liu、Kexin Tang、Liang Chen、Ruizhi Chen；2023年9月，埃及开罗。',
      en: 'Paper: LSTM-MLP Based Uncertainty Modelling Approach for Complex Human Indoor Trajectory; authors: Yue Yu, Wenzhong Shi, Zhewei Liu, Kexin Tang, Liang Chen, and Ruizhi Chen; September 2023, Cairo, Egypt.',
    },
  },
  {
    id: 'geneva-2023-gold',
    year: '2023',
    date: '2023.04',
    category: 'competition',
    title: {
      zh: '2023年日内瓦国际发明展评审团嘉许金奖',
      en: 'Gold Medal with Jury Commendation, International Exhibition of Inventions Geneva 2023',
    },
    issuer: {
      zh: '日内瓦国际发明展（Salon International des Inventions de Genève）',
      en: 'International Exhibition of Inventions of Geneva',
    },
    detail: {
      zh: '获奖发明：Rescue AI；由香港警务处、余跃等共同完成；证书日期：2023年4月28日。',
      en: 'Invention: Rescue AI; developed by the Hong Kong Police Force, Yue Yu, and co-inventors; certificate dated 28 April 2023.',
    },
  },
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
