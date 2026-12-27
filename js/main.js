/* ==========================================================================
   js/main.js — Trang chính Kỳ Đạo (Quiz, Hero Board, Openings Filter,
   History Timeline, Chess Facts, Chess.com Public API, LocalStorage Bookmarks)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const DATA = window.CHESS_DATA;
  const AUTH = window.KyDaoAuth;
  const BOARD = window.ChessBoardUI;

  // 1. Render Auth Navbar
  AUTH.renderAuthNavbar('navAuthSlot');

  // 2. Initialize Interactive Hero Chessboard (Italian Game stepper)
  initHeroBoard();

  // 3. Initialize Interactive Quiz Engine (20 questions across 4 categories)
  initQuizEngine();

  // 4. Render & Filter Openings Library
  initOpeningsLibrary();

  // 5. Render Historical Timeline
  renderTimeline();

  // 6. Render Verified Chess Facts
  renderFacts();

  // 7. Fetch Live Grandmaster Ratings (Chess.com 0-Key Public API — JSA Session 6)
  initGrandmasterSpotlight();

  // 8. Render Saved Bookmarks Section
  renderSavedSection();

  /* ------------------------------------------------------------------------
     HERO INTERACTIVE BOARD
     ------------------------------------------------------------------------ */
  function initHeroBoard() {
    const opening = DATA.openings[0]; // Italian Game
    let stepIndex = 0;
    let orientation = 'white';

    const boardEl = document.getElementById('heroChessBoard');
    const moveLabelEl = document.getElementById('heroMoveLabel');
    const stepCounterEl = document.getElementById('heroStepCounter');
    const moveNoteEl = document.getElementById('heroMoveNote');
    const prevBtn = document.getElementById('heroPrevBtn');
    const nextBtn = document.getElementById('heroNextBtn');
    const resetBtn = document.getElementById('heroResetBtn');
    const flipBtn = document.getElementById('heroFlipBtn');

    function draw() {
      const st = opening.steps[stepIndex];
      BOARD.renderChessBoard(boardEl, st.fen, {
        highlight: st.hl || [],
        target: st.target || [],
        orientation
      });
      moveLabelEl.textContent = st.move;
      stepCounterEl.textContent = `${stepIndex} / ${opening.steps.length - 1}`;
      moveNoteEl.textContent = st.note;
      prevBtn.disabled = stepIndex === 0;
      nextBtn.disabled = stepIndex === opening.steps.length - 1;
    }

    prevBtn.addEventListener('click', () => {
      if (stepIndex > 0) {
        stepIndex--;
        draw();
      }
    });
    nextBtn.addEventListener('click', () => {
      if (stepIndex < opening.steps.length - 1) {
        stepIndex++;
        draw();
      }
    });
    resetBtn.addEventListener('click', () => {
      stepIndex = 0;
      draw();
    });
    flipBtn.addEventListener('click', () => {
      orientation = orientation === 'white' ? 'black' : 'white';
      draw();
    });

    draw();
  }

  /* ------------------------------------------------------------------------
     QUIZ ENGINE (THẾ CỜ, KHAI CUỘC, LỊCH SỬ, SỰ THẬT THÚ VỊ)
     ------------------------------------------------------------------------ */
  function initQuizEngine() {
    let activeCategory = 'all';
    let pool = [];
    let currentIdx = 0;
    let score = 0;
    let answered = false;

    const categoryBar = document.getElementById('quizCategoryBar');
    const liveScoreEl = document.getElementById('quizLiveScore');
    const bestScoreEl = document.getElementById('quizBestScore');
    const progressLabelEl = document.getElementById('quizProgressLabel');
    const progressBarEl = document.getElementById('quizProgressBar');
    const catBadgeEl = document.getElementById('quizCategoryBadge');
    const diffBadgeEl = document.getElementById('quizDiffBadge');

    const stageEl = document.getElementById('quizStage');
    const summaryEl = document.getElementById('quizSummaryStage');
    const boardColEl = document.getElementById('quizBoardCol');
    const contentColEl = document.getElementById('quizContentCol');
    const boardEl = document.getElementById('quizChessBoard');
    const boardCaptionEl = document.getElementById('quizBoardCaption');
    const questionTextEl = document.getElementById('quizQuestionText');
    const optionsListEl = document.getElementById('quizOptionsList');
    const expBoxEl = document.getElementById('quizExplanationBox');
    const feedbackTitleEl = document.getElementById('quizFeedbackTitle');
    const expTextEl = document.getElementById('quizExplanationText');

    const nextBtn = document.getElementById('quizNextBtn');
    const restartBtn = document.getElementById('quizRestartBtn');
    const summaryRetryBtn = document.getElementById('summaryRetryBtn');

    function syncBestScore() {
      const user = AUTH.getCurrentUser();
      if (user && user.bestTotal) {
        bestScoreEl.textContent = `${user.bestScore} / ${user.bestTotal}`;
      } else {
        bestScoreEl.textContent = user ? '0 / 0' : 'Đăng nhập để lưu';
      }
    }

    function startQuiz(cat) {
      activeCategory = cat;
      pool = cat === 'all'
        ? [...DATA.questions]
        : DATA.questions.filter((q) => q.category === cat);

      currentIdx = 0;
      score = 0;
      answered = false;

      summaryEl.classList.add('d-none');
      stageEl.classList.remove('d-none');
      syncBestScore();
      renderQuestion();
    }

    function renderQuestion() {
      const q = pool[currentIdx];
      if (!q) return;

      answered = false;
      liveScoreEl.textContent = `${score} / ${pool.length}`;
      progressLabelEl.textContent = `Câu ${currentIdx + 1} / ${pool.length}`;
      const pct = Math.round(((currentIdx + 1) / pool.length) * 100);
      progressBarEl.style.width = `${pct}%`;
      progressBarEl.setAttribute('aria-valuenow', String(pct));

      catBadgeEl.textContent = q.categoryLabel;
      diffBadgeEl.textContent = `Độ khó: ${q.difficulty}`;
      questionTextEl.textContent = q.question;

      // Adapt layout cleanly based on whether question has a FEN chessboard
      if (q.fen) {
        boardColEl.classList.remove('d-none');
        contentColEl.className = 'col-12 col-lg-7';
        BOARD.renderChessBoard(boardEl, q.fen, {
          highlight: q.highlight || [],
          target: q.target || []
        });
        boardCaptionEl.textContent = q.boardNote || 'Thế cờ minh họa';
      } else {
        boardColEl.classList.add('d-none');
        contentColEl.className = 'col-12 col-lg-10 mx-auto';
      }

      // Render 4 options
      const keys = ['A', 'B', 'C', 'D'];
      optionsListEl.innerHTML = q.options
        .map(
          (opt, idx) => `
          <button type="button" class="quiz-option-btn" data-opt="${idx}">
            <span class="quiz-option-key">${keys[idx]}</span>
            <span>${AUTH.escapeHtml(opt)}</span>
          </button>`
        )
        .join('');

      expBoxEl.classList.add('d-none');
      nextBtn.classList.add('d-none');
      nextBtn.innerHTML =
        currentIdx === pool.length - 1
          ? 'Xem tổng kết <i class="bi bi-check2-circle ms-1"></i>'
          : 'Câu tiếp theo <i class="bi bi-arrow-right ms-1"></i>';

      optionsListEl.querySelectorAll('.quiz-option-btn').forEach((btn) => {
        btn.addEventListener('click', () => handleAnswer(parseInt(btn.dataset.opt, 10)));
      });
    }

    function handleAnswer(selectedIdx) {
      if (answered) return;
      answered = true;

      const q = pool[currentIdx];
      const isCorrect = selectedIdx === q.answer;
      if (isCorrect) score++;

      liveScoreEl.textContent = `${score} / ${pool.length}`;

      const buttons = optionsListEl.querySelectorAll('.quiz-option-btn');
      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.answer) {
          btn.classList.add('is-correct');
        } else if (idx === selectedIdx && !isCorrect) {
          btn.classList.add('is-wrong');
        }
      });

      feedbackTitleEl.textContent = isCorrect
        ? 'Chính xác! Nước đi rất chuẩn.'
        : 'Chưa đúng rồi — cùng xem giải thích nhé:';
      feedbackTitleEl.className = isCorrect
        ? 'fw-bold small mb-1 text-success'
        : 'fw-bold small mb-1 text-danger';
      expTextEl.textContent = q.explanation;
      expBoxEl.classList.remove('d-none');
      nextBtn.classList.remove('d-none');
    }

    function showSummary() {
      stageEl.classList.add('d-none');
      summaryEl.classList.remove('d-none');

      const ratio = pool.length ? score / pool.length : 0;
      let rank = 'Kỳ thủ Nhập môn';
      let advice = 'Hãy xem lại phần Thư viện Khai cuộc và Niên biểu Lịch sử bên dưới rồi thử sức lại nhé.';

      if (ratio >= 0.9) {
        rank = 'Danh hiệu: Đại Kiện Tướng (GM)';
        advice = 'Kiến thức chiến thuật, khai cuộc và lịch sử cờ vua của bạn cực kỳ chắc chắn!';
      } else if (ratio >= 0.75) {
        rank = 'Danh hiệu: Kiện Tướng Quốc Gia (FM)';
        advice = 'Rất ấn tượng! Chỉ cần ôn thêm vài chi tiết lịch sử và đòn chiến thuật nâng cao là đạt điểm tuyệt đối.';
      } else if (ratio >= 0.5) {
        rank = 'Danh hiệu: Kỳ thủ Câu lạc bộ';
        advice = 'Nền tảng khá ổn. Bạn nên luyện thêm các thế chiếu hết cơ bản và 6 khai cuộc chủ lực.';
      }

      document.getElementById('summaryScoreHeading').textContent = `${score} / ${pool.length} câu đúng (${Math.round(ratio * 100)}%)`;
      document.getElementById('summaryRankBadge').textContent = rank;
      document.getElementById('summaryAdvice').textContent = advice;

      const user = AUTH.getCurrentUser();
      const loginCta = document.getElementById('summaryLoginCta');
      if (user) {
        AUTH.recordQuizResult(score, pool.length);
        AUTH.renderAuthNavbar('navAuthSlot');
        syncBestScore();
        loginCta.classList.add('d-none');
        AUTH.showToast(`Đã lưu kết quả ${score}/${pool.length} vào hồ sơ của ${user.fullName}.`, 'success');
      } else {
        loginCta.classList.remove('d-none');
      }
    }

    nextBtn.addEventListener('click', () => {
      if (currentIdx < pool.length - 1) {
        currentIdx++;
        renderQuestion();
      } else {
        showSummary();
      }
    });

    restartBtn.addEventListener('click', () => startQuiz(activeCategory));
    summaryRetryBtn.addEventListener('click', () => startQuiz(activeCategory));

    categoryBar.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        categoryBar.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        startQuiz(pill.dataset.cat);
      });
    });

    startQuiz('all');
  }

  /* ------------------------------------------------------------------------
     OPENINGS LIBRARY (SEARCH & FILTER — JSA SESSION 6–7)
     ------------------------------------------------------------------------ */
  function initOpeningsLibrary() {
    const gridEl = document.getElementById('openingsGrid');
    const emptyEl = document.getElementById('openingsEmpty');
    const searchEl = document.getElementById('openingSearch');
    const sideEl = document.getElementById('openingSideFilter');
    const levelEl = document.getElementById('openingLevelFilter');
    const resetBtn = document.getElementById('resetOpeningFilterBtn');

    function render() {
      const q = searchEl.value.trim().toLowerCase();
      const side = sideEl.value;
      const level = levelEl.value;

      const filtered = DATA.openings.filter((op) => {
        const matchQ =
          !q ||
          op.name.toLowerCase().includes(q) ||
          op.eco.toLowerCase().includes(q) ||
          op.movesText.toLowerCase().includes(q) ||
          op.summary.toLowerCase().includes(q);
        const matchSide = side === 'all' || op.side === side;
        const matchLevel = level === 'all' || op.level === level;
        return matchQ && matchSide && matchLevel;
      });

      if (!filtered.length) {
        gridEl.innerHTML = '';
        emptyEl.classList.remove('d-none');
        return;
      }

      emptyEl.classList.add('d-none');
      gridEl.innerHTML = filtered
        .map((op) => {
          const saved = AUTH.isBookmarked(op.id);
          return `
            <div class="col">
              <article class="editorial-card editorial-card-hover h-100 d-flex flex-column p-3 p-md-4">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <div class="d-flex gap-2 align-items-center">
                    <span class="tag-eco">${AUTH.escapeHtml(op.eco)}</span>
                    <span class="tag-level">Bên ${AUTH.escapeHtml(op.side)}</span>
                  </div>
                  <button
                    type="button"
                    class="btn btn-paper btn-sm py-1 px-2 btn-bookmark ${saved ? 'saved' : ''}"
                    data-bookmark="${op.id}"
                    title="Lưu khai cuộc này"
                  >
                    <i class="bi ${saved ? 'bi-bookmark-fill' : 'bi-bookmark'}"></i>
                  </button>
                </div>

                <div class="board-frame board-frame-compact mb-3">
                  <div id="mini-board-${op.id}"></div>
                </div>

                <h3 class="h5 fw-bold mb-1">${AUTH.escapeHtml(op.name)}</h3>
                <div class="mb-2">
                  <span class="notation-code">${AUTH.escapeHtml(op.movesText)}</span>
                </div>
                <p class="small text-secondary mb-3 flex-grow-1">${AUTH.escapeHtml(op.summary)}</p>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                  <span class="small text-muted">${AUTH.escapeHtml(op.level)}</span>
                  <a href="detail.html?id=${encodeURIComponent(op.id)}" class="btn btn-outline-forest btn-sm px-3">
                    Phân tích nước đi <i class="bi bi-arrow-right ms-1"></i>
                  </a>
                </div>
              </article>
            </div>
          `;
        })
        .join('');

      // Render mini SVG board for each visible opening card
      filtered.forEach((op) => {
        const lastStep = op.steps[op.steps.length - 1];
        const targetEl = document.getElementById(`mini-board-${op.id}`);
        BOARD.renderChessBoard(targetEl, lastStep.fen, {
          highlight: lastStep.hl || [],
          target: lastStep.target || [],
          showCoords: false
        });
      });

      bindBookmarkButtons(gridEl);
    }

    searchEl.addEventListener('input', render);
    sideEl.addEventListener('change', render);
    levelEl.addEventListener('change', render);
    resetBtn.addEventListener('click', () => {
      searchEl.value = '';
      sideEl.value = 'all';
      levelEl.value = 'all';
      render();
    });

    render();
  }

  /* ------------------------------------------------------------------------
     HISTORICAL TIMELINE
     ------------------------------------------------------------------------ */
  function renderTimeline() {
    const el = document.getElementById('historyTimeline');
    el.innerHTML = DATA.timeline
      .map(
        (item) => `
        <div class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
            <span class="timeline-year">${AUTH.escapeHtml(item.year)}</span>
            <span class="badge text-bg-light border text-secondary">${AUTH.escapeHtml(item.era)}</span>
          </div>
          <h3 class="h5 fw-bold mb-1">${AUTH.escapeHtml(item.title)}</h3>
          <p class="small text-secondary mb-0">${AUTH.escapeHtml(item.desc)}</p>
        </div>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     VERIFIED CHESS FACTS
     ------------------------------------------------------------------------ */
  function renderFacts() {
    const gridEl = document.getElementById('factsGrid');
    gridEl.innerHTML = DATA.facts
      .map((fact) => {
        const saved = AUTH.isBookmarked(fact.id);
        return `
          <div class="col">
            <article class="editorial-card editorial-card-hover h-100 p-4 d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <div class="fact-number">${AUTH.escapeHtml(fact.stat)}</div>
                  <div class="small fw-semibold text-uppercase text-secondary mt-1" style="font-size: 0.72rem; letter-spacing: 0.08em;">
                    ${AUTH.escapeHtml(fact.label)}
                  </div>
                </div>
                <button
                  type="button"
                  class="btn btn-paper btn-sm py-1 px-2 btn-bookmark ${saved ? 'saved' : ''}"
                  data-bookmark="${fact.id}"
                  title="Lưu sự thật này"
                >
                  <i class="bi ${saved ? 'bi-bookmark-fill' : 'bi-bookmark'}"></i>
                </button>
              </div>
              <h3 class="h6 fw-bold mb-2">${AUTH.escapeHtml(fact.title)}</h3>
              <p class="small text-secondary mb-0 flex-grow-1">${AUTH.escapeHtml(fact.detail)}</p>
            </article>
          </div>
        `;
      })
      .join('');

    bindBookmarkButtons(gridEl);
  }

  /* ------------------------------------------------------------------------
     GRANDMASTER SPOTLIGHT — LIVE CHESS.COM PUBLIC API (JSA SESSION 6)
     ------------------------------------------------------------------------ */
  function initGrandmasterSpotlight() {
    const gridEl = document.getElementById('gmGrid');
    const statusEl = document.getElementById('gmStatusBanner');
    const refreshBtn = document.getElementById('refreshGmBtn');

    function renderSkeleton() {
      gridEl.innerHTML = DATA.grandmastersFallback
        .map(
          () => `
          <div class="col">
            <div class="editorial-card p-4 h-100">
              <div class="skeleton-line w-50 mb-3"></div>
              <div class="skeleton-line w-75 mb-2"></div>
              <div class="skeleton-line w-100 mb-2"></div>
              <div class="skeleton-line w-50 mt-3"></div>
            </div>
          </div>`
        )
        .join('');
    }

    async function loadGrandmasters() {
      renderSkeleton();
      statusEl.innerHTML = '<i class="bi bi-cloud-arrow-down me-1"></i>Đang tải chỉ số trực tiếp từ Chess.com Public API...';

      let liveCount = 0;

      const results = await Promise.all(
        DATA.grandmastersFallback.map(async (gm) => {
          try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 5000);
            const res = await fetch(`https://api.chess.com/pub/player/${gm.username}/stats`, {
              signal: controller.signal
            });
            clearTimeout(timer);
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const stats = await res.json();

            const liveBlitz = stats?.chess_blitz?.last?.rating;
            const liveRapid = stats?.chess_rapid?.last?.rating;
            if (liveBlitz || liveRapid) liveCount++;

            return {
              ...gm,
              blitz: liveBlitz || gm.blitz,
              rapid: liveRapid || gm.rapid,
              isLive: Boolean(liveBlitz || liveRapid)
            };
          } catch {
            return { ...gm, isLive: false };
          }
        })
      );

      if (liveCount > 0) {
        statusEl.innerHTML = `<i class="bi bi-check-circle-fill text-success me-1"></i>Đã đồng bộ trực tiếp hệ số từ Chess.com API (${liveCount}/${results.length} kỳ thủ).`;
      } else {
        statusEl.innerHTML = '<i class="bi bi-database me-1"></i>Đang hiển thị bảng số liệu lưu trữ chuẩn (không thể nối tới Chess.com lúc này).';
      }

      gridEl.innerHTML = results
        .map(
          (gm) => `
          <div class="col">
            <article class="editorial-card h-100 p-4 d-flex flex-column">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="tag-eco">${AUTH.escapeHtml(gm.title)}</span>
                <span class="small text-secondary">${AUTH.escapeHtml(gm.country)}</span>
              </div>
              <h3 class="h5 fw-bold mb-1">${AUTH.escapeHtml(gm.name)}</h3>
              <div class="font-mono small text-muted mb-3">@${AUTH.escapeHtml(gm.username)}</div>

              <div class="row g-2 mb-3">
                <div class="col-6">
                  <div class="p-2 rounded border" style="background-color: var(--paper);">
                    <div class="text-muted" style="font-size: 0.7rem;">BLITZ</div>
                    <div class="fw-bold font-mono text-success">${gm.blitz}</div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="p-2 rounded border" style="background-color: var(--paper);">
                    <div class="text-muted" style="font-size: 0.7rem;">RAPID</div>
                    <div class="fw-bold font-mono">${gm.rapid}</div>
                  </div>
                </div>
              </div>

              <p class="small text-secondary mb-3 flex-grow-1">${AUTH.escapeHtml(gm.note)}</p>
              <a href="https://www.chess.com/member/${encodeURIComponent(gm.username)}" target="_blank" rel="noopener noreferrer" class="small fw-semibold text-decoration-none">
                Xem hồ sơ Chess.com <i class="bi bi-box-arrow-up-right ms-1"></i>
              </a>
            </article>
          </div>`
        )
        .join('');
    }

    refreshBtn.addEventListener('click', loadGrandmasters);
    loadGrandmasters();
  }

  /* ------------------------------------------------------------------------
     BOOKMARKS (LOCALSTORAGE)
     ------------------------------------------------------------------------ */
  function bindBookmarkButtons(root) {
    root.querySelectorAll('.btn-bookmark').forEach((btn) => {
      btn.addEventListener('click', () => {
        const itemId = btn.dataset.bookmark;
        const res = AUTH.toggleBookmark(itemId);
        if (res.requireLogin) {
          AUTH.showToast('Vui lòng đăng nhập để lưu mục yêu thích.', 'warning');
          return;
        }
        btn.classList.toggle('saved', res.saved);
        btn.innerHTML = `<i class="bi ${res.saved ? 'bi-bookmark-fill' : 'bi-bookmark'}"></i>`;
        AUTH.showToast(res.saved ? 'Đã lưu vào tủ kiến thức cá nhân.' : 'Đã bỏ lưu mục này.', 'info');
        AUTH.renderAuthNavbar('navAuthSlot');
        renderSavedSection();
      });
    });
  }

  function renderSavedSection() {
    const area = document.getElementById('savedContentArea');
    const badge = document.getElementById('savedCountBadge');
    const user = AUTH.getCurrentUser();

    if (!user) {
      badge.textContent = 'Chưa đăng nhập';
      area.innerHTML = `
        <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 pt-2">
          <p class="small text-secondary mb-0">
            Đăng nhập hoặc tạo tài khoản miễn phí để lưu lại các khai cuộc và sự thật cờ vua yêu thích trên trình duyệt của bạn.
          </p>
          <div class="d-flex gap-2 flex-shrink-0">
            <a href="login.html" class="btn btn-outline-forest btn-sm px-3">Đăng nhập</a>
            <a href="signup.html" class="btn btn-forest btn-sm px-3">Đăng ký</a>
          </div>
        </div>
      `;
      return;
    }

    const ids = Array.isArray(user.bookmarks) ? user.bookmarks : [];
    badge.textContent = `${ids.length} mục`;

    if (!ids.length) {
      area.innerHTML = `
        <p class="small text-secondary mb-0 pt-2">
          Bạn chưa lưu mục nào. Hãy bấm biểu tượng <i class="bi bi-bookmark"></i> trên các thẻ Khai cuộc hoặc Sự thật thú vị phía trên để lưu lại đọc sau.
        </p>
      `;
      return;
    }

    const items = ids
      .map((id) => {
        const op = DATA.openings.find((o) => o.id === id);
        if (op) {
          return {
            id,
            type: 'Khai cuộc',
            title: op.name,
            sub: op.movesText,
            href: `detail.html?id=${encodeURIComponent(op.id)}`
          };
        }
        const fact = DATA.facts.find((f) => f.id === id);
        if (fact) {
          return {
            id,
            type: 'Sự thật thú vị',
            title: `${fact.stat} — ${fact.title}`,
            sub: fact.label,
            href: '#facts-section'
          };
        }
        return null;
      })
      .filter(Boolean);

    area.innerHTML = `
      <div class="row row-cols-1 row-cols-md-2 g-3 pt-2">
        ${items
          .map(
            (item) => `
            <div class="col">
              <div class="p-3 rounded border d-flex justify-content-between align-items-center gap-3" style="background-color: var(--paper);">
                <div class="min-w-0">
                  <span class="badge text-bg-light border text-secondary mb-1">${AUTH.escapeHtml(item.type)}</span>
                  <div class="fw-semibold small text-truncate">${AUTH.escapeHtml(item.title)}</div>
                  <div class="font-mono text-muted" style="font-size: 0.76rem;">${AUTH.escapeHtml(item.sub)}</div>
                </div>
                <a href="${item.href}" class="btn btn-outline-forest btn-sm flex-shrink-0">Xem</a>
              </div>
            </div>`
          )
          .join('')}
      </div>
    `;
  }
});
