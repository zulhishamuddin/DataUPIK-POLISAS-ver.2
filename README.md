# DataUPIK POLISAS

**Dashboard Pengurusan Data Penyelidikan, Inovasi & Komersial**
Unit Penyelidikan, Inovasi dan Komersial (UPIK) — Politeknik Sultan Haji Ahmad Shah (POLISAS)

---

## 🌐 Live Demo

> Publish di GitHub Pages: `https://<username>.github.io/<repo>/`

---

## 📋 Ciri-ciri Utama

- 📊 **Dashboard statistik** — 5 KPI cards + 4 charts auto-sync dari Google Sheets
- 🔬 **5 Modul data** — Penyelidikan, Inovasi, IP & Komersial, Geran, Aset Tak Ketara
- ➕ **Form tambah data** — Pensyarah & admin boleh input data tanpa akses terus ke Sheets
- ✏️ **Edit & Padam** — Admin sahaja
- 📁 **Upload dokumen** — Link Google Drive dalam setiap rekod
- 🔐 **Login sistem** — 2 tahap akses (Pensyarah & Admin)
- 🔄 **Auto-sync** — Data dikemaskini dari Google Sheets setiap 5 minit
- 📱 **Responsive** — Berfungsi di desktop dan mobile

---

## 🏗️ Teknologi

| Komponen | Teknologi | Kos |
|---|---|---|
| Data storage | Google Sheets | Percuma |
| Form API | Google Apps Script | Percuma |
| Dokumen | Google Drive | Percuma |
| Dashboard | HTML + CSS + JS (Vanilla) | Percuma |
| Charts | Chart.js v4 | Percuma |
| Export Excel | SheetJS | Percuma |
| Hosting | GitHub Pages | Percuma |

---

## 🚀 Cara Deploy ke GitHub Pages

1. **Fork atau upload** folder `DataUPIK POLISAS/` ke repository GitHub baru
2. Settings → Pages → Source: **Deploy from branch** → branch `main` → folder `/ (root)`
3. Klik **Save** — GitHub akan bina dan publish secara automatik
4. Akses di: `https://<username>.github.io/<repo-name>/`

---

## 🔑 Login

| ID | Password | Role |
|---|---|---|
| `polisas` | `polisas02` | Pensyarah |
| `admin` | `admin123` | Admin |

> ⚠️ Tukar password dalam Google Sheets (sheet: **Users**) untuk keselamatan.

---

## 📂 Struktur Fail

```
DataUPIK POLISAS/
├── index.html              ← Dashboard utama
├── penyelidikan.html       ← Modul Penyelidikan
├── inovasi.html            ← Modul Inovasi
├── ip-komersial.html       ← Modul IP & Komersial
├── geran.html              ← Modul Geran
├── aset.html               ← Modul Aset Tak Ketara
├── garis-panduan.html      ← Rujukan Garis Panduan
├── website.html            ← Laman Website
├── penyelaras.html         ← Penyelaras UPIK
├── upload-folder.html      ← Folder Upload Dokumen
├── css/
│   └── style.css           ← Stylesheet
└── js/
    ├── config.js           ← URL Google Sheets & konfigurasi
    ├── utils.js            ← Fungsi utiliti
    ├── auth.js             ← Sistem login
    └── components.js       ← Header, sidebar, modal
```

---

## ⚙️ Konfigurasi

Edit [`js/config.js`](js/config.js) untuk kemaskini:

```javascript
// URL Google Sheets CSV
const SHEET_BASE = 'https://docs.google.com/spreadsheets/d/e/...';

// URL Google Apps Script
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/...';
```

---

## 📡 Google Sheets Setup

1. Pastikan Google Sheets **"Published to web"** (File → Share → Publish to web → CSV)
2. Pastikan **"Anyone with the link can view"** dalam Share settings
3. Untuk form berfungsi, deploy **Google Apps Script** (lihat [`SETUP-APPS-SCRIPT.md`](SETUP-APPS-SCRIPT.md))

---

## 📞 Hubungi

Unit Penyelidikan, Inovasi dan Komersial (UPIK)  
Politeknik Sultan Haji Ahmad Shah (POLISAS)  
Email: abrashid@polisas.edu.my
