// ============================================================
//  DataUPIK POLISAS — Utiliti Umum (utils.js)
// ============================================================

// ── Parse CSV teks penuh — kendalikan quoted multiline fields ──
// Scan char-by-char supaya newline dalam quoted field tidak
// memotong rekod kepada baris berasingan.
function parseCSV(text) {
  // Normalise line endings
  const src = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const rows = [];
  let row = [];
  let field = '';
  let inQ = false;
  let i = 0;

  while (i < src.length) {
    const ch = src[i];
    if (ch === '"') {
      if (inQ && src[i + 1] === '"') { field += '"'; i += 2; continue; } // escaped quote
      inQ = !inQ;
      i++; continue;
    }
    if (ch === ',' && !inQ) { row.push(field); field = ''; i++; continue; }
    if (ch === '\n' && !inQ) {
      row.push(field); field = '';
      rows.push(row); row = [];
      i++; continue;
    }
    field += ch; i++;
  }
  // flush last field/row
  row.push(field);
  if (row.some(v => v.trim() !== '')) rows.push(row);

  if (rows.length < 2) return [];
  const headers = rows[0].map(h => h.trim());
  return rows.slice(1).map(cols => {
    const obj = {};
    headers.forEach((h, idx) => {
      const v = (cols[idx] !== undefined) ? cols[idx].trim() : '';
      obj[h] = (v === '' || v === '""') ? NULL_VAL : v;
    });
    return obj;
  }).filter(row => Object.values(row).some(v => v !== NULL_VAL));
}

// ── parseCsvLine masih ada untuk keserasian ───────────────────
function parseCsvLine(line) {
  const row = [];
  let field = '', inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') { field += '"'; i++; }
      else inQ = !inQ;
    } else if (ch === ',' && !inQ) { row.push(field); field = ''; }
    else field += ch;
  }
  row.push(field);
  return row;
}

// ── Fetch satu sheet dan parse sebagai CSV ────────────────────
async function fetchSheet(sheetKey) {
  const url = SHEET_URLS[sheetKey];
  if (!url) throw new Error('Sheet key tidak wujud: ' + sheetKey);
  const res = await fetch(url);
  if (!res.ok) throw new Error('Gagal fetch: ' + sheetKey + ' (HTTP ' + res.status + ')');
  const text = await res.text();
  return parseCSV(text);
}

// ── Format nilai — pastikan null ditunjukkan elok ─────────────
function fmtVal(v) {
  if (v === undefined || v === null || v === '' || v === NULL_VAL) return '<span class="td-muted">—</span>';
  return escHtml(String(v));
}

