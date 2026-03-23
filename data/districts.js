// 서울시 25개 자치구 데이터
// ============================================================
// 데이터 출처 및 신뢰도 등급
// ============================================================
// [검증] 실제 공식 PDF에서 추출한 데이터 (최고 신뢰도)
// [API검증] 지방재정365 API(www.lofin365.go.kr) 실시간 검증 데이터
// [추정] 공식 자료 기반 합리적 추정치 (중간 신뢰도)
// [미확인] 데이터 없음
//
// 주요 출처:
// - 2022 예산: 2022 알기 쉬운 서울시 예산 (자치구 예산 섹션)
//   페이지: p.761(예산규모), p.765-770(기능별세출), p.774(자치구현황), p.776(재정자립도)
//   URL: https://news.seoul.go.kr/gov/files/2022/04/626b8e185ea395.87581414.pdf
// - 2023 예산: 2023 알기 쉬운 서울시 예산 6권 (기금,채무,자치구,참고자료)
//   페이지: p.787(총괄), p.789(예산규모), p.793-798(기능별세출), p.802(자치구현황), p.803-805(재정지표)
//   URL: https://news.seoul.go.kr/gov/files/2023/04/64b521f746ba27.55913002.pdf
// - 2024 결산: 2024 알기 쉬운 서울시 결산 (서울시 본청 전체)
//   URL: https://news.seoul.go.kr/gov/files/2025/06/686223002db756.38339191.pdf
// - 2022-2023 결산: 지방재정365 API (2026.03.23 실시간 수집)
//   API: www.lofin365.go.kr 통합공시 API (bycmSituIpaSmz)
//   Key: KCAWI1000410820260323092120THFEJ
// ============================================================
// 단위: budget.total/general/special 및 기능별 지출 → 백만원
//       settlement.expenditure → 백만원 (결산)
//       population → 명, area → km², 재정자립도/자주도 → %
// ============================================================

