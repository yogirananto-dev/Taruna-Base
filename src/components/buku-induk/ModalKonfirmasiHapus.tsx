import React, { useState } from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { ITaruna } from '../../types/taruna';

interface ModalKonfirmasiHapusProps {
  taruna: ITaruna;
  onClose: () => void;
  onConfirmHapus: (taruna: ITaruna) => void;
}

export const ModalKonfirmasiHapus: React.FC<ModalKonfirmasiHapusProps> = ({
  taruna,
  onClose,
  onConfirmHapus,
}) => {
  const [konfirmasiTeks, setKonfirmasiTeks] = useState('');
  const isMatch = konfirmasiTeks.trim() === 'HAPUS';

  const handleHapus = () => {
    if (!isMatch) return;
    onConfirmHapus(taruna);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
      <div className="bg-[var(--md-sys-color-surface-container-lowest)] w-full max-w-md rounded-[28px] shadow-2xl border border-[var(--md-sys-color-outline-variant)] overflow-hidden">
        <div className="px-6 py-4 bg-[var(--md-sys-color-error-container)] text-[var(--md-sys-color-on-error-container)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-white/40 dark:bg-black/25 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm">
                Konfirmasi Hapus Data Taruna
              </h3>
              <p className="text-[11px] opacity-85">
                Tindakan ini permanen dan tidak dapat dibatalkan
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-black/10 transition-colors"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          <div className="p-4 bg-[var(--md-sys-color-surface-container-low)] rounded-2xl space-y-1.5">
            <span className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] block font-semibold">
              Taruna yang akan dihapus:
            </span>
            <p className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
              {taruna.namaLengkap}
            </p>
            <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] font-mono flex flex-wrap items-center gap-2">
              <span>NISN: {taruna.nisn}</span>
              <span>·</span>
              <span>NIT: {taruna.nit}</span>
              <span>·</span>
              <span>{taruna.kelas}</span>
            </div>
          </div>

          <div className="text-[var(--md-sys-color-on-surface-variant)] space-y-2">
            <p className="text-xs leading-relaxed">
              Penghapusan ini akan menghapus data induk taruna beserta seluruh rekaman relasi (data orang tua/wali, rekam fisik/jasmani, riwayat mutasi/penerimaan, dan data perbankan KIP/PIP).
            </p>
            <p className="text-xs font-semibold text-[var(--md-sys-color-error)]">
              Ketik kata <span className="font-mono font-bold">HAPUS</span> di bawah ini untuk mengonfirmasi:
            </p>
          </div>

          <div>
            <input
              type="text"
              value={konfirmasiTeks}
              onChange={(e) => setKonfirmasiTeks(e.target.value)}
              placeholder="Ketik HAPUS"
              className="w-full min-h-[44px] px-4 py-2.5 bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] rounded-2xl text-sm font-mono font-bold text-[var(--md-sys-color-on-surface)] placeholder-[var(--md-sys-color-on-surface-variant)] focus:outline-hidden focus:ring-2 focus:ring-[var(--md-sys-color-error)] tracking-wider"
              autoFocus
            />
          </div>
        </div>

        <div className="px-6 py-4 bg-[var(--md-sys-color-surface-container-low)] border-t border-[var(--md-sys-color-outline-variant)]/60 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 text-xs font-semibold rounded-full border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)] transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={!isMatch}
            onClick={handleHapus}
            className={`min-h-[44px] px-5 py-2 text-xs font-semibold rounded-full transition-colors flex items-center gap-1.5 ${
              isMatch
                ? 'bg-[var(--md-sys-color-error)] text-white cursor-pointer hover:opacity-90'
                : 'bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] opacity-50 cursor-not-allowed'
            }`}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Hapus Permanen</span>
          </button>
        </div>
      </div>
    </div>
  );
};
