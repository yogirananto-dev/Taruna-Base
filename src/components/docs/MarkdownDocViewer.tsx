import React, { useState } from 'react';
import { FileText, Copy, Check, Download } from 'lucide-react';

export const MarkdownDocViewer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const markdownContent = `# DOKUMENTASI ARSITEKTUR & PANDUAN PENGEMBANGAN
## Proyek: Aplikasi Taruna TailAdmin (Buku Induk Taruna Digital)
**Lokasi Direktori Lokal**: \`D:\\VibeCoding\\aplikasi-taruna-tailadmin\`  
**Stack Teknologi**: React 19 + TypeScript + Vite + Tailwind CSS + Lucide Icons + TanStack Query/Express/PostgreSQL  
**Basis Desain**: TailAdmin React Admin Dashboard Template

---

## 1. PENDAHULUAN & TUJUAN SISTEM

### 1.1 Latar Belakang
Pada lembaga pendidikan kedinasan, semi-militer, dan akademi maritim/penerbangan/kepolisian/pamong praja, **Buku Induk Taruna** adalah dokumen legalitas dan catatan seumur hidup (lifetime record) paling penting bagi setiap taruna. Buku Induk mencatat riwayat lengkap sejak pendaftaran, seleksi, penetapan Nomor Induk Taruna (NIT), riwayat jasmani dan kesehatan, catatan disiplin/konduite, riwayat keluarga, sampai yudisium kelulusan atau mutasi.

### 1.2 Tujuan Aplikasi
\`aplikasi-taruna-tailadmin\` dirancang untuk memodernisasi tata kelola administrasi ini dengan:
1. **Pusat Master Data Terpadu**: Meniadakan duplikasi data taruna antar seksi (Pendidikan, Pengasuhan, Kesehatan, dan Koperasi/Resimen).
2. **Kepatuhan Format Buku Induk Resmi**: Mendukung pencetakan lembar Buku Induk berstandar dinas (Format Folio/A4) lengkap dengan pas foto dinas resmi dan tanda tangan basah pimpinan.
3. **Arsitektur Modular TailAdmin**: Memanfaatkan komponen antarmuka siap pakai khas TailAdmin yang cepat, responsif, dan mudah dimaintain.

---

## 2. STRUKTUR DIREKTORI PROYEK (TAILADMIN REACT)

Berikut adalah struktur folder yang direkomendasikan untuk diterapkan di direktori \`D:\\VibeCoding\\aplikasi-taruna-tailadmin\`:

\`\`\`
aplikasi-taruna-tailadmin/
├── public/                               # Berkas statis publik
│   ├── favicon.ico
│   ├── images/
│   │   ├── logo/
│   │   │   ├── logo-akademi.svg          # Logo resmi akademi/institusi
│   │   │   └── logo-taruna-dark.svg
│   │   └── taruna/                       # Pas foto taruna statis/placeholder
│   └── templates/
│       └── format-buku-induk.pdf
├── src/
│   ├── assets/                           # Font, icon SVG internal
│   ├── components/                       # Shared atomic UI components (TailAdmin)
│   │   ├── Breadcrumbs/
│   │   │   └── Breadcrumb.tsx
│   │   ├── Cards/
│   │   │   ├── StatCard.tsx
│   │   │   └── DataSummaryCard.tsx
│   │   ├── Header/
│   │   │   ├── DropdownNotification.tsx
│   │   │   ├── DropdownUser.tsx
│   │   │   ├── Header.tsx                # Bar navigasi atas
│   │   │   └── DarkModeSwitcher.tsx      # Toggle mode gelap/terang
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.tsx               # Navigasi kiri terkelompok
│   │   │   └── SidebarItem.tsx
│   │   ├── Tables/
│   │   │   ├── HighDensityTable.tsx      # Tabel data padat untuk buku induk
│   │   │   └── Pagination.tsx
│   │   └── Forms/
│   │       ├── InputField.tsx
│   │       ├── SelectField.tsx
│   │       └── DatePickerField.tsx
│   ├── modules/                          # Fitur modul terisolasi (Domain-driven)
│   │   └── buku-induk/                   # MODUL INTI: BUKU INDUK TARUNA
│   │       ├── components/
│   │       │   ├── TabBiodataDiri.tsx    # Formulir & tampilan biodata pribadi
│   │       │   ├── TabKeluarga.tsx       # Data orang tua/wali & kontak darurat
│   │       │   ├── TabPendidikan.tsx     # Riwayat sekolah asal & nilai rapor/UN
│   │       │   ├── TabKesehatanFisik.tsx # TB/BB, tensi, hasil kesamaptaan jasmani
│   │       │   ├── TabKedinasanKorps.tsx # Batalyon, kompi, peleton, pangkat
│   │       │   ├── TabKonduitePrestasi.tsx # Catatan pelanggaran, disiplin, reward
│   │       │   ├── LembarCetakFolio.tsx  # Layout cetak resmi lembar buku induk A4
│   │       │   └── StatusBadgeTaruna.tsx # Status: Aktif, Cuti, Sakit, DO, Lulus
│   │       ├── forms/
│   │       │   ├── FormTambahTaruna.tsx  # Wizard pendaftaran taruna baru
│   │       │   └── FormUbahTaruna.tsx
│   │       ├── hooks/
│   │       │   ├── useBukuInduk.ts       # Hook fetching & manipulasi data taruna
│   │       │   └── useFilterTaruna.ts    # Filter korps, angkatan, status
│   │       ├── types/
│   │       │   └── bukuInduk.types.ts    # Tipe data TypeScript Buku Induk
│   │       └── pages/
│   │           ├── BukuIndukListPage.tsx # Halaman daftar & tabel master
│   │           ├── BukuIndukDetailPage.tsx # Halaman detail 6-tab per taruna
│   │           └── BukuIndukCetakPage.tsx # Halaman siap cetak
│   ├── context/                          # State global React Context
│   │   ├── AuthContext.tsx               # Sesi staf/pembina
│   │   └── ThemeContext.tsx              # Mode gelap/terang
│   ├── hooks/                            # Custom utility hooks
│   │   ├── useLocalStorage.ts
│   │   └── useColorMode.ts
│   ├── services/                         # Komunikasi API Backend
│   │   ├── api.ts                        # Axios instance konfigurasi
│   │   └── tarunaService.ts              # Endpoint CRUD taruna & ekspor data
│   ├── types/                            # Shared types
│   │   └── user.types.ts
│   ├── utils/                            # Helper format tanggal, NIT, angka
│   │   ├── formatters.ts
│   │   └── printHelper.ts
│   ├── App.tsx                           # Root router & layout wrapper
│   ├── index.css                         # Tailwind CSS v4 entry
│   └── main.tsx                          # App initialization
├── .env.example                          # Contoh variabel lingkungan
├── index.html                            # Dokumen HTML utama
├── package.json                          # Dependensi NPM
├── tsconfig.json                         # Konfigurasi TypeScript
└── vite.config.ts                        # Konfigurasi bundler Vite
\`\`\`

---

## 3. STRUKTUR SKEMA DATA (DATABASE & TYPESCRIPT)

### 3.1 Skema Relasi Database (PostgreSQL/MySQL)

\`\`\`sql
-- 1. TABEL UTAMA: BUKU INDUK TARUNA
CREATE TABLE buku_induk_taruna (
    id VARCHAR(36) PRIMARY KEY,
    nit VARCHAR(20) UNIQUE NOT NULL,         -- Nomor Induk Taruna (misal: 2024.01.042)
    nik VARCHAR(16) UNIQUE NOT NULL,         -- Nomor Induk Kependudukan
    nisn VARCHAR(10),                        -- Nomor Induk Siswa Nasional
    nama_lengkap VARCHAR(150) NOT NULL,
    nama_panggilan VARCHAR(50),
    jenis_kelamin VARCHAR(1) NOT NULL,       -- 'L' atau 'P'
    tempat_lahir VARCHAR(100) NOT NULL,
    tanggal_lahir DATE NOT NULL,
    agama VARCHAR(30) NOT NULL,
    suku_bangsa VARCHAR(50),
    golongan_darah VARCHAR(3),               -- 'A', 'B', 'AB', 'O'
    alamat_ktp TEXT NOT NULL,
    desa_kelurahan VARCHAR(100),
    kecamatan VARCHAR(100),
    kabupaten_kota VARCHAR(100),
    provinsi VARCHAR(100),
    kode_pos VARCHAR(10),
    no_telepon VARCHAR(20),
    email VARCHAR(100),
    
    -- KEDINASAN & AKADEMI
    angkatan VARCHAR(10) NOT NULL,           -- Misal: 'LVIII', '2024'
    program_studi VARCHAR(100) NOT NULL,     -- Misal: Nautika, Teknika, Ketatalaksanaan
    korps VARCHAR(50) NOT NULL,              -- Misal: Korps Pelaut, Korps Teknik
    tingkat VARCHAR(20) NOT NULL,            -- 'Taruna Muda', 'Taruna Madya', 'Taruna Utama'
    batalyon VARCHAR(20),
    kompi VARCHAR(20),
    peleton VARCHAR(20),
    kamar_barak VARCHAR(20),
    status_taruna VARCHAR(20) DEFAULT 'AKTIF', -- 'AKTIF', 'CUTI', 'SAKIT', 'SKORSING', 'DO', 'LULUS'
    foto_resmi_url TEXT,
    tanggal_masuk DATE NOT NULL,
    tanggal_lulus DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

---

## 4. CARA MENJALANKAN DI LINGKUNGAN LOKAL

1. Pastikan Node.js v20+ atau v22+ terinstal di sistem Windows Anda.
2. Buka terminal (PowerShell/Command Prompt) pada direktori:
   \`\`\`powershell
   cd D:\\VibeCoding\\aplikasi-taruna-tailadmin
   \`\`\`
3. Pasang seluruh dependensi proyek:
   \`\`\`powershell
   npm install
   \`\`\`
4. Jalankan server pengembangan Vite:
   \`\`\`powershell
   npm run dev
   \`\`\`
5. Buka peramban di \`http://localhost:3000\`.
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(markdownContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([markdownContent], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = 'DOCS_ARSITEKTUR_TARUNA_TAILADMIN.md';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Dokumentasi Format Markdown (.md)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 font-mono">
            Berkas: DOCS_ARSITEKTUR_TARUNA_TAILADMIN.md
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownload}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh Berkas .md</span>
          </button>
          <button
            onClick={handleCopy}
            className="px-4 py-2 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors flex items-center gap-1.5 shadow"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Tersalin ke Clipboard!' : 'Salin Semua Teks (.md)'}</span>
          </button>
        </div>
      </div>

      <div className="bg-slate-950 text-slate-200 p-6 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800 leading-relaxed max-h-[70vh]">
        <pre className="text-slate-300">{markdownContent}</pre>
      </div>
    </div>
  );
};
