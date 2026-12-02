import React, { useState } from 'react';
import { 
  FolderTree, 
  Database, 
  Layers, 
  Copy, 
  Check, 
  ChevronRight, 
  FileCode2, 
  Terminal,
  Shield,
  Server
} from 'lucide-react';

export const ArchitectureViewer: React.FC = () => {
  const [copiedSql, setCopiedSql] = useState(false);
  const [activeTab, setActiveTab] = useState<'struktur' | 'diagram' | 'skema-sql'>('struktur');

  const sqlDdl = `-- ==============================================================
-- SKEMA BASIS DATA RESMI: SMK MARITIM NUSANTARA KUPANG
-- SESUAI DENGAN 55 KOLOM SHEET DATABASE DAPODIK & KEMARITIMAN
-- PROYEK: D:\\VibeCoding\\aplikasi-taruna-tailadmin
-- ==============================================================

CREATE TABLE IF NOT EXISTS buku_induk_taruna (
    id VARCHAR(36) PRIMARY KEY,
    nit VARCHAR(20),                             -- Nomor Induk Taruna (e.g. 2024.NKPI.001)
    nisn VARCHAR(10) UNIQUE NOT NULL,            -- NISN Dapodik (e.g. 0073327248)
    nama_lengkap VARCHAR(150) NOT NULL,          -- e.g. ADE PUTRA KORNELIUS TOTU
    nama_panggilan VARCHAR(50),
    jenis_kelamin VARCHAR(20) NOT NULL,          -- Laki-laki/Perempuan
    tempat_lahir VARCHAR(100) NOT NULL,          -- KUPANG, Sabu, Oesapa, Kefa, dll.
    tanggal_lahir DATE NOT NULL,
    agama VARCHAR(30) NOT NULL,                  -- Kristen, Katolik, Islam
    nik VARCHAR(16) NOT NULL,                    -- 16 Digit NIK KTP
    no_kk VARCHAR(16),
    no_akta_lahir VARCHAR(50),
    kewarganegaraan VARCHAR(10) DEFAULT 'WNI',
    status_anak VARCHAR(30),
    anak_ke INT,
    jml_saudara_kandung INT,
    jml_saudara_tiri INT,
    jml_saudara_angkat INT,
    bahasa_sehari_hari VARCHAR(50) DEFAULT 'Indonesia',
    alamat_jalan_dusun TEXT NOT NULL,            -- e.g. Jl. Rukun, Jl. Timor Raya
    rt VARCHAR(10),
    rw VARCHAR(10),
    desa_kelurahan VARCHAR(100) NOT NULL,        -- Kayu Putih, Noelbaki, Oesapa, dll.
    kecamatan VARCHAR(100) NOT NULL,             -- Kec. Oebobo, Kupang Tengah, Kelapa Lima
    kabupaten_kota VARCHAR(100) NOT NULL,        -- Kota Kupang, Kab. Kupang, TTU, Alor
    bertempat_tinggal_pada VARCHAR(50),          -- Orang Tua, Wali, Kos, Asrama
    keterangan_lainnya TEXT,
    alat_transportasi VARCHAR(100) NOT NULL,     -- Jalan kaki, Angkutan umum/bus/pete-pete, Ojek
    jarak_km NUMERIC(5,2),
    waktu_tempuh_menit INT,
    no_pkh VARCHAR(50),
    no_hp VARCHAR(25),                           -- No HP/WhatsApp Taruna
    email VARCHAR(100),
    tanggal_input DATE DEFAULT '2026-10-30',
    kelas VARCHAR(30) NOT NULL,                  -- e.g. 'XII NKPI'
    penerimaan VARCHAR(30) NOT NULL,             -- 'Pindahan'/'Baru'
    asal_sekolah VARCHAR(150),                   -- e.g. 'SMK Pelayaran Kupang'
    alamat_asal_sekolah TEXT,
    no_surat_mutasi VARCHAR(100),
    tanggal_diterima DATE NOT NULL,              -- e.g. '2024-09-04'
    rombel VARCHAR(10) DEFAULT '1',
    golongan_darah VARCHAR(5),                   -- 'A', 'B', 'AB', 'O'
    status_buta_warna VARCHAR(50) DEFAULT 'Normal',
    penyakit_pernah_diderita TEXT,
    kebutuhan_khusus VARCHAR(100),
    ijazah_smp VARCHAR(20) DEFAULT 'Belum',      -- 'Ada'/'Belum'
    tanggal_ijazah_smp DATE,
    kode_pos VARCHAR(10),                        -- e.g. 85111, 85361, 85228
    dusun VARCHAR(100),
    provinsi VARCHAR(100) DEFAULT 'Nusa Tenggara Timur',
    penerima_kip VARCHAR(10) DEFAULT 'Tidak',    -- 'Ya'/'Tidak'
    nomor_kip VARCHAR(50),                       -- e.g. RCJJRM, T3OVOZ, DMNO39
    bank VARCHAR(50),                            -- e.g. BANK BRI
    no_rekening VARCHAR(50),                     -- e.g. 467701005677502
    rekening_atas_nama VARCHAR(150),             -- e.g. AFIN BABY GIRI
    lingkar_kepala_cm NUMERIC(4,1),              -- Ukuran pet dinas taruna (e.g. 56 cm)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. TABEL ORANG TUA/WALI TARUNA
CREATE TABLE IF NOT EXISTS taruna_keluarga (
    id VARCHAR(36) PRIMARY KEY,
    taruna_id VARCHAR(36) NOT NULL REFERENCES buku_induk_taruna(id) ON DELETE CASCADE,
    hubungan VARCHAR(20) NOT NULL,               -- 'AYAH', 'IBU', 'WALI'
    nama VARCHAR(150) NOT NULL,
    nik VARCHAR(16),
    pekerjaan VARCHAR(100),
    penghasilan VARCHAR(50),
    alamat TEXT,
    no_telepon VARCHAR(20) NOT NULL,
    status_hidup BOOLEAN DEFAULT TRUE
);

-- 3. TABEL RIWAYAT PENDIDIKAN ASAL
CREATE TABLE IF NOT EXISTS taruna_pendidikan_asal (
    id VARCHAR(36) PRIMARY KEY,
    taruna_id VARCHAR(36) NOT NULL REFERENCES buku_induk_taruna(id) ON DELETE CASCADE,
    jenjang VARCHAR(20) NOT NULL,                -- 'SD', 'SMP', 'SMA/SMK'
    nama_institusi VARCHAR(150) NOT NULL,
    jurusan VARCHAR(50),
    tahun_lulus INT,
    nomor_ijazah VARCHAR(50),
    nilai_rata_rata NUMERIC(5,2)
);

-- 4. TABEL REKAM KESEHATAN & UJI KESAMAPTAAN JASMANI
CREATE TABLE IF NOT EXISTS taruna_rekam_medis_fisik (
    id VARCHAR(36) PRIMARY KEY,
    taruna_id VARCHAR(36) NOT NULL REFERENCES buku_induk_taruna(id) ON DELETE CASCADE,
    tanggal_pemeriksaan DATE NOT NULL,
    tinggi_badan_cm NUMERIC(5,1) NOT NULL,
    berat_badan_kg NUMERIC(5,1) NOT NULL,
    imt NUMERIC(4,1),
    tekanan_darah VARCHAR(20),
    visus_mata VARCHAR(50),
    buta_warna BOOLEAN DEFAULT FALSE,
    lari_12_menit_meter INT,
    pull_up INT,
    push_up INT,
    sit_up INT,
    shuttle_run_detik NUMERIC(4,2),
    renang_50m_mnt VARCHAR(20),
    predikat_jasmani VARCHAR(30),
    catatan_kesehatan TEXT
);

-- 5. TABEL REKAM KONDUITE (PRESTASI & DISIPLIN)
CREATE TABLE IF NOT EXISTS taruna_konduite (
    id VARCHAR(36) PRIMARY KEY,
    taruna_id VARCHAR(36) NOT NULL REFERENCES buku_induk_taruna(id) ON DELETE CASCADE,
    jenis_record VARCHAR(20) NOT NULL,           -- 'PENGHARGAAN'/'PELANGGARAN'
    kategori VARCHAR(50) NOT NULL,               -- 'DISIPLIN', 'AKADEMIK', 'JASMANI'
    poin INT NOT NULL,                           -- Positif reward, negatif sanksi
    deskripsi TEXT NOT NULL,
    tanggal_kejadian DATE NOT NULL,
    no_sk_surat VARCHAR(100),
    pejabat_pencatat VARCHAR(100)
);

-- INDEX UNTUK PERFORMA QUERY
CREATE INDEX IF NOT EXISTS idx_taruna_nit ON buku_induk_taruna(nit);
CREATE INDEX IF NOT EXISTS idx_taruna_korps ON buku_induk_taruna(korps);
CREATE INDEX IF NOT EXISTS idx_taruna_status ON buku_induk_taruna(status_taruna);
CREATE INDEX IF NOT EXISTS idx_taruna_angkatan ON buku_induk_taruna(angkatan);`;

  const handleCopySql = () => {
    navigator.clipboard.writeText(sqlDdl);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Dokumentasi Arsitektur TailAdmin React
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 font-mono">
            Target Repositori: D:\VibeCoding\aplikasi-taruna-tailadmin
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-semibold">
          <button
            onClick={() => setActiveTab('struktur')}
            className={`px-3 py-1.5 rounded-md transition-colors ${
              activeTab === 'struktur' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Pohon Folder TailAdmin
          </button>
          <button
            onClick={() => setActiveTab('diagram')}
            className={`px-3 py-1.5 rounded-md transition-colors ${
              activeTab === 'diagram' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Diagram Arsitektur
          </button>
          <button
            onClick={() => setActiveTab('skema-sql')}
            className={`px-3 py-1.5 rounded-md transition-colors ${
              activeTab === 'skema-sql' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Skema Database SQL
          </button>
        </div>
      </div>

      {/* Tab Content: Struktur File */}
      {activeTab === 'struktur' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-slate-950 text-slate-200 p-5 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800 leading-relaxed">
            <div className="text-slate-400 mb-3 pb-2 border-b border-slate-800 flex items-center justify-between">
              <span>STRUKTUR FILE MODULAR: APLIKASI-TARUNA-TAILADMIN</span>
              <span className="text-emerald-400">React 19 + TypeScript</span>
            </div>
            <pre className="text-indigo-300">
{`aplikasi-taruna-tailadmin/
├── public/                               # Berkas Statis Publik
│   ├── favicon.ico
│   └── images/logo/logo-akademi.svg
│
├── src/
│   ├── components/                       # Shared TailAdmin UI Components
│   │   ├── Breadcrumbs/Breadcrumb.tsx    # Jalur rekam navigasi
│   │   ├── Header/                       # Header, DarkModeSwitcher, Dropdowns
│   │   ├── Sidebar/                      # Menu Resimen, Buku Induk, Laporan
│   │   ├── Tables/HighDensityTable.tsx   # Tabel padat standar audit data
│   │   └── Modals/ModalWrapper.tsx       # Dialog konfirmasi & detail
│   │
│   ├── modules/                          # FEATURE MODULES (DOMAIN-DRIVEN)
│   │   └── buku-induk/                   # MODUL INTI: BUKU INDUK TARUNA
│   │       ├── components/
│   │       │   ├── TabBiodataDiri.tsx    # Form identitas & NIK
│   │       │   ├── TabKeluarga.tsx       # Data orang tua & wali darurat
│   │       │   ├── TabPendidikan.tsx     # Riwayat SMA/SMK & ijazah
│   │       │   ├── TabKesehatanFisik.tsx # Rekam medis & tes samapta
│   │       │   ├── TabKedinasanKorps.tsx # Korps, kompi, peleton, barak
│   │       │   ├── TabKonduitePrestasi.tsx# Poin reward & sanksi
│   │       │   └── LembarCetakFolio.tsx  # Format cetak lembar resmi A4/Folio
│   │       ├── forms/
│   │       │   └── FormTambahTaruna.tsx  # Registrasi siswa baru
│   │       ├── hooks/useBukuInduk.ts     # Data access hook
│   │       ├── types/bukuInduk.types.ts  # Tipe data TypeScript
│   │       └── pages/BukuIndukListPage.tsx# Halaman master
│   │
│   ├── context/
│   │   ├── AuthContext.tsx               # Sesi staf/pembina
│   │   └── ThemeContext.tsx              # Mode gelap/terang
│   │
│   ├── services/
│   │   ├── api.ts                        # Axios base client
│   │   └── tarunaService.ts              # Endpoint REST API CRUD
│   │
│   ├── utils/
│   │   ├── formatters.ts                 # Format NIT, NIK, tanggal dinas
│   │   └── printHelper.ts                # Ekspor PDF & print trigger
│   │
│   ├── App.tsx                           # Master Router & Layout
│   ├── index.css                         # Tailwind CSS v4 + Dark Variant
│   └── main.tsx                          # Vite React Entry Point
│
├── DOCS_ARSITEKTUR_TARUNA_TAILADMIN.md   # Berkas dokumentasi mandiri
├── package.json
├── tsconfig.json
└── vite.config.ts`}
            </pre>
          </div>

          <div className="space-y-4 text-xs">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                Keunggulan Pola Modular
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Modul Buku Induk diletakkan di dalam folder terisolasi <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-indigo-600 dark:text-indigo-400">src/modules/buku-induk/</code> sehingga tidak mencemari komponen bawaan TailAdmin.
              </p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span><strong>Mudah Diperluas:</strong> Modul lain seperti Presensi Apel, Nilai Akademik, dan Kesamaptaan tinggal dibuat di folder baru.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span><strong>Tipe Data Terpusat:</strong> Menghindari inkonsistensi kolom antar form input, tabel, dan cetakan folio.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span><strong>Siap Cetak Bersih:</strong> CSS print query otomatis menyembunyikan sidebar dan header saat lembar dicetak.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: Diagram Arsitektur */}
      {activeTab === 'diagram' && (
        <div className="bg-slate-950 text-slate-200 p-6 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800">
          <div className="text-indigo-400 font-bold mb-4 pb-2 border-b border-slate-800">
            DIAGRAM TINGKAT SISTEM (SYSTEM-LEVEL ARCHITECTURE)
          </div>
          <pre className="text-slate-300 leading-relaxed">
{`┌────────────────────────────────────────────────────────────────────────┐
│                   APLIKASI TARUNA TAILADMIN ARCHITECTURE               │
└────────────────────────────────────────────────────────────────────────┘

 [ LAYER 1: CLIENT FRONTEND (React 19 + TailAdmin + Tailwind CSS) ]
  │
  ├── Layout Provider (Sidebar Navigation + Top Bar + Dual-Theme Switcher)
  ├── Route Controller (React Router v6)
  │     ├── /dashboard           ──> Ringkasan Kekuatan Korps & Statistik Samapta
  │     ├── /buku-induk          ──> Tabel Data Padat Master Siswa
  │     ├── /buku-induk/:nit     ──> Lembar Detail 6-Tab Buku Induk
  │     ├── /buku-induk/tambah   ──> Formulir Registrasi Calon Siswa/Taruna
  │     └── /buku-induk/cetak    ──> Format Lembar Resmi Folio A4 Siap Cetak
  │
  ├── State Management (React Context/TanStack Query)
  │     ├── AuthContext          ──> Sesi Login Staf Pengasuhan/BAA
  │     ├── FilterState          ──> Filter Korps, Status, Angkatan
  │     └── Cache Layer          ──> Invalidation on Mutation
  │
  ▼
 [ LAYER 2: SERVICE & API INTEGRATION (Axios/Fetch API) ]
  │
  ├── GET    /api/taruna         ──> Ambil daftar taruna dengan pagination
  ├── GET    /api/taruna/:id     ──> Ambil lembar lengkap buku induk
  ├── POST   /api/taruna         ──> Registrasi taruna baru ke buku induk
  ├── PUT    /api/taruna/:id     ──> Perbarui data pribadi/orang tua/nilai
  ├── POST   /api/taruna/:id/poin──> Tambah rekam pelanggaran atau prestasi
  └── GET    /api/taruna/:id/pdf ──> Generator PDF Lembar Buku Induk
  │
  ▼
 [ LAYER 3: BACKEND ENGINE (Laravel/Express/Go/Supabase) ]
  │
  ├── Authentication & RBAC Middleware (Admin, Pengasuh, Dosen, Direktur)
  ├── Data Validation (Zod/Joi Schema)
  └── Audit Logging (Pencatatan siapa yang merubah buku induk)
  │
  ▼
 [ LAYER 4: DATABASE PERSISTENCE (PostgreSQL/MySQL) ]
  ├── buku_induk_taruna          ──> Data Pokok, NIK, NIT, Korps, Status
  ├── taruna_keluarga            ──> Data Ayah, Ibu, Wali, Kontak Darurat
  ├── taruna_pendidikan_asal     ──> Jenjang, Sekolah Asal, No. Ijazah
  ├── taruna_rekam_medis_fisik   ──> TB, BB, Tensi, Nilai Tes Samapta
  └── taruna_konduite            ──> Poin Reward & Sanksi Disiplin`}
          </pre>
        </div>
      )}

      {/* Tab Content: Skema SQL */}
      {activeTab === 'skema-sql' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="font-bold text-xs uppercase text-slate-800 dark:text-slate-200">
                Skema SQL DDL Relasional Resmi Buku Induk
              </h3>
              <p className="text-xs text-slate-500">
                Mendukung PostgreSQL 14+, MySQL 8+, atau Supabase.
              </p>
            </div>
            <button
              onClick={handleCopySql}
              className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow"
            >
              {copiedSql ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSql ? 'Tersalin ke Clipboard!' : 'Salin Skema SQL'}</span>
            </button>
          </div>

          <div className="bg-slate-950 text-slate-200 p-5 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800 max-h-[500px]">
            <pre className="text-emerald-300">{sqlDdl}</pre>
          </div>
        </div>
      )}
    </div>
  );
};
