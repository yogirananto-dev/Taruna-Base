import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { BukuIndukList } from './components/buku-induk/BukuIndukList';
import { BukuIndukDetailModal } from './components/buku-induk/BukuIndukDetailModal';
import { LembarCetakFolioModal } from './components/buku-induk/LembarCetakFolioModal';
import { FormTambahTarunaModal } from './components/buku-induk/FormTambahTarunaModal';
import { FormEditTarunaModal } from './components/buku-induk/FormEditTarunaModal';
import { ModalKonfirmasiHapus } from './components/buku-induk/ModalKonfirmasiHapus';
import { ModalLoginEditor } from './components/auth/ModalLoginEditor';
import { ModalKelolaEditor } from './components/auth/ModalKelolaEditor';
import { INITIAL_TARUNA_DATA } from './data/mockTarunaData';
import { ITaruna } from './types/taruna';
import { useAuth } from './contexts/AuthContext';
import {
  subscribePublicTaruna,
  subscribeEditorTaruna,
  maskTarunaForPublic,
  saveTarunaToFirestore,
  updateTarunaInFirestore,
  deleteTarunaFromFirestore,
  seedInitialTarunaToFirestore,
} from './services/tarunaService';
import { CheckCircle2 } from 'lucide-react';
import { BukuIndukFilterPreset } from './utils/tarunaFilters';

