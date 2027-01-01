import type { Localized } from '../i18n/content';

export type AwardCategory = 'competition' | 'honor' | 'scholarship';

export interface Award {
  id: string;
  year?: string;
  /** 年月，用於排序與展示，例如 `2020.12`。 */
  date?: string;
  category: AwardCategory;
  title: Localized;
  issuer: Localized;
  detail?: Localized;
}

/**
 * 獲獎與榮譽。
 *
 * 2023 年以來的條目依據團隊提供的證書整理；UPINLBS 2025 條目目前依據
 * 團隊提供的獎項名稱收錄，證書圖片尚未收到，暫不填寫論文題名與作者。
 */
export const awards: Award[] = [
  {
    id: 'upinlbs-2025-best-paper',
    year: '2025',
    date: '2025.12',
    category: 'honor',
    title: {
      zh: '2025 UPINLBS 國際會議最佳論文獎',
      en: 'Best Paper Award, UPINLBS 2025',
    },
    issuer: {
      zh: '第九屆普適定位、室內導航與基於位置服務國際會議（UPINLBS 2025）',
      en: 'The 9th International Conference on Ubiquitous Positioning, Indoor Navigation and Location-Based Services (UPINLBS 2025)',
    },
  },
  {
    id: 'postdoc-2025-gold',
    year: '2025',
    date: '2025.10',
    category: 'competition',
    title: {
      zh: '第三屆全國博士後創新創業大賽海外境外（“一帶一路”）賽金獎',
      en: 'Gold Award, Overseas (Belt and Road) Track, The 3rd China Postdoctoral Innovation and Entrepreneurship Competition',
    },
    issuer: {
      zh: '中華人民共和國人力資源和社會保障部、全國博士後管理委員會',
      en: 'Ministry of Human Resources and Social Security of the People’s Republic of China; National Postdoctoral Management Committee',
    },
    detail: {
      zh: '項目：尋途科技-室內外高精度實時定位系統項目；團隊成員：楊先聖、余躍、包勝、羅亞榮、黃天明、周嘉升、姜家樂、張昊。',
      en: 'Project: Xuntu Technology — High-Precision Real-Time Indoor and Outdoor Positioning System Project; team members: Yang Xiansheng, Yue Yu, Bao Sheng, Luo Yarong, Huang Tianming, Zhou Jiasheng, Jiang Jiale, and Zhang Hao.',
    },
  },
  {
    id: 'gscs-icui-2025-best-conference-paper',
    year: '2025',
    date: '2025.08',
    category: 'honor',
    title: {
      zh: '2025年全球智慧城市峯會暨第四屆國際城市信息學大會最佳會議論文獎（Merit Award）',
      en: 'Best Conference Paper Award (Merit Award), GSCS & ICUI 2025',
    },
    issuer: {
      zh: '國際城市信息學會（ISUI）',
      en: 'International Society for Urban Informatics (ISUI)',
    },
    detail: {
      zh: '獲獎論文：An Enhanced Indoor Positioning Framework using IMU Array and Barometer；作者：Chaoliang Wang、Tao Feng、Feifan Lin、Shiyu Bai、Shiliang Wang、Yue Yu；會議日期：2025年8月5–8日。',
      en: 'Paper: An Enhanced Indoor Positioning Framework using IMU Array and Barometer; authors: Chaoliang Wang, Tao Feng, Feifan Lin, Shiyu Bai, Shiliang Wang, and Yue Yu; conference dates: 5–8 August 2025.',
    },
  },
  {
    id: 'ipin-2024-winner',
    year: '2024',
    date: '2024.10',
    category: 'competition',
    title: {
      zh: 'IPIN 2024 國際室內定位競賽人車混合賽道（Track 6）冠軍',
      en: 'Winner, IPIN 2024 Indoor Positioning Competition — Human–Vehicle Hybrid Track (Track 6)',
    },
    issuer: {
      zh: 'IPIN 2024 國際室內定位與室內導航會議',
      en: 'IPIN 2024 International Conference on Indoor Positioning and Indoor Navigation',
    },
    detail: {
      zh: '第十一屆 IPIN 競賽；City Navigators 隊；Track 6: Smartphone on vehicle (offsite with onsite survey)。',
      en: '11th IPIN Competition; City Navigators team; Track 6: Smartphone on vehicle (offsite with onsite survey).',
    },
  },
  {
    id: 'isprs-2023-best-workshop-paper',
    year: '2023',
    date: '2023.09',
    category: 'honor',
    title: {
      zh: 'ISPRS Geospatial Week 2023 最佳研討會論文獎（ISSDQ 2023 Workshop）',
      en: 'Best Workshop Paper Award, ISPRS Geospatial Week 2023 (ISSDQ 2023 Workshop)',
    },
    issuer: {
      zh: '國際攝影測量與遙感學會（ISPRS）',
      en: 'International Society for Photogrammetry and Remote Sensing (ISPRS)',
    },
    detail: {
      zh: '獲獎論文：LSTM-MLP Based Uncertainty Modelling Approach for Complex Human Indoor Trajectory；作者：Yue Yu、Wenzhong Shi、Zhewei Liu、Kexin Tang、Liang Chen、Ruizhi Chen；2023年9月，埃及開羅。',
      en: 'Paper: LSTM-MLP Based Uncertainty Modelling Approach for Complex Human Indoor Trajectory; authors: Yue Yu, Wenzhong Shi, Zhewei Liu, Kexin Tang, Liang Chen, and Ruizhi Chen; September 2023, Cairo, Egypt.',
    },
  },
  {
    id: 'geneva-2023-gold',
    year: '2023',
    date: '2023.04',
    category: 'competition',
    title: {
      zh: '2023年日內瓦國際發明展評審團嘉許金獎',
      en: 'Gold Medal with Jury Commendation, International Exhibition of Inventions Geneva 2023',
    },
    issuer: {
      zh: '日內瓦國際發明展（Salon International des Inventions de Genève）',
      en: 'International Exhibition of Inventions of Geneva',
    },
    detail: {
      zh: '獲獎發明：Rescue AI；由香港警務處、余躍等共同完成；證書日期：2023年4月28日。',
      en: 'Invention: Rescue AI; developed by the Hong Kong Police Force, Yue Yu, and co-inventors; certificate dated 28 April 2023.',
    },
  },
  {
    id: 'ipin-2020-champion',
    year: '2020',
    date: '2020.12',
    category: 'competition',
    title: {
      zh: 'IPIN 2020 國際室內定位競賽 Track 3 冠軍',
      en: 'Champion, IPIN 2020 Indoor Positioning Competition — Track 3',
    },
    issuer: {
      zh: '國際室內定位與室內導航會議（IPIN）',
      en: 'International Conference on Indoor Positioning and Indoor Navigation (IPIN)',
    },
    detail: {
      zh: '團隊冠軍（WHU-FIVE 隊，武漢大學）· 智能手機離線定位',
      en: 'Team champion (WHU-FIVE, Wuhan University) · Offline smartphone positioning',
    },
  },
  {
    id: 'ipin-2018-champion',
    year: '2018',
    date: '2018.09',
    category: 'competition',
    title: {
      zh: 'IPIN 2018 國際室內定位競賽 Track 3 冠軍',
      en: 'Champion, IPIN 2018 Indoor Positioning Competition — Track 3',
    },
    issuer: {
      zh: '國際室內定位與室內導航會議（IPIN）',
      en: 'International Conference on Indoor Positioning and Indoor Navigation (IPIN)',
    },
    detail: {
      zh: '團隊冠軍（WHU 隊，武漢大學）· 離線智能手機定位',
      en: 'Team champion (WHU, Wuhan University) · Offline smartphone positioning',
    },
  },
];
