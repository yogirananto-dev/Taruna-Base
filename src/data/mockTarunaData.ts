import { ITaruna } from '../types/taruna';

export const INITIAL_TARUNA_DATA: ITaruna[] = [
  {
    id: 'trn-yohanes-dami',
    nit: '2600010001',
    nisn: '0012345678',
    nik: '5371012345670001',
    noKk: '5371012345670002',
    noAktaLahir: '1234/2008',
    namaLengkap: 'Yohanes Dami',
    namaPanggilan: 'Yohan',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Kupang',
    tanggalLahir: '2008-05-12',
    agama: 'Katolik',
    kewarganegaraan: 'WNI',
    statusAnak: 'Kandung',
    anakKe: 2,
    jumlahSaudaraKandung: 3,
    jumlahSaudaraTiri: 0,
    jumlahSaudaraAngkat: 0,
    bahasaSehariHari: 'Bahasa Indonesia',
    noTelepon: '081234567890',
    email: 'yohanes@email.com',
    tanggalInput: '01/11/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI B',
    jurusan: 'Nautika Kapal Penangkapan Ikan',
    rombel: '2',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Negeri 1 Kupang',
    alamatAsalSekolah: 'Jl. Soekarno, Oebobo, Kupang',
    noSuratMutasi: '421/045/SMKN1/2026',
    tanggalDiterima: '2025-12-07',
    status: 'LULUS',
    statusKeluar: 'LULUS',
    alasanKeluar: 'Telah lulus uji kompetensi dan menyelesaikan masa studi.',
    tanggalKeluar: '01/11/2026',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Jl. El Tari',
      dusun: 'Otan Timur',
      rt: '030',
      rw: '007',
      desaKelurahan: 'Oebobo',
      kecamatan: 'Oebobo',
      kabupatenKota: 'Kota Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85361',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Motor',
      jarakKm: 3.5,
      waktuTempuhMenit: 20
    },
    bansosKip: {
      penerimaKip: 'Tidak',
      noPkh: '-'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Kupang',
      asalSmk: 'SMK Negeri 1 Kupang',
      alamatAsalSekolah: 'Jl. Soekarno, Oebobo, Kupang',
      statusIjazahSmp: 'Belum diberikan',
      batasPenyerahanIjazah: '2026-01-01'
    },
    rekamFisik: {
      lingkarKepalaCm: 56,
      golonganDarah: 'O',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik Sekali'
    },
    keluarga: [
      {
        id: 'kel-yd-01',
        hubungan: 'AYAH',
        nama: 'Dami Fernandez',
        pekerjaan: 'Wiraswasta',
        penghasilan: 'Rp 2.000.000 - Rp 4.000.000',
        alamat: 'Jl. El Tari, Kupang',
        noTelepon: '081234567890',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-001',
    nit: '2024.NKPI.001',
    nisn: '0073327248',
    nik: '5314031210070001',
    namaLengkap: 'ADE PUTRA KORNELIUS TOTU',
    namaPanggilan: 'Ade',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'KUPANG',
    tanggalLahir: '2007-10-12',
    agama: 'Kristen',
    kewarganegaraan: 'WNI',
    noTelepon: '0812-3901-2244',
    email: 'ade.totu@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI',
    jurusan: 'NKPI',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Jl. Rukun',
      rt: '5',
      rw: '1',
      desaKelurahan: 'Kayu Putih',
      kecamatan: 'Kec. Oebobo',
      kabupatenKota: 'Kota Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85111',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Jalan kaki',
      jarakKm: 1.5,
      waktuTempuhMenit: 20
    },
    bansosKip: {
      penerimaKip: 'Tidak',
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Kupang',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 56,
      golonganDarah: 'O',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik (Samapta A)'
    },
    keluarga: [
      {
        id: 'kel-01',
        hubungan: 'AYAH',
        nama: 'Kornelius Totu',
        pekerjaan: 'Petani/Wiraswasta',
        penghasilan: 'Rp 1.500.000 - Rp 3.000.000',
        alamat: 'Jl. Rukun RT 5/RW 1 Kayu Putih, Oebobo, Kupang',
        noTelepon: '0812-3901-2244',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-002',
    nit: '2024.NKPI.002',
    nisn: '0076620269',
    nik: '5301086404070003',
    namaLengkap: 'Ady Putra Melvon Pa Walu',
    namaPanggilan: 'Ady',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Sabu',
    tanggalLahir: '2007-04-24',
    agama: 'Kristen',
    kewarganegaraan: 'WNI',
    noTelepon: '081236175845',
    email: 'ady.pawalu@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI',
    jurusan: 'NKPI',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Jl.Timor Raya Km.17 Noelbaki',
      rt: '51',
      rw: '18',
      dusun: 'Kuanoah',
      desaKelurahan: 'Noelbaki',
      kecamatan: 'Kec. Kupang Tengah',
      kabupatenKota: 'Kabupaten Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85361',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Angkutan umum/bus/pete-pete',
      jarakKm: 17,
      waktuTempuhMenit: 35
    },
    bansosKip: {
      penerimaKip: 'Tidak'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Sabu Raijua',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 57,
      golonganDarah: 'B',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik Sekali'
    },
    keluarga: [
      {
        id: 'kel-02',
        hubungan: 'AYAH',
        nama: 'Melvon Pa Walu',
        pekerjaan: 'Wiraswasta',
        penghasilan: 'Rp 2.000.000 - Rp 3.500.000',
        alamat: 'Jl. Timor Raya Km. 17 Noelbaki, Kupang Tengah',
        noTelepon: '081236175845',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-003',
    nit: '2024.NKPI.003',
    nisn: '0077871702',
    nik: '5371036708070008',
    namaLengkap: 'Afin Baby Giri',
    namaPanggilan: 'Afin',
    jenisKelamin: 'Perempuan',
    tempatLahir: 'Oesapa',
    tanggalLahir: '2007-08-27',
    agama: 'Kristen',
    kewarganegaraan: 'WNI',
    noTelepon: '082247402206',
    email: 'afin.giri@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI',
    jurusan: 'NKPI',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Pelita Km. 10',
      rt: '5',
      rw: '2',
      desaKelurahan: 'Oesapa',
      kecamatan: 'Kec. Kelapa Lima',
      kabupatenKota: 'Kota Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85228',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Angkutan umum/bus/pete-pete',
      jarakKm: 6.2,
      waktuTempuhMenit: 20
    },
    bansosKip: {
      penerimaKip: 'Ya',
      bank: 'BANK BRI',
      noRekening: '467701005677502',
      rekeningAtasNama: 'AFIN BABY GIRI'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Oesapa',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 55,
      golonganDarah: 'A',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik (Taruni Tangguh)'
    },
    keluarga: [
      {
        id: 'kel-03',
        hubungan: 'AYAH',
        nama: 'Baby Giri',
        pekerjaan: 'Nelayan/Swasta',
        penghasilan: 'Rp 1.000.000 - Rp 2.500.000',
        alamat: 'Pelita Km. 10 RT 5/RW 2 Oesapa, Kelapa Lima',
        noTelepon: '082247402206',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-004',
    nit: '2024.NKPI.004',
    nisn: '0079644092',
    nik: '5371061005070001',
    namaLengkap: 'Armando Iglesias Wungubelen',
    namaPanggilan: 'Armando',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'KUPANG',
    tanggalLahir: '2007-05-10',
    agama: 'Kristen',
    kewarganegaraan: 'WNI',
    noTelepon: '081336313388',
    email: 'armando.wungubelen@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII TKN 1',
    jurusan: 'Teknika Kapal Niaga',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'JL. MANDIRI',
      rt: '11',
      rw: '4',
      desaKelurahan: 'KEL.PASIR PANJANG',
      kecamatan: 'Kec. Kota Lama',
      kabupatenKota: 'Kota Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85227',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Jalan kaki',
      jarakKm: 1.8,
      waktuTempuhMenit: 25
    },
    bansosKip: {
      penerimaKip: 'Tidak'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Pasir Panjang',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 57,
      golonganDarah: 'O',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik Sekali'
    },
    keluarga: [
      {
        id: 'kel-04',
        hubungan: 'AYAH',
        nama: 'Wungubelen',
        pekerjaan: 'PNS Kota Kupang',
        penghasilan: 'Rp 3.000.000 - Rp 5.000.000',
        alamat: 'Jl. Mandiri RT 11/RW 4 Pasir Panjang, Kota Lama',
        noTelepon: '081336313388',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-005',
    nit: '2024.TKN.005',
    nisn: '0084448592',
    nik: '5371040312080001',
    namaLengkap: 'Edward Chris Michael Rihi',
    namaPanggilan: 'Edward',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Kupang',
    tanggalLahir: '2008-12-03',
    agama: 'Kristen',
    kewarganegaraan: 'WNI',
    noTelepon: '087818018487',
    email: 'edward.rihi@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII TKN 1',
    jurusan: 'Teknika Kapal Niaga',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Jalan Kenari',
      rt: '18',
      rw: '7',
      dusun: 'Naikoten 1',
      desaKelurahan: 'Naikoten 1',
      kecamatan: 'Kec. Kota Raja',
      kabupatenKota: 'Kota Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85118',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Jalan kaki',
      jarakKm: 2.1,
      waktuTempuhMenit: 30
    },
    bansosKip: {
      penerimaKip: 'Tidak'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP Negeri di Kota Raja Kupang',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 56,
      golonganDarah: 'A',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik'
    },
    keluarga: [
      {
        id: 'kel-05',
        hubungan: 'AYAH',
        nama: 'Michael Rihi',
        pekerjaan: 'Swasta/Toko',
        penghasilan: 'Rp 2.000.000 - Rp 3.500.000',
        alamat: 'Jl. Kenari RT 18/RW 7 Naikoten 1, Kota Raja',
        noTelepon: '087818018487',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-006',
    nit: '2024.NKN.006',
    nisn: '0085046354',
    nik: '5371052211090001',
    namaLengkap: 'Eldi Rivaldo Tambunan',
    namaPanggilan: 'Eldi',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Kupang',
    tanggalLahir: '2009-11-22',
    agama: 'Kristen',
    kewarganegaraan: 'WNI',
    noTelepon: '081390544188',
    email: 'eldi.tambunan@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKN 1',
    jurusan: 'Nautika Kapal Niaga',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Jln. Banteng',
      rt: '18',
      rw: '4',
      desaKelurahan: 'Nunleu',
      kecamatan: 'Kec. Kota Raja',
      kabupatenKota: 'Kota Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85119',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Jalan kaki',
      jarakKm: 1.2,
      waktuTempuhMenit: 15
    },
    bansosKip: {
      penerimaKip: 'Tidak'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Nunleu',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 56,
      golonganDarah: 'B',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik Sekali'
    },
    keluarga: [
      {
        id: 'kel-06',
        hubungan: 'AYAH',
        nama: 'Rivaldo Tambunan',
        pekerjaan: 'Wiraswasta Bengkel',
        penghasilan: 'Rp 2.500.000 - Rp 4.000.000',
        alamat: 'Jl. Banteng RT 18/RW 4 Nunleu, Kota Raja',
        noTelepon: '081390544188',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-007',
    nit: '2024.NKPI.007',
    nisn: '0089987138',
    nik: '5371046506080002',
    namaLengkap: 'Enjelika Talan',
    namaPanggilan: 'Enjel',
    jenisKelamin: 'Perempuan',
    tempatLahir: 'Kupang',
    tanggalLahir: '2008-06-25',
    agama: 'Katolik',
    kewarganegaraan: 'WNI',
    noTelepon: '083189939906',
    email: 'enjelika.talan@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI',
    jurusan: 'NKPI',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Jl. Amanuban',
      rt: '22',
      rw: '7',
      desaKelurahan: 'Oebufu',
      kecamatan: 'Kec. Oebobo',
      kabupatenKota: 'Kota Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85111',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Jalan kaki',
      jarakKm: 1.9,
      waktuTempuhMenit: 25
    },
    bansosKip: {
      penerimaKip: 'Ya',
      nomorKip: 'RCJJRM',
      bank: 'BANK BRI',
      noRekening: '748501002961504',
      rekeningAtasNama: 'ENJELIKA TALAN'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Oebufu',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 55,
      golonganDarah: 'O',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik Sekali'
    },
    keluarga: [
      {
        id: 'kel-07',
        hubungan: 'AYAH',
        nama: 'Talan',
        pekerjaan: 'Buruh Bangunan',
        penghasilan: 'Rp 1.000.000 - Rp 2.000.000',
        alamat: 'Jl. Amanuban RT 22/RW 7 Oebufu, Oebobo',
        noTelepon: '083189939906',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-008',
    nit: '2024.NKPI.008',
    nisn: '0084469935',
    nik: '5301080303080006',
    namaLengkap: 'Firman Hibu',
    namaPanggilan: 'Firman',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Manikin',
    tanggalLahir: '2008-03-03',
    agama: 'Islam',
    kewarganegaraan: 'WNI',
    noTelepon: '081246199227',
    email: 'firman.hibu@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI',
    jurusan: 'NKPI',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Tarus',
      rt: '2',
      rw: '1',
      desaKelurahan: 'Munaseli',
      kecamatan: 'Kec. Pantar',
      kabupatenKota: 'Kabupaten Alor',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85881',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Jalan kaki',
      jarakKm: 3.5,
      waktuTempuhMenit: 45
    },
    bansosKip: {
      penerimaKip: 'Tidak'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Pantar Alor',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 56,
      golonganDarah: 'A',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik Sekali'
    },
    keluarga: [
      {
        id: 'kel-08',
        hubungan: 'AYAH',
        nama: 'Hibu',
        pekerjaan: 'Nelayan Tangkap Alor',
        penghasilan: 'Rp 1.500.000 - Rp 2.500.000',
        alamat: 'Tarus RT 2/RW 1 Munaseli, Pantar, Alor',
        noTelepon: '081246199227',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-009',
    nit: '2024.NKPI.009',
    nisn: '0074203972',
    nik: '5371030709070002',
    namaLengkap: 'FRANSISKO SELAN',
    namaPanggilan: 'Frans',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'KUPANG',
    tanggalLahir: '2007-09-07',
    agama: 'Katolik',
    kewarganegaraan: 'WNI',
    noTelepon: '081236442621',
    email: 'fransisko.selan@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI',
    jurusan: 'NKPI',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'KELAPA LIMA',
      rt: '4',
      rw: '2',
      desaKelurahan: 'KELAPA LIMA',
      kecamatan: 'Kec. Kelapa Lima',
      kabupatenKota: 'Kota Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85228',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Jalan kaki',
      jarakKm: 1.0,
      waktuTempuhMenit: 15
    },
    bansosKip: {
      penerimaKip: 'Ya',
      nomorKip: 'T3OVOZ',
      bank: 'BANK BRI',
      noRekening: '467701005608503',
      rekeningAtasNama: 'FRANSISKO SELAN'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Kelapa Lima',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 57,
      golonganDarah: 'O',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik'
    },
    keluarga: [
      {
        id: 'kel-09',
        hubungan: 'AYAH',
        nama: 'Selan',
        pekerjaan: 'Buruh Pelabuhan Kupang',
        penghasilan: 'Rp 1.500.000 - Rp 2.500.000',
        alamat: 'Kelapa Lima RT 4/RW 2, Kelapa Lima, Kupang',
        noTelepon: '081236442621',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-010',
    nit: '2024.NKPI.010',
    nisn: '0085313938',
    nik: '5371021007080001',
    namaLengkap: 'Gabriel Usken Landena',
    namaPanggilan: 'Gabriel',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Kupang',
    tanggalLahir: '2008-07-10',
    agama: 'Kristen',
    kewarganegaraan: 'WNI',
    noTelepon: '0812-4411-9922',
    email: 'gabriel.landena@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI',
    jurusan: 'NKPI',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Jalan Oepura',
      rt: '0',
      rw: '0',
      desaKelurahan: 'Oepura',
      kecamatan: 'Kec. Maulafa',
      kabupatenKota: 'Kota Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85117',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Angkutan umum/bus/pete-pete',
      jarakKm: 4.8,
      waktuTempuhMenit: 25
    },
    bansosKip: {
      penerimaKip: 'Tidak'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Maulafa',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 56,
      golonganDarah: 'AB',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik Sekali'
    },
    keluarga: [
      {
        id: 'kel-10',
        hubungan: 'AYAH',
        nama: 'Landena',
        pekerjaan: 'Supir Angkutan Kota (Bemo)',
        penghasilan: 'Rp 1.500.000 - Rp 2.500.000',
        alamat: 'Oepura RT 0/RW 0, Maulafa, Kota Kupang',
        noTelepon: '0812-4411-9922',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-011',
    nit: '2024.NKPI.011',
    nisn: '0066260487',
    nik: '5371032209060002',
    namaLengkap: 'Gaspar Pineul',
    namaPanggilan: 'Gaspar',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Kefa',
    tanggalLahir: '2006-09-22',
    agama: 'Katolik',
    kewarganegaraan: 'WNI',
    noTelepon: '081236094932',
    email: 'gaspar.pineul@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI',
    jurusan: 'NKPI',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Jl. Timor Raya Km. 18, Tanah Merah',
      rt: '10',
      rw: '9',
      dusun: 'Tanah Merah',
      desaKelurahan: 'Tanah Merah',
      kecamatan: 'Kec. Kupang Tengah',
      kabupatenKota: 'Kabupaten Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85361',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Ojek',
      jarakKm: 18.0,
      waktuTempuhMenit: 30
    },
    bansosKip: {
      penerimaKip: 'Tidak'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Kefa (TTU)',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 57,
      golonganDarah: 'B',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik Sekali'
    },
    keluarga: [
      {
        id: 'kel-11',
        hubungan: 'AYAH',
        nama: 'Pineul',
        pekerjaan: 'Petani Palawija',
        penghasilan: 'Rp 1.000.000 - Rp 2.000.000',
        alamat: 'Jl. Timor Raya Km. 18 Tanah Merah, Kupang Tengah',
        noTelepon: '081236094932',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-012',
    nit: '2024.NKPI.012',
    nisn: '0072703275',
    nik: '5371030405070001',
    namaLengkap: 'Marko Roberson Lamma',
    namaPanggilan: 'Marko',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Kupang',
    tanggalLahir: '2007-05-04',
    agama: 'Kristen',
    kewarganegaraan: 'WNI',
    noTelepon: '082144803938',
    email: 'marko.lamma@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI',
    jurusan: 'NKPI',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Jalan Timor Raya Kelapa Lima Kupang',
      rt: '2',
      rw: '1',
      desaKelurahan: 'Kelurahan Kelapa Lima',
      kecamatan: 'Kec. Kelapa Lima',
      kabupatenKota: 'Kota Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85228',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Jalan kaki',
      jarakKm: 0.8,
      waktuTempuhMenit: 10
    },
    bansosKip: {
      penerimaKip: 'Ya',
      bank: 'BANK BRI'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Kelapa Lima Kupang',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 56,
      golonganDarah: 'O',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik'
    },
    keluarga: [
      {
        id: 'kel-12',
        hubungan: 'AYAH',
        nama: 'Lamma',
        pekerjaan: 'Buruh Harian',
        penghasilan: 'Rp 1.000.000 - Rp 2.000.000',
        alamat: 'Jl. Timor Raya RT 2/RW 1 Kelapa Lima, Kupang',
        noTelepon: '082144803938',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-013',
    nit: '2024.NKPI.013',
    nisn: '0081254427',
    nik: '5371011406080001',
    namaLengkap: 'MIKHAEL KERVIN TFAITOB',
    namaPanggilan: 'Mikhael',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Atambua',
    tanggalLahir: '2008-06-14',
    agama: 'Katolik',
    kewarganegaraan: 'WNI',
    noTelepon: '081236651021',
    email: 'mikhael.tfaitob@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI',
    jurusan: 'NKPI',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'Nunbaun Delha',
      rt: '19',
      rw: '10',
      desaKelurahan: 'Nunbaun Delha',
      kecamatan: 'Kec. Alak',
      kabupatenKota: 'Kota Kupang',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85233',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Jalan kaki',
      jarakKm: 2.4,
      waktuTempuhMenit: 30
    },
    bansosKip: {
      penerimaKip: 'Tidak'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Atambua (Belu)',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 57,
      golonganDarah: 'A',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik Sekali'
    },
    keluarga: [
      {
        id: 'kel-13',
        hubungan: 'AYAH',
        nama: 'Tfaitob',
        pekerjaan: 'Swasta',
        penghasilan: 'Rp 2.000.000 - Rp 3.500.000',
        alamat: 'Nunbaun Delha RT 19/RW 10 Alak, Kota Kupang',
        noTelepon: '081236651021',
        statusHidup: true
      }
    ]
  },
  {
    id: 'trn-nkpi-014',
    nit: '2024.NKPI.014',
    nisn: '0089905055',
    nik: '5303210102080002',
    namaLengkap: 'STEFANUS NAIMENA',
    namaPanggilan: 'Stefanus',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'BIBASE',
    tanggalLahir: '2008-02-01',
    agama: 'Katolik',
    kewarganegaraan: 'WNI',
    noTelepon: '0812-3988-7711',
    email: 'stefanus.naimena@maritimkupang.sch.id',
    tanggalInput: '30/10/2026',
    sekolah: 'SMK MARITIM NUSANTARA KUPANG',
    kelas: 'XII NKPI',
    jurusan: 'NKPI',
    rombel: '1',
    tingkat: 'Taruna Tingkat III (Kelas XII)',
    penerimaan: 'Pindahan',
    asalSekolah: 'SMK Pelayaran Kupang',
    tanggalDiterima: '2024-09-04',
    status: 'AKTIF',
    fotoResmiUrl: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=400&q=80',
    alamat: {
      alamatJalan: 'BIBASE',
      rt: '2',
      rw: '3',
      dusun: 'BIABSE',
      desaKelurahan: 'Maubesi',
      kecamatan: 'Kec. Insana Tengah',
      kabupatenKota: 'Kabupaten Timor Tengah Utara (TTU)',
      provinsi: 'Nusa Tenggara Timur',
      kodePos: '85671',
      tinggalBersama: 'Orang Tua',
      alatTransportasi: 'Jalan kaki',
      jarakKm: 2.8,
      waktuTempuhMenit: 35
    },
    bansosKip: {
      penerimaKip: 'Ya',
      nomorKip: 'DMNO39',
      bank: 'BANK BRI',
      noRekening: '466501003195503',
      rekeningAtasNama: 'STEFANUS NAIMENA'
    },
    pendidikanAsal: {
      jenjang: 'SMP',
      namaInstitusi: 'SMP di Insana Tengah TTU',
      jurusan: 'Umum',
      statusIjazahSmp: 'Belum'
    },
    rekamFisik: {
      lingkarKepalaCm: 56,
      golonganDarah: 'O',
      statusButaWarna: 'Normal',
      predikatJasmani: 'Baik Sekali'
    },
    keluarga: [
      {
        id: 'kel-14',
        hubungan: 'AYAH',
        nama: 'Naimena',
        pekerjaan: 'Petani Tradisional',
        penghasilan: 'Rp 1.000.000 - Rp 2.000.000',
        alamat: 'Bibase RT 2/RW 3 Maubesi, Insana Tengah, TTU',
        noTelepon: '0812-3988-7711',
        statusHidup: true
      }
    ]
  }
];
