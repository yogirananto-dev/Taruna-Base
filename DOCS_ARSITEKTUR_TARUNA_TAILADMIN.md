# DOKUMENTASI ARSITEKTUR & PANDUAN PENGEMBANGAN
## Proyek: Buku Induk Taruna - SMK MARITIM NUSANTARA KUPANG
**Lokasi Direktori Lokal**: `D:\VibeCoding\aplikasi-taruna-tailadmin`  
**Institusi**: SMK Maritim Nusantara Kupang (Nusa Tenggara Timur)  
**Jurusan**: Nautika Kapal Penangkap Ikan (NKPI) & Teknika Kapal Penangkap Ikan (TKPI)  
**Stack Teknologi**: React 19 + TypeScript + Vite + Tailwind CSS + Lucide Icons + TanStack Query/Express/PostgreSQL  
**Basis Desain**: TailAdmin React Admin Dashboard Template

---

## 1. PENDAHULUAN & ANALISIS DATASET

### 1.1 Latar Belakang & Analisis Sheet Lampiran
Berdasarkan analisis berkas basis data `DATABASE_TARUNA_SMK_MARITIM_NUSANTARA_KUPANG`, aplikasi ini mengelola **55 kolom atribut** terpadu yang memadukan:
1. **Identitas Pokok & Dapodik**: NISN, NIK, No KK, No Akta Lahir, Kewarganegaraan, Nama Lengkap, Panggilan, TTL, Agama.
2. **Kewilayahan & Aksesibilitas NTT**: Alamat jalan/dusun, RT/RW, Desa/Kelurahan (Kayu Putih, Noelbaki, Oesapa, Pasir Panjang, Naikoten 1, Nunleu, Oebufu, Munaseli, Kelapa Lima, Oepura, Tanah Merah, Nunbaun Delha, Maubesi), Kecamatan (Oebobo, Kupang Tengah, Kelapa Lima, Kota Lama, Kota Raja, Pantar Alor, Maulafa, Alak, Insana Tengah TTU), serta moda transportasi (Jalan kaki, Angkutan umum/bus/pete-pete/bemo Kupang, Ojek).
3. **Akademik & Mutasi**: Kelas (XII NKPI), Status Penerimaan (Pindahan dari SMK Pelayaran Kupang, Diterima 04 September 2024), Rombel, Tanggal Input.
4. **Bantuan Pendidikan KIP/PIP (Bank BRI)**: Penerima KIP (Ya/Tidak), Nomor KIP, Bank Penyalur (Bank BRI), Nomor Rekening SimPel, Rekening Atas Nama.
5. **Perlengkapan Dinas Kemaritiman & Fisik**: Lingkar Kepala (cm - ukuran pet dinas taruna), Golongan Darah, Status Buta Warna, Ijazah SMP Asal.

---

## 2. STRUKTUR DIREKTORI PROYEK (TAILADMIN REACT)

Berikut adalah struktur folder yang direkomendasikan untuk diterapkan di direktori `D:\VibeCoding\aplikasi-taruna-tailadmin`:

```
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
```

---

## 3. STRUKTUR SKEMA DATA (DATABASE & TYPESCRIPT)

### 3.1 Skema Relasi Database (PostgreSQL/MySQL)