export default function App() {
  const { canEdit, isAdmin, authStatus, editorProfile, logout } = useAuth();

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [activeNav, setActiveNav] = useState<string>('buku-induk');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [tarunaList, setTarunaList] = useState<ITaruna[]>(() =>
    INITIAL_TARUNA_DATA.map(maskTarunaForPublic)
  );

  const [selectedTarunaForDetail, setSelectedTarunaForDetail] = useState<ITaruna | null>(null);
  const [selectedTarunaForPrint, setSelectedTarunaForPrint] = useState<ITaruna | null>(null);
  const [selectedTarunaForEdit, setSelectedTarunaForEdit] = useState<ITaruna | null>(null);
  const [selectedTarunaForDelete, setSelectedTarunaForDelete] = useState<ITaruna | null>(null);
  const [isTambahModalOpen, setIsTambahModalOpen] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isKelolaEditorOpen, setIsKelolaEditorOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bukuIndukPresetFilter, setBukuIndukPresetFilter] = useState<BukuIndukFilterPreset | null>(
    null
  );
  const [presetVersion, setPresetVersion] = useState<number>(0);

  const hasSeededCloudRef = useRef<boolean>(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    if (authStatus === 'loading') return;

    if (canEdit) {
      const unsubscribe = subscribeEditorTaruna((cloudList, isEmptyCloud) => {
        if (isEmptyCloud && !hasSeededCloudRef.current) {
          hasSeededCloudRef.current = true;
          void seedInitialTarunaToFirestore(INITIAL_TARUNA_DATA).catch((err) => {
            console.error('Gagal mengisi data awal Buku Induk ke Firestore:', err);
          });
          setTarunaList(INITIAL_TARUNA_DATA);
          return;
        }
        setTarunaList(cloudList);
      });
      return () => unsubscribe();
    }

    const unsubscribePublic = subscribePublicTaruna((publicList, fromCloud) => {
      if (fromCloud) {
        setTarunaList(publicList);
      } else {
        setTarunaList(INITIAL_TARUNA_DATA.map(maskTarunaForPublic));
      }
    });
    return () => unsubscribePublic();
  }, [canEdit, authStatus]);

  useEffect(() => {
    if (!canEdit) {
      setIsTambahModalOpen(false);
      setSelectedTarunaForEdit(null);
      setSelectedTarunaForDelete(null);
      setIsKelolaEditorOpen(false);
    }
  }, [canEdit]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSaveTaruna = async (newTaruna: ITaruna) => {
    if (!canEdit) {
      setIsLoginModalOpen(true);
      return;
    }
    try {
      await saveTarunaToFirestore(newTaruna);
      setIsTambahModalOpen(false);
      showToast(
        `Taruna ${newTaruna.namaLengkap} (NIT: ${newTaruna.nit}) berhasil disimpan ke Buku Induk.`
      );
    } catch (error) {
      console.error(error);
      showToast('Gagal menyimpan data taruna ke database.');
    }
  };

  const handleUpdateTaruna = async (updatedTaruna: ITaruna) => {
    if (!canEdit) {
      setIsLoginModalOpen(true);
      return;
    }
    try {
      await updateTarunaInFirestore(updatedTaruna);
      setSelectedTarunaForEdit(null);
      if (selectedTarunaForDetail && selectedTarunaForDetail.id === updatedTaruna.id) {
        setSelectedTarunaForDetail(updatedTaruna);
      }
      showToast(
        `Data taruna ${updatedTaruna.namaLengkap} (NIT: ${updatedTaruna.nit}) berhasil diperbarui.`
      );
    } catch (error) {
      console.error(error);
      showToast('Gagal memperbarui data taruna di database.');
    }
  };

  const handleDeleteTaruna = async (taruna: ITaruna) => {
    if (!canEdit) {
      setIsLoginModalOpen(true);
      return;
    }
    try {
      await deleteTarunaFromFirestore(taruna.id);
      setSelectedTarunaForDelete(null);
      if (selectedTarunaForDetail && selectedTarunaForDetail.id === taruna.id) {
        setSelectedTarunaForDetail(null);
      }
      showToast(
        `Data taruna ${taruna.namaLengkap} (NISN: ${taruna.nisn}) berhasil dihapus permanen.`
      );
    } catch (error) {
      console.error(error);
      showToast('Gagal menghapus data taruna dari database.');
    }
  };

  const handleLogout = async () => {
    await logout();
    showToast('Anda keluar dari mode editor. Aplikasi beralih ke Mode Baca.');
  };

  return (
    <div className="min-h-screen bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] flex transition-colors">
      {/* Material You Navigation Drawer / Rail */}
      <div className="no-print">
        <Sidebar
          activeNav={activeNav}
          setActiveNav={setActiveNav}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          canEdit={canEdit}
          isAdmin={isAdmin}
          onOpenKelolaEditor={() => setIsKelolaEditorOpen(true)}
        />
      </div>

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 ${
          sidebarCollapsed ? 'lg:pl-[84px]' : 'lg:pl-68'
        }`}
      >
        <div className="no-print">
          <Header
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            tarunaCount={tarunaList.length}
            canEdit={canEdit}
            authStatus={authStatus}
            editorProfile={editorProfile}
            onOpenLogin={() => setIsLoginModalOpen(true)}
            onLogout={handleLogout}
          />
        </div>

        {/* Viewport content */}
        <main className="flex-1 min-w-0 p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {/* Material You Snackbar */}
          {toastMessage && (
            <div className="no-print fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-2xl bg-[var(--md-sys-color-on-surface)] text-[var(--md-sys-color-surface)] shadow-lg flex items-center gap-3 max-w-md">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs font-medium">{toastMessage}</span>
            </div>
          )}

          {activeNav === 'dashboard' && (
            <DashboardOverview
              tarunaList={tarunaList}
              onNavigateToBukuInduk={(preset) => {
                setBukuIndukPresetFilter(preset ?? {});
                setPresetVersion((v) => v + 1);
                setActiveNav('buku-induk');
              }}
            />
          )}

          {activeNav === 'buku-induk' && (
            <BukuIndukList
              tarunaList={tarunaList}
              canEdit={canEdit}
              presetFilter={bukuIndukPresetFilter}
              presetVersion={presetVersion}
              onSelectTaruna={(taruna) => setSelectedTarunaForDetail(taruna)}
              onOpenPrint={(taruna) => setSelectedTarunaForPrint(taruna)}
              onOpenTambah={() => {
                if (canEdit) setIsTambahModalOpen(true);
                else setIsLoginModalOpen(true);
              }}
              onOpenEdit={(taruna) => {
                if (canEdit) setSelectedTarunaForEdit(taruna);
                else setIsLoginModalOpen(true);
              }}
              onOpenHapus={(taruna) => {
                if (canEdit) setSelectedTarunaForDelete(taruna);
                else setIsLoginModalOpen(true);
              }}
            />
          )}
        </main>
      </div>

      {selectedTarunaForDetail && (
        <BukuIndukDetailModal
          taruna={selectedTarunaForDetail}
          canEdit={canEdit}
          onClose={() => setSelectedTarunaForDetail(null)}
          onOpenPrint={(taruna) => {
            setSelectedTarunaForDetail(null);
            setSelectedTarunaForPrint(taruna);
          }}
          onOpenEdit={(taruna) => {
            if (canEdit) setSelectedTarunaForEdit(taruna);
          }}
          onOpenHapus={(taruna) => {
            if (canEdit) setSelectedTarunaForDelete(taruna);
          }}
          onUpdateTaruna={handleUpdateTaruna}
        />
      )}

      {selectedTarunaForPrint && (
        <LembarCetakFolioModal
          taruna={selectedTarunaForPrint}
          onClose={() => setSelectedTarunaForPrint(null)}
        />
      )}

      {canEdit && isTambahModalOpen && (
        <FormTambahTarunaModal
          onClose={() => setIsTambahModalOpen(false)}
          onSave={handleSaveTaruna}
        />
      )}

      {canEdit && selectedTarunaForEdit && (
        <FormEditTarunaModal
          taruna={selectedTarunaForEdit}
          onClose={() => setSelectedTarunaForEdit(null)}
          onSave={handleUpdateTaruna}
        />
      )}

      {canEdit && selectedTarunaForDelete && (
        <ModalKonfirmasiHapus
          taruna={selectedTarunaForDelete}
          onClose={() => setSelectedTarunaForDelete(null)}
          onConfirmHapus={handleDeleteTaruna}
        />
      )}

      {isLoginModalOpen && (
        <ModalLoginEditor onClose={() => setIsLoginModalOpen(false)} />
      )}

      {isAdmin && isKelolaEditorOpen && (
        <ModalKelolaEditor
          onClose={() => setIsKelolaEditorOpen(false)}
          onNotify={showToast}
        />
      )}
    </div>
  );
}
