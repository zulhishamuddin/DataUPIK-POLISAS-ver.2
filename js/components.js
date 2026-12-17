// ============================================================
//  DataUPIK POLISAS — Components (components.js)
//  Header, Sidebar, Login Modal — dikongsi semua halaman
// ============================================================

// ── Render App Header ─────────────────────────────────────────
function renderHeader() {
  const el = document.getElementById('app-header');
  if (!el) return;
  el.innerHTML = `
    <div class="header-left">
      <span class="header-timestamp" id="hdr-time">—</span>
      <span class="header-date" id="hdr-date">—</span>
    </div>
    <div class="header-title">
      <div class="header-title-main">DataUPIK POLISAS</div>
      <div class="header-title-sub">Unit Penyelidikan, Inovasi &amp; Komersial</div>
    </div>
    <div class="header-right">
      <span class="sync-status" id="sync-status">
        <span class="sync-dot"></span> Sedia
      </span>
      <button class="btn-hamburger" onclick="toggleSidebar()">☰</button>
    </div>
  `;
  startTimestamp();
}

// ── Timestamp live ────────────────────────────────────────────
const HARI_MY  = ['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'];
const BULAN_MY = ['','Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogos','Sep','Okt','Nov','Dis'];

function startTimestamp() {
  function update() {
    const now  = new Date();
    const hari = HARI_MY[now.getDay()];
    const tgl  = now.getDate();
    const bln  = BULAN_MY[now.getMonth() + 1];
    const thn  = now.getFullYear();
    const hh   = String(now.getHours()).padStart(2, '0');
    const mm   = String(now.getMinutes()).padStart(2, '0');
    const ss   = String(now.getSeconds()).padStart(2, '0');
    const te   = document.getElementById('hdr-time');
    const de   = document.getElementById('hdr-date');
    if (te) te.textContent = `${hh}:${mm}:${ss}`;
    if (de) de.textContent = `${hari}, ${tgl} ${bln} ${thn}`;
  }
  update();
  setInterval(update, 1000);
}

// ── Set status sync ───────────────────────────────────────────
function setSyncStatus(text, ok = true) {
  const el = document.getElementById('sync-status');
  if (!el) return;
  el.innerHTML = `<span class="sync-dot" style="background:${ok ? '#4ade80' : '#f87171'}"></span> ${escHtml(text)}`;
}

// ── Render Sidebar ────────────────────────────────────────────
function renderSidebar(active) {
  const el = document.getElementById('app-sidebar');
  if (!el) return;
  el.innerHTML = `
    <div class="sidebar-overlay" id="sidebar-overlay" onclick="toggleSidebar()"></div>
    <nav class="sidebar-nav">
      <div class="nav-section-label">Utama</div>
      <a href="index.html" class="nav-item ${active==='dashboard'?'active':''}" data-menu="dashboard">
        <span class="nav-icon">🏠</span> Dashboard
      </a>

      <div class="nav-section-label">Modul Data</div>
      <a href="penyelidikan.html" class="nav-item ${active==='penyelidikan'?'active':''}" data-menu="penyelidikan">
        <span class="nav-icon">🔬</span> Penyelidikan
      </a>
      <a href="inovasi.html" class="nav-item ${active==='inovasi'?'active':''}" data-menu="inovasi">
        <span class="nav-icon">💡</span> Inovasi
      </a>
      <a href="ip-komersial.html" class="nav-item ${active==='ip'?'active':''}" data-menu="ip">
        <span class="nav-icon">⚖️</span> IP &amp; Komersial
      </a>
      <a href="geran.html" class="nav-item ${active==='geran'?'active':''}" data-menu="geran">
        <span class="nav-icon">💰</span> Geran
      </a>
      <a href="aset.html" class="nav-item ${active==='aset'?'active':''}" data-menu="aset">
        <span class="nav-icon">🏛️</span> Aset Tak Ketara
      </a>

      <div class="nav-divider"></div>
      <div class="nav-section-label">Download Dokumen</div>
      <a href="upload-folder.html" class="nav-item ${active==='upload'?'active':''}" data-menu="upload">
        <span class="nav-icon">📁</span> Folder Download
      </a>

      <div class="nav-section-label">Maklumat</div>
      <a href="garis-panduan.html" class="nav-item ${active==='panduan'?'active':''}" data-menu="panduan">
        <span class="nav-icon">📖</span> Garis Panduan
      </a>
      <a href="website.html" class="nav-item ${active==='website'?'active':''}" data-menu="website">
        <span class="nav-icon">🌐</span> Laman Website
      </a>
      <a href="penyelaras.html" class="nav-item ${active==='penyelaras'?'active':''}" data-menu="penyelaras">
        <span class="nav-icon">👥</span> Penyelaras UPIK
      </a>
    </nav>

    <div class="sidebar-footer">
      <div id="sidebar-footer-content"></div>
    </div>
  `;
  updateSidebarAuth();
}

