// ============================================================
//  DataUPIK POLISAS — Auth & Login (auth.js)
//  Guna sessionStorage — sesi tamat bila tab ditutup
// ============================================================

const SESSION_KEY = 'dataupik_session';
let _pendingAuthCallback = null;

// ── Session helpers ───────────────────────────────────────────
function getSession() {
  try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch { return null; }
}
function setSession(user) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
}
function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}
function isAdmin() {
  const s = getSession();
  return s && s.role === 'admin';
}
function isLoggedIn() {
  return !!getSession();
}

// ── requireAuth — semak login; jika belum, papar modal ───────
function requireAuth(callback) {
  if (isLoggedIn()) {
    if (callback) callback();
  } else {
    _pendingAuthCallback = callback || null;
    showLoginModal();
  }
}

// ── requireAdmin — semak admin role ──────────────────────────
function requireAdmin(callback) {
  if (!isLoggedIn()) {
    _pendingAuthCallback = () => {
      if (isAdmin()) { if (callback) callback(); }
      else showToast('Hanya Admin boleh melakukan tindakan ini.', 'error');
    };
    showLoginModal();
  } else if (isAdmin()) {
    if (callback) callback();
  } else {
    showToast('Hanya Admin boleh melakukan tindakan ini.', 'error');
  }
}

// ── Login dari modal form ─────────────────────────────────────
async function doLogin() {
  const id  = (document.getElementById('login-id')?.value || '').trim();
  const pw  = (document.getElementById('login-pw')?.value || '');
  const btn = document.getElementById('login-btn');
  const alertEl = document.getElementById('login-alert');

  if (!id || !pw) { showLoginAlert('Sila masukkan ID dan kata laluan.'); return; }

  btn.disabled = true;
  btn.innerHTML = '<span class="spinner spinner-sm" style="display:inline-block;vertical-align:middle"></span> Semak...';
  hideLoginAlert();

  try {
    const rows = await fetchSheet('users');
    const user = rows.find(r => {
      const uid = (r['ID'] || r['id'] || '').trim();
      const upw = (r['Password'] || r['password'] || '').trim();
      return uid === id && upw === pw;
    });

    if (user) {
      const session = {
        id:   (user['ID'] || user['id'] || '').trim(),
        name: (user['Name'] || user['name'] || id).trim(),
        role: (user['Role'] || user['role'] || 'users').trim().toLowerCase(),
      };
      setSession(session);
      hideLoginModal();
      showToast(`Selamat datang, ${session.name}!`, 'success');
      updateSidebarAuth();

      // Jalankan callback yang menunggu
      if (_pendingAuthCallback) {
        const cb = _pendingAuthCallback;
        _pendingAuthCallback = null;
        setTimeout(cb, 100);
      }
    } else {
      showLoginAlert('ID atau kata laluan tidak tepat. Sila cuba lagi.');
    }
  } catch (err) {
    showLoginAlert('Gagal menyambung. Semak sambungan internet anda.');
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Log Masuk';
  }
}

// ── Logout ────────────────────────────────────────────────────
function logout() {
  clearSession();
  updateSidebarAuth();
  showToast('Anda telah log keluar.', 'info');
  // Reload data supaya butang edit/padam hilang
  if (typeof loadData === 'function') loadData();
}

// ── Papar / tutup login modal ─────────────────────────────────
function showLoginModal(msg) {
  const overlay = document.getElementById('login-modal-overlay');
  if (overlay) {
    overlay.classList.add('open');
    document.getElementById('login-id')?.focus();
    if (msg) showLoginAlert(msg);
    else hideLoginAlert();
    // Clear fields
    if (document.getElementById('login-id'))  document.getElementById('login-id').value  = '';
    if (document.getElementById('login-pw'))  document.getElementById('login-pw').value  = '';
  }
}
function hideLoginModal() {
  const overlay = document.getElementById('login-modal-overlay');
  if (overlay) overlay.classList.remove('open');
  hideLoginAlert();
}
function showLoginAlert(msg) {
  const el = document.getElementById('login-alert');
  if (el) { el.textContent = msg; el.classList.add('show'); }
}
function hideLoginAlert() {
  const el = document.getElementById('login-alert');
  if (el) el.classList.remove('show');
}

// ── Update sidebar berdasarkan status login ───────────────────
function updateSidebarAuth() {
  const session = getSession();
  const footerEl = document.getElementById('sidebar-footer-content');
  if (!footerEl) return;

  if (session) {
    const isAdm = session.role === 'admin';
    footerEl.innerHTML = `
      <div class="sidebar-user-card">
        <div class="sidebar-user-name">${escHtml(session.name)}</div>
        <div class="sidebar-user-role">
          <span class="badge ${isAdm ? 'badge-admin' : 'badge-users'}" style="font-size:0.65rem">
            ${isAdm ? '👑 Admin' : '👤 Pensyarah'}
          </span>
        </div>
        ${isAdm ? `<a href="${SHEETS_EDIT_URL}" target="_blank" class="sidebar-sheets-link">🔗 Buka Google Sheets</a>` : ''}
      </div>
      <button class="btn btn-secondary btn-sm" style="width:100%" onclick="logout()">🚪 Log Keluar</button>
    `;
    // Show/hide admin-only elements on current page
    document.querySelectorAll('.admin-only').forEach(el => {
      el.style.display = isAdm ? '' : 'none';
    });
    document.querySelectorAll('.auth-only').forEach(el => {
      el.style.display = '';
    });
  } else {
    footerEl.innerHTML = `
      <button class="btn btn-accent btn-sm" style="width:100%" onclick="showLoginModal()">🔐 Log Masuk</button>
    `;
    document.querySelectorAll('.admin-only').forEach(el => { el.style.display = 'none'; });
    document.querySelectorAll('.auth-only').forEach(el => { el.style.display = 'none'; });
  }
}
