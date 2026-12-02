import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  deleteDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, emailToKey, handleFirestoreError, OperationType } from '../firebase';
import { ITaruna, JurusanTaruna, TingkatTaruna } from '../types/taruna';

export interface AuthorizedEditorRecord {
  id: string;
  email: string;
  nama: string;
  jabatan: string;
  active: boolean;
  addedByUid: string;
}

function buildPublicSummary(taruna: ITaruna, uid: string, isCreate: boolean) {
  const base: Record<string, unknown> = {
    id: taruna.id,
    isPublic: true,
    nit: (taruna.nit || '').slice(0, 32),
    namaLengkap: (taruna.namaLengkap || 'Taruna').slice(0, 150),
    jenisKelamin: taruna.jenisKelamin === 'Perempuan' ? 'Perempuan' : 'Laki-laki',
    kelas: (taruna.kelas || 'X').slice(0, 40),
    jurusan: (taruna.jurusan || 'Nautika Kapal Penangkapan Ikan').slice(0, 80),
    rombel: (taruna.rombel || '1').slice(0, 20),
    tingkat: (taruna.tingkat || 'Taruna Tingkat I (Kelas X)').slice(0, 60),
    penerimaan: taruna.penerimaan === 'Pindahan' ? 'Pindahan' : 'Baru',
    status: (taruna.status || 'AKTIF').slice(0, 32),
    kabupatenKota: (taruna.alamat?.kabupatenKota || 'Kota Kupang').slice(0, 100),
    alatTransportasi: (taruna.alamat?.alatTransportasi || 'Motor').slice(0, 80),
    penerimaKip: taruna.bansosKip?.penerimaKip === 'Ya' ? 'Ya' : 'Tidak',
    fotoResmiUrl: (taruna.fotoResmiUrl || '').slice(0, 500),
    updatedByUid: uid,
    updatedAt: serverTimestamp(),
  };

  if (isCreate) {
    base.createdAt = serverTimestamp();
  }
  return base;
}

function buildFullTarunaDoc(taruna: ITaruna, uid: string, isCreate: boolean) {
  const base: Record<string, unknown> = {
    id: taruna.id,
    nit: (taruna.nit || '').slice(0, 32),
    nisn: (taruna.nisn || '0000000000').slice(0, 20),
    nik: (taruna.nik || '').slice(0, 20),
    namaLengkap: (taruna.namaLengkap || 'Taruna').slice(0, 150),
    jenisKelamin: taruna.jenisKelamin === 'Perempuan' ? 'Perempuan' : 'Laki-laki',
    kelas: (taruna.kelas || 'X').slice(0, 40),
    jurusan: (taruna.jurusan || 'Nautika Kapal Penangkapan Ikan').slice(0, 80),
    penerimaan: taruna.penerimaan === 'Pindahan' ? 'Pindahan' : 'Baru',
    status: (taruna.status || 'AKTIF').slice(0, 32),
    payload: JSON.parse(JSON.stringify(taruna)),
    updatedByUid: uid,
    updatedAt: serverTimestamp(),
  };

  if (isCreate) {
    base.createdAt = serverTimestamp();
  }
  return base;
}

export function maskTarunaForPublic(t: ITaruna): ITaruna {
  return {
    ...t,
    nik: 'Terlindungi (Mode Baca)',
    noKk: '-',
    noAktaLahir: '-',
    noTelepon: '-',
    email: '-',
    noSuratMutasi: t.noSuratMutasi ? 'Terdaftar' : '-',
    alamat: {
      ...t.alamat,
      alamatJalan: 'Mode Baca Publik',
      dusun: '-',
      rt: '-',
      rw: '-',
      kodePos: '-',
    },
    bansosKip: {
      ...t.bansosKip,
      nomorKip: t.bansosKip?.penerimaKip === 'Ya' ? 'Terdaftar' : '-',
      noRekening: '-',
      rekeningAtasNama: '-',
      noPkh: '-',
    },
    keluarga: [],
  };
}

