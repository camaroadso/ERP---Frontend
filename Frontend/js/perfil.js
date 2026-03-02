// ── Helpers ──────────────────────────────────────────────────
function showToast(msg, type='success') {
  const icons = {
    success:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    error:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    info:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12.01" y2="8"/><line x1="12" y1="12" x2="12" y2="16"/></svg>'
  };
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = (icons[type]||icons.success) + `<span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(()=>{ t.style.opacity='0'; t.style.transition='opacity .3s'; setTimeout(()=>t.remove(),300); }, 3000);
}

function openAppModal(id) { document.getElementById(id).classList.add('open'); }
function closeAppModal(id) { document.getElementById(id).classList.remove('open'); }

// ── Tab switching ─────────────────────────────────────────────
function switchTab(tab) {
  document.querySelectorAll('.profile-tab').forEach(t => t.classList.toggle('active', t.dataset.tab===tab));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.nav===tab));
  document.querySelectorAll('.profile-panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById('panel-' + tab);
  if(panel) panel.classList.add('active');
}

// ── Live update (name, role, etc) ────────────────────────────
function liveUpdate() {
  markDirty();
  const n = (document.getElementById('f-nombre')?.value||'').trim();
  const a = (document.getElementById('f-apellido')?.value||'').trim();
  const full = [n,a].filter(Boolean).join(' ');
  if(full) {
    document.getElementById('display-name').textContent = full;
    document.getElementById('topbar-name').textContent = full;
    const initials = [n[0],a[0]].filter(Boolean).join('').toUpperCase();
    const av = document.getElementById('profile-avatar-el');
    if(!av.querySelector('img')) av.textContent = initials;
    document.getElementById('topbar-avatar').textContent = initials;
  }
  const cargo = document.getElementById('f-cargo')?.value || '';
  document.getElementById('display-role').textContent = cargo + ' · ERP';
  const ub = document.getElementById('f-ubicacion')?.value || '';
  document.getElementById('display-ubicacion').textContent = ub;
}

// ── Dirty state ───────────────────────────────────────────────
let isDirty = false;
function markDirty() {
  isDirty = true;
  document.getElementById('save-bar').classList.add('visible');
}
function discardChanges() {
  isDirty = false;
  document.getElementById('save-bar').classList.remove('visible');
  showToast('Cambios descartados', 'info');
}
function saveProfile() {
  isDirty = false;
  document.getElementById('save-bar').classList.remove('visible');
  showToast('Perfil guardado correctamente', 'success');
}

// ── Avatar upload ─────────────────────────────────────────────
function handleAvatarUpload(e) {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = document.createElement('img');
    img.src = ev.target.result;
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;';
    const av = document.getElementById('profile-avatar-el');
    av.textContent = '';
    av.appendChild(img);
    document.getElementById('topbar-avatar').style.background = 'transparent';
    document.getElementById('topbar-avatar').innerHTML = `<img src="${ev.target.result}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;"/>`;
    showToast('Foto actualizada', 'success');
    markDirty();
  };
  reader.readAsDataURL(file);
}

// ── Accent color ──────────────────────────────────────────────
function selectAccent(el, color) {
  document.querySelectorAll('.color-bubble').forEach(b=>b.classList.remove('selected'));
  el.classList.add('selected');
  document.documentElement.style.setProperty('--blue-600', color);
  const darker = shadeColor(color, -15);
  document.documentElement.style.setProperty('--blue-700', darker);
  document.documentElement.style.setProperty('--blue-50', hexToRgba(color, 0.08));
  document.documentElement.style.setProperty('--blue-100', hexToRgba(color, 0.14));
  showToast('Color de acento aplicado', 'success');
  markDirty();
}
function customAccent(color) {
  document.querySelectorAll('.color-bubble').forEach(b=>b.classList.remove('selected'));
  selectAccent({ classList:{add:()=>{},remove:()=>{}} }, color);
}
function shadeColor(hex, pct) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255,Math.max(0,(n>>16)+pct)), g=Math.min(255,Math.max(0,((n>>8)&0xff)+pct)), b=Math.min(255,Math.max(0,(n&0xff)+pct));
  return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
}
function hexToRgba(hex, a) {
  const n = parseInt(hex.slice(1),16);
  return `rgba(${n>>16},${(n>>8)&0xff},${n&0xff},${a})`;
}

// ── Cover canvas ──────────────────────────────────────────────
let currentCoverStyle = 'gradient1';
const coverDefs = {
  gradient1: ctx=>{
    const g=ctx.createLinearGradient(0,0,ctx.canvas.width,ctx.canvas.height);
    g.addColorStop(0,'#2563eb'); g.addColorStop(1,'#7c3aed');
    ctx.fillStyle=g; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
    drawDots(ctx,'rgba(255,255,255,0.06)');
  },
  gradient2: ctx=>{
    const g=ctx.createLinearGradient(0,0,ctx.canvas.width,ctx.canvas.height);
    g.addColorStop(0,'#16a34a'); g.addColorStop(1,'#0891b2');
    ctx.fillStyle=g; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
    drawDots(ctx,'rgba(255,255,255,0.06)');
  },
  gradient3: ctx=>{
    const g=ctx.createLinearGradient(0,0,ctx.canvas.width,ctx.canvas.height);
    g.addColorStop(0,'#dc2626'); g.addColorStop(1,'#e11d48');
    ctx.fillStyle=g; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
    drawDots(ctx,'rgba(255,255,255,0.06)');
  },
  gradient4: ctx=>{
    const g=ctx.createLinearGradient(0,0,ctx.canvas.width,ctx.canvas.height);
    g.addColorStop(0,'#f97316'); g.addColorStop(1,'#eab308');
    ctx.fillStyle=g; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
    drawDots(ctx,'rgba(255,255,255,0.06)');
  },
  gradient5: ctx=>{
    const g=ctx.createLinearGradient(0,0,ctx.canvas.width,ctx.canvas.height);
    g.addColorStop(0,'#0f766e'); g.addColorStop(1,'#0891b2');
    ctx.fillStyle=g; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
    drawDots(ctx,'rgba(255,255,255,0.06)');
  },
  gradient6: ctx=>{
    const g=ctx.createLinearGradient(0,0,ctx.canvas.width,ctx.canvas.height);
    g.addColorStop(0,'#0f172a'); g.addColorStop(1,'#1e293b');
    ctx.fillStyle=g; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
    drawGrid(ctx,'rgba(255,255,255,0.04)');
  },
  mesh1: ctx=>{
    const g=ctx.createLinearGradient(0,0,ctx.canvas.width,ctx.canvas.height);
    g.addColorStop(0,'#a855f7'); g.addColorStop(.5,'#ec4899'); g.addColorStop(1,'#f97316');
    ctx.fillStyle=g; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
    drawOrbs(ctx);
  },
  mesh2: ctx=>{
    const g=ctx.createLinearGradient(0,0,ctx.canvas.width,ctx.canvas.height);
    g.addColorStop(0,'#06b6d4'); g.addColorStop(.5,'#3b82f6'); g.addColorStop(1,'#8b5cf6');
    ctx.fillStyle=g; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
    drawOrbs(ctx);
  },
  geo: ctx=>{
    ctx.fillStyle='#0f172a'; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
    drawGeo(ctx);
  },
  wave: ctx=>{
    const g=ctx.createLinearGradient(0,0,ctx.canvas.width,ctx.canvas.height);
    g.addColorStop(0,'#1e3a5f'); g.addColorStop(1,'#2563eb');
    ctx.fillStyle=g; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
    drawWaves(ctx);
  }
};
function drawDots(ctx,color){
  ctx.fillStyle=color;
  for(let x=20;x<ctx.canvas.width;x+=40) for(let y=20;y<ctx.canvas.height;y+=40){
    ctx.beginPath(); ctx.arc(x,y,2,0,Math.PI*2); ctx.fill();
  }
}
function drawGrid(ctx,color){
  ctx.strokeStyle=color; ctx.lineWidth=1;
  for(let x=0;x<ctx.canvas.width;x+=50){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,ctx.canvas.height); ctx.stroke(); }
  for(let y=0;y<ctx.canvas.height;y+=50){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(ctx.canvas.width,y); ctx.stroke(); }
}
function drawOrbs(ctx){
  [[200,80,120],[900,40,90],[1000,150,80]].forEach(([x,y,r])=>{
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba(255,255,255,0.15)'); g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  });
}
function drawGeo(ctx){
  ctx.strokeStyle='rgba(37,99,235,0.25)'; ctx.lineWidth=1.5;
  for(let i=0;i<12;i++){
    const x=Math.random()*ctx.canvas.width, y=Math.random()*ctx.canvas.height, s=30+Math.random()*60;
    ctx.beginPath(); ctx.rect(x,y,s,s); ctx.stroke();
  }
  ctx.strokeStyle='rgba(124,58,237,0.2)';
  for(let i=0;i<8;i++){
    const x=Math.random()*ctx.canvas.width, y=Math.random()*ctx.canvas.height, r=20+Math.random()*50;
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.stroke();
  }
}
function drawWaves(ctx){
  ctx.strokeStyle='rgba(255,255,255,0.1)'; ctx.lineWidth=2;
  for(let i=0;i<6;i++){
    ctx.beginPath();
    for(let x=0;x<=ctx.canvas.width;x+=8){
      const y=(ctx.canvas.height/2)+Math.sin((x/ctx.canvas.width)*Math.PI*4+i)*30+(i*25);
      i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
    }
    ctx.stroke();
  }
}
function renderCover(style){
  const canvas=document.getElementById('cover-canvas');
  const ctx=canvas.getContext('2d');
  canvas.width=canvas.offsetWidth||1200; canvas.height=200;
  ctx.clearRect(0,0,canvas.width,canvas.height);
  (coverDefs[style]||coverDefs.gradient1)(ctx);
}
function selectCover(el, style){ syncCoverSwatches(style); renderCover(style); currentCoverStyle=style; markDirty(); }
function selectCoverFromModal(el, style){ syncCoverSwatches(style); renderCover(style); currentCoverStyle=style; }
function syncCoverSwatches(style){
  document.querySelectorAll('.cover-swatch').forEach(s=>s.classList.toggle('selected', s.dataset.style===style));
}

// ── Skills ────────────────────────────────────────────────────
function addSkill(){
  const input=document.getElementById('skill-input');
  const val=input.value.trim();
  if(!val) return;
  const tag=document.createElement('div');
  tag.className='skill-tag';
  tag.innerHTML=`${val} <button class="skill-tag-remove" onclick="removeSkill(this)"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>`;
  document.getElementById('skill-tags').appendChild(tag);
  input.value='';
  markDirty();
}
function removeSkill(btn){ btn.closest('.skill-tag').remove(); markDirty(); }

// ── Permisos modules ──────────────────────────────────────────
const modules=[
  {id:'CONPRE',name:'Contabilidad',color:'#2563eb',icon:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',active:true,level:'Admin'},
  {id:'DOCUM',name:'Documental',color:'#7c3aed',icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',active:true,level:'Admin'},
  {id:'GEHNOM',name:'RR.HH.',color:'#f97316',icon:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>',active:true,level:'Admin'},
  {id:'TESCXP',name:'Tesorería',color:'#16a34a',icon:'<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',active:true,level:'Admin'},
  {id:'COMPRO',name:'Compras',color:'#7c3aed',icon:'<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>',active:true,level:'Admin'},
  {id:'MARCOM',name:'Marketing',color:'#e11d48',icon:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>',active:true,level:'Editor'},
  {id:'FACCAR',name:'Facturación',color:'#0891b2',icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><line x1="16" y1="13" x2="8" y2="13"/>',active:true,level:'Admin'},
  {id:'SESATR',name:'SST',color:'#dc2626',icon:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',active:true,level:'Auditor'},
  {id:'FINANZ',name:'Financiera',color:'#0f766e',icon:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',active:true,level:'Admin'},
];
function renderModules(){
  const g=document.getElementById('module-perms-grid');
  g.innerHTML=modules.map(m=>`
    <div class="module-perm-card ${m.active?'active':''}">
      <div class="module-perm-top">
        <div class="module-perm-icon" style="background:${m.color};">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${m.icon}</svg>
        </div>
        <label class="toggle-switch">
          <input type="checkbox" ${m.active?'checked':''} onchange="toggleModule(this,${modules.indexOf(m)})"/>
          <span class="toggle-slider"></span>
        </label>
      </div>
      <div class="module-perm-name">${m.id}</div>
      <div class="module-perm-level">${m.name} · <strong style="color:var(--blue-600)">${m.level}</strong></div>
    </div>
  `).join('');
}
function toggleModule(cb, idx){
  modules[idx].active=cb.checked;
  cb.closest('.module-perm-card').classList.toggle('active',cb.checked);
  showToast(cb.checked?`Módulo ${modules[idx].id} activado`:`Módulo ${modules[idx].id} desactivado`, cb.checked?'success':'info');
  markDirty();
}

// ── Activity feed ─────────────────────────────────────────────
const activities=[
  {icon:'<polyline points="20 6 9 17 4 12"/>',color:'#dcfce7',icolor:'#16a34a',text:'Aprobaste la <span>OC-2026-0082</span> en COMPRO',time:'Hace 30 min'},
  {icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>',color:'#dbeafe',icolor:'#2563eb',text:'Emitiste la factura <span>F-2026-0098</span>',time:'Hace 2 horas'},
  {icon:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>',color:'#f3e8ff',icolor:'#7c3aed',text:'Actualizaste el contrato de <span>M. Vega</span>',time:'Hoy, 09:15'},
  {icon:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',color:'#fee2e2',icolor:'#dc2626',text:'Cerraste el incidente <span>EVT-003</span> en SST',time:'Ayer, 16:40'},
  {icon:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>',color:'#ccfbf1',icolor:'#0f766e',text:'Exportaste los <span>estados financieros</span> de Feb 2026',time:'Ayer, 14:20'},
  {icon:'<rect x="2" y="5" width="20" height="14" rx="2"/>',color:'#fef9c3',icolor:'#ca8a04',text:'Conciliaste la cuenta <span>Bancolombia CTE</span>',time:'Hace 2 días'},
];
function renderActivity(){
  const f=document.getElementById('activity-feed');
  f.innerHTML=activities.map(a=>`
    <div class="activity-item">
      <div class="activity-dot" style="background:${a.color};">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${a.icolor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${a.icon}</svg>
      </div>
      <div class="activity-content">
        <div class="activity-text">${a.text}</div>
        <div class="activity-meta">${a.time}</div>
      </div>
    </div>
  `).join('');
}

// ── Density ───────────────────────────────────────────────────
function setDensity(btn, density){
  document.querySelectorAll('.density-btn').forEach(b=>{
    b.classList.remove('btn-primary'); b.classList.add('btn-secondary');
  });
  btn.classList.remove('btn-secondary'); btn.classList.add('btn-primary');
  showToast(`Densidad: ${density}`, 'success');
  markDirty();
}

// ── MFA toggle ────────────────────────────────────────────────
let mfaActive=false;
function toggleMFA(){
  mfaActive=!mfaActive;
  document.getElementById('mfa-status').textContent=mfaActive?'Activada — Aplicación autenticadora':'No configurada — Recomendado';
  const btn=document.getElementById('mfa-btn');
  btn.textContent=mfaActive?'Desactivar 2FA':'Activar 2FA';
  btn.className=mfaActive?'btn btn-danger btn-sm':'btn btn-primary btn-sm';
  showToast(mfaActive?'2FA activado correctamente':'2FA desactivado', mfaActive?'success':'info');
  markDirty();
}

// ── Password strength ──────────────────────────────────────────
function checkPassStrength(input){
  const v=input.value, len=v.length;
  let score=0;
  if(len>=8) score++;
  if(/[A-Z]/.test(v)) score++;
  if(/[0-9]/.test(v)) score++;
  if(/[^A-Za-z0-9]/.test(v)) score++;
  const bar=document.getElementById('pass-bar');
  const colors=['#ef4444','#f97316','#eab308','#22c55e'];
  bar.style.width=(score*25)+'%';
  bar.style.background=colors[score-1]||'#ef4444';
}

// ── Copy profile link ─────────────────────────────────────────
function copyProfileLink(){
  navigator.clipboard?.writeText(window.location.href).catch(()=>{});
  showToast('Enlace copiado al portapapeles','success');
}

// ── Dark mode sync ────────────────────────────────────────────
function syncDarkToggle(){
  const cb=document.getElementById('toggle-dark-mode');
  if(cb) cb.checked=document.documentElement.classList.contains('dark');
}

// ── Init ──────────────────────────────────────────────────────
window.addEventListener('load', () => {
  // Modal overlay close on backdrop click
  document.querySelectorAll('.app-modal-overlay').forEach(o=>{
    o.addEventListener('click', function(e){ if(e.target===this) this.classList.remove('open'); });
  });

  renderCover('gradient1');
  renderModules();
  renderActivity();
  syncDarkToggle();
});

window.addEventListener('resize', () => { renderCover(currentCoverStyle); });

// Keep dark toggle synced with oscuro.js
const origToggle = window.toggleDark;
window.toggleDark = function(){
  origToggle && origToggle();
  setTimeout(syncDarkToggle, 50);
};