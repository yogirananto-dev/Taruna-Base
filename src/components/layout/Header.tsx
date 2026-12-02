import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  Menu,
  Lock,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { formatDateTimeWITA } from '../../utils/dateFormatter';
import { AuthRoleStatus, EditorProfile } from '../../contexts/AuthContext';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  tarunaCount: number;
  canEdit: boolean;
  authStatus: AuthRoleStatus;
  editorProfile: EditorProfile | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  sidebarOpen,
  setSidebarOpen,
  tarunaCount,
  canEdit,
  authStatus,
  editorProfile,
  onOpenLogin,
  onLogout,
}) => {
  const [currentTime, setCurrentTime] = useState(() => formatDateTimeWITA(new Date(), true));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(formatDateTimeWITA(new Date(), true));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-2 md:gap-4 px-3 sm:px-5 lg:px-8 py-2.5 bg-[var(--md-sys-color-surface)]/95 backdrop-blur-md border-b border-[var(--md-sys-color-outline-variant)]/70 transition-colors">
      {/* Zone 1: Mobile drawer toggle (empty on desktop) */}
      <div className="flex items-center min-w-0">
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] rounded-full hover:bg-[var(--md-sys-color-surface-container-high)] transition-colors shrink-0"
          title="Buka Menu Navigasi"
          aria-label="Buka Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Zone 2 & 3: Unboxed metadata & M3 Pill Actions */}
      <div className="flex items-center gap-2 md:gap-3 shrink-0">
        <div className="hidden xl:flex items-center gap-2 text-xs text-[var(--md-sys-color-on-surface-variant)] pr-1">
          <span>Terdaftar:</span>
          <strong className="font-semibold text-[var(--md-sys-color-on-surface)] font-mono tabular-nums">
            {tarunaCount} Taruna
          </strong>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{currentTime}</span>
        </div>

        <div className="hidden md:flex xl:hidden items-center text-xs text-[var(--md-sys-color-on-surface-variant)] pr-1">
          <span className="font-mono tabular-nums font-medium">{currentTime}</span>
        </div>

        {/* M3 Circular Icon Button: Dark Mode Switcher */}
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] rounded-full bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container-high)] transition-colors"
          title={darkMode ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap'}
          aria-label="Toggle Mode"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* M3 Auth Action Controls */}
        {canEdit ? (
          <div className="flex items-center gap-2 pl-2 border-l border-[var(--md-sys-color-outline-variant)]/70">
            <div className="hidden sm:flex items-center gap-2 text-left text-xs leading-tight mr-1">
              <div className="w-9 h-9 rounded-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0 max-w-[160px]">
                <p className="font-semibold text-[var(--md-sys-color-on-surface)] truncate">
                  {editorProfile?.nama || 'Editor Aktif'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="min-h-[44px] px-4 py-2 rounded-full border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-error)] hover:bg-[var(--md-sys-color-error-container)]/40 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              title="Keluar dari Sesi Editor"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 pl-2 border-l border-[var(--md-sys-color-outline-variant)]/70">
            <span className="hidden sm:inline text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] whitespace-nowrap">
              {authStatus === 'unverified'
                ? 'Perlu Verifikasi'
                : authStatus === 'non_editor'
                ? 'Tanpa Izin Edit'
                : 'Mode Baca'}
            </span>
            <button
              type="button"
              onClick={onOpenLogin}
              className="min-h-[44px] px-3.5 sm:px-5 py-2 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:opacity-95 text-xs font-semibold inline-flex items-center gap-1.5 transition-opacity shadow-xs whitespace-nowrap"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Masuk Editor</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
