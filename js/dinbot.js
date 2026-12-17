// ============================================================
//  DataUPIK POLISAS — DinBot (dinbot.js)
//  Floating chat assistant — keyword matching + data search
// ============================================================

// ── FAQ Template — KEMASKINI KANDUNGAN DI BAWAH MENGIKUT KEPERLUAN ──
// Setiap item: { tags: [...kata kunci], jawapan: '...' }
// tags: jika soalan pengguna mengandungi MANA-MANA kata ini, jawapan ini akan dipapar.
// ─────────────────────────────────────────────────────────────────────
const DINBOT_FAQ = [

  // ── Maklumat Sistem ───────────────────────────────────────
  {
    tags: ['dataupik', 'sistem', 'tentang', 'apa', 'apakah', 'fungsi'],
    jawapan: 'DataUPIK POLISAS adalah sistem pengurusan data penyelidikan, inovasi dan komersial Unit UPIK (Unit Penyelidikan, Inovasi & Komersial) POLISAS. Sistem ini merekodkan pencapaian pensyarah dalam bidang penyelidikan, inovasi, IP, geran dan aset tak ketara.'
  },

  // ── Arahan: Tambah Data ───────────────────────────────────
  {
    tags: ['tambah', 'masukkan', 'input', 'baru', 'rekod baru', 'daftar'],
    jawapan: 'Cara tambah data:\n1. Pergi ke modul berkaitan (Penyelidikan / Inovasi / IP / Geran / Aset).\n2. Klik butang "➕ Tambah Data" di bahagian atas.\n3. Isi borang yang dipaparkan.\n4. Klik "💾 Simpan".\n\n⚠️ Hanya pengguna Admin sahaja boleh menambah data.'
  },

  // ── Arahan: Edit / Kemaskini Data ────────────────────────
  {
    tags: ['edit', 'ubah', 'kemaskini', 'betulkan', 'pinda', 'update'],
    jawapan: 'Cara edit data:\n1. Pergi ke modul berkaitan.\n2. Cari rekod yang ingin diedit.\n3. Klik butang ✏️ di sebelah kanan rekod.\n4. Kemaskini maklumat dalam borang.\n5. Klik "💾 Simpan".\n\n⚠️ Hanya Admin boleh mengedit data.'
  },

  // ── Arahan: Padam Data ────────────────────────────────────
  {
    tags: ['padam', 'delete', 'buang', 'hapus', 'remove'],
    jawapan: 'Cara padam data:\n1. Pergi ke modul berkaitan.\n2. Cari rekod yang ingin dipadam.\n3. Klik butang 🗑️ di sebelah kanan rekod.\n4. Sahkan pemadaman dalam kotak dialog.\n\n⚠️ Hanya Admin boleh memadam data. Pemadaman adalah kekal.'
  },

  // ── Arahan: Login ─────────────────────────────────────────
  {
    tags: ['login', 'log masuk', 'masuk', 'kata laluan', 'password', 'sign in'],
    jawapan: 'Cara log masuk:\n1. Klik butang "🔐 Log Masuk" di bahagian bawah sidebar kiri.\n2. Masukkan Login ID dan Kata Laluan anda.\n3. Klik "Log Masuk".\n\nJika lupa kata laluan, sila hubungi penyelaras UPIK untuk reset.'
  },

  // ── Arahan: Logout ────────────────────────────────────────
  {
    tags: ['logout', 'log keluar', 'keluar', 'sign out'],
    jawapan: 'Cara log keluar:\n1. Lihat bahagian bawah sidebar kiri.\n2. Klik butang "🚪 Log Keluar".\n\nSesi akan tamat secara automatik apabila tab pelayar ditutup.'
  },

  // ── Arahan: Upload Fail ───────────────────────────────────
  {
    tags: ['upload', 'fail', 'dokumen', 'pdf', 'google drive', 'folder', 'link'],
    jawapan: 'Cara upload dokumen:\n1. Pergi ke menu "📁 Folder Download" di sidebar.\n2. Klik "📂 Buka Folder" untuk kategori berkaitan.\n3. Log masuk Google dengan akaun POLISAS anda.\n4. Upload fail PDF ke dalam folder tersebut.\n5. Klik kanan fail → "Get link" → Copy link.\n6. Tampal link tersebut ke dalam borang Tambah/Edit Data.\n\n⚠️ Tetapkan permission fail kepada "Anyone with the link can view".'
  },

  // ── Arahan: Export Excel ──────────────────────────────────
  {
    tags: ['export', 'excel', 'download', 'muat turun', 'xlsx', 'cetak', 'print'],
    jawapan: 'Cara export data ke Excel:\n1. Pergi ke mana-mana halaman modul data atau Dashboard.\n2. Klik butang "📥 Export Excel" di bahagian atas.\n3. Fail Excel akan dimuat turun secara automatik.\n\nUntuk cetak, klik butang "🖨️ Print".'
  },

  // ── Arahan: Carian & Filter ───────────────────────────────
  {
    tags: ['cari', 'search', 'filter', 'tapis', 'susun', 'sort'],
    jawapan: 'Cara cari dan tapis data:\n1. Gunakan kotak carian 🔍 di bahagian atas jadual untuk carian teks bebas.\n2. Gunakan dropdown Filter (Tahun / Jabatan / Jenis) untuk tapis mengikut kategori.\n3. Tekan butang "🔄 Refresh" untuk muatkan data terkini dari server.'
  },

  // ── Modul: Penyelidikan ───────────────────────────────────
  {
    tags: ['penyelidikan', 'research', 'jurnal', 'proceeding', 'publication', 'penerbitan', 'paper'],
    jawapan: 'Modul Penyelidikan merekodkan data penyelidikan & penerbitan pensyarah termasuk jurnal, proceeding, buku dan artikel. Maklumat yang direkod: Penyelidik, Tajuk, Jenis Penerbitan, ISSN/ISBN, Level, Pencapaian, SDG dan dokumen sokongan.'
  },

  // ── Modul: Inovasi ────────────────────────────────────────
  {
    tags: ['inovasi', 'innovation', 'produk', 'pembangunan', 'prototype', 'consultancy'],
    jawapan: 'Modul Inovasi merekodkan projek inovasi & pembangunan produk oleh pensyarah. Maklumat yang direkod: Ketua Team, Ahli, Tajuk Inovasi, Jenis Inovasi, Nombor IP, Penganjur, Industri yang terlibat, Tahun dan dokumen sokongan.'
  },

  // ── Modul: IP & Komersial ─────────────────────────────────
  {
    tags: ['ip', 'komersial', 'paten', 'patent', 'trademark', 'harta intelek', 'myipo', 'copyright', 'industrial design'],
    jawapan: 'Modul IP & Komersial merekodkan pendaftaran Harta Intelek (IP) pensyarah termasuk paten, trademark, hak cipta dan reka bentuk perindustrian. Maklumat yang direkod: Nombor IP, Jenis IP, Tarikh Daftar MyIPO, Status Komersial dan dokumen sokongan.'
  },

  // ── Modul: Geran ──────────────────────────────────────────
  {
    tags: ['geran', 'grant', 'dana', 'pembiayaan', 'tawaran', 'projek penyelidikan', 'frgs', 'rags', 'prgs'],
    jawapan: 'Modul Geran merekodkan projek geran penyelidikan yang diperoleh pensyarah. Maklumat yang direkod: Ketua Projek, Tajuk Projek, Agensi/Syarikat, Jenis Geran, Nilai Geran, Status Komersial, Tempoh dan dokumen sokongan.'
  },

  // ── Modul: Aset Tak Ketara ────────────────────────────────
  {
    tags: ['aset', 'tak ketara', 'intangible', 'atk', 'pembekal', 'perekacipta', 'invois'],
    jawapan: 'Modul Aset Tak Ketara merekodkan aset tidak nyata POLISAS seperti perisian, paten yang dibeli dan hak cipta. Maklumat yang direkod: UID, Pembekal/Perekacipta, Tajuk Aset, Harga dan dokumen sokongan.'
  },

  // ── Hubungi / Bantuan ─────────────────────────────────────
  {
    tags: ['hubungi', 'contact', 'bantuan', 'help', 'masalah', 'problem', 'error', 'gagal', 'tidak boleh'],
    jawapan: 'Jika menghadapi masalah dengan sistem DataUPIK POLISAS, sila hubungi Penyelaras UPIK. Maklumat hubungan boleh didapati di halaman "👥 Penyelaras UPIK" dalam menu sidebar.'
  },

  // ── Lupa Kata Laluan ──────────────────────────────────────
  {
    tags: ['lupa', 'terlupa', 'reset', 'kata laluan baru'],
    jawapan: 'Jika lupa kata laluan, sila hubungi Penyelaras UPIK untuk reset kata laluan anda. Penyelaras UPIK akan mengemaskini kata laluan dalam sistem.'
  },

  // ── Siapa Admin ───────────────────────────────────────────
  {
    tags: ['admin', 'penyelaras', 'siapa', 'who', 'pengurus'],
    jawapan: 'Admin DataUPIK POLISAS adalah Penyelaras UPIK yang dilantik. Hanya Admin boleh menambah, mengedit dan memadam data. Untuk maklumat lanjut, lihat halaman "👥 Penyelaras UPIK" dalam menu sidebar.'
  },

  // ── Dashboard ─────────────────────────────────────────────
  {
    tags: ['dashboard', 'carta', 'chart', 'statistik', 'ringkasan', 'summary', 'kpi'],
    jawapan: 'Dashboard memaparkan ringkasan statistik semua modul data dalam bentuk kad KPI dan carta bar mengikut jabatan. Anda boleh tapis paparan mengikut Tahun, Jabatan, Level dan SDG menggunakan dropdown filter di bahagian atas.'
  },

];