```sql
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

-- 2. TABEL KELUARGA & WALI
CREATE TABLE taruna_keluarga (
    id VARCHAR(36) PRIMARY KEY,
    taruna_id VARCHAR(36) REFERENCES buku_induk_taruna(id) ON DELETE CASCADE,
    hubungan VARCHAR(20) NOT NULL,           -- 'AYAH', 'IBU', 'WALI'
    nama VARCHAR(150) NOT NULL,
    nik VARCHAR(16),
    tempat_lahir VARCHAR(100),
    tanggal_lahir DATE,
    pendidikan_terakhir VARCHAR(50),
    pekerjaan VARCHAR(100),
    penghasilan_bulanan VARCHAR(50),
    alamat_tempat_tinggal TEXT,
    no_telepon VARCHAR(20),
    status_hidup BOOLEAN DEFAULT TRUE        -- Masih hidup/Almarhum
);

-- 3. TABEL RIWAYAT PENDIDIKAN SEBELUMNYA
CREATE TABLE taruna_pendidikan_asal (
    id VARCHAR(36) PRIMARY KEY,
    taruna_id VARCHAR(36) REFERENCES buku_induk_taruna(id) ON DELETE CASCADE,
    jenjang VARCHAR(20) NOT NULL,            -- 'SD', 'SMP', 'SMA', 'SMK'
    nama_institusi VARCHAR(150) NOT NULL,
    jurusan VARCHAR(50),
    tahun_masuk INT,
    tahun_lulus INT,
    nomor_ijazah VARCHAR(50),
    nilai_rata_rata NUMERIC(5,2)
);

-- 4. TABEL REKAM KESEHATAN & FISIK JASMANI
CREATE TABLE taruna_rekam_medis_fisik (
    id VARCHAR(36) PRIMARY KEY,
    taruna_id VARCHAR(36) REFERENCES buku_induk_taruna(id) ON DELETE CASCADE,
    tanggal_pemeriksaan DATE NOT NULL,
    tinggi_badan_cm NUMERIC(5,1) NOT NULL,
    berat_badan_kg NUMERIC(5,1) NOT NULL,
    indeks_massa_tubuh NUMERIC(4,1),
    tekanan_darah VARCHAR(20),               -- Misal: '120/80'
    denyut_nadi INT,
    kondisi_gigi VARCHAR(100),               -- Catatan caries/kelainan
    visus_mata_kanan VARCHAR(20),            -- Misal: '6/6'
    visus_mata_kiri VARCHAR(20),
    buta_warna BOOLEAN DEFAULT FALSE,
    riwayat_alergi_penyakit TEXT,
    
    -- TES SAMAPTA PERIODIK
    skor_lari_12_menit_meter INT,
    skor_pull_up INT,
    skor_push_up INT,
    skor_sit_up INT,
    skor_shuttle_run_detik NUMERIC(4,2),
    skor_renang_detik NUMERIC(5,2),
    predikat_jasmani VARCHAR(20)             -- 'BAIK SEKALI', 'BAIK', 'CUKUP', 'KURANG'
);

-- 5. TABEL REKAM KONDUITE (DISIPLIN & PRESTASI)
CREATE TABLE taruna_konduite (
    id VARCHAR(36) PRIMARY KEY,
    taruna_id VARCHAR(36) REFERENCES buku_induk_taruna(id) ON DELETE CASCADE,
    jenis_record VARCHAR(20) NOT NULL,       -- 'PENGHARGAAN' atau 'PELANGGARAN'
    kategori VARCHAR(50) NOT NULL,           -- 'DISIPLIN', 'AKADEMIK', 'JASMANI', 'ORGANISASI'
    poin INT NOT NULL,                       -- Positif untuk reward, negatif untuk sanksi
    deskripsi TEXT NOT NULL,
    tanggal_kejadian DATE NOT NULL,
    nomor_sk_surat VARCHAR(100),
    pemberi_tindakan VARCHAR(100)            -- Misal: Perwira Pengasuh/Dewan Kehormatan
);
```

---

## 4. CONTOH KODE TYPESCRIPT (INTERFACES)

Simpan berkas ini di `src/modules/buku-induk/types/bukuInduk.types.ts`:

```typescript
export type StatusTaruna = 'AKTIF' | 'CUTI' | 'SAKIT' | 'SKORSING' | 'DO' | 'LULUS';
export type TingkatTaruna = 'Taruna Muda' | 'Taruna Madya' | 'Taruna Utama';

export interface IBiodataTaruna {
  id: string;
  nit: string;
  nik: string;
  nisn: string;
  namaLengkap: string;
  namaPanggilan: string;
  jenisKelamin: 'L' | 'P';
  tempatLahir: string;
  tanggalLahir: string;
  agama: string;
  sukuBangsa: string;
  golonganDarah: 'A' | 'B' | 'AB' | 'O';
  alamatKtp: string;
  kelurahan: string;
  kecamatan: string;
  kabupatenKota: string;
  provinsi: string;
  kodePos: string;
  noTelepon: string;
  email: string;
  
  // Kedinasan
  angkatan: string;
  programStudi: string;
  korps: string;
  tingkat: TingkatTaruna;
  batalyon: string;
  kompi: string;
  peleton: string;
  kamarBarak: string;
  status: StatusTaruna;
  fotoResmiUrl: string;
  tanggalMasuk: string;
  tanggalLulus?: string;
}

export interface IDataKeluarga {
  id: string;
  hubungan: 'AYAH' | 'IBU' | 'WALI';
  nama: string;
  nik?: string;
  pekerjaan: string;
  penghasilan: string;
  alamat: string;
  noTelepon: string;
  statusHidup: boolean;
}

export interface IRekamMedisFisik {
  tanggalPemeriksaan: string;
  tinggiBadanCm: number;
  beratBadanKg: number;
  tekananDarah: string;
  golonganDarah: string;
  visusMata: string;
  lari12MenitMeter: number;
  pushUp: number;
  sitUp: number;
  pullUp: number;
  shuttleRunDetik: number;
  predikatJasmani: 'A (Sangat Baik)' | 'B (Baik)' | 'C (Cukup)' | 'D (Kurang)';
  catatanKesehatan: string;
}

export interface IKonduiteRecord {
  id: string;
  jenis: 'PENGHARGAAN' | 'PELANGGARAN';
  poin: number;
  deskripsi: string;
  tanggal: string;
  noSkSurat?: string;
  pejabatPencatat: string;
}

export interface IBukuIndukLengkap extends IBiodataTaruna {
  keluarga: IDataKeluarga[];
  pendidikanAsal: {
    jenjang: string;
    institusi: string;
    jurusan: string;
    tahunLulus: number;
    noIjazah: string;
  }[];
  rekamFisikTerbaru?: IRekamMedisFisik;
  konduite: IKonduiteRecord[];
}
```

---

## 5. PANDUAN PENGEMBANGAN FITUR UTAMA

