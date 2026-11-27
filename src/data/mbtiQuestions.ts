export type MbtiAxis = 'EI' | 'SN' | 'TF' | 'JP';

export interface MbtiQuestion {
  id: number;
  axis: MbtiAxis;
  axisLabel: string;
  scenario: string;
  optionA: {
    pole: 'E' | 'S' | 'T' | 'J';
    title: string;
    detail: string;
  };
  optionB: {
    pole: 'I' | 'N' | 'F' | 'P';
    title: string;
    detail: string;
  };
}

export interface QuizAnswer {
  questionId: number;
  /**
   * -2 = Strongly A, -1 = Slightly A, +1 = Slightly B, +2 = Strongly B
   */
  weight: -2 | -1 | 1 | 2;
}

export interface AxisScore {
  axis: MbtiAxis;
  firstPole: 'E' | 'S' | 'T' | 'J';
  secondPole: 'I' | 'N' | 'F' | 'P';
  firstLabel: string;
  secondLabel: string;
  firstPercent: number;
  secondPercent: number;
  dominant: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
}

export interface CalculatedMbti {
  code: string;
  axes: AxisScore[];
}

export const MBTI_QUESTIONS: MbtiQuestion[] = [
  {
    id: 1,
    axis: 'EI',
    axisLabel: '소통과 에너지 방향',
    scenario: '동네 주민센터나 시니어클럽 일자리에 첫 출근한 날, 점심시간이 되었습니다.',
    optionA: {
      pole: 'E',
      title: '먼저 말을 걸어 동료들과 어울린다',
      detail: '근처 동료에게 어디서 오셨는지 묻고, 함께 식사하며 금세 안면을 틉니다.',
    },
    optionB: {
      pole: 'I',
      title: '조용히 식사하며 차분히 숨을 고른다',
      detail: '가볍게 인사만 나눈 뒤, 혼자만의 속도로 쉬면서 오후 일과를 정리합니다.',
    },
  },
  {
    id: 2,
    axis: 'EI',
    axisLabel: '소통과 에너지 방향',
    scenario: '일주일 중 가장 보람차고 힘이 나는 근무 환경은 어떤 모습인가요?',
    optionA: {
      pole: 'E',
      title: '방문객이나 아이들, 동료들과 계속 대화를 나누는 현장',
      detail: '사람들과 웃고 안부를 묻다 보면 시간 가는 줄 모르고 활력이 생깁니다.',
    },
    optionB: {
      pole: 'I',
      title: '정해진 공간에서 내 몫의 일을 묵묵히 해내는 현장',
      detail: '불필요한 감정 소모 없이 차분히 집중해서 결과를 낼 때 가장 편안합니다.',
    },
  },
  {
    id: 3,
    axis: 'EI',
    axisLabel: '소통과 에너지 방향',
    scenario: '근무가 끝난 오후, 지인에게서 갑작스러운 티타임 모임 연락이 왔습니다.',
    optionA: {
      pole: 'E',
      title: '반가운 마음에 자리를 잡고 수다를 떤다',
      detail: '일을 마치고 사람들을 만나 이야기를 나누면 오히려 피로가 풀립니다.',
    },
    optionB: {
      pole: 'I',
      title: '집으로 돌아가 조용히 휴식을 취한다',
      detail: '하루 동안 쓴 에너지를 집에서 조용히 쉬며 충전하는 편이 훨씬 좋습니다.',
    },
  },
  {
    id: 4,
    axis: 'SN',
    axisLabel: '업무 처리와 관점',
    scenario: '새로 맡은 업무 매뉴얼을 처음 받아 들었을 때, 가장 먼저 눈에 들어오는 것은 무엇인가요?',
    optionA: {
      pole: 'S',
      title: '구체적인 순서와 실제 현장의 규칙',
      detail: '몇 시에 무엇을 준비하고, 어떤 절차대로 처리해야 하는지 실무부터 익힙니다.',
    },
    optionB: {
      pole: 'N',
      title: '이 일이 지역사회와 사람들에게 주는 전체 의미',
      detail: '왜 이 활동이 필요한지 큰 그림을 이해해야 손에 일이 잘 잡힙니다.',
    },
  },
  {
    id: 5,
    axis: 'SN',
    axisLabel: '업무 처리와 관점',
    scenario: '매장이나 기관에 새로운 키오스크·태블릿 기록 방식이 도입되었습니다.',
    optionA: {
      pole: 'S',
      title: '익숙한 종이 장부나 기존 방식을 병행하며 천천히 익힌다',
      detail: '검증된 방법이 가장 실수가 적다고 생각하며, 손에 익을 때까지 반복합니다.',
    },
    optionB: {
      pole: 'N',
      title: '신기한 기능이 무엇인지 이것저것 눌러보며 원리를 파악한다',
      detail: '새로운 도구를 쓰면 일이 어떻게 더 편해질지 아이디어를 떠올려 봅니다.',
    },
  },
  {
    id: 6,
    axis: 'SN',
    axisLabel: '업무 처리와 관점',
    scenario: '후배나 새로운 참여자에게 업무를 인수인계해야 할 때 나의 설명 스타일은?',
    optionA: {
      pole: 'S',
      title: '눈앞의 물건과 순서를 짚어가며 정확하게 알려준다',
      detail: '실제 사례와 체크리스트를 바탕으로 실수하기 쉬운 부분을 꼼꼼히 짚어줍니다.',
    },
    optionB: {
      pole: 'N',
      title: '핵심 원리와 상황별 응용 요령을 들려준다',
      detail: '이 일의 취지와 흐름을 먼저 설명해 스스로 응용할 수 있도록 돕습니다.',
    },
  },
  {
    id: 7,
    axis: 'TF',
    axisLabel: '판단과 협업 기준',
    scenario: '함께 일하는 동료가 요즘 자꾸 지각을 해서 내 업무까지 조금 늘었습니다.',
    optionA: {
      pole: 'T',
      title: '출근 시간과 역할 분담을 명확히 짚고 조율한다',
      detail: '서로 감정이 상하지 않도록 원칙과 시간표를 기준 삼아 분명하게 이야기합니다.',
    },
    optionB: {
      pole: 'F',
      title: '집안에 무슨 힘든 일이 있는지 안부부터 조심스레 묻는다',
      detail: '당장 조금 손해를 보더라도 동료의 사정과 마음을 먼저 헤아리려 합니다.',
    },
  },
  {
    id: 8,
    axis: 'TF',
    axisLabel: '판단과 협업 기준',
    scenario: '어떤 일자리를 선택할 때 가장 중요하게 보는 기준은 무엇인가요?',
    optionA: {
      pole: 'T',
      title: '근무 조건, 급여, 업무 효율이 합리적인가',
      detail: '내가 가진 경력과 체력 대비 보람과 대우가 공정하게 맞아떨어지는지 봅니다.',
    },
    optionB: {
      pole: 'F',
      title: '함께 일하는 사람들과 분위기가 따뜻한가',
      detail: '누군가에게 진심으로 도움이 되고 서로 고마워하는 온기가 있는지 중요합니다.',
    },
  },
  {
    id: 9,
    axis: 'TF',
    axisLabel: '판단과 협업 기준',
    scenario: '방문객이나 민원인이 규정에 맞지 않는 부탁을 간곡하게 해왔습니다.',
    optionA: {
      pole: 'T',
      title: '규정상 안 되는 이유를 정중하지만 분명하게 안내한다',
      detail: '원칙이 무너지면 형평성에 어긋나므로, 대안을 찾아주되 기준은 지킵니다.',
    },
    optionB: {
      pole: 'F',
      title: '얼마나 난처할지 공감하며 가능한 선에서 도울 방법을 찾는다',
      detail: '안타까운 마음이 먼저 들어 표정을 살피고 최대한 따뜻하게 응대합니다.',
    },
  },
  {
    id: 10,
    axis: 'JP',
    axisLabel: '일정과 생활 리듬',
    scenario: '가장 일하기 편하고 오래 다닐 수 있는 근무 형태는 무엇인가요?',
    optionA: {
      pole: 'J',
      title: '매주 정해진 요일과 시간에 규칙적으로 출근하는 일',
      detail: '미리 짠 주간 계획표대로 생활 리듬이 유지될 때 마음이 가장 편합니다.',
    },
    optionB: {
      pole: 'P',
      title: '상황에 따라 시간이나 요일을 유연하게 조율할 수 있는 일',
      detail: '개인 일정이나 컨디션에 맞춰 탄력적으로 움직일 수 있어야 부담이 적습니다.',
    },
  },
  {
    id: 11,
    axis: 'JP',
    axisLabel: '일정과 생활 리듬',
    scenario: '갑작스러운 행사나 날씨 변화로 오늘 예정되어 있던 야외 업무가 취소되었습니다.',
    optionA: {
      pole: 'J',
      title: '계획이 틀어져 잠시 당황스럽고 대체 일정을 빨리 세우고 싶다',
      detail: '예상 밖의 변수보다 미리 정돈된 순서대로 마무리되는 편이 안정적입니다.',
    },
    optionB: {
      pole: 'P',
      title: '그럴 수도 있다고 넘기며 당장 할 수 있는 실내 일을 찾아본다',
      detail: '상황이 바뀌면 바뀐 대로 여유롭게 대처하며 새로운 흐름을 즐깁니다.',
    },
  },
  {
    id: 12,
    axis: 'JP',
    axisLabel: '일정과 생활 리듬',
    scenario: '평소 출근 준비와 개인 물품 정리는 어떤 편인가요?',
    optionA: {
      pole: 'J',
      title: '전날 저녁에 복장과 준비물을 미리 챙겨두고 일찍 나선다',
      detail: '준비물 누락이나 지각 걱정 없이 여유 있게 도착해야 하루가 개운합니다.',
    },
    optionB: {
      pole: 'P',
      title: '당일 아침 컨디션에 맞춰 준비하고 상황에 맞게 움직인다',
      detail: '너무 빡빡하게 미리 정해두기보다 그날그날 흐름에 맞춰 움직이는 편입니다.',
    },
  },
];

