import React, { useEffect, useState } from 'react';
import { X, UserPlus, ShieldCheck, Trash2, CheckCircle2, Ban } from 'lucide-react';
import {
  AuthorizedEditorRecord,
  subscribeAuthorizedEditors,
  addAuthorizedEditor,
  toggleAuthorizedEditorActive,
  removeAuthorizedEditor,
} from '../../services/tarunaService';
import { PRIMARY_ADMIN_EMAIL } from '../../firebase';

interface ModalKelolaEditorProps {
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export const ModalKelolaEditor: React.FC<ModalKelolaEditorProps> = ({
  onClose,
  onNotify,
}) => {
  const [editors, setEditors] = useState<AuthorizedEditorRecord[]>([]);
  const [email, setEmail] = useState('');
  const [nama, setNama] = useState('');
  const [jabatan, setJabatan] = useState('Operator Kesiswaan');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeAuthorizedEditors(setEditors);
    return () => unsubscribe();
  }, []);

  const handleTambah = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@') || !nama.trim()) {
      setErrorMsg('Email valid dan nama petugas wajib diisi.');
      return;
    }

    setSaving(true);
    try {
      await addAuthorizedEditor(cleanEmail, nama, jabatan);
      setEmail('');
      setNama('');
      setJabatan('Operator Kesiswaan');
      onNotify(`Editor ${cleanEmail} berhasil ditambahkan ke daftar izin edit.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menambahkan editor.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (editor: AuthorizedEditorRecord) => {
    try {
      await toggleAuthorizedEditorActive(editor.id, !editor.active);
      onNotify(
        `Akses editor ${editor.email} ${!editor.active ? 'diaktifkan' : 'dinonaktifkan'}.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal mengubah status editor.');
    }
  };

  const handleHapus = async (editor: AuthorizedEditorRecord) => {
    try {
      await removeAuthorizedEditor(editor.id);
      onNotify(`Akses editor ${editor.email} dicabut.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menghapus editor.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-[var(--md-sys-color-surface-container-lowest)] w-full max-w-2xl rounded-[28px] border border-[var(--md-sys-color-outline-variant)]/70 shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 bg-[var(--md-sys-color-surface-container-low)] border-b border-[var(--md-sys-color-outline-variant)]/60 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold text-[var(--md-sys-color-on-surface)] truncate">
                Kelola Daftar Editor Publikasi
              </h2>
              <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] truncate">
                Tentukan akun email yang diizinkan menyunting data Buku Induk
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] transition-colors"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-5 text-xs">
          <div className="p-4 rounded-2xl bg-[var(--md-sys-color-surface-container-low)] space-y-1">
            <div className="font-semibold text-[var(--md-sys-color-on-surface)]">
              Admin Utama: <span className="font-mono">{PRIMARY_ADMIN_EMAIL}</span>
            </div>
            <p className="text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
              Agar pengguna baru dapat masuk memakai Email/Kata Sandi, pastikan penyedia <strong>Email/Password</strong> aktif di Firebase Console dan akun email tersebut dibuat serta terverifikasi di menu <strong>Authentication &gt; Users</strong>.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-[var(--md-sys-color-error-container)] text-[var(--md-sys-color-on-error-container)]">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleTambah} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-5">
              <label className="block font-semibold text-[var(--md-sys-color-on-surface)] mb-1.5">
                Email Editor
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="kesiswaan@smkmaritim.sch.id"
                className="w-full min-h-[44px] px-4 py-2 rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-on-surface)]"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="block font-semibold text-[var(--md-sys-color-on-surface)] mb-1.5">
                Nama Petugas
              </label>
              <input
                type="text"
                required
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Nama lengkap"
                className="w-full min-h-[44px] px-4 py-2 rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-on-surface)]"
              />
            </div>
            <div className="sm:col-span-3">
              <button
                type="submit"
                disabled={saving}
                className="w-full min-h-[44px] px-4 py-2 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:opacity-95 disabled:opacity-60 font-semibold inline-flex items-center justify-center gap-1.5 transition-opacity"
              >
                <UserPlus className="w-4 h-4" />
                <span>Tambah</span>
              </button>
            </div>
          </form>

          <div className="border border-[var(--md-sys-color-outline-variant)]/70 rounded-3xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[var(--md-sys-color-surface-container-low)] border-b border-[var(--md-sys-color-outline-variant)]/60 font-semibold text-[var(--md-sys-color-on-surface)]">
              Daftar Akun Editor Terotorisasi ({editors.length})
            </div>
            {editors.length === 0 ? (
              <div className="p-6 text-center text-[var(--md-sys-color-on-surface-variant)]">
                Belum ada editor tambahan. Saat ini hanya admin utama yang dapat menyunting data.
              </div>
            ) : (
              <div className="divide-y divide-[var(--md-sys-color-outline-variant)]/40">
                {editors.map((ed) => (
                  <div
                    key={ed.id}
                    className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-[var(--md-sys-color-on-surface)] truncate">
                        {ed.nama}
                      </div>
                      <div className="text-[var(--md-sys-color-on-surface-variant)] font-mono truncate">
                        {ed.email}
                      </div>
                      <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                        {ed.jabatan} · {ed.active ? 'Aktif' : 'Nonaktif'}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggle(ed)}
                        className={`min-h-[44px] px-4 py-2 rounded-full font-semibold inline-flex items-center gap-1.5 transition-colors ${
                          ed.active
                            ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200 hover:opacity-90'
                            : 'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] hover:opacity-90'
                        }`}
                      >
                        {ed.active ? (
                          <>
                            <Ban className="w-3.5 h-3.5" />
                            <span>Nonaktifkan</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Aktifkan</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleHapus(ed)}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[var(--md-sys-color-error-container)]/70 text-[var(--md-sys-color-on-error-container)] hover:opacity-90 transition-opacity"
                        title="Hapus akses editor"
                        aria-label={`Hapus ${ed.email}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
