// ===== 경제신문 대시보드 - 메인 앱 로직 =====

document.addEventListener("DOMContentLoaded", () => {
    // --- 요소 참조 ---
    const articlesGrid = document.getElementById("articlesGrid");
    const articleCount = document.getElementById("articleCount");
    const summaryPanel = document.getElementById("summaryPanel");
    const panelPlaceholder = document.getElementById("panelPlaceholder");
    const panelContent = document.getElementById("panelContent");
    const panelClose = document.getElementById("panelClose");
    const panelCategory = document.getElementById("panelCategory");
    const panelTitle = document.getElementById("panelTitle");
    const panelSource = document.getElementById("panelSource");
    const panelDate = document.getElementById("panelDate");
    const panelViews = document.getElementById("panelViews");
    const panelSummary = document.getElementById("panelSummary");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const currentDateEl = document.getElementById("currentDate");

    let currentCategory = "전체";
    let selectedCardId = null;

    // --- 날짜 표시 ---
    function updateDate() {
        const now = new Date();
        const options = {
            year: "numeric",
            month: "long",
            day: "numeric",
            weekday: "long",
        };
        currentDateEl.textContent = now.toLocaleDateString("ko-KR", options);
    }
    updateDate();

    // --- 오버레이 생성 (모바일용) ---
    const overlay = document.createElement("div");
    overlay.classList.add("overlay");
    document.body.appendChild(overlay);

    overlay.addEventListener("click", () => {
        closeSummaryPanel();
    });

    // --- 카테고리 색상 매칭 ---
    function getCategoryStyle(cat) {
        const styles = {
            정책: { bg: "#eef2ff", color: "#4338ca" },
            시장동향: { bg: "#ecfdf5", color: "#047857" },
            금융: { bg: "#fef3c7", color: "#b45309" },
            세금: { bg: "#fce7f3", color: "#be185d" },
        };
        return styles[cat] || { bg: "#f3f4f6", color: "#6b7280" };
    }

    // --- 기사 카드 렌더링 ---
    function renderArticles(category) {
        const data =
            category === "전체"
                ? getArticlesByViews()
                : getArticlesByCategory(category);

        articleCount.textContent = `${data.length}건`;
        articlesGrid.innerHTML = "";

        data.forEach((article, index) => {
            const rank = index + 1;
            const card = document.createElement("article");
            card.classList.add("article-card");
            card.style.animationDelay = `${index * 0.05}s`;

            if (article.id === selectedCardId) {
                card.classList.add("selected");
            }

            card.innerHTML = `
        <div class="card-color-bar" style="background: ${article.imageColor}"></div>
        <div class="card-body">
          <div class="card-meta">
            <span class="card-category" data-cat="${article.category}">${article.category}</span>
            <span class="card-views"><span class="fire">🔥</span> ${formatViews(article.views)}</span>
          </div>
          <h3 class="card-title">${article.title}</h3>
          <div class="card-footer">
            <span class="card-source">${article.source}</span>
            <span class="card-date">${formatDate(article.date)}</span>
          </div>
        </div>
        <span class="rank-badge ${rank <= 3 ? "top3" : "normal"}">${rank}</span>
      `;

            card.addEventListener("click", () => {
                openSummaryPanel(article);
                // 선택 상태 업데이트
                selectedCardId = article.id;
                document.querySelectorAll(".article-card").forEach((c) => c.classList.remove("selected"));
                card.classList.add("selected");
            });

            articlesGrid.appendChild(card);
        });
    }

    // --- 날짜 포맷 ---
    function formatDate(dateStr) {
        const d = new Date(dateStr);
        const month = d.getMonth() + 1;
        const day = d.getDate();
        return `${month}월 ${day}일`;
    }

    // --- 요약 패널 열기 ---
    function openSummaryPanel(article) {
        const style = getCategoryStyle(article.category);

        panelCategory.textContent = article.category;
        panelCategory.style.background = style.bg;
        panelCategory.style.color = style.color;

        panelTitle.textContent = article.title;
        panelSource.textContent = `📌 ${article.source}`;
        panelDate.textContent = `📅 ${formatDate(article.date)}`;
        panelViews.textContent = `👁️ ${formatViews(article.views)}`;
        panelSummary.textContent = article.summary;

        panelPlaceholder.style.display = "none";
        panelContent.style.display = "block";

        // 애니메이션 재트리거
        panelContent.style.animation = "none";
        panelContent.offsetHeight; // reflow
        panelContent.style.animation = "slideIn 0.35s ease-out";

        // 모바일: 패널 열기
        if (window.innerWidth <= 1024) {
            summaryPanel.classList.add("open");
            overlay.classList.add("active");
            document.body.style.overflow = "hidden";
        }
    }

    // --- 요약 패널 닫기 ---
    function closeSummaryPanel() {
        panelPlaceholder.style.display = "flex";
        panelContent.style.display = "none";
        selectedCardId = null;
        document.querySelectorAll(".article-card").forEach((c) => c.classList.remove("selected"));

        // 모바일: 패널 닫기
        summaryPanel.classList.remove("open");
        overlay.classList.remove("active");
        document.body.style.overflow = "";
    }

    // --- 이벤트: 패널 닫기 ---
    panelClose.addEventListener("click", closeSummaryPanel);

    // --- 이벤트: 필터 버튼 ---
    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.dataset.category;
            renderArticles(currentCategory);
        });
    });

    // --- 초기 렌더링 ---
    renderArticles(currentCategory);
});
