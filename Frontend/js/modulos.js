// ─── MÓDULOS ───
let currentModuleKey    = '';
let currentModuleTarget = '';
let currentModuleName   = '';

const iconColors = {
  'ic-blue':   { bg:'#eff6ff',  color:'#2563eb' },
  'ic-orange': { bg:'#fff7ed',  color:'#f97316' },
  'ic-green':  { bg:'#f0fdf4',  color:'#16a34a' },
  'ic-purple': { bg:'#faf5ff',  color:'#7c3aed' },
  'ic-pink':   { bg:'#fdf2f8',  color:'#db2777' },
  'ic-cyan':   { bg:'#ecfeff',  color:'#0891b2' },
  'ic-red':    { bg:'#fef2f2',  color:'#dc2626' },
  'ic-yellow': { bg:'#fefce8',  color:'#ca8a04' },
};
const iconColorsDark = {
  'ic-blue':   { bg:'rgba(37,99,235,.15)',  color:'#93c5fd' },
  'ic-orange': { bg:'rgba(249,115,22,.12)', color:'#fb923c' },
  'ic-green':  { bg:'rgba(34,197,94,.12)',  color:'#4ade80' },
  'ic-purple': { bg:'rgba(168,85,247,.12)', color:'#c084fc' },
  'ic-pink':   { bg:'rgba(219,39,119,.12)', color:'#f472b6' },
  'ic-cyan':   { bg:'rgba(6,182,212,.12)',  color:'#22d3ee' },
  'ic-red':    { bg:'rgba(239,68,68,.12)',  color:'#f87171' },
  'ic-yellow': { bg:'rgba(234,179,8,.12)',  color:'#facc15' },
};

// Destinos de los módulos: clave → archivo HTML
const moduleTargets = {
  gedcal:       '../src/documental.html',
  contabilidad: '../src/contabilidad.html',
  gehnom:       '../src/humanidades.html',
  tesoreria:    '../src/tesoreria.html',
  compras:      '../src/compras.html',
  marketing:    '../src/marketing.html',
  facturacion:  '../src/facturacion.html',
  sesatr:       '../src/sst.html',
  financiera:   '../src/financiera.html',
};

function openKeyModal(name, iconClass, key, target) {
  currentModuleKey    = key;
  currentModuleTarget = target;
  currentModuleName   = name;

  document.getElementById('key-modal-title').textContent = name;
  document.getElementById('key-modal-sub').textContent   = 'Ingresa la llave de acceso para continuar';
  document.getElementById('key-input').value = '';
  document.getElementById('key-input').classList.remove('error');
  document.getElementById('key-error').textContent = '';

  const colorMap = isDark ? iconColorsDark : iconColors;
  const colors   = colorMap[iconClass];
  const iconEl   = document.getElementById('key-modal-icon');
  if (colors) { iconEl.style.background = colors.bg; iconEl.style.color = colors.color; }

  document.getElementById('key-modal-overlay').classList.add('open');
  setTimeout(() => document.getElementById('key-input').focus(), 150);
}

function closeKeyModal() {
  document.getElementById('key-modal-overlay').classList.remove('open');
}

function checkKey() {
  const input = document.getElementById('key-input');
  const errEl = document.getElementById('key-error');
  const val   = input.value.trim().toUpperCase();

  if (!val) {
    errEl.textContent = 'Ingresa la llave de acceso.';
    input.classList.add('error');
    input.focus();
    return;
  }

  if (val !== currentModuleKey) {
    errEl.textContent = 'Llave incorrecta. Intenta de nuevo.';
    input.classList.add('error');
    input.value = '';
    input.focus();
    input.style.animation = 'none';
    setTimeout(() => { input.style.animation = 'shake .3s ease'; }, 10);
    return;
  }

  closeKeyModal();
  showToast('Acceso concedido · ' + currentModuleName, 'success');

  setTimeout(() => {
    if (moduleTargets[currentModuleTarget]) {
      window.location.href = moduleTargets[currentModuleTarget];
    } else {
      showToast(currentModuleName + ' · Módulo en construcción', 'error');
    }
  }, 600);
}

function toggleKeyVis() {
  const inp = document.getElementById('key-input');
  const eye = document.getElementById('key-eye');
  if (inp.type === 'password') {
    inp.type = 'text';
    eye.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    inp.type = 'password';
    eye.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}

// Cierra modal al click en backdrop
document.getElementById('key-modal-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeKeyModal();
});

// Enter en el campo de llave
document.getElementById('key-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') checkKey();
});

// ── USER DROPDOWN ──
function toggleUserMenu() {
  const dd = document.getElementById('user-dropdown');
  dd.classList.toggle('open');
}
document.addEventListener('click', e => {
  if (!e.target.closest('.user-chip')) {
    const dd = document.getElementById('user-dropdown');
    if (dd) dd.classList.remove('open');
  }
});

function Perfil() {
  showToast('Accediendo a perfil de usuario', 'success');
  setTimeout(() => { window.location.href = '../src/perfil.html'; }, 1000);
}

function cerrarSesion() {
  showToast('Sesión cerrada correctamente', 'success');
  setTimeout(() => { window.location.href = '../index.html'; }, 1000);
}

// ── TOAST ──
function showToast(msg, type = 'success') {
  const icons = {
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    error:   '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  };
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = (icons[type] || icons.success) + `<span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0'; t.style.transition = 'opacity .3s';
    setTimeout(() => t.remove(), 300);
  }, 3000);
}