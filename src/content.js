const content = {
  brand: '다수결봇',
  navigationLabel: '주요 섹션',
  theme: {
    switchToDark: '다크 모드 켜기',
    switchToLight: '라이트 모드 켜기',
  },
  navigation: [
    { label: '금융 상담의 고민', href: '#challenge' },
    { label: '작동 방식', href: '#process' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '검증 결과 안내', href: '#guidance' },
    { label: '오픈 소식', href: '#waitlist' },
  ],
  hero: {
    id: 'hero',
    eyebrow: '신뢰를 먼저 생각하는 금융 상담 AI',
    title: '금융 상담 AI, 답변의 신뢰부터 확인하세요',
    description:
      '질문에 대한 여러 답변을 생성하고 신뢰성을 점검해, 검증 결과에 따라 답변하거나 상담사 연결을 안내합니다.',
    visualLabel: '답변 생성부터 안내까지의 흐름',
    visualSteps: ['답변 생성', '신뢰성 검증', '안내 결정'],
  },
  challenge: {
    id: 'challenge',
    eyebrow: 'WHY TRUST MATTERS',
    title: '금융 상담에서, 잘못된 답변은 치명적일 수 있습니다',
    description:
      '금융 상품 상담에서 AI가 잘못된 정보를 제공할 수 있다는 우려는 챗봇 도입을 망설이게 합니다.',
    cards: [
      {
        title: '잘못된 정보에 대한 우려',
        description: '금융 상품 상담에서는 AI 답변의 정확성이 중요합니다.',
      },
      {
        title: '도입을 망설이는 이유',
        description:
          '답변의 신뢰성을 확인하기 어려우면 상담 챗봇 도입이 부담스러울 수 있습니다.',
      },
    ],
  },
  process: {
    id: 'process',
    eyebrow: 'HOW IT WORKS',
    title: '답변을 만들고, 신뢰성을 확인합니다',
    description: '질문에 대한 여러 답변을 생성한 뒤 답변의 신뢰성을 점검합니다.',
    cards: [
      {
        title: '질문 기반 답변 생성',
        description: '사용자의 질문을 바탕으로 여러 답변을 생성합니다.',
      },
      {
        title: '신뢰성 검증',
        description: '의미 엔트로피 비율을 활용해 답변의 신뢰성을 검증합니다.',
      },
      {
        title: '검증 결과 확인',
        description: '검증 결과를 바탕으로 다음 안내를 결정합니다.',
      },
    ],
  },
  faq: {
    id: 'faq',
    eyebrow: 'FAQ',
    title: '자주 묻는 질문',
    questions: [
      {
        question: '다수결봇은 어떤 서비스인가요?',
        answer:
          '질문에 대한 여러 답변을 생성하고 신뢰성을 점검해, 검증 결과에 따라 답변하거나 상담사 연결을 안내하는 금융 상담 AI입니다.',
      },
      {
        question: '답변의 신뢰성은 어떻게 확인하나요?',
        answer:
          '여러 답변을 생성한 뒤 의미 엔트로피 비율을 활용해 답변의 신뢰성을 검증합니다.',
      },
      {
        question: '검증 결과 신뢰성이 부족하면 어떻게 되나요?',
        answer:
          '검증 결과에 따라 AI 답변을 안내하거나 필요한 경우 상담사 연결을 안내합니다.',
      },
    ],
  },
  guidance: {
    id: 'guidance',
    eyebrow: 'THE RIGHT NEXT STEP',
    title: '검증 결과에 따라, 답변 또는 상담사 연결로',
    description: '검증 결과에 따라 답변을 제공하거나 상담사 연결을 안내합니다.',
    cards: [
      {
        title: '답변 제공',
        description: '검증 결과에 따라 AI 답변을 안내합니다.',
      },
      {
        title: '상담사 연결',
        description: '필요한 경우 상담사 연결을 안내합니다.',
      },
    ],
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: 'COMING SOON',
    title: '다수결봇의 오픈 소식을 받아보세요',
    description: '이메일을 등록하고 서비스 오픈 알림을 받아보세요.',
    heroCta: '오픈 알림 받기',
    inputLabel: '이메일 주소',
    inputPlaceholder: '이메일 주소를 입력하세요',
    submitLabel: '등록하기',
    error: '이메일 주소 형식을 확인해 주세요.',
    done: '대기자 등록이 완료되었습니다.',
    duplicate: '이미 등록된 이메일 주소입니다.',
    storageError: '대기자 정보를 읽거나 저장하지 못했습니다. 다시 시도해 주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  footer: {
    copyright: '다수결봇',
    note: '신뢰할 수 있는 금융 상담을 위해',
  },
}

export default content
