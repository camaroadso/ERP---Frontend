// ─── VALIDACIONES LOGIN ───
window.addEventListener('DOMContentLoaded', () => {
  const form          = document.getElementById('login-form');
  const userInput     = document.getElementById('user-input');
  const passwordInput = document.getElementById('pw-input');
  const userError     = document.getElementById('user-error');
  const passError     = document.getElementById('pass-error');

  // ── Bloquear espacios ──
  [userInput, passwordInput].forEach(inp => {
    inp.addEventListener('keydown', e => { if (e.key === ' ') e.preventDefault(); });
  });

  // ── Validación en tiempo real: usuario ──
  userInput.addEventListener('input', () => {
    const val = userInput.value;
    const regex = /^[A-Za-z0-9@]*$/;
    if (!regex.test(val)) {
      userError.textContent = 'Solo letras, números y @';
      userInput.value = val.replace(/[^A-Za-z0-9@]/g, '');
      return;
    }
    userError.textContent = (val.length > 0 && (val.length < 8 || val.length > 12))
      ? 'Debe tener entre 8 y 12 caracteres' : '';
  });

  // ── Validación en tiempo real: contraseña ──
  passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    const regex = /^[A-Za-z0-9]*$/;
    if (!regex.test(val)) {
      passError.textContent = 'Solo letras y números';
      passwordInput.value = val.replace(/[^A-Za-z0-9]/g, '');
      return;
    }
    passError.textContent = (val.length > 0 && (val.length < 8 || val.length > 12))
      ? 'Debe tener entre 8 y 12 caracteres' : '';
  });

  // ── Validación al enviar ──
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    const uv = userInput.value.trim();
    const pv = passwordInput.value.trim();

    userError.textContent = '';
    passError.textContent = '';

    if (!uv) { userError.textContent = 'El usuario no puede estar vacío'; valid = false; }
    else if (!/^[A-Za-z0-9@]{8,12}$/.test(uv)) { userError.textContent = 'Solo letras, números y @, entre 8 y 12 caracteres'; valid = false; }

    if (!pv) { passError.textContent = 'La contraseña no puede estar vacía'; valid = false; }
    else if (!/^[A-Za-z0-9]{8,12}$/.test(pv)) { passError.textContent = 'Solo letras y números, entre 8 y 12 caracteres'; valid = false; }

    if (valid) {
      window.location.href = 'src/modulos.html';
    }
  });
});

// ── Toggle contraseña ──
function togglePw() {
  const input = document.getElementById('pw-input');
  const eye   = document.getElementById('pw-eye');
  if (!input || !eye) return;
  if (input.type === 'password') {
    input.type = 'text';
    eye.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    input.type = 'password';
    eye.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}