// ── Data cache dari halaman semasa ───────────────────────────
let _botDataCache = null;

async function _getBotData() {
  if (_botDataCache) return _botDataCache;
  // Cuba ambil dari variable global halaman semasa
  if (typeof DATA !== 'undefined') {
    _botDataCache = DATA;
    return _botDataCache;
  }
  if (typeof allData !== 'undefined' && Array.isArray(allData)) {
    _botDataCache = { current: allData };
    return _botDataCache;
  }
  // Muatkan semua sheet
  try {
    const [r, i, ip, g, a] = await Promise.all([
      fetchSheet('research'), fetchSheet('innovation'),
      fetchSheet('ip'), fetchSheet('grant'), fetchSheet('aset')
    ]);
    _botDataCache = { research: r, innovation: i, ip, grant: g, aset: a };
  } catch {
    _botDataCache = { research: [], innovation: [], ip: [], grant: [], aset: [] };
  }
  return _botDataCache;
}

// ── Proses soalan dan jana jawapan ───────────────────────────
async function dinbotReply(input) {
  const q = input.toLowerCase().trim();
  if (!q) return 'Sila taip soalan anda. 😊';

  // 1. Salam / ucapan
  if (/^(hi|hello|hai|salam|selamat|apa khabar|assalamualaikum)/i.test(q)) {
    return 'Waalaikumsalam! 👋 Saya DinBot, pembantu DataUPIK POLISAS. Saya boleh membantu anda mencari maklumat data atau menjawab soalan tentang sistem ini. Apa yang boleh saya bantu?';
  }
  if (/terima kasih|thank|tq|thanks/i.test(q)) {
    return 'Sama-sama! 😊 Jika ada lagi soalan, saya sedia membantu.';
  }

  // 2. Semak data statistik
  const data = await _getBotData();
  const allRows = [
    ...(data.research   || []),
    ...(data.innovation || []),
    ...(data.ip         || []),
    ...(data.grant      || []),
    ...(data.aset       || []),
    ...(data.current    || []),
  ];

  // Soalan: jumlah / berapa rekod
  const jumlahMatch = q.match(/(berapa|jumlah|bilangan|total|count|banyak)/);
  if (jumlahMatch) {
    const yr = _extractYear(q);
    if (/penyelidikan|research/.test(q)) {
      const rows = _filterRows(data.research || [], yr);
      return `📊 Jumlah rekod **Penyelidikan**${yr?' tahun '+yr:''}: **${rows.length} rekod**`;
    }
    if (/inovasi|innovation/.test(q)) {
      const rows = _filterRows(data.innovation || [], yr);
      return `📊 Jumlah rekod **Inovasi**${yr?' tahun '+yr:''}: **${rows.length} rekod**`;
    }
    if (/\bip\b|komersial|paten/.test(q)) {
      const rows = _filterRows(data.ip || [], yr);
      return `📊 Jumlah rekod **IP & Komersial**${yr?' tahun '+yr:''}: **${rows.length} rekod**`;
    }
    if (/geran|grant/.test(q)) {
      const rows = _filterRows(data.grant || [], yr);
      return `📊 Jumlah rekod **Geran**${yr?' tahun '+yr:''}: **${rows.length} rekod**`;
    }
    if (/aset|atk/.test(q)) {
      const rows = _filterRows(data.aset || [], yr);
      return `📊 Jumlah rekod **Aset Tak Ketara**${yr?' tahun '+yr:''}: **${rows.length} rekod**`;
    }
    // Jumlah semua
    const yr2 = _extractYear(q);
    const total = (data.research||[]).length + (data.innovation||[]).length +
                  (data.ip||[]).length + (data.grant||[]).length + (data.aset||[]).length;
    if (total > 0) {
      return `📊 **Ringkasan Data DataUPIK POLISAS**${yr2?' ('+yr2+')':''}:\n` +
        `🔬 Penyelidikan: **${_filterRows(data.research||[],yr2).length}** rekod\n` +
        `💡 Inovasi: **${_filterRows(data.innovation||[],yr2).length}** rekod\n` +
        `⚖️ IP & Komersial: **${_filterRows(data.ip||[],yr2).length}** rekod\n` +
        `💰 Geran: **${_filterRows(data.grant||[],yr2).length}** rekod\n` +
        `🏛️ Aset Tak Ketara: **${_filterRows(data.aset||[],yr2).length}** rekod`;
    }
  }

  // Soalan: cari nama / tajuk
  const cariMatch = q.match(/cari|nama|tajuk|senarai|list|tunjuk|papar/);
  if (cariMatch) {
    const keyword = q.replace(/cari|nama|tajuk|senarai|list|tunjuk|papar|data|rekod/g, '').trim();
    if (keyword.length >= 3) {
      const found = allRows.filter(r => JSON.stringify(r).toLowerCase().includes(keyword));
      if (found.length > 0) {
        const preview = found.slice(0, 5).map(r => {
          const nama = r['Researcher Leader'] || r['Team Leader'] || r['Nama Pembekal/Perekacipta'] || '';
          const tajuk = r['Title (Research & Innovation)'] || r['Title Development / Innovation'] ||
                        r['Title Project'] || r['Tajuk'] || '';
          const uid = r['UID'] || '';
          return `• ${uid} — ${nama || tajuk}`;
        }).join('\n');
        return `🔍 Ditemui **${found.length} rekod** mengandungi "${keyword}":\n${preview}${found.length>5?'\n...dan '+(found.length-5)+' lagi.':''}`;
      } else {
        return `🔍 Tiada rekod ditemui mengandungi "${keyword}". Cuba kata kunci lain atau gunakan carian dalam modul berkaitan.`;
      }
    }
  }

  // Soalan: mengikut jabatan
  const deptMatch = q.match(/jabatan|department|dept|jke|jkb|jka|jkm|jkp|jbb/i);
  if (deptMatch) {
    const deptKw = deptMatch[0].toUpperCase();
    const rows = allRows.filter(r => (r['Department']||'').toUpperCase().includes(deptKw));
    if (rows.length > 0) {
      return `🏢 Ditemui **${rows.length} rekod** untuk jabatan **"${deptKw}"** dalam semua modul.`;
    }
  }

  // Soalan: mengikut tahun
  const tahunOnly = _extractYear(q);
  if (tahunOnly && !/berapa|jumlah/.test(q)) {
    const rows = allRows.filter(r => (r['Year']||r['Tahun']||'') === tahunOnly);
    if (rows.length > 0) {
      return `📅 Ditemui **${rows.length} rekod** untuk tahun **${tahunOnly}** dalam semua modul.`;
    } else {
      return `📅 Tiada rekod ditemui untuk tahun **${tahunOnly}**.`;
    }
  }

  // 3. Padankan FAQ
  const faqMatch = _matchFaq(q);
  if (faqMatch) return faqMatch;

  // 4. Jawapan lalai
  return 'Maaf, saya tidak faham soalan tersebut. 🤔\n\nCuba tanya seperti:\n• "berapa rekod penyelidikan 2024?"\n• "cari mohd hafiz"\n• "cara tambah data"\n• "apa itu geran"\n\nAtau taip **"bantuan"** untuk maklumat lanjut.';
}