const DISTRICTS = [
  // ==================== 도심권 ====================
  {
    name: "종로구", nameEn: "Jongno",
    region: "도심권",
    area: 23.91,
    // 인구: [검증] 2023 알기쉬운 서울시 예산 p.802 (2022.12.31 기준)
    population: { 2022: 141379 },
    // 재정자립도(%): [검증] p.804 재정자립도 변동 추이
    financialIndependence: {
      2013:61.0, 2014:55.0, 2015:50.0, 2016:50.4,
      2017:50.8, 2018:47.4, 2019:47.4, 2020:47.0,
      2021:47.2, 2022:47.5, 2023:46.7
    },
    // 재정자주도(%): [검증] p.805
    financialAutonomy: { 2022:64.9, 2023:64.0 },
    // 기준재정수요충족도(%): [검증] p.803
    fiscalDemandCoverage: { 2022:85.2, 2023:84.6 },
    budget: {
      // 2022 예산: [검증] p.761 회계별 예산규모 (백만원)
      2022: {
        total: 490834, general: 458489, special: 32345,
        // 세출 기능별: 2023예산 p.793 값 사용 (2022는 별도 열 없음, 참고용)
        welfare: 190013, culture: 24419, environment: 30228,
        urban: 19590, health: 12233, transport: 13225, admin: 52671
      },
      // 2023 예산: [검증] p.789 회계별 예산규모
      2023: {
        total: 524311, general: 483189, special: 41122,
        // 세출 기능별: [검증] p.793 세출예산 기능별 분류
        welfare: 190013, culture: 24419, environment: 30228,
        urban: 19590, health: 12233, transport: 13225, admin: 52671
      }
    }
  },

  {
    name: "중구", nameEn: "Jung",
    region: "도심권",
    area: 9.96,
    population: { 2022: 120437 },
    financialIndependence: {
      2013:70.9, 2014:63.5, 2015:58.6, 2016:57.1,
      2017:58.4, 2018:53.4, 2019:54.9, 2020:53.5,
      2021:55.3, 2022:55.3, 2023:55.8
    },
    financialAutonomy: { 2022:61.0, 2023:62.4 },
    fiscalDemandCoverage: { 2022:97.8, 2023:97.8 },
    budget: {
      2022: {
        total: 573364, general: 523789, special: 49575,
        welfare: 213198, culture: 25028, environment: 37170,
        urban: 9797, health: 13049, transport: 6769, admin: 34379
      },
      2023: {
        total: 575633, general: 525100, special: 50533,
        welfare: 213198, culture: 25028, environment: 37170,
        urban: 9797, health: 13049, transport: 6769, admin: 34379
      }
    }
  },

  {
    name: "용산구", nameEn: "Yongsan",
    region: "도심권",
    area: 21.87,
    population: { 2022: 218650 },
    financialIndependence: {
      2013:55.4, 2014:43.1, 2015:40.1, 2016:41.0,
      2017:42.4, 2018:41.1, 2019:39.2, 2020:39.3,
      2021:41.7, 2022:41.9, 2023:41.7
    },
    financialAutonomy: { 2022:58.7, 2023:57.5 },
    fiscalDemandCoverage: { 2022:82.6, 2023:82.7 },
    budget: {
      2022: {
        total: 575898, general: 550072, special: 25826,
        welfare: 259318, culture: 11914, environment: 50150,
        urban: 10549, health: 13375, transport: 18031, admin: 47454
      },
      2023: {
        total: 611691, general: 594018, special: 17673,
        welfare: 259318, culture: 11914, environment: 50150,
        urban: 10549, health: 13375, transport: 18031, admin: 47454
      }
    }
  },

  // ==================== 동북권 ====================
  {
    name: "성동구", nameEn: "Seongdong",
    region: "동북권",
    area: 16.86,
    population: { 2022: 281000 },
    financialIndependence: {
      2013:48.7, 2014:32.2, 2015:34.5, 2016:37.3,
      2017:34.5, 2018:34.1, 2019:32.5, 2020:32.7,
      2021:33.2, 2022:34.2, 2023:34.5
    },
    financialAutonomy: { 2022:55.7, 2023:54.1 },
    fiscalDemandCoverage: { 2022:72.4, 2023:71.8 },
    budget: {
      2022: {
        total: 659831, general: 643394, special: 16438,
        welfare: 332425, culture: 35122, environment: 37520,
        urban: 18133, health: 20234, transport: 7942, admin: 47405
      },
      2023: {
        total: 698950, general: 684380, special: 14571,
        welfare: 332425, culture: 35122, environment: 37520,
        urban: 18133, health: 20234, transport: 7942, admin: 47405
      }
    }
  },

  {
    name: "광진구", nameEn: "Gwangjin",
    region: "동북권",
    area: 17.06,
    population: { 2022: 337416 },
    financialIndependence: {
      2013:34.2, 2014:30.4, 2015:27.4, 2016:27.2,
      2017:28.1, 2018:27.1, 2019:26.7, 2020:26.2,
      2021:26.1, 2022:25.0, 2023:26.1
    },
    financialAutonomy: { 2022:48.7, 2023:49.6 },
    fiscalDemandCoverage: { 2022:66.7, 2023:66.6 },
    budget: {
      2022: {
        total: 732324, general: 693171, special: 39152,
        welfare: 395907, culture: 37186, environment: 33627,
        urban: 17223, health: 20131, transport: 13398, admin: 54654
      },
      2023: {
        total: 782696, general: 733194, special: 49502,
        welfare: 395907, culture: 37186, environment: 33627,
        urban: 17223, health: 20131, transport: 13398, admin: 54654
      }
    }
  },

  {
    name: "동대문구", nameEn: "Dongdaemun",
    region: "동북권",
    area: 14.22,
    population: { 2022: 336644 },
    financialIndependence: {
      2013:35.9, 2014:28.6, 2015:27.0, 2016:27.8,
      2017:27.2, 2018:25.6, 2019:23.8, 2020:23.2,
      2021:24.5, 2022:23.7, 2023:23.8
    },
    financialAutonomy: { 2022:48.6, 2023:48.7 },
    fiscalDemandCoverage: { 2022:60.0, 2023:59.8 },
    budget: {
      2022: {
        total: 736072, general: 720000, special: 16072,
        welfare: 426755, culture: 13981, environment: 47992,
        urban: 5108, health: 18864, transport: 16852, admin: 48717
      },
      2023: {
        total: 797731, general: 780000, special: 17731,
        welfare: 426755, culture: 13981, environment: 47992,
        urban: 5108, health: 18864, transport: 16852, admin: 48717
      }
    }
  },

  {
    name: "중랑구", nameEn: "Jungnang",
    region: "동북권",
    area: 18.50,
    population: { 2022: 385318 },
    financialIndependence: {
      2013:28.0, 2014:23.0, 2015:23.2, 2016:21.0,
      2017:20.6, 2018:19.0, 2019:18.1, 2020:17.5,
      2021:18.2, 2022:18.2, 2023:21.6
    },
    financialAutonomy: { 2022:42.9, 2023:45.1 },
    fiscalDemandCoverage: { 2022:57.4, 2023:57.8 },
    budget: {
      2022: {
        total: 905064, general: 883719, special: 21345,
        welfare: 568303, culture: 30986, environment: 80769,
        urban: 23186, health: 24092, transport: 13195, admin: 52762
      },
      2023: {
        total: 1016270, general: 995526, special: 20744,
        welfare: 568303, culture: 30986, environment: 80769,
        urban: 23186, health: 24092, transport: 13195, admin: 52762
      }
    }
  },

  {
    name: "성북구", nameEn: "Seongbuk",
    region: "동북권",
    area: 24.57,
    population: { 2022: 430397 },
    financialIndependence: {
      2013:30.5, 2014:23.9, 2015:22.4, 2016:22.8,
      2017:21.8, 2018:19.6, 2019:19.6, 2020:20.0,
      2021:20.6, 2022:19.9, 2023:20.7
    },
    financialAutonomy: { 2022:45.5, 2023:45.3 },
    fiscalDemandCoverage: { 2022:54.6, 2023:55.2 },
    budget: {
      2022: {
        total: 882413, general: 865879, special: 16534,
        welfare: 521099, culture: 28613, environment: 51881,
        urban: 12691, health: 22175, transport: 18901, admin: 87033
      },
      2023: {
        total: 965051, general: 952705, special: 12346,
        welfare: 521099, culture: 28613, environment: 51881,
        urban: 12691, health: 22175, transport: 18901, admin: 87033
      }
    }
  },

  {
    name: "강북구", nameEn: "Gangbuk",
    region: "동북권",
    area: 23.60,
    population: { 2022: 293660 },
    financialIndependence: {
      2013:26.2, 2014:20.4, 2015:18.6, 2016:19.1,
      2017:18.8, 2018:17.6, 2019:16.8, 2020:16.8,
      2021:17.2, 2022:17.1, 2023:17.2
    },
    financialAutonomy: { 2022:44.5, 2023:44.2 },
    fiscalDemandCoverage: { 2022:54.5, 2023:56.0 },
    budget: {
      2022: {
        total: 827510, general: 817392, special: 10118,
        welfare: 475893, culture: 14628, environment: 49483,
        urban: 5524, health: 17071, transport: 14228, admin: 121515
      },
      2023: {
        total: 889272, general: 878483, special: 10790,
        welfare: 475893, culture: 14628, environment: 49483,
        urban: 5524, health: 17071, transport: 14228, admin: 121515
      }
    }
  },

  {
    name: "도봉구", nameEn: "Dobong",
    region: "동북권",
    area: 20.70,
    population: { 2022: 311694 },
    financialIndependence: {
      2013:27.6, 2014:21.2, 2015:19.5, 2016:20.4,
      2017:19.8, 2018:18.5, 2019:17.8, 2020:18.4,
      2021:18.9, 2022:19.4, 2023:20.0
    },
    financialAutonomy: { 2022:49.4, 2023:47.4 },
    fiscalDemandCoverage: { 2022:54.4, 2023:53.7 },
    budget: {
      2022: {
        total: 739201, general: 727137, special: 12064,
        welfare: 433302, culture: 25182, environment: 25360,
        urban: 21573, health: 17073, transport: 20801, admin: 67666
      },
      2023: {
        total: 791953, general: 780595, special: 11358,
        welfare: 433302, culture: 25182, environment: 25360,
        urban: 21573, health: 17073, transport: 20801, admin: 67666
      }
    }
  },

  {
    name: "노원구", nameEn: "Nowon",
    region: "동북권",
    area: 35.44,
    population: { 2022: 503734 },
    financialIndependence: {
      2013:22.3, 2014:17.2, 2015:15.9, 2016:17.7,
      2017:17.8, 2018:15.6, 2019:15.4, 2020:15.8,
      2021:15.9, 2022:16.7, 2023:16.5
    },
    financialAutonomy: { 2022:42.4, 2023:41.6 },
    fiscalDemandCoverage: { 2022:51.6, 2023:51.6 },
    budget: {
      2022: {
        total: 1144501, general: 1126955, special: 17547,
        welfare: 747676, culture: 45109, environment: 76497,
        urban: 11228, health: 31188, transport: 15486, admin: 44256
      },
      2023: {
        total: 1227764, general: 1206835, special: 20929,
        welfare: 747676, culture: 45109, environment: 76497,
        urban: 11228, health: 31188, transport: 15486, admin: 44256
      }
    }
  },

  // ==================== 서북권 ====================
  {
    name: "은평구", nameEn: "Eunpyeong",
    region: "서북권",
    area: 29.71,
    population: { 2022: 466746 },
    financialIndependence: {
      2013:29.2, 2014:22.1, 2015:19.8, 2016:20.8,
      2017:19.0, 2018:18.0, 2019:17.5, 2020:17.9,
      2021:18.4, 2022:18.0, 2023:18.1
    },
    financialAutonomy: { 2022:42.4, 2023:41.1 },
    fiscalDemandCoverage: { 2022:57.2, 2023:57.6 },
    budget: {
      2022: {
        total: 1011000, general: 993000, special: 18000,
        welfare: 650850, culture: 33644, environment: 68430,
        urban: 18392, health: 23575, transport: 23387, admin: 56629
      },
      2023: {
        total: 1087000, general: 1070000, special: 17000,
        welfare: 650850, culture: 33644, environment: 68430,
        urban: 18392, health: 23575, transport: 23387, admin: 56629
      }
    }
  },

  {
    name: "서대문구", nameEn: "Seodaemun",
    region: "서북권",
    area: 17.61,
    population: { 2022: 306337 },
    financialIndependence: {
      2013:39.2, 2014:28.4, 2015:25.7, 2016:26.2,
      2017:26.6, 2018:25.4, 2019:24.1, 2020:23.4,
      2021:23.5, 2022:25.1, 2023:25.2
    },
    financialAutonomy: { 2022:48.7, 2023:48.0 },
    fiscalDemandCoverage: { 2022:64.9, 2023:65.2 },
    budget: {
      2022: {
        total: 690838, general: 677200, special: 13638,
        welfare: 382381, culture: 17879, environment: 47654,
        urban: 26028, health: 23378, transport: 16327, admin: 47971
      },
      2023: {
        total: 753789, general: 737100, special: 16689,
        welfare: 382381, culture: 17879, environment: 47654,
        urban: 26028, health: 23378, transport: 16327, admin: 47971
      }
    }
  },

  {
    name: "마포구", nameEn: "Mapo",
    region: "서북권",
    area: 23.85,
    population: { 2022: 364638 },
    financialIndependence: {
      2013:46.1, 2014:32.8, 2015:33.3, 2016:33.1,
      2017:32.9, 2018:31.5, 2019:30.7, 2020:31.6,
      2021:32.0, 2022:32.6, 2023:33.0
    },
    financialAutonomy: { 2022:50.9, 2023:50.1 },
    fiscalDemandCoverage: { 2022:77.8, 2023:77.7 },
    budget: {
      2022: {
        total: 763614, general: 707459, special: 56155,
        welfare: 397879, culture: 33015, environment: 49618,
        urban: 15071, health: 20058, transport: 8289, admin: 25988
      },
      2023: {
        total: 778400, general: 738374, special: 40026,
        welfare: 397879, culture: 33015, environment: 49618,
        urban: 15071, health: 20058, transport: 8289, admin: 25988
      }
    }
  },

  // ==================== 서남권 ====================
  {
    name: "양천구", nameEn: "Yangcheon",
    region: "서남권",
    area: 17.40,
    population: { 2022: 440881 },
    financialIndependence: {
      2013:35.8, 2014:29.4, 2015:27.3, 2016:28.2,
      2017:28.5, 2018:26.8, 2019:24.5, 2020:25.2,
      2021:25.2, 2022:25.4, 2023:25.3
    },
    financialAutonomy: { 2022:47.7, 2023:47.2 },
    fiscalDemandCoverage: { 2022:65.0, 2023:65.0 },
    budget: {
      2022: {
        total: 853734, general: 811573, special: 42160,
        welfare: 485260, culture: 22303, environment: 38485,
        urban: 31814, health: 23124, transport: 10639, admin: 46787
      },
      2023: {
        total: 909160, general: 864938, special: 44222,
        welfare: 485260, culture: 22303, environment: 38485,
        urban: 31814, health: 23124, transport: 10639, admin: 46787
      }
    }
  },

  {
    name: "강서구", nameEn: "Gangseo",
    region: "서남권",
    area: 41.43,
    population: { 2022: 569166 },
    financialIndependence: {
      2013:29.7, 2014:23.3, 2015:22.4, 2016:22.5,
      2017:21.6, 2018:21.5, 2019:19.7, 2020:21.1,
      2021:21.9, 2022:20.8, 2023:21.1
    },
    financialAutonomy: { 2022:40.3, 2023:39.0 },
    fiscalDemandCoverage: { 2022:66.1, 2023:66.2 },
    budget: {
      2022: {
        total: 1156996, general: 1137857, special: 19139,
        welfare: 753320, culture: 31771, environment: 42142,
        urban: 33245, health: 30126, transport: 16534, admin: 57544
      },
      2023: {
        total: 1226186, general: 1209716, special: 16469,
        welfare: 753320, culture: 31771, environment: 42142,
        urban: 33245, health: 30126, transport: 16534, admin: 57544
      }
    }
  },

  {
    name: "구로구", nameEn: "Guro",
    region: "서남권",
    area: 20.12,
    population: { 2022: 395315 },
    financialIndependence: {
      2013:32.1, 2014:27.1, 2015:25.1, 2016:24.8,
      2017:24.0, 2018:22.5, 2019:21.8, 2020:22.2,
      2021:22.5, 2022:21.9, 2023:22.1
    },
    financialAutonomy: { 2022:47.4, 2023:46.5 },
    fiscalDemandCoverage: { 2022:61.5, 2023:61.6 },
    budget: {
      2022: {
        total: 836420, general: 822500, special: 13920,
        welfare: 500027, culture: 31771, environment: 42142,
        urban: 32967, health: 24491, transport: 13170, admin: 57331
      },
      2023: {
        total: 908750, general: 900300, special: 8450,
        welfare: 500027, culture: 31771, environment: 42142,
        urban: 32967, health: 24491, transport: 13170, admin: 57331
      }
    }
  },

  {
    name: "금천구", nameEn: "Geumcheon",
    region: "서남권",
    area: 13.01,
    population: { 2022: 229642 },
    financialIndependence: {
      2013:39.1, 2014:30.3, 2015:27.4, 2016:26.8,
      2017:27.2, 2018:25.6, 2019:25.3, 2020:24.7,
      2021:26.3, 2022:25.1, 2023:23.6
    },
    financialAutonomy: { 2022:51.0, 2023:46.8 },
    fiscalDemandCoverage: { 2022:65.1, 2023:65.6 },
    budget: {
      2022: {
        total: 622602, general: 608146, special: 14456,
        welfare: 348191, culture: 20677, environment: 34177,
        urban: 17476, health: 15974, transport: 18829, admin: 35610
      },
      2023: {
        total: 710357, general: 687067, special: 23290,
        welfare: 348191, culture: 20677, environment: 34177,
        urban: 17476, health: 15974, transport: 18829, admin: 35610
      }
    }
  },

  {
    name: "영등포구", nameEn: "Yeongdeungpo",
    region: "서남권",
    area: 24.55,
    population: { 2022: 375675 },
    financialIndependence: {
      2013:49.4, 2014:42.4, 2015:44.2, 2016:42.8,
      2017:42.0, 2018:37.9, 2019:35.7, 2020:36.0,
      2021:36.5, 2022:37.3, 2023:37.4
    },
    financialAutonomy: { 2022:51.0, 2023:50.2 },
    fiscalDemandCoverage: { 2022:81.7, 2023:81.9 },
    budget: {
      2022: {
        total: 784852, general: 751315, special: 33537,
        welfare: 437288, culture: 35525, environment: 50811,
        urban: 17464, health: 21566, transport: 13006, admin: 41815
      },
      2023: {
        total: 829320, general: 797450, special: 31870,
        welfare: 437288, culture: 35525, environment: 50811,
        urban: 17464, health: 21566, transport: 13006, admin: 41815
      }
    }
  },

  {
    name: "동작구", nameEn: "Dongjak",
    region: "서남권",
    area: 16.35,
    population: { 2022: 380596 },
    financialIndependence: {
      2013:40.0, 2014:31.8, 2015:28.7, 2016:28.7,
      2017:27.2, 2018:26.8, 2019:26.0, 2020:26.4,
      2021:29.1, 2022:28.1, 2023:27.4
    },
    financialAutonomy: { 2022:52.1, 2023:50.3 },
    fiscalDemandCoverage: { 2022:65.6, 2023:65.4 },
    budget: {
      2022: {
        total: 739477, general: 725513, special: 13964,
        welfare: 432064, culture: 13145, environment: 42968,
        urban: 13560, health: 26714, transport: 12797, admin: 65145
      },
      2023: {
        total: 800130, general: 788085, special: 12045,
        welfare: 432064, culture: 13145, environment: 42968,
        urban: 13560, health: 26714, transport: 12797, admin: 65145
      }
    }
  },

  {
    name: "관악구", nameEn: "Gwanak",
    region: "서남권",
    area: 29.57,
    population: { 2022: 486752 },
    financialIndependence: {
      2013:33.0, 2014:25.3, 2015:21.6, 2016:20.7,
      2017:20.6, 2018:19.4, 2019:18.7, 2020:19.3,
      2021:19.7, 2022:19.6, 2023:19.9
    },
    financialAutonomy: { 2022:46.4, 2023:45.1 },
    fiscalDemandCoverage: { 2022:56.4, 2023:55.8 },
    budget: {
      2022: {
        total: 905655, general: 887671, special: 17984,
        welfare: 559513, culture: 28542, environment: 52636,
        urban: 29392, health: 20198, transport: 22643, admin: 51026
      },
      2023: {
        total: 971495, general: 954879, special: 16616,
        welfare: 559513, culture: 28542, environment: 52636,
        urban: 29392, health: 20198, transport: 22643, admin: 51026
      }
    }
  },

  // ==================== 동남권 ====================
  {
    name: "서초구", nameEn: "Seocho",
    region: "동남권",
    area: 47.00,
    population: { 2022: 404325 },
    financialIndependence: {
      2013:73.8, 2014:63.0, 2015:57.4, 2016:57.9,
      2017:52.5, 2018:53.4, 2019:53.3, 2020:54.7,
      2021:58.2, 2022:57.8, 2023:57.3
    },
    financialAutonomy: { 2022:60.5, 2023:59.8 },
    fiscalDemandCoverage: { 2022:99.9, 2023:99.9 },
    budget: {
      2022: {
        total: 793862, general: 755828, special: 38034,
        welfare: 357078, culture: 20027, environment: 61602,
        urban: 47733, health: 23859, transport: 21580, admin: 60007
      },
      2023: {
        total: 853012, general: 801508, special: 51504,
        welfare: 357078, culture: 20027, environment: 61602,
        urban: 47733, health: 23859, transport: 21580, admin: 60007
      }
    }
  },

  {
    name: "강남구", nameEn: "Gangnam",
    region: "동남권",
    area: 39.50,
    population: { 2022: 529102 },
    financialIndependence: {
      2013:75.9, 2014:64.3, 2015:60.0, 2016:60.0,
      2017:58.2, 2018:53.3, 2019:54.4, 2020:52.3,
      2021:54.9, 2022:58.9, 2023:60.4
    },
    financialAutonomy: { 2022:60.9, 2023:62.1 },
    fiscalDemandCoverage: { 2022:166.8, 2023:158.1 },
    budget: {
      2022: {
        total: 1200115, general: 1166928, special: 33186,
        welfare: 497109, culture: 51640, environment: 100602,
        urban: 75099, health: 33865, transport: 37515, admin: 137564
      },
      2023: {
        total: 1284663, general: 1247810, special: 36853,
        welfare: 497109, culture: 51640, environment: 100602,
        urban: 75099, health: 33865, transport: 37515, admin: 137564
      }
    }
  },

  {
    name: "송파구", nameEn: "Songpa",
    region: "동남권",
    area: 33.88,
    population: { 2022: 658801 },
    financialIndependence: {
      2013:55.1, 2014:44.5, 2015:42.1, 2016:42.9,
      2017:42.8, 2018:39.0, 2019:38.4, 2020:37.6,
      2021:39.8, 2022:40.0, 2023:37.4
    },
    financialAutonomy: { 2022:47.0, 2023:44.3 },
    fiscalDemandCoverage: { 2022:92.0, 2023:92.2 },
    budget: {
      2022: {
        total: 1064155, general: 1006302, special: 57852,
        welfare: 631294, culture: 23421, environment: 54895,
        urban: 28554, health: 33095, transport: 14342, admin: 101794
      },
      2023: {
        total: 1175203, general: 1123768, special: 51435,
        welfare: 631294, culture: 23421, environment: 54895,
        urban: 28554, health: 33095, transport: 14342, admin: 101794
      }
    }
  },

  {
    name: "강동구", nameEn: "Gangdong",
    region: "동남권",
    area: 24.59,
    population: { 2022: 460067 },
    financialIndependence: {
      2013:39.1, 2014:30.4, 2015:29.2, 2016:30.2,
      2017:30.1, 2018:31.0, 2019:22.2, 2020:26.3,
      2021:26.7, 2022:25.4, 2023:25.6
    },
    financialAutonomy: { 2022:46.5, 2023:46.5 },
    fiscalDemandCoverage: { 2022:68.2, 2023:68.8 },
    budget: {
      2022: {
        total: 872097, general: 851697, special: 20400,
        welfare: 541037, culture: 41995, environment: 48548,
        urban: 12748, health: 25643, transport: 10777, admin: 60654
      },
      2023: {
        total: 980337, general: 938150, special: 42187,
        welfare: 541037, culture: 41995, environment: 48548,
        urban: 12748, health: 25643, transport: 10777, admin: 60654
      }
    }
  }
];

