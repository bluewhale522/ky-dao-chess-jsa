/* ==========================================================================
   js/auth.js — Quản lý tài khoản, phiên đăng nhập & bookmark bằng localStorage
   Áp dụng kiến thức JSA Buổi 7: JSON.stringify / JSON.parse + localStorage
   ========================================================================== */

const STORAGE_KEYS = {
  USERS: 'kydao_users_v1',
  SESSION: 'kydao_session_v1',
  NOTES: 'kydao_study_notes_v1'
};

/**
 * Simple deterministic hash for demo localStorage auth (never stores plain text directly).
 */
function hashPassword(plain) {
  let hash = 5381;
  const salted = 'kydao_chess::' + String(plain);
  for (let i = 0; i < salted.length; i++) {
    hash = ((hash << 5) + hash) ^ salted.charCodeAt(i);
  }
  return 'kd_' + (hash >>> 0).toString(16);
}

function getUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    const list = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(list)) return [];
    return list;
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

/**
 * Ensure a demo account exists for quick testing on Vercel/Local.
 */
function ensureDemoUser() {
  const users = getUsers();
  const hasDemo = users.some((u) => u.email.toLowerCase() === 'demo@kydao.vn');
  if (!hasDemo) {
    users.push({
      id: 'user_demo_01',
      fullName: 'Nguyễn Minh Quân',
      username: 'minhquan_chess',
      email: 'demo@kydao.vn',
      passwordHash: hashPassword('123456'),
      level: 'Câu lạc bộ (1200–1600)',
      createdAt: '2026-01-15T08:00:00.000Z',
      bestScore: 16,
      bestTotal: 20,
      quizzesCompleted: 2,
      bookmarks: ['italian-game', 'fact-shannon']
    });
    saveUsers(users);
  }
}

function getSession() {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEYS.SESSION) ||
      sessionStorage.getItem(STORAGE_KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function getCurrentUser() {
  ensureDemoUser();
  const session = getSession();
  if (!session || !session.userId) return null;
  const users = getUsers();
  return users.find((u) => u.id === session.userId) || null;
}

function registerUser({ fullName, username, email, password, level }) {
  ensureDemoUser();
  const users = getUsers();
  const cleanEmail = email.trim().toLowerCase();
  const cleanUsername = username.trim().toLowerCase();

  if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
    return { ok: false, message: 'Email này đã được đăng ký trước đó.' };
  }
  if (users.some((u) => u.username.toLowerCase() === cleanUsername)) {
    return { ok: false, message: 'Tên kỳ thủ (username) này đã có người sử dụng.' };
  }

  const newUser = {
    id: 'user_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
    fullName: fullName.trim(),
    username: username.trim(),
    email: cleanEmail,
    passwordHash: hashPassword(password),
    level: level || 'Mới bắt đầu (< 1000)',
    createdAt: new Date().toISOString(),
    bestScore: 0,
    bestTotal: 0,
    quizzesCompleted: 0,
    bookmarks: []
  };

  users.push(newUser);
  saveUsers(users);

  // Auto sign-in right after registration
  localStorage.setItem(
    STORAGE_KEYS.SESSION,
    JSON.stringify({ userId: newUser.id, loginAt: new Date().toISOString(), remember: true })
  );

  return { ok: true, user: newUser };
}

function loginUser({ identifier, password, remember = true }) {
  ensureDemoUser();
  const users = getUsers();
  const idClean = identifier.trim().toLowerCase();
  const user = users.find(
    (u) => u.email.toLowerCase() === idClean || u.username.toLowerCase() === idClean
  );

  if (!user) {
    return { ok: false, message: 'Không tìm thấy tài khoản với email hoặc tên đăng nhập này.' };
  }

  if (user.passwordHash !== hashPassword(password)) {
    return { ok: false, message: 'Mật khẩu chưa chính xác. Vui lòng kiểm tra lại.' };
  }

  const payload = JSON.stringify({
    userId: user.id,
    loginAt: new Date().toISOString(),
    remember
  });

  localStorage.removeItem(STORAGE_KEYS.SESSION);
  sessionStorage.removeItem(STORAGE_KEYS.SESSION);
  if (remember) {
    localStorage.setItem(STORAGE_KEYS.SESSION, payload);
  } else {
    sessionStorage.setItem(STORAGE_KEYS.SESSION, payload);
  }

  return { ok: true, user };
}