function _extractYear(text) {
  const m = text.match(/\b(20\d{2})\b/);
  return m ? m[1] : null;
}

function _filterRows(rows, year) {
  if (!year) return rows;
  return rows.filter(r => (r['Year'] || r['Tahun'] || '') === year);
}

function _matchFaq(q) {
  for (const item of DINBOT_FAQ) {
    if (item.tags.some(tag => q.includes(tag.toLowerCase()))) {
      return item.jawapan;
    }
  }
  return null;
}

// ── Render HTML DinBot ────────────────────────────────────────
function renderDinBot() {
  if (document.getElementById('dinbot-wrapper')) return;
  const el = document.createElement('div');
  el.id = 'dinbot-wrapper';
  el.innerHTML = `
    <!-- Floating Button -->
    <button id="dinbot-fab" onclick="dinbotToggle()" title="DinBot — Pembantu DataUPIK" aria-label="Buka DinBot">
      <span id="dinbot-fab-icon">🤖</span>
    </button>

    <!-- Chat Window -->
    <div id="dinbot-window" role="dialog" aria-label="DinBot Chat">
      <div id="dinbot-header">
        <div id="dinbot-header-left">
          <span>🤖</span>
          <div>
            <div id="dinbot-title">DinBot</div>
            <div id="dinbot-status">Pembantu DataUPIK POLISAS</div>
          </div>
        </div>
        <button id="dinbot-close" onclick="dinbotToggle()" title="Tutup">✕</button>
      </div>
      <div id="dinbot-messages"></div>
      <div id="dinbot-input-area">
        <input type="text" id="dinbot-input" placeholder="Taip soalan anda..."
          onkeydown="if(event.key==='Enter')dinbotSend()" maxlength="200" autocomplete="off">
        <button id="dinbot-send" onclick="dinbotSend()">➤</button>
      </div>
    </div>
  `;
  document.body.appendChild(el);
  // Papar mesej alu-aluan
  dinbotAddMsg('bot', 'Assalamualaikum! 👋 Saya **DinBot**, pembantu DataUPIK POLISAS.\n\nSaya boleh membantu anda:\n• Semak statistik & cari data\n• Arahan cara guna sistem\n• Maklumat modul data\n\nTaip soalan anda atau taip **"bantuan"** untuk contoh soalan.');
}

