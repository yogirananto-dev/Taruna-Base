import React, { useState } from 'react';
import {
  X,
  Printer,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  LogOut,
  RotateCcw,
} from 'lucide-react';
import { ITaruna } from '../../types/taruna';
import { formatDateIndo } from '../../utils/dateFormatter';

interface BukuIndukDetailModalProps {
  taruna: ITaruna;
  canEdit: boolean;
  onClose: () => void;
  onOpenPrint: (taruna: ITaruna) => void;
  onOpenEdit: (taruna: ITaruna) => void;
  onOpenHapus: (taruna: ITaruna) => void;
  onUpdateTaruna?: (updated: ITaruna) => void;
}

export const BukuIndukDetailModal: React.FC<BukuIndukDetailModalProps> = ({
  taruna,
  canEdit,
  onClose,
  onOpenPrint,
  onOpenEdit,
  onOpenHapus,
  onUpdateTaruna,
}) => {
  const [showModalKeluar, setShowModalKeluar] = useState(false);
  const [statusKeluarPilihan, setStatusKeluarPilihan] = useState<'LULUS' | 'MUTASI_KELUAR' | 'DO'>('LULUS');
  const [alasanKeluar, setAlasanKeluar] = useState(
    'Telah menyelesaikan seluruh program pembelajaran dan lulus uji kompetensi keahlian.'
  );

  const batasTanggalStr = taruna.pendidikanAsal?.batasPenyerahanIjazah || '2026-01-01';
  const batasDate = new Date(batasTanggalStr);
  const now = new Date();
  const diffTime = now.getTime() - batasDate.getTime();
  const diffDays = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24)));
  const isIjazahBelum =
    taruna.pendidikanAsal?.statusIjazahSmp === 'Belum diberikan' ||
    taruna.pendidikanAsal?.statusIjazahSmp === 'Belum';

  const handleTandaiIjazahSudah = () => {
    if (!canEdit || !onUpdateTaruna) return;
    const updated: ITaruna = {
      ...taruna,
      pendidikanAsal: {
        ...taruna.pendidikanAsal,
        statusIjazahSmp: 'Sudah diberikan',
      },
    };
    onUpdateTaruna(updated);
  };

  const handleSimpanStatusKeluar = () => {
    if (!canEdit || !onUpdateTaruna) return;
    const updated: ITaruna = {
      ...taruna,
      status: statusKeluarPilihan,
      statusKeluar: statusKeluarPilihan,
      alasanKeluar: alasanKeluar,
      tanggalKeluar: '01/11/2026',
    };
    onUpdateTaruna(updated);
    setShowModalKeluar(false);
  };

  const handleBatalkanStatusKeluar = () => {
    if (!canEdit || !onUpdateTaruna) return;
    const updated: ITaruna = {
      ...taruna,
      status: 'AKTIF',
      statusKeluar: null,
      alasanKeluar: undefined,
      tanggalKeluar: undefined,
    };
    onUpdateTaruna(updated);
  };

  const formatJumlahSaudara = () => {
    const kandung = taruna.jumlahSaudaraKandung ?? 0;
    const tiri = taruna.jumlahSaudaraTiri ?? 0;
    const angkat = taruna.jumlahSaudaraAngkat ?? 0;

    const parts: string[] = [`Kandung ${kandung}`];
    if (tiri > 0) parts.push(`Tiri ${tiri}`);
    if (angkat > 0) parts.push(`Angkat ${angkat}`);
    return parts.join(', ');
  };

  const jarak =
    taruna.alamat.jarakKm !== undefined
      ? `${taruna.alamat.jarakKm.toString().replace('.', ',')} km`
      : '-';
  const waktu =
    taruna.alamat.waktuTempuhMenit !== undefined
      ? `${taruna.alamat.waktuTempuhMenit} menit`
      : '-';

  const susunanAlamat = canEdit
    ? [
        taruna.alamat.alamatJalan,
        taruna.alamat.dusun ? `Dusun ${taruna.alamat.dusun}` : '',
        `RT ${taruna.alamat.rt || '001'}/RW ${taruna.alamat.rw || '001'}`,
        taruna.alamat.desaKelurahan,
        taruna.alamat.kecamatan,
        taruna.alamat.kabupatenKota,
      ]
        .filter(Boolean)
        .join(', ')
    : `${taruna.alamat.kabupatenKota}, ${taruna.alamat.provinsi} (Mode Baca)`;

  const statusTextColor =
    taruna.status === 'LULUS'
      ? 'text-emerald-700 dark:text-emerald-300'
      : taruna.status === 'AKTIF'
      ? 'text-[var(--md-sys-color-primary)]'
      : 'text-[var(--md-sys-color-error)]';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-[var(--md-sys-color-surface-container-lowest)] w-full max-w-5xl rounded-[28px] shadow-2xl border border-[var(--md-sys-color-outline-variant)]/70 overflow-hidden my-6 max-h-[92vh] flex flex-col">
        {/* Material You Dialog Top Header */}
        <div className="px-6 py-5 border-b border-[var(--md-sys-color-outline-variant)]/60 flex flex-wrap items-center justify-between gap-4 bg-[var(--md-sys-color-surface-container-low)] shrink-0">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-bold text-[var(--md-sys-color-on-surface)]">
                Detail Data Taruna
              </h2>
              <span aria-hidden="true" className="text-[var(--md-sys-color-on-surface-variant)]">·</span>
              <span className={`text-xs font-bold uppercase tracking-wide ${statusTextColor}`}>
                {taruna.status}
              </span>
            </div>
            <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
              {taruna.namaLengkap}, NISN {taruna.nisn}, NIT {taruna.nit}
            </p>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            {canEdit && (
              <button
                type="button"
                onClick={() => onOpenEdit(taruna)}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-surface-container-lowest)] border border-[var(--md-sys-color-outline-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] transition-colors flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Data</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenPrint(taruna)}
              className="min-h-[44px] px-5 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:opacity-95 transition-opacity flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak Data</span>
            </button>
            {canEdit && (
              <button
                type="button"
                onClick={() => setShowModalKeluar(true)}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-surface-container-lowest)] border border-[var(--md-sys-color-outline-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] transition-colors flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Ubah Data Keluar</span>
              </button>
            )}
            {canEdit && taruna.status !== 'AKTIF' && (
              <button
                type="button"
                onClick={handleBatalkanStatusKeluar}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-surface-container-lowest)] border border-[var(--md-sys-color-outline-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Batalkan Status Keluar</span>
              </button>
            )}
            {canEdit && (
              <button
                type="button"
                onClick={() => onOpenHapus(taruna)}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-error-container)] text-[var(--md-sys-color-on-error-container)] hover:opacity-90 transition-opacity flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus Data</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-full border border-[var(--md-sys-color-outline-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-5 sm:p-7 md:p-8 overflow-y-auto flex-1 space-y-6 sm:space-y-8 text-xs text-[var(--md-sys-color-on-surface)]">
          {/* SECTION A: KETERANGAN TARUNA */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[var(--md-sys-color-on-surface)] pb-2 border-b border-[var(--md-sys-color-outline-variant)]/60">
              A. Keterangan Taruna
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 sm:gap-y-3.5 text-xs leading-normal">
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">NIT</span>
                <span className="font-semibold font-mono truncate whitespace-nowrap">{taruna.nit}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">NISN</span>
                <span className="font-semibold font-mono truncate whitespace-nowrap">{taruna.nisn}</span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Nama Lengkap</span>
                <span className="font-semibold truncate whitespace-nowrap" title={taruna.namaLengkap}>{taruna.namaLengkap}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Nama Panggilan</span>
                <span className="font-medium truncate whitespace-nowrap">{taruna.namaPanggilan || '-'}</span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Jenis Kelamin</span>
                <span className="font-medium truncate whitespace-nowrap">{taruna.jenisKelamin}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Tempat/Tanggal Lahir</span>
                <span className="font-medium truncate whitespace-nowrap">
                  {taruna.tanggalLahir
                    ? `${taruna.tempatLahir}, ${formatDateIndo(taruna.tanggalLahir)}`
                    : taruna.tempatLahir}
                </span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Agama</span>
                <span className="font-medium truncate whitespace-nowrap">{taruna.agama}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">NIK</span>
                <span className="font-semibold font-mono truncate whitespace-nowrap">{taruna.nik}</span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">No KK</span>
                <span className="font-semibold font-mono truncate whitespace-nowrap">{taruna.noKk || '-'}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">No Akta Lahir</span>
                <span className="font-medium font-mono truncate whitespace-nowrap">{taruna.noAktaLahir || '-'}</span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Kewarganegaraan</span>
                <span className="font-medium truncate whitespace-nowrap">{taruna.kewarganegaraan}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Status Anak</span>
                <span className="font-medium truncate whitespace-nowrap">{taruna.statusAnak || 'Kandung'}</span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Anak ke</span>
                <span className="font-medium truncate whitespace-nowrap">{taruna.anakKe ?? '-'}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Jumlah Saudara</span>
                <span className="font-medium truncate whitespace-nowrap">
                  {canEdit ? formatJumlahSaudara() : '-'}
                </span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Bahasa Sehari-hari</span>
                <span className="font-medium truncate whitespace-nowrap">{taruna.bahasaSehariHari || 'Bahasa Indonesia'}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Alamat</span>
                <span className="font-medium truncate whitespace-nowrap" title={susunanAlamat}>{susunanAlamat}</span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Provinsi</span>
                <span className="font-medium truncate whitespace-nowrap">{taruna.alamat.provinsi}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Kode Pos</span>
                <span className="font-medium font-mono truncate whitespace-nowrap">{taruna.alamat.kodePos || '-'}</span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Bertempat Tinggal Pada</span>
                <span className="font-medium truncate whitespace-nowrap">{taruna.alamat.tinggalBersama}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Alat Transportasi</span>
                <span className="font-medium truncate whitespace-nowrap">{taruna.alamat.alatTransportasi}</span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Jarak/Waktu Tempuh</span>
                <span className="font-medium truncate whitespace-nowrap">{jarak}/{waktu}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">No PKH</span>
                <span className="font-medium truncate whitespace-nowrap">{taruna.bansosKip.noPkh || '-'}</span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">No HP</span>
                <span className="font-semibold font-mono truncate whitespace-nowrap">{taruna.noTelepon || '-'}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Email</span>
                <span className="font-medium truncate whitespace-nowrap" title={taruna.email}>{taruna.email || '-'}</span>
              </div>
            </div>
          </div>

          {/* SECTION B: PENERIMAAN */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[var(--md-sys-color-on-surface)] pb-2 border-b border-[var(--md-sys-color-outline-variant)]/60">
              B. Penerimaan
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 sm:gap-y-3.5 text-xs leading-normal">
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Kelas/Program</span>
                <span className="font-bold truncate whitespace-nowrap">{taruna.kelas}</span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Jenis Penerimaan</span>
                <span className="font-semibold truncate whitespace-nowrap">{taruna.penerimaan}</span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Tanggal Diterima</span>
                <span className="font-medium truncate whitespace-nowrap">
                  {taruna.tanggalDiterima ? formatDateIndo(taruna.tanggalDiterima) : '-'}
                </span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">No. Surat Mutasi</span>
                <span className="font-semibold font-mono truncate whitespace-nowrap">
                  {taruna.noSuratMutasi || '-'}
                </span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Rombel</span>
                <span className="font-semibold truncate whitespace-nowrap">{taruna.rombel || '1'}</span>
              </div>
              <div className="min-w-0" />
            </div>
          </div>

          {/* SECTION C: RIWAYAT PENDIDIKAN */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[var(--md-sys-color-on-surface)] pb-2 border-b border-[var(--md-sys-color-outline-variant)]/60">
              C. Riwayat Pendidikan
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 sm:gap-y-3.5 text-xs leading-normal">
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Sekolah Asal</span>
                <span className="font-semibold truncate whitespace-nowrap" title={taruna.asalSekolah}>
                  {taruna.asalSekolah || '-'}
                </span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Alamat Sekolah Asal</span>
                <span
                  className="font-medium truncate whitespace-nowrap"
                  title={taruna.alamatAsalSekolah || taruna.pendidikanAsal?.alamatAsalSekolah}
                >
                  {taruna.alamatAsalSekolah || taruna.pendidikanAsal?.alamatAsalSekolah || '-'}
                </span>
              </div>

              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Ijazah SMP/MTs/Paket B</span>
                <span
                  className={`font-semibold truncate whitespace-nowrap ${
                    isIjazahBelum
                      ? 'text-amber-700 dark:text-amber-300'
                      : 'text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {taruna.pendidikanAsal?.statusIjazahSmp || '-'}
                </span>
              </div>
              <div className="flex items-center min-w-0">
                <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">Batas Penyerahan</span>
                <span className="font-medium truncate whitespace-nowrap">
                  {taruna.pendidikanAsal?.batasPenyerahanIjazah
                    ? formatDateIndo(batasTanggalStr)
                    : '-'}
                </span>
              </div>
            </div>

            {canEdit && isIjazahBelum && (
              <div className="mt-4 space-y-3">
                <div className="p-4 rounded-2xl bg-amber-100/80 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <p className="text-xs font-medium">
                    Terlambat {diffDays > 0 ? diffDays : 300} hari sejak batas penyerahan. Segera minta ijazah asli ke taruna.
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={handleTandaiIjazahSudah}
                    className="min-h-[44px] px-5 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] hover:opacity-90 transition-opacity inline-flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Tandai Ijazah Sudah</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* SECTION D, E, F: KETERANGAN ORANG TUA & WALI */}
          {canEdit && (
            <div className="space-y-6">
              {[
                { kode: 'D', judul: 'Keterangan Ayah Kandung', hub: 'AYAH' as const, labelNama: 'Nama Ayah Kandung' },
                { kode: 'E', judul: 'Keterangan Ibu Kandung', hub: 'IBU' as const, labelNama: 'Nama Ibu Kandung' },
                { kode: 'F', judul: 'Keterangan Wali', hub: 'WALI' as const, labelNama: 'Nama Wali' },
              ].map((sec) => {
                const person = taruna.keluarga?.find((k) => k.hubungan === sec.hub);
                const ttl =
                  person?.tempatLahir && person?.tanggalLahir
                    ? `${person.tempatLahir}, ${formatDateIndo(person.tanggalLahir)}`
                    : person?.tempatLahir || (person?.tanggalLahir ? formatDateIndo(person.tanggalLahir) : '-');
                return (
                  <div key={sec.hub} className="space-y-4">
                    <h3 className="text-sm font-bold text-[var(--md-sys-color-on-surface)] pb-2 border-b border-[var(--md-sys-color-outline-variant)]/60">
                      {sec.kode}. {sec.judul}
                    </h3>
                    {!person ? (
                      <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                        Data {sec.judul.toLowerCase()} belum diisi.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 sm:gap-y-3.5 text-xs leading-normal">
                        <div className="flex items-center min-w-0">
                          <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">
                            {sec.labelNama}
                          </span>
                          <span className="font-semibold truncate whitespace-nowrap">{person.nama || '-'}</span>
                        </div>
                        <div className="flex items-center min-w-0">
                          <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">
                            Tempat/Tanggal Lahir
                          </span>
                          <span className="font-medium truncate whitespace-nowrap">{ttl}</span>
                        </div>

                        <div className="flex items-center min-w-0">
                          <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">
                            Agama
                          </span>
                          <span className="font-medium truncate whitespace-nowrap">{person.agama || '-'}</span>
                        </div>
                        <div className="flex items-center min-w-0">
                          <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">
                            NIK
                          </span>
                          <span className="font-semibold font-mono truncate whitespace-nowrap tabular-nums">
                            {person.nik || '-'}
                          </span>
                        </div>

                        <div className="flex items-center min-w-0">
                          <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">
                            Pendidikan Terakhir
                          </span>
                          <span className="font-medium truncate whitespace-nowrap">
                            {person.pendidikanTerakhir || '-'}
                          </span>
                        </div>
                        <div className="flex items-center min-w-0">
                          <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">
                            Kebutuhan Khusus
                          </span>
                          <span className="font-medium truncate whitespace-nowrap">
                            {person.kebutuhanKhusus || 'Tidak ada'}
                          </span>
                        </div>

                        <div className="flex items-center min-w-0">
                          <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">
                            Pekerjaan
                          </span>
                          <span className="font-medium truncate whitespace-nowrap">{person.pekerjaan || '-'}</span>
                        </div>
                        <div className="flex items-center min-w-0">
                          <span className="w-36 sm:w-44 shrink-0 text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">
                            Penghasilan/Bulan
                          </span>
                          <span className="font-medium truncate whitespace-nowrap">{person.penghasilan || '-'}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal Status Keluar */}
        {canEdit && showModalKeluar && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs">
            <div className="bg-[var(--md-sys-color-surface-container-lowest)] w-full max-w-md rounded-[28px] shadow-2xl border border-[var(--md-sys-color-outline-variant)] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--md-sys-color-outline-variant)]/60 pb-3">
                <h4 className="font-bold text-[var(--md-sys-color-on-surface)] text-sm">
                  Ubah Status Keluar/Mutasi
                </h4>
                <button
                  type="button"
                  onClick={() => setShowModalKeluar(false)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)]"
                  aria-label="Tutup"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold block mb-1.5 text-[var(--md-sys-color-on-surface)]">Status Baru</label>
                  <select
                    value={statusKeluarPilihan}
                    onChange={(e) =>
                      setStatusKeluarPilihan(e.target.value as 'LULUS' | 'MUTASI_KELUAR' | 'DO')
                    }
                    className="w-full min-h-[44px] px-4 py-2 border rounded-2xl bg-[var(--md-sys-color-surface-container-low)] border-[var(--md-sys-color-outline-variant)] font-semibold text-[var(--md-sys-color-on-surface)]"
                  >
                    <option value="LULUS">Lulus</option>
                    <option value="MUTASI_KELUAR">Mutasi Keluar</option>
                    <option value="DO">Drop Out (DO)</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold block mb-1.5 text-[var(--md-sys-color-on-surface)]">Keterangan/Alasan</label>
                  <textarea
                    rows={3}
                    value={alasanKeluar}
                    onChange={(e) => setAlasanKeluar(e.target.value)}
                    className="w-full px-4 py-3 border rounded-2xl bg-[var(--md-sys-color-surface-container-low)] border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface)]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[var(--md-sys-color-outline-variant)]/60">
                <button
                  type="button"
                  onClick={() => setShowModalKeluar(false)}
                  className="min-h-[44px] px-5 py-2 text-xs font-semibold rounded-full border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface-variant)]"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleSimpanStatusKeluar}
                  className="min-h-[44px] px-5 py-2 text-xs font-semibold rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:opacity-95"
                >
                  Simpan Status
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