function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  sessionStorage.removeItem(STORAGE_KEYS.SESSION);
}

function recordQuizResult(score, total) {
  const current = getCurrentUser();
  if (!current) return null;

  const users = getUsers();
  const idx = users.findIndex((u) => u.id === current.id);
  if (idx === -1) return null;

  const prevRatio = users[idx].bestTotal ? users[idx].bestScore / users[idx].bestTotal : 0;
  const newRatio = total ? score / total : 0;

  users[idx].quizzesCompleted = (users[idx].quizzesCompleted || 0) + 1;
  if (newRatio > prevRatio || (newRatio === prevRatio && score >= (users[idx].bestScore || 0))) {
    users[idx].bestScore = score;
    users[idx].bestTotal = total;
  }

  saveUsers(users);
  return users[idx];
}

function toggleBookmark(itemId) {
  const current = getCurrentUser();
  if (!current) {
    return { ok: false, requireLogin: true };
  }
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === current.id);
  if (idx === -1) return { ok: false };

  const bookmarks = Array.isArray(users[idx].bookmarks) ? users[idx].bookmarks : [];
  const exists = bookmarks.includes(itemId);
  if (exists) {
    users[idx].bookmarks = bookmarks.filter((b) => b !== itemId);
  } else {
    users[idx].bookmarks = [...bookmarks, itemId];
  }
  saveUsers(users);
  return { ok: true, saved: !exists, count: users[idx].bookmarks.length };
}

function isBookmarked(itemId) {
  const current = getCurrentUser();
  if (!current || !Array.isArray(current.bookmarks)) return false;
  return current.bookmarks.includes(itemId);
}

function getStudyNotes(openingId) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTES);
    const all = raw ? JSON.parse(raw) : {};
    return Array.isArray(all[openingId]) ? all[openingId] : [];
  } catch {
    return [];
  }
}

function addStudyNote(openingId, content) {
  const current = getCurrentUser();
  const author = current ? current.fullName : 'Khách ẩn danh';
  let all = {};
  try {
    all = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTES) || '{}');
  } catch {
    all = {};
  }
  if (!Array.isArray(all[openingId])) all[openingId] = [];
  all[openingId].unshift({
    id: 'note_' + Date.now(),
    author,
    content: content.trim(),
    createdAt: new Date().toLocaleString('vi-VN')
  });
  localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(all));
  return all[openingId];
}

