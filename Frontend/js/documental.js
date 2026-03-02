// ─── GEDCAL MODULE JS ───

// ── NAVIGATION ──
function showView(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const v = document.getElementById('view-' + id);
    if (v) v.classList.add('active');
  
    document.querySelectorAll('.nav-item').forEach(n => {
      n.classList.toggle('active', n.dataset.nav === id);
    });
  
    const titles = {
      dashboard:  ['Dashboard', 'Resumen general del módulo GEDCAL'],
      documentos: ['Gestión Documental', 'Documentos, versiones y archivos'],
      auditorias: ['Auditorías', 'Auditorías, hallazgos y acciones correctivas'],
      normas:     ['Normas & Certificaciones', 'Normas ISO y certificaciones vigentes'],
      riesgos:    ['Riesgos', 'Catálogo de riesgos organizacionales'],
      areas:      ['Áreas & Procesos', 'Áreas y procesos del módulo'],
      usuarios:   ['Usuarios & Roles', 'Gestión de usuarios y permisos'],
      workflow:   ['Workflow Documental', 'Historial de flujo documental'],
      reportes:   ['Reportes', 'Estadísticas y métricas del módulo'],
    };
    const t = titles[id] || ['GEDCAL', ''];
    const pt = document.getElementById('page-title');
    const ps = document.getElementById('page-subtitle');
    if (pt) pt.textContent = t[0];
    if (ps) ps.textContent = t[1];
  }
  
  // ── APP MODALS ──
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
  
  // ── TABS ──
  function activateTab(btn) {
    const parent = btn.closest('.tabs');
    parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  
  // ── TOAST ──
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
  
  // ── DONUT CHARTS (pure CSS/SVG) ──
  function renderDonut(canvasId, pct, color) {
    const svg = document.getElementById(canvasId);
    if (!svg) return;
    const r = 38;
    const circ = 2 * Math.PI * r;
    const offset = circ - (pct / 100) * circ;
    svg.innerHTML = `
      <circle class="donut-track" cx="50" cy="50" r="${r}"/>
      <circle class="donut-seg" cx="50" cy="50" r="${r}"
        stroke="${color}"
        stroke-dasharray="${circ}"
        stroke-dashoffset="${offset}"/>`;
  }
  
  // Initialize donuts on reportes view render
  document.addEventListener('DOMContentLoaded', () => {
    renderDonut('donut-estados', 73, '#2563eb');
    renderDonut('donut-audit',   67, '#22c55e');
    renderDonut('donut-riesgos', 28, '#ef4444');
  });
  
  // ── VOLVER A MÓDULOS ──
  function goToModules() {
    window.location.href = 'modulos.html';
  }
  
  // ── SEARCH (simple client-side highlight) ──
  document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) return;
        // Optional: could implement row filtering here
      });
    }
  });
  
  // ── RIESGO: inherencia toggle ──
  function toggleRiskDetail(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
  }