### 5.1 Implementasi Alur Halaman Buku Induk (Routing)
Gunakan routing berikut di `src/App.tsx`:
- `/buku-induk`: Halaman tabel data master semua taruna dengan pagination, search bar, dan filter multivariat (Status, Korps, Angkatan).
- `/buku-induk/:nit`: Halaman detail 6-tab per lembar Buku Induk.
- `/buku-induk/tambah`: Formulir pendaftaran calon taruna baru bertahap (wizard).
- `/buku-induk/:nit/cetak`: Halaman mode cetak berstandar lembar resmi A4/Folio yang otomatis menghilangkan sidebar dan header saat `window.print()` dipanggil.

### 5.2 Desain Format Cetak Lembar Buku Induk
Format cetak harus memuat:
1. **Kop Surat Resmi Kedinasan**: Logo institusi, nama kementerian/yayasan pengelola akademi, alamat lengkap, kontak, dan garis pemisah ganda.
2. **Judul Arsip**: *LEMBAR BUKU INDUK TARUNA (ARSIP STATIS ADMINISTRASI PENDIDIKAN)*.
3. **Pas Foto Resmi**: Posisi sudut kanan atas dengan ukuran 3x4 atau 4x6 cm berpakaian seragam dinas harian (PDH/PDP).
4. **Tabel Data Terstruktur**: Menggunakan border hitam tegas `border-collapse: collapse;` dengan teks tabular untuk angka.
5. **Kolom Tanda Tangan**: Pembina Resimen Pengasuh, Kepala Subbagian Administrasi Pendidikan, dan Pimpinan Akademi/Direktur.

---

## 6. CARA MENJALANKAN DI LINGKUNGAN LOKAL

1. Pastikan Node.js v20+ atau v22+ terinstal di sistem Windows Anda.
2. Buka terminal (PowerShell/Command Prompt) pada direktori:
   ```powershell
   cd D:\VibeCoding\aplikasi-taruna-tailadmin
   ```
3. Pasang seluruh dependensi proyek:
   ```powershell
   npm install
   ```
4. Salin berkas lingkungan:
   ```powershell
   cp .env.example .env
   ```
5. Jalankan server pengembangan Vite:
   ```powershell
   npm run dev
   ```
6. Buka peramban di `http://localhost:3000` (atau port yang ditentukan di terminal).
7. Untuk membangun berkas produksi siap deploy:
   ```powershell
   npm run build
   ```

---

## 7. RESOLUSI TIKET & HANDOFF — FITUR EDIT/HAPUS/TEMPLATE EXCEL DATA TARUNA

### 7.1 Solusi Perbaikan Kerusakan Aktif (§5 Task 6 `Code.gs`)
1. **Pemindahan Blok Template**:
   Potong blok deklarasi template (`TEMPLATE_KOLOM`, `TEMPLATE_PROP`, `TEMPLATE_VALIDASI`, `indeksKolomTemplate`, dan `buatTemplateImpor`) dari baris 3333–3433 di dalam `jalankanImpor`, lalu pindahkan ke **setelah baris penutup `jalankanImpor`** (paling akhir file `Code.gs`).
2. **Koreksi API `setDataValidation`**:
   Gunakan format Apps Script resmi:
   ```javascript
   const aturan = SpreadsheetApp.newDataValidation()
     .requireValueInList(v.nilai)
     .setAllowInvalid(false)
     .build();
   sheet.getRange(2, col, 999, 1).setDataValidation(aturan);
   ```
   Untuk kompatibilitas `fake-gas.js` harness: dukung kedua bentuk `{ requireValueInList: v.nilai, showDropdown: true }` dan objek rule.
3. **Koreksi Dimensi Range**:
   Ubah `sheet.getRange(2, col, 999, col)` menjadi `sheet.getRange(2, col, 999, 1)` (argumen ke-4 adalah jumlah kolom, yaitu 1 kolom).
4. **Koreksi Sheet Petunjuk**:
   Tulis baris contoh sebagai array 2D:
   ```javascript
   petunjuk.getRange(13, 1, 1, 45).setValues([contohBaris45]);
   ```
5. **Kesesuaian 45 Kolom `TEMPLATE_KOLOM`**:
   Semua 45 nama kolom harus cocok 100% dengan alias `IMPOR_ALIAS` setelah `imporKunciHeader_`.

### 7.2 Implementasi UI di `aplikasi-taruna-tailadmin` (GAS & React)
- **Edit Data Taruna**: Ditempatkan di sebelah tombol Cetak Data. NISN bersifat *readonly* (dikunci), sedangkan NIT dapat diubah.
- **Hapus Data Taruna**: Dilengkapi dialog modal wajib ketik kata `HAPUS` secara tepat sebelum tombol hapus aktif, menghapus baris taruna dan 5 sheet relasi (`AYAH_IBU`, `WALI`, `JASMANI`, `BERKAS`, `KELUAR`). Berkas Google Drive tetap aman.
- **Unduh Template Excel**: Menghasilkan file template 45 kolom dengan baris header bersih dan petunjuk pengisian.

---
*Dokumentasi ini disinkronkan dengan status git master `c218bbd` dan pembaruan sistem 2026-11-01.*

