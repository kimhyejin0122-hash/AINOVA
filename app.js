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

    // 원문 보기 버튼 업데이트 (네이버 뉴스 검색 연결)
    const existingLink = document.getElementById("panelLink");
    if (existingLink) existingLink.remove();

    const linkBtn = document.createElement("a");
    linkBtn.id = "panelLink";
    linkBtn.href = article.url;
    linkBtn.target = "_blank";
    linkBtn.className = "panel-link-btn";
    linkBtn.innerHTML = `<span>원문 기사 보러가기</span> <span class="arrow">↗</span>`;
    
    // Assuming panelContent is the correct parent for the link button
    panelContent.appendChild(linkBtn);

    // --- 관련 기사 더보기 버튼 추가 ---
    const existingRelatedBtn = document.getElementById("panelRelatedBtn");
    if (existingRelatedBtn) existingRelatedBtn.remove();
    const existingRelatedList = document.getElementById("relatedListContainer");
    if (existingRelatedList) existingRelatedList.remove();

    const relatedBtn = document.createElement("button");
    relatedBtn.id = "panelRelatedBtn";
    relatedBtn.className = "panel-related-btn";
    relatedBtn.innerHTML = `<span>관련 기사 더보기</span> <span class="icon">▼</span>`;
    
    const relatedListContainer = document.createElement("div");
    relatedListContainer.id = "relatedListContainer";
    relatedListContainer.className = "related-list-container";
    
    panelContent.appendChild(relatedBtn);
    panelContent.appendChild(relatedListContainer);

    relatedBtn.addEventListener("click", () => {
      const isShowing = relatedListContainer.classList.toggle("show");
      relatedBtn.classList.toggle("active");
      
      if (isShowing && relatedListContainer.innerHTML === "") {
        // 같은 카테고리의 다른 기사 5개 (조회수 순)
        const related = articles
          .filter(a => a.category === article.category && a.id !== article.id)
          .sort((a, b) => b.views - a.views)
          .slice(0, 5);
        
        if (related.length === 0) {
          relatedListContainer.innerHTML = `<p style="padding: 20px; text-align: center; color: var(--text-muted); font-size: 13px;">관련 기사가 없습니다.</p>`;
        } else {
          related.forEach(ra => {
            const item = document.createElement("div");
            item.className = "related-item";
            item.innerHTML = `
              <div class="related-item-header">
                <span class="card-category" style="font-size: 10px; padding: 2px 6px;" data-cat="${ra.category}">${ra.category}</span>
                <div class="related-item-actions">
                  <span style="font-size: 11px; color: var(--text-muted); margin-right: 8px;">🔥 ${formatViews(ra.views)}</span>
                  <a href="${ra.url}" target="_blank" class="related-direct-link" title="원문 보기">↗</a>
                </div>
              </div>
              <p class="related-item-title">${ra.title}</p>
              <span class="related-item-source">${ra.source}</span>
            `;
            
            // 링크 클릭 시 이벤트 전파 방지 (요약 패널 전환과 별개로 작동)
            const directLink = item.querySelector(".related-direct-link");
            directLink.addEventListener("click", (e) => {
              e.stopPropagation();
            });

            item.addEventListener("click", (e) => {
              e.stopPropagation();
              openSummaryPanel(ra);
              // 메인 그리드에서도 선택 상태 표시
              selectedCardId = ra.id;
              document.querySelectorAll(".article-card").forEach((c) => c.classList.remove("selected"));
              const mainCard = [...document.querySelectorAll(".article-card")].find(c => c.innerHTML.includes(ra.title));
              if (mainCard) mainCard.classList.add("selected");
            });
            relatedListContainer.appendChild(item);
          });
        }
      }
    });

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

    // --- 초기 렌더링 및 실시간 데이터 페칭 ---
    articlesGrid.innerHTML = `
      <div style="grid-column: 1/-1; padding: 60px; text-align: center; color: var(--text-muted); animation: pulse 1.5s ease-in-out infinite;">
        <h3 style="font-size: 18px; margin-bottom: 12px; color: var(--accent-blue);">📡 실시간 뉴스를 동기화 중입니다...</h3>
        <p style="font-size: 14px;">오픈 하신 현재 시점의 따끈따끈한 부동산/경제 주요 뉴스를 가져오고 있습니다.</p>
      </div>
    `;

    // fetchLiveNews 함수가 존재하면 
    if (typeof fetchLiveNews === "function") {
        fetchLiveNews().then((success) => {
            if (!success) {
                console.warn("실시간 뉴스 연동에 실패하여 기본 제공 데이터를 화면에 표시합니다.");
            }
            renderArticles(currentCategory);
        });
    } else {
        renderArticles(currentCategory);
    }
});