// ── Escape HTML ───────────────────────────────────────────────
function escHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Format RM ─────────────────────────────────────────────────
function fmtRm(v) {
  if (!v || v === NULL_VAL || v === '0') return '<span class="td-muted">—</span>';
  const n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
  if (isNaN(n)) return escHtml(v);
  return 'RM ' + n.toLocaleString('ms-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ── Format Tarikh ─────────────────────────────────────────────
function fmtDate(d) {
  if (!d || d === NULL_VAL) return '<span class="td-muted">—</span>';
  return escHtml(String(d).split('T')[0]);
}

// ── Badge Level ───────────────────────────────────────────────
function levelBadge(v) {
  if (!v || v === NULL_VAL) return '<span class="td-muted">—</span>';
  const map = { 'International': 'badge-intl', 'National': 'badge-natl', 'Institution': 'badge-inst' };
  const cls = map[v] || 'badge-inst';
  return `<span class="badge ${cls}">${escHtml(v)}</span>`;
}

// ── Badge Achievement ─────────────────────────────────────────
function achievementBadge(v) {
  if (!v || v === NULL_VAL) return '<span class="td-muted">—</span>';
  const lv = v.toLowerCase();
  let cls = 'badge-inst';
  if (lv.includes('gold'))    cls = 'badge-gold';
  if (lv.includes('silver'))  cls = 'badge-silver';
  if (lv.includes('bronze'))  cls = 'badge-bronze';
  return `<span class="badge ${cls}">${escHtml(v)}</span>`;
}

// ── Badge Yes/No ──────────────────────────────────────────────
function yesnoBadge(v) {
  if (!v || v === NULL_VAL) return '<span class="td-muted">—</span>';
  const t = String(v).toLowerCase();
  if (t === 'yes' || t === 'ya' || t === 'true' || t === '1')
    return '<span class="badge badge-yes">Ya</span>';
  if (t === 'no' || t === 'tidak' || t === 'false' || t === '0')
    return '<span class="badge badge-no">Tidak</span>';
  return escHtml(v);
}

// ── SDG Tags ──────────────────────────────────────────────────
function sdgTags(v) {
  if (!v || v === NULL_VAL) return '<span class="td-muted">—</span>';
  return v.split(/[,;]/).map(s => s.trim()).filter(Boolean)
    .map(s => `<span class="sdg-tag">${escHtml(s)}</span>`).join(' ');
}

// ── Doc link butang ───────────────────────────────────────────
function docBtn(label, url, icon = '📄') {
  if (!url || url === NULL_VAL) return '';
  return `<button class="btn btn-xs btn-secondary" title="${escHtml(label)}"
    onclick="requireAuth(()=>window.open('${escHtml(url)}','_blank'))">${icon}</button>`;
}

// ── Toast notification ────────────────────────────────────────
function showToast(msg, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.textContent = msg;
  container.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

// ── Paginator class ───────────────────────────────────────────
class Paginator {
  constructor({ data = [], pageSize = 15, renderFn, tbodyId, infoId, paginationId }) {
    this.all         = data;
    this.filtered    = data;
    this.pageSize    = pageSize;
    this.page        = 1;
    this.renderFn    = renderFn;
    this.tbodyId     = tbodyId;
    this.infoId      = infoId;
    this.paginationId= paginationId;
    // Register globally for pagination button callbacks
    window['__pag_' + tbodyId] = this;
  }
  setData(data) { this.all = data; this.filtered = data; this.page = 1; this.render(); }
  filter(fn)    { this.filtered = this.all.filter(fn); this.page = 1; this.render(); }
  render() {
    const total  = this.filtered.length;
    const pages  = Math.max(1, Math.ceil(total / this.pageSize));
    if (this.page > pages) this.page = pages;
    const start  = (this.page - 1) * this.pageSize;
    const slice  = this.filtered.slice(start, start + this.pageSize);

    const tbody  = document.getElementById(this.tbodyId);
    if (tbody) tbody.innerHTML = total === 0
      ? '<tr><td colspan="99" class="empty-cell">Tiada rekod ditemui.</td></tr>'
      : this.renderFn(slice);

    const info = document.getElementById(this.infoId);
    if (info) info.textContent = total === 0 ? 'Tiada rekod'
      : `Menunjukkan ${start + 1}–${Math.min(start + this.pageSize, total)} daripada ${total} rekod`;

    const pg = document.getElementById(this.paginationId);
    if (!pg) return;
    let html = `<div class="pagination-btns">`;
    html += `<button class="page-btn" onclick="window['__pag_${this.tbodyId}'].prev()" ${this.page===1?'disabled':''}>‹</button>`;
    const maxBtns = 5, s = Math.max(1, this.page - 2);
    const e = Math.min(pages, s + maxBtns - 1);
    for (let i = s; i <= e; i++)
      html += `<button class="page-btn ${i===this.page?'active':''}" onclick="window['__pag_${this.tbodyId}'].goTo(${i})">${i}</button>`;
    html += `<button class="page-btn" onclick="window['__pag_${this.tbodyId}'].next()" ${this.page>=pages?'disabled':''}>›</button>`;
    html += `</div>`;
    pg.innerHTML = html;
  }
  prev()    { if (this.page > 1) { this.page--; this.render(); } }
  next()    { const p = Math.ceil(this.filtered.length / this.pageSize) || 1; if (this.page < p) { this.page++; this.render(); } }
  goTo(n)   { this.page = n; this.render(); }
}

// ── Export ke Excel (SheetJS) ─────────────────────────────────
function exportExcel(data, filename) {
  if (!window.XLSX) { showToast('SheetJS belum dimuatkan.', 'error'); return; }
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Data');
  XLSX.writeFile(wb, filename + '.xlsx');
  showToast('Excel berjaya diexport!', 'success');
}

// ── Populate select filter dari data ─────────────────────────
function populateFilter(selectId, values, defaultLabel) {
  const el = document.getElementById(selectId);
  if (!el) return;
  const unique = [...new Set(values.filter(v => v && v !== NULL_VAL))].sort();
  el.innerHTML = `<option value="">${defaultLabel}</option>` +
    unique.map(v => `<option value="${escHtml(v)}">${escHtml(v)}</option>`).join('');
}

// ── Hantar data ke Apps Script ────────────────────────────────
async function callAppsScript(payload) {
  try {
    // Google Apps Script Web App kadang redirect POST → guna no-cors untuk elak CORS block
    // Strategi: Cuba fetch biasa dahulu, jika gagal cuba URL-encoded fallback
    const bodyStr = JSON.stringify(payload);

    // Cuba 1: POST dengan Content-Type text/plain (Apps Script baca e.postData.contents)
    const res = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: bodyStr,
      redirect: 'follow',
    });

    const text = await res.text();
    // Strip Google's JSONP wrapper jika ada: )]}'\n
    const clean = text.replace(/^\)\]\}'\n/, '').replace(/^\)\]\}'/, '').trim();
    try {
      const parsed = JSON.parse(clean);
      return parsed;
    } catch {
      // Jika response bukan JSON tapi status OK, mungkin redirect page — cuba GET dengan query param
      if (res.ok || res.redirected) {
        const getRes = await fetch(APPS_SCRIPT_URL + '?payload=' + encodeURIComponent(bodyStr));
        const getText = await getRes.text();
        const getClean = getText.replace(/^\)\]\}'\n/, '').trim();
        try { return JSON.parse(getClean); }
        catch { return { result: 'error', message: 'Response tidak sah: ' + clean.slice(0, 150) }; }
      }
      return { result: 'error', message: 'Response tidak sah dari server: ' + clean.slice(0, 150) };
    }
  } catch (err) {
    return { result: 'error', message: 'Ralat rangkaian: ' + err.message };
  }
}
