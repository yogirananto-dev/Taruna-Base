import React from 'react';
import { IDataKeluarga } from '../../types/taruna';
import { formatDateIndo } from '../../utils/dateFormatter';

export interface KeluargaPersonInput {
  id?: string;
  nama: string;
  tempatLahir: string;
  tanggalLahir: string;
  agama: string;
  nik: string;
  pendidikanTerakhir: string;
  kebutuhanKhusus: string;
  pekerjaan: string;
  penghasilan: string;
}

export interface KeluargaFormState {
  ayah: KeluargaPersonInput;
  ibu: KeluargaPersonInput;
  wali: KeluargaPersonInput;
}

const AGAMA_OPTIONS = [
  'Katolik',
  'Kristen',
  'Islam',
  'Hindu',
  'Buddha',
  'Konghucu',
  'Kepercayaan Terhadap Tuhan YME',
];

const PENDIDIKAN_OPTIONS = [
  'Tidak Sekolah',
  'Putus SD',
  'SD/Sederajat',
  'SMP/Sederajat',
  'SMA/SMK/Sederajat',
  'D1/D2/D3',
  'D4/S1',
  'S2',
  'S3',
];

const KEBUTUHAN_KHUSUS_OPTIONS = [
  'Tidak ada',
  'Tuna Netra',
  'Tuna Rungu',
  'Tuna Wicara',
  'Tuna Daksa',
  'Tuna Grahita',
  'Kesulitan Belajar',
  'Lainnya',
];

const PENGHASILAN_OPTIONS = [
  'Tidak berpenghasilan',
  'Kurang dari Rp 500.000',
  'Rp 500.000 - Rp 999.999',
  'Rp 1.000.000 - Rp 1.999.999',
  'Rp 2.000.000 - Rp 4.999.999',
  'Rp 5.000.000 - Rp 20.000.000',
  'Lebih dari Rp 20.000.000',
];

export function createEmptyKeluargaPerson(defaults?: Partial<KeluargaPersonInput>): KeluargaPersonInput {
  return {
    nama: '',
    tempatLahir: '',
    tanggalLahir: '',
    agama: 'Katolik',
    nik: '',
    pendidikanTerakhir: 'SMA/SMK/Sederajat',
    kebutuhanKhusus: 'Tidak ada',
    pekerjaan: '',
    penghasilan: 'Rp 1.000.000 - Rp 1.999.999',
    ...defaults,
  };
}

export function createInitialKeluargaState(): KeluargaFormState {
  return {
    ayah: createEmptyKeluargaPerson(),
    ibu: createEmptyKeluargaPerson(),
    wali: createEmptyKeluargaPerson({
      agama: '',
      pendidikanTerakhir: '',
      kebutuhanKhusus: 'Tidak ada',
      penghasilan: '',
    }),
  };
}

export function keluargaArrayToFormState(keluarga: IDataKeluarga[] = []): KeluargaFormState {
  const findByHubungan = (hub: 'AYAH' | 'IBU' | 'WALI') =>
    keluarga.find((k) => k.hubungan === hub);

  const mapPerson = (
    rec: IDataKeluarga | undefined,
    fallback: KeluargaPersonInput
  ): KeluargaPersonInput => {
    if (!rec) return fallback;
    return {
      id: rec.id,
      nama: rec.nama || '',
      tempatLahir: rec.tempatLahir || '',
      tanggalLahir: rec.tanggalLahir || '',
      agama: rec.agama || fallback.agama,
      nik: rec.nik || '',
      pendidikanTerakhir: rec.pendidikanTerakhir || fallback.pendidikanTerakhir,
      kebutuhanKhusus: rec.kebutuhanKhusus || 'Tidak ada',
      pekerjaan: rec.pekerjaan || '',
      penghasilan: rec.penghasilan || fallback.penghasilan,
    };
  };

  const defaults = createInitialKeluargaState();
  return {
    ayah: mapPerson(findByHubungan('AYAH'), defaults.ayah),
    ibu: mapPerson(findByHubungan('IBU'), defaults.ibu),
    wali: mapPerson(findByHubungan('WALI'), defaults.wali),
  };
}