export function subscribePublicTaruna(
  onData: (list: ITaruna[], fromCloud: boolean) => void
): () => void {
  const q = query(collection(db, 'taruna_public'), where('isPublic', '==', true));
  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onData([], false);
        return;
      }
      const mapped: ITaruna[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: String(data.id || d.id),
          nit: String(data.nit || ''),
          nisn: 'Terlindungi',
          nik: 'Terlindungi (Mode Baca)',
          noKk: '-',
          noAktaLahir: '-',
          namaLengkap: String(data.namaLengkap || ''),
          namaPanggilan: '',
          jenisKelamin: data.jenisKelamin === 'Perempuan' ? 'Perempuan' : 'Laki-laki',
          tempatLahir: String(data.kabupatenKota || 'Kupang'),
          tanggalLahir: '',
          agama: '-',
          kewarganegaraan: 'WNI',
          noTelepon: '-',
          email: '-',
          tanggalInput: '-',
          sekolah: 'SMK MARITIM NUSANTARA KUPANG',
          kelas: String(data.kelas || ''),
          jurusan: String(data.jurusan || 'Nautika Kapal Penangkapan Ikan') as JurusanTaruna,
          rombel: String(data.rombel || '1'),
          tingkat: String(data.tingkat || 'Taruna Tingkat I (Kelas X)') as TingkatTaruna,
          penerimaan: data.penerimaan === 'Pindahan' ? 'Pindahan' : 'Baru',
          asalSekolah: '-',
          tanggalDiterima: '',
          status: (data.status as ITaruna['status']) || 'AKTIF',
          fotoResmiUrl: String(data.fotoResmiUrl || ''),
          alamat: {
            alamatJalan: 'Mode Baca Publik',
            rt: '-',
            rw: '-',
            desaKelurahan: String(data.kabupatenKota || 'Kota Kupang'),
            kecamatan: '-',
            kabupatenKota: String(data.kabupatenKota || 'Kota Kupang'),
            provinsi: 'Nusa Tenggara Timur',
            kodePos: '-',
            tinggalBersama: 'Orang Tua',
            alatTransportasi: String(data.alatTransportasi || 'Motor'),
          },
          bansosKip: {
            penerimaKip: data.penerimaKip === 'Ya' ? 'Ya' : 'Tidak',
          },
          pendidikanAsal: {
            jenjang: 'SMP/MTs/Paket B',
            namaInstitusi: '-',
            statusIjazahSmp: 'Sudah diberikan',
          },
          rekamFisik: {
            statusButaWarna: 'Normal',
          },
          keluarga: [],
        };
      });
      onData(mapped, true);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'taruna_public');
    }
  );
}

export function subscribeEditorTaruna(
  onData: (list: ITaruna[], isEmptyCloud: boolean) => void
): () => void {
  const q = query(collection(db, 'taruna'), where('id', '>', ''));
  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onData([], true);
        return;
      }
      const mapped: ITaruna[] = snapshot.docs.map((d) => {
        const data = d.data();
        if (data.payload && typeof data.payload === 'object') {
          return data.payload as ITaruna;
        }
        return data as unknown as ITaruna;
      });
      onData(mapped, false);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'taruna');
    }
  );
}

export async function saveTarunaToFirestore(taruna: ITaruna): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Pengguna belum masuk.');

  const batch = writeBatch(db);
  const tarunaRef = doc(db, 'taruna', taruna.id);
  const publicRef = doc(db, 'taruna_public', taruna.id);

  batch.set(tarunaRef, buildFullTarunaDoc(taruna, uid, true));
  batch.set(publicRef, buildPublicSummary(taruna, uid, true));

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `taruna/${taruna.id}`);
  }
}

export async function updateTarunaInFirestore(taruna: ITaruna): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Pengguna belum masuk.');

  const batch = writeBatch(db);
  const tarunaRef = doc(db, 'taruna', taruna.id);
  const publicRef = doc(db, 'taruna_public', taruna.id);

  batch.update(tarunaRef, buildFullTarunaDoc(taruna, uid, false));
  batch.update(publicRef, buildPublicSummary(taruna, uid, false));

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `taruna/${taruna.id}`);
  }
}

export async function deleteTarunaFromFirestore(tarunaId: string): Promise<void> {
  const batch = writeBatch(db);
  batch.delete(doc(db, 'taruna', tarunaId));
  batch.delete(doc(db, 'taruna_public', tarunaId));

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `taruna/${tarunaId}`);
  }
}

export async function seedInitialTarunaToFirestore(initialList: ITaruna[]): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Pengguna belum masuk.');

  const batch = writeBatch(db);
  for (const item of initialList) {
    batch.set(doc(db, 'taruna', item.id), buildFullTarunaDoc(item, uid, true));
    batch.set(doc(db, 'taruna_public', item.id), buildPublicSummary(item, uid, true));
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'taruna');
  }
}

export function subscribeAuthorizedEditors(
  onData: (editors: AuthorizedEditorRecord[]) => void
): () => void {
  const q = query(collection(db, 'editors'), where('email', '>', ''));
  return onSnapshot(
    q,
    (snapshot) => {
      const list: AuthorizedEditorRecord[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          email: String(data.email || ''),
          nama: String(data.nama || ''),
          jabatan: String(data.jabatan || 'Editor'),
          active: data.active === true,
          addedByUid: String(data.addedByUid || ''),
        };
      });
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'editors');
    }
  );
}

export async function addAuthorizedEditor(
  email: string,
  nama: string,
  jabatan: string
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin belum masuk.');

  const normalizedEmail = email.trim().toLowerCase();
  const key = emailToKey(normalizedEmail);
  const ref = doc(db, 'editors', key);

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        nama: nama.trim().slice(0, 120),
        jabatan: (jabatan.trim() || 'Editor Buku Induk').slice(0, 80),
        active: true,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        email: normalizedEmail,
        nama: nama.trim().slice(0, 120),
        jabatan: (jabatan.trim() || 'Editor Buku Induk').slice(0, 80),
        active: true,
        addedByUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `editors/${key}`);
  }
}

export async function toggleAuthorizedEditorActive(
  editorId: string,
  nextActive: boolean
): Promise<void> {
  const ref = doc(db, 'editors', editorId);
  try {
    await updateDoc(ref, {
      active: nextActive,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `editors/${editorId}`);
  }
}

export async function removeAuthorizedEditor(editorId: string): Promise<void> {
  const ref = doc(db, 'editors', editorId);
  try {
    await deleteDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `editors/${editorId}`);
  }
}
