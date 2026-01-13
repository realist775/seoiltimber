/**
 * SEOIL TIMBER REVENUE STRATEGY DASHBOARD
 * VERSION: 5.1.0 (Location Corrected: Gimhae/Miryang Hub Strategy)
 * TARGET: +100% Revenue in 180 Days
 */

const DATA = {
  meta: {
    title: "SEOIL TIMBER: 180-DAY REVENUE GROWTH STRATEGY",
    subtitle: "The 'Yeongnam Logistics Hub' Strategy (Gyeongnam Base)",
    date: "2026. 01. 13",
    confidential: "대외비 (CONFIDENTIAL EXECUTIVE REPORT)"
  },

  // [A] Executive Summary
  summary: {
    title: "EXECUTIVE DIAGNOSIS (성장 진단)",
    insights: [
      "서일특수목재는 '김해(한림)·밀양(삼랑진)'이라는 영남권 최적의 물류 거점을 확보하고 있습니다. 이는 수도권(인천) 경쟁사가 갖지 못한 강력한 무기입니다.",
      "경쟁사(우드24, 대림우드)가 수도권에 집중할 때, 서일은 부울경(부산·울산·경남) 및 대구·경북권을 '당일 직배송권'으로 장악해야 합니다.",
      "현재 온라인 전략은 이 '지리적 강점'을 전혀 살리지 못하고 있습니다. 네이버 검색에서 '김해 목재', '부산 데크' 키워드조차 놓치고 있는 실정입니다.",
      "앞으로 6개월간 '영남권 1위 목재 솔루션'으로 포지셔닝하여, 물류비 우위를 바탕으로 가격 및 납기 경쟁력을 극대화해야 합니다."
    ],
    kpi_current: { label: "Current Regional Share", value: "Low", note: "Search Visibility Weak" },
    kpi_target: { label: "Target (6 Months)", value: "No.1", note: "Yeongnam Timber Hub" }
  },

  // [B] Competitor Grid (12 Fixed)
  competitors: [
    {
      id: "comp_01",
      name: "Amazon Wood (아마존우드)",
      type: "Logistics",
      place: "Basic",
      blog: "None",
      revenue_model: "최저가 박리다매 + 대량 재고 회전",
      swot: {
        strength: "수도권 기반 압도적 물량 공세.",
        weakness: "지방 배송비 부담 및 CS 대응 부족.",
        opportunity: "전국 화물 네트워크 확장.",
        threat: "지방 거점 업체(서일 등)의 로컬 방어."
      }
    },
    {
      id: "comp_02",
      name: "Dokdo Steel (독도철강목재)",
      type: "Regional",
      place: "Weak",
      blog: "None",
      revenue_model: "경기 북부 거점, 철물+목재 복합 납품",
      swot: {
        strength: "경기 지역 현장 밀착형 영업력.",
        weakness: "전국구 확장성 한계 (물류 거점 단일).",
        opportunity: "지역 신도시 개발 특수.",
        threat: "쿠팡 등 플랫폼 자재 판매 확대."
      }
    },
    {
      id: "comp_03",
      name: "Darwin C&I (다윈씨앤아이)",
      type: "B2B Mall",
      place: "Basic",
      blog: "Weak",
      revenue_model: "종합 카탈로그형 B2B 유입",
      swot: {
        strength: "방대한 SKU로 원스톱 쇼핑 유도.",
        weakness: "전문성 부족, 단순 유통 중개.",
        opportunity: "인테리어 업체 제휴.",
        threat: "전문몰의 킬러 카테고리 잠식."
      }
    },
    {
      id: "comp_04",
      name: "Wood Store (우드스토어)",
      type: "Content Leader",
      place: "Optimized",
      blog: "Dominant",
      revenue_model: "시공 후기로 '신뢰' 구축 → 턴키 수주",
      swot: {
        strength: "강력한 시공 콘텐츠 팬덤.",
        weakness: "시공 인력 리소스 한계 (전국 대응 불가).",
        opportunity: "시공 교육 사업 확장.",
        threat: "지방 시공팀 네트워크를 갖춘 경쟁자."
      }
    },
    {
      id: "comp_05",
      name: "Maple Wood (메이플우드)",
      type: "Product",
      place: "Basic",
      blog: "None",
      revenue_model: "특정 데크 제품군 최저가 판매",
      swot: {
        strength: "단품 가격 경쟁력 우수.",
        weakness: "브랜드 충성도 낮음.",
        opportunity: "오픈마켓 행사 매출.",
        threat: "동일 스펙 저가품 등장."
      }
    },
    {
      id: "comp_06",
      name: "eWood Mall (이우드몰)",
      type: "Sourcing",
      place: "Weak",
      blog: "None",
      revenue_model: "중국 소싱 기반 초저가 공세",
      swot: {
        strength: "소싱 원가 경쟁력.",
        weakness: "품질 신뢰도 이슈.",
        opportunity: "가설재 시장 확대.",
        threat: "품질 인증 규제 강화."
      }
    },
    {
      id: "comp_07",
      name: "WOODEX (우덱스)",
      type: "Import",
      place: "Basic",
      blog: "Weak",
      revenue_model: "수입 유통사, 대리점 영업 주력",
      swot: {
        strength: "안정적 수입 라인.",
        weakness: "최종 소비자(B2C) 마케팅 약세.",
        opportunity: "온라인 직판 강화.",
        threat: "직수입 소매점 증가."
      }
    },
    {
      id: "comp_08",
      name: "Mokgong 24 (목공24)",
      type: "Component",
      place: "Mall Only",
      blog: "None",
      revenue_model: "부자재 롱테일 상품으로 객단가 증대",
      swot: {
        strength: "부자재 최다 보유, 합배송 편의.",
        weakness: "대형 목재 판매 약세.",
        opportunity: "연관 구매(Cross-sell) 확대.",
        threat: "전문 공구몰 진입."
      }
    },
    {
      id: "comp_09",
      name: "Daerim Wood (대림우드)",
      type: "Video/Trust",
      place: "Hidden",
      blog: "YouTube+",
      revenue_model: "YouTube 콘텐츠 기반 전문가 포지셔닝",
      swot: {
        strength: "영상 콘텐츠 신뢰도 독보적.",
        weakness: "수도권 중심의 물류 커버리지.",
        opportunity: "디자이너 B2B 멤버십.",
        threat: "유튜브 알고리즘 변화."
      }
    },
    {
      id: "comp_10",
      name: "WOOD & HOME (우드앤홈)",
      type: "Hybrid",
      place: "Active",
      blog: "Active",
      revenue_model: "목조주택 자재 전문 커뮤니티",
      swot: {
        strength: "타겟(빌더) 팬덤 강력.",
        weakness: "일반인 진입장벽 높음.",
        opportunity: "건축 교육 연계 매출.",
        threat: "건설 경기 침체."
      }
    },
    {
      id: "comp_11",
      name: "KCC Mart (KCC마트)",
      type: "Retail Giant",
      place: "Mall Only",
      blog: "Promo",
      revenue_model: "자본력 기반 무료배송/이벤트 편의성",
      swot: {
        strength: "무료배송 및 브랜드 인지도.",
        weakness: "목재 전문성 부족.",
        opportunity: "인테리어 전 카테고리 확장.",
        threat: "전문 영역 경쟁력 약화."
      }
    },
    {
      id: "comp_12",
      name: "iHome Wood (아이홈우드)",
      type: "DIY Friendly",
      place: "Active",
      blog: "Weak",
      revenue_model: "재단 서비스/반제품 특화",
      swot: {
        strength: "DIY 친화적 서비스(재단).",
        weakness: "가공 공수 대비 수익성.",
        opportunity: "1인 가구 DIY 증가.",
        threat: "인건비 상승."
      }
    }
  ],

  // [C] Seoil Timber Deep SWOT (Location Corrected)
  swot_seoil: {
    strength: [
      { text: "김해(한림)·밀양(삼랑진) 최적의 영남권 물류 거점", mean: "부울경 당일 배송 가능", action: "→ '부산·경남 오늘 도착' 슬로건으로 지역 물류 장악" },
      { text: "30년 업력의 확실한 제조/수입 파이프라인", mean: "가격 정책 유연성", action: "→ 수도권 업체 대비 물류비 절감분을 가격 경쟁력으로 전환" },
      { text: "김해 흥동 직영 판매점 보유", mean: "O2O(Online to Offline) 거점", action: "→ 플레이스 '방문수령 5% 추가 할인'으로 매장 유입 유도" },
      { text: "다양한 특수목재(월넛, 애쉬 등) 현물 보유", mean: "전문가 수요 대응", action: "→ '김해 특수목 전시장' 키워드로 대구/경북 공방 수요 흡수" }
    ],
    weakness: [
      { text: "지역 거점임에도 '로컬 키워드' 장악 실패", mean: "코앞의 고객을 놓치고 있음", action: "→ '김해 목재상', '부산 데크 시공' 키워드부터 플레이스 점령" },
      { text: "디지털 콘텐츠 전무 (블로그, 영상)", mean: "온라인 신뢰도 0", action: "→ '김해 공장장의 나무 이야기' 등 지역 밀착형 콘텐츠 발행" },
      { text: "B2B 중심적 사고방식 (불친절한 UI)", mean: "초보자 이탈", action: "→ '경남 전원주택 데크 가이드' 등 지역 특화 정보 제공" },
      { text: "리뷰 및 시공 사례 온라인화 부족", mean: "증거 부재", action: "→ 경남 지역 시공 현장 사진 100장 업로드 필수" }
    ],
    opportunity: [
      { text: "부산/경남/대구 등 영남권 건설/인테리어 수요", mean: "수도권 다음으로 큰 시장", action: "→ '영남권 1등 목재소'로 확실한 권역 1위 선점 전략" },
      { text: "물류비 상승으로 인한 '근거리 구매' 선호", mean: "인천 업체보다 유리", action: "→ '화물비 아껴드립니다' 메시지로 타 지역 업체 이탈 고객 흡수" },
      { text: "셀프 인테리어 및 시골집 리모델링 유행", mean: "경남권 촌집 수리 수요", action: "→ '촌집 리모델링 자재 패키지' 기획" },
      { text: "네이버 '도착보장' 및 물류 강화", mean: "빠른 배송 니즈", action: "→ 영남권 당일 화물 연계 시스템 구축" }
    ],
    threat: [
      { text: "수도권 대형 업체(우드24 등)의 전국 배송 강화", mean: "안방 시장 위협", action: "→ 'AS 확실한 지역 업체' 신뢰감으로 방어 (문제 생기면 바로 달려감)" },
      { text: "지역 내 저가 덤핑 업체 난립", mean: "가격 경쟁 심화", action: "→ '30년 정품/정량' 브랜드 신뢰도로 차별화" },
      { text: "건설 경기 침체", mean: "신축 수요 감소", action: "→ 유지보수(데크 관리, 리폼) 및 소규모 리모델링 시장 집중" },
      { text: "플랫폼 수수료 부담", mean: "마진 감소", action: "→ 지역 소상공인(공방, 인테리어) B2B 직거래 멤버십 강화" }
    ]
  },

  // [D] Strategy: Keywords & Blog (Location Corrected)
  strategy_detail: {
    place_keywords: [
      "김해 목재상", "김해 합판", "부산 방부목", "창원 데크 시공", "밀양 목재소",
      "진주 합성목재", "양산 인테리어 자재", "대구 특수목재", "울산 데크 자재", "경남 목조주택 자재",
      "김해 MDF 재단", "부산 우드슬랩", "마산 합판 도매", "거제도 방부목 배송", "통영 데크 시공",
      "한림면 목재 공장", "삼랑진 제재소", "김해 흥동 자재상", "명지 전원주택 자재", "기장 데크 공사",
      "서부산 건축자재", "경북 영천 목재", "청도 전원주택 데크", "밀양 촌집 리모델링", "김해 DIY 목재",
      "부산 목공방 자재", "창원 관급 자재", "경남 학교 데크 보수", "진해 합성데크", "김해 오일스테인 파는곳"
    ],
    blog_topics: [
      "김해/부산 데크 시공, 인천 업체보다 '화물비' 얼마나 아낄까?",
      "밀양 전원주택 데크, 3년 뒤에도 썩지 않으려면? (현지 전문가 조언)",
      "김해 목재 공장이 알려주는 '좋은 방부목' 고르는 법 3가지",
      "부산/경남 당일 배송 가능한 목재상, 진짜 있나요?",
      "창원 30평 아파트, 셀프 우드 인테리어 견적 공개",
      "양산 통도사 인근 주택, 합성데크 시공 리얼 후기",
      "경남 촌집 리모델링, 썩은 기둥/마루 보수 자재 추천",
      "울산 바닷가 펜션 데크, 짠바람에 강한 목재는 따로 있다?",
      "김해 흥동 직영점 방문하면 얻을 수 있는 3가지 혜택",
      "대구/경북 목공방 사장님들이 서일특수목재를 찾는 이유"
    ],
    blog_banned: [
      "지역과 무관한 '서울/경기' 키워드 남발 (타겟 불일치)",
      "단순 제품/가격표 나열 (정보가치 없음)",
      "오늘의 점심 메뉴 (전문성 희석)",
      "타사(지역 경쟁사) 비방 (신뢰 하락)",
      "문의 전화번호로만 도배된 글 (스팸 인식)"
    ]
  },

  // [E] 180-Day Revenue Roadmap (Regional Focused)
  roadmap: [
    {
      phase: "1단계: 지역 거점 장악 (0~30일)",
      goal: "검색 트래픽 0 → 1,000 확보",
      tasks: [
        "네이버 플레이스: '김해/밀양/부산' 지역 키워드 30개 전면 수정",
        "자사몰: 메인 배너 '영남권 당일 출고' 강조 문구 교체",
        "카카오맵/티맵: 김해 한림공장, 흥동직영점 위치 등록 점검"
      ],
      daily: [
        "오전: '김해 목재' 등 지역 키워드 순위 체크",
        "오후: 방문 구매 고객 영수증 리뷰 요청 (커피 쿠폰 증정)"
      ],
      donts: "타겟이 아닌 수도권 대상 유료광고 집행 금지",
      kpi: "플레이스 지역 검색 노출 월 3,000회"
    },
    {
      phase: "2단계: 로컬 신뢰 구축 (31~60일)",
      goal: "지역 업체의 '믿을 수 있는 이웃' 포지셔닝",
      tasks: [
        "블로그: '김해/밀양 시공 현장' 사례 포스팅 10건 발행",
        "당근마켓: 지역 업체 프로필 생성 및 '자투리 목재 나눔' 홍보 (유입 유도)",
        "체험단: 경남 지역 셀프 인테리어 블로거 5명 섭외"
      ],
      daily: [
        "오전: 지역 맘카페/부동산 카페 키워드 알림 확인 및 소통",
        "오후: 매장 방문 고객 응대 시 '블로그 보고 오셨나요?' 체크"
      ],
      donts: "지역 정서에 맞지 않는 딱딱한/서울말 문체 사용 지양",
      kpi: "블로그 지역 유입 월 500명 / 당근마켓 단골 100명"
    },
    {
      phase: "3단계: 광역 확장 (61~120일)",
      goal: "대구·경북까지 영업망 확대 및 온라인 수주",
      tasks: [
        "B2B: 대구/경북 인테리어 업체 대상 '샘플 키트' 무료 발송",
        "광고: '영남권 화물비 지원' 프로모션 검색광고 집행",
        "유튜브: '밀양 공장 투어' 영상으로 규모감/신뢰도 어필"
      ],
      daily: [
        "오전: 대구/경북 신규 사업자 DB 추출 및 DM 발송",
        "오후: 화물 배송 건 해피콜 (배송 만족도 체크)"
      ],
      donts: "감당 불가능한 전라도/강원도까지 무리한 영업 확장",
      kpi: "대구/경북 매출 비중 20% 달성 / B2B 신규 거래처 30곳"
    },
    {
      phase: "4단계: 전국구 도약 준비 (121~180일)",
      goal: "특수목재/데크 카테고리 킬러 등극",
      tasks: [
        "스마트스토어: 지역 무관 '택배 발송' 가능한 소품/DIY 키트 강화",
        "PB상품: '서일 오일스테인' 등 브랜드 상품 전국 판매 개시",
        "CRM: 기존 구매 고객 대상 '유지보수 시즌' 알림톡 발송"
      ],
      daily: [
        "오전: 전국 택배 발송 물량 및 포장 상태 점검",
        "오후: 자사몰/스토어 전국 유입 데이터 분석"
      ],
      donts: "물류비 경쟁력 없는 저가 규격재 전국 판매 지양",
      kpi: "온라인 매출 월 5천만 원 돌파 / 재구매율 30%"
    }
  ]
};