// ── Toggle sidebar mobile ─────────────────────────────────────
function toggleSidebar() {
  const sidebar  = document.querySelector('.app-sidebar');
  const overlay  = document.getElementById('sidebar-overlay');
  if (sidebar)  sidebar.classList.toggle('open');
  if (overlay)  overlay.classList.toggle('open');
}

// ── Render Login Modal ────────────────────────────────────────
function renderLoginModal() {
  const existing = document.getElementById('login-modal-overlay');
  if (existing) return; // Sudah ada
  const div = document.createElement('div');
  div.innerHTML = `
    <div class="modal-overlay" id="login-modal-overlay" onclick="if(event.target===this)hideLoginModal()">
      <div class="modal-box">
        <button class="modal-close" onclick="hideLoginModal()">✕</button>
        <div class="modal-title">🔐 Log Masuk</div>
        <div class="modal-subtitle">DataUPIK POLISAS — Unit UPIK</div>
        <div class="alert alert-danger" id="login-alert"></div>
        <div class="form-group" style="margin-bottom:12px">
          <label class="form-label">Login ID</label>
          <input type="text" class="form-control" id="login-id" placeholder="Masukkan ID anda"
            onkeydown="if(event.key==='Enter')document.getElementById('login-pw').focus()">
        </div>
        <div class="form-group" style="margin-bottom:18px">
          <label class="form-label">Kata Laluan</label>
          <input type="password" class="form-control" id="login-pw" placeholder="Kata laluan"
            onkeydown="if(event.key==='Enter')doLogin()">
        </div>
        <button class="btn btn-primary" style="width:100%" id="login-btn" onclick="doLogin()">Log Masuk</button>
        <p style="font-size:0.72rem;color:var(--muted);text-align:center;margin-top:12px">
          Hubungi penyelaras UPIK jika perlu bantuan log masuk.
        </p>
      </div>
    </div>
  `;
  document.body.appendChild(div.firstElementChild);
}

// ── Render Confirm Dialog ─────────────────────────────────────
function renderConfirmModal() {
  const existing = document.getElementById('confirm-modal-overlay');
  if (existing) return;
  const div = document.createElement('div');
  div.innerHTML = `
    <div class="modal-overlay" id="confirm-modal-overlay">
      <div class="confirm-box">
        <div class="confirm-title" id="confirm-title">Padam Rekod</div>
        <div class="confirm-msg"   id="confirm-msg">Adakah anda pasti ingin memadam rekod ini?</div>
        <div class="confirm-actions">
          <button class="btn btn-secondary" onclick="hideConfirm()">Batal</button>
          <button class="btn btn-danger"    id="confirm-ok-btn" onclick="confirmOk()">Padam</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(div.firstElementChild);
}

let _confirmCallback = null;
function showConfirm(title, msg, okLabel, callback) {
  renderConfirmModal();
  document.getElementById('confirm-title').textContent  = title  || 'Pengesahan';
  document.getElementById('confirm-msg').textContent    = msg    || 'Teruskan?';
  document.getElementById('confirm-ok-btn').textContent = okLabel|| 'OK';
  _confirmCallback = callback;
  document.getElementById('confirm-modal-overlay').classList.add('open');
}
function hideConfirm() {
  const el = document.getElementById('confirm-modal-overlay');
  if (el) el.classList.remove('open');
  _confirmCallback = null;
}
function confirmOk() {
  hideConfirm();
  if (_confirmCallback) _confirmCallback();
}

// ── Init page (panggil dalam setiap halaman) ──────────────────
function initPage(activeMenu) {
  renderHeader();
  renderSidebar(activeMenu);
  renderLoginModal();
  if (typeof renderDinBot === 'function') renderDinBot();
}