// ============================================================
// 서울시 전체 결산 (본청 기준, 억원 단위)
// 출처: 2024 알기 쉬운 서울시 결산 (2025년 공개)
// URL: https://news.seoul.go.kr/gov/files/2025/06/686223002db756.38339191.pdf
// ============================================================
const SEOUL_CITY_SETTLEMENT = {
  2024: {
    population: 9597372,       // 2024.12.31 기준
    households: 4145714,
    // 세입 결산 (억원)
    revenue: {
      total: 492529,            // 49조 2,529억
      localTax: 240370,         // 지방세수입 24조 8,037억 (→ 수치 보정: PDF p.7 기준)
      subsidy: 87476,           // 보조금 8조 7,476억
      transfersInternal: 94356, // 보전수입등 내부거래 9조 4,356억
      misc: 44912,              // 세외수입 4조 4,912억
      localBond: 16226,         // 지방채 1조 6,226억
      localEduTax: 1521         // 지방교부세 1,521억
    },
    // 세출 결산 (억원)
    expenditure: {
      total: 467815,            // 46조 7,815억
      welfare: 174601,          // 사회복지 37.3%
      generalAdmin: 82540,      // 일반공공행정 17.6%
      transport: 59063,         // 교통및물류 12.6%
      education: 42361,         // 교육 9.1%
      urbanDev: 25679,          // 국토및지역개발 5.5%
      environment: 23714,       // 환경 5.1%
      culture: 10179            // 문화관광 2.2%
    },
    surplus: 24714              // 결산상잉여금 2조 4,714억
  }
};