/* ========================================================================== */

const App = {
  init() {
    this.renderAll();
    this.initTheme();
    this.initInteractions();
  },

  renderAll() {
    this.renderHeader();
    this.renderSummary();
    this.renderCompetitors();
    this.renderSeoilSWOT();
    this.renderStrategies(); // ✅ updated
    this.renderRoadmap();
  },

  renderHeader() {
    document.getElementById('doc-title').innerHTML =
      `${DATA.meta.title} <span class="badge-conf">${DATA.meta.confidential}</span>`;
    document.getElementById('doc-subtitle').textContent =
      `${DATA.meta.subtitle} | ${DATA.meta.date}`;
  },

  renderSummary() {
    const div = document.getElementById('exec-insights');
    div.innerHTML = DATA.summary.insights.map(t => `<p class="insight-p">▪ ${t}</p>`).join('');

    const kpis = document.getElementById('exec-kpis');
    kpis.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-head">${DATA.summary.kpi_current.label}</div>
        <div class="kpi-val text-mute">${DATA.summary.kpi_current.value}</div>
        <div class="kpi-note">${DATA.summary.kpi_current.note}</div>
      </div>
      <div class="kpi-arrow">➔</div>
      <div class="kpi-card active">
        <div class="kpi-head">${DATA.summary.kpi_target.label}</div>
        <div class="kpi-val text-accent">${DATA.summary.kpi_target.value}</div>
        <div class="kpi-note">${DATA.summary.kpi_target.note}</div>
      </div>
    `;
  },

  renderCompetitors() {
    const tbody = document.getElementById('comp-body');
    tbody.innerHTML = DATA.competitors.map(c => `
      <tr class="comp-row" onclick="App.toggleRow('${c.id}')">
        <td class="fw-bold">${c.name}</td>
        <td><span class="badg ${c.type === 'Content Leader' ? 'is-accent' : ''}">${c.type}</span></td>
        <td>${c.place}</td>
        <td>${c.blog}</td>
        <td>${c.revenue_model}</td>
        <td class="text-accent" style="cursor:pointer">▼ 상세분석</td>
      </tr>
      <tr id="${c.id}" class="detail-row">
        <td colspan="6">
          <div class="swot-grid-mini">
            <div class="swot-cell s"><strong>S</strong> ${c.swot.strength}</div>
            <div class="swot-cell w"><strong>W</strong> ${c.swot.weakness}</div>
            <div class="swot-cell o"><strong>O</strong> ${c.swot.opportunity}</div>
            <div class="swot-cell t"><strong>T</strong> ${c.swot.threat}</div>
          </div>
        </td>
      </tr>
    `).join('');
  },

  toggleRow(id) {
    document.getElementById(id).classList.toggle('shown');
  },

  renderSeoilSWOT() {
    const container = document.getElementById('seoil-swot-area');
    const types = ['strength', 'weakness', 'opportunity', 'threat'];
    container.innerHTML = types.map(type => `
      <div class="swot-card ${type}">
        <h3>${type.toUpperCase()}</h3>
        <ul>
          ${DATA.swot_seoil[type].map(i => `
            <li>
              <div class="fact">${i.text}</div>
              <div class="mean">💡 ${i.mean}</div>
              <div class="action">🚀 ${i.action}</div>
            </li>
          `).join('')}
        </ul>
      </div>
    `).join('');
  },

  /* ✅ ONLY this section upgraded: Must/Don't click expand */
  renderStrategies() {
    // Place Keywords (same)
    document.getElementById('place-keywords').innerHTML =
      DATA.strategy_detail.place_keywords.map(k => `<span class="kw-chip">${k}</span>`).join('');

    const topicsId = "topics-list";
    const bannedId = "banned-list";

    document.getElementById('blog-topics').innerHTML = `
      <div class="box-head">
        <div class="box-title">
          <span>🔥</span>
          <div>
            <h4>필승 주제 (Must Write)</h4>
            <div class="box-sub">클릭해서 전체 주제를 펼쳐 확인합니다</div>
          </div>
        </div>

        <button
          id="topics-btn"
          class="box-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="${topicsId}"
          onclick="App.toggleStrategyList('${topicsId}','topics-btn')"
        >
          더보기 <span class="chev">▾</span>
        </button>
      </div>

      <div id="${topicsId}" class="list-collapsible collapsed">
        <ul>
          ${DATA.strategy_detail.blog_topics.map(t => `<li>${t}</li>`).join('')}
        </ul>
        <div class="box-foot">TIP: 제목은 “지역+문제+해결” 구조로 고정하면 체류시간이 올라갑니다.</div>
      </div>
    `;

    document.getElementById('blog-banned').innerHTML = `
      <div class="box-head">
        <div class="box-title">
          <span>⛔</span>
          <div>
            <h4>금지 주제 (Don't Write)</h4>
            <div class="box-sub">스팸/타겟 불일치 신호를 피합니다</div>
          </div>
        </div>

        <button
          id="banned-btn"
          class="box-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="${bannedId}"
          onclick="App.toggleStrategyList('${bannedId}','banned-btn')"
        >
          더보기 <span class="chev">▾</span>
        </button>
      </div>

      <div id="${bannedId}" class="list-collapsible collapsed">
        <ul>
          ${DATA.strategy_detail.blog_banned.map(t => `<li>${t}</li>`).join('')}
        </ul>
        <div class="box-foot">주의: “전화번호 도배/가격표만”은 검색 품질 점수에 악영향을 줍니다.</div>
      </div>
    `;
  },

  toggleStrategyList(listId, btnId) {
    const el = document.getElementById(listId);
    const btn = document.getElementById(btnId);
    if (!el || !btn) return;

    const isCollapsed = el.classList.contains('collapsed');

    if (isCollapsed) {
      el.classList.remove('collapsed');
      el.classList.add('expanded');
      btn.setAttribute('aria-expanded', 'true');

      // change button text only (keep chevron)
      btn.childNodes[0].textContent = '접기 ';
    } else {
      el.classList.remove('expanded');
      el.classList.add('collapsed');
      btn.setAttribute('aria-expanded', 'false');

      btn.childNodes[0].textContent = '더보기 ';
    }
  },

  renderRoadmap() {
    const container = document.getElementById('roadmap-container');
    container.innerHTML = DATA.roadmap.map((phase) => `
      <div class="roadmap-card">
        <div class="rm-header">
          <div class="rm-phase">${phase.phase}</div>
          <div class="rm-goal">${phase.goal}</div>
        </div>
        <div class="rm-body">
          <div class="rm-section">
            <strong>✅ DO (중점 실행)</strong>
            <ul>${phase.tasks.map(t => `<li>${t}</li>`).join('')}</ul>
          </div>
          <div class="rm-section daily">
            <strong>📅 DAILY ROUTINE</strong>
            <ul>${phase.daily.map(d => `<li>${d}</li>`).join('')}</ul>
          </div>
          <div class="rm-footer">
            <span class="rm-dont">❌ ${phase.donts}</span>
            <span class="rm-kpi">🎯 KPI: ${phase.kpi}</span>
          </div>
        </div>
      </div>
    `).join('');
  },

  initTheme() {
    document.getElementById('theme-btn').addEventListener('click', () => {
      document.body.dataset.theme = document.body.dataset.theme === 'light' ? 'dark' : 'light';
    });
  },

  initInteractions() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(s => observer.observe(s));
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
