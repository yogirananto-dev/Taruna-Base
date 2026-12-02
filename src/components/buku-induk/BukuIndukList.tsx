import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  UserPlus,
  Printer,
  FileSpreadsheet,
  Anchor,
  RotateCcw,
  Download,
  Edit3,
  Trash2,
  Compass,
  Wrench,
  Ship,
  Lock,
  X,
} from 'lucide-react';
import { ITaruna } from '../../types/taruna';
import { formatDateIndo } from '../../utils/dateFormatter';
import {
  BukuIndukFilterPreset,
  classifyTransportasi,
  classifyWilayah,
  extractTingkatKelas,
  matchJurusan,
  normalizeStatusCategory,
} from '../../utils/tarunaFilters';

interface BukuIndukListProps {
  tarunaList: ITaruna[];
  canEdit: boolean;
  presetFilter?: BukuIndukFilterPreset | null;
  presetVersion?: number;
  onSelectTaruna: (taruna: ITaruna) => void;
  onOpenPrint: (taruna: ITaruna) => void;
  onOpenTambah: () => void;
  onOpenEdit?: (taruna: ITaruna) => void;
  onOpenHapus?: (taruna: ITaruna) => void;
}

export const BukuIndukList: React.FC<BukuIndukListProps> = ({
  tarunaList,
  canEdit,
  presetFilter,
  presetVersion = 0,
  onSelectTaruna,
  onOpenPrint,
  onOpenTambah,
  onOpenEdit,
  onOpenHapus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJurusan, setSelectedJurusan] = useState<string>('ALL');
  const [selectedKelas, setSelectedKelas] = useState<string>('ALL');
  const [selectedKip, setSelectedKip] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedPenerimaan, setSelectedPenerimaan] = useState<string>('ALL');
  const [selectedJenisKelamin, setSelectedJenisKelamin] = useState<string>('ALL');
  const [selectedWilayah, setSelectedWilayah] = useState<string>('ALL');
  const [selectedTransportasi, setSelectedTransportasi] = useState<string>('ALL');

  useEffect(() => {
    if (!presetFilter || presetVersion === 0) return;
    setSearchQuery('');
    setSelectedJurusan(presetFilter.jurusan ?? 'ALL');
    setSelectedKelas(presetFilter.kelas ?? 'ALL');
    setSelectedKip(presetFilter.kip ?? 'ALL');
    setSelectedStatus(presetFilter.status ?? 'ALL');
    setSelectedPenerimaan(presetFilter.penerimaan ?? 'ALL');
    setSelectedJenisKelamin(presetFilter.jenisKelamin ?? 'ALL');
    setSelectedWilayah(presetFilter.wilayah ?? 'ALL');
    setSelectedTransportasi(presetFilter.transportasi ?? 'ALL');
  }, [presetFilter, presetVersion]);



  const countAll = tarunaList.length;
  const countNKPI = useMemo(
    () => tarunaList.filter((t) => matchJurusan(t, 'Nautika Kapal Penangkapan Ikan')).length,
    [tarunaList]
  );
  const countTKN = useMemo(
    () => tarunaList.filter((t) => matchJurusan(t, 'Teknika Kapal Niaga')).length,
    [tarunaList]
  );
  const countNKN = useMemo(
    () => tarunaList.filter((t) => matchJurusan(t, 'Nautika Kapal Niaga')).length,
    [tarunaList]
  );

  const programTabs = [
    {
      id: 'ALL',
      label: 'Semua Program Keahlian',
      count: countAll,
      icon: Anchor,
    },
    {
      id: 'Nautika Kapal Penangkapan Ikan',
      label: 'Nautika Kapal Penangkapan Ikan',
      count: countNKPI,
      icon: Compass,
    },
    {
      id: 'Teknika Kapal Niaga',
      label: 'Teknika Kapal Niaga',
      count: countTKN,
      icon: Wrench,
    },
    {
      id: 'Nautika Kapal Niaga',
      label: 'Nautika Kapal Niaga',
      count: countNKN,
      icon: Ship,
    },
  ];

  const filteredList = useMemo(() => {
    return tarunaList.filter((item) => {
      const q = searchQuery.toLowerCase();
      const matchSearch =
        item.namaLengkap.toLowerCase().includes(q) ||
        item.nisn.toLowerCase().includes(q) ||
        item.nik.toLowerCase().includes(q) ||
        item.nit.toLowerCase().includes(q) ||
        item.alamat.desaKelurahan.toLowerCase().includes(q) ||
        item.alamat.kecamatan.toLowerCase().includes(q);

      const matchProgram = matchJurusan(item, selectedJurusan);
      const matchKelas = selectedKelas === 'ALL' || extractTingkatKelas(item) === selectedKelas;
      const matchKip = selectedKip === 'ALL' || item.bansosKip.penerimaKip === selectedKip;
      const matchStatus =
        selectedStatus === 'ALL' || normalizeStatusCategory(item) === selectedStatus;
      const matchPenerimaan =
        selectedPenerimaan === 'ALL' || item.penerimaan === selectedPenerimaan;
      const matchGender =
        selectedJenisKelamin === 'ALL' || item.jenisKelamin === selectedJenisKelamin;
      const matchWilayah =
        selectedWilayah === 'ALL' || classifyWilayah(item) === selectedWilayah;
      const matchTransport =
        selectedTransportasi === 'ALL' || classifyTransportasi(item) === selectedTransportasi;

      return (
        matchSearch &&
        matchProgram &&
        matchKelas &&
        matchKip &&
        matchStatus &&
        matchPenerimaan &&
        matchGender &&
        matchWilayah &&
        matchTransport
      );
    });
  }, [
    tarunaList,
    searchQuery,
    selectedJurusan,
    selectedKelas,
    selectedKip,
    selectedStatus,
    selectedPenerimaan,
    selectedJenisKelamin,
    selectedWilayah,
    selectedTransportasi,
  ]);

  const hasActiveFilters =
    Boolean(searchQuery) ||
    selectedJurusan !== 'ALL' ||
    selectedKelas !== 'ALL' ||
    selectedKip !== 'ALL' ||
    selectedStatus !== 'ALL' ||
    selectedPenerimaan !== 'ALL' ||
    selectedJenisKelamin !== 'ALL' ||
    selectedWilayah !== 'ALL' ||
    selectedTransportasi !== 'ALL';

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedJurusan('ALL');
    setSelectedKelas('ALL');
    setSelectedKip('ALL');
    setSelectedStatus('ALL');
    setSelectedPenerimaan('ALL');
    setSelectedJenisKelamin('ALL');
    setSelectedWilayah('ALL');
    setSelectedTransportasi('ALL');
  };

  const downloadCsvIndonesia = (
    filename: string,
    headers: string[],
    rows: (string | number)[][]
  ) => {
    const escapeCsv = (val: string | number | undefined | null) => {
      if (val === undefined || val === null) return '""';
      const str = String(val);
      return `"${str.replace(/"/g, '""')}"`;
    };

    const headerLine = headers.map(escapeCsv).join(';');
    const dataLines = rows.map((r) => r.map(escapeCsv).join(';')).join('\r\n');
    const fullContent = `sep=;\r\n${headerLine}\r\n${dataLines}`;

    const blob = new Blob(['\uFEFF' + fullContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportCSV = () => {
    if (!canEdit) return;
    const headers = [
      'NIT', 'NISN', 'Nama Lengkap', 'Nama Panggilan', 'Jenis Kelamin', 'Tempat Lahir', 'Tanggal Lahir', 'Agama', 'NIK',
      'No KK', 'No Akta Lahir', 'Kewarganegaraan', 'Status Anak', 'Anak Ke', 'Jumlah Saudara Kandung', 'Jumlah Saudara Tiri', 'Jumlah Saudara Angkat',
      'Bahasa Sehari-hari', 'Alamat Jalan/Dusun', 'Dusun', 'RT', 'RW', 'Desa/Kelurahan', 'Kecamatan', 'Kabupaten/Kota', 'Provinsi', 'Kode Pos',
      'Bertempat Tinggal Pada', 'Alat Transportasi', 'Jarak Tempuh (km)', 'Waktu Tempuh (menit)', 'No PKH', 'No HP', 'Email',
      'Kelas', 'Program Keahlian', 'Rombel/Paralel', 'Jenis Penerimaan', 'Tanggal Diterima', 'No Surat Mutasi', 'Sekolah Asal', 'Alamat Sekolah Asal',
      'Status Ijazah SMP/MTs/Paket B', 'Batas Penyerahan Ijazah', 'Penerima KIP', 'Bank Penyalur', 'No Rekening Bank', 'Rekening Atas Nama'
    ];

    const rows = filteredList.map((t) => [
      t.nit || '',
      t.nisn,
      t.namaLengkap,
      t.namaPanggilan || '',
      t.jenisKelamin,
      t.tempatLahir,
      t.tanggalLahir ? formatDateIndo(t.tanggalLahir) : '',
      t.agama,
      t.nik,
      t.noKk || '',
      t.noAktaLahir || '',
      t.kewarganegaraan || 'WNI',
      t.statusAnak || 'Kandung',
      t.anakKe ?? '',
      t.jumlahSaudaraKandung ?? '',
      t.jumlahSaudaraTiri ?? '',
      t.jumlahSaudaraAngkat ?? '',
      t.bahasaSehariHari || 'Bahasa Indonesia',
      t.alamat.alamatJalan,
      t.alamat.dusun || '',
      t.alamat.rt,
      t.alamat.rw,
      t.alamat.desaKelurahan,
      t.alamat.kecamatan,
      t.alamat.kabupatenKota,
      t.alamat.provinsi,
      t.alamat.kodePos || '',
      t.alamat.tinggalBersama || 'Orang Tua',
      t.alamat.alatTransportasi,
      t.alamat.jarakKm !== undefined ? String(t.alamat.jarakKm).replace('.', ',') : '',
      t.alamat.waktuTempuhMenit ?? '',
      t.bansosKip.noPkh || '',
      t.noTelepon,
      t.email || '',
      t.kelas,
      t.jurusan,
      t.rombel || '1',
      t.penerimaan,
      t.tanggalDiterima ? formatDateIndo(t.tanggalDiterima) : '',
      t.noSuratMutasi || '',
      t.asalSekolah || '',
      t.alamatAsalSekolah || '',
      t.pendidikanAsal?.statusIjazahSmp || 'Belum',
      t.pendidikanAsal?.batasPenyerahanIjazah
        ? formatDateIndo(t.pendidikanAsal.batasPenyerahanIjazah)
        : '',
      t.bansosKip.penerimaKip,
      t.bansosKip.bank || '',
      t.bansosKip.noRekening || '',
      t.bansosKip.rekeningAtasNama || '',
    ]);

    const tanggalHariIni = new Date()
      .toLocaleDateString('id-ID', { year: 'numeric', month: '2-digit', day: '2-digit' })
      .replace(/\//g, '-');
    downloadCsvIndonesia(
      `Buku_Induk_Taruna_SMK_Maritim_Nusantara_${tanggalHariIni}.csv`,
      headers,
      rows
    );
  };

  const handleDownloadTemplate = () => {
    if (!canEdit) return;
    const templateHeaders = [
      'NIT', 'NISN', 'Nama Lengkap', 'Nama Panggilan', 'Jenis Kelamin', 'Tempat Lahir', 'Tanggal Lahir', 'Agama',
      'NIK', 'No KK', 'No Akta Lahir', 'Kewarganegaraan', 'Status Anak', 'Anak Ke', 'Jumlah Saudara Kandung', 'Jumlah Saudara Tiri', 'Jumlah Saudara Angkat',
      'Bahasa Sehari-hari', 'Alamat Jalan/Dusun', 'Dusun', 'RT', 'RW', 'Desa/Kelurahan', 'Kecamatan', 'Kabupaten/Kota', 'Provinsi', 'Kode Pos',
      'Bertempat Tinggal Pada', 'Alat Transportasi', 'Jarak Tempuh (km)', 'Waktu Tempuh (menit)', 'No PKH', 'No HP', 'Email',
      'Kelas', 'Program Keahlian', 'Rombel/Paralel', 'Jenis Penerimaan', 'Tanggal Diterima', 'No Surat Mutasi', 'Sekolah Asal', 'Alamat Sekolah Asal',
      'Status Ijazah SMP/MTs/Paket B', 'Batas Penyerahan Ijazah', 'Penerima KIP', 'Bank Penyalur', 'Nomor Rekening Bank', 'Rekening Atas Nama'
    ];

    const contohRow = [
      '2600010001', '0012345678', 'Yohanes Dami', 'Yohan', 'Laki-laki', 'Kupang', '12/05/2008', 'Katolik',
      '5371012345670001', '5371012345670002', '1234/2008', 'WNI', 'Kandung', 2, 3, 0, 0,
      'Bahasa Indonesia', 'Jl. El Tari', 'Dusun Otan Timur', '030', '007', 'Oebobo', 'Oebobo', 'Kota Kupang', 'Nusa Tenggara Timur', '85361',
      'Orang Tua', 'Motor', '3,5', 20, '', '081234567890', 'yohanes@email.com',
      'XII', 'Nautika Kapal Penangkapan Ikan', '2', 'Pindahan', '07/12/2025', '421/045/SMKN1/2026', 'SMK Negeri 1 Kupang', 'Jl. Soekarno, Oebobo, Kupang',
      'Belum', '01/01/2026', 'Tidak', '', '', ''
    ];

    downloadCsvIndonesia(
      'Template_Impor_Data_Taruna_SMK_Maritim_Nusantara.csv',
      templateHeaders,
      [contohRow]
    );
  };

  return (
    <div className="space-y-5 min-w-0 w-full">
      {/* Material You Tonal Read-Only Banner */}
      {!canEdit && (
        <div className="flex items-start sm:items-center gap-3 bg-[var(--md-sys-color-primary-container)]/65 text-[var(--md-sys-color-on-primary-container)] px-5 py-3.5 rounded-3xl text-xs">
          <Lock className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" />
          <span className="leading-relaxed">
            <strong>Mode Baca Publik:</strong> Data pribadi sensitif dilindungi. Hanya editor sekolah terdaftar yang dapat menambah, mengubah, atau menghapus data.
          </span>
        </div>
      )}

      {/* Material You Action Strip & Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[var(--md-sys-color-surface-container-lowest)] p-5 sm:p-6 rounded-3xl border border-[var(--md-sys-color-outline-variant)]/70">
        <div className="flex items-start gap-2.5">
          <Anchor className="w-5 h-5 text-[var(--md-sys-color-primary)] shrink-0 mt-1" />
          <div>
            <h1 className="text-lg md:text-xl font-bold text-[var(--md-sys-color-on-surface)] leading-tight">
              Buku Induk Taruna
            </h1>
            <p className="text-xs sm:text-sm font-medium text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
              SMK Maritim Nusantara Kupang
            </p>
          </div>
        </div>

        {canEdit && (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenTambah}
              className="min-h-[44px] px-5 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:opacity-95 transition-opacity flex items-center gap-2 shadow-xs whitespace-nowrap"
            >
              <UserPlus className="w-4 h-4" />
              <span>Tambah Taruna Baru</span>
            </button>
          </div>
        )}
      </div>

      {/* Material You Segmented Filter Tabs */}
      <div className="bg-[var(--md-sys-color-surface-container-low)] p-1.5 rounded-3xl flex items-center gap-1.5 overflow-x-auto flex-nowrap lg:flex-wrap">
        {programTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = selectedJurusan === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedJurusan(tab.id)}
              className={`min-h-[44px] shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] shadow-2xs'
                  : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
              <span className="font-mono tabular-nums text-[11px] opacity-80">
                ({tab.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Material You Filter and Search Card */}
      <div className="bg-[var(--md-sys-color-surface-container-lowest)] p-5 rounded-3xl border border-[var(--md-sys-color-outline-variant)]/70 space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          <div className="relative sm:col-span-2 lg:col-span-4">
            <Search className="w-4 h-4 text-[var(--md-sys-color-on-surface-variant)] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari NIT, NISN, Nama Taruna, Kelurahan/Kecamatan..."
              className="w-full min-h-[44px] pl-11 pr-4 py-2.5 bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/70 rounded-2xl text-xs text-[var(--md-sys-color-on-surface)] placeholder-[var(--md-sys-color-on-surface-variant)] focus:outline-hidden focus:ring-2 focus:ring-[var(--md-sys-color-primary)] font-medium"
            />
          </div>

          <div className="lg:col-span-2">
            <select
              value={selectedKelas}
              onChange={(e) => setSelectedKelas(e.target.value)}
              aria-label="Filter Tingkat Kelas"
              className="w-full min-h-[44px] px-4 py-2.5 bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/70 rounded-2xl text-xs text-[var(--md-sys-color-on-surface)] focus:outline-hidden focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
            >
              <option value="ALL">Semua Kelas</option>
              <option value="X">Kelas X</option>
              <option value="XI">Kelas XI</option>
              <option value="XII">Kelas XII</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              aria-label="Filter Status Kesiswaan"
              className="w-full min-h-[44px] px-4 py-2.5 bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/70 rounded-2xl text-xs text-[var(--md-sys-color-on-surface)] focus:outline-hidden focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
            >
              <option value="ALL">Semua Status</option>
              <option value="AKTIF">Status Aktif</option>
              <option value="LULUS">Lulus/Tamat</option>
              <option value="MUTASI_KELUAR">Mutasi Keluar</option>
              <option value="LAINNYA">DO/Cuti/Lainnya</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              value={selectedKip}
              onChange={(e) => setSelectedKip(e.target.value)}
              aria-label="Filter Bantuan KIP"
              className="w-full min-h-[44px] px-4 py-2.5 bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/70 rounded-2xl text-xs text-[var(--md-sys-color-on-surface)] focus:outline-hidden focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
            >
              <option value="ALL">Semua KIP</option>
              <option value="Ya">Penerima KIP (BRI)</option>
              <option value="Tidak">Reguler (Non-KIP)</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              value={selectedPenerimaan}
              onChange={(e) => setSelectedPenerimaan(e.target.value)}
              aria-label="Filter Jalur Masuk"
              className="w-full min-h-[44px] px-4 py-2.5 bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/70 rounded-2xl text-xs text-[var(--md-sys-color-on-surface)] focus:outline-hidden focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
            >
              <option value="ALL">Semua Jalur</option>
              <option value="Baru">Taruna Baru</option>
              <option value="Pindahan">Mutasi/Pindahan</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[var(--md-sys-color-outline-variant)]/50 text-xs text-[var(--md-sys-color-on-surface-variant)]">
          <div className="flex flex-wrap items-center gap-2">
            <span>
              Menampilkan{' '}
              <strong className="text-[var(--md-sys-color-on-surface)] font-mono tabular-nums">
                {filteredList.length}
              </strong>{' '}
              dari{' '}
              <strong className="text-[var(--md-sys-color-on-surface)] font-mono tabular-nums">
                {tarunaList.length}
              </strong>{' '}
              taruna
            </span>

            {selectedJenisKelamin !== 'ALL' && (
              <button
                type="button"
                onClick={() => setSelectedJenisKelamin('ALL')}
                className="min-h-[44px] px-3.5 py-1.5 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>{selectedJenisKelamin === 'Laki-laki' ? 'Taruna Putra' : 'Taruni Putri'}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {selectedWilayah !== 'ALL' && (
              <button
                type="button"
                onClick={() => setSelectedWilayah('ALL')}
                className="min-h-[44px] px-3.5 py-1.5 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>
                  {selectedWilayah === 'KOTA_KUPANG'
                    ? 'Kota Kupang'
                    : selectedWilayah === 'KAB_KUPANG'
                    ? 'Kabupaten Kupang'
                    : 'Wilayah Kepulauan/Lainnya'}
                </span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {selectedTransportasi !== 'ALL' && (
              <button
                type="button"
                onClick={() => setSelectedTransportasi('ALL')}
                className="min-h-[44px] px-3.5 py-1.5 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>
                  {selectedTransportasi === 'MOTOR'
                    ? 'Motor/Ojek'
                    : selectedTransportasi === 'ANGKUTAN'
                    ? 'Bemo/Angkutan'
                    : 'Jalan Kaki'}
                </span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="min-h-[44px] px-3.5 rounded-full text-[var(--md-sys-color-primary)] hover:bg-[var(--md-sys-color-primary-container)]/50 inline-flex items-center gap-1.5 font-semibold transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filter</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Toolbar (< 768px) */}
      {canEdit && (
        <div className="md:hidden bg-[var(--md-sys-color-surface-container-lowest)] rounded-2xl border border-[var(--md-sys-color-outline-variant)]/70 p-[14px] flex flex-col gap-2.5">
          <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)]">
            Tabel Data Induk Taruna
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="min-h-[44px] px-3 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] transition-colors inline-flex items-center justify-center gap-1.5"
              title="Unduh Template Excel/CSV Resmi 45 Kolom"
            >
              <Download className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0" />
              <span className="truncate">Template Excel</span>
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              className="min-h-[44px] px-3 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-1.5"
              title="Ekspor CSV Format Dapodik/Kemendikbud"
            >
              <FileSpreadsheet className="w-4 h-4 shrink-0" />
              <span className="truncate">Ekspor CSV</span>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Cards (< 768px) */}
      <div className="md:hidden flex flex-col gap-[10px]">
        {filteredList.length === 0 ? (
          <div className="bg-[var(--md-sys-color-surface-container-lowest)] rounded-2xl border border-[var(--md-sys-color-outline-variant)]/70 p-8 text-center text-[var(--md-sys-color-on-surface-variant)]">
            <p className="font-semibold text-[var(--md-sys-color-on-surface)] text-[14px]">
              Tidak ada taruna yang cocok.
            </p>
            <p className="text-xs mt-1">
              Coba sesuaikan kata kunci pencarian atau reset filter.
            </p>
          </div>
        ) : (
          filteredList.map((item) => {
            const jurusanDisplay =
              item.jurusan === 'NKPI' ? 'Nautika Kapal Penangkapan Ikan' : item.jurusan;
            const jurusanColorClass =
              item.jurusan.includes('Teknika') ||
              item.jurusan === 'TKN' ||
              item.jurusan === 'TKPI'
                ? 'text-amber-700 dark:text-amber-300'
                : item.jurusan.includes('Niaga') || item.jurusan === 'NKN'
                ? 'text-cyan-700 dark:text-cyan-300'
                : 'text-[var(--md-sys-color-primary)]';

            return (
              <article
                key={item.id}
                onClick={() => onSelectTaruna(item)}
                className="bg-[var(--md-sys-color-surface-container-lowest)] rounded-2xl border border-[var(--md-sys-color-outline-variant)]/70 p-[14px] min-w-0 cursor-pointer transition-colors hover:bg-[var(--md-sys-color-surface-container-low)]/50"
              >
                {/* Header Kartu: Nama Lengkap + Lencana Kelas di pojok kanan atas */}
                <div className="flex items-start justify-between gap-2.5 min-w-0">
                  <h3 className="text-[15px] font-bold leading-snug text-[var(--md-sys-color-on-surface)] min-w-0 flex-1 [overflow-wrap:anywhere]">
                    {item.namaLengkap}
                  </h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-bold bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] whitespace-nowrap">
                    {item.kelas}
                  </span>
                </div>

                {/* Pasangan Label-Nilai: 92px + minmax(0, 1fr), font minimal 14px */}
                <div className="mt-3 grid grid-cols-[92px_minmax(0,1fr)] gap-x-2.5 gap-y-2 text-[14px] leading-snug">
                  <span className="text-[var(--md-sys-color-on-surface-variant)] font-medium">
                    Jurusan
                  </span>
                  <span className={`min-w-0 [overflow-wrap:anywhere] font-semibold ${jurusanColorClass}`}>
                    {jurusanDisplay}
                  </span>

                  <span className="text-[var(--md-sys-color-on-surface-variant)] font-medium">
                    Sekolah Asal
                  </span>
                  <span className="min-w-0 [overflow-wrap:anywhere] font-medium text-[var(--md-sys-color-on-surface)]">
                    {item.asalSekolah || '-'}
                  </span>
                </div>

                {/* Baris Aksi Bawah: Dipisah garis tipis, 3 tombol sama lebar, min-h 44px, font 13px */}
                <div
                  className="mt-3 pt-3 border-t border-[var(--md-sys-color-outline-variant)]/60 grid grid-cols-3 gap-[8px]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => onOpenEdit?.(item)}
                    className="min-h-[44px] w-full px-2 py-2 rounded-xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    aria-label={`Edit ${item.namaLengkap}`}
                  >
                    <Edit3 className="w-4 h-4 shrink-0 text-[var(--md-sys-color-primary)]" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenPrint(item)}
                    className="min-h-[44px] w-full px-2 py-2 rounded-xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    aria-label={`Cetak ${item.namaLengkap}`}
                  >
                    <Printer className="w-4 h-4 shrink-0 text-[var(--md-sys-color-primary)]" />
                    <span>Cetak</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenHapus?.(item)}
                    className="min-h-[44px] w-full px-2 py-2 rounded-xl bg-[var(--md-sys-color-error-container)]/75 hover:bg-[var(--md-sys-color-error-container)] text-[var(--md-sys-color-error)] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    aria-label={`Hapus ${item.namaLengkap}`}
                  >
                    <Trash2 className="w-4 h-4 shrink-0" />
                    <span>Hapus</span>
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Desktop Data Table (>= 768px) */}
      <div className="hidden md:block bg-[var(--md-sys-color-surface-container-lowest)] rounded-3xl border border-[var(--md-sys-color-outline-variant)]/70 overflow-hidden">
        {canEdit && (
          <div className="px-5 py-3.5 border-b border-[var(--md-sys-color-outline-variant)]/60 flex flex-wrap items-center justify-between gap-3 bg-[var(--md-sys-color-surface-container-lowest)]">
            <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)]">
              Tabel Data Induk Taruna
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] transition-colors flex items-center gap-2 whitespace-nowrap"
                title="Unduh Template Excel/CSV Resmi 45 Kolom"
              >
                <Download className="w-4 h-4 text-[var(--md-sys-color-primary)]" />
                <span>Unduh Template Excel</span>
              </button>

              <button
                type="button"
                onClick={handleExportCSV}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] hover:opacity-90 transition-opacity flex items-center gap-2 whitespace-nowrap"
                title="Ekspor CSV Format Dapodik/Kemendikbud"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Ekspor CSV Dapodik</span>
              </button>
            </div>
          </div>
        )}
        <div className="overflow-x-auto horizontal-scrollbar">
          <table className="w-full min-w-[1080px] table-fixed text-left text-xs border-collapse">
            <colgroup>
              <col className="w-[336px]" />
              <col className="w-[120px]" />
              <col className="w-[220px]" />
              <col className="w-[220px]" />
              <col className="w-[184px]" />
            </colgroup>
            <thead>
              <tr className="bg-[var(--md-sys-color-surface-container-low)] border-b border-[var(--md-sys-color-outline-variant)]/60 text-[var(--md-sys-color-on-surface-variant)] font-semibold text-xs">
                <th className="w-[336px] p-4 pl-5">Nama Lengkap</th>
                <th className="w-[120px] p-4 text-left whitespace-nowrap">Kelas</th>
                <th className="w-[220px] p-4 text-left">Jurusan</th>
                <th className="w-[220px] p-4 text-left">Sekolah Asal</th>
                <th className="w-[184px] p-4 pr-5 text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--md-sys-color-outline-variant)]/40">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-[var(--md-sys-color-on-surface-variant)]">
                    <p className="font-semibold text-[var(--md-sys-color-on-surface)]">
                      Tidak ada taruna yang cocok.
                    </p>
                    <p className="text-xs mt-1">
                      Coba sesuaikan kata kunci pencarian atau reset filter.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredList.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-[var(--md-sys-color-surface-container-low)]/70 transition-colors group cursor-pointer"
                    onClick={() => onSelectTaruna(item)}
                  >
                    <td className="p-3.5 pl-5 align-middle">
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-12 rounded-xl overflow-hidden bg-[var(--md-sys-color-surface-container)] shrink-0">
                          <img
                            src={item.fotoResmiUrl}
                            alt={item.namaLengkap}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="font-bold text-[var(--md-sys-color-on-surface)] block group-hover:text-[var(--md-sys-color-primary)] transition-colors [overflow-wrap:anywhere]">
                            {item.namaLengkap}
                          </span>
                          <span className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] block mt-0.5">
                            {item.jenisKelamin}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="p-3.5 text-left whitespace-nowrap align-middle">
                      <span className="font-bold text-[var(--md-sys-color-on-surface)] block text-left">
                        {item.kelas}
                      </span>
                    </td>

                    <td className="p-3.5 text-left align-middle">
                      <span
                        className={`block text-xs font-semibold text-left leading-snug [overflow-wrap:anywhere] ${
                          item.jurusan.includes('Teknika') ||
                          item.jurusan === 'TKN' ||
                          item.jurusan === 'TKPI'
                            ? 'text-amber-700 dark:text-amber-300'
                            : item.jurusan.includes('Niaga') || item.jurusan === 'NKN'
                            ? 'text-cyan-700 dark:text-cyan-300'
                            : 'text-[var(--md-sys-color-primary)]'
                        }`}
                      >
                        {item.jurusan === 'NKPI' ? 'Nautika Kapal Penangkapan Ikan' : item.jurusan}
                      </span>
                    </td>

                    <td className="p-3.5 text-left align-middle">
                      <span className="text-[var(--md-sys-color-on-surface)] block font-medium [overflow-wrap:anywhere]">
                        {item.asalSekolah || '-'}
                      </span>
                      <span className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] block [overflow-wrap:anywhere]">
                        {item.penerimaan}
                        {item.tanggalDiterima ? ` (${formatDateIndo(item.tanggalDiterima)})` : ''}
                      </span>
                    </td>

                    <td className="p-3.5 pr-5 text-right whitespace-nowrap align-middle" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenEdit?.(item)}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] hover:text-amber-600 dark:hover:text-amber-300 rounded-full hover:bg-[var(--md-sys-color-surface-container-high)] transition-colors"
                          title="Edit Data Taruna"
                          aria-label={`Edit ${item.namaLengkap}`}
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenPrint(item)}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-primary)] rounded-full hover:bg-[var(--md-sys-color-surface-container-high)] transition-colors"
                          title="Cetak Lembar Folio Resmi"
                          aria-label={`Cetak ${item.namaLengkap}`}
                        >
                          <Printer className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenHapus?.(item)}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--md-sys-color-error)] hover:bg-[var(--md-sys-color-error-container)]/70 rounded-full transition-colors"
                          title="Hapus Data Taruna"
                          aria-label={`Hapus ${item.namaLengkap}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
