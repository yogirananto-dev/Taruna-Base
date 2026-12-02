import { ITaruna } from '../types/taruna';

export type JurusanKey =
  | 'Nautika Kapal Penangkapan Ikan'
  | 'Teknika Kapal Niaga'
  | 'Nautika Kapal Niaga';

export type TingkatKelasKey = 'X' | 'XI' | 'XII';
export type StatusKategoriKey = 'AKTIF' | 'LULUS' | 'MUTASI_KELUAR' | 'LAINNYA';
export type WilayahKey = 'KOTA_KUPANG' | 'KAB_KUPANG' | 'WILAYAH_LAIN';
export type TransportasiKey = 'MOTOR' | 'ANGKUTAN' | 'JALAN_KAKI';

export interface BukuIndukFilterPreset {
  jurusan?: 'ALL' | JurusanKey;
  kelas?: 'ALL' | TingkatKelasKey;
  kip?: 'ALL' | 'Ya' | 'Tidak';
  status?: 'ALL' | StatusKategoriKey;
  penerimaan?: 'ALL' | 'Baru' | 'Pindahan';
  jenisKelamin?: 'ALL' | 'Laki-laki' | 'Perempuan';
  wilayah?: 'ALL' | WilayahKey;
  transportasi?: 'ALL' | TransportasiKey;
}

export function normalizeJurusan(t: ITaruna): JurusanKey {
  const j = (t.jurusan || '').toUpperCase();
  const k = (t.kelas || '').toUpperCase();
  if (j.includes('TEKNIKA') || j === 'TKN' || j === 'TKPI' || k.includes('TKN') || k.includes('TKPI')) {
    return 'Teknika Kapal Niaga';
  }
  if (j.includes('NIAGA') || j === 'NKN' || k.includes('NKN')) {
    return 'Nautika Kapal Niaga';
  }
  return 'Nautika Kapal Penangkapan Ikan';
}

export function matchJurusan(t: ITaruna, program: string): boolean {
  if (!program || program === 'ALL') return true;
  return normalizeJurusan(t) === program;
}

export function extractTingkatKelas(t: ITaruna): TingkatKelasKey {
  const kelas = (t.kelas || '').trim().toUpperCase();
  const tingkat = (t.tingkat || '').trim().toUpperCase();

  if (kelas === 'XII' || kelas.startsWith('XII ') || tingkat.includes('XII') || tingkat.includes('TINGKAT III')) {
    return 'XII';
  }
  if (kelas === 'XI' || kelas.startsWith('XI ') || tingkat.includes('XI') || tingkat.includes('TINGKAT II')) {
    return 'XI';
  }
  return 'X';
}

export function normalizeStatusCategory(t: ITaruna): StatusKategoriKey {
  const st = (t.status || 'AKTIF').toUpperCase();
  if (st === 'AKTIF') return 'AKTIF';
  if (st === 'LULUS') return 'LULUS';
  if (st === 'MUTASI_KELUAR') return 'MUTASI_KELUAR';
  return 'LAINNYA';
}

export function classifyWilayah(t: ITaruna): WilayahKey {
  const kab = (t.alamat?.kabupatenKota || '').toLowerCase();
  if (kab.includes('kota kupang')) return 'KOTA_KUPANG';
  if (kab.includes('kabupaten kupang') || kab.includes('kab. kupang') || kab.includes('kupang tengah') || kab.includes('kupang timur') || kab.includes('kupang barat')) {
    return 'KAB_KUPANG';
  }
  return 'WILAYAH_LAIN';
}

export function classifyTransportasi(t: ITaruna): TransportasiKey | 'LAINNYA' {
  const tr = (t.alamat?.alatTransportasi || '').toLowerCase();
  if (tr.includes('jalan kaki')) return 'JALAN_KAKI';
  if (tr.includes('bus') || tr.includes('pete') || tr.includes('umum') || tr.includes('bemo') || tr.includes('angkot')) {
    return 'ANGKUTAN';
  }
  if (tr.includes('motor') || tr.includes('ojek')) return 'MOTOR';
  return 'LAINNYA';
}

export function countActiveRombel(list: ITaruna[]): number {
  const rombelKeys = new Set<string>();
  for (const t of list) {
    const k = (t.kelas || '').trim().toUpperCase();
    const r = (t.rombel || '1').trim().toUpperCase();
    if (k) {
      rombelKeys.add(`${k}::${r}`);
    }
  }
  return rombelKeys.size;
}
