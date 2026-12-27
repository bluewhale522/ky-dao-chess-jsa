/* ==========================================================================
   js/signup-page.js — Xử lý đăng ký tài khoản với validation Bootstrap 5
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  if (window.KyDaoAuth.getCurrentUser()) {
    window.location.href = 'index.html';
    return;
  }

  // Render Italian Game preview board
  const boardEl = document.getElementById('signupPreviewBoard');
  if (boardEl && window.ChessBoardUI) {
    window.ChessBoardUI.renderChessBoard(
      boardEl,
      'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R',
      { highlight: ['f1', 'c4'], target: ['f7'] }
    );
  }

  const form = document.getElementById('signupForm');
  const fullNameEl = document.getElementById('fullName');
  const usernameEl = document.getElementById('username');
  const emailEl = document.getElementById('email');
  const levelEl = document.getElementById('chessLevel');
  const passwordEl = document.getElementById('password');
  const confirmEl = document.getElementById('confirmPassword');
  const termsEl = document.getElementById('agreeTerms');
  const alertBox = document.getElementById('signupAlert');
  const toggleBtn = document.getElementById('toggleSignupPass');

  toggleBtn.addEventListener('click', () => {
    const isPass = passwordEl.type === 'password';
    passwordEl.type = isPass ? 'text' : 'password';
    confirmEl.type = isPass ? 'text' : 'password';
    toggleBtn.innerHTML = isPass ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
  });

  function setFieldValidity(el, isValid) {
    el.classList.toggle('is-invalid', !isValid);
    el.classList.toggle('is-valid', isValid);
    return isValid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alertBox.classList.add('d-none');

    const fullName = fullNameEl.value.trim();
    const username = usernameEl.value.trim();
    const email = emailEl.value.trim();
    const password = passwordEl.value;
    const confirm = confirmEl.value;

    const v1 = setFieldValidity(fullNameEl, fullName.length >= 2);
    const v2 = setFieldValidity(usernameEl, /^[a-zA-Z0-9_]{3,20}$/.test(username));
    const v3 = setFieldValidity(emailEl, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    const v4 = setFieldValidity(passwordEl, password.length >= 6);
    const v5 = setFieldValidity(confirmEl, confirm.length >= 6 && confirm === password);
    const v6 = setFieldValidity(termsEl, termsEl.checked);

    if (!(v1 && v2 && v3 && v4 && v5 && v6)) return;

    const result = window.KyDaoAuth.registerUser({
      fullName,
      username,
      email,
      password,
      level: levelEl.value
    });

    if (!result.ok) {
      alertBox.textContent = result.message;
      alertBox.classList.remove('d-none');
      return;
    }

    window.KyDaoAuth.showToast('Đăng ký thành công! Đang đưa bạn vào trang chính...', 'success');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 650);
  });
});
