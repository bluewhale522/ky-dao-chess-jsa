/* ==========================================================================
   js/detail.js — Trang chi tiết Khai cuộc sử dụng URLSearchParams (JSA Buổi 7)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const DATA = window.CHESS_DATA;
  const AUTH = window.KyDaoAuth;
  const BOARD = window.ChessBoardUI;

  AUTH.renderAuthNavbar('navAuthSlot');

  // Read opening ID from query string (?id=...)
  const params = new URLSearchParams(window.location.search);
  const openingId = params.get('id') || DATA.openings[0].id;
  const opening = DATA.openings.find((o) => o.id === openingId) || DATA.openings[0];

  document.title = `${opening.name} — Kỳ Đạo Cờ Vua`;
  document.getElementById('crumbTitle').textContent = opening.name;
  document.getElementById('detailEco').textContent = opening.eco;
  document.getElementById('detailSide').textContent = `Bên ${opening.side}`;
  document.getElementById('detailLevel').textContent = opening.level;
  document.getElementById('detailName').textContent = opening.name;
  document.getElementById('detailNotation').textContent = opening.movesText;
  document.getElementById('detailSummary').textContent = opening.summary;
  document.getElementById('detailOrigin').textContent = opening.originYear;
  document.getElementById('detailFamous').textContent = opening.famousPlayer;

  document.getElementById('detailIdeasList').innerHTML = opening.keyIdeas
    .map(
      (idea) => `
      <li class="d-flex gap-2 align-items-start small">
        <i class="bi bi-check2-circle text-success mt-1 flex-shrink-0"></i>
        <span>${AUTH.escapeHtml(idea)}</span>
      </li>`
    )
    .join('');

  // Interactive step-by-step chessboard
  let stepIndex = 0;
  let orientation = opening.side === 'Đen' ? 'black' : 'white';

  const boardEl = document.getElementById('detailBoard');
  const moveLabelEl = document.getElementById('detailMoveLabel');
  const counterEl = document.getElementById('detailStepCounter');
  const stepNoteEl = document.getElementById('detailStepNote');
  const prevBtn = document.getElementById('detailPrevBtn');
  const nextBtn = document.getElementById('detailNextBtn');
  const resetBtn = document.getElementById('detailResetBtn');
  const flipBtn = document.getElementById('detailFlipBtn');
  const pillsEl = document.getElementById('detailMovePills');

  function drawBoard() {
    const st = opening.steps[stepIndex];
    BOARD.renderChessBoard(boardEl, st.fen, {
      highlight: st.hl || [],
      target: st.target || [],
      orientation
    });
    moveLabelEl.textContent = st.move;
    counterEl.textContent = `${stepIndex} / ${opening.steps.length - 1}`;
    stepNoteEl.textContent = st.note;
    prevBtn.disabled = stepIndex === 0;
    nextBtn.disabled = stepIndex === opening.steps.length - 1;

    pillsEl.innerHTML = opening.steps
      .map(
        (s, idx) => `
        <button type="button" class="btn btn-sm font-mono ${idx === stepIndex ? 'btn-forest' : 'btn-paper'}" data-step="${idx}">
          ${AUTH.escapeHtml(idx === 0 ? '0' : s.move)}
        </button>`
      )
      .join('');

    pillsEl.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        stepIndex = parseInt(btn.dataset.step, 10);
        drawBoard();
      });
    });
  }

  prevBtn.addEventListener('click', () => {
    if (stepIndex > 0) {
      stepIndex--;
      drawBoard();
    }
  });
  nextBtn.addEventListener('click', () => {
    if (stepIndex < opening.steps.length - 1) {
      stepIndex++;
      drawBoard();
    }
  });
  resetBtn.addEventListener('click', () => {
    stepIndex = 0;
    drawBoard();
  });
  flipBtn.addEventListener('click', () => {
    orientation = orientation === 'white' ? 'black' : 'white';
    drawBoard();
  });

  drawBoard();

  // Bookmark button
  const bookmarkBtn = document.getElementById('detailBookmarkBtn');
  function syncBookmarkBtn() {
    const saved = AUTH.isBookmarked(opening.id);
    bookmarkBtn.classList.toggle('saved', saved);
    bookmarkBtn.innerHTML = saved
      ? '<i class="bi bi-bookmark-fill me-1"></i><span>Đã lưu</span>'
      : '<i class="bi bi-bookmark me-1"></i><span>Lưu khai cuộc</span>';
  }
  syncBookmarkBtn();

  bookmarkBtn.addEventListener('click', () => {
    const res = AUTH.toggleBookmark(opening.id);
    if (res.requireLogin) {
      AUTH.showToast('Vui lòng đăng nhập để lưu khai cuộc yêu thích.', 'warning');
      return;
    }
    syncBookmarkBtn();
    AUTH.renderAuthNavbar('navAuthSlot');
    AUTH.showToast(res.saved ? 'Đã lưu khai cuộc vào tủ cá nhân.' : 'Đã bỏ lưu khai cuộc.', 'info');
  });

  // Personal Study Notes (localStorage)
  const noteForm = document.getElementById('noteForm');
  const noteInput = document.getElementById('noteInput');
  const notesList = document.getElementById('notesList');

  function renderNotes() {
    const list = AUTH.getStudyNotes(opening.id);
    if (!list.length) {
      notesList.innerHTML = '<p class="small text-muted mb-0">Chưa có ghi chú nào cho khai cuộc này. Hãy thêm ghi chú đầu tiên của bạn!</p>';
      return;
    }
    notesList.innerHTML = list
      .map(
        (n) => `
        <div class="p-3 rounded border" style="background-color: var(--paper);">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="fw-semibold small">${AUTH.escapeHtml(n.author)}</span>
            <span class="text-muted" style="font-size: 0.74rem;">${AUTH.escapeHtml(n.createdAt)}</span>
          </div>
          <p class="small mb-0 text-dark">${AUTH.escapeHtml(n.content)}</p>
        </div>`
      )
      .join('');
  }

  noteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = noteInput.value.trim();
    if (!text) return;
    AUTH.addStudyNote(opening.id, text);
    noteInput.value = '';
    renderNotes();
    AUTH.showToast('Đã lưu ghi chú vào localStorage.', 'success');
  });

  renderNotes();

  // Related openings
  const related = DATA.openings.filter((o) => o.id !== opening.id).slice(0, 3);
  document.getElementById('relatedOpenings').innerHTML = related
    .map(
      (op) => `
      <div class="col">
        <a href="detail.html?id=${encodeURIComponent(op.id)}" class="text-decoration-none text-dark">
          <div class="editorial-card editorial-card-hover p-3 h-100">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="tag-eco">${AUTH.escapeHtml(op.eco)}</span>
              <span class="small text-secondary">Bên ${AUTH.escapeHtml(op.side)}</span>
            </div>
            <div class="fw-bold mb-1">${AUTH.escapeHtml(op.name)}</div>
            <div class="font-mono small text-muted">${AUTH.escapeHtml(op.movesText)}</div>
          </div>
        </a>
      </div>`
    )
    .join('');
});
