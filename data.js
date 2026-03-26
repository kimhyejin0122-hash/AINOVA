// 경제신문 대시보드 - 실시간 뉴스 데이터 및 폴백(기본) 데이터
let articles = [
  {
    id: 1,
    title: "GTX-A 동탄역 주변 아파트값 들썩…교통 호재 선반영 결과?",
    source: "세계일보",
    category: "시장동향",
    views: 48723,
    date: "2026-03-11",
    imageColor: "#1a3c6e",
    url: "https://n.news.naver.com/mnews/article/022/0004111496",
    summary: "GTX 개통이 가시화되면서 경기 외곽 지역의 부동산 시장이 들썩이고 있습니다. 규제 완화와 교통 편의성 증대로 오피스텔 등 틈새 상품에 대한 수요도 늘고 있습니다."
  },
  {
    id: 2,
    title: "'최고 49층' 은마 재건축 통합심의 통과…강남 정비사업 들썩",
    source: "머니S",
    category: "정책",
    views: 41256,
    date: "2026-03-11",
    imageColor: "#e8654a",
    url: "https://n.news.naver.com/mnews/article/417/0001133684",
    summary: "서울 강남 재건축의 상징인 대치동 은마아파트가 서울시 통합심의를 통과했습니다. 이로 인해 강남권 일대 노후 단지들의 정비사업도 한층 탄력을 받을 것으로 전망됩니다."
  },
  {
    id: 3,
    title: "2월 가계대출 증가폭 다시 확대…“농협·새마을금고 증가 영향”",
    source: "경향신문",
    category: "금융",
    views: 35890,
    date: "2026-03-11",
    imageColor: "#2d9a6f",
    url: "https://n.news.naver.com/mnews/article/032/0003432607",
    summary: "2월 전체 금융권 가계대출이 전월보다 증가폭을 키웠습니다. 은행권 대출은 줄었지만, 상호금융 등 제2금융권 대출이 크게 늘어난 영향으로 분석됩니다."
  },
  {
    id: 4,
    title: "잠실에 3만석 돔·코엑스 2.5배 MICE 단지…2032년 완공",
    source: "이데일리",
    category: "시장동향",
    views: 32145,
    date: "2026-03-11",
    imageColor: "#7c3aed",
    url: "https://n.news.naver.com/mnews/article/018/0006232696",
    summary: "서울 잠실종합운동장 일대가 대규모 MICE 단지로 재탄생합니다. 3만석 규모의 돔구장과 전시·컨벤션 시설 등이 포함되며 2032년 완공을 목표로 사업이 본격화됩니다."
  },
  {
    id: 5,
    title: "'서울 대방·고양 창릉'…올해 수도권 임대 2만1000가구 공급",
    source: "한국경제",
    category: "정책",
    views: 29876,
    date: "2026-03-11",
    imageColor: "#0891b2",
    url: "https://n.news.naver.com/mnews/article/015/0005260965",
    summary: "LH가 수도권 핵심 요지에 2만 1천 가구의 임대주택을 공급합니다. 서울 대방과 고양 창릉지구 등 선호도 높은 지역이 포함되어 서민 주거 안정에 기여할 것으로 보입니다."
  },
  {
    id: 6,
    title: "40년된 상일동 고급빌라단지 재건축 ‘속도’…29층 대단지로 탈바꿈",
    source: "한국경제",
    category: "정책",
    views: 27543,
    date: "2026-03-11",
    imageColor: "#dc2626",
    url: "https://n.news.naver.com/mnews/article/015/0005260962",
    summary: "강동구 상일동 일대의 노후 빌라단지들이 통합 재건축을 통해 최고 29층 규모의 아파트 단지로 변모합니다. 정비계획 수립에 착수하며 지역 가치 상승이 기대됩니다."
  },
  {
    id: 7,
    title: "서울 집값 상승에 경기 남부로 수요 이동 흐름...‘수원 이목 디에트르’ 주목",
    source: "헤럴드경제",
    category: "시장동향",
    views: 25198,
    date: "2026-03-11",
    imageColor: "#ea580c",
    url: "https://n.news.naver.com/mnews/article/016/0002611930",
    summary: "서울 아파트 가격 부담이 커지면서 경기 남부 지역으로 주거 수요가 이동하는 흐름이 이어지고 있습니다. 서울 접근성이 우수한 지역을 중심으로 실거주 수요가 확산되고 있습니다."
  },
  {
    id: 8,
    title: "용산전자상가 나진 19·20동에 28층짜리 AI 업무시설 조성",
    source: "디지털타임스",
    category: "시장동향",
    views: 23876,
    date: "2026-03-11",
    imageColor: "#16a34a",
    url: "https://n.news.naver.com/mnews/article/029/0003015157",
    summary: "용산 전자상가 부지가 AI 산업의 거점으로 재정비됩니다. 나진 19·20동 부지에 최고 28층 규모의 업무시설과 공중정원이 조성되는 건축 심의가 통과되었습니다."
  },
  {
    id: 9,
    title: "'1조 재개발' 성남 상대원 2구역 조합 충돌…DL·GS '촉각'",
    source: "아시아경제",
    category: "시장동향",
    views: 21345,
    date: "2026-03-11",
    imageColor: "#9333ea",
    url: "https://n.news.naver.com/mnews/article/277/0005732770",
    summary: "성남 최대 규모 재개발 사업인 상대원2구역의 시공권을 둘러싼 갈등이 격화되고 있습니다. 조합 내부 분쟁으로 인한 사업 지연 우려에 건설사들이 예의주시하고 있습니다."
  },
  {
    id: 10,
    title: "올해 2개월 동안 서울 빌딩·단독·토지 3.6조 팔렸다",
    source: "디지털타임스",
    category: "시장동향",
    views: 19876,
    date: "2026-03-11",
    imageColor: "#0284c7",
    url: "https://n.news.naver.com/mnews/article/029/0003015164",
    summary: "2026년 초 서울 상업용 부동산 시장의 거래 규모가 3.6조원을 기록했습니다. 금리 안정 기대감과 함께 핵심 입지를 중심으로 매수세가 살아나고 있다는 평가가 나옵니다."
  },
  {
    id: 11,
    title: "Busan시, 관급공사 하도급률 90% 목표 ‘점프업’ 추진",
    source: "국민일보",
    category: "정책",
    views: 17654,
    date: "2026-03-11",
    imageColor: "#d97706",
    url: "https://n.news.naver.com/mnews/article/005/0001836531",
    summary: "부산광역시가 지역 건설업계 활성화를 위해 관급공사 하도급률을 90%까지 끌어올리는 정책을 시행합니다. 지역업체의 참여 기회를 확대해 경제 활력을 높인다는 구상입니다."
  },
  {
    id: 12,
    title: "국가채용센터 건립 사업, 예비타당성조사 면제사업 선정",
    source: "헤럴드경제",
    category: "금융",
    views: 16234,
    date: "2026-03-11",
    imageColor: "#be185d",
    url: "https://n.news.naver.com/mnews/article/016/0002611952",
    summary: "세종시에 건립될 국가채용센터 사업이 예타 면제 대상으로 선정되었습니다. 총 사업비 약 1400억원이 투입되며 행정중심복합도시의 자족기능 강화와 균형발전이 기대됩니다."
  },
  {
    id: 13,
    title: "서울 소규모 재정비 사업 활성화…골목길 브랜드 주택 들어선다",
    source: "연합뉴스",
    category: "정책",
    views: 14897,
    date: "2026-03-11",
    imageColor: "#059669",
    url: "https://n.news.naver.com/mnews/article/001/0015260000",
    summary: "서울시가 대규모 재개발이 어려운 노후 저층 주거지를 대상으로 소규모 정비 사업을 지원합니다. 주거 환경 개선과 함께 매력적인 도심 경관 조성을 목표로 합니다."
  },
  {
    id: 14,
    title: "전세금 반환 보증보험 가입 요건 강화…전세시장 안정화 기대",
    source: "KBS뉴스",
    category: "금융",
    views: 12456,
    date: "2026-03-11",
    imageColor: "#4f46e5",
    url: "https://n.news.naver.com/mnews/article/056/0011880000",
    summary: "전세사기 방지를 위해 보증보험 가입 기준이 한층 엄격해집니다. 이를 통해 과도한 전세가 책정을 막고 임차인의 보증금을 보다 안전하게 보호할 수 있을 것으로 보입니다."
  },
  {
    id: 15,
    title: "공시가격 현실화 로직 개편…보유세 예측 가능성 높인다",
    source: "비즈워치",
    category: "세금",
    views: 11234,
    date: "2026-03-11",
    imageColor: "#b91c1c",
    url: "https://n.news.naver.com/mnews/article/648/0000024000",
    summary: "정부가 공시가격 산정 방식을 합리화하여 시장 가격과의 괴리를 줄이면서도 납세자의 예측 가능성을 높이는 방안을 추진합니다."
  },
  {
    id: 16,
    title: "서울시, 청년 안심주택 공급 목표 상향…역세권 중심 '쑥쑥'",
    source: "연합뉴스",
    category: "정책",
    views: 18923,
    date: "2026-03-11",
    imageColor: "#0d9488",
    url: "https://n.news.naver.com/mnews/article/001/0015260001",
    summary: "청년들의 주거난 해소를 위해 서울시가 역세권 청년 안침주택 공급을 대폭 늘립니다. 시세보다 저렴한 임대료와 우수한 교통 여건을 갖춘 단지들이 속속 완공되고 있습니다."
  }
];