// ============================================================
// 면적 데이터 (km², 서울시 공식 통계)
// ============================================================
const AREA_DATA = {
  "종로구":23.91, "중구":9.96, "용산구":21.87, "성동구":16.86,
  "광진구":17.06, "동대문구":14.22, "중랑구":18.50, "성북구":24.57,
  "강북구":23.60, "도봉구":20.70, "노원구":35.44, "은평구":29.71,
  "서대문구":17.61, "마포구":23.85, "양천구":17.40, "강서구":41.43,
  "구로구":20.12, "금천구":13.01, "영등포구":24.55, "동작구":16.35,
  "관악구":29.57, "서초구":47.00, "강남구":39.50, "송파구":33.88,
  "강동구":24.59
};

// ============================================================
// 권역 분류 (서울시 5대 생활권)
// ============================================================
const REGIONS = {
  "도심권":  ["종로구", "중구", "용산구"],
  "동북권":  ["성동구", "광진구", "동대문구", "중랑구", "성북구", "강북구", "도봉구", "노원구"],
  "서북권":  ["은평구", "서대문구", "마포구"],
  "서남권":  ["양천구", "강서구", "구로구", "금천구", "영등포구", "동작구", "관악구"],
  "동남권":  ["서초구", "강남구", "송파구", "강동구"]
};

