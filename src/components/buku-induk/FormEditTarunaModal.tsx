import React, { useState } from 'react';
import { X, Save, Edit3, AlertCircle, Lock } from 'lucide-react';
import { ITaruna, JurusanTaruna } from '../../types/taruna';
import { formatDateIndo } from '../../utils/dateFormatter';
import {
  KeluargaFormSection,
  KeluargaFormState,
  keluargaArrayToFormState,
  keluargaFormStateToArray,
} from './KeluargaFormSection';

interface FormEditTarunaModalProps {
  taruna: ITaruna;
  onClose: () => void;
  onSave: (updated: ITaruna) => void;
}

export const FormEditTarunaModal: React.FC<FormEditTarunaModalProps> = ({
  taruna,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState({
    // Bagian A
    nit: taruna.nit,
    nisn: taruna.nisn, // Readonly
    nik: taruna.nik,
    noKk: taruna.noKk || '',
    noAktaLahir: taruna.noAktaLahir || '',
    namaLengkap: taruna.namaLengkap,
    namaPanggilan: taruna.namaPanggilan || '',
    jenisKelamin: taruna.jenisKelamin,
    tempatLahir: taruna.tempatLahir,
    tanggalLahir: taruna.tanggalLahir,
    agama: taruna.agama,
    kewarganegaraan: taruna.kewarganegaraan,
    statusAnak: taruna.statusAnak || 'Kandung',
    anakKe: taruna.anakKe || 1,
    jumlahSaudaraKandung: taruna.jumlahSaudaraKandung ?? 0,
    jumlahSaudaraTiri: taruna.jumlahSaudaraTiri ?? 0,
    jumlahSaudaraAngkat: taruna.jumlahSaudaraAngkat ?? 0,
    bahasaSehariHari: taruna.bahasaSehariHari || 'Bahasa Indonesia',
    
    // Alamat
    alamatJalan: taruna.alamat.alamatJalan,
    dusun: taruna.alamat.dusun || '',
    rt: taruna.alamat.rt,
    rw: taruna.alamat.rw,
    desaKelurahan: taruna.alamat.desaKelurahan,
    kecamatan: taruna.alamat.kecamatan,
    kabupatenKota: taruna.alamat.kabupatenKota,
    provinsi: taruna.alamat.provinsi,
    kodePos: taruna.alamat.kodePos,
    tinggalBersama: taruna.alamat.tinggalBersama,
    alatTransportasi: taruna.alamat.alatTransportasi,
    jarakKm: taruna.alamat.jarakKm ?? 3.5,
    waktuTempuhMenit: taruna.alamat.waktuTempuhMenit ?? 20,
    noPkh: taruna.bansosKip.noPkh || '-',
    noTelepon: taruna.noTelepon || '',
    email: taruna.email || '',

    // Bagian B
    kelas: taruna.kelas.startsWith('X ') ? 'X' : taruna.kelas.startsWith('XI ') ? 'XI' : taruna.kelas.startsWith('XII') ? 'XII' : taruna.kelas,
    jurusan: taruna.jurusan,
    rombel: taruna.rombel || '1',
    penerimaan: taruna.penerimaan,
    tanggalDiterima: taruna.tanggalDiterima,
    noSuratMutasi: taruna.noSuratMutasi || '',

    // Bagian C
    asalSekolah: taruna.asalSekolah || '',
    alamatAsalSekolah: taruna.alamatAsalSekolah || taruna.pendidikanAsal.alamatAsalSekolah || '',
    statusIjazahSmp: taruna.pendidikanAsal.statusIjazahSmp || 'Belum diberikan',
    batasPenyerahanIjazah: taruna.pendidikanAsal.batasPenyerahanIjazah || '2026-01-01',
  });

  const [keluargaData, setKeluargaData] = useState<KeluargaFormState>(() =>
    keluargaArrayToFormState(taruna.keluarga)
  );

  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nit.trim()) {
      setError('NIT (Nomor Induk Taruna) tidak boleh kosong!');
      return;
    }
    if (!formData.namaLengkap.trim()) {
      setError('Nama Lengkap wajib diisi!');
      return;
    }

    let jurusanKode = 'NKPI';
    if (formData.jurusan === 'Teknika Kapal Niaga') jurusanKode = 'TKN';
    if (formData.jurusan === 'Nautika Kapal Niaga') jurusanKode = 'NKN';

    const updatedTaruna: ITaruna = {
      ...taruna,
      nit: formData.nit.trim(),
      nisn: taruna.nisn, // Tetap readonly
      nik: formData.nik.trim(),
      noKk: formData.noKk.trim(),
      noAktaLahir: formData.noAktaLahir.trim(),
      namaLengkap: formData.namaLengkap.trim(),
      namaPanggilan: formData.namaPanggilan.trim(),
      jenisKelamin: formData.jenisKelamin,
      tempatLahir: formData.tempatLahir.trim(),
      tanggalLahir: formData.tanggalLahir,
      agama: formData.agama,
      kewarganegaraan: formData.kewarganegaraan,
      statusAnak: formData.statusAnak,
      anakKe: Number(formData.anakKe),
      jumlahSaudaraKandung: Number(formData.jumlahSaudaraKandung),
      jumlahSaudaraTiri: Number(formData.jumlahSaudaraTiri),
      jumlahSaudaraAngkat: Number(formData.jumlahSaudaraAngkat),
      bahasaSehariHari: formData.bahasaSehariHari.trim(),
      noTelepon: formData.noTelepon.trim(),
      email: formData.email.trim(),
      kelas: `${formData.kelas} ${jurusanKode} ${formData.rombel}`.trim(),
      jurusan: formData.jurusan,
      rombel: formData.rombel,
      tingkat: formData.kelas === 'X' ? 'Taruna Tingkat I (Kelas X)' : formData.kelas === 'XI' ? 'Taruna Tingkat II (Kelas XI)' : 'Taruna Tingkat III (Kelas XII)',
      penerimaan: formData.penerimaan,
      asalSekolah: formData.asalSekolah.trim(),
      alamatAsalSekolah: formData.alamatAsalSekolah.trim(),
      noSuratMutasi: formData.penerimaan === 'Pindahan' ? formData.noSuratMutasi.trim() : undefined,
      tanggalDiterima: formData.tanggalDiterima,
      alamat: {
        ...taruna.alamat,
        alamatJalan: formData.alamatJalan,
        dusun: formData.dusun,
        rt: formData.rt,
        rw: formData.rw,
        desaKelurahan: formData.desaKelurahan,
        kecamatan: formData.kecamatan,
        kabupatenKota: formData.kabupatenKota,
        provinsi: formData.provinsi,
        kodePos: formData.kodePos,
        tinggalBersama: formData.tinggalBersama,
        alatTransportasi: formData.alatTransportasi,
        jarakKm: Number(formData.jarakKm),
        waktuTempuhMenit: Number(formData.waktuTempuhMenit),
      },
      bansosKip: {
        ...taruna.bansosKip,
        noPkh: formData.noPkh,
      },
      pendidikanAsal: {
        ...taruna.pendidikanAsal,
        asalSmk: formData.asalSekolah,
        alamatAsalSekolah: formData.alamatAsalSekolah,
        statusIjazahSmp: formData.statusIjazahSmp,
        batasPenyerahanIjazah: formData.batasPenyerahanIjazah,
      },
      keluarga: keluargaFormStateToArray(
        keluargaData,
        `${formData.alamatJalan}, ${formData.desaKelurahan}, ${formData.kabupatenKota}`.trim(),
        formData.noTelepon.trim()
      ),
    };

    onSave(updatedTaruna);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-[var(--md-sys-color-surface-container-lowest)] w-full max-w-4xl rounded-[28px] shadow-2xl border border-[var(--md-sys-color-outline-variant)]/70 overflow-hidden my-6">
        {/* Header Modal */}
        <div className="px-6 py-4 border-b border-[var(--md-sys-color-outline-variant)]/60 flex items-center justify-between bg-[var(--md-sys-color-surface-container-low)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] flex items-center justify-center">
              <Edit3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-[var(--md-sys-color-on-surface)] text-base">
                Edit Data Taruna: {taruna.namaLengkap}
              </h3>
              <p className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                NISN Readonly · NIT Dapat Diedit Manual · Kolom Sesuai Buku Induk
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] rounded-full transition-colors"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* BAGIAN A: KETERANGAN TARUNA */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
              <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                A. Keterangan Taruna
              </h4>
              <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">Identitas Taruna & Keluarga</span>
            </div>

            {/* Baris 1: NIT, NISN, NIK, No KK */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  NIT <span className="text-amber-600 font-normal">(Dapat Diubah)</span>
                </label>
                <input
                  type="text"
                  value={formData.nit}
                  onChange={(e) => setFormData({ ...formData, nit: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono font-bold text-blue-600 dark:text-blue-400"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1 mb-1">
                  <Lock className="w-3 h-3 text-slate-400" />
                  <span>NISN (Terkunci)</span>
                </label>
                <input
                  type="text"
                  value={formData.nisn}
                  disabled
                  readOnly
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-mono text-slate-500 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">NIK (16 Digit)</label>
                <input
                  type="text"
                  value={formData.nik}
                  onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">No KK (16 Digit)</label>
                <input
                  type="text"
                  value={formData.noKk}
                  onChange={(e) => setFormData({ ...formData, noKk: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono"
                />
              </div>
            </div>

            {/* Baris 2: Nama Lengkap, Nama Panggilan, Jenis Kelamin, No Akta Lahir */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="md:col-span-2">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={formData.namaLengkap}
                  onChange={(e) => setFormData({ ...formData, namaLengkap: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-medium"
                  required
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Nama Panggilan</label>
                <input
                  type="text"
                  value={formData.namaPanggilan}
                  onChange={(e) => setFormData({ ...formData, namaPanggilan: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Jenis Kelamin</label>
                <select
                  value={formData.jenisKelamin}
                  onChange={(e) => setFormData({ ...formData, jenisKelamin: e.target.value as any })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
            </div>

            {/* Baris 3: Tempat Lahir, Tanggal Lahir, Agama, No Akta Lahir */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Tempat Lahir</label>
                <input
                  type="text"
                  value={formData.tempatLahir}
                  onChange={(e) => setFormData({ ...formData, tempatLahir: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Tanggal Lahir <span className="text-blue-600 dark:text-blue-400 font-normal">({formatDateIndo(formData.tanggalLahir)})</span>
                </label>
                <input
                  type="date"
                  value={formData.tanggalLahir}
                  onChange={(e) => setFormData({ ...formData, tanggalLahir: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Agama</label>
                <select
                  value={formData.agama}
                  onChange={(e) => setFormData({ ...formData, agama: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                >
                  <option value="Katolik">Katolik</option>
                  <option value="Kristen">Kristen Protestan</option>
                  <option value="Islam">Islam</option>
                  <option value="Hindu">Hindu</option>
                  <option value="Buddha">Buddha</option>
                  <option value="Konghucu">Konghucu</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">No Akta Lahir</label>
                <input
                  type="text"
                  value={formData.noAktaLahir}
                  onChange={(e) => setFormData({ ...formData, noAktaLahir: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono"
                />
              </div>
            </div>

            {/* Baris 4: Kewarganegaraan, Status Anak, Anak ke, Bahasa Sehari-hari */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Kewarganegaraan</label>
                <select
                  value={formData.kewarganegaraan}
                  onChange={(e) => setFormData({ ...formData, kewarganegaraan: e.target.value as any })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                >
                  <option value="WNI">WNI</option>
                  <option value="WNA">WNA</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Status Anak</label>
                <select
                  value={formData.statusAnak}
                  onChange={(e) => setFormData({ ...formData, statusAnak: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                >
                  <option value="Kandung">Kandung</option>
                  <option value="Tiri">Tiri</option>
                  <option value="Angkat">Angkat</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Anak ke</label>
                <input
                  type="number"
                  min="1"
                  value={formData.anakKe}
                  onChange={(e) => setFormData({ ...formData, anakKe: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Bahasa Sehari-hari</label>
                <input
                  type="text"
                  value={formData.bahasaSehariHari}
                  onChange={(e) => setFormData({ ...formData, bahasaSehariHari: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
            </div>

            {/* Baris 5: Jumlah Saudara Kandung, Saudara Tiri, Saudara Angkat */}
            <div className="p-3 bg-white dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800">
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-2">
                Jumlah Saudara:
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <span className="text-[11px] text-slate-500 block mb-1">Saudara Kandung</span>
                  <input
                    type="number"
                    min="0"
                    value={formData.jumlahSaudaraKandung}
                    onChange={(e) => setFormData({ ...formData, jumlahSaudaraKandung: Number(e.target.value) })}
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block mb-1">Saudara Tiri</span>
                  <input
                    type="number"
                    min="0"
                    value={formData.jumlahSaudaraTiri}
                    onChange={(e) => setFormData({ ...formData, jumlahSaudaraTiri: Number(e.target.value) })}
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block mb-1">Saudara Angkat</span>
                  <input
                    type="number"
                    min="0"
                    value={formData.jumlahSaudaraAngkat}
                    onChange={(e) => setFormData({ ...formData, jumlahSaudaraAngkat: Number(e.target.value) })}
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Baris 6: Alamat Lengkap */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="md:col-span-2">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Jalan/Dusun</label>
                <input
                  type="text"
                  value={formData.alamatJalan}
                  onChange={(e) => setFormData({ ...formData, alamatJalan: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Nama Dusun</label>
                <input
                  type="text"
                  value={formData.dusun}
                  onChange={(e) => setFormData({ ...formData, dusun: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">RT</label>
                  <input
                    type="text"
                    value={formData.rt}
                    onChange={(e) => setFormData({ ...formData, rt: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-center"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">RW</label>
                  <input
                    type="text"
                    value={formData.rw}
                    onChange={(e) => setFormData({ ...formData, rw: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-center"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Kelurahan/Desa</label>
                <input
                  type="text"
                  value={formData.desaKelurahan}
                  onChange={(e) => setFormData({ ...formData, desaKelurahan: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Kecamatan</label>
                <input
                  type="text"
                  value={formData.kecamatan}
                  onChange={(e) => setFormData({ ...formData, kecamatan: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Kabupaten/Kota</label>
                <input
                  type="text"
                  value={formData.kabupatenKota}
                  onChange={(e) => setFormData({ ...formData, kabupatenKota: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Provinsi</label>
                <input
                  type="text"
                  value={formData.provinsi}
                  onChange={(e) => setFormData({ ...formData, provinsi: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
            </div>

            {/* Baris 7: Bertempat Tinggal Pada, Alat Transportasi, Jarak/Waktu Tempuh */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Bertempat Tinggal Pada</label>
                <select
                  value={formData.tinggalBersama}
                  onChange={(e) => setFormData({ ...formData, tinggalBersama: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                >
                  <option value="Orang Tua">Orang Tua</option>
                  <option value="Wali">Wali</option>
                  <option value="Asrama">Asrama</option>
                  <option value="Kos">Kos</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Alat Transportasi</label>
                <select
                  value={formData.alatTransportasi}
                  onChange={(e) => setFormData({ ...formData, alatTransportasi: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                >
                  <option value="Motor">Motor</option>
                  <option value="Sepeda">Sepeda</option>
                  <option value="Jalan kaki">Jalan kaki</option>
                  <option value="Angkutan umum">Angkutan umum</option>
                  <option value="Ojek">Ojek</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Jarak Tempuh (km)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.jarakKm}
                  onChange={(e) => setFormData({ ...formData, jarakKm: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Waktu Tempuh (menit)</label>
                <input
                  type="number"
                  value={formData.waktuTempuhMenit}
                  onChange={(e) => setFormData({ ...formData, waktuTempuhMenit: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
            </div>

            {/* Baris 8: Kode Pos, No PKH, Kontak */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Kode Pos</label>
                <input
                  type="text"
                  value={formData.kodePos}
                  onChange={(e) => setFormData({ ...formData, kodePos: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">No PKH</label>
                <input
                  type="text"
                  value={formData.noPkh}
                  onChange={(e) => setFormData({ ...formData, noPkh: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">No HP</label>
                <input
                  type="text"
                  value={formData.noTelepon}
                  onChange={(e) => setFormData({ ...formData, noTelepon: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* BAGIAN B: PENERIMAAN */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
              <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                B. Penerimaan
              </h4>
              <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">Jalur Masuk & Kelas</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Kelas</label>
                <select
                  value={formData.kelas}
                  onChange={(e) => setFormData({ ...formData, kelas: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-bold text-blue-600 dark:text-blue-400"
                >
                  <option value="X">X</option>
                  <option value="XI">XI</option>
                  <option value="XII">XII</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Program Keahlian</label>
                <select
                  value={formData.jurusan}
                  onChange={(e) => setFormData({ ...formData, jurusan: e.target.value as JurusanTaruna })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-medium"
                >
                  <option value="Nautika Kapal Penangkapan Ikan">Nautika Kapal Penangkapan Ikan</option>
                  <option value="Teknika Kapal Niaga">Teknika Kapal Niaga</option>
                  <option value="Nautika Kapal Niaga">Nautika Kapal Niaga</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Rombel/Paralel</label>
                <input
                  type="text"
                  value={formData.rombel}
                  onChange={(e) => setFormData({ ...formData, rombel: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-center font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Jenis Penerimaan</label>
                <select
                  value={formData.penerimaan}
                  onChange={(e) => setFormData({ ...formData, penerimaan: e.target.value as any })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-semibold"
                >
                  <option value="Baru">Baru</option>
                  <option value="Pindahan">Pindahan</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Tanggal Diterima <span className="text-blue-600 dark:text-blue-400 font-normal">({formatDateIndo(formData.tanggalDiterima)})</span>
                </label>
                <input
                  type="date"
                  value={formData.tanggalDiterima}
                  onChange={(e) => setFormData({ ...formData, tanggalDiterima: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  No. Surat Mutasi <span className="text-slate-400 font-normal">(Tidak wajib)</span>
                </label>
                <input
                  type="text"
                  value={formData.noSuratMutasi}
                  onChange={(e) => setFormData({ ...formData, noSuratMutasi: e.target.value })}
                  disabled={formData.penerimaan !== 'Pindahan'}
                  placeholder={formData.penerimaan === 'Pindahan' ? 'Contoh: 421/045/SMKN1/2026' : 'Hanya untuk Pindahan'}
                  className={`w-full px-3 py-2 rounded-lg font-mono ${
                    formData.penerimaan === 'Pindahan'
                      ? 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700'
                      : 'bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-slate-400 cursor-not-allowed'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* BAGIAN C: RIWAYAT PENDIDIKAN & BERKAS IJAZAH */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
              <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                C. Riwayat Pendidikan
              </h4>
              <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">Sekolah Asal &amp; Status Ijazah SMP/MTs/Paket B</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Sekolah Asal
                </label>
                <input
                  type="text"
                  value={formData.asalSekolah}
                  onChange={(e) => setFormData({ ...formData, asalSekolah: e.target.value })}
                  placeholder="Contoh: SMK Negeri 1 Kupang"
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Alamat Sekolah Asal</label>
                <input
                  type="text"
                  value={formData.alamatAsalSekolah}
                  onChange={(e) => setFormData({ ...formData, alamatAsalSekolah: e.target.value })}
                  placeholder="Jl. Soekarno, Oebobo, Kupang"
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Ijazah SMP/MTs/Paket B
                </label>
                <select
                  value={formData.statusIjazahSmp}
                  onChange={(e) => setFormData({ ...formData, statusIjazahSmp: e.target.value as any })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-semibold"
                >
                  <option value="Belum diberikan">Belum diberikan</option>
                  <option value="Sudah diberikan">Sudah diberikan</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Batas Penyerahan Ijazah <span className="text-blue-600 dark:text-blue-400 font-normal">({formatDateIndo(formData.batasPenyerahanIjazah)})</span>
                </label>
                <input
                  type="date"
                  value={formData.batasPenyerahanIjazah}
                  onChange={(e) => setFormData({ ...formData, batasPenyerahanIjazah: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* BAGIAN D, E, F: KETERANGAN AYAH KANDUNG, IBU KANDUNG, DAN WALI */}
          <KeluargaFormSection value={keluargaData} onChange={setKeluargaData} />

          {/* Tombol Aksi */}
          <div className="pt-4 border-t border-[var(--md-sys-color-outline-variant)]/60 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2 rounded-full border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)] font-semibold transition-colors"
            >
              Batalkan
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-6 py-2 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:opacity-95 font-semibold flex items-center gap-2 shadow-xs transition-opacity"
            >
              <Save className="w-4 h-4" />
              <span>Perbarui Data Taruna</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