function getInitials(fullName) {
  const parts = String(fullName || 'K').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Render authentication controls in the Bootstrap Navbar.
 */
function renderAuthNavbar(containerId = 'navAuthSlot') {
  const slot = document.getElementById(containerId);
  if (!slot) return;

  const user = getCurrentUser();
  if (!user) {
    slot.innerHTML = `
      <div class="d-flex flex-column flex-lg-row gap-2 mt-3 mt-lg-0">
        <a href="login.html" class="btn btn-outline-forest btn-sm px-3 py-2">
          <i class="bi bi-box-arrow-in-right me-1"></i>Đăng nhập
        </a>
        <a href="signup.html" class="btn btn-forest btn-sm px-3 py-2">
          Đăng ký miễn phí
        </a>
      </div>
    `;
    return;
  }

  const bestLabel = user.bestTotal
    ? `${user.bestScore}/${user.bestTotal} điểm`
    : 'Chưa làm bài';
  const savedCount = Array.isArray(user.bookmarks) ? user.bookmarks.length : 0;

  slot.innerHTML = `
    <div class="dropdown mt-3 mt-lg-0">
      <button class="user-pill dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
        <span class="user-avatar">${escapeHtml(getInitials(user.fullName))}</span>
        <span class="text-truncate" style="max-width: 140px;">${escapeHtml(user.fullName)}</span>
      </button>
      <ul class="dropdown-menu dropdown-menu-end shadow-sm border mt-2" style="min-width: 245px;">
        <li class="px-3 py-2 border-bottom">
          <div class="fw-semibold small text-dark">${escapeHtml(user.fullName)}</div>
          <div class="text-muted" style="font-size: 0.78rem;">@${escapeHtml(user.username)} • ${escapeHtml(user.level)}</div>
        </li>
        <li class="px-3 py-2 border-bottom bg-light-subtle">
          <div class="d-flex justify-content-between small mb-1">
            <span class="text-muted">Thành tích Quiz:</span>
            <span class="fw-semibold text-success">${escapeHtml(bestLabel)}</span>
          </div>
          <div class="d-flex justify-content-between small">
            <span class="text-muted">Mục đã lưu:</span>
            <span class="fw-semibold">${savedCount} mục</span>
          </div>
        </li>
        <li>
          <a class="dropdown-item py-2 small" href="index.html#quiz-section">
            <i class="bi bi-trophy me-2 text-success"></i>Tiếp tục luyện đề
          </a>
        </li>
        <li>
          <a class="dropdown-item py-2 small" href="index.html#saved-section">
            <i class="bi bi-bookmark-check me-2 text-warning"></i>Kho đã lưu của tôi
          </a>
        </li>
        <li><hr class="dropdown-divider my-1"></li>
        <li>
          <button type="button" class="dropdown-item py-2 small text-danger" id="btnLogoutNav">
            <i class="bi bi-box-arrow-right me-2"></i>Đăng xuất
          </button>
        </li>
      </ul>
    </div>
  `;

  const logoutBtn = document.getElementById('btnLogoutNav');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      logoutUser();
      showToast('Đã đăng xuất khỏi tài khoản.', 'info');
      setTimeout(() => {
        window.location.reload();
      }, 450);
    });
  }
}

/**
 * Bootstrap 5 Toast helper
 */
function showToast(message, variant = 'success') {
  let host = document.getElementById('toastHost');
  if (!host) {
    host = document.createElement('div');
    host.id = 'toastHost';
    host.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    host.style.zIndex = '1090';
    document.body.appendChild(host);
  }

  const iconMap = {
    success: 'bi-check-circle-fill text-success',
    danger: 'bi-exclamation-triangle-fill text-danger',
    warning: 'bi-bookmark-fill text-warning',
    info: 'bi-info-circle-fill text-primary'
  };

  const toastEl = document.createElement('div');
  toastEl.className = 'toast align-items-center border shadow-sm';
  toastEl.style.backgroundColor = '#fcfbf7';
  toastEl.setAttribute('role', 'status');
  toastEl.setAttribute('aria-live', 'polite');
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body d-flex align-items-center gap-2 small fw-medium text-dark">
        <i class="bi ${iconMap[variant] || iconMap.info}"></i>
        <span>${escapeHtml(message)}</span>
      </div>
      <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Đóng"></button>
    </div>
  `;
  host.appendChild(toastEl);

  if (window.bootstrap && window.bootstrap.Toast) {
    const bsToast = new window.bootstrap.Toast(toastEl, { delay: 3200 });
    bsToast.show();
    toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
  } else {
    toastEl.classList.add('show');
    setTimeout(() => toastEl.remove(), 3200);
  }
}

ensureDemoUser();

window.KyDaoAuth = {
  getUsers,
  getCurrentUser,
  registerUser,
  loginUser,
  logoutUser,
  recordQuizResult,
  toggleBookmark,
  isBookmarked,
  getStudyNotes,
  addStudyNote,
  renderAuthNavbar,
  showToast,
  escapeHtml
};
