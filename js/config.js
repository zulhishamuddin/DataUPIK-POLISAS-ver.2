// ============================================================
//  DataUPIK POLISAS — Konfigurasi Pusat
//  Semua URL, kunci, dan tetapan dikumpulkan di sini
// ============================================================

// ── Google Sheets Published CSV Base URL ────────────────────
const SHEET_BASE = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSNMoGWuUj63ZGGKs90z0QSDSnvwIMQtsY8460bwd3dgFVvspFoy-309Kdronazyq3ztSg7gaVaCD_C/pub';

// ── URL untuk setiap sheet (menggunakan GID yang tepat) ──────
const SHEET_URLS = {
  users:        SHEET_BASE + '?gid=315638049&single=true&output=csv',
  uploadFolder: SHEET_BASE + '?gid=1893947278&single=true&output=csv',
  panduan:      SHEET_BASE + '?gid=1779381867&single=true&output=csv',
  website:      SHEET_BASE + '?gid=1614036605&single=true&output=csv',
  penyelaras:   SHEET_BASE + '?gid=1717595195&single=true&output=csv',
  aset:         SHEET_BASE + '?gid=1348336382&single=true&output=csv',
  research:     SHEET_BASE + '?gid=1420826570&single=true&output=csv',
  innovation:   SHEET_BASE + '?gid=1075449616&single=true&output=csv',
  ip:           SHEET_BASE + '?gid=1892239167&single=true&output=csv',
  grant:        SHEET_BASE + '?gid=1520160620&single=true&output=csv',
};

// ── Google Apps Script Web App URL ──────────────────────────
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzEXdeg9GznVYutPwJ8vjAmHqQLFkgOY57OxWHmkWtwJN7v1Pcb1jmlRgTF3hhqvpuQ3g/exec';

// ── Google Drive Upload Folders ──────────────────────────────
const DRIVE_FOLDERS = {
  research:   { label: 'Data Penyelidikan',       url: 'https://drive.google.com/drive/folders/1qVR_U5nrpGLkynk9IuhpXGgYiSNI1dPp' },
  innovation: { label: 'Data Inovasi',            url: 'https://drive.google.com/drive/folders/13KQ8xhqZdwVxj59TFFzblYGW2eNgN1IP' },
  ip:         { label: 'Data IP & Komersial',     url: 'https://drive.google.com/drive/folders/1lW1bUwZIFVEpYwsY7uBUC_T9hEJvyhsh' },
  grant:      { label: 'Data Geran',              url: 'https://drive.google.com/drive/folders/1OBq6qKko2TDqtmitrdWLo8H_U3ZetGKV' },
  aset:       { label: 'Data Aset Tak Ketara',    url: 'https://drive.google.com/drive/folders/1gKV30SDXsXso5z7TYjkiSkbIILOtuidM' },
};

// ── Google Sheets direct edit URL (admin sahaja) ─────────────
const SHEETS_EDIT_URL = 'https://docs.google.com/spreadsheets/d/1PgNFim17lnSunrbeNbDTvHudCD3oj6-g7Y70mx35CmA/edit';

// ── Senarai Jabatan ──────────────────────────────────────────
const JABATAN_LIST = [
  { kod: 'JKA',  nama: 'Jabatan Kejuruteraan Awam' },
  { kod: 'JKE',  nama: 'Jabatan Kejuruteraan Elektrik' },
  { kod: 'JKM',  nama: 'Jabatan Kejuruteraan Mekanikal' },
  { kod: 'JTM',  nama: 'Jabatan Teknologi Makanan' },
  { kod: 'JP',   nama: 'Jabatan Perdagangan' },
  { kod: 'JPA',  nama: 'Jabatan Pengajian Am' },
  { kod: 'JMSK', nama: 'Jabatan Matematik, Sains dan Komputer' },
];

// ── Senarai Level ────────────────────────────────────────────
const LEVEL_LIST = ['International', 'National', 'Institution'];

// ── Senarai SDG ──────────────────────────────────────────────
const SDG_LIST = [
  'SDG 1 - No Poverty', 'SDG 2 - Zero Hunger', 'SDG 3 - Good Health and Well-being',
  'SDG 4 - Quality Education', 'SDG 5 - Gender Equality', 'SDG 6 - Clean Water and Sanitation',
  'SDG 7 - Affordable and Clean Energy', 'SDG 8 - Decent Work and Economic Growth',
  'SDG 9 - Industry, Innovation and Infrastructure', 'SDG 10 - Reduced Inequalities',
  'SDG 11 - Sustainable Cities and Communities', 'SDG 12 - Responsible Consumption and Production',
  'SDG 13 - Climate Action', 'SDG 14 - Life Below Water', 'SDG 15 - Life on Land',
  'SDG 16 - Peace, Justice and Strong Institutions', 'SDG 17 - Partnerships for the Goals',
];

// ── Auto-refresh interval (ms) ───────────────────────────────
const REFRESH_INTERVAL = 5 * 60 * 1000; // 5 minit

// ── Null placeholder untuk sel kosong ───────────────────────
const NULL_VAL = 'null';
