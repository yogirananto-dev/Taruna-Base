import React, { useState } from 'react';
import {
  X,
  Lock,
  Mail,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  LogOut,
  RefreshCw,
  Send,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface ModalLoginEditorProps {
  onClose: () => void;
}

export const ModalLoginEditor: React.FC<ModalLoginEditorProps> = ({ onClose }) => {
  const {
    user,
    authStatus,
    loginWithEmailPassword,
    loginWithGoogle,
    sendVerification,
    refreshAuthStatus,
    logout,
  } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    const msg = err instanceof Error ? err.message : String(err);
    if (
      code.includes('invalid-credential') ||
      code.includes('wrong-password') ||
      code.includes('user-not-found')
    ) {
      return 'Email atau kata sandi tidak sesuai. Pastikan akun sudah terdaftar di Firebase Auth.';
    }
    if (code.includes('invalid-email')) {
      return 'Format alamat email tidak valid.';
    }
    if (code.includes('too-many-requests')) {
      return 'Terlalu banyak percobaan masuk. Coba beberapa saat lagi.';
    }
    if (code.includes('operation-not-allowed')) {
      return 'Metode Email/Kata Sandi belum diaktifkan di Firebase Console (Authentication > Sign-in method > Email/Password).';
    }
    if (code.includes('popup-closed-by-user')) {
      return 'Jendela masuk Google ditutup sebelum selesai.';
    }
    return `Gagal masuk: ${msg}`;
  };

  const handleSubmitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    if (!email.trim() || !password) {
      setErrorMsg('Isi email dan kata sandi terlebih dahulu.');
      return;
    }

    setLoading(true);
    try {
      await loginWithEmailPassword(email, password);
      onClose();
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setLoading(true);
    try {
      await loginWithGoogle();
      onClose();
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSendVerification = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setLoading(true);
    try {
      await sendVerification();
      setInfoMsg('Tautan verifikasi telah dikirim ke kotak masuk email Anda.');
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setLoading(true);
    try {
      await refreshAuthStatus();
      setInfoMsg('Status verifikasi diperbarui.');
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-[var(--md-sys-color-surface-container-lowest)] w-full max-w-md rounded-[28px] border border-[var(--md-sys-color-outline-variant)]/70 shadow-2xl overflow-hidden my-4">
        <div className="px-6 py-4 bg-[var(--md-sys-color-surface-container-low)] border-b border-[var(--md-sys-color-outline-variant)]/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-[var(--md-sys-color-on-surface)] truncate">
                Akses Editor Terbatas
              </h2>
              <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] truncate">
                Masuk dengan Email/Kata Sandi terdaftar
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] transition-colors"
            aria-label="Tutup dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-[var(--md-sys-color-error-container)] text-[var(--md-sys-color-on-error-container)] flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div className="p-3.5 rounded-2xl bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{infoMsg}</span>
            </div>
          )}

          {authStatus === 'unverified' && user ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-100/80 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 space-y-1.5">
                <p className="font-bold">Email Belum Terverifikasi</p>
                <p className="leading-relaxed">
                  Akun <strong>{user.email}</strong> sudah masuk, namun belum terverifikasi. Aturan keamanan server mewajibkan verifikasi email sebelum menyunting data.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleSendVerification}
                  className="min-h-[44px] px-5 py-2.5 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:opacity-95 disabled:opacity-60 font-semibold inline-flex items-center justify-center gap-2 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Email Verifikasi</span>
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleRefresh}
                  className="min-h-[44px] px-5 py-2.5 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] hover:opacity-90 disabled:opacity-60 font-semibold inline-flex items-center justify-center gap-2 transition-opacity"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Saya Sudah Verifikasi (Segarkan)</span>
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={logout}
                  className="min-h-[44px] px-5 py-2.5 rounded-full text-[var(--md-sys-color-error)] hover:bg-[var(--md-sys-color-error-container)]/40 font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Keluar dari Akun Ini</span>
                </button>
              </div>
            </div>
          ) : authStatus === 'non_editor' && user ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-100/80 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 space-y-1.5">
                <p className="font-bold">Akun Tidak Memiliki Izin Edit</p>
                <p className="leading-relaxed">
                  Email <strong>{user.email}</strong> tidak terdaftar di daftar editor resmi sekolah. Anda tetap dapat melihat aplikasi dalam Mode Baca.
                </p>
              </div>
              <button
                type="button"
                disabled={loading}
                onClick={logout}
                className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:opacity-95 font-semibold inline-flex items-center justify-center gap-2 transition-opacity"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar & Ganti Akun</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitEmail} className="space-y-4">
              <div>
                <label className="block font-semibold text-[var(--md-sys-color-on-surface)] mb-1.5">
                  Email Editor/Admin
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[var(--md-sys-color-on-surface-variant)] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@smkmaritim.sch.id"
                    autoComplete="email"
                    className="w-full min-h-[44px] pl-11 pr-4 py-2.5 bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] rounded-2xl text-[var(--md-sys-color-on-surface)] focus:outline-hidden focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[var(--md-sys-color-on-surface)] mb-1.5">
                  Kata Sandi
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi"
                    autoComplete="current-password"
                    className="w-full min-h-[44px] pl-4 pr-12 py-2.5 bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] rounded-2xl text-[var(--md-sys-color-on-surface)] focus:outline-hidden focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)]"
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:opacity-95 disabled:opacity-60 font-semibold transition-opacity"
              >
                {loading ? 'Memeriksa Akses...' : 'Masuk dengan Email/Kata Sandi'}
              </button>

              <div className="relative py-1">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[var(--md-sys-color-outline-variant)]/60" />
                </div>
                <div className="relative flex justify-center">
                  <span className="px-3 bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface-variant)] text-[11px]">
                    atau
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleSignIn}
                className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] hover:opacity-90 font-semibold transition-opacity"
              >
                Masuk dengan Akun Google Terdaftar
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