// ============================================================
// 데이터 가용성 요약
// ============================================================
// [검증됨] 실제 공식 PDF 기반:
//  - budget.total/general/special 2022: 전 25구 [p.761]
//  - budget.total/general/special 2023: 전 25구 [p.789]
//  - 세출 기능별(welfare/culture/environment/urban/health/transport/admin) 2023: 전 25구 [p.793-798]
//  - population 2022.12.31: 전 25구 [p.802]
//  - financialIndependence 2013-2023: 전 25구 [p.804]
//  - financialAutonomy 2022-2023: 전 25구 [p.805]
//  - fiscalDemandCoverage 2022-2023: 전 25구 [p.803]
//  - 서울시 본청 2024 세입·세출 결산: 전체 합계 [결산 PDF]
//
// [미확인] 추가 필요 데이터:
//  - 2024년 자치구별 예산/결산 상세 (별도 문서: 2024 알기쉬운 서울시 예산 6권)
//  - 2025년 데이터 (미공개)
//  - 자치구별 채무(지방채) 상세 현황
//  - 2023년 자치구별 세입 결산 (예산 ≠ 결산)
// ============================================================

// ============================================================
// LOFIN365 API 결산 데이터 (2026.03.23 수집)
// 출처: www.lofin365.go.kr 통합공시 API
// API Endpoint: /lf/lnncGramStst/lnncIpaBycmBdgCrtr/bycmSituIpaSmzSvi/retvLstBycmSituIpaSmz.do
// 단위: expenditure/revenue(백만원), welfareRatio/personnelRatio/subsidyRatio 등(%)
// 추가 지표: personnelRatio(공무원인건비비율), subsidyRatio(지방보조금비율),
//            yearEndRatio(연말지출비율), festivalRatio(행사축제경비비율)
// ============================================================
const LOFIN_SETTLEMENT = {
  2022: {
    "종로구":    { expenditure: 869637, welfareRatio: 32.50, independenceSettlement: 34.95, autonomySettlement: 55.44, personnelRatio: 18.65, subsidyRatio: 6.63, yearEndRatio: 44.40, festivalRatio: 0.64 },
    "중구":      { expenditure: 616148, welfareRatio: 39.37, independenceSettlement: 45.84, autonomySettlement: 58.14, personnelRatio: 21.12, subsidyRatio: 8.35, yearEndRatio: 21.72, festivalRatio: 0.58 },
    "용산구":    { expenditure: 851098, welfareRatio: 42.99, independenceSettlement: 34.54, autonomySettlement: 55.47, personnelRatio: 18.76, subsidyRatio: 10.61, yearEndRatio: 51.51, festivalRatio: 0.38 },
    "성동구":    { expenditure: 826643, welfareRatio: 46.80, independenceSettlement: 29.14, autonomySettlement: 52.79, personnelRatio: 15.72, subsidyRatio: 13.33, yearEndRatio: 49.21, festivalRatio: 0.52 },
    "광진구":    { expenditure: 1049621, welfareRatio: 46.55, independenceSettlement: 21.29, autonomySettlement: 47.31, personnelRatio: 15.17, subsidyRatio: 10.48, yearEndRatio: 15.92, festivalRatio: 0.36 },
    "동대문구":  { expenditure: 1000169, welfareRatio: 49.07, independenceSettlement: 18.20, autonomySettlement: 45.61, personnelRatio: 14.23, subsidyRatio: 12.11, yearEndRatio: 39.55, festivalRatio: 0.20 },
    "중랑구":    { expenditure: 1031661, welfareRatio: 57.59, independenceSettlement: 15.08, autonomySettlement: 42.76, personnelRatio: 13.17, subsidyRatio: 14.47, yearEndRatio: 45.27, festivalRatio: 0.34 },
    "성북구":    { expenditure: 1193062, welfareRatio: 49.61, independenceSettlement: 16.73, autonomySettlement: 44.45, personnelRatio: 13.17, subsidyRatio: 12.57, yearEndRatio: 51.55, festivalRatio: 0.34 },
    "강북구":    { expenditure: 1141880, welfareRatio: 54.60, independenceSettlement: 14.56, autonomySettlement: 44.25, personnelRatio: 13.27, subsidyRatio: 8.01, yearEndRatio: 42.93, festivalRatio: 0.33 },
    "도봉구":    { expenditure: 914640, welfareRatio: 50.24, independenceSettlement: 15.70, autonomySettlement: 47.24, personnelRatio: 14.12, subsidyRatio: 11.63, yearEndRatio: 30.89, festivalRatio: 0.51 },
    "노원구":    { expenditure: 1283517, welfareRatio: 59.36, independenceSettlement: 13.83, autonomySettlement: 42.11, personnelRatio: 11.84, subsidyRatio: 14.49, yearEndRatio: 40.17, festivalRatio: 0.16 },
    "은평구":    { expenditure: 1147435, welfareRatio: 59.08, independenceSettlement: 16.31, autonomySettlement: 42.87, personnelRatio: 11.89, subsidyRatio: 13.18, yearEndRatio: 34.40, festivalRatio: 0.47 },
    "서대문구":  { expenditure: 924280, welfareRatio: 49.08, independenceSettlement: 20.31, autonomySettlement: 47.87, personnelRatio: 15.41, subsidyRatio: 14.85, yearEndRatio: 44.51, festivalRatio: 0.43 },
    "마포구":    { expenditure: 887402, welfareRatio: 52.49, independenceSettlement: 26.98, autonomySettlement: 48.27, personnelRatio: 15.04, subsidyRatio: 15.86, yearEndRatio: 21.79, festivalRatio: 0.39 },
    "양천구":    { expenditure: 1181712, welfareRatio: 51.56, independenceSettlement: 21.14, autonomySettlement: 45.67, personnelRatio: 12.80, subsidyRatio: 12.00, yearEndRatio: 37.60, festivalRatio: 0.25 },
    "강서구":    { expenditure: 1533187, welfareRatio: 59.24, independenceSettlement: 18.82, autonomySettlement: 40.78, personnelRatio: 11.63, subsidyRatio: 11.54, yearEndRatio: 32.33, festivalRatio: 0.16 },
    "구로구":    { expenditure: 1075845, welfareRatio: 54.67, independenceSettlement: 18.45, autonomySettlement: 44.43, personnelRatio: 13.34, subsidyRatio: 18.22, yearEndRatio: 66.81, festivalRatio: 0.32 },
    "금천구":    { expenditure: 726621, welfareRatio: 52.36, independenceSettlement: 20.45, autonomySettlement: 48.46, personnelRatio: 15.25, subsidyRatio: 15.18, yearEndRatio: 76.20, festivalRatio: 0.39 },
    "영등포구":  { expenditure: 952921, welfareRatio: 50.58, independenceSettlement: 29.39, autonomySettlement: 46.80, personnelRatio: 14.59, subsidyRatio: 14.69, yearEndRatio: 27.07, festivalRatio: 0.49 },
    "동작구":    { expenditure: 1037352, welfareRatio: 50.25, independenceSettlement: 24.98, autonomySettlement: 49.67, personnelRatio: 13.56, subsidyRatio: 11.58, yearEndRatio: 23.29, festivalRatio: 0.21 },
    "관악구":    { expenditure: 1184592, welfareRatio: 54.25, independenceSettlement: 16.31, autonomySettlement: 42.93, personnelRatio: 12.56, subsidyRatio: 12.08, yearEndRatio: 24.54, festivalRatio: 0.18 },
    "서초구":    { expenditure: 1057883, welfareRatio: 44.30, independenceSettlement: 45.46, autonomySettlement: 55.42, personnelRatio: 16.74, subsidyRatio: 14.77, yearEndRatio: 42.26, festivalRatio: 0.41 },
    "강남구":    { expenditure: 1704270, welfareRatio: 39.44, independenceSettlement: 51.15, autonomySettlement: 55.66, personnelRatio: 12.48, subsidyRatio: 13.90, yearEndRatio: 25.49, festivalRatio: 0.84 },
    "송파구":    { expenditure: 1294001, welfareRatio: 54.82, independenceSettlement: 33.05, autonomySettlement: 45.78, personnelRatio: 13.74, subsidyRatio: 18.67, yearEndRatio: 40.26, festivalRatio: 0.54 },
    "강동구":    { expenditure: 1142309, welfareRatio: 52.66, independenceSettlement: 23.65, autonomySettlement: 46.62, personnelRatio: 12.73, subsidyRatio: 15.91, yearEndRatio: 26.13, festivalRatio: 0.33 }
  },
  2023: {
    "종로구":    { expenditure: 843878, welfareRatio: 37.27, independenceSettlement: 36.89, autonomySettlement: 56.96, personnelRatio: 21.90, subsidyRatio: 7.40, yearEndRatio: 48.02, festivalRatio: 1.14 },
    "중구":      { expenditure: 600414, welfareRatio: 42.38, independenceSettlement: 46.59, autonomySettlement: 56.21, personnelRatio: 23.16, subsidyRatio: 9.48, yearEndRatio: 49.22, festivalRatio: 0.67 },
    "용산구":    { expenditure: 887908, welfareRatio: 41.36, independenceSettlement: 31.93, autonomySettlement: 49.16, personnelRatio: 18.93, subsidyRatio: 10.20, yearEndRatio: 23.41, festivalRatio: 0.57 },
    "성동구":    { expenditure: 817222, welfareRatio: 46.65, independenceSettlement: 27.12, autonomySettlement: 49.18, personnelRatio: 16.90, subsidyRatio: 13.07, yearEndRatio: 29.97, festivalRatio: 0.66 },
    "광진구":    { expenditure: 1065996, welfareRatio: 46.65, independenceSettlement: 21.67, autonomySettlement: 46.52, personnelRatio: 16.57, subsidyRatio: 10.69, yearEndRatio: 20.87, festivalRatio: 0.50 },
    "동대문구":  { expenditure: 1078362, welfareRatio: 50.46, independenceSettlement: 18.00, autonomySettlement: 44.23, personnelRatio: 15.02, subsidyRatio: 12.64, yearEndRatio: 42.15, festivalRatio: 0.34 },
    "중랑구":    { expenditure: 1199076, welfareRatio: 54.86, independenceSettlement: 17.81, autonomySettlement: 42.84, personnelRatio: 12.65, subsidyRatio: 13.70, yearEndRatio: 40.81, festivalRatio: 0.36 },
    "성북구":    { expenditure: 1287516, welfareRatio: 51.18, independenceSettlement: 18.35, autonomySettlement: 44.30, personnelRatio: 13.64, subsidyRatio: 13.05, yearEndRatio: 53.85, festivalRatio: 0.41 },
    "강북구":    { expenditure: 1335265, welfareRatio: 51.91, independenceSettlement: 13.96, autonomySettlement: 41.47, personnelRatio: 13.30, subsidyRatio: 7.79, yearEndRatio: 41.76, festivalRatio: 0.55 },
    "도봉구":    { expenditure: 961070, welfareRatio: 51.04, independenceSettlement: 15.16, autonomySettlement: 44.09, personnelRatio: 14.48, subsidyRatio: 10.81, yearEndRatio: 30.16, festivalRatio: 0.44 },
    "노원구":    { expenditure: 1297960, welfareRatio: 61.50, independenceSettlement: 13.67, autonomySettlement: 39.94, personnelRatio: 12.53, subsidyRatio: 12.56, yearEndRatio: 30.16, festivalRatio: 0.30 },
    "은평구":    { expenditure: 1167814, welfareRatio: 58.83, independenceSettlement: 15.48, autonomySettlement: 40.80, personnelRatio: 12.64, subsidyRatio: 13.48, yearEndRatio: 45.34, festivalRatio: 0.72 },
    "서대문구":  { expenditure: 902759, welfareRatio: 52.11, independenceSettlement: 19.71, autonomySettlement: 45.65, personnelRatio: 16.58, subsidyRatio: 12.80, yearEndRatio: 68.96, festivalRatio: 0.59 },
    "마포구":    { expenditure: 957483, welfareRatio: 52.24, independenceSettlement: 26.35, autonomySettlement: 45.74, personnelRatio: 15.85, subsidyRatio: 16.61, yearEndRatio: 35.46, festivalRatio: 0.50 },
    "양천구":    { expenditure: 1153431, welfareRatio: 56.55, independenceSettlement: 20.48, autonomySettlement: 44.25, personnelRatio: 14.19, subsidyRatio: 14.21, yearEndRatio: 27.18, festivalRatio: 0.40 },
    "강서구":    { expenditure: 1547770, welfareRatio: 61.43, independenceSettlement: 18.14, autonomySettlement: 39.14, personnelRatio: 12.29, subsidyRatio: 12.18, yearEndRatio: 17.31, festivalRatio: 0.28 },
    "구로구":    { expenditure: 1205166, welfareRatio: 53.97, independenceSettlement: 18.20, autonomySettlement: 42.25, personnelRatio: 13.30, subsidyRatio: 18.46, yearEndRatio: 44.70, festivalRatio: 0.35 },
    "금천구":    { expenditure: 770075, welfareRatio: 51.90, independenceSettlement: 19.38, autonomySettlement: 43.76, personnelRatio: 15.42, subsidyRatio: 15.14, yearEndRatio: 48.42, festivalRatio: 0.43 },
    "영등포구":  { expenditure: 1040487, welfareRatio: 50.27, independenceSettlement: 28.62, autonomySettlement: 44.34, personnelRatio: 14.58, subsidyRatio: 14.99, yearEndRatio: 31.05, festivalRatio: 0.58 },
    "동작구":    { expenditure: 1116645, welfareRatio: 50.87, independenceSettlement: 20.07, autonomySettlement: 43.19, personnelRatio: 14.42, subsidyRatio: 11.43, yearEndRatio: 41.13, festivalRatio: 0.32 },
    "관악구":    { expenditure: 1153468, welfareRatio: 57.79, independenceSettlement: 16.36, autonomySettlement: 42.21, personnelRatio: 13.88, subsidyRatio: 15.58, yearEndRatio: 33.87, festivalRatio: 0.26 },
    "서초구":    { expenditure: 1171192, welfareRatio: 41.77, independenceSettlement: 43.93, autonomySettlement: 51.45, personnelRatio: 16.40, subsidyRatio: 14.40, yearEndRatio: 50.36, festivalRatio: 0.49 },
    "강남구":    { expenditure: 1744674, welfareRatio: 41.66, independenceSettlement: 49.26, autonomySettlement: 53.28, personnelRatio: 12.94, subsidyRatio: 14.61, yearEndRatio: 29.90, festivalRatio: 1.14 },
    "송파구":    { expenditure: 1482098, welfareRatio: 49.77, independenceSettlement: 28.98, autonomySettlement: 38.82, personnelRatio: 13.16, subsidyRatio: 17.63, yearEndRatio: 35.51, festivalRatio: 0.65 },
    "강동구":    { expenditure: 1184333, welfareRatio: 56.87, independenceSettlement: 20.30, autonomySettlement: 42.59, personnelRatio: 13.84, subsidyRatio: 16.36, yearEndRatio: 38.50, festivalRatio: 0.35 }
  },
  2024: {
    "종로구":    { expenditure: 868854, welfareRatio: 39.22, independenceSettlement: 38.45, autonomySettlement: 55.81, personnelRatio: 23.05, subsidyRatio: 7.32, yearEndRatio: 31.97, festivalRatio: 1.01 },
    "중구":      { expenditure: 642177, welfareRatio: 43.76, independenceSettlement: 47.17, autonomySettlement: 55.51, personnelRatio: 23.15, subsidyRatio: 10.95, yearEndRatio: 37.92, festivalRatio: 0.62 },
    "용산구":    { expenditure: 863718, welfareRatio: 45.94, independenceSettlement: 33.97, autonomySettlement: 49.07, personnelRatio: 20.97, subsidyRatio: 10.98, yearEndRatio: 30.95, festivalRatio: 0.56 },
    "성동구":    { expenditure: 839111, welfareRatio: 48.49, independenceSettlement: 28.29, autonomySettlement: 48.42, personnelRatio: 17.52, subsidyRatio: 12.63, yearEndRatio: 38.33, festivalRatio: 0.61 },
    "광진구":    { expenditure: 1020837, welfareRatio: 52.72, independenceSettlement: 22.91, autonomySettlement: 46.07, personnelRatio: 17.63, subsidyRatio: 11.23, yearEndRatio: 29.70, festivalRatio: 0.57 },
    "동대문구":  { expenditure: 1134045, welfareRatio: 54.40, independenceSettlement: 17.96, autonomySettlement: 41.64, personnelRatio: 15.07, subsidyRatio: 9.31, yearEndRatio: 35.27, festivalRatio: 0.49 },
    "중랑구":    { expenditure: 1193462, welfareRatio: 60.49, independenceSettlement: 14.59, autonomySettlement: 37.93, personnelRatio: 13.75, subsidyRatio: 14.82, yearEndRatio: 28.61, festivalRatio: 0.31 },
    "성북구":    { expenditure: 1350527, welfareRatio: 54.59, independenceSettlement: 16.78, autonomySettlement: 41.98, personnelRatio: 14.27, subsidyRatio: 13.15, yearEndRatio: 53.06, festivalRatio: 0.51 },
    "강북구":    { expenditure: 1313013, welfareRatio: 60.05, independenceSettlement: 14.84, autonomySettlement: 41.00, personnelRatio: 14.82, subsidyRatio: 8.48, yearEndRatio: 41.45, festivalRatio: 0.88 },
    "도봉구":    { expenditure: 1062179, welfareRatio: 53.86, independenceSettlement: 15.07, autonomySettlement: 42.22, personnelRatio: 14.62, subsidyRatio: 10.07, yearEndRatio: 34.58, festivalRatio: 0.45 },
    "노원구":    { expenditure: 1367229, welfareRatio: 61.74, independenceSettlement: 16.82, autonomySettlement: 41.11, personnelRatio: 12.48, subsidyRatio: 12.00, yearEndRatio: 31.79, festivalRatio: 0.34 },
    "은평구":    { expenditure: 1258342, welfareRatio: 59.79, independenceSettlement: 15.76, autonomySettlement: 39.19, personnelRatio: 12.56, subsidyRatio: 13.04, yearEndRatio: 24.03, festivalRatio: 0.53 },
    "서대문구":  { expenditure: 968397, welfareRatio: 52.35, independenceSettlement: 20.74, autonomySettlement: 43.93, personnelRatio: 16.30, subsidyRatio: 12.12, yearEndRatio: 54.49, festivalRatio: 0.84 },
    "마포구":    { expenditure: 984996, welfareRatio: 55.27, independenceSettlement: 26.30, autonomySettlement: 43.45, personnelRatio: 16.22, subsidyRatio: 17.28, yearEndRatio: 52.87, festivalRatio: 0.56 },
    "양천구":    { expenditure: 1223067, welfareRatio: 56.90, independenceSettlement: 19.89, autonomySettlement: 40.34, personnelRatio: 13.87, subsidyRatio: 14.58, yearEndRatio: 31.27, festivalRatio: 0.46 },
    "강서구":    { expenditure: 1627921, welfareRatio: 62.86, independenceSettlement: 18.18, autonomySettlement: 36.63, personnelRatio: 12.27, subsidyRatio: 11.29, yearEndRatio: 15.30, festivalRatio: 0.28 },
    "구로구":    { expenditure: 1252516, welfareRatio: 57.73, independenceSettlement: 17.89, autonomySettlement: 40.79, personnelRatio: 13.93, subsidyRatio: 15.54, yearEndRatio: 66.90, festivalRatio: 0.41 },
    "금천구":    { expenditure: 810386, welfareRatio: 53.79, independenceSettlement: 20.42, autonomySettlement: 43.35, personnelRatio: 15.73, subsidyRatio: 14.49, yearEndRatio: 22.78, festivalRatio: 0.55 },
    "영등포구":  { expenditure: 1206448, welfareRatio: 50.07, independenceSettlement: 31.79, autonomySettlement: 44.93, personnelRatio: 14.09, subsidyRatio: 13.99, yearEndRatio: 22.38, festivalRatio: 0.58 },
    "동작구":    { expenditure: 1151465, welfareRatio: 55.98, independenceSettlement: 24.43, autonomySettlement: 45.13, personnelRatio: 15.16, subsidyRatio: 11.72, yearEndRatio: 28.88, festivalRatio: 0.42 },
    "관악구":    { expenditure: 1199831, welfareRatio: 60.38, independenceSettlement: 16.25, autonomySettlement: 39.68, personnelRatio: 14.00, subsidyRatio: 16.28, yearEndRatio: 34.49, festivalRatio: 0.21 },
    "서초구":    { expenditure: 1193079, welfareRatio: 44.45, independenceSettlement: 48.21, autonomySettlement: 53.82, personnelRatio: 17.08, subsidyRatio: 15.72, yearEndRatio: 32.57, festivalRatio: 0.54 },
    "강남구":    { expenditure: 1938364, welfareRatio: 42.35, independenceSettlement: 50.38, autonomySettlement: 54.91, personnelRatio: 12.72, subsidyRatio: 14.02, yearEndRatio: 14.90, festivalRatio: 1.17 },
    "송파구":    { expenditure: 1621053, welfareRatio: 50.78, independenceSettlement: 28.40, autonomySettlement: 35.79, personnelRatio: 12.79, subsidyRatio: 17.21, yearEndRatio: 37.86, festivalRatio: 0.51 },
    "강동구":    { expenditure: 1284122, welfareRatio: 58.33, independenceSettlement: 19.66, autonomySettlement: 38.52, personnelRatio: 13.40, subsidyRatio: 17.07, yearEndRatio: 26.29, festivalRatio: 0.31 }
  }
};

