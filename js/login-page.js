/* ==========================================================================
   js/login-page.js — Xử lý form đăng nhập + kiểm tra localStorage
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Redirect if already logged in
  if (window.KyDaoAuth.getCurrentUser()) {
    window.location.href = 'index.html';
    return;
  }

  // Render Opera Game preview board on desktop panel
  const boardEl = document.getElementById('loginPreviewBoard');
  if (boardEl && window.ChessBoardUI) {
    window.ChessBoardUI.renderChessBoard(
      boardEl,
      '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4',
      { highlight: ['b3', 'd1'], target: ['b8'] }
    );
  }

  const form = document.getElementById('loginForm');
  const identifierInput = document.getElementById('loginIdentifier');
  const passwordInput = document.getElementById('loginPassword');
  const rememberInput = document.getElementById('rememberMe');
  const alertBox = document.getElementById('loginAlert');
  const toggleBtn = document.getElementById('toggleLoginPass');
  const fillDemoBtn = document.getElementById('fillDemoBtn');

  function showError(msg) {
    alertBox.textContent = msg;
    alertBox.classList.remove('d-none');
  }

  function clearError() {
    alertBox.classList.add('d-none');
    alertBox.textContent = '';
  }

  toggleBtn.addEventListener('click', () => {
    const isPass = passwordInput.type === 'password';
    passwordInput.type = isPass ? 'text' : 'password';
    toggleBtn.innerHTML = isPass ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
  });

  fillDemoBtn.addEventListener('click', () => {
    identifierInput.value = 'demo@kydao.vn';
    passwordInput.value = '123456';
    clearError();
    window.KyDaoAuth.showToast('Đã điền tài khoản mẫu demo@kydao.vn', 'info');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearError();

    const identifier = identifierInput.value.trim();
    const password = passwordInput.value;

    let valid = true;
    if (!identifier) {
      identifierInput.classList.add('is-invalid');
      valid = false;
    } else {
      identifierInput.classList.remove('is-invalid');
    }

    if (!password) {
      passwordInput.classList.add('is-invalid');
      valid = false;
    } else {
      passwordInput.classList.remove('is-invalid');
    }

    if (!valid) return;

    const result = window.KyDaoAuth.loginUser({
      identifier,
      password,
      remember: rememberInput.checked
    });

    if (!result.ok) {
      showError(result.message);
      return;
    }

    window.KyDaoAuth.showToast(`Chào mừng trở lại, ${result.user.fullName}!`, 'success');
    const redirect = new URLSearchParams(window.location.search).get('next') || 'index.html';
    setTimeout(() => {
      window.location.href = redirect;
    }, 550);
  });
});