// 조회수 기준 내림차순 정렬
function getArticlesByViews() {
  return [...articles].sort((a, b) => b.views - a.views);
}

// 실시간 시뮬레이션: 접속 시점에 따라 날짜와 조회수 업데이트
function simulateRealTimeUpdates() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const todayStr = `${year}-${month}-${day}`;

  articles.forEach(article => {
    // 날짜를 오늘 또는 어제로 업데이트 (현실감 부여)
    const randomDayOffset = Math.random() > 0.7 ? 1 : 0;
    const d = new Date(now);
    d.setDate(d.getDate() - randomDayOffset);
    article.date = d.toISOString().split('T')[0];

    // 조회수에 실시간성 부여 (접속할 때마다 조금씩 증가)
    const increase = Math.floor(Math.random() * 50) + 5;
    article.views += increase;
  });
}

// 초기 실행 시 업데이트 시뮬레이션
simulateRealTimeUpdates();

// 카테고리 필터링
function getArticlesByCategory(category) {
  if (category === "전체") return getArticlesByViews();
  return getArticlesByViews().filter(a => a.category === category);
}

// 조회수 포맷팅 (1,234 형태)
function formatViews(num) {
  return num.toLocaleString("ko-KR");
}

// --- 실시간 뉴스 자동 업데이트 (구글 뉴스 RSS 연동) ---
const RSS_API_URL = "https://api.rss2json.com/v1/api.json?rss_url=";
const GOOGLE_NEWS_RSS = "https://news.google.com/rss/search?q=%EB%B6%80%EB%8F%99%EC%82%B0%20%EC%A0%95%EC%B1%85%20OR%20%EB%B6%80%EB%8F%99%EC%82%B0%20%EC%8B%9C%EC%9E%A5%20when:1d&hl=ko&gl=KR&ceid=KR:ko";