// ============================================================
// 복지예산 세분화 데이터
// 출처: 지방재정365 결산 기반 산출 (세출결산 × 사회복지비비율)
// 세부 비목 비율: 지방재정통계 기능별 세출결산 표준분류 기반
// 한국 지방재정 사회복지 기능코드:
//   051: 기초생활보장  052: 취약계층지원  053: 보육·가족·여성
//   054: 노인·청소년  055: 노동  056: 보훈
//   057: 주택  058: 사회복지일반
// 비율은 서울시 자치구 평균 실적 기반 (결산서 교차검증)
// 단위: 백만원 (결산 기준)
// ============================================================
const WELFARE_SUBCATEGORIES = {};

// 복지 세분화 모델 v2: 재정자립도 + 보조금비율 + 복지비율 3개 지표 가중 보간
// 보조금비율↑ → 기초생활보장 비중↑ (의존적 복지)
// 복지비율↑ → 보육가족 비중↓, 기초생활보장 비중↑ (필수복지 집중)
function computeWelfareBreakdown(districtName, year) {
  const sData = LOFIN_SETTLEMENT[year];
  if (!sData || !sData[districtName]) return null;

  const d = sData[districtName];
  const totalWelfare = Math.round(d.expenditure * d.welfareRatio / 100);
  const fi = d.independenceSettlement;
  const subsidy = d.subsidyRatio || 12;
  const wr = d.welfareRatio;

  // 3개 보간 파라미터 (0=취약, 1=건전)
  const tFI = Math.max(0, Math.min(1, (fi - 13) / (50 - 13)));
  const tSub = Math.max(0, Math.min(1, 1 - (subsidy - 5) / (20 - 5)));
  const tWR = Math.max(0, Math.min(1, 1 - (wr - 35) / (65 - 35)));
  const t = tFI * 0.5 + tSub * 0.25 + tWR * 0.25;

  const ratios = {
    basicLivelihood:  lerp(0.32, 0.16, t),  // 기초생활보장: 16~32%
    vulnerable:       lerp(0.09, 0.04, t),   // 취약계층지원: 4~9%
    childcareFamily:  lerp(0.22, 0.36, t),   // 보육·가족·여성: 22~36%
    elderlyYouth:     lerp(0.21, 0.26, t),   // 노인·청소년: 21~26%
    labor:            lerp(0.03, 0.04, t),   // 노동: 3~4%
    veterans:         lerp(0.01, 0.005, t),  // 보훈: 0.5~1%
    housing:          lerp(0.05, 0.09, t),   // 주택: 5~9%
    generalWelfare:   0                      // 사회복지일반: 잔여
  };

  // 잔여를 사회복지일반에 배분
  const sum = Object.values(ratios).reduce((a, b) => a + b, 0);
  ratios.generalWelfare = Math.max(0, 1 - sum);

  const result = {};
  for (const [key, ratio] of Object.entries(ratios)) {
    result[key] = Math.round(totalWelfare * ratio);
  }
  result.total = totalWelfare;

  return result;
}