// ── Toggle buka/tutup window ──────────────────────────────────
function dinbotToggle() {
  const win = document.getElementById('dinbot-window');
  const fab = document.getElementById('dinbot-fab');
  const isOpen = win.classList.contains('open');
  win.classList.toggle('open');
  fab.classList.toggle('active');
  if (!isOpen) {
    setTimeout(() => document.getElementById('dinbot-input')?.focus(), 150);
  }
}

// ── Hantar mesej ──────────────────────────────────────────────
async function dinbotSend() {
  const input = document.getElementById('dinbot-input');
  const text = (input?.value || '').trim();
  if (!text) return;
  input.value = '';
  document.getElementById('dinbot-send').disabled = true;

  dinbotAddMsg('user', text);
  dinbotAddTyping();

  try {
    const reply = await dinbotReply(text);
    dinbotRemoveTyping();
    dinbotAddMsg('bot', reply);
  } catch {
    dinbotRemoveTyping();
    dinbotAddMsg('bot', 'Maaf, berlaku ralat. Sila cuba lagi. 🙏');
  }
  document.getElementById('dinbot-send').disabled = false;
}

// ── Tambah mesej ke chat ──────────────────────────────────────
function dinbotAddMsg(role, text) {
  const container = document.getElementById('dinbot-messages');
  if (!container) return;
  const div = document.createElement('div');
  div.className = `dinbot-msg dinbot-msg-${role}`;
  // Format teks: **bold**, baris baru
  const formatted = text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
  div.innerHTML = `<div class="dinbot-bubble">${formatted}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// ── Typing indicator ──────────────────────────────────────────
function dinbotAddTyping() {
  const container = document.getElementById('dinbot-messages');
  if (!container) return;
  const div = document.createElement('div');
  div.className = 'dinbot-msg dinbot-msg-bot';
  div.id = 'dinbot-typing';
  div.innerHTML = '<div class="dinbot-bubble dinbot-typing"><span></span><span></span><span></span></div>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function dinbotRemoveTyping() {
  document.getElementById('dinbot-typing')?.remove();
}