export function keluargaFormStateToArray(
  state: KeluargaFormState,
  defaultAlamat: string,
  defaultTelepon: string
): IDataKeluarga[] {
  const result: IDataKeluarga[] = [];
  const entries: { hubungan: 'AYAH' | 'IBU' | 'WALI'; person: KeluargaPersonInput }[] = [
    { hubungan: 'AYAH', person: state.ayah },
    { hubungan: 'IBU', person: state.ibu },
    { hubungan: 'WALI', person: state.wali },
  ];

  for (const { hubungan, person } of entries) {
    const hasContent =
      person.nama.trim() ||
      person.nik.trim() ||
      person.pekerjaan.trim() ||
      person.tempatLahir.trim() ||
      person.tanggalLahir.trim();

    if (!hasContent && hubungan === 'WALI') {
      continue;
    }

    if (!hasContent && hubungan !== 'WALI') {
      continue;
    }

    result.push({
      id: person.id || `kel-${Date.now()}-${hubungan.toLowerCase()}`,
      hubungan,
      nama: person.nama.trim(),
      tempatLahir: person.tempatLahir.trim(),
      tanggalLahir: person.tanggalLahir,
      agama: person.agama,
      nik: person.nik.trim(),
      pendidikanTerakhir: person.pendidikanTerakhir,
      kebutuhanKhusus: person.kebutuhanKhusus || 'Tidak ada',
      pekerjaan: person.pekerjaan.trim() || '-',
      penghasilan: person.penghasilan || '-',
      alamat: defaultAlamat,
      noTelepon: defaultTelepon,
      statusHidup: true,
    });
  }

  return result;
}

interface PersonBlockProps {
  kodeBagian: string;
  judul: string;
  subJudul: string;
  labelNama: string;
  placeholderNama: string;
  person: KeluargaPersonInput;
  onChange: (updated: KeluargaPersonInput) => void;
  isWali?: boolean;
}

