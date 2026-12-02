import React from 'react';
import { Printer, X } from 'lucide-react';
import { ITaruna } from '../../types/taruna';
import { formatDateIndo } from '../../utils/dateFormatter';

interface LembarCetakFolioModalProps {
  taruna: ITaruna;
  onClose: () => void;
}

export const LembarCetakFolioModal: React.FC<LembarCetakFolioModalProps> = ({
  taruna,
  onClose,
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto print:p-0 print:static print:bg-white print:overflow-visible">
      <div className="w-full max-w-[210mm] bg-white text-black rounded-xl shadow-2xl overflow-hidden my-6 border border-slate-300 print:w-full print:max-w-none print:shadow-none print:border-none print:my-0 print:rounded-none">
        {/* Print Bar (Hidden during actual printing) */}
        <div className="no-print bg-slate-900 text-white px-6 py-3.5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Printer className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-semibold">
              Pratinjau Lembar Cetak A4 (Margin: Kiri 3 cm, Atas/Kanan/Bawah 2.5 cm) · SMK Maritim Nusantara Kupang
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak Lembar Resmi (Ctrl + P)</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Official Printable Folio Sheet with exact A4 Margins: Left 3cm, Top/Right/Bottom 2.5cm */}
        <div className="text-slate-950 bg-white font-serif max-h-[85vh] overflow-y-auto pt-[2.5cm] pb-[2.5cm] pl-[3cm] pr-[2.5cm] print:max-h-none print:overflow-visible print:p-0 print:text-black">
          {/* Document Title */}
          <div className="text-center mb-6">
            <h1 className="text-base font-sans font-black uppercase tracking-wider underline">
              LEMBAR BUKU INDUK TARUNA
            </h1>
            <div className="flex items-center justify-center gap-2 text-xs font-sans text-slate-800 font-mono mt-1.5 font-semibold">
              <span>NOMOR INDUK SISWA NASIONAL (NISN)</span>
              <span className="font-bold">:</span>
              <span className="text-blue-900">{taruna.nisn}</span>
              <span className="mx-2 text-slate-400">·</span>
              <span>NOMOR INDUK TARUNA (NIT)</span>
              <span className="font-bold">:</span>
              <span className="text-blue-900">{taruna.nit}</span>
            </div>
          </div>

          {/* Header Row: Photo & Main Info with 3-Column Colon Alignment */}
          <div className="flex items-start justify-between gap-6 mb-5 pb-4 border-b border-slate-300">
            <div className="flex-1 font-sans text-xs">
              <table className="w-full text-xs font-sans border-collapse">
                <tbody>
                  <tr>
                    <td className="w-40 py-1 font-bold text-slate-700 whitespace-nowrap align-top">Nama Lengkap</td>
                    <td className="w-4 py-1 text-center font-bold text-slate-900 align-top">:</td>
                    <td className="pl-4 py-1 font-bold uppercase text-slate-900 align-top">{taruna.namaLengkap}</td>
                  </tr>
                  <tr>
                    <td className="w-40 py-1 font-semibold text-slate-700 whitespace-nowrap align-top">Kompetensi Keahlian</td>
                    <td className="w-4 py-1 text-center font-semibold text-slate-900 align-top">:</td>
                    <td className="pl-4 py-1 font-medium text-slate-900 align-top">
                      {taruna.jurusan === 'NKPI' ? 'Nautika Kapal Penangkap Ikan (NKPI)' : taruna.jurusan}
                    </td>
                  </tr>
                  <tr>
                    <td className="w-40 py-1 font-semibold text-slate-700 whitespace-nowrap align-top">Kelas</td>
                    <td className="w-4 py-1 text-center font-semibold text-slate-900 align-top">:</td>
                    <td className="pl-4 py-1 font-medium text-slate-900 align-top">{taruna.kelas}</td>
                  </tr>
                  <tr>
                    <td className="w-40 py-1 font-semibold text-slate-700 whitespace-nowrap align-top">Asal Sekolah</td>
                    <td className="w-4 py-1 text-center font-semibold text-slate-900 align-top">:</td>
                    <td className="pl-4 py-1 font-medium text-slate-900 align-top">{taruna.asalSekolah || '-'}</td>
                  </tr>
                  <tr>
                    <td className="w-40 py-1 font-semibold text-slate-700 whitespace-nowrap align-top">Tanggal Diterima</td>
                    <td className="w-4 py-1 text-center font-semibold text-slate-900 align-top">:</td>
                    <td className="pl-4 py-1 font-medium text-slate-900 align-top">{formatDateIndo(taruna.tanggalDiterima)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Pas Foto Resmi */}
            <div className="w-28 h-36 border-2 border-slate-900 rounded p-0.5 shrink-0 text-center flex flex-col justify-between bg-slate-50">
              <img
                src={taruna.fotoResmiUrl}
                alt={taruna.namaLengkap}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Bagian I: Biodata Pribadi Taruna */}
          <div className="mb-4 font-sans">
            <h2 className="text-[11px] font-bold bg-slate-100 px-2 py-1 uppercase tracking-wide border-l-2 border-slate-900 mb-2">
              I. IDENTITAS TARUNA
            </h2>
            <table className="w-full text-[11px] border-collapse">
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="py-1.5 w-52 text-slate-700 font-medium whitespace-nowrap align-top">Tempat, Tanggal Lahir</td>
                  <td className="py-1.5 w-4 text-center font-bold text-slate-900 align-top">:</td>
                  <td className="py-1.5 pl-4 font-semibold text-slate-900 align-top">{taruna.tempatLahir}, {formatDateIndo(taruna.tanggalLahir)}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-1.5 w-52 text-slate-700 font-medium whitespace-nowrap align-top">Jenis Kelamin/Agama</td>
                  <td className="py-1.5 w-4 text-center font-bold text-slate-900 align-top">:</td>
                  <td className="py-1.5 pl-4 font-semibold text-slate-900 align-top">{taruna.jenisKelamin}/{taruna.agama}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-1.5 w-52 text-slate-700 font-medium whitespace-nowrap align-top">Kewarganegaraan/No. HP</td>
                  <td className="py-1.5 w-4 text-center font-bold text-slate-900 align-top">:</td>
                  <td className="py-1.5 pl-4 font-semibold text-slate-900 align-top">{taruna.kewarganegaraan}/{taruna.noTelepon || '-'}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-1.5 w-52 text-slate-700 font-medium whitespace-nowrap align-top">Alamat Lengkap Tempat Tinggal</td>
                  <td className="py-1.5 w-4 text-center font-bold text-slate-900 align-top">:</td>
                  <td className="py-1.5 pl-4 text-slate-900 align-top leading-relaxed">
                    {taruna.alamat.alamatJalan}, RT {taruna.alamat.rt}/RW {taruna.alamat.rw}, Kel. {taruna.alamat.desaKelurahan}, Kec. {taruna.alamat.kecamatan}, {taruna.alamat.kabupatenKota}, Prov. {taruna.alamat.provinsi} ({taruna.alamat.kodePos})
                  </td>
                </tr>
                <tr>
                  <td className="py-1.5 w-52 text-slate-700 font-medium whitespace-nowrap align-top">Tinggal Bersama/Transportasi</td>
                  <td className="py-1.5 w-4 text-center font-bold text-slate-900 align-top">:</td>
                  <td className="py-1.5 pl-4 text-slate-900 align-top leading-relaxed">
                    Bersama {taruna.alamat.tinggalBersama}/Moda Transportasi: {taruna.alamat.alatTransportasi}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Bagian II: Data Bantuan KIP & Perbankan */}
          <div className="mb-4 font-sans">
            <h2 className="text-[11px] font-bold bg-slate-100 px-2 py-1 uppercase tracking-wide border-l-2 border-slate-900 mb-2">
              II. PROGRAM BANTUAN KIP/PIP & DATA PERBANKAN
            </h2>
            <table className="w-full text-[11px] border-collapse">
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="py-1.5 w-52 text-slate-700 font-medium whitespace-nowrap align-top">Status Penerima KIP/PIP</td>
                  <td className="py-1.5 w-4 text-center font-bold text-slate-900 align-top">:</td>
                  <td className="py-1.5 pl-4 font-bold text-slate-900 align-top">
                    {taruna.bansosKip.penerimaKip === 'Ya' ? 'YA (Penerima Program Indonesia Pintar)' : 'TIDAK'}
                  </td>
                </tr>
                {taruna.bansosKip.penerimaKip === 'Ya' && (
                  <>
                    <tr className="border-b border-slate-200">
                      <td className="py-1.5 w-52 text-slate-700 font-medium whitespace-nowrap align-top">Nomor KIP/Bank Penyalur</td>
                      <td className="py-1.5 w-4 text-center font-bold text-slate-900 align-top">:</td>
                      <td className="py-1.5 pl-4 font-mono text-slate-900 align-top">
                        No. KIP: {taruna.bansosKip.nomorKip || '-'}/{taruna.bansosKip.bank || 'BANK BRI'}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200">
                      <td className="py-1.5 w-52 text-slate-700 font-medium whitespace-nowrap align-top">Nomor Rekening/Atas Nama</td>
                      <td className="py-1.5 w-4 text-center font-bold text-slate-900 align-top">:</td>
                      <td className="py-1.5 pl-4 font-mono text-slate-900 align-top">
                        Rek. {taruna.bansosKip.noRekening || '-'} an. {taruna.bansosKip.rekeningAtasNama || taruna.namaLengkap}
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>

          {/* Bagian III: Fisik & Perlengkapan Dinas Kemaritiman */}
          <div className="mb-4 font-sans">
            <h2 className="text-[11px] font-bold bg-slate-100 px-2 py-1 uppercase tracking-wide border-l-2 border-slate-900 mb-2">
              III. DATA FISIK DAN KESEHATAN
            </h2>
            <table className="w-full text-[10px] border border-slate-400 border-collapse text-left">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-400">
                  <th className="p-1.5 border-r border-slate-400">Lingkar Kepala (Pet Dinas)</th>
                  <th className="p-1.5 border-r border-slate-400">Golongan Darah</th>
                  <th className="p-1.5 border-r border-slate-400">Status Buta Warna</th>
                  <th className="p-1.5">Ijazah SMP Asal</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-300">
                  <td className="p-1.5 border-r border-slate-300 font-mono font-bold">{taruna.rekamFisik.lingkarKepalaCm ? `${taruna.rekamFisik.lingkarKepalaCm} cm` : '56 cm'}</td>
                  <td className="p-1.5 border-r border-slate-300 font-mono">{taruna.rekamFisik.golonganDarah || 'O'}</td>
                  <td className="p-1.5 border-r border-slate-300">{taruna.rekamFisik.statusButaWarna}</td>
                  <td className="p-1.5">{taruna.pendidikanAsal.statusIjazahSmp}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Bagian IV: Keterangan Orang Tua Kandung & Wali */}
          {taruna.keluarga && taruna.keluarga.length > 0 && (
            <div className="mb-4 font-sans">
              <h2 className="text-[11px] font-bold bg-slate-100 px-2 py-1 uppercase tracking-wide border-l-2 border-slate-900 mb-2">
                IV. KETERANGAN ORANG TUA KANDUNG &amp; WALI
              </h2>
              <table className="w-full text-[10px] border border-slate-400 border-collapse text-left">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-400">
                    <th className="p-1.5 border-r border-slate-400">Hubungan</th>
                    <th className="p-1.5 border-r border-slate-400">Nama &amp; NIK</th>
                    <th className="p-1.5 border-r border-slate-400">TTL &amp; Agama</th>
                    <th className="p-1.5 border-r border-slate-400">Pendidikan/Khusus</th>
                    <th className="p-1.5">Pekerjaan &amp; Penghasilan</th>
                  </tr>
                </thead>
                <tbody>
                  {taruna.keluarga.map((kel) => (
                    <tr key={kel.id} className="border-b border-slate-300">
                      <td className="p-1.5 border-r border-slate-300 font-bold">
                        {kel.hubungan === 'AYAH'
                          ? 'Ayah Kandung'
                          : kel.hubungan === 'IBU'
                          ? 'Ibu Kandung'
                          : 'Wali'}
                      </td>
                      <td className="p-1.5 border-r border-slate-300">
                        <div className="font-semibold">{kel.nama || '-'}</div>
                        <div className="font-mono text-[9px] text-slate-600">{kel.nik || '-'}</div>
                      </td>
                      <td className="p-1.5 border-r border-slate-300">
                        <div>
                          {kel.tempatLahir || '-'}
                          {kel.tanggalLahir ? `, ${formatDateIndo(kel.tanggalLahir)}` : ''}
                        </div>
                        <div className="text-[9px] text-slate-600">{kel.agama || '-'}</div>
                      </td>
                      <td className="p-1.5 border-r border-slate-300">
                        <div>{kel.pendidikanTerakhir || '-'}</div>
                        <div className="text-[9px] text-slate-600">{kel.kebutuhanKhusus || 'Tidak ada'}</div>
                      </td>
                      <td className="p-1.5">
                        <div>{kel.pekerjaan || '-'}</div>
                        <div className="text-[9px] text-slate-600">{kel.penghasilan || '-'}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Kolom Tanda Tangan Resmi Pengesahan */}
          <div className="pt-6 border-t border-slate-300 font-sans text-xs grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-slate-500 text-[10px]">Mengetahui,</p>
              <p className="font-semibold text-slate-900 mt-0.5">Kepala Program Keahlian NKPI</p>
              <div className="h-14 flex items-center justify-center italic text-slate-300 text-[10px]">
                (Tanda Tangan)
              </div>
              <p className="font-bold underline text-slate-950">KAPTEN LAUT (P) Y. KLAU, S.St.Pel</p>
              <p className="text-[10px] text-slate-500 font-mono">NIP. 19840312 201001 1 015</p>
            </div>

            <div>
              <p className="text-slate-500 text-[10px]">Diverifikasi oleh,</p>
              <p className="font-semibold text-slate-900 mt-0.5">Wakasek Bidang Kesiswaan</p>
              <div className="h-14 flex items-center justify-center italic text-slate-300 text-[10px]">
                (Tanda Tangan)
              </div>
              <p className="font-bold underline text-slate-950">ANTONIUS BERE, S.Pd</p>
              <p className="text-[10px] text-slate-500 font-mono">NIP. 19800714 200801 1 009</p>
            </div>

            <div>
              <p className="text-slate-500 text-[10px]">Kupang, {formatDateIndo('2026-10-30')}</p>
              <p className="font-semibold text-slate-900 mt-0.5">Kepala SMK Maritim Nusantara Kupang</p>
              <div className="h-14 flex items-center justify-center italic text-slate-300 text-[10px]">
                (Tanda Tangan & Cap Sekolah)
              </div>
              <p className="font-bold underline text-slate-950">DR. IR. CORNELIS SERAN, M.M.</p>
              <p className="text-[10px] text-slate-500 font-mono">NIP. 19730510 199903 1 004</p>
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-6 pt-2 border-t border-dashed border-slate-300 text-[9px] text-slate-500 flex items-center justify-between font-sans">
            <span>Sistem Buku Induk Siswa/Taruna · SMK Maritim Nusantara Kupang (NTT)</span>
            <span className="font-mono">Lembar Sah Pokok Taruna #{taruna.nisn}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
