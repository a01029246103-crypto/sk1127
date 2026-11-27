import { JobTrackName } from './mbtiTypes';

export interface JobTrackInfo {
  id: string;
  name: JobTrackName;
  englishSub: string;
  eligibility: string;
  hours: string;
  description: string;
  examples: string[];
  recommendedMbti: string[];
  howToApply: string;
}

export const JOB_TRACKS: JobTrackInfo[] = [
  {
    id: 'public',
    name: '공익활동형',
    englishSub: '지역사회 공헌 및 봉사와 활동 지원',
    eligibility: '만 65세 이상 기초연금 수급자 중심',
    hours: '월 30시간 내외 (일 3시간 · 월 10회)',
    description:
      '어르신이 자기만족과 성취감을 높이고 지역사회 공익을 증진하기 위해 참여하는 가장 기본적이고 부담 없는 활동입니다. 무리 없는 시간표로 이웃과 교류하며 활력을 찾을 수 있습니다.',
    examples: [
      '노노케어(취약 어르신 안부·말벗)',
      '초등학교 등하교 교통안전 지킴이',
      '복지관·경로식당 배식 및 환경 정리',
      '전통시장·관광지 동네 안내 도우미',
    ],
    recommendedMbti: ['ISFJ', 'ESFJ', 'INFJ', 'INFP', 'ESTJ'],
    howToApply: '매년 11~12월 또는 수시로 관할 행정복지센터(주민센터), 대한노인회 지회, 노인복지관에서 신청합니다.',
  },
  {
    id: 'social',
    name: '사회서비스형',
    englishSub: '경력과 역량을 활용한 돌봄·공공·교육 서비스',
    eligibility: '만 65세 이상 (일부 유형 만 60세 이상 가능)',
    hours: '월 60시간 내외 (주 15시간 · 일 3시간)',
    description:
      '시니어의 오랜 경력과 지식을 활용해 돌봄, 안전, 금융·디지털 교육, 도서관, 문화해설 등 사회적 도움이 필요한 곳에 전문 서비스를 제공하는 일자리입니다.',
    examples: [
      '도서관 도서 배가 및 운영 지원',
      '디지털·키오스크 활용 1:1 안내 튜터',
      '박물관·전시실 시니어 도슨트',
      '아동 돌봄·보육시설 및 장애인 지원 도우미',
    ],
    recommendedMbti: ['ISTJ', 'ENFJ', 'INTJ', 'INTP', 'ENFP', 'ISTP'],
    howToApply: '거주지 시니어클럽 또는 노인일자리여기(seniorro.or.kr) 누리집에서 사업단별 모집 공고를 확인해 지원합니다.',
  },
  {
    id: 'market',
    name: '시장형 사업단',
    englishSub: '시니어 공동체 매장 운영 및 제품·서비스 판매',
    eligibility: '만 60세 이상 근로 능력 보유자',
    hours: '사업단별 탄력 근무 (주 3~5일 교대)',
    description:
      '어르신들이 직접 소규모 매장이나 전문 사업단을 꾸려 카페, 베이커리, 도시락 제조, 실버택배, 수리센터 등을 운영하며 수익을 나누는 역동적인 일자리입니다.',
    examples: [
      '시니어 공동체 카페 바리스타',
      '실버택배 및 아파트 단지 내 배송',
      '반찬·도시락·베이커리 제조 및 판매',
      '자전거·소형가전·우산 수리센터',
    ],
    recommendedMbti: ['ESFP', 'ESTP', 'ISFP', 'ENTP', 'ENTJ'],
    howToApply: '지역 시니어클럽에서 사전 직무 교육(바리스타·제과 등)을 이수한 뒤 해당 사업단에 배치됩니다.',
  },
  {
    id: 'employment',
    name: '취업알선형',
    englishSub: '민간 기업·기관과 연결되는 맞춤형 경력 채용',
    eligibility: '만 60세 이상 구직 희망자',
    hours: '채용 기업 조건에 따름 (단시간~전일제 다양)',
    description:
      '수요처(민간 기업, 아파트, 병원, 연구기관, 스타트업 등)의 요구에 맞춰 일정 교육을 이수하거나 기존 직무 경력을 살려 직접 근로계약을 맺고 취업하는 형태입니다.',
    examples: [
      '중소기업·소상공인 경영 및 기술 멘토',
      '공동주택·건물 시설 및 보안·주차 관리',
      'AI 데이터 검수·문서 교열·아카이브 정리',
      '독립서점·문화공간·공원 관리직',
    ],
    recommendedMbti: ['INTJ', 'ENTJ', 'ISTJ', 'ISTP', 'INTP'],
    howToApply: '고용24(work24.go.kr), 중장년내일센터, 50플러스포털, 지역 고령자취업알선센터에 구직 등록을 진행합니다.',
  },
];