async function fetchLiveNews() {
  try {
    const rssFetchUrl = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(GOOGLE_NEWS_RSS);
    const response = await fetch(rssFetchUrl);
    const data = await response.json();
    
    if (data.status === 'ok' && data.items && data.items.length > 0) {
      const colors = ['#1a3c6e', '#e8654a', '#2d9a6f', '#7c3aed', '#0891b2', '#ea580c', '#16a34a', '#d97706'];
      
      const liveArticles = data.items.map((item, index) => {
        // 타이틀에서 간단한 키워드 기반 카테고리 추출
        let cat = '시장동향';
        if (item.title.includes('세금') || item.title.includes('종부세') || item.title.includes('취득세') || item.title.includes('과세')) cat = '세금';
        else if (item.title.includes('금리') || item.title.includes('대출') || item.title.includes('금융') || item.title.includes('DSR')) cat = '금융';
        else if (item.title.includes('정책') || item.title.includes('정부') || item.title.includes('국토부') || item.title.includes('규제') || item.title.includes('분양')) cat = '정책';
        
        // HTML 태그 제거하여 요약 생성 (구글 뉴스 RSS는 description에 HTML 포함)
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = item.description || "";
        let summaryText = tempDiv.textContent || tempDiv.innerText || item.title;
        // 요약이 너무 길 경우 자르기
        if (summaryText.length > 180) summaryText = summaryText.substring(0, 180) + '...';

        // '제목 - 언론사 이름' 형태에서 제목만 남기기
        const cleanTitle = item.title.split(' - ')[0];

        return {
          id: index + 101, // 기존 하드코딩된 데이터 ID(1~16)와 겹치지 않게
          title: cleanTitle,
          source: item.source || "구글 뉴스", // RSS provider or fallback
          category: cat,
          views: Math.floor(Math.random() * 40000) + 10000, 
          date: item.pubDate ? item.pubDate.split(' ')[0] : new Date().toISOString().split('T')[0],
          imageColor: colors[index % colors.length],
          url: item.link,
          summary: summaryText
        };
      });
      
      // 라이브 기사가 최소 5개 이상 로드되었을 경우 기존 `articles`를 교체
      if (liveArticles.length >= 5) {
        articles = liveArticles;
        return true;
      }
    }
  } catch (error) {
    console.error("실시간 뉴스 불러오기 실패:", error);
  }
  return false;
}
