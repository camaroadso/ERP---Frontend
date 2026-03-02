// ─── GEHNOM MODULE JS ───

function showView(id) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const v = document.getElementById('view-' + id);
  if (v) v.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.nav === id);
  });

  const titles = {
    dashboard:      ['Dashboard',                 'Resumen general del módulo GEHNOM'],
    empleados:      ['Empleados',                 'Directorio de personal activo'],
    contratos:      ['Contratos',                 'Gestión de contratos laborales'],
    vacaciones:     ['Vacaciones & Permisos',     'Solicitudes y calendario de ausencias'],
    nomina:         ['Liquidación de Nómina',     'Nómina del período Febrero 2026'],
    prestaciones:   ['Prestaciones Sociales',     'Cálculo de cesantías, primas e intereses'],
    capacitaciones: ['Capacitaciones',            'Plan de formación y desarrollo del personal'],
    evaluaciones:   ['Evaluaciones de Desempeño', 'Q1 2026 — En progreso'],
    reportes:       ['Reportes',                  'Estadísticas y métricas del módulo'],
  };
  const t = titles[id] || ['GEHNOM', ''];
  const pt = document.getElementById('page-title');
  const ps = document.getElementById('page-subtitle');
  if (pt) pt.textContent = t[0];
  if (ps) ps.textContent = t[1];
}

function openAppModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeAppModal(id) {
  document.getElementById(id).classList.remove('open');
}
document.querySelectorAll('.app-modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('open');
  });
});

function activateTab(btn) {
  const parent = btn.closest('.tabs');
  parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function showToast(msg, type = 'success') {
  const icons = {
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    error:   '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    info:    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12.01" y2="8"/><line x1="12" y1="12" x2="12" y2="16"/></svg>',
  };
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = (icons[type] || icons.success) + `<span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transition = 'opacity .3s';
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

  // ── VOLVER A MÓDULOS ──
  function goToModules() {
    window.location.href = 'modulos.html';
  }