const PersonKeluargaBlock: React.FC<PersonBlockProps> = ({
  kodeBagian,
  judul,
  subJudul,
  labelNama,
  placeholderNama,
  person,
  onChange,
  isWali = false,
}) => {
  const inputClass =
    'w-full min-h-[44px] px-3.5 py-2 bg-[var(--md-sys-color-surface-container-lowest)] border border-[var(--md-sys-color-outline-variant)] rounded-xl text-xs text-[var(--md-sys-color-on-surface)] focus:outline-hidden focus:ring-2 focus:ring-[var(--md-sys-color-primary)]';

  const hasCustomPenghasilan =
    Boolean(person.penghasilan) && !PENGHASILAN_OPTIONS.includes(person.penghasilan);
  const hasCustomAgama = Boolean(person.agama) && !AGAMA_OPTIONS.includes(person.agama);
  const hasCustomPendidikan =
    Boolean(person.pendidikanTerakhir) &&
    !PENDIDIKAN_OPTIONS.includes(person.pendidikanTerakhir);
  const hasCustomKebutuhan =
    Boolean(person.kebutuhanKhusus) &&
    !KEBUTUHAN_KHUSUS_OPTIONS.includes(person.kebutuhanKhusus);

  return (
    <div className="p-5 rounded-2xl border border-[var(--md-sys-color-outline-variant)]/70 bg-[var(--md-sys-color-surface-container-low)]/70 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--md-sys-color-outline-variant)]/60 pb-2.5">
        <h4 className="font-bold text-[var(--md-sys-color-on-surface)] tracking-wide text-xs">
          {kodeBagian}. {judul}
        </h4>
        <span className="text-[11px] text-[var(--md-sys-color-primary)] font-medium">
          {subJudul}
        </span>
      </div>

      {/* Baris 1: Nama & NIK */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div>
          <label className="font-semibold text-[var(--md-sys-color-on-surface)] block mb-1.5">
            {labelNama}
          </label>
          <input
            type="text"
            value={person.nama}
            onChange={(e) => onChange({ ...person, nama: e.target.value })}
            placeholder={placeholderNama}
            className={`${inputClass} font-medium`}
          />
        </div>

        <div>
          <label className="font-semibold text-[var(--md-sys-color-on-surface)] block mb-1.5">
            Nomor Induk Kependudukan (NIK)
          </label>
          <input
            type="text"
            value={person.nik}
            onChange={(e) => onChange({ ...person, nik: e.target.value })}
            placeholder="Contoh: 5371012345670001"
            className={`${inputClass} font-mono tabular-nums`}
          />
        </div>
      </div>

      {/* Baris 2: Tempat & Tanggal Lahir, Agama */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <div>
          <label className="font-semibold text-[var(--md-sys-color-on-surface)] block mb-1.5">
            Tempat Lahir
          </label>
          <input
            type="text"
            value={person.tempatLahir}
            onChange={(e) => onChange({ ...person, tempatLahir: e.target.value })}
            placeholder="Contoh: Kupang"
            className={inputClass}
          />
        </div>

        <div>
          <label className="font-semibold text-[var(--md-sys-color-on-surface)] block mb-1.5">
            Tanggal Lahir{' '}
            {person.tanggalLahir && (
              <span className="text-[var(--md-sys-color-primary)] font-normal">
                ({formatDateIndo(person.tanggalLahir)})
              </span>
            )}
          </label>
          <input
            type="date"
            value={person.tanggalLahir}
            onChange={(e) => onChange({ ...person, tanggalLahir: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className="font-semibold text-[var(--md-sys-color-on-surface)] block mb-1.5">
            Agama
          </label>
          <select
            value={person.agama}
            onChange={(e) => onChange({ ...person, agama: e.target.value })}
            className={inputClass}
          >
            {isWali && <option value="">- Pilih Agama -</option>}
            {hasCustomAgama && <option value={person.agama}>{person.agama}</option>}
            {AGAMA_OPTIONS.map((ag) => (
              <option key={ag} value={ag}>
                {ag === 'Kristen' ? 'Kristen Protestan' : ag}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Baris 3: Pendidikan Terakhir, Kebutuhan Khusus, Pekerjaan, Penghasilan */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div>
          <label className="font-semibold text-[var(--md-sys-color-on-surface)] block mb-1.5">
            Pendidikan Terakhir
          </label>
          <select
            value={person.pendidikanTerakhir}
            onChange={(e) => onChange({ ...person, pendidikanTerakhir: e.target.value })}
            className={inputClass}
          >
            {isWali && <option value="">- Pilih Pendidikan -</option>}
            {hasCustomPendidikan && (
              <option value={person.pendidikanTerakhir}>{person.pendidikanTerakhir}</option>
            )}
            {PENDIDIKAN_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-semibold text-[var(--md-sys-color-on-surface)] block mb-1.5">
            Kebutuhan Khusus
          </label>
          <select
            value={person.kebutuhanKhusus}
            onChange={(e) => onChange({ ...person, kebutuhanKhusus: e.target.value })}
            className={inputClass}
          >
            {hasCustomKebutuhan && (
              <option value={person.kebutuhanKhusus}>{person.kebutuhanKhusus}</option>
            )}
            {KEBUTUHAN_KHUSUS_OPTIONS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-semibold text-[var(--md-sys-color-on-surface)] block mb-1.5">
            Pekerjaan
          </label>
          <input
            type="text"
            value={person.pekerjaan}
            onChange={(e) => onChange({ ...person, pekerjaan: e.target.value })}
            placeholder="Contoh: Nelayan/Wiraswasta"
            className={inputClass}
          />
        </div>

        <div>
          <label className="font-semibold text-[var(--md-sys-color-on-surface)] block mb-1.5">
            Penghasilan Rata-rata Perbulan
          </label>
          <select
            value={person.penghasilan}
            onChange={(e) => onChange({ ...person, penghasilan: e.target.value })}
            className={inputClass}
          >
            {isWali && <option value="">- Pilih Penghasilan -</option>}
            {hasCustomPenghasilan && (
              <option value={person.penghasilan}>{person.penghasilan}</option>
            )}
            {PENGHASILAN_OPTIONS.map((ph) => (
              <option key={ph} value={ph}>
                {ph}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

interface KeluargaFormSectionProps {
  value: KeluargaFormState;
  onChange: (next: KeluargaFormState) => void;
}

export const KeluargaFormSection: React.FC<KeluargaFormSectionProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="space-y-5">
      <PersonKeluargaBlock
        kodeBagian="D"
        judul="KETERANGAN AYAH KANDUNG"
        subJudul="Data Pokok Ayah Kandung Taruna"
        labelNama="Nama Ayah Kandung"
        placeholderNama="Contoh: Kornelius Totu"
        person={value.ayah}
        onChange={(ayah) => onChange({ ...value, ayah })}
      />

      <PersonKeluargaBlock
        kodeBagian="E"
        judul="KETERANGAN IBU KANDUNG"
        subJudul="Data Pokok Ibu Kandung Taruna"
        labelNama="Nama Ibu Kandung"
        placeholderNama="Contoh: Maria Bupu"
        person={value.ibu}
        onChange={(ibu) => onChange({ ...value, ibu })}
      />

      <PersonKeluargaBlock
        kodeBagian="F"
        judul="KETERANGAN WALI"
        subJudul="Opsional (Diisi jika tinggal bersama wali)"
        labelNama="Nama Wali"
        placeholderNama="Kosongkan jika tinggal bersama orang tua"
        person={value.wali}
        onChange={(wali) => onChange({ ...value, wali })}
        isWali
      />
    </div>
  );
};