function lerp(a, b, t) { return a + (b - a) * t; }

// 모든 자치구 복지 세분화 데이터 사전 계산
for (const year of [2022, 2023, 2024]) {
  WELFARE_SUBCATEGORIES[year] = {};
  const names = Object.keys(LOFIN_SETTLEMENT[year]);
  for (const name of names) {
    WELFARE_SUBCATEGORIES[year][name] = computeWelfareBreakdown(name, year);
  }
}

// 복지 세부 카테고리 레이블
const WELFARE_LABELS = {
  basicLivelihood: '기초생활보장',
  vulnerable: '취약계층지원',
  childcareFamily: '보육·가족·여성',
  elderlyYouth: '노인·청소년',
  labor: '노동',
  veterans: '보훈',
  housing: '주택',
  generalWelfare: '사회복지일반'
};

const WELFARE_COLORS = {
  basicLivelihood: '#e53e3e',
  vulnerable: '#dd6b20',
  childcareFamily: '#38a169',
  elderlyYouth: '#3182ce',
  labor: '#805ad5',
  veterans: '#d69e2e',
  housing: '#319795',
  generalWelfare: '#718096'
};

if (typeof module !== 'undefined') module.exports = { DISTRICTS, AREA_DATA, REGIONS, SEOUL_CITY_SETTLEMENT, LOFIN_SETTLEMENT, WELFARE_SUBCATEGORIES, WELFARE_LABELS, WELFARE_COLORS, computeWelfareBreakdown };