export function calculateMbtiResult(answers: QuizAnswer[]): CalculatedMbti {
  const axisRaw: Record<MbtiAxis, number> = {
    EI: 0,
    SN: 0,
    TF: 0,
    JP: 0,
  };

  for (const ans of answers) {
    const q = MBTI_QUESTIONS.find((item) => item.id === ans.questionId);
    if (!q) continue;
    // negative weight pushes towards first pole (E, S, T, J)
    // positive weight pushes towards second pole (I, N, F, P)
    axisRaw[q.axis] += ans.weight;
  }

  const maxMagnitude = 6; // 3 questions * 2 max weight

  const buildAxis = (
    axis: MbtiAxis,
    firstPole: 'E' | 'S' | 'T' | 'J',
    secondPole: 'I' | 'N' | 'F' | 'P',
    firstLabel: string,
    secondLabel: string
  ): AxisScore => {
    const raw = axisRaw[axis]; // -6 to +6
    // Convert raw to percentage for second pole: -6 => 10% second, +6 => 90% second
    const ratio = (raw + maxMagnitude) / (maxMagnitude * 2); // 0 to 1
    let secondPercent = Math.round(12 + ratio * 76); // 12% to 88%
    if (secondPercent === 50) {
      secondPercent = raw <= 0 ? 48 : 52;
    }
    const firstPercent = 100 - secondPercent;
    const dominant = firstPercent >= secondPercent ? firstPole : secondPole;

    return {
      axis,
      firstPole,
      secondPole,
      firstLabel,
      secondLabel,
      firstPercent,
      secondPercent,
      dominant,
    };
  };

  const axes: AxisScore[] = [
    buildAxis('EI', 'E', 'I', '외향 · 소통형 (E)', '내향 · 집중형 (I)'),
    buildAxis('SN', 'S', 'N', '현실 · 실무형 (S)', '아이디어 · 의미형 (N)'),
    buildAxis('TF', 'T', 'F', '원칙 · 객관형 (T)', '공감 · 배려형 (F)'),
    buildAxis('JP', 'J', 'P', '계획 · 규칙형 (J)', '유연 · 자율형 (P)'),
  ];

  const code = axes.map((a) => a.dominant).join('');
  return { code, axes };
}
