export type StatusTaruna = 'AKTIF' | 'CUTI' | 'SAKIT' | 'SKORSING' | 'DO' | 'LULUS' | 'MUTASI_KELUAR';
export type JurusanTaruna =
  | 'Nautika Kapal Penangkapan Ikan'
  | 'Teknika Kapal Niaga'
  | 'Nautika Kapal Niaga'
  | 'NKPI'
  | 'TKPI'
  | 'NKN'
  | 'TKN';
export type TingkatTaruna = 'Taruna Tingkat I (Kelas X)' | 'Taruna Tingkat II (Kelas XI)' | 'Taruna Tingkat III (Kelas XII)';

export interface IDataKeluarga {
  id: string;
  hubungan: 'AYAH' | 'IBU' | 'WALI';
  nama: string;
  tempatLahir?: string;
  tanggalLahir?: string;
  agama?: string;
  nik?: string;
  pendidikanTerakhir?: string;
  kebutuhanKhusus?: string;
  pekerjaan: string;
  penghasilan: string;
  alamat: string;
  noTelepon: string;
  statusHidup: boolean;
}

export interface IPendidikanAsal {
  jenjang: string;
  namaInstitusi: string;
  jurusan?: string;
  asalSmk?: string;
  alamatAsalSekolah?: string;
  tahunLulus?: number;
  nomorIjazah?: string;
  statusIjazahSmp: 'Belum diberikan' | 'Sudah diberikan' | 'Ada' | 'Belum' | string;
  batasPenyerahanIjazah?: string;
  tanggalIjazahSmp?: string;
}

export interface IRekamMedisFisik {
  tanggalPemeriksaan?: string;
  tinggiBadanCm?: number;
  beratBadanKg?: number;
  lingkarKepalaCm?: number; // Ukuran pet dinas taruna
  golonganDarah?: 'A' | 'B' | 'AB' | 'O' | '-' | string;
  statusButaWarna: 'Normal' | 'Buta Warna Parsial' | 'Buta Warna Total' | 'Belum Tes';
  penyakitPernahDiderita?: string;
  kebutuhanKhusus?: string;
  predikatJasmani?: string;
}

export interface IDataBansosKip {
  penerimaKip: 'Ya' | 'Tidak';
  nomorKip?: string;
  bank?: string;
  noRekening?: string;
  rekeningAtasNama?: string;
  noPkh?: string;
}

export interface IAlamatAksesibilitas {
  alamatJalan: string;
  rt: string;
  rw: string;
  dusun?: string;
  desaKelurahan: string;
  kecamatan: string;
  kabupatenKota: string;
  provinsi: string;
  kodePos: string;
  tinggalBersama: 'Orang Tua' | 'Wali' | 'Kos' | 'Asrama' | string;
  alatTransportasi: string;
  jarakKm?: number;
  waktuTempuhMenit?: number;
}

export interface ITaruna {
  id: string;
  nit: string;               // Nomor Induk Taruna (diinput manual)
  nisn: string;              // 10 digit NISN Dapodik
  nik: string;               // 16 digit NIK
  noKk?: string;
  noAktaLahir?: string;
  namaLengkap: string;
  namaPanggilan?: string;
  jenisKelamin: 'Laki-laki' | 'Perempuan';
  tempatLahir: string;
  tanggalLahir: string;
  agama: 'Kristen' | 'Katolik' | 'Islam' | 'Hindu' | 'Buddha' | 'Konghucu' | string;
  kewarganegaraan: 'WNI' | 'WNA';
  statusAnak?: 'Kandung' | 'Tiri' | 'Angkat' | string;
  anakKe?: number;
  jumlahSaudaraKandung?: number;
  jumlahSaudaraTiri?: number;
  jumlahSaudaraAngkat?: number;
  bahasaSehariHari?: string;
  noTelepon: string;
  email?: string;
  tanggalInput: string;

  // Akademik & Kemaritiman SMK Maritim Nusantara Kupang
  sekolah: 'SMK MARITIM NUSANTARA KUPANG';
  kelas: string;             // e.g. 'XII NKPI' atau 'XII NKPI B'
  jurusan: JurusanTaruna;    // Nautika Kapal Penangkapan Ikan, Teknika Kapal Niaga, Nautika Kapal Niaga
  rombel: string;            // e.g. '1', '2', 'B'
  tingkat: TingkatTaruna;
  penerimaan: 'Pindahan' | 'Baru';
  asalSekolah: string;       // Asal SMK / SMP
  alamatAsalSekolah?: string;
  noSuratMutasi?: string;    // Opsional jika pindahan
  tanggalDiterima: string;   // e.g. '2025-12-07'
  status: StatusTaruna;
  statusKeluar?: 'LULUS' | 'MUTASI_KELUAR' | 'DO' | null;
  alasanKeluar?: string;
  tanggalKeluar?: string;
  suratKeluar?: string;
  fotoResmiUrl: string;

  // Data Terintegrasi
  alamat: IAlamatAksesibilitas;
  bansosKip: IDataBansosKip;
  pendidikanAsal: IPendidikanAsal;
  rekamFisik: IRekamMedisFisik;
  keluarga: IDataKeluarga[];
}
